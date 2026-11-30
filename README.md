# Dialogue Studio public catalogue

The [public catalogue index](https://raw.githubusercontent.com/AnywhereNow/dialogue-studio-public-catalogue/main/catalogue.json) lists packages under **AnywhereNow Public** in Dialogue Studio. The editor reads the index here; Studio downloads released packages from public npm.

## Palettes

[Format Wait Time](palettes/format-wait-time) turns a wait estimate such as `185` seconds into “about 3 minutes”. The package includes an example flow and has no runtime dependencies.

## Publishing

From the palette directory, run `npm test` and `npm pack --dry-run`. An authorised publisher for the `@anywherenow` scope can release it with `npm publish --access public`. Before listing a release in `catalogue.json`, verify that the exact package version can be downloaded from public npm without credentials.
