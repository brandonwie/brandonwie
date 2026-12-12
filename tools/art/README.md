# Drawing Seoul at dusk

![A train crossing the Han River at sunset](../../assets/hero.svg)

The train is six copies of one carriage and a cab. They move together across
the bridge. The reflections below are short strokes that spread out as they
get farther from the opposite bank.

[The scene](hero.mjs) starts with the sky, then adds N Seoul Tower, three
ridges, three rows of buildings, the river, and the railway bridge. A seeded
random number generator places the windows and ripples. That keeps the same
lights on when someone opens the [phone view](../../assets/hero-phone.svg).
The narrower shot crops in on the tower and leaves more sky for the title.

The [project illustrations](frames.mjs) use the same grain and lettering.
The spiral on AI wire makes one turn per day, just like the [live feed](https://brandonwie.dev/wire).
All six SVGs use CSS for motion. With reduced motion enabled, the train stays
on the bridge and the project illustrations stay still.

## Rebuild the artwork

Run the following from the repository root with Bun and uv installed.
[Instrument Serif](https://github.com/google/fonts/tree/a313704ad294d2cf73bba5b12a3ce91464d1e520/ofl/instrumentserif)
is available under the SIL Open Font License. The build converts the lettering
to paths so visitors see the same type without downloading a font.

```sh
mkdir -p tools/art/fonts
base=https://raw.githubusercontent.com/google/fonts/a313704ad294d2cf73bba5b12a3ce91464d1e520/ofl/instrumentserif
curl -fsSL "$base/InstrumentSerif-Regular.ttf" -o tools/art/fonts/InstrumentSerif-Regular.ttf
curl -fsSL "$base/InstrumentSerif-Italic.ttf" -o tools/art/fonts/InstrumentSerif-Italic.ttf
bun tools/art/build.mjs assets
```

To redraw just the skyline, run `bun tools/art/build.mjs assets hero.svg hero-phone.svg`.
The full build also writes the artwork and digit outlines for the contribution
card. A [daily workflow](../../.github/workflows/github-stats.yml) fills that
card and its alt text with the latest counts.
