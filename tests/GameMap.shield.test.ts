import { describe, it, expect } from "vitest";
import { GameMap } from "../src/GameMap";
import { Player } from "../src/sprites/Player";
import { Grub, CreatureState } from "../src/sprites/Creature";

// Builds a GameMap instance without going through the constructor (which needs
// a fully-loaded ResourceManager and p5 DOM globals not present in this test
// environment). Object.create keeps the real prototype methods, so tests below
// call the actual shipped checkPlayerCollision/updateSprite, not a replica.
function makeGameMap(overrides: Partial<GameMap> = {}): GameMap {
    const map = Object.create(GameMap.prototype) as GameMap;
    map.lives = map.STARTING_LIVES ?? 3;
    map.KNOCKBACK_DISTANCE = 50;
    map.sprites = [];
    map.tiles = Array.from({ length: 20 }, () => [] as any[]);
    map.tile_size = 64;
    map.settings = { playEvents: false } as any;
    map.boop = { play: () => {} } as any;
    Object.assign(map, overrides);
    return map;
}

function makePlayer(x: number, y: number, size = 32): Player {
    const p = new Player();
    p.setPosition(x, y);
    (p as any).getImage = () => ({ width: size, height: size });
    return p;
}

function makeEnemy(x: number, y: number, size = 32): Grub {
    const e = new Grub();
    e.setPosition(x, y);
    (e as any).getImage = () => ({ width: size, height: size });
    return e;
}

describe("GameMap.checkPlayerCollision — enemy shield", () => {
    it("side contact with a life remaining kills the enemy, consumes a life, and spares the player", () => {
        const map = makeGameMap({ lives: 2 });
        const player = makePlayer(0, 0);
        const enemy = makeEnemy(10, 0); // overlapping, to the right
        map.sprites = [enemy];

        map.checkPlayerCollision(player, false);

        expect(map.lives).toBe(1);
        expect(enemy.getState()).toBe(CreatureState.DYING);
        expect(player.getState()).toBe(CreatureState.NORMAL);
    });

    it("knocks the player away (left) when the enemy is to the right", () => {
        const map = makeGameMap({ lives: 1 });
        const player = makePlayer(0, 0);
        const enemy = makeEnemy(10, 0);
        map.sprites = [enemy];

        map.checkPlayerCollision(player, false);

        expect(player.getPosition().x).toBe(0 - map.KNOCKBACK_DISTANCE);
    });

    it("knocks the player away (right) when the enemy is to the left", () => {
        const map = makeGameMap({ lives: 1 });
        const player = makePlayer(100, 0);
        const enemy = makeEnemy(90, 0); // overlapping, to the left
        map.sprites = [enemy];

        map.checkPlayerCollision(player, false);

        expect(player.getPosition().x).toBe(100 + map.KNOCKBACK_DISTANCE);
    });

    it("kills the player instead once lives are exhausted, leaving the enemy alive and lives unchanged", () => {
        const map = makeGameMap({ lives: 0 });
        const player = makePlayer(0, 0);
        const enemy = makeEnemy(10, 0);
        map.sprites = [enemy];

        map.checkPlayerCollision(player, false);

        expect(player.getState()).toBe(CreatureState.DYING);
        expect(enemy.getState()).toBe(CreatureState.NORMAL);
        expect(map.lives).toBe(0);
    });

    it("does not consume a life on a stomp kill (canKill=true)", () => {
        const map = makeGameMap({ lives: 2 });
        const player = makePlayer(0, 0);
        const enemy = makeEnemy(0, 0);
        map.sprites = [enemy];

        map.checkPlayerCollision(player, true);

        expect(enemy.getState()).toBe(CreatureState.DYING);
        expect(player.getState()).toBe(CreatureState.NORMAL);
        expect(map.lives).toBe(2);
    });

    it("does nothing when the player is not in the NORMAL state", () => {
        const map = makeGameMap({ lives: 2 });
        const player = makePlayer(0, 0);
        player.setState(CreatureState.DYING);
        const enemy = makeEnemy(10, 0);
        map.sprites = [enemy];

        map.checkPlayerCollision(player, false);

        expect(map.lives).toBe(2);
        expect(enemy.getState()).toBe(CreatureState.NORMAL);
    });

    it("does nothing when there is no overlapping sprite", () => {
        const map = makeGameMap({ lives: 2 });
        const player = makePlayer(0, 0);
        const enemy = makeEnemy(1000, 0); // far away
        map.sprites = [enemy];

        map.checkPlayerCollision(player, false);

        expect(map.lives).toBe(2);
        expect(player.getPosition().x).toBe(0);
    });
});

describe("GameMap.updateSprite — knockback survives the y-phase position resync", () => {
    it("preserves a shield knockback applied during the x-phase collision check", () => {
        // Regression test for a bug where updateSprite kept a stale local copy
        // of the player's x position and reapplied it after checkPlayerCollision
        // had already knocked the player back, silently undoing the push.
        const map = makeGameMap({ lives: 1 });
        const player = makePlayer(100, 0);
        const enemy = makeEnemy(120, 0); // overlapping, to the right

        // Player has no vertical/horizontal starting velocity to keep this deterministic;
        // gravity is applied but stays a negligible y-only shift within one frame.
        map.sprites = [enemy];

        map.updateSprite(player);

        expect(player.getPosition().x).toBe(100 - map.KNOCKBACK_DISTANCE);
        expect(map.lives).toBe(0);
        expect(enemy.getState()).toBe(CreatureState.DYING);
    });
});
