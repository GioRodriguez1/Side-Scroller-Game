import { describe, it, expect, beforeEach } from "vitest";
import { Player } from "../src/sprites/Player";

describe("Player", () => {
    let player: Player;

    beforeEach(() => {
        player = new Player();
    });

    it("constructor sets MAX_SPEED=0.5, JUMP_SPEED=0.95, onGround=false", () => {
        expect(player.MAX_SPEED).toBe(0.5);
        expect(player.JUMP_SPEED).toBe(0.95);
        expect(player.onGround).toBe(false);
    });

    it("jump(false) when not on ground → no change to velocity or onGround", () => {
        player.jump(false);
        expect(player.getVelocity().y).toBe(0);
        expect(player.onGround).toBe(false);
    });

    it("jump(false) when onGround → sets vy=-0.95, onGround=false", () => {
        player.onGround = true;
        player.jump(false);
        expect(player.getVelocity().y).toBe(-0.95);
        expect(player.onGround).toBe(false);
    });

    it("jump(true) regardless of onGround → sets vy=-0.95", () => {
        player.jump(true);
        expect(player.getVelocity().y).toBe(-0.95);
        expect(player.onGround).toBe(false);
    });

    it("jump() does not change velocity.x (x=0 in setVelocity call)", () => {
        player.onGround = true;
        player.jump(false);
        expect(player.getVelocity().x).toBe(0);
    });

    it("collideVertical() with vy > 0 → onGround=true, vy=0", () => {
        player.addVelocity(0, 0.3);
        player.collideVertical();
        expect(player.onGround).toBe(true);
        expect(player.getVelocity().y).toBe(0);
    });

    it("collideVertical() with vy = 0 → onGround stays false, vy=0", () => {
        player.collideVertical();
        expect(player.onGround).toBe(false);
        expect(player.getVelocity().y).toBe(0);
    });

    it("collideVertical() with vy < 0 → onGround stays false, vy=0", () => {
        player.jump(true); // sets vy = -0.95
        player.collideVertical();
        expect(player.onGround).toBe(false);
        expect(player.getVelocity().y).toBe(0);
    });

    it("collideHorizontal() → vx=0 (no bounce, unlike base Sprite)", () => {
        player.addVelocity(0.3, 0);
        player.collideHorizontal();
        expect(player.getVelocity().x).toBe(0);
    });

    it("addVelocity() clamps vx above MAX_SPEED to 0.5", () => {
        player.addVelocity(1, 0);
        expect(player.getVelocity().x).toBe(0.5);
    });

    it("addVelocity() clamps vx at or below -MAX_SPEED to -0.5", () => {
        player.addVelocity(-1, 0);
        expect(player.getVelocity().x).toBe(-0.5);
    });

    it("addVelocity() clamps vx exactly at -MAX_SPEED (inclusive)", () => {
        player.addVelocity(-0.5, 0);
        expect(player.getVelocity().x).toBe(-0.5);
    });

    it("addVelocity() does NOT clamp vx exactly at +MAX_SPEED (exclusive)", () => {
        player.addVelocity(0.5, 0);
        expect(player.getVelocity().x).toBe(0.5); // 0.5 is not > 0.5
    });

    it("addVelocity() clamps vy above MAX_SPEED to 0.5", () => {
        player.addVelocity(0, 1);
        expect(player.getVelocity().y).toBe(0.5);
    });

    it("addVelocity() clamps vy below -MAX_SPEED to -0.5", () => {
        player.addVelocity(0, -1);
        expect(player.getVelocity().y).toBe(-0.5);
    });

    it("addVelocity() passes through values within range", () => {
        player.addVelocity(0, 0.3);
        expect(player.getVelocity().y).toBeCloseTo(0.3);
    });

    it("constructor sets canDoubleJump=false", () => {
        expect(player.canDoubleJump).toBe(false);
    });

    it("jump(false) when onGround → also grants canDoubleJump=true (ground jump refills the air jump)", () => {
        player.onGround = true;
        player.jump(false);
        expect(player.canDoubleJump).toBe(true);
    });

    it("jump(false) while airborne with canDoubleJump=true → performs the double jump: vy=-0.95, canDoubleJump becomes false", () => {
        player.onGround = false;
        player.canDoubleJump = true;
        player.jump(false);
        expect(player.getVelocity().y).toBe(-0.95);
        expect(player.canDoubleJump).toBe(false);
        expect(player.onGround).toBe(false);
    });

    it("jump(false) while airborne with canDoubleJump=false → third jump is blocked, no change to velocity or state", () => {
        player.onGround = false;
        player.canDoubleJump = false;
        player.jump(false);
        expect(player.getVelocity().y).toBe(0);
        expect(player.canDoubleJump).toBe(false);
    });

    it("full sequence: ground jump → air jump → a third jump attempt is blocked", () => {
        player.onGround = true;
        player.jump(false); // 1st jump (ground)
        expect(player.getVelocity().y).toBe(-0.95);
        expect(player.canDoubleJump).toBe(true);

        player.jump(false); // 2nd jump (double jump, still airborne)
        expect(player.getVelocity().y).toBe(-0.95);
        expect(player.canDoubleJump).toBe(false);

        player.addVelocity(0, 0.3); // simulate falling partway back down
        const vyBeforeThirdJump = player.getVelocity().y;
        player.jump(false); // 3rd jump attempt — should be blocked
        expect(player.getVelocity().y).toBe(vyBeforeThirdJump);
        expect(player.canDoubleJump).toBe(false);
    });

    it("jump(true) (forced jump) while airborne with canDoubleJump=false → still jumps and grants a fresh canDoubleJump", () => {
        player.onGround = false;
        player.canDoubleJump = false;
        player.jump(true);
        expect(player.getVelocity().y).toBe(-0.95);
        expect(player.canDoubleJump).toBe(true);
    });

    it("collideVertical() with vy > 0 → also sets canDoubleJump=true (landing refills the air jump)", () => {
        player.addVelocity(0, 0.3);
        player.collideVertical();
        expect(player.canDoubleJump).toBe(true);
    });

    it("collideVertical() with vy = 0 → canDoubleJump unchanged (stays false)", () => {
        player.collideVertical();
        expect(player.canDoubleJump).toBe(false);
    });

    it("collideVertical() with vy < 0 → canDoubleJump unchanged (stays false)", () => {
        player.jump(true); // sets vy = -0.95, and grants canDoubleJump as a side effect
        player.canDoubleJump = false; // simulate the double jump already having been used mid-air
        player.collideVertical();
        expect(player.canDoubleJump).toBe(false);
    });

    it("clone() copies canDoubleJump", () => {
        player.canDoubleJump = true;
        const cloned = player.clone();
        expect(cloned.canDoubleJump).toBe(true);
    });
});
