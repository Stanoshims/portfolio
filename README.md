# Stanislaus Oshimeje portfolio

Static site with relative URLs for GitHub Pages project sites. The home page is
`index.html`. The HF5430 collection is available from Research and Projects.

## Preview locally

Extract the ZIP. Run this command in the extracted folder with Node.js:

    node source/preview.mjs

Then open http://127.0.0.1:8177/ in a browser. If that port is already used, run
`node source/preview.mjs . 8178` and open http://127.0.0.1:8178/.

## Update the source

`source/professional-content.mjs` contains the case studies, experience, and
publication records. Page layout and the navigation are in `source/build.mjs`.
Run `node source/build.mjs` after editing those files. The course viewer loads
`content.json`, which is generated from `source/course-content.json`.

## GitHub Pages

The HTML, CSS, JavaScript, and assets are ready to serve as a static website.
After approving what to share, copy the site contents to the chosen repository
and configure GitHub Pages to publish from the branch and folder you choose.
The `source/` folder is only needed for future editing and local preview.
The interactive map uses an external basemap when available. No analytics or
submission form is included.

