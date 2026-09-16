# Project 1: Side-Scroller

**Score: 67.0 / 90.0**

Graded: 2026-09-16 06:55 UTC

---

## ✓ R1 — 7.0 / 10.0

The team consistently used descriptive feature, asset, documentation, and fix branches, and the graph shows delivered work reaching main through merge commits. Most substantive commits are atomic and have specific messages, but a few messages are vague or combine concerns, so the evidence falls short of excellent consistency.

**Where to look:**

- `merges.txt:6` — Shows a descriptive feature branch delivered through a merge.
  > `4678274 Merge branch 'feature/map1' into 'main' (smalmheiri@wisc.edu)`
- `merges.txt:22` — Shows a clearly named fix branch and merge-based integration.
  > `f286026 Merge branch 'fix/parallax-scrolling' into 'main' (grodriguez34@wisc.edu)`
- `commit_sizes.txt:31` — This is a small, focused source change with a specific message; the extra asset files do not indicate source bundling.
  > `287e246 grodriguez34@wisc.edu  Play a sound when a shield pickup actually grants a shield
  3 files changed (1 source, 2 assets), +7 / -1`
- `commit_sizes.txt:35` — The message explicitly combines adding a map with fixing an unrelated powerup issue, which is a lapse in atomicity even though the source count is small.
  > `564eaa8 smalmheiri@wisc.edu  Add map3 with a new space background, and fix the dead green powerup
  5 files changed (1 source, 4 assets), +37 / -6`
  - *Fix:* Split unrelated map creation and powerup repair into separate commits with one specific subject per commit.
- `commit_sizes.txt:43` — The commit is atomic, but the subject is less informative than the team's stronger messages.
  > `2bb2a03 grodriguez34@wisc.edu  Format GameMap
  1 files changed (1 source, 0 assets), +1 / -4`
  - *Fix:* Replace generic subjects such as 'Format GameMap' with a specific description of what was reformatted and why.
- `commit_sizes.txt:79` — This is vague and contains a typo, weakening the otherwise clear commit-message pattern.
  > `78dc8a3 grodriguez34@wisc.edu  Made small chnage for activity #1
  1 files changed (1 source, 0 assets), +2 / -1`
  - *Fix:* Use an imperative, specific subject describing the actual code change, and proofread it before committing.

**Feedback:** Continue using descriptive branches and merge commits, while making every non-logging commit subject specific and separating unrelated fixes.

---

## ✓ R2 — 4.0 / 4.0

4/4 tests passed

| Test | Status | Message |
|------|--------|---------|
| protected CI/config files present and unmodified | ✓ passed |  |
| package.json scripts unmodified | ✓ passed |  |
| package.json shipped dependencies present (version changes allowed) | ✓ passed |  |
| main history is merge-based (no direct pushes of work) | ✓ passed |  |

---

## ✓ R3 — 4.0 / 4.0

3/3 tests passed

| Test | Status | Message |
|------|--------|---------|
| session logs present (found 155, need >= 3) | ✓ passed |  |
| logs span multiple days (3 distinct) | ✓ passed |  |
| every code author has logged sessions | ✓ passed |  |

---

## ✓ R4 — 14.0 / 14.0

17/17 tests passed

| Test | Status | Message |
|------|--------|---------|
| parallax test file unmodified | ✓ passed |  |
| vitest: computeParallaxX (parallax scrolling offset) returns 0 when camera is at the left edge | ✓ passed |  |
| vitest: computeParallaxX (parallax scrolling offset) returns a proportionally smaller offset than offsetX mid-map | ✓ passed |  |
| vitest: computeParallaxX (parallax scrolling offset) returns (myW - bgWidth) when camera is at the right edge | ✓ passed |  |
| vitest: computeParallaxX (parallax scrolling offset) background scrolls slower than the map for all mid-map positions | ✓ passed |  |
| hidden: computeParallaxX (hidden robustness guards) handles a single-screen map (mapWidth === myW) without dividing by zero | ✓ passed |  |
| hidden: computeParallaxX (hidden robustness guards) returns a finite number across assorted valid geometries | ✓ passed |  |
| hidden: computeParallaxX (hidden proportionality battery) scales an early-map offset by the geometry ratio | ✓ passed |  |
| hidden: computeParallaxX (hidden proportionality battery) scales a late-map offset by the geometry ratio | ✓ passed |  |
| hidden: computeParallaxX (hidden proportionality battery) holds on a different viewport size | ✓ passed |  |
| hidden: computeParallaxX (hidden proportionality battery) holds on a wide map with a small background | ✓ passed |  |
| hidden: computeParallaxX (hidden proportionality battery) is linear: half the camera travel gives half the background travel | ✓ passed |  |
| hidden: computeParallaxX (hidden regression cases) is exactly proportional at an interior camera position | ✓ passed |  |
| hidden: computeParallaxX (hidden regression cases) pins the background to the left edge at level start | ✓ passed |  |
| hidden: computeParallaxX (hidden regression cases) pins the background to its right edge at level end for a different geometry | ✓ passed |  |
| hidden: computeParallaxX (hidden regression cases) never scrolls the background faster than the camera | ✓ passed |  |
| computeParallaxX uses the layer geometry parameters | ✓ passed |  |

