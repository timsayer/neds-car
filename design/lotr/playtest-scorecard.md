# Ned’s Car — Playtest scorecard and Phase 3 acceptance workbook (Markdown)
**Version 1.0 · 21 December 2026 · reusable template · no test results populated**

[Master storyboard](master-storyboard.md) · [Stage QA checklist](stage-quality-checklist.md) · [Visual continuity guide](visual-continuity-guide.md) · [Sound design plan](sound-design-plan.md)

## 1. Executive producer review — make this easy for Tim

The purpose is to let Tim play, enjoy and judge the race rather than require completion of 39 lengthy forms. The project manager and engineering testers maintain detailed evidence, populate the per-stage matrix and fix routine issues. Tim need only report what stood out, what was unclear or frustrating, and which parts look ready versus need work. A timestamp or scene name is sufficient. The team turns notes into a stage-specific ticket and shows a moving retest rather than repeatedly asking Tim to rediscover a defect.

**Quick playtest method:**
1. Play a continuous preview (batch or full route), normally at usual speed and usual phone/tablet controls. If a playable preview is unavailable, review the driver-eye AI/recorded run, but tag it **video-only** (not direct driving feel or device test).
2. Notice whether landmarks are clear and varied, actors recognizable, story actions happen at the right time, race is still a race and water/roads look and feel coherent. Avoid pausing every few seconds for a score.
3. After the run, give a short overall verdict, 2–4 highlights, any moments missed or confusing, poor graphics/audio and frustrating physical areas. Mark exact timestamp/landmark if possible. Optional per-stage scores only where useful.
4. The project manager attaches notes to stage IDs, groups issues and recommends next fixes. Return a shortlist of what was improved when requesting the next review. Do not interpret silence on a stage as acceptance, and do not interpret positive feedback on Phase 1 engineering as approval of finished graphics.

### Copy-and-paste quick review (Tim's optional template)

```text
Build / preview:
Played personally or watched AI/video:
Overall impression (1–5 or words):
Most enjoyable scenes:
Scenes I couldn't recognise or story I missed:
Graphics or animations that need work:
Driving / crossings / water / performance issues:
Sound I liked / disliked:
Approximate elapsed time:
Decision: good direction / needs fixes / approved for next milestone
```

If nothing else, one sentence such as “The Nazgûl look good, but I did not see them swept away; Moria felt too dark and I really liked the raft” is useful. Engineer logs associated stage IDs and exact issues rather than demanding scores. Tim's decision can approve a milestone while listing known minor polish exceptions; it is not a substitute for technical QA evidence. For a player-facing batch review, present its playable link, 2–5 timestamped highlights, blockers and known deviations — no dense technical spreadsheet unless Tim requests it.

## 2. Suggested scoring rubric (proposed, can be tuned with Tim)

For reviewers who want comparable results, use a simple 1–5 directional score per category; leave **N/T** or — if untested/insufficient evidence. Do not set missing data to zero or claim a numerical overall score with incomplete critical categories. A solid stage should commonly score 4 or better in critical visual/story/race dimensions after fixes. Numbers indicate priority, not an automatic pass.

| Score | Meaning |
|---:|---|
| 1 | Major issue: absent, broken, unreadable or severe disruption. |
| 2 | Significant redesign/rework needed; some intent apparent but unreliable. |
| 3 | Works at basic level; visible and playable but below desired polish or inconsistently readable. |
| 4 | Strong, clear, coherent in tested conditions; minor issues only. |
| 5 | Outstanding: memorable, scenic, legible and responsive without compromising the race. |
| N/T | Not tested; view did not establish the result (e.g. watched recording only, not drove). |

| Dimension | Weight if used | What to judge |
|---|---:|---|
| **Story / character (S)** | 30% | Can you describe what changed, why it mattered and who acted, without explanation? Is the action distinct from decorative scenery? |
| **Visual / environment (V)** | 25% | Recognisable location, original material/detail, coherent scale, lighting and moving character silhouettes. Consistent scenes and returned state. |
| **Race / route (R)** | 25% | Responsive steering, intuitive turns, fair same rule, actual bridges/portals/raft; no arbitrary cinematic delay, dead space or lost path. |
| **Continuity / pacing (C)** | 10% | Recurring actors/props, readable approach/reaction/after-effect, narrative transitions, actual scene timing and cumulative route objective. |
| **Sound / comfort (A)** | 10% | Original meaningful ambience, clear effects without repetitive monotone cues, appropriate engine feedback, no masking/peaks; still understandable muted. |

