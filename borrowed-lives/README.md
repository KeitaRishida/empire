# Borrowed Lives

**An anime-inspired, open-world body-swapping life simulator for iPad and the web.**

[Play the current build](https://keitarishida.github.io/empire/borrowed-lives/) · [v0.20 recovery build](https://keitarishida.github.io/empire/borrowed-lives-v020/)

## Project vision

Borrowed Lives is a free-roaming, single-player life simulation set in the fictional city of Lumen. The central fantasy is that the player can become another resident and experience their life: their appearance, movement style, occupation, finances, friendships, talents, home and daily routine. The city continues to function around the player. There is no forced deadline to return to an original identity, and no prescribed gender or romantic preference.

The intended feel combines the freedom, driving and streaming-world techniques of GTA Vice City, the everyday routines and relationships of The Sims, and the stylized anime aesthetic of games such as Genshin Impact. These are design inspirations, not requests to copy proprietary assets, characters or maps. The game should be enjoyable as a sandbox even if the player never engages with a story.

The original target is an iPad Pro 12.9-inch with M2, played in Safari or as an Add to Home Screen web app, with both touchscreen and physical keyboard controls. It should also work on other capable browsers. Prioritize fluidity, responsiveness, battery/memory limits and reliability over AAA-level visual complexity.

## Binding development priorities

The owner explicitly chose this order:

1. **Gameplay and mechanics FIRST (current phase).** Polish walking/running, feminine and masculine motion styles with an override independent of the avatar's appearance, camera, driving, collision, pedestrian navigation, indoor/outdoor transitions, NPC autonomy, physical interaction, social systems, meaningful economy, hobby minigames, controls, save integrity and bugs. Prefer making existing systems deeper and more reliable over adding shallow menu features.
2. **Environment SECOND.** Only once the owner considers gameplay and mechanics sufficiently polished, work on architecture, distinctive neighborhoods, building interiors, character variety, vegetation, lighting, textures, weather visuals, world density and aesthetic quality. Aim for an anime-inspired, less boxy city with near/far LOD, streaming, instanced geometry and shared textures rather than heavy assets.
3. **Story LAST.** Do not add or extend story arcs, scripted narrative, chapters or lore during phases 1 and 2. Keep the existing optional stories functional. Start story development only after the owner explicitly approves moving beyond mechanics and environment.

Do not silently advance to a later phase just because a new version has been released. A request like "keep updating" means continue improving the current phase. Do not create endless features at the expense of quality.

## Core gameplay and current implementation

The following is the feature baseline from v0.50.12 (Body & Style). It is a code inventory, not a claim that every feature has been playtested:

- Lumen: sixteen districts, a streamed open world, public venues and enterable interiors, three-room private apartment interiors and identity-specific households, time/weather cycles, seasonal foliage, festivals, a map, waypoint markers and optional fast travel.
- 54 named residents with occupations, schedules, needs, personal funds, appearance, relationship state and talents; NPCs work, eat, relax, shelter and attend events. Detailed anime VRM models load selectively; simpler fallback models and LOD help manage memory.
- Body swapping preserves each identity's independent life state. Do not reduce this to a cosmetic skin switch. Provide the player control over interaction mode and movement style. Keep relationships consensual and independent of character gender.
- Walking and running with smooth or direct movement response, analog dead zone and speed-based animations; adjustable third-person camera distance and look sensitivity, outdoor camera obstruction handling, first-person/portrait views, touch joystick and keyboard input. Resident taps can open an explicit interaction menu, talk or swap; indoor companion navigation routes around obstacles.
- Public and personal cars, AI traffic, parking, gridlock recovery, paint, tuning, courier/taxi jobs, driving cameras and time trials. v0.33 adds GTA III-inspired arcade momentum, rotated vehicle/building collision bounds, front/rear/side deformation of car bodies, damaged lights and bumpers, visible condition, reduced performance as damage accumulates, and paid repairs. Public and owned vehicle damage persists in the save. Car assets remain lightweight procedural geometry.
- Careers and work challenges; bank accounts, purchases, investments, business upgrades, housing styles and furnishings, reputation, weekly goals and achievements.
- Friendships, gifts, dialogue, dating, partners, scheduled meetups, messages, favors and one walking companion who can follow into public interiors and share activities.
- Fishing, cooking, gardening, music, arcade challenges, souvenirs and photography; individual progression and daily rewards.
- Optional existing identity chapters, Six Echoes and Second Observer narrative content. **Freeze story development for now.**
- Graphics modes: anime, anime performance and classic. Traffic, umbrellas and FPS display can be toggled. Preserve accessibility and recovery controls.

## Next mechanics work

Suggested priorities, to be adjusted after owner feedback and actual playtests:

- Verify the game launches and runs on iPad, including offline/update flow, and fix startup/runtime errors before adding systems.
- Improve motion acceleration/deceleration, foot sliding, animation transitions, camera clipping, touch/keyboard precision and intentional resident selection.
- Improve companion and NPC navigation around people and furniture, with natural idle activities, less clustering and stuck recovery; NPCs should live a believable life, not stand outside buildings in rain.
- Make driving physics and traffic feel consistent, with safe parking and reliable collision/controls.
- Make activities physically meaningful and rewarding; improve existing minigames, jobs and economy balance.
- Audit saving, identity swaps, room transitions, background pause, old-save migration, memory usage and frame rate.
- Only after these are solid, discuss the environment phase with the owner.

## Technical layout

- Repository: `keitarishida/empire`. It also hosts a separate business simulator; do not modify that game for Borrowed Lives requests.
- Primary game: `borrowed-lives/index.html` (HTML/CSS/JavaScript with Three.js and VRM character assets). Inspect the latest file before changing it; code and version evolve.
- PWA/offline support: inspect `borrowed-lives/sw.js`, manifest and asset paths when changing caching or deployment. Avoid breaking relative URLs and service-worker scope.
- Live release: GitHub Pages at `https://keitarishida.github.io/empire/borrowed-lives/`.
- Save key: `borrowed-lives-v1` in localStorage. Keep old saves compatible by normalizing new fields; do not clear existing progress.
- Pre-rollback save snapshot: `bl-pre-recovery-save`. Older builds may discard new fields when saving. Preserve/export newer progress before downgrading.
- The game pauses core gameplay while hidden. Avoid running timers, simulation or input in the background. Keep expensive rendering and navigation work bounded.
- Use low-overhead geometry, shared materials, texture reuse, bounded detailed avatar loading, and distance-based update rates. Avoid introducing heavy dependencies without a clear benefit.

## Update and recovery workflow

1. Fetch the current main game and this README; verify the actual version in source instead of relying on an old chat.
2. Create a backup branch named `borrowed-lives-backup-vX.YY` before a material release. Do not overwrite an existing known-good backup.
3. Make focused edits, keeping unrelated games, story content and save data intact.
4. Compile JavaScript for syntax checks and test changed logic, including edge cases and migration. Prefer actual browser/iPad playtesting when available. Syntax tests alone do not prove the game loads.
5. Commit the update with a descriptive message and bump the visible version. Keep this README's feature baseline and current phase accurate.
6. Report the exact committed version, tests actually performed, known limitations and rollback route. Do not claim GitHub Pages deployment, performance or live playtesting unless verified.

Existing recovery builds: `borrowed-lives-v020/` and `borrowed-lives-recovery/` (v0.13). The in-game recovery and save tools should remain accessible. Backup branches preserve source versions (including v0.30 through v0.36); a branch alone is not necessarily a separately deployed playable page. If introducing a new playable recovery build, keep it outside the current service worker scope and provide a route back.

## Instructions for a new chat / coding assistant

Read this document and the latest source, then inspect the repository's current state. Continue within the owner's current requested scope. v0.60 was an explicit authorization for environment and visual work; do not extend the story without approval. The owner prefers the assistant to make reasonable design decisions and implement improvements directly in GitHub, while keeping a reliable rollback option. Do not just propose changes when asked to build them. Be explicit about what was actually committed, tested and not verified.

A useful prompt in a new chat:

> Read `keitarishida/empire/borrowed-lives/README.md` and the latest game source. Continue developing Borrowed Lives according to the README. Preserve the current build, improve mechanics first, and do not extend the story until I approve the story phase.

## Development status

- Last documented build: **v0.61 — Material Realism**.
- Current phase: **Authorized visual overhaul (environment)**. The owner explicitly requested a full graphics overhaul on Dec 29; this is not authorization to add story content. Resume mechanics and/or visual polish per owner feedback.
- Previous release: v0.40.11 — Home Life.
- Previous updates passed JavaScript syntax and isolated logic checks; full rendered gameplay on the owner's iPad has not been confirmed by the assistant. Treat these as open verification tasks, not as guarantees.

## Release notes — v0.33 Motor City

- Gameplay/mechanics phase only; no narrative additions.
- Improved vehicle details with body-coloured bumpers, grilles, trim and plates; directional mesh dents and lights that darken when sufficiently damaged.
- Arcade handling with momentum, lateral grip, braking, wet-road traction, visible body lean and pitch. Oriented-box collision detection, small movement substeps, collision bounce and limited displacement of parked cars.
- Persistent front, rear, left and right damage for public and personal vehicles. Condition affects acceleration and top speed. Repair via **More → Vehicle condition & repairs**, keyboard **Z**, or personal garage. Repairs restore geometry and lights.
- v0.32 source backup: `borrowed-lives-backup-v0.32`. Existing playable v0.20 recovery remains available.
- Verification: three JavaScript scripts compiled and ten isolated tests passed covering damage defaults and limits, direction, collision separation/overlap/rotation and velocity response. Full browser gameplay, actual iPad FPS, appearance and live GitHub Pages deployment remain unverified. This is simplified arcade physics, not a full soft-body or rigid-body physics engine; AI vehicles continue to follow their routes.

## Release notes — v0.34 Grip

- Mechanics phase; no changes to story content.
- Handbrake turns with Shift or the touch Drift button, reduced lateral grip and sharper yaw, bounded skid marks, and brief camera impact feedback.
- Improved handling of overlapping collision bounds; safe vehicle recovery in More → Recover stuck vehicle (stop first). Recovery preserves damage and cancels the active driving contract.
- Driving jobs now check total vehicle speed including lateral slip before completing. Personal car damage is saved even when a parked personal vehicle is struck, and disposed private car shell geometry reduces resource retention.
- Backup branch: `borrowed-lives-backup-v0.33`. Existing playable v0.20 and v0.13 recovery remain available.
- Validation: all three JavaScript scripts compiled; eight isolated tests passed for acceleration, braking, lateral grip, handbrake yaw, wet grip, damage-related power, reverse steering and recovery candidate bounds. Actual rendered gameplay, handling feel, recovery integration and iPad frame rate remain unverified; live Pages deployment has not been confirmed.

## Release notes — v0.35 City Flow

- Mechanics phase only; no new stories or environment art.
- Local collision avoidance for the player, nearby NPC pedestrians and companions; pedestrians choose alternative movement directions around people and rotated vehicle footprints. Movement permits escape from existing overlaps rather than trapping residents.
- NPC path planning has bounded retry intervals and per-frame budgets. Arrivals near indoor entrances tolerate small crowds; repeated offscreen route failures may relocate distant NPCs to their scheduled destination.
- Public interior residents receive unoccupied, walkable positions and periodically walk to another valid location using indoor pathfinding. If no position is available they wait outside the rendered interior rather than stacking on top of another resident.
- More → Controls & movement → Reset pedestrian routes clears stale routes and retry state.
- Backup branch: `borrowed-lives-backup-v0.34`. Earlier recovery builds remain available.
- Verification: all three JavaScript scripts compiled; seven isolated tests passed for free movement, pedestrian avoidance, static obstructions, overlap escape, rotated vehicle clearance, vehicle avoidance and zero movement. Actual crowd behaviour, indoor navigation, game startup, rendered iPad performance and live Pages deployment remain unverified. This is local avoidance, not a full crowd physics simulation.

## Release notes — v0.36 Everyday Details

- Mechanics and reliability phase; no story or environment art changes.
- Contextual Q interactions near the bed, vanity, wardrobe and desk open relevant activities. The full home activities menu remains available. Q near public entrances enters the building; inside public venues it opens their activity menu.
- Private apartment location and interior position are preserved across reloads. Midnight (00:00) no longer incorrectly restores as 08:00. A save made while driving records a safe exit position when available rather than restoring the player inside the car. Driving contracts are not resumed on reload.
- Safe position searches for fast travel, loading and exiting interiors/vehicles avoid solid world geometry and parked/active traffic car footprints. More → Controls & movement → Check player position helps recover trapped pedestrians. Invalid resident indices are rejected.
- Backup branch: `borrowed-lives-backup-v0.35`; older playable recovery builds remain available.
- Validation: all three scripts compiled; five isolated safe-position tests passed (valid position, obstruction, no valid position, invalid coordinate and bounded search). Rendered startup, physical interactions, complete save restoration and actual iPad gameplay remain unverified; public deployment not confirmed.

## Dedicated polishing cycle — v0.36.1 to v0.36.20

The owner requested that versions 0.36.1 through 0.36.20 be reserved for polishing existing gameplay and mechanics. After v0.36.3, the owner explicitly requested a large map expansion, shops, underground interiors and purchasable apartments/garages as v0.40. This is an authorized exception to the polish sequence, not a general authorization to advance to story development. Patches 0.36.4–0.36.20 were not performed; their planned polish work remains relevant. Do not expand the story, start an environment redesign, add unrelated features or invent version bumps for work not performed. Each patch should be independently backed up, tested and documented. The version numbers below are intended focus areas, not commitments that these fixes have already been made. Adjust the order when real playtesting reveals higher-priority bugs; do not claim a system is polished without evidence.

| Patch | Planned polish focus | Status |
| --- | --- | --- |
| 0.36.1 | Input, modal isolation, save feedback | Committed; isolated tests passed |
| 0.36.2 | iPad menu touch and scrolling regression | Committed; isolated tests passed |
| 0.36.3 | Menu escape shortcuts, touch fallback and render pause | Committed; isolated tests passed |
| 0.36.4 | Camera stability and obstruction | Planned |
| 0.36.5 | Touch and keyboard control ergonomics | Planned |
| 0.36.6 | NPC route planning and crowd congestion | Planned |
| 0.36.7 | NPC daily routines and venue transitions | Planned |
| 0.36.8 | Indoor interactions and resident movement | Planned |
| 0.36.9 | Companion navigation and transitions | Planned |
| 0.36.10 | Conversation and body-swap reliability | Planned |
| 0.36.11 | Vehicle acceleration, braking and grip | Planned |
| 0.36.12 | Collision damage, contact response and recovery | Planned |
| 0.36.13 | AI traffic and pedestrian safety | Planned |
| 0.36.14 | Driving jobs and checkpoint accuracy | Planned |
| 0.36.15 | Careers, hobbies and minigame consistency | Planned |
| 0.36.16 | Economy, needs, progression and reward balance | Planned |
| 0.36.17 | Save migration and recovery safeguards | Planned |
| 0.36.18 | Memory, frame time and model-loading audit | Planned |
| 0.36.19 | PWA update, offline and background-pause audit | Planned |
| 0.36.20 | Regression testing and release stabilization | Planned |

## Release notes — v0.36.1 Input & Save Polish

- World keyboard shortcuts, joystick, camera drag and driving pedals are blocked by modals, the update sheet or inactive gameplay. Escape closes ordinary menus; arcade number keys still work in their minigame. Opening/closing regular menus clears held controls. Lost camera pointer capture is handled.
- Touch Activities and Q use the same context action; Q no longer exits vehicles unintentionally. Conversations require a nearby eligible resident. Existing story content is unchanged; automatic investigation ticks do not run behind menus.
- Manual save reports storage failure rather than unconditional success. Export is cancelled if saving current progress fails. Minimap resident dots use their world positions.
- Backup: `borrowed-lives-backup-v0.36`. Game commit: `d02532582ca044211189e0522a9861d239a3bded`.
- Verification: three JavaScript scripts compiled; eleven isolated input and storage tests passed. Full browser/iPad integration, startup and live deployment are still unverified. No claim of completed 0.36.2–0.36.20 work.

## Release notes — v0.36.2 Touch Menu Fix

- Owner reported touchscreen controls in the bottom-right More/settings menu stopped working when opened. Removed page-wide touch-action suppression; only game canvas, joystick and driving pedals suppress native gestures. Menu buttons permit vertical panning, have minimum 44px touch targets, and menus use native iOS momentum scrolling.
- A modal backdrop and explicit pointer-event isolation prevent world controls from intercepting menu touches. All panel types (including custom minigames) are observed for visibility changes. Pointer capture is explicitly released for joystick, camera and pedals when opening menus, with stale capture guarded. Standard menus reset scroll position on opening.
- Backup: `borrowed-lives-backup-v0.36.1`. Game commit: `5c493a8f2c2a6f9f91ddaa9ff50c71790be2a10e`.
- Verification: three scripts compiled; eight isolated modal-state and capture-release tests passed. Actual Safari/iPad touch scrolling and tapping require device verification. Walking responsiveness work deferred to a later polish patch; no narrative or environmental changes.

## Release notes — v0.36.3 Menu Escape

- Owner reports More/settings touch input still fails after v0.36.2. Added physical Backquote (`~` / unshifted backtick) as an Escape alias, including key-value fallback, while preserving text entry. An independent top-right ESC button appears whenever a menu or update dialog is open. Ordinary Escape continues to work; an in-progress update cannot be interrupted through this shortcut.
- Dedicated touch tap/swipe handling for the menu, ESC button, update card and right-side controls, with movement thresholds, duplicate click suppression and native mouse/keyboard click support. The menu is fixed-position, opaque and no longer uses backdrop blur. Paused 3D rendering while modal menus are open; the fishing timing minigame still advances when active.
- Backup: `borrowed-lives-backup-v0.36.2`. Game commit: `42a7121e5201085bff94fffcccb642745b8f36e0`.
- Validation: all three JavaScript scripts compiled and ten isolated shortcut/gesture tests passed. Real iPad touch input remains unverified; the original failure is not confirmed resolved. Animation polishing is deferred to another patch. No story or environment changes.

## Release notes — v0.40 City Expansion

- Owner explicitly requested v0.40, an expanded map, many different stores, interiors far below the map in the style of older GTA games, and purchasable apartments with working garages. No story additions.
- World bounds expanded from approximately 383 × 574 to 575 × 830 world units (2.17× rectangular land area). Streamed grid expanded from 54 to 117 chunks; 6 additional named districts: Eastport, Copper Industrial, Northgate, South Bay, Orchard Heights and High Street. Existing coordinates retained; map, pedestrian navigation, car collision boundaries and traffic routes extended. Nearby traffic selection retains the original 8/18 vehicle budget depending on graphics mode.
- 24 new named stores and facilities (grocery, bakeries, pharmacy/clinic, electronics/music, garage and motors, gym, fashion, restaurants, florists, bookshop, gallery, lounge and more). Stores have functional activities using shared interior templates appropriate to category, not 24 completely unique bespoke rooms or item systems. Existing 19 venues retained.
- Public and private interiors render in a separate scene group at Y=-120, with local movement and collision coordinates preserved. Avatar parents, camera, speech projection and player marker follow the interior layer. Surface city hidden during interior visits; interiors are constructed on demand. This is a teleport-based interior system, not physically connected stairs or elevators.
- Six independently purchasable physical apartment addresses with one-car garages: Eastport Apartments (650 cr), Copper Lofts (950 cr), Northgate Residence (1,300 cr), Coral Bay Apartments (1,600 cr), Orchard House (2,300 cr), High Street Penthouse (3,600 cr). Apartment interior shares the existing layout with property-specific décor/rest bonuses. Purchase at the property entrance; access from Money & ownership or city map. Active purchased apartment becomes H/home shortcut destination; original home remains selectable.
- Drive to an owned garage, stop within the entrance radius and press E (or Q / touchscreen Home/Activities), then confirm storage. Walk into the garage to see the parked car. Retrieve via Q/Activities at the garage. Stored public cars preserve model/slot/damage and are withheld from outdoor spawning; personal cars cannot be called or sold while stored. Bays are independent per identity and property. Public cars return to the ordinary public vehicle pool after retrieval. Garage storage is a proximity-triggered transition, not a continuous drive-through interior; retrieval places the vehicle in nearby clear space. One car per garage. Existing personal garage purchase/paint/tuning mechanics retained.
- Backup branch: `borrowed-lives-backup-v0.36.3`. Map/shops commit `0138ac74c035be729ee3b5f8ba76c8941a6833be`; ownership commit `04403c390569dfe433cbc7bb0219a9e66c622662`; integration commit `85e1f25a174b4417e664e250d7dcfe5f2749f375`. Previous playable recovery builds remain available.
- Verification: 3 scripts compiled, 8 isolated property normalization/deduplication tests and 3 traffic selection tests passed. Mocked procedural generation produced 117 chunks, 24 store entrances, 6 apartment entrances and 6 garage entrances with distinct IDs and clear entrance footprints. No full WebGL/browser/iPad runtime test performed; live GitHub Pages deployment and real frame rate are unverified. The outstanding touchscreen issue from v0.36.3 also still needs device confirmation.

## Release notes — v0.40.1 Controls

Owner requested familiar, sensible keyboard controls, specifically M for map, P for phone, tilde/backtick for pause/escape, E for entering a car, and unchanged WASD/arrow keys. E now exclusively enters/exits vehicles; F interacts with building entrances/exits and nearby furniture, and F or Q stores a car at an owned garage. The v0.40 garage instructions above are historical and superseded by this table.

| Key | Action |
| --- | --- |
| W A S D | Walk / drive (W accelerate, S reverse, A/D steer) |
| Arrow keys | Look / camera rotation |
| Shift | Run / drift |
| Space | Vehicle brake |
| E | Enter / exit vehicle |
| F | Interact with doors / furniture; store car near owned garage |
| Q | Contextual activities / store vehicle at owned garage |
| T | Talk to resident |
| 1–4 | Dialogue choices |
| M | City map |
| P | Phone |
| ~ / backtick / Esc | Open pause menu; close current menu or conversation |
| C | Camera |
| H | Home |
| V | Wardrobe |
| R | Driving contracts (courier, taxi, trial) |
| Z | Vehicle repair |
| L | Life menu |
| I | Carry bag |
| B | Money and ownership |
| K | Hobbies |
| N | Social |
| X | Companions |

Touch controls now include separate Map, Phone, Home, Interact and Pause actions; the fixed top-right ESC button remains available. Body swaps still use deliberate resident selection instead of an accidental keyboard shortcut. Less frequently used narrative and expansion menus remain reachable through the phone/life menus; no narrative changes. Pause uses the existing modal simulation/render pause. In-game reference is available in pause and More/settings. Startup, vehicle, doorway and garage hints updated.

Backup: `borrowed-lives-backup-v0.40`. Game commits: `2cd2a4ea35954fba4c77d922e4a82f87d47f2ca0` and `af305c0d89e468ba319ea5c236ed0f9b6ba4639f`. Three scripts compiled; 12 isolated keyboard mapping and context-selection tests passed. iPad physical keyboard, touch interaction, integrated gameplay and Pages deployment remain unverified.

## Release notes — v0.40.2 Express Yourself

- Owner wants more fluid character expressions and animation before further gameplay expansion, including the ability to express masculine body language in a feminine avatar (and vice versa). Animation choices are independent of avatar appearance and do not affect life statistics or relationships.
- Press **G** or tap **Express**; also accessible from Phone and the anime Wardrobe. Choose masculine, feminine or neutral gait, independent natural/confident/relaxed/reserved idle posture, seven facial presets (neutral, happy, smile, angry, sad, relaxed, surprised), and three facial intensity settings. Face and posture selections open a preview camera.
- **Carry my style between bodies** optionally preserves the player's gait, expression and posture across swaps; otherwise preferences are per identity. Persistent save fields migrate older saves to neutral facial expression and natural posture while retaining previous gait choices. Emotes are transient, not saved.
- Eight procedural anime-rig gestures: wave, nod, shake head, shrug, celebrate, thinking, bow and salute. Gestures fade in/out and are cancelled by movement. Improved gait blending, idle breathing, small shifts in weight, head motion and arm carriage. Facial expression weights blend over time, with staggered blinking. NPC speech triggers brief smiles and approximate mouth motion (not phoneme lip sync or voiced dialogue).
- Existing taxi/courier/vehicle/property gameplay is unchanged. No story or environment additions. No new external assets or animation libraries.
- Detailed face morphs and gestures require compatible VRM anime rigs; actual expression availability varies per model, and GLB/placeholder fallback avatars retain their existing animations. Unsupported face morphs are skipped. Procedural poses and gait transitions need real device visual testing; no promise of realistic motion capture or perfectly planted feet.
- Backup: `borrowed-lives-backup-v0.40.1`. Game commit: `da122f06de8afcdcb314f199b63f3fe3275eb60f`. Three scripts compiled and 13 isolated tests passed for migration, blending, gesture timing/cancellation, cross-body style and independence from other NPCs. Full WebGL animation appearance, iPad performance, touch input and Pages deployment remain unverified.

## Release notes — v0.40.3 Anime Recovery

- Owner reported anime characters missing after v0.40.2. Exact device-side cause remains unknown; live Pages could not be independently accessed. Prioritize restoring compatible VRM models without discarding the new expression controls.
- New animation errors are contained per avatar; fallback to the previous v0.40.1 gait, then a static VRM if necessary, rather than treating an animation error as a failed model load. Diagnostics record animation failures. Older-browser compatible own-property validation and invalid gesture guard added.
- Try VRM before GLB fallback. Validate model header and retry a failed cached local asset through a cache-bypassing URL when online. Manual retry uses the existing bounded nearby-resident queue. Startup **Retry anime characters** and More → **Restore anime characters** are available. Preserve explicitly chosen appearance names in saves, even when a fallback loads. No deletion of saved progress or model cache.
- Backup: `borrowed-lives-backup-v0.40.2`; game commit `7e6d3f057fd5e64cc4d77ac6a086d180080a6709`. Three scripts compiled; eight isolated animation-fallback and file-header tests passed. Actual anime asset download, rendering, iPad behaviour and public deployment still require verification. The original disappearance is not confirmed resolved.

## Release notes — v0.40.4 Dating

- Owner requested a dating system. Expanded the existing meetup and partner mechanics rather than creating a separate incompatible relationship system. No authored romance storyline, avatar-gender restrictions or changes to the existing taxi/courier gameplay.
- Press **J**, or open Phone → Dating & relationships. Browse residents, view relationship profiles, track a person, send date invitations and review up to 12 recent dates per pair. Existing friendship is separate from a new reciprocal romantic-interest score. Flirting in person unlocks at friendship 35 and is limited to once per pair per in-game day. Invitations normally require friendship 55 and interest 25; partners can arrange dates without those minimums. One appointment per identity per day. Invitations are accepted when eligibility rules are met; this is a deterministic relationship simulation, not independent complex NPC romantic decision-making.
- Choose from 13 date options (where the corresponding venue exists): free park, beach and garden walks; coffee, tea, dinner, desserts; books, gallery, cinema and arcade. Choose one of the available appointment times. NPC follows the existing meeting schedule, and both characters must be present at the venue during the appointment. Navigate there or wait using the dating menu. Talk to the date or use venue Activities to begin. Date costs are charged only at completion, not at invitation. Choose a conversational focus; the outing and focus matching the resident's preferences improve the result. Dates advance the in-game clock, improve friendship, mood and romantic interest, and generate a follow-up phone message. Existing walking companion mechanics are available afterward if the resident is nearby.
- Become partners by asking in person after at least two dates, friendship 80 and romantic interest 65. Ending romance requires confirmation and retains date history while resetting romantic interest. Bonds belong to identities rather than the controller's carried animation preferences. Existing dating and partner saves migrate automatically with seeded romantic interest; existing friendships, dates and other gameplay progress preserved. No exclusivity restriction was introduced; the existing relationship model permits multiple romantic bonds.
- Backup: `borrowed-lives-backup-v0.40.3`. Game commit: `87848f0bcdec94165f8e8263bc54426b83eccc64`. Three scripts compiled; 11 isolated tests passed for save migration, invitation eligibility/limits, date scoring, partner requirements and history bounds. Dates use existing menus and time advancement rather than bespoke couple animations or continuous shared activity cutscenes. Real iPad interactions, NPC arrival timing, anime rendering and public Pages deployment are unverified; the v0.40.3 anime recovery issue still requires device confirmation.

## Release notes — v0.40.5 Rest & Motion

- Owner requested sleep animations activated by approaching the bed and pressing Interact. In a private apartment (H/Home), approach the bed from its foot and press **F** or tap **Interact** to sleep until 07:00. Q/Activities near the bed opens a choice of full sleep or a one-hour nap. Both use a short, real-time procedural sequence: walk to the approach anchor, sit, lie back on the mattress, close eyes, breathe, wake and stand. Full sleep retains the existing energy, hunger and mood rewards; naps retain their existing benefit. Time advances once per completed or skipped rest.
- F/Interact at the vanity or desk now sits the character on the existing stool/chair. Q opens their contextual menus. Use F, Q, Escape/backtick or the fixed top-right Finish/Stand up button to exit the action. Seated actions do not advance time or pay rewards. Other movement and shortcuts are locked during the short furniture action; scene rendering continues with a dedicated camera. Backgrounding pauses the animation. Saves always record a safe standing anchor, not the temporary position on the bed or chair. Reloading does not resume the animation.
- Added four emotes under G/Express: Stretch, Yawn, Hands on hips, Little dance. A completed sleep/nap triggers a waking stretch when an anime model is loaded. Existing facial expression, gait and animation-recovery systems remain in place. Furniture posing uses VRM bones when supported; fallback avatars have simplified poses (GLB models retain their existing idle clip while the root lies/sits). No new story, environment or dating mechanics.
- Backup: `borrowed-lives-backup-v0.40.4`. Game commit: `ad5b08c77ccb4a760bb35cf485a5ce31f6265305`. Three scripts compiled; ten isolated furniture timeline and input-gating tests passed. Full WebGL pose alignment, bed/clothing clipping, sleep reward integration, iPad touchscreen/keyboard and live Pages deployment remain unverified. Procedural animations are not motion-captured clips.

## Release notes — v0.40.6 Seated Pose Fix

- Owner supplied an iPad screenshot of Hana sitting at the vanity with her legs directed away from the vanity, unnatural posture and hanging arms. Replaced hard-coded seated Euler leg angles with a two-link geometric solver using the individual VRM rig's measured thigh/shin lengths and forward direction of the actual furniture. Hip height is adjusted relative to the seat cushion, ankle targets aim toward the floor when reachable, and forearms are angled toward the lap. Lowered vanity stool, adjusted desk seating, and moved the seated camera toward a side view. Applies to bed-edge sitting too; feet may hang naturally from the taller bed.
- Added a short reverse sit-to-stand transition for vanity and desk. Sleep rewards, movement styles, date mechanics and other existing gameplay unchanged. No new story content.
- Backup: `borrowed-lives-backup-v0.40.5`. Game commit: `14cf0f3c57f4595b0b99c927c8eaee2beb39a743`. Three scripts compiled; seven isolated seating geometry checks passed, including 36 limb-length/height combinations. An initial overly strict knee-position assertion failed before commit; the target was adjusted and tests rerun successfully. Actual VRM bone retargeting, clothing clipping, posture and foot contact on Hana's specific avatar still need device verification. Live Pages deployment unverified.

## Release notes — v0.40.7 Keyboard Menus

- Owner confirmed the seated pose looks better and requested keyboard-only menu navigation. Arrow keys now navigate selectable controls in ordinary panels, the startup menu, update dialog, visible NPC dialogue, and grid-based career/hobby/arcade menus. The first enabled control is selected on opening; disabled or hidden items are skipped. The selection is visibly highlighted and scrolls into view as needed. Left/right support spatial movement in grids; vertical lists wrap at their ends. Enter or Space activates the highlighted choice. Home/End jump to first/last, Page Up/Down move eight choices. Tilde/backtick/Escape retains pause and close behavior. Existing number shortcuts and text-entry behavior remain. Touch and mouse are retained, and native focus synchronizes with the selection. Hardware event fallback handles missing or Unidentified keyboard codes.
- Gameplay movement and camera arrows remain unchanged outside menus. Furniture-action controls remain protected. Map destinations are keyboard-selectable through the venue list, not the clickable map canvas itself. No gameplay, environment, animation or story expansion in this patch.
- Backup: `borrowed-lives-backup-v0.40.6`. Game commits: `e442ecdc0bbbbabd296fbef7f232335c871b897e`, `462dfe68bbf90e5c7a5cb28a63f38f17307c4dfa`. Three scripts compiled; 15 isolated navigation/input tests and four event-code fallback tests passed. Physical iPad keyboard, Safari scrolling and real minigame integration remain unverified, as does live deployment.

## Release notes — v0.40.8 Living Interiors

- Owner supplied a studio screenshot showing residents standing around instead of working, and requested activity-specific indoor animations. Public rooms now expose actual furniture/display stations with separate walkable approach positions, occupancy reservations, a time-limited activity state and release/reassignment. Residents walk to stations, face the object, sit if appropriate, carry out procedural motions for approximately 18–38 seconds (longer for cinema), then move on. Fixed the previous routine that could repeatedly choose the same standing location. Each resident's station is exclusive; blocked or unreachable approaches are skipped/retried and overflow residents use available standing activities or walk elsewhere.
- Cafés, diners and restaurants: 12 seats per café room, plates/food/cups on tables, seated eating and drinking motions with held food/cup props and joint targets that move the hand between table and mouth. Libraries/bookshops: six seated reading stations, shelves and browsing, open books, lowered gaze, preference for seated study for most residents. Fashion stores: garment silhouettes, facing racks, reaching and looking at garments. Studios: six chairs with desks/screens/keyboards and seated typing. Grocery/electronics: shelf browsing. Arcade: play motions. Cinema: seated spectators. Gym: exercise motions. Clinic and garage/motor: counter or equipment inspection. Shared templates retained; these are procedural loops, not handcrafted motion-capture clips or independently simulated inventories.
- Reuses the v0.40.6 seating solver for varying VRM proportions. Non-VRM models retain simplified fallback poses. Talking to residents, companion invitations, body swaps, leaving rooms and resetting routes release stations and remove held props. Activity state is transient, not a new save schema; existing jobs, relationships, preferences and economy preserved. No new story content or player activity animation changes.
- Backup: `borrowed-lives-backup-v0.40.7`. Game commits: `ded8ac86dca589c7f862604888de44b79709bdd1`, `1f6b34f20c6700b624081da1f808ed1e1335eab4`. Three scripts compiled; nine isolated station reservation/preference tests passed. Mock room generation checked all 12 room templates: 112/112 station approach points walkable using static room collision rules. Actual route completion, chair alignment, motion quality, model-specific clipping, iPad FPS and live deployment remain unverified.

## Release notes — v0.40.9 Waypoint Control

- Owner reported being unable to remove a Find a person waypoint. Press **U** during gameplay to clear all manually selected resident, destination and mystery tracking. The top of the M/Map menu now shows current personal tracking and a Clear all waypoints action; the pause menu and More/Navigation also expose it. Selecting an already marked ordinary venue offers Remove waypoint. HUD and minimap are refreshed immediately.
- A saved Objective guidance ON/OFF option in the map and navigation menus hides automatic identity-story, project and chapter guidance without deleting progress. Active delivery/taxi and appointment markers are deliberately retained. Personal waypoints may still be set with guidance off. No story or gameplay expansion.
- Backup: `borrowed-lives-backup-v0.40.8`. Game commit: `c00ecfabd19620973392bd9efd2882e71c1fb8d9`. Three scripts compiled; four isolated clearing-state checks passed. Integrated iPad behaviour and Pages deployment remain unverified.


## Release notes — v0.40.10 City Variety

- Owner requested more vehicle types, character models and interiors. This is a focused mechanics/environment expansion; no new story arcs or unrelated game edits.
- Eight added drivable and purchasable models (14 total): Crescent Executive sedan, Orchard Touring wagon, Copper Ranger pickup, Eastport Parcel delivery van, Coral Breeze roadster, Nova Veloce hypercar, Northgate Trail off-road SUV and Petal City EV microcar. Each has its own lofted shell profile, stats, price and proportions; pickup bed, roadster seats, hypercar wing, off-road roof rack and van cargo panels add silhouette details. Public parking has eight additional slots, and the traffic fleet uses the expanded catalog. Existing damage, paint, tuning, repair, garage, taxi and courier systems are reused. Original 20 public parking slots and six vehicle model indices retain their mapping, including stored public vehicles. These remain arcade four-wheel vehicles, not motorbikes or a full rigid-body engine.
- Twelve appended named residents (54 total), with jobs, schedules and independent life state; existing resident indices are preserved. Twelve selectable anime appearance variants reuse the existing twelve VRM meshes and cached model buffers with hair/clothing material tint presets. These are colour-styled appearances, not twelve newly imported mesh assets; material naming/texture differences may limit the visual effect. Detailed avatar loading cap remains 12. Original resident defaults remain unchanged.
- Eight enterable venue definitions: Lumen Public Library, Eastport Courier Depot, Moonrise Music School, Orchard Art Museum, Northgate College, Coral Bay Hotel Lobby, Velvet Tea Lounge, Lantern Noodle House. The four added room templates (music, gallery, classroom and lounge) have furnishings, collision footprints, walkable approach positions and existing activity station types. New locations use unassigned streamed buildings with a nearest available fallback. Venue activities and NPC schedules reuse the existing simulation. No seamless physical elevator system or custom performance animations.
- Backup: `borrowed-lives-backup-v0.40.9`. Validation: three executable scripts syntax-compiled, import map parsed; isolated checks for old/new slot mappings, catalog/price alignment, unique vehicle names, positive dimensions and ordered loft rings, roster and variant counts, cache cap/save key and garage mapping passed. No actual browser/WebGL/iPad test or live Pages deployment confirmation; appearance tinting, exact parking placement, venue registration and NPC room navigation require device playtesting. No external asset downloads added.


## Release notes — v0.40.11 Home Life

- Owner requested apartment interiors and different household members for each character. Each identity now has a stable original household (including some who live alone); deterministic profiles define mother, father and adult older/younger siblings with names, ages, presence schedules and a weekly day off. Across the 54 playable residents there are 85 household-member records, 14 solo households, and up to four relatives in a household. Relatives are separate home-only NPCs, not new playable city residents; they do not participate in dating, swaps or the city job simulation. Purchased residences are private and relatives stay at the original home. Household bond, daily chat and shared-meal limits persist independently of other identities.
- H/Home enters a living room and kitchen with stove, sink, fridge, cabinets, dining table, sofa, TV and bookshelf. A room transition menu at the front doorway (F/Interact or Q/Activities), or Home activities → Rooms & exits, connects the bedroom and bathroom. Bathroom contains a tub, sink, mirror, toilet, storage and a shower/refresh activity. The bedroom retains its original furniture interaction anchors, sleep and vanity animations. Nine colour themes, property accent colours and mirrored living-room layouts vary the shared templates by identity. This is a three-room teleport transition system, not 54 independently handcrafted floor plans or seamless doors.
- Family NPCs are visible in the living room while home; they reserve furniture stations, walk around obstacles, and use existing eat/drink/read/watch/counter animations. Talk with T or tap a nearby relative, catch up or share a meal for a limited daily mood/relationship benefit. Relatives are represented as away/resting outside their home hours, not actually simulated in city streets or other private bedrooms. Up to two family VRM appearances reuse the existing cached rigs and share the global detailed-avatar cap; other relatives use lightweight procedural fallback avatars. No external assets or new story content.
- Existing 54 resident indices, car catalogue, controls and save key preserved. Old saves with a private-home interior but no room field restore to the bedroom; new saves record the selected room. Family data is normalized separately. Backup: `borrowed-lives-backup-v0.40.10`.
- Verification: three scripts syntax-compiled, import map parsed; isolated household diversity, unique ID, schedule and presence windows, day-off, bond migration, room migration, save and cap checks passed; mock geometry confirmed all 12 mirrored living-room station approaches plus room entry/door positions are statically walkable. No full WebGL/iPad run or live Pages verification; exact character appearance, seating alignment, dynamic pathing and frame rate remain unverified.

- Same-release follow-up: room-specific HUD hints, clear held activity props when changing rooms/leaving home, and bound new household route planning to one search per frame with a retry cooldown. All three scripts recompiled after these safeguards.


## Release notes — v0.50 Living Minds (experimental)

- Owner requested genuinely local free-text AI dialogue personalized to each resident, current playable identity and relationship. Added a Free-text conversation option to the in-world speech bubble, resident tap menu and home-family conversation menu. Text entry supports Enter to send and Shift+Enter for a new line; ordinary keyboard navigation, dialogue, dating, tasks and swap controls remain. The city and renderer pause while the conversation panel is open. On returning to ordinary dialogue, a simple text-based facial/gesture reaction is applied when supported. No new story arcs.
- Optional shared on-device model: [HuggingFaceTB/SmolLM2-360M-Instruct](https://huggingface.co/HuggingFaceTB/SmolLM2-360M-Instruct) (Apache-2.0), q4 ONNX weights (~388 MB), [Transformers.js 3.8.1](https://huggingface.co/docs/transformers.js/v3.8.1/index). Explicit opt-in via More → Local AI → Enable & test local model. A separate module worker downloads weights/runtime, uses WebGPU when available or WASM otherwise; CPU can be selected manually. No remote inference API, API key or chat text upload in the authored implementation. The worker is terminated on leaving the modal, cancellation, timeout or backgrounding; weights are browser-cached where available, and the service worker caches the pinned runtime and worker file. Offline availability depends on browser caching, quota and runtime behavior; model loading and real inference have NOT been tested on device. Default is clearly labeled Lite scripted fallback, which is also used on local inference failure. The model is not bundled with the initial game download.
- Prompt supplies NPC name, occupation, personality, background, speaker identity, real relationship/interest, mood, time, place, current activity and recent dialogue. Family members have strictly familial prompt context. A canonical pair key retains both directions of city-resident chats across body swaps; each family's memory is isolated to its owner and relative ID. Save/export includes up to 96 active pairs and 16 messages per pair (360 characters each); only six recent messages enter a prompt. Oldest pairs/turns age out. Explicit per-pair/all-history deletion available. This is bounded recent dialogue, not unlimited memory or fine-tuning. Dialogue is rendered as plain text, never executed. The engine owns all actual game transactions/romance/appointments; a deterministic daily social reward uses the existing chat limit. The small model may hallucinate, repeat itself or misunderstand relationships; its output is not authoritative game state.
- Backup: `borrowed-lives-backup-v0.40.11`. Validation: three executable HTML scripts, the model worker and service worker compiled; import map parsed. 12 isolated tests passed for pair scope, reversed identity access, family scope, migration, bounded memory, prompt context, fallback recall/boundaries, output cleanup and integration anchors. No real browser, WebGPU/WASM inference, offline installation, latency, iPad memory, actual generated dialogue quality or Pages deployment test performed. Keep Lite mode and ordinary dialogue available for recovery.


## v0.50.1 — Living Minds compatibility and roleplay

- User reported first setup took a long time and actual iPad chat fell back after "Range consisting of offset and length are out of bounds". Root cause not proven. Updated the pinned Transformers.js runtime to 4.3.2 (4.3 release notes advertise Safari 26+ WebGPU support); removed the custom WASM path override. Default Apple mobile compatibility uses WASM, while experimental WebGPU tries WASM in a fresh worker on setup failure. Same SmolLM2 model and q4 weights. Worker reports failure stage. Actual browser inference still unverified.
- Setup runs while the visible game is playable with a clickable status indicator, cancels explicitly, and no longer gets destroyed by ordinary menu close. Keep the model warm for three idle minutes, then release memory; cached weights may avoid downloading again. If app hides, cancel/release, resume setup manually using available cache; no promise of OS background execution. Draft retained during setup; retry Send once ready. Local worker failure remains clearly labelled Lite. Existing saves and memories preserved.
- First-person character roleplay with occupation, personality, biography, location, speaker identity, relationship-specific conversational style and four recent dialogue messages. Encourage natural reactions, personal opinions and boundaries rather than assistant-style responses. Reject common AI self-reference; Lite recognizes affectionate greetings and avoids repetitive generic assistant lines. Roleplay fidelity is not guaranteed with a 360M model. No generated text executes game actions.
- Compiled three HTML scripts, worker and SW. 8 isolated prompt/device-selection and mocked worker tests passed. Real iPad/WebGPU/CPU speed, memory, cache persistence and live deployment not verified. Backup: borrowed-lives-backup-v0.50.


## v0.50.2 — App-switch recovery

- Preserve the chat panel and draft during visibility changes. Keep idle initialized AI worker when possible; cancel active requests without a permanent fallback and automatically restore model setup when returning if interrupted. Re-send a cancelled draft. This cannot guarantee iPadOS will retain the page/worker or execute in the background.
- Rejected output retries once without history; invalid output no longer permanently locks the conversation into Lite. Actual device inference quality and app-switch recovery unverified. All three scripts syntax-compiled; isolated warm resume and interrupted-request resume tests passed. Backup: borrowed-lives-backup-v0.50.1.


## v0.50.3 — Optional dialogue models

- Choose SmolLM2 360M (existing default), Qwen2.5 0.5B Instruct or experimental 1.5B Instruct, using q4 ONNX weights. No forced downloads; only one worker/model active at a time. Lower sampling temperature, more generation headroom, trim incomplete trailing clauses, recognize compliments in Lite. Stronger models may be slower or exceed iPad browser memory. Actual inference and dialogue quality unverified. App-switch recovery from v0.50.2 retained. Three HTML scripts, worker and SW compiled; isolated incomplete-reply cleanup test passed.


## v0.50.4 — In-character dialogue hygiene

- Owner screenshots from v0.50.2 showed Hikari producing narrator instructions, cat persona and AI training discussion. Condense role instruction, explicitly establish human character, feed recent valid alternating user/assistant turns rather than transcript text in system prompt. Exclude scripted and recognized meta-leak replies from generation context without deleting saved history. Detect common meta leakage, remove stage directions, retain at most two complete spoken sentences; retry once with fresh context. Does not guarantee semantic coherence, and valid dialogue can sometimes be rejected. Model name shown in ready/reply status. Qwen model selection from v0.50.3 preserved, no automatic large download.
- Three HTML scripts compiled; eight isolated checks passed including actual screenshot excerpts, speaker protection, history exclusion, pair isolation and retry context. Real inference quality and deployment unverified.


## v0.50.5 — Readable background AI progress

- Owner reported iPadOS top-edge blur obscured the AI setup indicator. Move it to lower centre above nearby activity HUD; shift higher when driving, hide during modals/actions, use opaque high-contrast background without backdrop blur and larger wrapped text. Display progress bar and labelled percentage for current file only when reported by runtime; no invented overall download percent or ETA. Tap for full settings/status. Existing settings screen continues to display full progress text. No model, worker, save or download changes.
- Three HTML scripts compiled; mocked progress extraction, progress UI and completion checks passed. iPad visual layout not directly tested.


## v0.50.6 — Navigation and persistent AI setup

- GTA-inspired larger north-up radar with N, white body/vehicle-facing arrow, wider range while driving, green GPS route/target and distance. M → choose venue → Set GPS waypoint. GPS also prioritizes active job then tracked resident if no explicit place waypoint. Walking reuses existing navigation grid; driving uses static road-grid intersections, with collision-checked connectors and periodic recalculation. Approximate road guidance, not a lane-level routing engine; when no route exists only the destination diamond is shown. Destination distance is straight-line, not route length. Existing story markers and U clear remain.
- Fix setup restart: visibility changes no longer deliberately terminate an active model download/initialization; pause its watchdog while hidden and rearm on return. OS can still suspend or evict the page, and interrupted partial files may need redownload. Reuse ready worker when compatible, extend idle retention to five minutes, load-only setup avoids generating a test reply. First chat can still require warmup. No changes to model weights, cache format or actual network throughput.
- Three scripts compiled; five isolated checks (road route/no-route, compass, load-only setup, mock visibility retention) passed. Real iPad switching, layout, navigation and loading speeds not verified. Backup borrowed-lives-backup-v0.50.5.


## v0.50.7 — Custom Garage

- Most Wanted-inspired personal-car customization: 15 categories, 51 non-stock selections, including spoilers, hoods, roof scoops, rims, body kits, exhaust trim, vinyls, underglow, engine/motor, transmission, induction, tires, brakes, suspension and nitro. Existing paint and legacy tuning retained. Lightweight procedural attachments; roofless cars cannot take roof scoops and vans cannot take hood mods. No imported assets. Preview using existing renderer and rotate button. Purchased parts owned per identity and can be reinstalled free; old saves default to stock, existing tuning preserved. Changes appear when calling or retrieving car. Performance changes affect arcade physics; EV upgrades represent drive gearing/power controller and boost, not literal combustion nitrous. Hold X while accelerating or touch N2O to boost; X still companions on foot. 3/5/8 second tanks recharge slowly when not boosting, brake prevents activation. Charge is per spawned vehicle, not a persistent consumable. GPS and AI preserved.
- Three HTML scripts compiled; 10 isolated catalog/transaction/migration/stats/nitro/control checks passed. Actual WebGL rendering, fit on all shells, handling and iPad playtesting not verified. Backup borrowed-lives-backup-v0.50.6.


## v0.50.8 — Menu Revamp

- Owner requested clean categorized phone and settings instead of long mixed lists. Phone P: Social, My identity, City & travel, Money & ownership, Goals & stories, Settings & help. Settings: AI, Graphics & world, Controls & camera, Navigation, Vehicles, Updates & storage, Character assets. Life, money/ownership, Living Lumen, explore/progress and home activity hubs also split into categories with two-column responsive category cards, submenus and Back/Close. Original item handlers and disabled conditions retained; single-item categories open directly, deeper legacy back links may return to their original hub. All keyboard bindings and spatial keyboard menu navigation retained. Contacts sorted alphabetically and paginated 12 per page; map still clickable but long destination list moved to paginated Browse destinations. Existing garage categories unchanged. No save schema or game mechanics changes.
- 3 scripts compiled; 9 isolated structural/menu coverage and pagination checks passed. Actual iPad layout, keyboard focus and touch behavior not directly playtested. Backup borrowed-lives-backup-v0.50.7.


## v0.50.9 — Free Camera

- Owner requested camera movement below floor level. Default free/noclip camera supports nearly 170 degrees vertical orbit (±1.48 radians), consistent touch/wheel/keyboard pitch range, true spherical orbit in walking, character and car chase views, improved first-person vertical look. No building or room camera clamps in free mode. Broad ground/floor geometry temporarily hidden during below-floor rendering, including flagged instance batches; restored after render. Some furniture or small floor decorations may still obscure the view; underside/void geometry may be visible. Character physics, navigation and collisions unchanged. Protected option and reset angle in Controls & movement. Fixed hood camera and scripted furniture cinematics retained.
- 3 scripts compiled; 7 isolated math/geometry/structural checks passed. Real browser/iPad rendering not tested. Backup borrowed-lives-backup-v0.50.8.


## v0.50.10 — Motorsport & courier routes

- Mechanics-focused expansion, chosen by developer in response to broad request for more updates; story remains frozen. R opens categorized driving contracts. Select validated existing traffic circuits or three-leg sprints, fixed start per course, live checkpoint timer and GPS priority, separate personal bests and daily completion rewards per identity/course. Existing legacy trial records retained. 30-second drift challenge scores actual speed and lateral slip, combo capped at 3x and collisions penalize score. 100-point minimum for daily reward. Three-stop courier route uses safe available destinations, pays accumulated delivery fees and completion bonus (if no safe next stop, pays completed legs); cancel loses unfinished contract. No new traffic racers or scripted story. Previous saves normalized. Existing vehicle customization, nitro, camera, and controls retained.
- 3 scripts compiled; 9 isolated course, reward, migration, drift and structural checks passed. Real browser/iPad course accessibility, drift balance, and job completion untested. Backup borrowed-lives-backup-v0.50.9.


## v0.50.11 — Rivals & Collection

- Mechanics update: each identity can own up to five personal cars, each with independent paint, damage, tuning and purchased parts. Legacy single-car saves migrate to active slot; inactive cars are stored in inventory. Buying selects the new car; switching or selling preserves other cars. One active spawned personal car and one active personal property bay; retrieve the active car before switching if stored, exit driving first. No new physical multi-car garage geometry. B → Vehicles → Personal garage → My car collection / Buy another vehicle.
- R → Motorsport → Rival races: one-lap races on existing validated road courses, two visible lightweight route-following opponents with distinct speed profiles, acceleration and corner slowdown, live rank, finish result and per-identity wins. Rivals are non-colliding (including traffic) to avoid gridlock; not full physics or autonomous overtaking. First daily win pays 240 cr base plus talent modifier. Normal time trials, GPS and jobs retained. Race cancels on leaving car or starting other incompatible activity; opponent meshes removed. Story frozen.
- 3 scripts compiled; 14 isolated collection, migration, route interpolation, ranking and integration checks passed. Real browser/iPad performance, car previews, race pacing and track accessibility unverified. Backup borrowed-lives-backup-v0.50.10.


## v0.50.12 — Body & Style

- Wardrobe: use existing textured rigged VRM garment materials (no polygonal clothing overlays), conservative material-name grouping for tops, bottoms, one-piece outfits, shoes and hair. Original material colors retained for reset; coordinated palettes and individual colors preserve geometry, textures, face and body; three saved color looks per identity, save migration and reapplication after model load. Actual garment silhouettes are baked into current avatar assets; these are palette edits, not interchangeable clothing meshes. Some models lack recognizable material groups; unsupported controls are disabled. Complete avatar changes remain a separate legacy option.
- Body studio: squat workout, balance, yoga, freestyle dance, fashion pose, playful raised-hand pose and heart-like arm pose use existing humanoid bones; timed blended animation with movement cancellation. Four exercise activities have small once-per-day rewards, identity-specific state, and care daily tag. No finger-level pose animation, cloth physics or new models. Camera uses existing character view; expressions, movement styles and prior features retained. Story frozen.
- 3 HTML scripts compiled; 12 isolated material classification, save migration, pose math and structural checks passed. Actual material coverage, deformation, wardrobe fit and iPad rendering not verified. Backup borrowed-lives-backup-v0.50.11.


## v0.60 — Lumen Reimagined

- Owner explicitly requested a major graphics overhaul, with iPad Pro M2 compatibility as the performance target. Existing city footprint, collision geometry, resident identities, VRM assets, model URLs, gameplay, story, touch/keyboard actions, save key, service worker cache and recovery builds remain intact.
- Six architectural palettes; detailed four-sided window bands and night illumination, stylized roofing and rooftop details. Shared façade atlases and per-instance colors consolidate distant building and roof geometry. Terrain surface maps are generated in memory and projected in world units on streets, paving, grass, sand and water. Ocean surface UV offset is animated. Existing trees use shared sculpted canopy geometry and keep seasonal tinting.
- Atmospheric gradient sky with animated cloud texture sampling, sun, moon, stars and weather blending; localized directional shadows, fog and wet pavement tint/roughness; textured public and private room floors and warmer interior lighting. Painted car material with compact procedural reflection map on Adaptive; Performance uses standard paint material without the reflection-map generation. Existing car models, customization and damage remain compatible.
- Refreshed HUD, menu, title screen, touch control palette and large landscape control layout. Graphics modes retain the original stored values: anime = Lumen Adaptive; performance = Lumen Performance; classic = classic architecture/lighting. Adaptive and Performance cap resolution to roughly 2.2M or 1.35M pixels respectively and adapt according to observed rendered frame intervals, with lower limits, hysteresis, reduced shadow-map size, every-other-frame shadow refresh, smaller Performance streaming/visibility distances and no full-screen postprocessing. FPS badge shows render scale. No new large downloads or libraries. This is not an avatar-model replacement.
- Restored the missing assetErrors map used by the existing model loader and diagnostic menu.
- Validation: all three executable scripts passed JavaScript syntax checks. A browser with a test renderer (real Three.js scene graph, WebGL substituted because cloud browser GPU access is disabled) initialized the game, loaded an anime avatar, entered/exited an apartment, opened graphics settings and reloaded a saved session in Performance mode. Scene traversal found no invalid mesh positions or missing geometry/material and checked the surface shader injection. Real WebGL shader compilation, rendered appearance, iPad FPS/battery usage, full gameplay and offline mode remain unverified.
- Backup branch: `borrowed-lives-backup-v0.50.12` (9e32d26f814833f5e4e1150b2dc6020e7ad3fafd). Existing v0.20/v0.13 playable recovery options remain accessible.


## Release notes — v0.61 Material Realism

- Twelve photographic material sets (asphalt, pavement, lawn, sand, oak, ceramic tile, carpet, plaster, brick, concrete, roof tile, marble) from Poly Haven and ambientCG, with CC0 source attribution in `assets/materials-v061/manifest.json`. Shared, versioned WebP maps: 1024px color, 512px tangent-space normals, 256px roughness; approximately 2.64 MB total on disk. No additional geometry, character models or external runtime asset dependency.
- Adaptive uses the color/normal/roughness maps; Performance uses color maps only. The illustrated v0.60 surfaces remain selectable and also serve as loading/error fallbacks. Preserve the anime residents, lighting palette, existing game mechanics, narrative and save key. World-space UV projection and color-aware static instancing help reduce stretching and draw calls.
- Offline downloads include the complete material pack; old cached character and game assets are retained. Source backup: `borrowed-lives-backup-v0.60`.
- Verification: JavaScript syntax and all 36 material files checked. Browser integration with a test-only renderer confirmed texture decoding and binding to the real Three.js scene, normal/roughness maps in Adaptive, color-only Performance, illustrated fallback, home entry/exit and save preservation across mode switching. Cloud WebGL was unavailable; actual rendered appearance, sustained frame rate and thermal performance on iPad Pro M2 require hardware playtesting. The test-only renderer is not included in the release.

