const { DateTime } = require("luxon");
const eleventyNavigationPlugin = require("@11ty/eleventy-navigation");
const { HtmlBasePlugin } = require("@11ty/eleventy");

module.exports = function (eleventyConfig) {
	// Run the dev server and builds with the GitHub Pages project prefix,
	// so URLs in production match local development exactly.
	// HtmlBasePlugin (below) prefixes root-absolute URLs in output HTML.
	const PATH_PREFIX = "/Facile-Documentation/";

	eleventyConfig.addPassthroughCopy({ "src/public": "public" });

	eleventyConfig.addPlugin(eleventyNavigationPlugin);
	// Rewrites root-absolute URLs in output HTML to include PATH_PREFIX.
	eleventyConfig.addPlugin(HtmlBasePlugin);

	// Filters let you modify the content https://www.11ty.dev/docs/filters/
	eleventyConfig.addFilter("htmlDateString", (dateObj) => {
		return DateTime.fromJSDate(dateObj, { zone: "utc" }).toFormat("yyyy-LL-dd");
	});

	eleventyConfig.setBrowserSyncConfig({ ghostMode: false });

	return {
		pathPrefix: PATH_PREFIX,
		dir: {
			input: "src",
			includes: "_includes",
			data: "_data",
			output: "build",
		},
	};
};
