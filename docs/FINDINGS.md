# Run findings — upstream sync, Workbench card, camera, test harness

Date: 2026-12-15 · Fork: [`acdcnow/Anycubic-Home-Assistant`](https://github.com/acdcnow/Anycubic-Home-Assistant)

This note records what was found while syncing the fork with
[`Nino6689/hass-anycubic`](https://github.com/Nino6689/hass-anycubic), building the
Anycubic Workbench card, investigating the camera issue and adding a
whole-integration test harness. It also lists **what else still has to go in and
how**, so the next run does not have to rediscover it.

## 1. Sync state

| Ref | Commit | Contents |
| --- | --- | --- |
| `upstream/main` | `784109d` (v2.9.12) | per-slot filament used for Spoolman, AWS Kinesis Video cloud camera (2.9.11), chamber temperature (2.9.9), Kobra X/4 206 stream proxy; `anycubic-cloud-api==0.4.38`, `anycubic-cloud-frontend==0.2.2` |
| this fork `main` | `a620c41` + `08c7e60` + harness/findings commits, released as **v2.9.12.1** (`manifest.json` version `2.9.12.1`) | upstream v2.9.12, fork card guards (`0.2.3b1`), **Anycubic Workbench card** (`frontend_panel` v0.3.0), test harness, this document, wiki ACD + SDD |
| `upstream/dev` | `95f786d` | v2.9.13b1: slots 5–8 for a second ACE (#51) + README note on Kobra X SKU (#50) — **not merged** (pre-release branch) |
| `upstream/beta/3.0` | `eb763af` (3.0.0-beta.7) | clean-room 3.0 rewrite (MIT) — separate line, not part of this fork |

`main` now contains all of `upstream/main` (`git merge-base --is-ancestor upstream/main main`
is true); the only extra commits are the fork's own (card + docs + harness).

**When upstream releases 2.9.13** (or wants the dev fixes early):

```bash
git fetch upstream
git merge upstream/dev
# resolve conflicts (expected: sensor.py, strings.json/translations, coordinator.py)
python scripts/build_translations.py        # if strings.json changed
cd frontend_panel && npm run build_card     # if any card files conflicted
```

Then rebuild the card bundle, re-run `python harness/run.py`, and push.

## 2. Camera findings (from the investigation)

- **The original `WaresWichall/hass-anycubic_cloud` never implemented a camera**
  ([issue #4](https://github.com/WaresWichall/hass-anycubic_cloud/issues/4), wontfix — its cloud
  protocol is AWS Kinesis WebRTC). Camera support only exists in the maintained
  [`Nino6689/hass-anycubic`](https://github.com/Nino6689/hass-anycubic) line this fork tracks.
- Nino's integration exposes **two camera entities per printer**:
  - `camera.<printer>_camera` — LAN HTTP-FLV re-served as HLS; supports
    `camera.snapshot` (ffmpeg frame extraction) and therefore entity pictures.
  - `camera.<printer>_cloud_camera` — WebRTC over Agora, or **AWS Kinesis Video since
    v2.9.11** (`kvs/` + `data.token` fix for upstream issue #49). Live-only: no
    `entity_picture`, no snapshot, no recording.
- **Requirements to see a camera:**
  1. the Anycubic Cloud integration must be **configured and loaded** (an ignored discovery
     card or a stale printer device id means there are no camera entities at all);
  2. for the cloud camera the page must be a **secure context** — HTTPS or
     `http://localhost`; a plain `http://192.168.x.x` page cannot play WebRTC;
  3. **the most recently logged-in Anycubic session wins** — close Anycubic Slicer Next and
     the phone app if the stream does not start (the integration re-logs-in by itself, but a
     fresh external session takes the camera back);
  4. on a plain `picture-entity` card set `camera_view: live` for the cloud camera; the
     Workbench card shows a play button instead (the preview is not a snapshot).
- **Community alternatives** if the built-in stream is blocked: Rinkhals/Moonraker webcam
  (`http://<printer-ip>:4409/webcam/`), re-streaming the LAN FLV through go2rtc
  (`http://<printer-ip>:18088/flv`), or an external camera watching the printer.
- **State of the real Home Assistant instance inspected during this run:** the Anycubic
  integration was **not configured** — only an ignored discovery entry for `10.0.0.159` —
  and the old dashboard card pointed at a printer device id that no longer exists. That is
  why no Anycubic camera entities were present. Configure the integration first, then use
  the Workbench card (Camera panel, LAN/Cloud switch) or the integration's own camera.

## 3. What else must be in — and how

### 3.1 The integration does not serve the Workbench card yet (frontend packaging gap)

The Python integration imports `anycubic_cloud_frontend`, pinned in
`custom_components/anycubic_cloud/manifest.json` to the PyPI package
`anycubic-cloud-frontend==0.2.2`. `panel.py` serves that package's directory
(`anycubic_cloud_frontend.locate_dir()`) and registers its
`anycubic-card.js?<CARD_HASH>` and `entrypoint.<FILE_HASH>.js`. The 0.2.2 package ships the
**pre-Workbench** card (~443 KB: `custom:anycubic-card` only), while the fork's built
`frontend_panel/dist/anycubic-card.js` is v0.3.0 (~550 KB) and contains
`custom:anycubic-workbench-card` as well.

HACS installs only `custom_components/anycubic_cloud/` when installing the integration, not
`frontend_panel/dist/`, so a HACS install of the integration gets the old card. Until the
frontend package or the integration changes, the Workbench card is available through the
separate HACS resource repo
[`acdcnow/anycubix_advanced_ha`](https://github.com/acdcnow/anycubix_advanced_ha)
(`anycubix-advanced-card.js`, v0.3.0 — registers both `anycubic-workbench-card` and
`anycubic-card`).

To make the integration serve the new card, pick one of:

1. **Publish a frontend package from the fork** — copy `frontend_panel/dist/anycubic-card.js`
   and `anycubic-cloud-panel.js` into an `anycubic_cloud_frontend` package, update its
   `constants.py` (`CARD_HASH`, `FILE_HASH`, `entrypoint_js`) and version, publish it (the
   name `anycubic-cloud-frontend` belongs to upstream, so use a fork-owned name or ask
   upstream), then point the `anycubic-cloud-frontend==…` requirement in `manifest.json` at
   it. `tests/test_panel.py` asserts the card URL includes `anycubic_cloud_frontend.CARD_HASH`.
2. **Vendor the built assets in the integration** — add the built files under
   `custom_components/anycubic_cloud/frontend/` (HACS ships everything under
   `custom_components/anycubic_cloud`), serve that directory from `panel.py` instead of
   `anycubic_cloud_frontend.locate_dir()`, and keep `CARD_HASH`/`FILE_HASH` in
   `custom_components/anycubic_cloud/const.py`. Update `tests/test_panel.py` accordingly.
   This needs no PyPI release and keeps the card in sync with the `frontend_panel` build.

Either way, rebuild both `frontend_panel` bundles (`npm run build && npm run build_card`) and
bump the cache-busting hash so browsers do not hold the old card.

### 3.2 Home Assistant 2026.10+ compatibility (open upstream issue #54)

- `custom_components/anycubic_cloud/helpers.py` builds the ACE `DeviceInfo` with
  `via_device=(DOMAIN, …)`. Home Assistant 2026.10 deprecates that key (use
  `via_device_id`; it will stop working in 2027.8) and reports it as a warning during
  setup. `coordinator.py` also unpacks `**printer_device_info` into
  `device_registry.async_get_or_create`, which Home Assistant reports as the deprecated
  `DeviceInfo.keys()` use (stops 2027.12). Both are upstream issue
  [#54](https://github.com/Nino6689/hass-anycubic/issues/54). How to fix: look up the
  printer device id in the registry (e.g. `dev_reg.async_get_device(identifiers={(DOMAIN,
  f"{user}-{printer_id}")})`) and pass `via_device_id` in the ACE `DeviceInfo`/`async_get_or_create`;
  stop spreading a `DeviceInfo` dict into keyword arguments (pass explicit fields or
  `as_dict()` on newer HA). Covered by the harness setup.
- Home Assistant 2026.10 moved schema handling from voluptuous to **`probatio`**. The
  integration's `vol.Schema` usage in `config_flow.py`, `services.py` and `__init__.py` still
  runs, but `mypy` reports 13 `arg-type` errors against the new stubs. Migration for the
  typing gate: use `cv`/`probatio`-typed schemas (or keep Python 3.13 / HA 2026.2.x for CI,
  which is what upstream does).
- Windows test-suite compatibility (fixed in this sync):
  `tests/test_controls.py` iterated `device_registry.devices.values()` (deprecated and
  reported as an error from test code by HA 2026.10) — now `for device in registry.devices:`;
  `frontend_panel/test/entity-resolver.mjs` passed a bare Windows path to `import()` — now
  `pathToFileURL(...).href`.

### 3.3 Open upstream items worth picking up next

As of 2026-12-15 the open issues on `Nino6689/hass-anycubic` are:

| Issue | What | How / status |
| --- | --- | --- |
| [#55](https://github.com/Nino6689/hass-anycubic/issues/55) | `job_time_elapsed` jumps between the real MQTT counter and a stale cloud `print_time` (e.g. 3358 min) on each cloud refresh, and stays wrong after the job ends | Accept the MQTT elapsed while a job is running; ignore the cloud project's stale `print_time` on refresh for the active job, keep the last good value once the job ends. Add a case to `tests/test_integration_harness.py` or `test_coordinator.py` |
| [#54](https://github.com/Nino6689/hass-anycubic/issues/54) | deprecated `DeviceInfo.keys()` / `via_device` | see 3.2 |
| [#52](https://github.com/Nino6689/hass-anycubic/issues/52) | light turns on when the dashboard page is reloaded (Kobra S1, cloud) | inspect the light state handling on reconnect / first status after reload; add a regression test |
| [#51](https://github.com/Nino6689/hass-anycubic/issues/51) | Kobra 4 + 2× ACE 2 Pro: second ACE missing most entities | fixed in `upstream/dev` (v2.9.13b1, slots 5–8 for a second ACE) — merge `upstream/dev` when released |
| [#50](https://github.com/Nino6689/hass-anycubic/issues/50) | Kobra X sends no SKU through the cloud (`edit_status: 1`) | documented in upstream dev README; nothing to fix in code |
| [#32](https://github.com/Nino6689/hass-anycubic/issues/32) | `print_cloud_file` action to start an existing cloud 3MF | future feature |
| [#40](https://github.com/Nino6689/hass-anycubic/issues/40) | official Anycubic API / HA core roadmap | out of scope for the fork |

### 3.4 Card repository

[`acdcnow/anycubix_advanced_ha`](https://github.com/acdcnow/anycubix_advanced_ha) carries the
v0.3.0 source (`frontend_panel` copy) and the built `anycubix-advanced-card.js` at the repo
root, HACS metadata (`hacs.json`), README, `info.md`, screenshots and a validation workflow.
HACS → Frontend → Custom repositories → Dashboard installs it as a dashboard resource; it
registers `custom:anycubic-workbench-card` and `custom:anycubic-card`. The old
`acdcnow/anycubic_card_ha` repo stays untouched at its 0.3.0 commit.

## 4. The whole-integration test harness

Location: [`harness/`](../harness/README.md). Entry point:

```bash
python harness/run.py
```

It creates `.venv-test/`, installs the same dependencies as
`.github/workflows/tests.yaml` (plus the packages `manifest.json` pins), then runs:
`ruff check`, `ruff format --check tests`, `mypy` (when the installed Home Assistant uses
voluptuous; skipped with a note on HA 2026.10+), the frontend entity-resolver test (Node.js)
and `pytest tests` with `--cov --cov-fail-under=95`.
Added `tests/test_integration_harness.py` — the whole-integration scenario: setup, every
platform, devices + ACE child, all `SERVICES` actions registered, an entity service call and
a `anycubic_cloud.change_print_speed_mode` action reaching the printer, panel/card
registration and shipped frontend files, reload, unload, and setup failure keeping the panel.

Windows-only shims live in `harness/` (not in `tests/`): a `fcntl`/`resource` pair for
Home Assistant's POSIX-only imports, a pytest plugin that keeps `pytest-socket` from breaking
asyncio's loopback socketpair, and normalisation of path separators in
`homeassistant.helpers.frame.get_integration_frame`.

**Result of this run (Windows, Python 3.14.7, HA 2026.10.4, pytest-ha 0.13.375):**

| Check | Result |
| --- | --- |
| `ruff check custom_components tests` | pass |
| `ruff format --check tests` | 31 files formatted |
| frontend entity resolver | 33 cases pass |
| `pytest tests` | **1053 passed, 2 skipped** |
| coverage | **96.86%** (threshold 95%) |
| `mypy` | skipped (13 pre-existing upstream errors against HA 2026.10 `probatio` stubs; passes in CI's Python 3.13 / HA 2026.2.3 stack) |

**Note on fork Actions:** GitHub disables workflow runs on a forked repository until the
owner enables them in the fork's **Actions** tab (the workflows show as active, but pushes
schedule no runs — observed on this fork after the push of `main`). Once enabled there, the
`Tests` workflow runs the same commands the harness runs locally.

## 5. Next-run checklist

- [ ] Enable workflows in the fork's GitHub **Actions** tab so `Tests`, `HACS Validation` and
      `Hassfest Validation` run on push again
- [ ] Serve the Workbench card through the integration (section 3.1 — publish frontend package
      or vendor `frontend_panel/dist` and bump hashes)
- [ ] Merge `upstream/dev` once 2.9.13 is released (second-ACE slots 5–8, #51)
- [ ] Migrate ACE device registration off `via_device`/`**DeviceInfo` (issue #54)
- [ ] Fix #55 stale `job_time_elapsed` and #52 light-on-reload
- [ ] Configure the Anycubic integration in the real Home Assistant (currently only an
      ignored discovery) so camera entities exist, then verify the Workbench card Camera panel
      on HTTPS/localhost with Slicer Next closed
