import { describe, it, expect, beforeEach } from "vitest";
import { GameManager } from "../src/GameManager";
import { GameAction } from "../src/GameAction";
import { Player } from "../src/sprites/Player";
import { CreatureState } from "../src/sprites/Creature";
import type { GameMap } from "../src/GameMap";

// GameManager's real constructor wires up ResourceManager/Settings/SoundManager,
// which call browser-only p5 globals (loadJSON, createDiv, ...) not available in
// this test environment. processActions() only reads this.map/this.moveRight/
// this.moveLeft/this.jump/this.stop, so we bypass the constructor with
// Object.create and attach just those fields to test it in isolation.
function makeGameManager(player: Player): GameManager {
    const gm = Object.create(GameManager.prototype) as GameManager;
    gm.map = { player } as unknown as GameMap;
    gm.moveRight = new GameAction();
    gm.moveLeft = new GameAction();
    gm.jump = new GameAction();
    gm.stop = new GameAction();
    return gm;
}

describe("GameManager.processActions() — jump input handling", () => {
    let gm: GameManager;
    let player: Player;

    beforeEach(() => {
        player = new Player();
        gm = makeGameManager(player);
    });

    it("jump is bound to isBeginPress(), not isPressed() (holding the key does not repeatedly re-trigger jump)", () => {
        player.onGround = true;

        gm.jump.press(); // frame 1: key goes down -> BEGIN_PRESS
        gm.processActions();
        expect(player.getVelocity().y).toBe(-0.95);
        expect(player.canDoubleJump).toBe(true); // ground jump just granted the air jump

        gm.jump.press(); // frame 2: key still held -> PRESSED (not a new press)
        gm.processActions();
        // A held key must NOT auto-consume the double jump.
        expect(player.canDoubleJump).toBe(true);
        expect(player.getVelocity().y).toBe(-0.95);
    });

    it("a genuine second, discrete press while airborne performs the double jump", () => {
        player.onGround = true;
        gm.jump.press(); // ground jump (BEGIN_PRESS)
        gm.processActions();
        expect(player.canDoubleJump).toBe(true);

        gm.jump.release(); // key released -> END_PRESS
        gm.jump.release(); // -> RELEASED
        gm.jump.press(); // a fresh press -> BEGIN_PRESS
        gm.processActions();

        expect(player.getVelocity().y).toBe(-0.95);
        expect(player.canDoubleJump).toBe(false); // double jump consumed
    });

    it("processActions() does not call jump() while the action is only isPressed() (PRESSED, not BEGIN_PRESS)", () => {
        player.onGround = true;
        gm.jump.press(); // BEGIN_PRESS
        gm.jump.press(); // PRESSED (held) — isBeginPress() is now false, isPressed() is still true
        expect(gm.jump.isBeginPress()).toBe(false);
        expect(gm.jump.isPressed()).toBe(true);

        gm.processActions();
        // If this were still gated on isPressed(), the player would have jumped.
        expect(player.getVelocity().y).toBe(0);
        expect(player.onGround).toBe(true);
    });

    it("processActions() ignores jump input while the player is not in the NORMAL state", () => {
        player.onGround = true;
        player.setState(CreatureState.DYING);
        gm.jump.press();
        gm.processActions();
        expect(player.getVelocity().y).toBe(0);
    });
});