---

## ✓ R5 — 14.0 / 20.0

The team size is 2, and the submission adds two distinct features: an AMBITIOUS lives/shield system and a MODERATE double-jump mechanic. Both have genuine state and are integrated into GameMap, Player, and GameManager, but the lives system has an incomplete-looking zero-lives flow and the new PowerUp largely duplicates existing collectible behavior, preventing an excellent rating.

**Where to look:**

- `team_roster.txt:6` — Two meaningful feature contributions are expected, and the submission identifies two distinct gameplay mechanics.
  > `TEAM SIZE TO GRADE AGAINST: 2`
- `src/GameMap.ts:242` — The lives/shield mechanic has its own collision, decrement, enemy-death, and knockback logic, supporting an AMBITIOUS classification.
  > `} else if (this.lives > 0) {
                    this.lives -= 1;
                    s.setState(CreatureState.DYING);
                    ...
                    p.setPosition(... knockbackDir * this.KNOCKBACK_DISTANCE ...)`
- `src/Player.ts:33` — The double jump is a genuine MODERATE mechanic with dedicated state and distinct midair behavior.
  > `if (this.onGround \|\| forceJump) { ... this.canDoubleJump = true; ... } else if (this.canDoubleJump) {
            this.canDoubleJump = false;
            this.setVelocity(0, -this.JUMP_SPEED);`
- `src/GameMap.ts:258` — The zero-lives branch only transitions the player to DYING; no restart, explicit game-over handling, or recovery is shown in the diff.
  > `} else {
                    p.setState(CreatureState.DYING);
                }`
  - *Fix:* Implement and wire a clear zero-lives outcome, such as a game-over state with restart or level-reset behavior, and verify that it cannot leave the player permanently stuck.
- `src/GameMap.ts:274` — The new PowerUp restores the same lives state as the existing Music collectible, with no clearly distinct gameplay effect.
  > `} else if (p instanceof Music) { ... this.lives = Math.min(this.lives + 1, this.MAX_LIVES); ... } else if (p instanceof PowerUp) {
            this.lives = Math.min(this.lives + 1, this.MAX_LIVES);`
  - *Fix:* Give PowerUp behavior a distinct effect or feedback, such as a different shield duration, bonus, animation, or sound, rather than duplicating Music restoration.

**Feedback:** Complete and distinguish the lives/power-up flow, especially the zero-lives transition and PowerUp feedback, so both features are demonstrably robust in play.

---

## ✓ R6 — 4.0 / 13.0

The full suite passes and the added tests are meaningful behavioral tests for jump handling, double-jump state, enemy shields, knockback, and the updateSprite regression, with starter tests neither weakened nor deleted. However, overall diff coverage is only 31%, below the hard 60% threshold, with all changed ResourceManager and Settings lines uncovered and many GameMap lines uncovered. The parallax tests pass, but the evidence identifies them as existing tests rather than a new test targeting the parallax fix.

**Where to look:**

- `coverage_report.txt:3` — This is below the rubric's hard cap threshold of 60%, so the submission cannot exceed weak.
  > `OVERALL DIFF COVERAGE: 24/78 changed executable lines covered = 31%`
  - *Fix:* Add behavioral tests that execute and assert the uncovered changed branches, especially in GameMap, ResourceManager, and Settings, until diff coverage is at least 60%.
- `test_integrity.txt:3` — Starter tests were not weakened.
  > `Starter test files WEAKENED, i.e. lines removed or changed (must be none): none`
- `test_integrity.txt:6` — The team added focused tests for GameManager input handling and GameMap shield behavior.
  > `New test files added by the team: ['tests/GameManager.test.ts', 'tests/GameMap.shield.test.ts']`
- `vitest_output.txt:42` — This is a meaningful regression test asserting the knockback behavior rather than merely executing the method.
  > `✓ tests/GameMap.shield.test.ts > GameMap.updateSprite — knockback survives the y-phase position resync > preserves a shield knockback applied during the x-phase collision check`
- `vitest_output.txt:88` — Parallax behavior is tested, but this output does not establish that the team added a test for the parallax bug fix.
  > `✓ tests/GameMap.parallax.test.ts > GameMap.computeParallaxX (parallax scrolling offset) > returns 0 when camera is at the left edge`
  - *Fix:* Add a new regression test specifically reproducing the parallax bug and asserting the corrected result at the boundary or scenario that previously failed.
