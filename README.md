# Hacker Card Market Simulator V3.3 — Cyberpunk Complete Edition

V3.3 is a cumulative cyberpunk visual, duel, inventory, marketplace, economy, and AI upgrade built on the existing single-player source. It retains the procedural Three.js shop, NPCs, furniture placement, card collection/evolution, business simulator, local AI duels, Campaign, Boss challenges, leagues, achievements, missions, and local progression.

## V3.1 Modern 3D changes

- **Studio environment lighting:** procedural PMREM room environment adds image-based reflections to physically based materials without downloading HDR files.
- **Modern retail architecture:** layered wall panels, metal skirting, ceiling coffers, display bays with glass, wayfinding strips, and decorative plants add depth to the shop.
- **Enhanced NPC models:** procedural humanoids now include layered clothing, segmented limbs, detailed facial features, wearable accessories, shoes, and articulated elbow/leg animation.
- **Premium duel arena:** added concentric holographic rings, illuminated pylons, improved metallic surfaces, and more dramatic arena lighting.
- **Material and camera pass:** refined floor response, ACES exposure, environment reflections, shadow bias, and a narrower first-person field of view.
- **Android-aware quality presets:** the existing Low/Medium/High presets remain in place to control shadows, bloom, and render resolution.

## Retained V3.0 release-hardening changes

- **Graphics budget:** Low/Medium/High presets remain available; renderer resolution is now capped by a pixel budget to reduce render-target memory pressure on high-DPI devices and large displays.
- **Reduced motion:** the setting now suppresses cosmetic bobbing, rotation, and attack/reveal motion while allowing gameplay timers and outcomes to complete.
- **Background lifecycle:** simulation pauses while the document is hidden and resets its fixed-step accumulator when visibility changes, avoiding catch-up spikes after app switching.
- **WebGL lifecycle:** context loss is handled without repeatedly rendering into a lost context; post-processing is rebuilt after context restoration.
- **Resource cleanup:** world geometry, materials, textures, renderer resources, event listeners, and audio context are disposed during page teardown.
- **Save recovery:** corrupt/missing primary saves can be recovered from a validated backup and the primary record repaired. Storage failures are exposed in Settings while gameplay remains available in memory.
- **Save portability:** Settings now supports JSON export and validated JSON import. Imports pass through the existing versioned sanitizer; V1/V2/V3 saves normalize to the current V3 schema.
- **Regression coverage:** added tests for backup recovery, save export/import, storage quota failure, and corrected the V1 migration assertion to expect the current V3 schema.

## Retained systems

- 3D shop world, interactive NPCs, furniture, customers, cashier, collection cabinet, deck forge, and touch controls.
- Card collection, upgrade, fusion, evolution, crafting, themed packs, and card trading.
- Campaign, ranked league, four Boss challenges, tournament, achievements, daily/weekly missions, and local AI duels.
- Staff, payroll, business expansion, pricing, rentals, warehouse, and stock management.
- Android-oriented touch controls, adjustable graphics quality, local save and backup.

## Run and verify

```bash
npm install
npm run typecheck
npm test
npm run build
npm run smoke
```

For Android, run the build workflow or build the web app before syncing the Capacitor Android wrapper. Physical Android testing is still required for FPS, thermal behavior, touch controls, WebGL context restoration, audio lifecycle, and save import/export.

## Modern 3D scope and limitations

This upgrade keeps the game fully 3D and improves the procedural art direction. Characters and props are still generated from Three.js geometry; this package does not include externally authored high-detail GLB/FBX character assets, 4K texture sets, facial motion capture, or a full skeletal animation library. Those require dedicated art assets and a separate asset-production/integration pass. The visual direction is stylized modern 3D, not photorealistic AAA.

## Release status

Source implementation and regression tests are included. This environment could not complete dependency installation from the npm registry, so typecheck, Vitest, production build, smoke test, APK compilation, and physical-device QA remain unverified. V3.1 is packaged as a modern-3D upgrade candidate, not certified as production-ready.

## V3.3 Cyberpunk Complete changes

