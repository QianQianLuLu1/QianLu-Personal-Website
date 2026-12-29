---
title: 'MeowStarMap 3.0: A Ground-Up Rewrite'
description: 'Follow a Florawish photo from offline decoding to a map and a year in review. Explore the Electron 41 + React 19 architecture, seven plugin slots and thirteen permissions.'
pubDate: 2026-12-16
updatedDate: 2026-12-28
lang: en
translationKey: 'meowstarmap-3-0'
category: 'Open Source'
tags: ['MeowStarMap', 'Electron', 'Plugins']
cover: '/projects/nikki-cover.webp'
---

Suppose you want to retake a group photo from Florawish. Where did you stand? Which focal length did you use? In MeowStarMap 3.0, opening the original game photo puts both clues beside the picture.

[Explore the gallery and camera settings](/en/tools/meowstarmap/#overview) · [Compare releases and work in progress](/en/tools/meowstarmap/#changelog)

## Why rewrite?

MeowStarMap, formerly NikkiGallery, is a local Windows album for Infinity Nikki. In 2.x the scanner, interface and tools shared one codebase. Adding a map often meant changing the gallery, navigation and file reader together.

**Version 3.0 separates the album core from its plugins.** The photo details panel can show a location, Footprint Map can place a pin there, and Time Scroll can use it to count shots taken in Florawish.

## The new architecture at a glance

The desktop app uses Electron 41, React 19 and TypeScript. The main process manages the local SQLite database, scans, media, updates and plugins. The default interface and the offline Nikki decoder come with the app and stay enabled.

<!-- meow:architecture -->

<details>
<summary>How the interface calls the host and background plugins</summary>

The preload bridge sends requests over `contract:call` and receives events over `contract:event`. The main process checks each request against a Zod contract. The interface calls these functions through `ctx.invoke`.

- A `renderer` plugin shares the host’s React runtime and can add pages, gallery views and media actions.
- A `hybrid` plugin adds both an interface and background logic. A `main-process` plugin runs in the background only. Both declare a `background` entry point.
- Plugins register features in `activate(ctx)`. The host builds navigation from page metadata, including hierarchy, icons and order. Background plugins clean up in `deactivate`.
</details>

## Following an original photo

The scanner finds game albums, screenshots and recordings. You can also link your own folders. **The originals stay in place.** The gallery loads thumbnails on demand and uses the first frame to preview videos.

<!-- meow:scan -->

The **1.1.0** decoder in 3.0.0 reads location, in-game time, focal length, aperture and the character’s pose when the original contains that data. Look in `GamePlayPhotos` for photos saved by the in-game camera. Screenshots and smaller copies usually lack those details.

<!-- meow:photo -->

<details>
<summary>Offline decoding, outfit codes and parameter archives</summary>

`decode` reads a single photo and its EXIF data. `decode-many` retrieves locations in batches, with progress, cancellation and resume support. `share-code-parse` handles outfit and housing codes. A local payload can also reveal clothing, patterns and accessories.

`params-export` and `params-import` write and validate archives. Version 1 omits photo UIDs and account bytes by default, but may retain raw outfit data. Use `info` to check the decoder and `cache-clear` to clear its memory cache.
</details>

<details>
<summary>What changed on the main branch on December 27?</summary>

Decoder **1.2.0** distinguishes regular, check-in, collage and DIY shots. It reads collage templates, layouts and settings for up to 128 photos. New fields cover lenses, filters, lighting, multiplayer status, quest and editing flags, poses, clothing, dyes, effects, weapons, interactive objects, mounts and vehicles. Known items include their Chinese names.

Without a UID, it tries the generic camera parser. When data is missing, it looks for a high-resolution copy with the same name and skips automatic selection if the account is ambiguous. The seven original handlers remain available alongside seven new calls.

| Input | New calls |
| --- | --- |
| Camera and share payloads | `camera-params-parse`, `share-payload-parse` |
| QR codes and sharing history | `share-qr-parse`, `share-history-parse` |
| ParamBox manifests | `parambox-import`, `parambox-export` |
| Chunked results | `result-read` |

Other plugins use `ctx.handlers.callOther`. Single-photo calls return details by default. For batches, set `includeDetails` to get that information and resume with `pendingIds`.

Version 2 archives support camera parameters. By default, the exporter recursively removes account data, character IDs, paths and raw payloads. Review share codes, places and names before sending a file. ParamBox calls convert only manifests and omit original paths by default. Keep directory backups private because they can include covers and file paths.

[Read the decoder 1.2.0 notes](https://github.com/QianQianLuLu1/MeowStarMap/blob/b5aacc4f280c2716db4bbcfcc6c481edc90083ea/meow-star-map/plugins/nikki-decoder-plugin/README.md)
</details>

### Deleting a photo or unlinking a folder

Both actions initially leave the original on disk. Emptying album trash only affects photos you explicitly deleted. By default they go to the Windows Recycle Bin. Choosing to bypass it permanently deletes the files.

<!-- meow:trash -->

## Plugins available today

The [plugin guide](/en/tools/meowstarmap/#plugins) groups 14 optional tools by task. It distinguishes market listings, standalone builds signed by their authors and an example you build from source. Each plugin has its own version number.

<details>
<summary>Find a plugin by task</summary>

| Plugin | What it does |
| --- | --- |
| FlashGaze, Album Dedupe | Score photos offline, compare bursts and find duplicates |
| Momo Camera Studio, Image & Video Editor | Make collages and camera cards, retouch photos and edit multiple tracks |
| Footprint Map, Time Scroll | Revisit a place, see a monthly report or make an annual cover |
| Momo Camera Assistant, NikkiSync | Sync a phone, collect outfit ideas or browse a read-only library on the LAN |
| Cross-network Sharing, NikkiCube | Transfer originals directly or connect a web album |
| C Drive Cleaner, Host Doctor | Inspect disk usage and diagnose app problems |
| Plugin Market, Custom Update Source | Get plugins or choose a desktop update feed |

The standalone editor 1.4.0 requires a client that accepts 200 MB plugin packages. Stable 3.0.0 cannot install it. NikkiSync is a reference plugin you build yourself.
</details>

### Installing and starting a plugin

Select a ZIP under Settings → Plugin Management. The host checks the manifest, paths, entry points and compatible versions. It loads only registered extensions.

<!-- meow:install -->

<details>
<summary>Publisher signatures, updates and health checks</summary>

The market and author plugins submit packages through `ctx.install.requestPackage`. The host checks each one and asks for confirmation. An extension cannot replace the built-in UI or decoder by taking its name.

The app shows market certification and author signatures separately. It verifies Ed25519 signatures offline using a built-in public key for the market. It records the author’s key fingerprint for each plugin name on first verification. Subsequent signatures must match. Review the source and requested permissions of an unsigned package.

Renderer and hybrid plugins have 20 seconds to signal readiness. If a plugin times out, the host asks whether to wait. After another 30 seconds without a response, the host disables a third-party extension or reloads the built-in interface.

<!-- meow:lifecycle -->

An in-place update requires a higher version and preserves enablement, settings and private files. Some network permissions need fresh approval. Uninstalling removes the plugin’s private data, grants, secrets and identity. Media already imported into the library stays there.
</details>

## Slots and permissions

Plugins declare entry points in the `slots` field of `manifest.json`. A photo selection tool, for example, can use `media.actions` to add a button when you select several images.

<!-- meow:slots -->

Reading photos, changing ratings and permanently deleting files each require separate access. Select an action below to check its scope. Network calls also need approval for the relevant domains and endpoints.

<!-- meow:permissions -->

<details>
<summary>Windows, themes and motion preferences</summary>

`ctx.ui.openOverlay` and `closeOverlay` manage a single overlay. `openMediaDetail` opens the host’s full-screen viewer. Use `ctx.storage` for plugin preferences. The built-in UI reserves the `core:` prefix.

Register themes with `ctx.registerTheme`. Custom controls can use `ctx.ui.motion` to read and subscribe to motion preferences for controls, navigation, overlays, loading and the gallery. Use solid surfaces when transparency is reduced and system colors in forced-colors mode.
</details>

<details>
<summary>Background jobs, events and the system tray</summary>

The host supports one-off tasks, schedules set with `intervalMinutes` and persistent services. Plugins of the same kind share a background process. The permission list provides no process isolation. Install extensions only from trusted sources.

Use `ctx.handlers.call` for a plugin’s own background code and `callOther` for authorized calls to another plugin. Send events with `ctx.events.emit` and receive them with `ctx.events.on`.

`ctx.task.report` sends progress. Handle cancellation through `onCancel` or `isCancelled()`. When a persistent service is running, closing the main window hides the interface. Timers and direct connections keep working from the tray.
</details>

<details>
<summary>Media, private files and video rendering</summary>

Use `ctx.library` for library access and `ctx.files` for private staging files. Use `plugin://` for packaged assets and `__files__` for private images. During `ctx.library.import` the host checks for duplicates by content, numbers conflicting names, detects dimensions and rolls back failed writes. A successful import moves the staged files by default. You can choose to keep a copy.

Camera Studio can preview or install fonts, overlay a transparent PNG on a recording and export an MP4 with the original audio. It downloads FFmpeg on the first render. Use `MSM_FFMPEG_SOURCES` to configure download sources.
</details>

## Connecting devices

The desktop app includes a Sync page. With the NikkiSync example plugin, scan a QR code on the same network to pair a device. The one-time code lasts five minutes by default. Paired devices can browse media and receive change notifications. Access is read-only.

<!-- meow:pair -->

<details>
<summary>Network access, secrets and peer-to-peer transfers</summary>

- `ctx.net.request` reaches approved HTTPS endpoints through the host. Plugins can store, check and remove secrets using `ctx.secrets`. The host injects secrets when needed and keeps their contents private.
- `ctx.net.ws` manages WSS connections and reconnection. `ctx.net.probe` checks network conditions and upload usage in read-only mode.
- `ctx.identity.summary()` returns a plugin’s public key and fingerprint. Use `sign()` for a purpose-specific signature.
- `ctx.net.p2p` requests a WebRTC data channel. Each plugin version needs separate approval. Direct transfers depend on both devices’ networks.
</details>

<details>
<summary>LAN listeners and local browser services</summary>

A background plugin declares `listeners` in its manifest and requests `net.listen` before using `ctx.net.serve()` for HTTPS or WebSocket services. The default LAN port is 27124. The browser service listens only on the local machine. Local discovery uses `127.0.0.1:27126`. The plugin handles pairing and authentication.

`ctx.tls.identity()` reads the certificate and fingerprint. Installing a local root certificate for the browser service requires separate consent. It is independent of the app signing and NikkiSync certificates and remains installed after removing the plugin.
</details>

## Plugin limits at a glance

The package limits differ between **stable 3.0.0** and the **3.0.1 source tree**. [Compare package sizes](/en/tools/meowstarmap/#changelog) or expand a section for exact limits.

<details>
<summary>Packages, storage and background calls</summary>

| Item | Limit |
| --- | --- |
| Stable 3.0.0 | 20 MB per ZIP and per file, 100 MB extracted in total |
| 3.0.1 source | 200 MB each for the ZIP, any single file and the extracted total |
| Files and entry points | 1,000 files per package, 10 MB renderer entry, 512 KB icon |
| Plugin storage | 512 KB per value and in total per plugin, 128 characters per key |
| Background calls | 1 MB each for input and output, 30 seconds per call, 256 KB per event |
| Signatures, schedules and updates | 64 KB per signature request, intervals of 1–1,440 minutes, five update feeds per plugin |
</details>

<details>
<summary>Media, files and offline decoding</summary>

| Item | Limit |
| --- | --- |
| Lists and batches | 200 items per page by default, 500 maximum. File operations take 1–500 items, imports up to 50 |
| Private files | 16 MB per read, 8 MB per write or append, 2 GB per chunked staging file |
| Images and video | 48 MB per saved image or transparent PNG overlay |
| Decoder and archives | 10 MB per photo, 200 IDs per batch with a 25-second target. Export 200 items, import 500, archive size 512 KB |
| Decoder 1.2.0 in development | 10 MiB per photo or QR file, 256 KiB each for share text, payload and history. Results over 1 MiB can be read in 512 KiB chunks for 120 seconds. Up to eight results, 32 MiB each and 48 MiB combined |
</details>

<details>
<summary>Requests, listeners and upload confirmation</summary>

| Item | Limit |
| --- | --- |
| HTTPS | Four concurrent requests per plugin, 5 MB request body, 20 MB ordinary response, up to 20 fixed domains |
| Market downloads | The 3.0.1 source raises the response limit for designated packages to 200 MB |
| WSS and listeners | Eight connections by default, 1 MB per text message. Up to eight listeners with 20 web origins each, 1 MB inbound request body |
| Direct uploads | 20 Mbps by default. Confirmation required when projected usage exceeds 10 GB that day or 600 GB that month |
</details>

## Still local-first

Originals, the index and thumbnails stay on your computer. When using a sharing plugin, check the recipients and the scope of shared media. The app counts daily active devices with a random identifier. The installer reports installs, uninstalls and failures. Failure reports include the install directory, error summary and last log line. Paths may contain your Windows username.

<details>
<summary>What do daily activity reports and the admin console show?</summary>

Daily activity events use the random device ID and local date to avoid duplicate counts. They exclude game accounts, photos and library paths. The separate admin console uses role-based access. Administrators can select a date range to see daily activity, installations, removals and installation errors. Crash dumps stay on the computer.
</details>

To disable these reports, set this environment variable before starting the client or installer.

```powershell
$env:MSM_TELEMETRY_DISABLED = "1"
```

## Get it

[Download stable 3.0.0](https://github.com/QianQianLuLu1/MeowStarMap/releases/tag/MeowStarMap-3.0.0) · [Migrate from 2.x](/en/tools/meowstarmap/#quickstart) · [Read the plugin developer guide](https://github.com/QianQianLuLu1/MeowStarMap/blob/main/docs/PLUGIN-DEVELOPMENT.md)

As of December 28, 2026, 3.0.1 has no public stable installer. The source includes the Soft material and larger package limits. The December 27 main branch also added an update prompt at startup and decoder 1.2.0.
