# Changelog

All notable changes to **nexdev_loadingscreen** are documented here.
Format follows [Keep a Changelog](https://keepachangelog.com/) and this project
adheres to [Semantic Versioning](https://semver.org/).

> How releases work: bump `version` in `fxmanifest.lua`, add a matching
> `## vX.Y.Z` section at the top of this file, then push to `main`. The release
> workflow tags the version, pulls these notes straight from this file, and posts
> them to Discord.
>
> Use `### Added`, `### Changed`, `### Fixed`, `### Removed` and `### Notes`
> subheadings — those map to the sections of the Discord announcement. Anything
> written outside them still gets posted, it just lands under Notes.

## v1.0.1 — 2026-07-28

### Changed
- The background video now plays clean, with nothing layered on top of it.

### Removed
- Ambient particle effects and the `Config.UI.showParticles` toggle.
- The version readout in the top-right corner, along with `Config.UI.showVersion`
  and `Config.Server.version`. Your resource version still comes from
  `fxmanifest.lua`, so the update notifier is unaffected.

## v1.0.0 — 2026-07-26

### Notes
- Baseline entry. Changes from this version onward are tracked here.
