# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [1.2.1] - 2026-12-11

### Added

- `showDate` option to display the configured date above the duration (replaces the date in the header from 1.2.0).
- ESLint setup (`node --run lint`), CHANGELOG and CODE_OF_CONDUCT.
- Translated messages for a missing or invalid `date` (English, Spanish, German, French).

### Fixed

- The module no longer breaks when the MagicMirror² language is not known to HumanizeDuration (e.g. `pt-br`, `zh-cn`, `en-GB`): it falls back to the base language, then English.
- The duration is refreshed right away when the module is shown again, instead of after the next `updateInterval`.

### Changed

- Replaced the core-provided `moment` with the built-in `Date` API (same results; date-only values like `2018-11-01` are still read as local midnight).
- Removed the unused `initialLoadDelay` option.
- Updated `humanize-duration` to 3.36.1.
- README: fixed install command (`npm ci --omit=dev`), added an Update section, corrected option descriptions and MagicMirror² links.
- `package.json`: `type`, and `package-lock.json` is now committed.

## [1.2.0] - 2025-11-21

### Changed

- Show the configured date next to the header; smaller, right-aligned duration text.

[1.2.1]: https://github.com/ryck/MMM-Humanize-Duration/compare/e2aaefc...v1.2.1
[1.2.0]: https://github.com/ryck/MMM-Humanize-Duration/commit/e2aaefc