- `vitest_output.txt:94` — The complete Vitest suite passes.
  > `Tests 83 passed (83)`

**Feedback:** Broaden the suite to cover the 54 currently uncovered changed executable lines, and add an explicit parallax regression case tied to the fix rather than relying only on existing parallax tests.

---

## ✓ R7 — 7.0 / 10.0

The report shows the work is essentially complete on maps and audio, with all references resolving and only a cleanup leftover on disk, while the visual analysis says the artwork is highly cohesive overall. The main completeness issue is that 4 starter images remain unchanged and still referenced, which is a real but limited gap rather than a broad failure. That fits the 'good' band better than 'excellent' because the image replacement is not fully complete.

**Where to look:**

- `asset_report.txt:3` — Image replacement is not fully complete; four starter images still remain unchanged.
  > `IMAGES  — replaced: 14, NEW: 19, removed: 16, UNCHANGED FROM STARTER: 4`
  - *Fix:* Replace the remaining starter images so none are left unchanged and referenced.
- `asset_report.txt:4` — This is the key completeness failure for images: unchanged starter assets are still in use.
  > `VERDICT: INCOMPLETE — 4 of 34 starter images remain unchanged AND still referenced by the game; the requirement is zero.`
  - *Fix:* Update assets.json and the asset files so every starter image in use is replaced.
- `asset_report.txt:11` — Audio completeness is satisfied according to the report.
  > `VERDICT: COMPLETE — 0 of 5 starter audio remain unchanged and in use.`
- `asset_report.txt:15` — The map requirement is met: both starter maps were reworked and a new map was added.
  > `MAPS    — modified starter maps: ['assets/maps/map1.txt', 'assets/maps/map2.txt']; unchanged starter maps: none; new maps: ['assets/maps/map3.txt']`
- `asset_report.txt:16` — No broken references remain in the manifest.
  > `MANIFEST — assets.json references that do not resolve to files: none`

**Feedback:** The main fix is to finish replacing the remaining referenced starter images; once those are gone, this would move much closer to excellent.

---

## ✓ R8 — 6.0 / 8.0

Both roster members have documents with all three required sections, and grodriguez34 provides a specific frame-flow explanation plus a concrete AI prompt, shortcoming, and verifiable ai_log reference. However, smalmheiri's document is noticeably thinner: its AI account does not reference a session log, describe concrete prompts or iterations, or assess an AI shortcoming, so the set does not meet the excellent standard.

**Where to look:**

- `team_roster.txt:6` — The two submitted member documents can be compared against the complete roster size.
  > `TEAM SIZE TO GRADE AGAINST: 2`
- `docs/grodriguez34.md:21` — This is a substantive, project-specific explanation of the frame flow and names actual systems.
  > `During a normal game frame, Main.ts tells the GameManager to update the game. The GameManager updates the map, checks the player's keyboard using InputManager, and processes those inputs to do things like move or jump. After everything is updated, the game is drawn to the screen using the new positions and states of the player and other objects.`
- `docs/grodriguez34.md:29` — The AI account includes a concrete log path that appears in the ai_log index.
  > `**The log for this chat can be found here: ai_log/2026-09-15_13-38-48_1cc64c0a.md**`
- `docs/smalmheiri.md:20` — This identifies a tool and its broad use, but gives no session-log reference, concrete prompt/iteration details, or honest limitation assessment.
  > `I used GPT-5.6 Sol Image generator to create all the backgrounds. I asked it to generate the space themed images of Bascom hill, Camp Randal, and Kohl Center.`
  - *Fix:* Add the relevant ai_log filename, quote or summarize a concrete prompt and revision, explain how the generated output was incorporated, and identify at least one way the tool fell short.

**Feedback:** Strengthen smalmheiri's AI Tools Used section to match the specificity of the other document; also correct minor terminology and grammar issues during revision.

---

## ✓ R9 — 4.0 / 4.0

2/2 tests passed

| Test | Status | Message |
|------|--------|---------|
| lines-changed share is balanced | ✓ passed | minority share 38% (threshold 30%) — grodriguez34@wisc.edu: 509 (62%), smalmheiri@wisc.edu: 306 (38%) |
| file-touch share is balanced | ✓ passed | minority share 48% (threshold 30%) — grodriguez34@wisc.edu: 13 (52%), smalmheiri@wisc.edu: 12 (48%) |

---

## ✓ R10 — 3.0 / 3.0

5/5 tests passed

| Test | Status | Message |
|------|--------|---------|
| an in-game instructions/help screen exists | ✓ passed |  |
| movement keys (left/right arrow) documented | ✓ passed |  |
| jump key (space) documented | ✓ passed |  |
| menu toggle key ('m') documented | ✓ passed |  |
| fullscreen toggle key (escape) documented | ✓ passed |  |

---