A weighted score is optional for project-manager prioritisation only. When all five are observed, calculation: **indicative % = 20 × (0.30S + 0.25V + 0.25R + 0.10C + 0.10A)**. Example (hypothetical, not a measured result): S4 V4 R5 C4 A3 → 83%. An outstanding visual score never compensates for a missing micro-story, unfair path or critical defect. For a video-only review mark R driving feel/handling as N/T unless the specific observation is directly visible; check timing/route visibility separately, not physical control experience. Tim can use words instead of numbers; do not assign a number on his behalf without explicit agreement. Suggested project-manager effort: high-dependency or low S/R first; V/A polish after hard issues. Any gate failure remains potentially blocking whatever average.

## 3. Release blockers and issue severity

Use severity independent of numerical score. Follow the [full stage checklist](stage-quality-checklist.md), including its U01–U12 universal checks.

| Severity | Definition and examples | Disposition |
|---|---|---|
| P0 — Blocking | Crash, wrong rank/finish/loop, stacked road layer snap or shortcut, broken mandatory route, loss of steering/control, race-changing cinematic delay, inaccessible lane, harmful full-screen flash, unauthorized copied asset or serious rights/security issue. | Must fix or provide verified rollback/supported equivalent before milestone. Stop releasing affected build; do not average away. |
| P1 — Major storytelling/quality | Key action absent, unreadable in actual fast/late arrival or silently replaced; wrong recurring character/object; active raft actually passive; missed waterfall rescue/flood/Balrog sequence; flagship location visually unrecognisable; significant sustained performance/visibility failure. | Required quality gate; address before full stage approval. If truly unresolved, escalate specific creative deviation to Tim. |
| P2 — Polish | Action understandable and race viable, but distracting prop repetition, awkward supporting gait, overly generic background, minor sound balance, sign placement or geometry presentation. | Fix in batch/Phase 3 as prioritized; explicit deferral may be accepted with evidence and known scope. |
| P3 — Optional improvement | Nice-to-have extra vista/detail or optional supporting cue after core quality met. | Backlog only if enhances scene without stretching race or compromising resources. |

Do not confuse “P0” hero priority used in storyboard with P0 defect severity. This scorecard severity labels actual issue impact. Missing or weak graphics may be expected in an interim greybox, but **release** gates still apply after art integration. The project manager records “placeholder — not approved” rather than inventing a defect result. Re-test fixes from the same condition and affected neighbouring stages; track any regressions.

## 4. Run record and test coverage

Complete per run, even for an AI camera preview:
```text
Run ID / date-time / tester:
Build commit / branch / preview URL:
Which master + QA/style/sound versions:
Variant: outbound 01–33 / full 01–39 / batch-clip / practice/lap
Human driving / AI driving / video only:
Device + OS / browser / viewport / quality:
Driving mode + controls:
Audio on/off + volume context (if relevant):
Other racers: none / AI / human, actual player count:
Run result + actual reference/fast/slow pace:
Measured elapsed (start/finish checkpoints) / stage split source:
Performance observations + measurements if available:
Recording URL / timestamp offset:
Known limitations / unanswered tests:
```

No invented device or FPS numbers. Use the actual game client, not a cinematic render. If instrumentation unavailable, describe observable issues and record video/source. Distinguish a local run from a multiplayer verified one; AI-only demonstration can substantiate road traversal and motion but cannot establish human tilt feel, audio comfort on a particular phone or online timing agreement. Do not assert an external tester approved when not tested.

**Coverage matrix:** mark pass/fail/not tested and link clip/test ID. All checks start unverified.
| Case | Scope | Result / evidence |
|---|---|---|
| T01 | Normal human landscape phone or tablet, full journey and normal mode, HUD + steering visible | TBD |
| T02 | Fast driver/AI normal route, all major action windows; record actual pace and recognition | TBD |
| T03 | Slow, late, varying arrival and each representative control mode/vehicle profile | TBD |
| T04 | Inside/outside legal lines, nearby vehicle occlusion at priority scenes; continuous progress | TBD |
| T05 | Multi-layer roads: two racers on overlapping projections at different heights, route order, checkpoint, recovery, hop fallback | TBD |
| T06 | Two or more actual multiplayer/AI scenarios; trailing drivers receive separate scene proof, repeated lap/reconnect where supported | TBD |
| T07 | Active Anduin raft + individual ferry seams; skillful line difference allowed on active section, no shared launch/dock queue | TBD |
| T08 | 52s Moria target, actual three-view Balrog progression, circle crossings and all seven city gate checks | TBD |
| T09 | Reduced graphic quality, mobile viewport, performance, low-light route visibility, large/tall/short vehicles | TBD |
| T10 | Audio normal, muted, reduced sounds; no story/action dependent on audio only, no harsh/strobing effects | TBD |
| T11 | One-way variant 01–33 finishes after Ring outcome; full 01–39 after homecoming; practice/lap/restart correct | TBD |
| T12 | Previous playable race/controls regression, current preview isolated, route version/leaderboard integrity | TBD |

