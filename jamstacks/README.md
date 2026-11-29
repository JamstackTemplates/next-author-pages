# Optional publishing assets

When preparing a `next-type-style` website for the gallery, create `jamstacks/config.json` using the
gallery name, description, type and style from the site's plan:

```json
{
  "name": "Gallery name",
  "description": "Gallery description",
  "tech": "next",
  "type": "type",
  "style": "style",
  "internal": false,
  "components": ["support-form"],
  "configFile": "site.config.json",
  "screenshots": {
    "light": "jamstacks/home-light.jpg",
    "dark": "jamstacks/home-dark.jpg",
    "theme": { "strategy": "media" }
  }
}
```

After implementing the design, generate light/dark screenshots and their report with the portal's
`tools/template-screenshots/capture.mjs`, then run `node --test jamstacks/config.test.mjs`.

Customer websites can delete this entire directory. Normal tests, builds and the Pages workflow do not read it.

## Website setup

`setup.json` describes the form and binds each answer to a reviewed property or source literal.
Use `tsValue` for a TypeScript literal written with JSON syntax and `jsxText` for text or quoted
attributes in JSX. Related copy can use exact `textReplacements` that run when an answer changes.
An explicit answer takes precedence over a related-copy rule for the same literal. The generated
site renders the rewritten files with its ordinary components.

After editing the setup or a reviewed file, refresh the hashes in `setup.json` and `config.json`
with the template-setup helper. Use `setup.test.json` to preview the rewrite, then run
`node --test jamstacks/config.test.mjs` before publishing.
