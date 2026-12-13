# Next QA stage — how to obtain a verified V3.3 build

1. Push this project to a GitHub repository on branch `main`.
2. Open **Actions → Build Android APK** and choose **Run workflow**, or open a pull request targeting `main`.
3. Wait for the pipeline steps: dependency install → typecheck → tests → web build → smoke test → Capacitor sync → Android debug APK.
4. If a step fails, download the workflow log and fix the first failing step before proceeding.
5. When successful, download both artifacts: `Hacker-Card-Market-Simulator-Web-Dist` and `Hacker-Card-Market-Simulator-APK`.
6. Install the debug APK on a physical Android device and verify launch, touch controls, save/load, market buy/sell, inventory, duel effects, reduced-motion mode, and a 10-minute performance session.

A successful local syntax pass is not a substitute for the dependency-backed build, automated suite, browser test, or device test.
