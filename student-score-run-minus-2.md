# Project 1: Side-Scroller

**Score: 38.8 / 90.0**

Graded: 2026-09-14 06:45 UTC

---

## ✓ R1 — 7.0 / 10.0

The evidence shows a consistent branch-and-merge workflow, including descriptive branches such as feature/double-jump and fix/parallax-scrolling, with work reaching main through merge commits. The substantive commits are small and generally atomic, but message quality has a few lapses, including a typo and a vague change description. Overall, this is strong discipline with minor inconsistencies rather than uniformly excellent practice.

**Where to look:**

- `gitlog.txt:11` — Shows a feature branch merged into main rather than simply appearing as an unmerged development line.
  > `11 \| *   5c1d4ef (HEAD, origin/main, origin/HEAD, main) Merge branch 'feature/double-jump' into 'main'`
- `gitlog.txt:30` — Uses a descriptive fix branch and an explicit merge commit; the branch name communicates the purpose of the work.
  > `30 \| * \| \|   f286026 Merge branch 'fix/parallax-scrolling' into 'main'`
- `commit_sizes.txt:4` — The feature commit is small, but its subject contains the typo 'feauret' and is less polished than the other messages.
  > `4 \| 6bc7798 smalmheiri@wisc.edu feauret: add double jump feature`
  - *Fix:* Correct the typo and use a consistently formatted subject such as 'feat: add double-jump support'.
- `commit_sizes.txt:13` — This message is vague and contains a typo; it does not clearly identify the logical change.
  > `13 \| 78dc8a3 grodriguez34@wisc.edu Made small chnage for activity #1`
  - *Fix:* Rewrite the subject to use imperative, specific wording that names the actual change, and correct 'chnage'.

**Feedback:** Continue using purpose-specific feature and fix branches, and review every non-automated commit subject for imperative mood, specificity, spelling, and consistent prefixes before merging.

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

## ✓ R3 — 2.7 / 4.0

2/3 tests passed

| Test | Status | Message |
|------|--------|---------|
| session logs present (found 18, need >= 3) | ✓ passed |  |
| logs span multiple days (1 distinct) | ✗ failed | All logs are from a single day — AI sessions were not logged throughout the project |
| every code author has logged sessions | ✓ passed |  |

---

## ✓ R4 — 13.2 / 14.0

16/17 tests passed

| Test | Status | Message |
|------|--------|---------|
| parallax test file unmodified | ✓ passed |  |
| vitest: computeParallaxX (parallax scrolling offset) returns 0 when camera is at the left edge | ✓ passed |  |
| vitest: computeParallaxX (parallax scrolling offset) returns a proportionally smaller offset than offsetX mid-map | ✓ passed |  |
| vitest: computeParallaxX (parallax scrolling offset) returns (myW - bgWidth) when camera is at the right edge | ✓ passed |  |
| vitest: computeParallaxX (parallax scrolling offset) background scrolls slower than the map for all mid-map positions | ✓ passed |  |
| hidden: computeParallaxX (hidden robustness guards) handles a single-screen map (mapWidth === myW) without dividing by zero | ✗ failed | AssertionError: expected false to be true // Object.is equality |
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

## ✓ R5 — 8.0 / 20.0

The team is graded as two members, but the diff shows only one qualifying feature: a genuine, stateful double-jump mechanic integrated with Player and GameManager, which is MODERATE. The parallax calculation is not a creditable feature under the grading notes, so the team has fewer distinct features than required and is capped at partial.

**Where to look:**

- `team_roster.txt:6` — The submission requires at least two distinct features.
  > `TEAM SIZE TO GRADE AGAINST: 2`
  - *Fix:* Add a second distinct, meaningful feature so the feature count matches the two-member team requirement.
- `src/sprites/Player.ts:34` — This supports a genuine MODERATE mechanic with distinct airborne state and behavior rather than a parameter tweak.
  > `} else if (this.canDoubleJump) {`
- `src/GameManager.ts:118` — The double-jump input is wired into the existing game loop and uses press-transition gating.
  > `if (this.jump.isBeginPress() && this.map.player.getState() == CreatureState.NORMAL)`
- `src/GameMap.ts:12` — This is a localized parallax calculation change; the grading notes explicitly exclude computeParallaxX/parallax changes from feature credit.
  > `return Math.trunc((offsetX * (myW - bgWidth)) / (myW - mapWidth));`
  - *Fix:* Implement an additional gameplay feature outside the separately graded parallax calculation, with its own state or behavior and game-loop integration.

**Feedback:** For an excellent-level submission, provide two distinct features, each at least MODERATE difficulty, and include complete handling for relevant edge cases.

---

## ✓ R6 — 0.0 / 13.0

The full suite passes (61 tests), and the existing suite includes meaningful parallax edge cases, but the team made no test changes or additions, so these cannot be credited as new testing work. Although diff coverage is 78%, the rubric requires meaningful new tests targeting the fix and features; with no meaningful new tests, this falls under poor.

