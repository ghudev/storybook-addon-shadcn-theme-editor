# Changelog

All notable changes to this project are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [1.0.0] - 2026-12-15

### Added

- Storybook 11 support. The addon now works with both Storybook 10 and 11
  (peer dependency `storybook: ^10.0.0 || ^11.0.0`).

### Changed

- First stable release; no changes to the panel's features or the public API.

## [0.2.1] - 2026-11-24

### Changed

- Package metadata (keywords and supported frameworks) adjusted to meet the Storybook
  integration catalog requirements.
- README screenshot updated; it no longer shows the removed **LCH** button.

## [0.2.0] - 2026-11-18

### Changed

- The colour swatch now opens a popover picker: a saturation/brightness field, hue and alpha
  bars, and OKLCH / RGB / HSL channel sliders with number inputs and a hex field. Switching the
  format tab converts the variable to that format. This replaces the **LCH** button.

## [0.1.0] - 2026-11-15

### Added

- "Theme" panel that reads the CSS variables in your `:root` and `.dark` blocks.
- Separate Light and Dark editing, with a colour picker and OKLCH lightness, chroma, hue and alpha sliders.
- Slider for `--radius`; plain text fields for every other variable (fonts, shadows, …).
- Import of `:root` / `.dark` CSS, e.g. a shadcn studio export.
- Export of the full theme as CSS, ready to paste into `app.css`.
- Per-variable and global reset; changes are kept in localStorage.
