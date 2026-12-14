import { load as loadYaml } from "js-yaml";

export default function (eleventyConfig) {
    // Read YAML files in _data, like Jekyll did
    eleventyConfig.addDataExtension("yml,yaml", (contents) => loadYaml(contents));

    // Static files are copied as-is
    eleventyConfig.addPassthroughCopy("resources");
    eleventyConfig.addPassthroughCopy("scripts");
    eleventyConfig.addPassthroughCopy("styles");

    // Turns a root-relative path into a full URL on the live domain
    eleventyConfig.addFilter("absoluteUrl", (path, base) => new URL(path, base).href);

    eleventyConfig.ignores.add("README.md");
    eleventyConfig.ignores.add("CLAUDE.md");
}

export const config = {
    templateFormats: ["html", "liquid"],
    htmlTemplateEngine: "liquid",
    dir: {
        input: ".",
        includes: "_includes",
        layouts: "_layouts",
        data: "_data",
        output: "_site",
    },
};
