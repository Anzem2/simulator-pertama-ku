# Release status — Hacker Card Market Simulator V4.0 (work in progress)

Current artifact: source-code checkpoint ZIP (Checkpoint 17). It is not yet a verified web or Android release.

## Current V4.0 source scope
- Expanded walkable Neon District with side streets, physical kiosks, hidden Signal Room, patrol NPCs, branching contact dialogue, themed walkable 3D interiors, hovercar traffic, security drones, a day/night cycle and clear/rain/data-storm weather.
- First-/third-person Operator camera, Android camera toggle, customer negotiation and animated shop/city characters.
- CYBERCORE OS multi-window desktop with draggable/resizable/minimizable/maximizable app windows.
- Offline Auction Network with multiple timed NPC bids, bid history, offline catch-up and once-only settlement.
- Dynamic daily Black Market, City Pulse events that modify market index, Collector Club reputation/secret Mythic reward, Card Research Lab, Legendary Vault, card condition/provenance, repair, favorites and locks.
- Shop theme customization, Operator Skill Tree, campaign/league/boss systems from the base project, and five-sector Nexus Expedition using local AI duels.
- Portable V4.0 backup bundle includes Market, Auction, Expedition, City Pulse and Black Market state; legacy V1/V2/V3 market save imports remain supported.
- Source-level QA: `npm run qa:v40` passes 41 checks, including daily faction jobs, individual card-copy identity, three multi-chapter faction storylines and ten distinct interior dressing sets. Targeted automated tests are exposed as `npm run test:v40`.

## Checkpoint 22 update
- GitHub Actions Android workflow now runs the V4.0 source-level integration QA (`npm run qa:v40`) before the production build and APK packaging.
- Local source-level QA passed 41 checks. This does not replace runtime or device QA.

## Not yet verified
- `npm install` timed out / registry access was unavailable; Three.js and Vitest dependencies are not installed in this working environment.
- Full TypeScript project check cannot complete until external declarations are installed.
- Official Vitest suite, Vite production build, browser/WebGL smoke test, APK build and physical Android device QA have not been completed.
- Therefore this artifact must remain labeled a work-in-progress checkpoint, not a final V4.0 release.

## Remaining work
- Further playtesting and balance tuning of the newly added faction storylines and individual-copy card economy; additional optional secret spaces and device-level performance tuning.
- Install dependencies, run all tests, fix any runtime/build failures, then verify browser/WebGL and Android APK/device behavior.