- Holographic rarity-tinted cards with animated foil and scanline effects retained from V3.2.2.
- Cyberpunk NPC wearable details and upgraded store presentation.
- Duel particle bursts, shield-like energy effects, and restrained cinematic camera shake.
- Premium inventory vault summary and Nexus Exchange market terminal.
- Hourly dynamic card prices influenced by rarity, local supply, and transaction momentum.
- NPC shoppers react to budgets and product prices.
- Existing V3 save data remains compatible.

See `V3.3_CYBERPUNK_COMPLETE_CHANGELOG.md` and `V3.3_QA_STATUS.md` for details and verification limits.


## V3.2.1 — 3D Store, NPC & Character Upgrade

The complete V3.2.1 visual stage adds an animated holographic store marker, enhanced cyberpunk architectural lighting, state-aware NPC poses, expanded character accessories, and articulated player limbs. See `V3.2.1_CHANGELOG.md`, `V3.2.1_3D_STORE_NPC_CHARACTER_COMPLETE.md`, and `V3.2.1_QA_CHECKLIST.md`. The project package version remains on its existing 3.3.0 baseline so this visual-stage delivery does not downgrade the newer market/save work.

### V3.2.3 Cinematic Duel Update
- Cinematic anticipation/strike/recoil animation with target-aware motion.
- Camera transitions, synchronized player/AI 3D actor lunges, holographic slash impacts, and pooled particles.
- Expanded skill, victory, and defeat visual sequences.
- Reduced-motion support and transient GPU resource cleanup.
- Run static update checks with `npm run qa:v323`.


## V3.2.4 Premium Inventory & Marketplace

- Premium collection vault with ownership, unique-card, active-deck, and crafting-material summaries.
- Search, rarity/type filters, and sorting by owned-first, duplicate count, rarity, or name.
- Card lab actions, booster inventory/reveal, and responsive vault layout.
- Nexus Exchange lists the complete owned and unowned card catalog rather than a shortened preview.
- Card copies reserved in any saved deck are protected from sale.

## V3.3.1 final integration pass

The final integration package includes the complete V3.2.1–V3.3 roadmap, local market/economy systems, and the V3.2.4 inventory improvements. No save schema bump is introduced. See `V3.2.4_PREMIUM_INVENTORY_MARKETPLACE.md`, `V3.3_FINAL_RELEASE_NOTES.md`, and `V3.3_RELEASE_QA.md`.

## V4.0 Checkpoint 3 — Neon District

The V4.0 work-in-progress now includes a walkable outdoor neon commercial district connected to the shop, with four physical 3D kiosks linked to the existing Auction Network, Campaign & League, Battle Arena and CYBERCORE OS. Ambient residents, hover taxis, high-rise façades, street lighting and a plaza are included. See `V4.0_IMPLEMENTATION_CHECKPOINT_3.md` for scope and validation limits.

Run `npm run qa:v40-city` for source-level district checks. A successful source check is not a substitute for a full dependency install, production build, browser/WebGL test or Android device test.

### V4.0 Checkpoint 4 — Operator Camera & CYBERCORE Desktop

Adds first/third-person camera switching with a visible Operator avatar, an Android camera-toggle control, basic camera obstruction handling, and a draggable/resizable multi-window CYBERCORE desktop. See `V4.0_IMPLEMENTATION_CHECKPOINT_4.md` for the scope and QA limits.

### V4.0 Checkpoint 5 — District Contracts & Auction Bidding

Six persistent city contacts now offer one-time intel contracts, with progress shown in Missions. Auction NPCs can place up to three timed bids with a saved bid history; legacy auction listings are normalized on load. See `V4.0_IMPLEMENTATION_CHECKPOINT_5.md` for the scope and validation limits.

### V4.0 Checkpoint 6 — Vault, Card Condition & Nexus Expedition

Adds card provenance and average condition metadata while preserving save version 3, card repair, Vault locks/favorites, multi-round auction bidding, city resident patrols, and a persistent five-sector offline roguelite expedition connected to the existing AI duel system. See `V4.0_IMPLEMENTATION_CHECKPOINT_6.md` for scope and QA limits.

