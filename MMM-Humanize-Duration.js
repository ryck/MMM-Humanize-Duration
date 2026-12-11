/* MagicMirror² Module: MMM-Humanize-Duration
 *
 * By Ricardo Gonzalez https://github.com/ryck/MMM-Humanize-Duration
 * MIT Licensed.
 */
Module.register("MMM-Humanize-Duration", {
	defaults: {
		updateInterval: 60 * 1 * 1000, // Every minute
		animationSpeed: 500,
		options: {
			round: true,
			units: ["y", "mo", "w", "d"],
			largest: 3,
		},
		showDate: false,
		debug: false,
	},
	start: function () {
		this.updateTimer = null;
		this.hasValidDate = false;
		this.ensureHumanizeOptions();
		this.validateDate();
		this.scheduleUpdate(true);
	},
	getStyles: () => ["MMM-Humanize-Duration.css"],
	getTranslations: function () {
		return {
			en: "translations/en.json",
			es: "translations/es.json",
			de: "translations/de.json",
			fr: "translations/fr.json",
		};
	},
	// Define required scripts.
	getScripts: function () {
		return [this.file("node_modules/humanize-duration/humanize-duration.js")];
	},
	//Define header for module.
	getHeader: function () {
		return this.data.header;
	},
	// Override dom generator.
	getDom: function () {
		var wrapper = document.createElement("div");
		if (!this.config.date) {
			wrapper.textContent = this.translate("NO_DATE");
			wrapper.className = "dimmed";
			return wrapper;
		}
		if (!this.hasValidDate) {
			wrapper.textContent = this.translate("INVALID_DATE");
			wrapper.className = "dimmed";
			return wrapper;
		}
		wrapper.className = "mmm-humanize-duration";
		if (this.config.showDate) {
			const dateRow = document.createElement("div");
			dateRow.className =
				"mmm-humanize-duration-date xsmall dimmed align-right";
			dateRow.textContent = this.config.date;
			wrapper.appendChild(dateRow);
		}
		var durationRow = document.createElement("div");
		durationRow.className =
			"mmm-humanize-duration-value small bold align-right";
		durationRow.textContent = this.formatDuration();
		wrapper.appendChild(durationRow);
		return wrapper;
	},
	scheduleUpdate: function (instant) {
		var interval = this.config.updateInterval;
		this.stopUpdateTimer();
		if (instant) {
			this.updateDom(this.config.animationSpeed);
		}
		this.updateTimer = setInterval(() => {
			this.updateDom(this.config.animationSpeed);
		}, interval);
	},
	stopUpdateTimer: function () {
		if (this.updateTimer) {
			clearInterval(this.updateTimer);
			this.updateTimer = null;
		}
	},
	suspend: function () {
		this.stopUpdateTimer();
	},
	resume: function () {
		this.scheduleUpdate(true);
	},
	formatDuration: function () {
		if (!this.hasValidDate) {
			return "";
		}
		const date = this.parseDate(this.config.date);
		const now = new Date();
		let options = this.config.options;
		if (options.round) {
			// Count like a birthday: whole units, never rounded up
			options = Object.assign({}, options, { round: false, maxDecimalPoints: 0 });
		}
		const units = options.units || this.defaults.options.units;
		// Without months (or with custom unit lengths) a plain millisecond diff is already exact
		if (!units.includes("mo") || options.unitMeasures) {
			return humanizeDuration(now - date, options);
		}
		// Count real calendar years / months / days (like counting a birthday), then encode
		// them with unit lengths that HumanizeDuration splits back into exactly those numbers
		const [from, to] = date <= now ? [date, now] : [now, date];
		const diff = this.calendarDiff(from, to);
		let months = diff.months;
		let years = 0;
		if (units.includes("y")) {
			years = Math.floor(months / 12);
			months %= 12;
		}
		const day = 24 * 60 * 60 * 1000;
		const unitMeasures = {
			y: 13 * 32 * day,
			mo: 32 * day,
			w: 7 * day,
			d: day,
			h: 60 * 60 * 1000,
			m: 60 * 1000,
			s: 1000,
			ms: 1,
		};
		const encoded =
			years * unitMeasures.y + months * unitMeasures.mo + diff.days * day + diff.rest;
		return humanizeDuration(encoded, Object.assign({}, options, { unitMeasures }));
	},
	/**
	 * Calendar difference between two local dates (from <= to)
	 * @param {Date} from - Earlier date
	 * @param {Date} to - Later date
	 * @returns {{months: number, days: number, rest: number}} Whole months, whole days, remaining ms
	 */
	calendarDiff: function (from, to) {
		const addMonths = (date, count) => {
			const target = new Date(date);
			target.setDate(1);
			target.setMonth(target.getMonth() + count);
			const daysInMonth = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
			target.setDate(Math.min(date.getDate(), daysInMonth)); // Jan 31 + 1 month = Feb 28/29
			return target;
		};
		const addDays = (date, count) => {
			const target = new Date(date);
			target.setDate(target.getDate() + count);
			return target;
		};
		let months =
			(to.getFullYear() - from.getFullYear()) * 12 + to.getMonth() - from.getMonth();
		let anchor = addMonths(from, months);
		if (anchor > to) {
			months -= 1;
			anchor = addMonths(from, months);
		}
		let days = 0;
		while (addDays(anchor, days + 1) <= to) {
			days += 1;
		}
		return { months, days, rest: to - addDays(anchor, days) };
	},
	ensureHumanizeOptions: function () {
		if (!this.config.options || typeof this.config.options !== "object") {
			this.config.options = Object.assign({}, this.defaults.options);
		} else {
			this.config.options = Object.assign(
				{},
				this.defaults.options,
				this.config.options,
			);
		}
		if (!this.config.options.language) {
			const fallbackLanguage =
				typeof config !== "undefined" && config.language
					? config.language
					: "en";
			this.config.options.language = fallbackLanguage;
		}
		if (!this.config.options.fallbacks) {
			// HumanizeDuration throws for unknown codes (e.g. "pt-br", "en-GB"):
			// try "pt_BR", then "pt", then English
			const [base, region] = String(this.config.options.language).split(/[-_]/);
			this.config.options.fallbacks = [
				region ? `${base}_${region.toUpperCase()}` : base,
				base,
				"en",
			];
		}
	},
	/**
	 * Parse the configured date. ISO dates without a time ("2018-11-01") are read
	 * as local midnight, like moment did (plain Date would read them as UTC).
	 * @param {string} value - Configured date
	 * @returns {Date} Parsed date (invalid Date if unparseable)
	 */
	parseDate: function (value) {
		const text = String(value).trim();
		if (/^\d{4}-\d{2}-\d{2}$/.test(text)) {
			return new Date(`${text}T00:00`);
		}
		return new Date(text.replace(/^(\d{4}-\d{2}-\d{2}) /, "$1T"));
	},
	validateDate: function () {
		if (!this.config.date) {
			this.hasValidDate = false;
			return;
		}
		this.hasValidDate = !Number.isNaN(this.parseDate(this.config.date).getTime());
		if (!this.hasValidDate) {
			if (this.config.debug) {
				Log.info(`${this.name}:`, "Invalid date supplied:", this.config.date);
			}
		}
	},
});
