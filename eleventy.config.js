import { load as loadYaml } from 'js-yaml';

export default function (eleventyConfig) {
    // Read YAML files in _data
    eleventyConfig.addDataExtension('yml,yaml', (contents) => loadYaml(contents));

    // Static files are copied as-is, except the debug files, which are left out of production builds
    const isBuild = process.env.ELEVENTY_RUN_MODE === 'build';
    const filter = isBuild ? ['**/*', '!debug.*'] : ['**/*'];

    eleventyConfig.addPassthroughCopy('resources');
    eleventyConfig.addPassthroughCopy('scripts', { filter });
    eleventyConfig.addPassthroughCopy('styles', { filter });

    // Turns a root-relative path into a full URL on the live domain
    eleventyConfig.addFilter('absoluteUrl', (path, base) => new URL(path, base).href);

    // Greys out the brackets that mark edits to a quote, like […] or [even]
    eleventyConfig.addFilter('greyBrackets', (text) => text.replace(/\[…\]|[[\]]/g, "<span class='text-grey'>$&</span>"));
}

export const config = {
    templateFormats: ['html', 'liquid'],
    htmlTemplateEngine: 'liquid',
    dir: {
        input: '.',
        includes: '_includes',
        layouts: '_layouts',
        data: '_data',
        output: '_site',
    },
};
