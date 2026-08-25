// ─────────────────────────────────────────────────────────────────────────────
// ELEVENTY CONFIGURATION
// This file configures how Eleventy builds your static site
// Documentation: https://www.11ty.dev/docs/config/
// ─────────────────────────────────────────────────────────────────────────────

// 📦 Plugin Imports
const pluginImages = require("@codestitchofficial/eleventy-plugin-sharp-images");
const pluginMinifier = require("@codestitchofficial/eleventy-plugin-minify");
const pluginSitemap = require("@quasibit/eleventy-plugin-sitemap");

// ⚙️ Configuration Files
const configSitemap = require("./src/config/plugins/sitemap");
const configImages = require("./src/config/plugins/images");

// 🔧 Processing Functions
const less = require("./src/config/processors/less");
const javascript = require("./src/config/processors/javascript");

// 🛠️ Utilities
const filterPostDate = require("./src/config/filters/postDate");
const filterIsoDate = require("./src/config/filters/isoDate");
const filterTitleCase = require("./src/config/filters/titleCase");
const isProduction = process.env.ELEVENTY_ENV === "PROD";

module.exports = function (eleventyConfig) {
	// ═════════════════════════════════════════════════════════════════════════
	// LANGUAGES
	// Using Eleventy's build events to process non-template languages
	// Learn more: https://www.11ty.dev/docs/events/
	// ═════════════════════════════════════════════════════════════════════════

	/*
	 * JavaScript & CSS Processing
	 * These processors handle bundling, transpiling, and minification
	 * - JavaScript: Compiled with esbuild for modern bundling
	 * - CSS/LESS: Processed and minified for production, including a PostCSS pipeline
	 */
	eleventyConfig.on("eleventy.after", javascript);
	eleventyConfig.on("eleventy.after", less);

	// ═════════════════════════════════════════════════════════════════════════
	// PLUGINS
	// Extend Eleventy with additional functionality
	// Learn more: https://www.11ty.dev/docs/plugins/
	// ═════════════════════════════════════════════════════════════════════════

	/*
	 * 🖼️ Image Optimization
	 * Resize and optimize images for better performance using {% getUrl %}
	 * Documentation: https://github.com/CodeStitchOfficial/eleventy-plugin-sharp-images
	 */
	eleventyConfig.addPlugin(pluginImages, configImages);

	/*
	 * 🗺️ Sitemap Generation
	 * Creates sitemap.xml automatically using domain from _data/client.json
	 * Documentation: https://github.com/quasibit/eleventy-plugin-sitemap
	 */
	eleventyConfig.addPlugin(pluginSitemap, configSitemap);

	/*
	 * 📦 Production Minification
	 * Minifies HTML, CSS, JSON, XML, XSL, and webmanifest files
	 * Only runs during production builds (npm run build)
	 * Documentation: https://github.com/CodeStitchOfficial/eleventy-plugin-minify
	 */
	if (isProduction) {
		eleventyConfig.addPlugin(pluginMinifier);
	}

	// ═════════════════════════════════════════════════════════════════════════
	// PASSTHROUGH COPIES
	// Copy files directly to output without processing
	// Learn more: https://www.11ty.dev/docs/copy/
	// ═════════════════════════════════════════════════════════════════════════

	// ⚠ NOT the blanket ./src/assets copy the kit ships. That one copies the folder
	// verbatim, so public/ also gets the raw .less sources and every full-size image
	// ORIGINAL, none of which anything references. CSS and JS come from the
	// processors and images from the sharp plugin, so only these three need copying.
	eleventyConfig.addPassthroughCopy("./src/assets/favicons");
	eleventyConfig.addPassthroughCopy("./src/assets/fonts");
	eleventyConfig.addPassthroughCopy("./src/assets/svgs");
	eleventyConfig.addPassthroughCopy("./src/_redirects"); // Redirect rules

	// ⚠ The share card is passthrough-copied, NOT run through {% getUrl %}.
	// Scrapers cache link previews by URL, and getUrl appends a content hash -
	// so every rebuild would mint a new filename and invalidate every preview
	// that had already been scraped. A stable path is worth more here than the
	// few KB the pipeline would save. This is a single-file copy because
	// src/assets/images is deliberately NOT copied wholesale.
	eleventyConfig.addPassthroughCopy({ "./src/assets/images/og-card.jpg": "assets/images/og-card.jpg" });

	// ═════════════════════════════════════════════════════════════════════════
	// WATCH TARGETS
	// ═════════════════════════════════════════════════════════════════════════

	// ⚠ LOAD-BEARING, and only because the passthrough above is narrowed.
	// Eleventy watches template files, data files and passthrough-copy targets.
	// It does NOT watch .less or .js natively — the kit got that for free from its
	// blanket addPassthroughCopy("./src/assets"), which swept the whole tree into
	// the watcher. Narrowing that to favicons/fonts/svgs silently took LESS and JS
	// out of the watch, so saving a stylesheet triggered no rebuild, the
	// "eleventy.after" processors never ran, and nothing hot-reloaded.
	eleventyConfig.addWatchTarget("./src/assets/less/");
	eleventyConfig.addWatchTarget("./src/assets/js/");

	// The processors write to public/ from an "after" hook, i.e. AFTER the dev
	// server has already been told the build finished. Watching the built files
	// too turns a CSS save into a style injection instead of a lagged reload.
	eleventyConfig.setServerOptions({
		watch: ["public/assets/css/**/*.css", "public/assets/js/**/*.js"],
	});

	// ═════════════════════════════════════════════════════════════════════════
	// FILTERS
	// Transform data in templates at build time
	// Learn more: https://www.11ty.dev/docs/filters/
	// ═════════════════════════════════════════════════════════════════════════

	// Custom filter to convert file slug to title case (e.g., about-us -> About Us)
	eleventyConfig.addFilter("titleCase", filterTitleCase);

	/*
	 * 📅 Human-Readable Date Formatting Filter
	 * Converts JavaScript dates to human-readable format
	 * Usage: {{ "2023-12-02" | postDate }}
	 * Powered by Luxon: https://moment.github.io/luxon/api-docs/
	 */
	eleventyConfig.addFilter("postDate", filterPostDate);

	/*
	 * 📅 ISO Date Formatting Filter
	 * Converts JavaScript dates to ISO 8601 format
	 * Usage: {{ "2023-12-02" | isoDate }}
	 * Powered by Luxon: https://moment.github.io/luxon/api-docs/
	 */
	eleventyConfig.addFilter("isoDate", filterIsoDate);

	// ═════════════════════════════════════════════════════════════════════════
	// SHORTCODES
	// Generate dynamic content with JavaScript
	// Learn more: https://www.11ty.dev/docs/shortcodes/
	// ═════════════════════════════════════════════════════════════════════════

	/*
	 * 📆 Current Year Shortcode
	 * Outputs the current year (useful for copyright notices)
	 * Usage: {% year %}
	 * Updates automatically with each build
	 */
	eleventyConfig.addShortcode("year", () => `${new Date().getFullYear()}`);

	// ═════════════════════════════════════════════════════════════════════════
	// BUILD CONFIGURATION
	// Define input/output directories and template engine
	// ═════════════════════════════════════════════════════════════════════════

	return {
		dir: {
			input: "src", // Source files directory
			output: "public", // Build output directory
			includes: "_includes", // Partial templates directory
			data: "_data", // Global data files directory
		},
		htmlTemplateEngine: "njk", // Nunjucks for HTML templates
	};
};
