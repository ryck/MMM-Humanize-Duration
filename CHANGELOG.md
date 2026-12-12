# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [1.3.3] - 2026-12-12

### Fixed

- Inside a repeated fall-back hour (e.g. New York, second 01:30 on 1 Nov 2026), the start time could jump to the hour's first occurrence, adding an hour to the remainder.

## [1.3.2] - 2026-12-12

### Fixed

- Regression in 1.3.1: across a spring-forward DST change the leftover hours were measured on the clock (e.g. Sydney, 30 Sep 02:30 → 1 Oct 03:00 gave 0.5 h instead of 23.5 h). The remainder is real elapsed time again, capped below 24 h so a 25-hour day still can't add an extra day.
- Dates in years 0–99 (e.g. `0099-01-01`, `0000-02-29`) were miscounted or rejected.
- ISO end-of-day times (`2025-04-30T24:00`) are accepted again.

## [1.3.1] - 2026-12-11

### Fixed

- Impossible dates (e.g. `2025-02-29`, `2025-04-31 07:51`) were silently rolled over to the next month instead of showing "Invalid date configured.".
- Daylight-saving edge cases in calendar counting: a 25-hour day could add an extra day, and a month boundary inside a DST gap could drop a month.

## [1.3.0] - 2026-12-11

### Fixed

- Years, months and days are now counted on the calendar, like a birthday, instead of HumanizeDuration's average month length (30.44 days). For example, 15 Oct 1979 → 11 Dec 2026 shows "47 years, 1 month, 26 days" instead of "… 28 days".
- With `round: true` the last unit is no longer rounded up from its halfway point: it shows whole units only (e.g. "10 days" until the 11th day is complete).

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

[1.3.3]: https://github.com/ryck/MMM-Humanize-Duration/compare/v1.3.2...v1.3.3
[1.3.2]: https://github.com/ryck/MMM-Humanize-Duration/compare/v1.3.1...v1.3.2
[1.3.1]: https://github.com/ryck/MMM-Humanize-Duration/compare/v1.3.0...v1.3.1
[1.3.0]: https://github.com/ryck/MMM-Humanize-Duration/compare/v1.2.1...v1.3.0
[1.2.1]: https://github.com/ryck/MMM-Humanize-Duration/compare/e2aaefc...v1.2.1
[1.2.0]: https://github.com/ryck/MMM-Humanize-Duration/commit/e2aaefc