Record all observed results, actual test evidence and limitations. Actual Phase 2 batches may cover a subset of T01–T12. Phase 3 should repeat relevant end-to-end checks after merging. Do not duplicate existing Phase 1 technology if regression found; reproduce, review interface and fix shared system once, then reverify affected uses.

## 5. All-stage quick review and timing checkpoints

These times are **cumulative reference-speed planning markers**, derived from v1.5 stage nominal durations, not actual clip timestamps and never forced waits. Real racers have different splits. Use video clock, location sign and story event to log actual timestamp; after playthrough compare observed full-duration and specific outliers. One-way finishes after stage33 at nominal 7:27; full route at 8:34 (514s, 86s headroom to 10 minutes). Don't automatically spend headroom by extending each stage. Moria 12–14 total 52s. If all other actions can be read without dead road, keep lower-end route budget; if a micro-story can't be understood at racing speed, improve view and action staging before lengthening.

**Columns:** overall stage feel (optional 1–5/words); story visible? (Y/N/partial/N/T); actual time or video timestamp; defect/notes. For engineering use, supplement with five-category scores and U-gate proof in section 6. Blank dash = not evaluated. A 39-row coverage sweep is a useful team task, but Tim is not expected to fill every row.
| Stage | Nominal window | One question to answer while racing | Overall | Visible? | Actual time / clip | Issue / notes |
|---|---:|---|---|---|---|---|
| 01 [Hobbiton](master-storyboard.md#stage-01-hobbiton) | 0:00–0:18 | Can you see both the dragon fly and Bilbo vanish, as distinct actions? | — | — | — | — |
| 02 [Brandywine River](master-storyboard.md#stage-02-ferry) | 0:18–0:28 | Did you see the ferry escape and pursuit stop? | — | — | — | — |
| 03 [Old Forest](master-storyboard.md#stage-03-oldforest) | 0:28–0:40 | Did the tree trap the hobbits and did somebody free them? | — | — | — | — |
| 04 [Tom Bombadil](master-storyboard.md#stage-04-bombadil) | 0:40–0:52 | Did you recognise Tom's house and see both characters interact? | — | — | — | — |
| 05 [Barrow-downs](master-storyboard.md#stage-05-barrows) | 0:52–1:04 | Did you see the barrow threat and rescue rather than just fog? | — | — | — | — |
| 06 [Bree](master-storyboard.md#stage-06-bree) | 1:04–1:17 | Did you actually enter the Prancing Pony yard and notice Strider? | — | — | — | — |
| 07 [Weathertop](master-storyboard.md#stage-07-weathertop) | 1:17–1:27 | Was the attack on Frodo and Strider's intervention clear? | — | — | — | — |
| 08 [Trollshaws](master-storyboard.md#stage-08-trolls) | 1:27–1:36 | Could you distinguish the three stone trolls from scenery? | — | — | — | — |
| 09 [Ford of Bruinen](master-storyboard.md#stage-09-ford) | 1:36–1:51 | Did you actually watch the riders get swept away before crossing? | — | — | — | — |
| 10 [Rivendell](master-storyboard.md#stage-10-rivendell) | 1:51–2:09 | Did you see the council as well as the waterfall and buildings? | — | — | — | — |
| 11 [Caradhras](master-storyboard.md#stage-11-caradhras) | 2:09–2:21 | Was it apparent that the company could not continue through the pass? | — | — | — | — |
| 12 [Doors of Durin](master-storyboard.md#stage-12-westgate) | 2:21–2:33 | Did the door open because of Gandalf, then did the group escape the water threat? | — | — | — | — |
| 13 [Dwarrowdelf](master-storyboard.md#stage-13-moria) | 2:33–2:51 | Did the hall feel multi-level and did you witness the tomb battle? | — | — | — | — |
| 14 [Khazad-dûm](master-storyboard.md#stage-14-balrog) | 2:51–3:13 | Was the same confrontation advancing from each angle, with a clear outcome? | — | — | — | — |
| 15 [Lothlórien](master-storyboard.md#stage-15-lorien) | 3:13–3:24 | Did you see the gift being given and received? | — | — | — | — |
| 16 [Argonath](master-storyboard.md#stage-16-argonath) | 3:24–3:42 | Did you feel in control on the river and see both statues? | — | — | — | — |
| 17 [Amon Hen](master-storyboard.md#stage-17-amonhen) | 3:42–3:53 | Did you see Boromir defend the hobbits and the Fellowship separate? | — | — | — | — |
| 18 [Emyn Muil](master-storyboard.md#stage-18-emyn) | 3:53–4:02 | Was Gollum clearly the suspicious creature who became a guide? | — | — | — | — |
| 19 [Fangorn](master-storyboard.md#stage-19-fangorn) | 4:02–4:14 | Was it clear that the tree was alive and gathering others? | — | — | — | — |
| 20 [Edoras](master-storyboard.md#stage-20-edoras) | 4:14–4:27 | Did you see the king’s restoration and preparations, not merely a hall? | — | — | — | — |
| 21 [Helm’s Deep](master-storyboard.md#stage-21-helmsdeep) | 4:27–4:43 | Did you enter the fortress, see defenders act and experience its height? | — | — | — | — |
| 22 [Isengard](master-storyboard.md#stage-22-isengard) | 4:43–4:57 | Were the Ents actively attacking, and did you see the results around Orthanc? | — | — | — | — |
| 23 [Dead Marshes](master-storyboard.md#stage-23-marsh) | 4:57–5:08 | Was the group actively following Gollum's warning? | — | — | — | — |
| 24 [Black Gate](master-storyboard.md#stage-24-blackgate) | 5:08–5:20 | Did you pass through a substantial gateway while seeing the travellers choose another way? | — | — | — | — |
| 25 [Ithilien](master-storyboard.md#stage-25-ithilien) | 5:20–5:32 | Did the ranger encounter and Frodo's mediation read clearly? | — | — | — | — |
| 26 [Paths of the Dead](master-storyboard.md#stage-26-dead) | 5:32–5:43 | Did the ghost army change from waiting to following Aragorn? | — | — | — | — |
| 27 [Minas Tirith](master-storyboard.md#stage-27-minas) | 5:43–6:03 | Did you feel you climbed a seven-level city, and see the White Tree? | — | — | — | — |
| 28 [Osgiliath](master-storyboard.md#stage-28-osgiliath) | 6:03–6:15 | Was the defenders' retreat visible inside the ruins? | — | — | — | — |
| 29 [Pelennor Fields](master-storyboard.md#stage-29-pelennor) | 6:15–6:31 | Did you actually ride WITH the Rohirrim for several seconds? | — | — | — | — |
| 30 [Minas Morgul](master-storyboard.md#stage-30-morgul) | 6:31–6:43 | Did you see the army depart and the travellers hide then climb? | — | — | — | — |
| 31 [Shelob](master-storyboard.md#stage-31-shelob) | 6:43–6:56 | Did the light from the earlier gift visibly drive Shelob back? | — | — | — | — |
| 32 [Barad-dûr](master-storyboard.md#stage-32-baraddur) | 6:56–7:10 | Did Sam help an exhausted Frodo and did the volcano grow nearer? | — | — | — | — |
| 33 [Mount Doom](master-storyboard.md#stage-33-doom) | 7:10–7:27 | Did you see the Ring fall before the eruption/collapse? | — | — | — | — |
| 34 [The Eagles](master-storyboard.md#stage-34-eagles) | 7:27–7:37 | Did the eagles really rescue the travellers or merely fly overhead? | — | — | — | — |
| 35 [Coronation](master-storyboard.md#stage-35-coronation) | 7:37–7:50 | Did you see an actual coronation and celebratory response? | — | — | — | — |
| 36 [Return valley](master-storyboard.md#stage-36-returnvalley) | 7:50–8:00 | Did Rivendell feel familiar but different and was there a farewell? | — | — | — | — |
| 37 [Scouring](master-storyboard.md#stage-37-scouring) | 8:00–8:12 | Did you understand the Shire was damaged and reclaimed? | — | — | — | — |
| 38 [Grey Havens](master-storyboard.md#stage-38-havens) | 8:12–8:24 | Did you actually see the ship depart after the farewell? | — | — | — | — |
| 39 [Home](master-storyboard.md#stage-39-home) | 8:24–8:34 | Did you see the homecoming before the race ended? | — | — | — | — |

## 6. Engineering stage result record (copy once per applicable stage/run)

Stage-specific checklist is in [stage-quality-checklist.md](stage-quality-checklist.md#3-stage-specific-minimum-checks). Do not file duplicate low-value issues where a shared asset defect has a root ticket; reference dependent affected stages.
```text
Stage ID / beat ID:
Build SHA / run ID / version:
Planned seconds / observed seconds / video time:
Story score S / Visual V / Race R / Continuity C / Audio A:
Optional weighted % only if five observed:
U01-U12 status + blocked/N/T with reason:
Scene-specific acceptance boxes + evidence:
Recognisable cast? Actual actions/time visible?:
Actual traverse? Upper/lower roads? Race fairness:
Normal and fastest / slow / both lines / nearby / trailing / replay clips:
Performance evidence/device/quality if measured:
Audio provenance + original asset notes:
Open defects and severity:
Stage status Proposed / Greybox / Asset-ready / Integrated / Tested / Approved:
Reviewer / explicit decision / exceptions / retest:
```

**Batched work tracking:** Batch1 01–10, Batch2 11–17, Batch3 18–25, Batch4 26–33, Batch5 34–39. Phase 2 integrates approved Phase 1 reusable systems; mark a dependency ready only after actual interface/build evidence and merge on preview first. If a stage is blocked, continue independent original art/animation or next tasks; don't redesign shared systems independently. Phase 3 checks across batches, not just isolated scenes. Table status below is deliberately blank.

| Batch | Greybox ready | Integrated | Story/route tested | P0/P1 open | Tim review / clip |
|---|---|---|---|---|---|
| 01–10 Hobbiton–Rivendell | — | — | — | — | — |
| 11–17 Caradhras–Amon Hen | — | — | — | — | — |
| 18–25 Emyn Muil–Ithilien | — | — | — | — | — |
| 26–33 Paths of the Dead–Mount Doom | — | — | — | — | — |
| 34–39 Rescue–Home | — | — | — | — | — |

## 7. Issue report and fix loop

```text
Issue ID / stage and beat / severity:
Build + mode/device/setting:
What I expected (storyboard/QA reference):
What happened (neutral observation, not assumed root cause):
How to reproduce / actual view position and pace:
Video / timestamp / optional still:
Race/graphics/story/audio impact:
Proposed owner and dependency:
Fix commit and what changed:
Retest same scenario + adjacent/reuse regression:
Status: open / in progress / awaiting dependency / retested pass / deferral with reason:
Tim decision only when significant (date and note):
```

Example **hypothetical, not a real defect**: “09 Ford, P1: from fast inside line, Rider silhouettes move behind the kart before visible surge. Expected visible upstream-to-downstream displacement before empty bank. Reference master 09/F05. Proposed adjust hero action staging and natural view window rather than slow all racers. Retest normal/fast/trailing plus safe lane; attach before/after moving clips.” This illustrates the level of evidence, not a claim about current game.

Root-cause approach: first prove actor/physics/route/video moment, then change the small shared mechanism or local authored placement. Do not simply add a label explaining what the player missed, increase scenery count, slow everyone or hide a real gameplay failure behind a scripted camera. For art improvements, compare old/new view from the actual distance before declaring fix. Record one shared actor/version fix (e.g. Gollum, phial) and retest dependent stages. For grade-separation failures use proven supported fallback after documenting departure from intended hop; don't remove the required orbit silently.

## 8. Tim-facing batch delivery note

Use a compact format at each milestone:
- **Playable link and exact build** (or video-only with honest label).
- Main improvements since prior review.
- Three especially important story views with timestamps.
- Known unverified items and P0/P1 defects, if any; don't hide them behind overall score.
- Actual observed timing / device & mode, testing scope.
- One decision if necessary; otherwise next work and retest plan.

A batch can be approved to continue with minor explicit exceptions. Maintain a stable test build rather than overwriting live content. Ask Tim only where significant creative departure or unresolved blocking choice is required.

## 9. Final Phase 3 sign-off

Release requires all 39 stage cards reviewed, actual story action and mandatory paths visible, accessible racing, no unresolved P0/P1, agreed original art/sound provenance, continuous fair clock and stable previously supported controls, visual quality consistent across batches, real multilevel/river race tests and corrected timing. The plan is 15 crossing destinations; record actual result and approved deviations. Compare both variants and cumulative timings against 5–10-minute objective; do not pretend nominal estimates are measurements. Show actual reference-play full route, fast visibility run and relevant device/multiplayer evidence. Actual deployment/rollback and leaderboard handling belong to engineering; verify exact tested version suitable for release. Tim's executive approval is explicit, not inferred from previous feedback.

**Revision history:** v1.0 — quick review template, optional five-axis rubric, defect severity, run metadata/test matrix, all 39 nominal timeline questions, issue flow and batch/release acceptance. All outcomes unpopulated; no indicative test scores reported as real.
