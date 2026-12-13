# V0.3.0 Expansion Notes

## Newly implemented
- Activated all 25 themed booster packs in the live market/economy. The project now has 32 purchasable pack types including the 7 original packs.
- Each theme pack has a price, shop-level unlock, rarity odds normalized to 100%, and a dedicated 20-card pool. The 500 generated expansion cards are divided evenly into 25 stable theme groups.
- Added a rival selector to the duel lobby. Players can choose any of the 20 NPC profiles or select a random rival.
- Each NPC now receives a deterministic 20-card deck built around its archetype: Aggro, Control, Combo, Defense, or Balanced.
- The duel AI scoring and trap/attack choices now use the NPC archetype.
- Fixed a duel referee issue where an invalid target could consume an attack before target validation.
- Corrected stale relative imports in the active game entrypoint modules and narrowed TypeScript project inclusion to the active simulator and its market/duel tests, rather than legacy starter-game tests.
- Updated UI/documentation version labels to V0.3.0.

## Retained from V0.2.0
- 518 total collectible card definitions with stable IDs.
- 20 NPC profile identities.
- Procedural first-person 3D store, touch controls, market inventory, warehouse/restock, collection, deck builder, AI duel, and local save.
- Capacitor Android wrapper and GitHub Actions APK build workflow.

## Still outside this release
- No online PvP, accounts, cloud save, matchmaking, server leaderboard, or multiplayer backend.
- Card art remains procedural symbols/visual treatments, not 518 bespoke painted illustrations.
- NPCs have distinct profiles, decks, and AI archetypes but do not yet have individually sculpted 3D character models or unique animation rigs.
- Store and customer models remain procedural geometry; high-detail external 3D asset packs and complex animation are not included.
- APK compilation and physical Android-device QA must still be run on GitHub Actions and the target device.
