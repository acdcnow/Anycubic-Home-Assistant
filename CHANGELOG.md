# Changelog

All notable changes to this integration. The version numbers follow upstream
[Nino6689/hass-anycubic](https://github.com/Nino6689/hass-anycubic), which this
fork tracks: anything before 2.9.6 is upstream's, and is recorded in
[upstream's releases](https://github.com/Nino6689/hass-anycubic/releases).
Fork-only releases add one component to the upstream version (`2.9.12.1` is the
first fork release on top of upstream `2.9.12`) so HACS offers them as an update
over the upstream release.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and
this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.9.12.1] - 2026-12-31

First fork release on top of upstream **2.9.12**: the Anycubic Workbench card, the
whole-integration test harness, the run findings and the wiki architecture documentation.

### Added

- **Anycubic Workbench card (`custom:anycubic-workbench-card`)**, a dashboard card laid out
  like the Anycubic Slicer Next Workbench: Print task (progress bar, Pause/Resume, End with
  confirmation, Task details dialog), Control (nozzle, hotbed, box light, fans, chamber
  temperature, speed mode), Device Info (printer and ACE carousel pages), Camera (LAN/Cloud
  switch, click-to-play, fullscreen), Material Management (ACE spools and drying dialog) and
  Axis Move (step sizes, XY dial, Z column, home, release motors). Includes a visual editor
  and English/German translations; bundled at frontend version `0.3.0`.
- **Camera troubleshooting guide** in the README, covering the research into the Anycubic HA
  camera issue: integration must be configured, HTTPS/localhost required for WebRTC, cloud
  camera vs LAN camera limits, the most-recent-session rule, and tested alternatives.
- **Whole-integration test harness** in `harness/` (`python harness/run.py`): creates
  `.venv-test`, installs the CI dependencies plus the manifest pins, and runs ruff, mypy
  (where compatible), the frontend entity-resolver test and the full pytest suite with the
  95% coverage gate. Includes Windows shims for the POSIX-only Home Assistant test plugin
  and `tests/test_integration_harness.py`, an end-to-end scenario covering setup, every
  platform, devices, actions, entity services, the frontend panel/card, reload and unload.
- **Run findings** in [`docs/FINDINGS.md`](docs/FINDINGS.md): upstream sync state (2.9.12;
  dev 2.9.13b1 not merged), camera research, and the list of what else has to go in and how
  (frontend package gap, HA 2026.10 deprecations, open upstream issues).
- **Standalone HACS card repo** [`acdcnow/anycubix_advanced_ha`](https://github.com/acdcnow/anycubix_advanced_ha)
  carrying the frontend source and the built v0.3.0 `anycubix-advanced-card.js`.
- **Wiki documentation**: the
  [Architecture Concept Document (ACD)](https://github.com/acdcnow/Anycubic-Home-Assistant/wiki/Architecture-Concept-Document)
  and the
  [Software Design Document (SDD)](https://github.com/acdcnow/Anycubic-Home-Assistant/wiki/Software-Design-Document),
  linked from the README, covering the integration's context, runtime architecture, module
  map, data model, flows, compatibility and tests.

### Changed

- **Synced with upstream `Nino6689/hass-anycubic` 2.9.12**, bringing the AWS Kinesis Video
  cloud-camera fix (#49), chamber temperature sensor, Kobra X/4 206 stream proxy, energy and
  Spoolman improvements, and per-slot filament usage. `anycubic-cloud-api` is now 0.4.38.
- **Windows test-suite fixes**: `tests/test_controls.py` no longer uses the deprecated
  `device_registry.devices.values()` mapping (HA 2026.10 reports it as an error), and
  `frontend_panel/test/entity-resolver.mjs` loads the bundle through a `file://` URL so it
  runs on Windows.
- **Manifest version `2.9.12.1`** — fork-only increment over upstream `2.9.12` (the only
  code change relative to upstream is the fork's card, harness and docs).

### Notes

- The integration still serves the upstream `anycubic-cloud-frontend` PyPI package
  (`0.2.2`), whose card predates the Workbench card; the new card is published as a HACS
  dashboard resource in [`acdcnow/anycubix_advanced_ha`](https://github.com/acdcnow/anycubix_advanced_ha)
  until the frontend package is republished. See
  [`docs/FINDINGS.md`](docs/FINDINGS.md#31-the-integration-does-not-serve-the-workbench-card-yet-frontend-packaging-gap).
- Harness result on the release commit: **1053 tests passed, 2 skipped, 96.86% coverage**,
  ruff clean, frontend entity-resolver 33/33. `mypy` passes on CI's Python 3.13 stack and
  is skipped on Home Assistant 2026.10+ (13 pre-existing upstream typing errors against the
  new `probatio` schemas).

## [2.9.6] - 2026-10-14

### Fixed

- **The card no longer fails with `already been used with this registry` when a
  second copy of it is loaded.** Every element the card and the panel register now
  goes through the duplicate-safe `customElementIfUndef` decorator, which checks
  `customElements.get()` first. `anycubic-printercard-configure` was the last one
  still using lit's stock `@customElement`, whose bare `customElements.define()`
  throws as soon as the name is taken — which it is when the abandoned standalone
  card (`WaresWichall/hass-anycubic_card`) is installed beside this integration.
  Home Assistant 2026.10 is where this became visible, because its scoped custom
  element registry enforces one definition per name and reports the collision
  instead of ignoring it. With the remaining nine registrations converted, neither
  copy can trip over the other whichever loads first.

### Changed

- **The frontend build works on Windows.** `npm run build` and `npm run build_card`
  failed at the babel step, which was invoked as `./node_modules/.bin/babel` — a
  Unix-only path. Both now call `babel`, which npm resolves from
  `node_modules/.bin` on every platform, as the `eslint` script already did.

### Added

- **A troubleshooting entry for the duplicate-definition error**, naming the old
  standalone card as the usual second copy and listing both places to remove it:
  the HACS **Frontend** entry and its dashboard resource. The
  [Moving from v0.2.2](README.md#-moving-from-v022) steps now include that removal
  too, since the card has shipped inside the integration since 2.x.

### Notes

- `frontend_panel/dist/` was rebuilt with the repository's own pipeline
  (`npm run build`, `npm run build_card`).
- **The card reaches Home Assistant through the separate `anycubic-cloud-frontend`
  PyPI package, not from this repository.** This `dist/` has to be copied there,
  with that package's content hash and version bumped, before the guard reaches a
  real install. Until that happens the released card keeps its old behaviour, and
  removing the standalone card remains the fix in Home Assistant.
