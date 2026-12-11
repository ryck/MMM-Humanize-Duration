# MMM-Humanize-Duration

This is a module for [MagicMirror²](https://github.com/MagicMirrorOrg/MagicMirror).

This module converts an interval into human readable units.

## Motivation

I just had a baby, and I wanted a geeky way to keep track of his exact age, so...

You can also use it to track any other past (or future) events!

Underneath, it's just a simple wrapper around [HumanizeDuration.js](https://github.com/EvanHahn/HumanizeDuration.js)

## Screenshot

![](screenshots/screenshot.png)

## Installation

```bash
cd ~/MagicMirror/modules
git clone https://github.com/ryck/MMM-Humanize-Duration
cd MMM-Humanize-Duration
npm ci --omit=dev
```

## Update

```bash
cd ~/MagicMirror/modules/MMM-Humanize-Duration
git pull
npm ci --omit=dev
```

## Config

The entry in `config.js` can include the following options:

| Option             | Description                                                                                                                                                                                                                                     |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `date`             | A date to track, e.g. `"2018-11-01 07:51"` or `"2018-11-01"` (local time).<br><br>**Type:** `string`                                                                                                                                                                                                      |
| `options`          | [HumanizeDuration.js](https://github.com/EvanHahn/HumanizeDuration.js#options) options.<br><br>**Type:** `object`<br>**Default:** `{ round: true, units: ["y", "mo", "w", "d"], largest: 3, language: config.language }`. Languages HumanizeDuration doesn't know (e.g. `en-GB`) fall back to the base language, then English.<br><br>Years, months and days are counted on the calendar, like a birthday (1 month = same day next month), not as average lengths. With `round: true` the last unit is a whole number and is never rounded up.                        |
| `updateInterval`   | How often the duration is refreshed (milliseconds).<br><br>**Type:** `integer`<br>**Default:** `60 * 1000` (1 minute)                                                                                                                                                |
| `animationSpeed`   | Speed of the update animation. (Milliseconds) <br><br>**Type:** `integer`<br>**Possible values:** `0` - `5000` <br> **Default:** `500` (half a second)                                                                                               |
| `debug`            | Show debug information. <br><br> **Possible values:** `true` or `false` <br> **Default:** `false`                                                                                                                                               |
| `showDate`         | Display the configured `date` as a secondary line above the humanized duration. <br><br>**Type:** `boolean` <br> **Default:** `false`                                                                                                           |

Here is an example of an entry in `config.js`

```js
{
	module: 'MMM-Humanize-Duration',
	position: 'bottom_left',
	header: 'David',
	config: {
		date: "2018-11-01 07:51",
		options: {
			units: ["y", "mo", "w", "d", "h", "m", "s"],
			round: true,
			largest: 5,
		},
		updateInterval: 1 * 1 * 1000,
		animationSpeed: 250,
		showDate: true,
		debug: false
	}
},
```

## Dependencies

- [HumanizeDuration.js](https://github.com/EvanHahn/HumanizeDuration.js) (installed via `npm ci`)

## Thanks To...

- [Evan Hahn](https://github.com/EvanHahn/) for the fantastic HumanizeDuration.js library
- [Michael Teeuw](https://github.com/MichMich) for the [MagicMirror²](https://github.com/MagicMirrorOrg/MagicMirror/) framework that made this module possible.