### V4.0 Checkpoint 7 — Expanded District & City Pulse

Adds side-street branches and four additional 3D locations, plus five rotating daily City Pulse events that award local rewards and modify the card-market index. The event board is accessible from the main menu, quick navigation, CYBERCORE OS and the district kiosk. See `V4.0_IMPLEMENTATION_CHECKPOINT_7.md` for scope and validation limits.

### V4.0 Checkpoint 8 — Collector Club, Research, Black Market & Skill Tree

Adds the Underground Collector Club with reputation and a sealed Mythic reward, a three-stage card authentication lab, rotating limited Black Market offers, the Legendary Collection Vault, four recolorable shop themes, and five passive Operator skills. Dedicated 3D city kiosks lead to the new systems. See `V4.0_IMPLEMENTATION_CHECKPOINT_8.md` for scope and QA limits.

### V4.0 Checkpoint 9 — Customer Negotiation & Operator Specialization

Adds personality/patience-based customer negotiation at checkout and a five-node persistent Operator skill tree with passive gameplay effects. The source QA script now performs 30 checks. See `V4.0_IMPLEMENTATION_CHECKPOINT_9.md` for remaining work and validation limits.

### V4.0 Checkpoint 10 — Hidden Signal Room & Complete Backup Bundle

Adds a reputation-gated hidden city cache and portable V4.0 backup/restore for Market, Auction, Expedition, City Pulse and Black Market while preserving import support for legacy market saves. See `V4.0_IMPLEMENTATION_CHECKPOINT_10.md` for validation limits.

### V4.0 Checkpoint 11 — Branching City Contacts

Six city contacts now have three distinct saved dialogue choices with different rewards and completion bonuses. The Missions screen tracks each contact's dialogue progress. See `V4.0_IMPLEMENTATION_CHECKPOINT_11.md` for remaining work and validation limits.

V4.0 targeted automated tests can be run with `npm run test:v40` after dependencies install; source-only checks are available with `npm run qa:v40`.

### V4.0 Checkpoint 12 — Offline Auction Settlement

Auction NPC bid rounds now catch up from elapsed local time when the player returns after leaving the Auction Network closed. Expired listings receive scheduled bid rounds before settlement. A targeted `npm run test:v40` script is available after dependency installation.

### V4.0 Checkpoint 13 — Walkable 3D Interiors

City kiosks now transition the Operator into themed walkable 3D interiors with holographic pedestals, neon lighting, a terminal and an exit portal. Players can close the UI and explore the room before returning to the Neon District. See `V4.0_IMPLEMENTATION_CHECKPOINT_13.md` for scope and QA limits.

### V4.0 Checkpoint 14 — Living City Traffic

Adds animated hovercars and floating security drones to make the Neon District feel more alive. The source QA suite now contains 35 checks. See `V4.0_IMPLEMENTATION_CHECKPOINT_14.md` for validation limits.

### V4.0 Checkpoint 15 — Day/Night & Dynamic Weather

Adds a local day/night lighting cycle and clear/rain/data-storm weather changes to the Neon District. No network or server is required. Source QA now contains 37 checks. See `V4.0_IMPLEMENTATION_CHECKPOINT_15.md` for limitations.


### V4.0 follow-up — Daily faction contracts
City Pulse now includes four repeatable daily jobs (arena wins, restocking, shop sales and booster recovery). Rewards are once per local day and grant credits, fragments, EXP and Collector Reputation. Progress and claims use the existing local save.

### V4.0 Checkpoint 17 — Card Identity, Faction Storylines & Interior Architecture

Every card copy now receives a serial, its own condition and provenance record, with automatic backfill for legacy saves. Missions now include three sequential multi-chapter faction storylines. Ten walkable city interiors receive distinct faction-themed 3D dressing. Source QA now performs 41 checks. See `V4.0_IMPLEMENTATION_CHECKPOINT_17.md` for exact validation limits.
