# disable-electrum — Changelog

All notable changes to this module. Newest version first.
Older packaged zips are kept in `backups/` and are never deleted.

## 1.0.3 — 2026-12-18
- Currency conversion and other EP gains become silver instead of hidden electrum
- Removed the page-wide observer
- Electrum options are only hidden in dnd5e windows

## 1.0.2 — 2026-12-09
- Verified on Foundry 14.370 and dnd5e 6.1.2 (no code changes)

## 1.0.1 — 2026-10-14
- dnd5e 6.x support: the manifest now allows dnd5e up to 6.999 (verified on 6.0.6, Foundry 14.367). Foundry refused to enable 1.0.0 on dnd5e 6 because its manifest stopped at 5.999. The sheet, item price and Award dialog selectors were checked on 6.0.6 and still match, so the code is unchanged.
- Open source under the MIT License (LICENSE file, `license` in module.json).
- Info page on GitHub Pages: https://teshaman.github.io/disable-electrum/ (`docs/` folder, kept out of module.zip); `url`, `readme`, `changelog` and `bugs` added to module.json.
- README rewritten with the manifest install URL, what the module does and does not do, and an ownership disclaimer.

## 1.0.0 — 2026-09-13
- Initial release. Hides electrum currency fields and prevents electrum from being selected in D&D 5e, without deleting stored EP values.
