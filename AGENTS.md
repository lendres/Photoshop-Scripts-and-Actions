# Documentation workflow

When changing scripts, installers or actions, update the separate GitHub wiki alongside the code. Check both working trees first and preserve unrelated edits. Use the sibling checkout at `../Photoshop Scripts and Actions Wiki`. If missing, clone `https://github.com/lendres/Photoshop-Scripts-and-Actions.wiki.git` there.

Keep all agent instructions in this source repository's `AGENTS.md`. Reserve wiki pages and sidebar links for end users.

## When adding or changing a tool

1. Inspect the current files under `src/<tool>`, including settings, helpers and installer definitions. Verify the action names, platform support, prompts and side effects against the code.
2. Maintain one guide per tool family. Use a hyphenated Markdown filename and group companion scripts on that page. Explain purpose, document requirements, direct and installer filenames, action names, settings locations, examples, layer changes, undo and recovery where applicable.
3. Link to [Installation](https://github.com/lendres/Photoshop-Scripts-and-Actions/wiki/Installation) for shared steps. Keep that page free of specific tool names. Start with direct **File > Scripts > Browse** versus running an installer to create actions. Preserve the pros and cons, platform limits, repeated browsing, full paths, updates, relocation, troubleshooting and removal.
4. When importing another wiki, merge its usage details into the tool guide. Consolidate reusable setup instructions in Installation. Check old examples against current defaults. Replace obsolete source links and leave the original wiki intact.
5. Update `Home.md`, `_Sidebar.md` and the source README together. Link only to pages that exist. Use relative wiki links without the .md extension and full GitHub URLs from the README. Keep sidebar entries grouped by purpose.
6. Store examples in `images/` with descriptive filenames and alt text. Use before-and-after pairs where useful. Label generated input and distinguish actual Photoshop output from illustrations.

## Before handing off

Check page links, anchors, image paths, filenames and both Git diffs. Verify installer output against its target paths and action names. Report what ran in Photoshop and what was simulated. Never overwrite user actions or presets during tests. Keep the repositories separate and publish only when requested.