**Where to look:**

- `test_integrity.txt:6` — The team added no tests, so it did not directly test the new behavior.
  > `6 \| New test files added by the team: NONE — no new tests found`
  - *Fix:* Add behavioral tests for the parallax fix and every newly implemented feature, including normal and boundary cases.
- `git diff f39e97fd6de59247acaec47501ff0c061ba8aa09 -- tests:2` — No existing tests were extended or modified by the team.
  > `[no changes vs f39e97fd6de59247acaec47501ff0c061ba8aa09]`
  - *Fix:* Commit test-file changes that assert expected outputs and state transitions for each new feature.
- `coverage_report.txt:3` — Coverage is reasonably high, but it reflects execution by the pre-existing suite rather than new tests supplied by the team.
  > `3 \| OVERALL DIFF COVERAGE: 7/9 changed executable lines covered = 78%`
  - *Fix:* Use the added tests to cover the currently uncovered changed lines, especially GameManager.ts line 119 and Player.ts line 87.
- `vitest_output.txt:72` — The suite passes, which is a strength but does not compensate for the absence of new tests.
  > `72 \| [2m      Tests  [22m  [1m[32m61 passed[39m[22m[90m (61)[39m`

**Feedback:** Preserve the starter tests and add a focused, behavioral test diff rather than relying on existing tests and aggregate coverage.

---

## ✓ R7 — 1.0 / 10.0

The report shows the submission is overwhelmingly incomplete: all 34 starter images remain unchanged, all 5 starter audio files remain unchanged, and no new map was added. With no artwork provided for cohesion and the assets appearing to be the starter set, this fits the lowest level rather than partial or good.

**Where to look:**

- `asset_report.txt:3` — No starter images were replaced, so the image asset requirement was not met.
  > `IMAGES  — replaced: 0, NEW: 0, removed: 0, UNCHANGED FROM STARTER: 34`
  - *Fix:* Replace the starter images with student-created assets so the report shows zero unchanged starter images.
- `asset_report.txt:40` — No starter audio files were replaced, so the audio asset requirement was not met.
  > `AUDIO   — replaced: 0, NEW: 0, removed: 0, UNCHANGED FROM STARTER: 5`
  - *Fix:* Replace the starter audio files with new assets so the report shows zero unchanged starter audio files.
- `asset_report.txt:48` — Both starter maps were left unchanged and no new map was added, which is a major completeness failure.
  > `MAPS    — modified starter maps: NONE; unchanged starter maps: ['assets/maps/map1.txt', 'assets/maps/map2.txt']; new maps: NONE (at least one required)`
  - *Fix:* Rework both starter maps and add at least one new map file.

**Feedback:** The submission needs a full asset pass: replace the starter images and audio, rework the starter maps, and add at least one new map. After that, verify the report shows zero unchanged starter assets and that all asset references resolve.

---

## ✓ R8 — 3.0 / 8.0

The team has two members, so two individual documents are required, but the docs index contains no member documents. Because at least one required document is missing, the submission is capped at weak regardless of the available AI session logs.

**Where to look:**

- `team_roster.txt:6` — This establishes that two member documents are required.
  > `TEAM SIZE TO GRADE AGAINST: 2`
  - *Fix:* Create one substantive docs/<login>.md document for each of the two roster members.
- `docs_index.txt:4` — The directory listing shows no docs/<login>.md files; only directory entries are present.
  > `drwxr-xr-x  2 grader grader 4096 Sep 14 06:45 ..`
  - *Fix:* Add both required documents, including substantive sections on repository/codebase organization, AI tools used with verifiable log references, and best practices learned.

**Feedback:** Ensure each document names the actual GameManager, ResourceManager, GameMap, and sprite hierarchy, explains frame data flow, and includes concrete AI prompts, usage decisions, shortcomings, and session-log filenames that appear in the index.

---

## ✓ R9 — 0.0 / 4.0

0/2 tests passed

| Test | Status | Message |
|------|--------|---------|
| lines-changed share is balanced | ✗ failed | only one contributing author — smalmheiri@wisc.edu: 25 (100%) |
| file-touch share is balanced | ✗ failed | only one contributing author — smalmheiri@wisc.edu: 5 (100%) |

---

## ✓ R10 — 0.0 / 3.0

0/5 tests passed

| Test | Status | Message |
|------|--------|---------|
| an in-game instructions/help screen exists | ✗ failed | No string literal in src/**/*.ts resembles player-facing instructions (looked for wording like 'instructions', 'how t... |
| movement keys (left/right arrow) documented | ✗ failed | Instructions text does not mention the left/right arrow keys used to move |
| jump key (space) documented | ✗ failed | Instructions text does not mention space/spacebar as the jump key |
| menu toggle key ('m') documented | ✗ failed | Instructions text does not mention 'm' as the key that opens/closes the menu |
| fullscreen toggle key (escape) documented | ✗ failed | Instructions text does not mention escape/esc as the fullscreen toggle key |

---

