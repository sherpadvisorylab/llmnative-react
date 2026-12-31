# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [Unreleased]

## [3.39.0] - 2026-12-31

### Added

- `Repeat` `layout="vertical"` (CR-098, GH issue #69): a card per row with its fields stacked and the remove button
  in its corner. Before, the layout drew nothing.
- i18n namespace `repeat` (`add`, `addItem`, `removeItem` with `{index}`) in en, it, de, ru, zh, ar.

### Fixed

- `Repeat` buttons have accessible names: each remove button "Remove item N", the icon add button next to the label
  "Add item"; the text "Add" is translated (CR-098).
- Docs of `Repeat` (`llms-full.txt`, `llms.txt`, README, patterns, nested form example): no `defaultLength` (not a
  prop: the starting rows are `minItems`), the function children receive `{ index, record, records, remove }`, rows
  are objects, field names relative to the row (CR-098).

## [3.38.0] - 2026-12-30

### Changed

- CR-178 (#168): `getAIModelCatalog` gives the models of each provider by their name (models.dev `name`, else the
  id), in natural order, so the versions of a family stay next to each other (Claude Opus 5.5, 5.6) whatever order
  the provider lists them in (OpenCode put its new models at the end of 119). Within the minute of CR-177 a fresh
  read gives the fresh read of before as it was, its error too, never the copy of before.

## [3.37.0] - 2026-12-30

### Added

- CR-177 (#166): the models read fresh when they are needed. Opening the model menu of `Prompt` / `Chatbot`
  (`Chatbot.onModelMenuOpen`) reads every provider again and updates the copy kept in the browser: the menu shows the
  copy at once and the fresh list as soon as it comes, so a new model shows up without reloading the page. A fresh
  read that fails shows the error row of the provider (CR-176), never the copy. A provider read fresh in the last
  minute is not read again (`AI_MODELS_FRESH_MS`). Elsewhere (the name on the button, prices, the saved model) the copy
  as before. `getAIModelCatalog(registry, { fresh: true })` for an app with its own menu.

## [3.36.0] - 2026-12-30

### Changed

- CR-176 (#164): the models of a provider are only the ones it lists, never a list of the framework in their place.
  No built-in provider has `fallbackModels` or a `defaultModel` any more (Cloudflare and Vertex: a default only as
  the app configures it). A listing that fails or is empty gives `models: []` and `modelsError: { code:
  'models-unavailable', detail }` in the capabilities, is not cached (the next read tries again), and the model menu
  of `Prompt` says it in the group of the provider with an error badge (`ChatbotModelOption.unavailable`: a row never
  picked). `complete()` with no model and no `defaultModel` configured by the app throws `AINoModelError`
  (`code: 'no-model'`). `openAICompatible.fallbackModels` stays the app's own list, used only when its endpoint
  cannot be listed. `AIProviderDefinition.fallbackModels` is deprecated and ignored.
- Migration: an app that called `complete()` without a model, relying on the default of the framework, names the model
  or configures one (`cloudflare.defaultModel`, `vertex.defaultModel`, `openAICompatible.defaultModel`, its own adapter).

## [3.35.0] - 2026-12-29

### Added

- CR-175 (#162): the name of a model is the one models.dev gives it, the same on every provider ("Claude Opus 4.5"
  for `claude-opus-4-5` of OpenCode, `anthropic/claude-opus-4.5` of OpenRouter, a dated id). `AIModelDescriptor`
  gets `name` (filled by every built-in provider, also on a list cached before) and `resolvedModel` (the id an alias
  stands for, e.g. `opus` → `claude-opus-4-5`, named after that id). `describeAIModel(model)` gives what a picker
  shows: the name as `label`, what the provider calls the model as `detail`. `withModelsDevNames(providerId, models)`
  names the models an app builds itself (a provider models.dev does not list looks in the others).
  `ChatbotModelOption.detail` is shown small next to the label and searched; `Prompt` fills it. The value saved does
  not change (provider + id); without models.dev the picker shows the ids as before. The models.dev copy in the
  browser (`ai.pricing.modelsdev`) now carries the names too: a copy without them is read again.

## [3.34.2] - 2026-12-28

### Fixed

- CR-174 (#159): the models of a provider cached in the browser are kept under `ai.models.v4.<provider>`. The lists
  cached by 3.34.0 and earlier (`v3`, with OpenCode's `decision` models such as `jev-1.13`) are no longer served for up
  to a day after the update.

## [3.34.1] - 2026-12-28

### Fixed

- CR-174 (#159): OpenCode and OpenCode Go offer only the chat models of their listing (`type: "chat"`). The listing of
  Zen also has `decision` models (System One, e.g. `jev-1.13`), images, video, embeddings and voice: they were offered
  and did not answer a chat (`400 ModelProtocolUnsupported`). Every chat model answers on Chat Completions whatever
  API the listing gives it (Zen translates), so no adapter changes. A listing without `type` gives the same models as
  before. `openCodeChatModels(items)` in `providers/ai/opencode`.

## [3.34.0] - 2026-12-22

### Added

- CR-173 (#157): `DropdownSelectOption.selectedLabel`: the text of the field when that option is chosen (e.g. only the
  namespace of a memory listed under the header of its server). Without it the field shows `group · label`, as before;
  the rows of the menu do not change.

## [3.33.0] - 2026-12-22

### Added

- CR-172 (#155): `ChatQuestions.footerActions`: actions of the app in the footer, right before Back/Next/Submit on the
  same row (e.g. a link that leaves the questions). Shown only while the questions can be answered (not with `answers`,
  not `disabled`); the keys pressed inside them are not taken by the keyboard of the questions.

## [3.32.1] - 2026-12-19

### Fixed

- CR-171 (#153): with `placement='auto'` a `Dropdown` decides from the height its content asks for, and places itself
  again when the content changes while it is open: an `AsyncDropdown` (and `DropdownSelect`), whose items arrive after
  it opens, now opens above when they do not fit below. Once above, it stays above while open.

## [3.32.0] - 2026-12-18

### Changed

- CR-170 (#151): `DropdownSelect` opens its menu above when it does not fit below and there is more room above (a
  field at the bottom of a modal showed one option). New prop `placement` (`'auto' | 'top' | 'bottom'`, default
  `'auto'`), passed to the menu; `placement="bottom"` keeps the old behaviour.

## [3.31.0] - 2026-12-16

### Fixed

- CR-166 (#147): the CSS of the framework no longer wins over the utilities of the app. The Tailwind utilities in
  `dist/index.css` are in the sublayer `utilities.llmnative`: the app's always win over them, responsive variants
  included (`bodyClassName="md:overflow-hidden"` on the `overflow-auto` body of a `Modal`, `menuClassName` on the menu
  of a `Tab`), without `!important` and whatever the order of the imports. `npm run test:css-layers` checks it in
  Chromium.

### For consumers

- Add `@source` of the framework's `dist` to the CSS that imports Tailwind (path from that file to `node_modules`):
  ```css
  @import "tailwindcss";
  @import "@llmnative/react/dist/index.css";
  @source "../../node_modules/@llmnative/react/dist";
  ```
  Without it, a component that combines a shorthand and a longhand (`p-4 px-2`) may lose the longhand to the copy of
  the shorthand your app generates. The `!important` an app added to beat the framework can go.

## [3.30.0] - 2026-12-16

### Added

- CR-169 (#150): `AsyncDropdown` is the complete selection menu: `getItemSection` / `renderSectionHeader` (a sticky
  section above the groups), `multiple` with `selectedIds` and `max` (more choices in order, numbered, the menu stays
  open), `searchable` (`boolean | number`: the search always, never, or past a number of items; Enter chooses the
  first item shown), `noneItem`, `appearance: 'field'` with `invalid` and `renderSelected` (the trigger of a form
  field), `getMissingItem` / `missingGroupLabel` (choices no longer offered). `searchDropdownItems` filters items by
  text, group or section. `Dropdown.triggerProps` (`DropdownTriggerProps`): `id`, `disabled`, `aria-*` of the trigger.
  `useFieldValidation` and `FieldValidationConstraints` are public: a field built outside the framework takes part in
  the validation of a `Form`. `Chatbot.modelPicker`: the app's own model picker in the composer, in place of the menu
  of `models` (the model sent is still `selectedModel`); `formatModelPrice` is public.

### Fixed

- `AsyncDropdown.selectedClassName` applies to the chosen item only (it was applied to every row).

## [3.29.0] - 2026-12-16

### Added
- CR-168 (#149): the commands "/" of `Chatbot` (and `Prompt`) by label, group and search.
  - `EditorCommand.label`: shown in the menu as `/label` in place of the name (also in `RichText` and `CodeEditor`);
    the filter matches it with the name and the description.
  - `Chatbot` puts the commands sharing a `group` under one `ContextMenu.Heading`, in the order each group first
    appears, the ones without a group first.
  - `ContextMenu.searchable` (until now unused) puts a search row on top of the menu with the text typed after the
    trigger, the focus staying in the field; while filtering, the headings of groups left empty are hidden.
    `searchPlaceholder` for its empty text; in `Chatbot` the dictionary key `prompt.commandsSearch`.
  - `EditorCommand.avatar` (and `ContextMenu.Item avatar`): a picture in place of the icon, e.g. the avatar of an
    agent as the chat shows it.
  - `Chatbot.commandsSearchable` forces the search row (by default from 10 commands up, as before).
  - The menu opens above the line of the trigger when the room under it is short and there is more above (a composer
    at the bottom of the page), and is never taller than the room it has (`menuPlacement`); it starts under the
    padding of the field, not over the trigger.
  Requested by `@llmnative/agentico`.

## [3.28.0] - 2026-12-16

### Added
- CR-167 (#148): `Chatbot.header`: a band at the top of the composer, inside its border, the whole width, above the
  attachments and the textarea, with a line under it (e.g. the agent the chat talks to, with a button to leave it).
  `headerClassName` and the theme `Prompt.headerClassName` style it. Without `header` the composer is as before.
  Requested by `@llmnative/agentico`.

## [3.27.2] - 2026-12-14

### Fixed
- `<App>` creates the adapters of its `providers` once per mount. A mount React tries again before it commits (a child
  that suspends, such as the icon package or a lazy page) and the double initializer of StrictMode used to create
  every adapter again: an app with `github.sessionUrl` asked `<sessionUrl>/me` once per try (8 times at the start of
  an app). The tries of one mount now share them; once it commits, a later mount of `<App>` creates its own as before.

## [3.27.1] - 2026-12-14

### Fixed
- `IconProvider` (CR-154): the first render that waited for the package of the active icon provider calls `use()` on
  the same load also when it is done, so a render React starts again (another update of the app while the package
  loads) no longer makes React warn "called use() to suspend in a previous render but did not call use() when it
  finished". The load of a provider is marked fulfilled as React marks the promises it reads.

## [3.27.0] - 2026-12-13

### Added
- CR-165 (#146): `Chatbot.commandsButton` (`true` or `{ label?, icon? }`): with `commands`, a button in the bar of the
  composer, after the attachment, opens the menu of the commands — it writes the trigger at the caret (a space before
  it when needed), focuses the textarea and the menu opens as when the trigger is typed. Default label
  `chatbot.commandsMenu` (every language), icon `slash`. Requested by `@llmnative/agentico` (CR-060).

## [3.26.1] - 2026-12-10

### Fixed
- CR-163 (#144): the pane of `Tab` scrolls on its own only in the side layouts (`left`, `right`). In `default`, `top`
  and `bottom` it grows with its content and the page scrolls it (`overflow-x-clip` instead of a scroll container), so
  what sticks out of it (a hidden tooltip of a chart) no longer adds a second vertical scrollbar. `TabDynamic` passes
  its layout.

## [3.26.0] - 2026-12-09

### Changed
- CR-162 (#143): the button of `SideNav` that collapses the sidebar shows the classic side panel icon instead of the
  double chevrons: `panel-left-close` while the sidebar is open, `panel-left-open` while it is collapsed, in the header
  and in the footer, so in every theme and scaffold.

### Added
- CR-162 (#143): the icon names `panel-left-close` and `panel-left-open` in the Phosphor provider (`SidebarSimple`,
  `Sidebar`); Lucide resolves them by name (`PanelLeftClose`, `PanelLeftOpen`).

## [3.25.1] - 2026-12-08

### Fixed
- CR-161 (#142): `Tab` in the `left` and `right` layouts is a row that becomes a column only below `md`
  (`max-md:flex-col`), with no base class overridden by a breakpoint one (`flex-col md:flex-row`, `order-1 md:order-2`):
  an app that loads its own Tailwind after the framework CSS no longer pushes the content under the menu.

## [3.25.0] - 2026-12-07

### Added
- CR-160 (#141): `proxy.headers`, the headers of the app added to every request that goes through the proxy (e.g. the
  session a proxy on another origin reads to know who asks), read at each request; never on a direct request.

## [3.24.0] - 2026-12-02

### Added
- CR-158 (#139): `TabGroup` groups the tabs of a `Tab`. In the vertical layouts (`left`, `right`) its `label` heads
  its tabs; a group without one (or tabs outside a group) has no heading. Where the tabs run in a row (horizontal
  layouts, narrow screens) the groups are split by a divider. Indexes run across the groups (`defaultIndex`,
  `onChange`). Theme `Tab.groupLabelClassName`.
- CR-159 (#140): `DropdownSection`, a section of a menu with a sticky heading and an optional `aside`; nested
  sections stack their headings, the second level right below the first. Theme `Dropdown.sectionHeaderClass`.

### Changed
- CR-159: the `header` and the `footer` of a `Dropdown` stay in place and only the body scrolls (as the doc of
  `header` promised). `AsyncDropdown` groups are `DropdownSection`s; its search no longer needs to be sticky.

## [3.23.0] - 2026-11-30

### Added
- The email senders (Resend, Brevo, Gmail) accept the headers `List-Unsubscribe` and `List-Unsubscribe-Post`
  (the unsubscribe of the sender, RFC 2369 and one-click RFC 8058), besides those of a reply and the `X-` ones of the
  app. Every other header, and a value with a line break, is still refused (`invalid-message`). A provider that adds
  its own unsubscribe (Brevo, for one) may replace the one given.

## [3.22.0] - 2026-11-28

### Added
- CR-157 (#138): `ConnectionBoard` (the connections as boxes, by group, each with how many connections it has) and
  `ConnectionList` (the connections of one provider in the order they are used: add with the flow of the caller, rename,
  order, revoke). i18n `connections` in 6 languages.
- `AIConnectionStore.renameAccount?` and `AIConnector.count?`.

### Changed
- `AIConnections` is built on them: the box always says how many keys a provider has ("1 connection", "To connect"
  in place of "Connected"); its modal lists the keys also with one, and revoking the last one disconnects the provider.
  With a store that keeps several keys, the keys are only in that list (the form keeps what is not a key).

## [3.21.2] - 2026-11-27

### Fixed
- A clickable `ListCard` with actions in `trailing` no longer nests buttons (invalid HTML, a hydration error in React):
  the card is then an element with `role="button"`, reached with Tab and pressed with Enter or Space; without actions
  it stays a `<button>`.

## [3.21.1] - 2026-11-27

### Fixed
- The icon of a `Dropdown` / `AsyncDropdown` trigger keeps its size in a narrow trigger: the text is what gets cut
  (the model picker of `Chatbot` with a long model name squeezed its icon to a dot).

## [3.21.0] - 2026-11-25

### Added
- `emailRead` reads the mails of a period (CR-156): `readRange({ from, to, page?, limit?, attachments? })` gives the mails received from `from` (included) to `to` (excluded), a page at a time (`next`, absent on the last page), for an app that connects a mailbox late or reads a past period again. `GmailEmailReader` lists the label with `after:`/`before:`; `ImapEmailReader` searches the days with `SEARCH SINCE/BEFORE` and keeps the exact period. Optional in `EmailReadAdapter`; new types `EmailReadRangeOptions`, `EmailReadRangeBatch`.

## [3.20.0] - 2026-11-25

### Added
- The files of the messages read by `emailRead` (CR-155): `EmailMessage.attachments` lists them (`EmailReadAttachment`: `filename`, `contentType`, `size`, `inline` for a part shown in the body) when a message has any; `read(cursor, { attachments: true | { maxBytes } })` also gives the `content` of each one up to `maxBytes` (default 10 MB). `GmailEmailReader` takes it inline from the part or from `messages.attachments.get`, `ImapEmailReader` from the parsed mail.

## [3.19.0] - 2026-11-25

### Added
- `IconProviderAdapter.isReady()` / `load()` (optional, CR-154): a provider whose package loads on demand. `Icon` keeps the place of the icon until it is loaded (same size, `data-rf-icon-pending`); `<App>` waits for the active provider before its first render; `setProvider` loads the new provider before showing it.

### Changed
- `firebase`, `lucide-react` and `@phosphor-icons/react` (optional peers) are loaded on first use, no longer when the package is imported (CR-154), as `@supabase/supabase-js` since 3.17.1. An app without them imports `@llmnative/react` in Node too (Vitest, SSR, scripts), and each Firebase part (Firestore, Realtime Database, Storage) is a chunk of its own.
  - Firebase: `init()` and the first call of a provider load the SDK; once loaded, signatures and timing are those of before. On first use `subscribe` and `onAuthChange` attach once the SDK is ready, and `FirebaseAuthProvider.getUser()` answers `null` until it is. Without the SDK the providers say to install it through their own errors.
  - Icons: a component rendered outside `<App>` (e.g. in a test) shows the placeholder until the package is loaded; tests that look for the SVG can preload it with `await new LucideIconProvider().load()`.
- `Table` draws its sort and drag icons through the active icon provider (Phosphor aliases `arrow-up-down`, `grip-vertical`).
- `test:integration` starts the auth emulator too; a new suite drives the Firebase providers themselves against the emulators.

## [3.18.0] - 2026-11-24

### Added
- `PageTitle` (CR-152):
  - `parents` takes the chain of the pages above, from the highest (`{ label, to }[]`); `parent` stays as the one-level shorthand. On a narrow screen the levels before the direct parent go into a `…` menu and the direct parent stays visible.
  - `after` takes a node right after the title and before the actions, for example a language switcher or a status badge.
  - A `title` that is a node, such as a menu to switch to another record, is no longer clipped by the heading; it truncates its own text. `label` names the heading when that node's text is not the page name.
  - New `PageTitleLink` type, a `breadcrumbs.more` i18n key in all 6 languages, and the Phosphor alias `ellipsis` → `DotsThree`.

## [3.17.1] - 2026-11-24

### Fixed
- `@supabase/supabase-js` (an optional peer) is loaded when a Supabase provider first needs a client, no longer when the package is imported (CR-153): an app without it imports `@llmnative/react` in Node too (Vitest, SSR, scripts), where the import failed with "module not found". Without the SDK, the Supabase providers say to install it through their own errors (`read`/`set`/… with `exception`, `onError` of `subscribe`, the rejected promise of the auth methods). `SupabaseAuthProvider.getUser()` answers `null` until the SDK has loaded; `onAuthChange` reports the session once known, as before.

## [3.17.0] - 2026-11-24

### Added
- Layout with the sidebar at full height (CR-151): `PageBarProvider`, `PageBar` (the title and the actions of the page in the bar on top of the content; the breadcrumbs when the page gives none) and `PageTitle` (a portal into the bar that keeps the contexts of the page; in place without a provider); `AccountMenu` (avatar, name and a line, the menu above it with the entries of the app and sign out; compact with the avatar alone); `SideNav` `header`/`footer` as functions of `{ expanded, collapsed, toggle }`, always drawn, and `collapseButtonPlacement: 'header'`.
- Scaffolding: the new layout is the default one; `--layout=topbar` keeps the previous (bar on top of everything, breadcrumbs in the page).

### Fixed
- An app without `@supabase/supabase-js` (an optional peer: apps on Firebase or mock data) builds again with Vite 8 (Rolldown refused the named import of the missing peer); the Supabase providers read it from its namespace at call time and say to install it when it is missing. The scaffold of every template builds.
- Phosphor icons: `chevron-left`, `chevron-right`, `chevrons-left`, `chevrons-right`, `chevrons-up-down`, `log-out` resolve (the collapse button of `SideNav` had no icon with Phosphor).

## [3.16.1] - 2026-11-24

### Fixed
- `Calendar` (CR-150.1): the head and the all-day row of the time grid keep the room of the scrollbar of its body, so that the columns line up.

### Added
- `Calendar` `fill`: the calendar takes the height of its container; the time grid, the month (weeks sharing the height) and the list fill it and scroll inside.

## [3.16.0] - 2026-11-24

### Added
- `Calendar` (CR-150): day, week (time grid, overlapping events side by side, all-day band, line of now), month (`maxEventsPerDay` then «+N» that opens the day) and list views; bar with today, previous/next, period and views; side column with a mini month and the calendars (colour, check, groups, search, `maxSelected`); `onRangeChange` with the visible period, `onEventClick`, `onSlotClick`, `renderEvent`; controlled or uncontrolled view, date and calendars; `Intl` dates in the app language, theme colours, keys t/n/p/d/w/m/a; pure functions `viewRange`, `stepDate`, `monthGrid`, `normalizeEvent`, `eventsInRange`, `eventsByDay`, `layoutDay`; i18n `calendar` in 6 languages; showcase page.

## [3.15.0] - 2026-11-19

### Added
- `DonutChart` (CR-149): a ring split in slices with a value in the hole (`center`), `total` larger than the slices leaves the rest as the empty track, legend with the value of each slice, hover/focus lifts a slice and fades the others, tooltip with the share, `activeId`, `onSliceClick`, data table for screen readers, animated.

## [3.14.1] - 2026-11-19

### Added
- `IconPicker` `compact` (CR-148.1): only the button with the current icon, its name in the tooltip; `iconSize`.

## [3.14.0] - 2026-11-19

### Added
- `IconPicker` (CR-148): a form field to choose an icon; a click opens a modal with a search box, the grid of the icons of the active provider (or `options`), `exclude`, `keywords`, `clearable`, and Save in the footer. The value is the icon name.
- `IconProviderAdapter.list()` (optional): the names of the icons of a provider; Lucide and Phosphor implement it.

### Fixed
- Phosphor resolves the names exported only with the `Icon` suffix (e.g. `activity`).

## [3.13.0] - 2026-11-19

### Added
- Autocomplete grouped options (CR-147): options with a `group` are listed under a heading per group that stays sticky on top while its options scroll; ungrouped options first, then the groups in the order they appear in `options`; the filter also matches the group name; the keyboard skips the headings. ARIA `group` with `aria-labelledby` inside the `listbox`.

### Fixed
- `UploadDocument`/`UploadImage`: the accepted formats in the drop zone wrap (comma and space) instead of overflowing it.

## [3.12.0] - 2026-11-19

### Added
- Email attachments and reply headers (CR-146): `EmailSendParams.attachments` (`{ filename, content` in base64`, contentType? }`) and `headers` (`Message-ID`, `In-Reply-To`, `References`, `X-…`; any other name, or a value with a line break, is `invalid-message`) with Resend, Brevo and Gmail (a `multipart/mixed` message). `EmailMessage.messageId`, `inReplyTo`, `references` from the Gmail and IMAP readers. Type `EmailAttachment`.

## [3.11.1] - 2026-11-18

### Fixed
- `NetworkCanvas`: the edges, the controls, the minimap and the dots take the colours of the theme (the `--rf-*` variables).

## [3.11.0] - 2026-11-18

### Added
- Grid custom views (CR-145): `views.custom` adds views of the page to the switch (after the built-in ones with `toggle: true`, or by `id` in the `toggle` list); each receives the records searched, filtered and sorted, `runAction` and the click on a record. `view` accepts the `id` of a custom view. Types `GridViewId`, `GridCustomView`, `GridCustomViewContext`.

### Changed
- `NetworkCanvas`: the label of a node wraps on two lines instead of being cut.

## [3.10.0] - 2026-11-18

### Added
- `NetworkCanvas` (CR-144): a network drawn as a tree on a canvas (on `@xyflow/react`, loaded only when a canvas is shown): numbered bands per level, branches that open and close, a `+N` for the many children of a node, search that opens the branch of a match and centres it, zoom, pan, minimap, light motion (none with `prefers-reduced-motion`). Pure helpers `layoutNetwork`, `searchNetwork`, `revealNode`, `initiallyOpen`.
- i18n namespace `networkCanvas` in the six languages; showcase page `NetworkCanvas`.
- Dependency `@xyflow/react`.

## [3.9.0] - 2026-11-18

### Added
- The modal of a `Grid` action shares the form controller of the Grid with its `body` and `footer` (CR-143): a `Form` of the body with `controller={useContext(FormControllerContext)}` is saved by the Save of the footer, or by a custom footer with `useFormActions().save()` (and its `isSaving`).

## [3.8.1] - 2026-11-18

### Fixed
- `Grid`: an `edit` action of kind `modal` with its own `body` opens with a click on the row, as with the `form` of the Grid (it needed the `form` before).

## [3.8.0] - 2026-11-18

### Added
- `DangerZone` (CR-142): the destructive actions of a record at the bottom of its page, each with its confirmation (none, yes or no, or a key to type — shown, copyable with a button — for what cannot be undone).
- `Form.dangerZone` (CR-142): one prop; set, the Delete button leaves the footer and the zone shows at the bottom of the form, the deletion first (same `onDelete` and path, confirmed with a key), then custom actions.
- i18n namespace `dangerZone` in the six languages; showcase page `DangerZone`.

## [3.7.2] - 2026-11-17

### Fixed
- A realtime read of an empty Firestore collection left the loading state (CR-141): the collection listener asks for the metadata changes, so the server confirming an empty result arrives; a change of the metadata only no longer re-delivers the records.

## [3.7.1] - 2026-11-17

### Fixed
- `Repeat` (CR-140): a field of a row named in full (`items.${index}.name`, as the docs show) no longer gets the prefix of the row twice (`items.0.0.name`), so it reads and saves its value; relative names (`name`) work as before.
- `Switch` and `Checkbox` on a boolean (CR-140): on for `true`, off for `false`, and toggling writes a boolean; a non-boolean value works as before (`valueChecked` / `""`).
- `SortableList` and the kanban of `Grid` (CR-140): their root is positioned, so the screen reader announcement (`sr-only`, absolute) no longer stretches a scrolling page that is not positioned (a second scrollbar, the footer moving up).

## [3.7.0] - 2026-11-17

### Added
- `SortableList` cards with `onClick` (CR-139): the card is a button that opens its item; the drag handle (drag
  and arrow keys) and the buttons of `trailing` stay outside it and never open it.

## [3.6.0] - 2026-11-16

### Added
- `Grid` board view (CR-138): `view="board"` with `views.board` — one column per stage (`columns`, `column` field or
  function), the same filtered, searched and sorted records as cards, a sticky header with name and count per
  column. Cards move by drag, by their "Move to" menu or with the left/right arrow keys; `onMove(record, to, from)`
  decides (`false` or a throw puts the card back), `canMove` limits the targets, `renderCard` replaces the default
  card. A click on a card does what a click on a row does.
- `views.toggle` accepts the list of views to offer (e.g. `['table', 'board']`); `true` offers table and gallery, plus
  the board when `views.board` is set.

## [3.5.0] - 2026-11-16

### Added
- `AsyncDropdown` `renderGroupHeader(group, items)` and `getItemClassName(item)` (CR-137): the content of the header
  of a group (e.g. its name with a badge) and a class for the row of an item.

### Changed
- The model picker of `Chatbot` is an `AsyncDropdown` (CR-137): it searches the models by name, value and group,
  with the groups under sticky headers, their `groupBadge`, the prices and the free models highlighted as before. The
  grouping lives only in `AsyncDropdown`; the public API of `Chatbot` (`ChatbotModelOption`, `groupModelOptions`,
  `isFreeModelOption`) is unchanged.

## [3.4.0] - 2026-11-16

### Added
- `AsyncDropdown` with `getItemGroup` (CR-136): the items under the header of their group, sticky below the search
  (which stays on top too) while the list scrolls, as the model picker of `Chatbot`. The search takes the cursor
  when the menu opens.
- `DropdownSelect` (CR-136): a form field on `AsyncDropdown` to pick one of many grouped options —
  `options: { label, value, group?, hint? }[]` searched by label, value and group; the field shows
  "group · label"; a hidden input with `name`.

### Removed
- `Select` `searchable` (CR-135, released the day before and used by no other consumer): `Select` stays the simple
  native select; grouped choices with a search use `DropdownSelect`. The `group` of the options is still kept
  (`optgroup`).

## [3.3.0] - 2026-11-16

### Added
- `Select` with `searchable` (CR-135): one value like the native select; opened, a search box on top (label, value
  and group, without accents or case) and the options grouped by `group`, the header of each group sticky while the
  list scrolls, as the model picker of `Chatbot`. Keyboard (arrows, Enter, Escape closes the list only, Tab), combobox
  and listbox roles with the groups, a hidden input with `name`. i18n `select.search` in 6 languages; showcase.

### Fixed
- `Select`: the `group` of an option is kept; the native select showed no `optgroup` since the options were normalized.

## [3.2.0] - 2026-11-15

### Added
- Structured answers decided by the project (CR-132): `complete({ output: { schema, name?, description? } })` gives
  `data` validated against the JSON Schema, natively where the provider has a mode (Gemini `responseSchema`, OpenAI
  `response_format: json_schema`, Anthropic a forced answer tool) and instructed in the prompt elsewhere; one
  correction with the errors, then `AIOutputError` (`invalid-output`). `validateJsonSchema`, `extractJson`,
  `JsonSchema`. Results carry the tokens used (`usage`); `maxOutputTokens` on the request.
- Where each model processes the data (CR-132): `AIModelDescriptor.dataRegion` (`eu`, `us`, `global`, a region,
  `unknown` by default) and `structuredOutput` (`native` | `prompted`), also on the provider capabilities.
- Vertex AI as an AI provider (CR-133): `vertex`, Gemini (`generateContent`) and Claude (`rawPredict`) on Google
  Cloud with every function of the other providers; models from the catalog of the location, `dataRegion` from it
  (`eu`/`us` multi-regions, `global`, regions). On a server `createVertexAIProvider` and `googleAccessToken`
  (service account, application default credentials, metadata server); in the browser `ai.vertex` and
  `createServerCredentialAIRegistry` with the token put by the proxy, only towards the project's Vertex hosts.
  `VertexAIError` codes. Prices from models.dev.
- `AIConnections` (CR-134): the page where an app connects its AI providers — fields and check of each provider,
  accounts tried in order, the order of the providers, the models with their data region and price, the
  connectors of the app (e.g. a subscription on a runner the app names), `readOnly`, `allow`/`hide`, a region rule
  that warns or refuses. The app keeps the secrets behind `AIConnectionStore`. `AIModelRegionBadge`,
  `isModelInRegion`; i18n `aiConnections` in 6 languages; showcase page.
- The AI adapters on a server, without React (CR-132): `createAIProvider(id | definition, key | () => key)` from
  `@llmnative/react` and `@llmnative/react/server`; a key may be a function read before each call.

### Changed
- The proxy of the AI requests lives in `providers/proxy/core` (no config of `<App>`), wired to the config by
  `providers/proxy`; key helpers in `libs/keys`. Public exports unchanged.
- Gemini answers leave out the thought parts from the text.
- The prompt helpers read their browser preferences only where there is a `localStorage` (they run on a server too).

## [3.1.1] - 2026-11-15

### Fixed
- `ImageAvatar` (and so the avatar of `AuthButton`) loads Google profile photos: the image and its cache fetch send
  no referrer (`referrerPolicy="no-referrer"`). With one, `lh3.googleusercontent.com` answers 429 and the avatar fell
  back to the placeholder.

## [3.1.0] - 2026-11-15

### Added
- `SectionNav`, `SectionLayout`, `PageSection`, `useActiveSection`, `goToSection` (CR-131): the sections of a long page
  with a menu at their side. Sticky column grouped by `group` on large screens, sticky row that scrolls sideways on
  small ones; the section on screen (the last whose top passed the line below the header, measured in the area that
  scrolls: the window or a layout's `main`) has `aria-current="location"`; a click scrolls to it (instantly with
  reduced motion), puts `#id` in the address without a router navigation and moves the focus; a hash on load opens
  its section. Breakpoint styles only in `max-lg:`/`lg:`, so an app stylesheet loaded later cannot undo them. Theme slots `SectionNav`, `PageSection`; `common.pageSections` in 6 languages; showcase page.

## [3.0.0] - 2026-11-15

### Breaking
- The category `email` is replaced by two (CR-130): `emailSend` (`EmailSendAdapter`) and `emailRead`
  (`EmailReadAdapter`), in `ProviderAdapterMap`, `services`, `providers.custom` and `<App>`; `useEmailSendProvider`
  and `useEmailReadProvider` replace `useEmailProvider`. No alias of the old names.
- `send()` takes `{ from?, to, cc?, bcc?, replyTo?, subject, html?, text?, threadId? }` (addresses as strings or
  `{ email, name }`) instead of `{ to, bcc, subject, message }`, and returns `{ id, threadId? }`.
- Removed `GmailEmailProvider`, `sendEmail` and `EMAIL_PROVIDER_DEFINITIONS` (now
  `EMAIL_SEND_PROVIDER_DEFINITIONS`, `EMAIL_READ_PROVIDER_DEFINITIONS`); `EmailDriverName` is `EmailSendDriverName`.

### Added
- Email adapters (CR-130), also from `@llmnative/react/server` (no React):
  - `ResendEmailSender` and `BrevoEmailSender` (`{ apiKey, from }`, only `fetch`).
  - `GmailEmailSender`: the browser's Google sign-in (the `gmail` driver of the `google` provider) or, on a
    server, the app's OAuth client and the mailbox's refresh token; `threadId` keeps a reply in its conversation.
  - `GmailEmailReader`: history from a cursor, `start()` registers the push on a Pub/Sub topic;
    `decodeGmailPushNotification`; `createGmailOAuth` (consent page, code → mailbox and refresh token);
    `GMAIL_SCOPES`.
  - `ImapEmailReader`: by UID with UIDVALIDITY; `imapflow` and `mailparser` are optional peers, loaded on the
    first reading.
  - `start()` / `read(cursor, { limit })` with the same `EmailMessage` on every provider, each with the `cursor`
    after it (resume after the last message handled); an expired cursor starts again from now.
  - `EmailProviderError` (`not-configured`, `invalid-message`, `unauthorized`, `rejected`, `rate-limited`,
    `unavailable`, `unknown`) without keys in the message.
  - Brevo and Gmail in the send definitions; Gmail and IMAP in the read definitions.

### Changed
- `firebase` and `@supabase/supabase-js` are optional peers: a server that imports only `@llmnative/react/server`
  installs neither.

## [2.4.0] - 2026-11-14

### Added
- Reads the same on every data provider (CR-129):
  - `where` with `contains` (the list field holds the value) and `containsAny` (one of the values): Firestore
    `array-contains`/`array-contains-any`, Supabase `contains`/`overlaps`, Realtime Database and Mock in the browser.
  - `limit` in `read` and `subscribe`: Firestore `limit()`, Supabase `.limit()`, Realtime Database
    `limitToFirst`/`limitToLast` (in the browser when filters are left there), Mock.
  - `onError` on `subscribe` with a `DataProviderError` (`permission-denied`, `unauthenticated`, `invalid-query`,
    `unavailable`, `unknown`), normalized from Firestore, the Realtime Database and Supabase. Without it the
    provider logs the error as before.
  - `useDataSubscription(path, options)`: `{ records, loading, error }`, live.
  - `Grid` with `path` shows `common.loadError` (6 languages) when its read fails, instead of an empty table.

### Fixed
- `MockDataProvider` and `SupabaseDataProvider`: `subscribe` on a record path follows that record, as Firestore
  does (Supabase subscribed to the whole table).
- `SupabaseDataProvider.subscribe` no longer ignores the error of its query.

## [2.3.0] - 2026-11-14

### Added
- `ModalYesNo`: `yesLabel`, `noLabel` and `danger` (CR-128). An action that cannot be undone names itself ("Revoke")
  and its button is red, after the other one. Without them it stays as before.

### Fixed
- `Loader` says loading in the language of the app (`common.loading`): the built-in themes wrote "Loading.." in
  every language. The loading of `Form` too.

## [2.2.2] - 2026-11-14

### Fixed
- Alerts and field errors are readable in dark mode: their words are in the text color of the theme, the status
  color stays on the icon, the border and the tint. Before, `.alert-danger` and `FieldError` wrote in the dark
  `destructive` red, a fill color nearly invisible as text on a dark page.
- The dark `destructive` of the `default` and `flat` themes is `0 72% 51%` (as `cyber`): readable as an icon or a
  border, white text on it still passes contrast.
- `Breadcrumbs` names each segment of the address by the title of its route in the menu (`/impostazioni` →
  "Impostazioni"), else makes it readable (`lead-fermi` → "Lead fermi"); an id stays as it is. Before, it showed the
  lowercase segment.

## [2.2.1] - 2026-11-13

### Fixed
- Scaffold: the header and the footer have no text written in English any more. The button that opens the menu
  is named by the dictionary (new `common.openNavigation`, six languages); the footer shows `© <year> <app>` instead
  of "Powered by <app>". A test keeps the shared scaffold free of hand-written sentences.

### Migration
- A consumer scaffolded before can take the new `sections/Header.tsx` and `sections/Footer.tsx` of a scaffold.

## [2.2.0] - 2026-11-13

### Added
- **The access screens (CR-127).** `SignIn` (providers, email and password, a code by email, in any combination),
  `SignUp` (the requirements of the password while typing, the terms, then "Check your email"), `ForgotPassword`
  (the same answer whether the account exists or not), `ResetPassword` (an expired link says so), `VerifyEmail`
  (the activation by the link of the email), `VerifyCode` and `OneTimeCodeInput` (a code in boxes: paste, forward
  and back, `one-time-code`), `AuthLayout`, in the colors of the theme from 320 px up, light and dark. They call the
  functions they are given and show an error translated, never the raw text of the service (`authErrorMessage`,
  `authErrorReason`, `AuthFlowError`). Texts in the new `access` namespace, in the six languages.
- **`AuthGate` and `<App authGate>`.** Without a session the sign-in shows in place of the page, layout included,
  and the address does not change: once signed in the page appears. A loading state while the session of the last
  visit is restored, `allow(user)` and "No access" for a user who is not allowed. `MenuItem.public` for the routes
  open to everyone (sign up, the links of an email).
- `AuthProviderAdapter`: optional `whenReady`, `signUp`, `sendPasswordReset`, `confirmPasswordReset`,
  `sendEmailVerification`, `verifyEmail`, `requestEmailCode`, `verifyEmailCode`, implemented by Firebase and
  Supabase where the service has them (`whenReady` by `githubAuth` too). `useAuthFlows` binds the screens to them,
  `useAuthSession` says who is signed in, `linkCode` reads the code of a link.
- `MockAuthProvider` (`mockAuth`, `providers.mock.auth`): every flow in memory, for demos and tests.
- Icon names `check-circle`, `warning-circle`, `mail`, `mail-open`, `eye-off`, `shield-warning` resolve in both
  icon providers (`warning-circle` drew nothing with Lucide).

### Changed
- `FirebaseAuthProvider`: `signIn({ method: 'oauth', provider: 'google' })` opens Google (`google.com`).
- Scaffold: the pages of access (`pages/access/`) and their public routes (`conf/access.tsx`) in every template,
  `authGate` with the sign-in in place of the pages, `mockAuth` for the `mock` provider (any email and password,
  code `123456`), the header with the avatar menu of the user, the framework texts in the six languages
  (`translations: { ...locales }`: before, a scaffolded app showed them in English whatever its locale).

### Migration
- Nothing breaks. An app with its own sign-in can replace it with `SignIn` and `authGate`; one scaffolded before
  copies `pages/access/` and `conf/access.tsx` from a new scaffold and adds `authGate` to `index.tsx`.

## [2.1.0] - 2026-11-13

### Added
- **The frame of the app from the theme (CR-126).** `ColorScale` gets the optional tokens `header`,
  `headerForeground`, `headerBorder`, `sidebar`, `sidebarForeground`, `sidebarBorder`, `sidebarAccent`,
  `sidebarAccentForeground`, `footer`, `footerForeground`, `footerBorder` (utilities `bg-header`,
  `border-sidebar-border`, `text-footer-foreground`, …), with a fallback on the base tokens. The VS Code and Tokyo
  Night themes carry the title bar, side bar and status bar of their IDE (VS Code registry defaults included: Plus
  has the gray title bar and the blue status bar).
- `MenuItem.hidden`: a route that is never an entry of a menu.

### Changed
- A border without a color class (`border`, `border-b`) draws in the theme's `border` instead of the text color
  (Tailwind 4 `currentColor`).
- `SideNav` (default theme) draws itself with the sidebar tokens; the selected entry is `sidebarAccent`.
- `SideNav` and `Menu` show only the entries of a menu: routes with a title, not `hidden`, without parameters
  (`:token`) or `*`. Before, those routes appeared as empty entries.
- Scaffold: `Header` and `Footer` on the frame tokens (the dark line under the top bar is gone), `globals.css`
  bridging the frame tokens, `create` offering every built-in theme with `vscode-light-modern` as the default.

### Migration
- A consumer scaffolded before adds to its own `@theme inline` the `--color-header…`, `--color-sidebar…`,
  `--color-footer…` lines of `src/globals.css`, and can put its top bar and status bar on `bg-header`/`bg-footer`.
  An app relying on an untitled route showing in `SideNav` gives it a `title`.

## [2.0.1] - 2026-11-12

### Documentation
- `llms-full.txt`: which Firebase app `firebaseAuth`, `firestoreDb` and `firestorage` use (the default one of
  `providers.firebase`, shared only with an app initialized with the same `appId`; a separate session with
  `FirebaseAuthProvider({ config, appName })`), and the layout of a route (`item.layout`, else `LayoutDefault`, else
  `LayoutEmpty`; the home declared with `path: '/'`). An agent read the minified bundle to learn both.

## [2.0.0] - 2026-11-12

### Breaking
- `Form`: `requireChanges` removed. An action form is now a Form with `onSubmit` (CR-125, issue #104).
  Migration: `<Form requireChanges={false} onSave={async ({ record }) => { await act(record); return undefined; }}>`
  becomes `<Form onSubmit={({ record }) => act(record)}>`.
- `FormProps` is a union, `FormSaveProps | FormSubmitProps`: `onSubmit` with `path`, `onSave`, `onDelete` or
  `keyGenerator` is a type error and throws at runtime.
- An error thrown by `onSave` shows in the Form's notice and `save()` resolves `false`, instead of rejecting
  (it still rejects with `showNotice={false}`).
- `FormFinallyArgs.action` includes `'submit'`.

### Added
- `Form` `onSubmit({ record })`: an action form. It reads and writes nothing, submits unchanged values and on
  Enter in a field, shows no Save button, breadcrumbs or "Saved", and shows the error of `onSubmit` in its notice.
  `onSave` and `onSubmit` may return `false`: it failed and the page already says why (nothing written, no
  notice, `save()` resolves `false`).
  Types `FormSubmitArgs`, `FormSubmitHandler`, `FormSaveProps`, `FormSubmitProps`.
- `Tel` field (`type="tel"`); `'tel'` in `InputType`; `Input` props `inputMode`, `maxLength`, `pattern`,
  `autoComplete` (a one-time code: `inputMode="numeric" maxLength={6} autoComplete="one-time-code"`).
- `form.saveError` text in 6 languages.

### Changed
- The inline notes of `path`, `onSave`, `onSubmit` and `showNotice` say what each does on their own.

## [1.48.0] - 2026-11-11

### Added
- `Chatbot` with `attachments`: files and images in the clipboard (a screenshot) pasted with Ctrl+V become
  attachments, as when dropped; an image without a name gets `pasted-<date>.png`. Pasted text stays text
  (CR-124, issue #103).

## [1.47.0] - 2026-11-09

### Added
- `ChatActivity` (CR-123, GH issue #102): the work of an agent in a chat, as AI assistants show it. Groups of
  steps (`type: 'steps'`: icon, label, count, short details such as queries or files, how many failed) with their
  lines opened by a "Commands" button; the words of the agent as Markdown (`type: 'text'`); how it ended
  (`type: 'end'`); the files changed with an optional "See the changes" action (`files`, `onShowChanges`); the
  whole raw log one click away (`log`). The consumer maps its own log to the items. `chat.activity*` texts in 6
  languages; tests, llms-full, showcase.

## [1.46.0] - 2026-11-06

### Added
- How much a model reasons on an AI request (CR-122, GH issue #101): `AIRequestOptions.reasoning`
  (`AIReasoningLevel`: `low`, `medium`, `high`, `max`). Anthropic sends `output_config.effort` on the Claude
  models that take it (4.6 and later; adaptive thinking too on Opus 4.6-4.8 and Sonnet 4.6); the OpenAI wire
  format (OpenAI, OpenCode Zen and Go, DeepSeek, Groq, Mistral, GLM, Cloudflare) sends `reasoning_effort` on the
  reasoning models of OpenAI only (`max` as `high`); OpenRouter sends `reasoning.effort` on any model. Older
  models and Gemini get nothing (their default). Without `reasoning` a request is unchanged.

## [1.45.0] - 2026-11-06

### Changed
- The model picker of `Chatbot` (CR-121) shows the `label` of the model picked, not its value cut after its
  last slash: an opaque value (a JSON, an id) never shows.

### Added
- `ChatbotModelOption.groupBadge` (CR-121): `{ label, variant? }`, a Badge on the right of the sticky header of
  its group (e.g. how the group is paid).

## [1.44.0] - 2026-11-05

### Added
- `SortableList` (CR-120): compact cards (ListCard) a person puts in order, dragged by their handle or moved
  with the up and down arrows on it; `onReorder` gets the new order and `{ fromIndex, toIndex, item }`, the new
  position is announced to screen readers. `numbered`, `label`, `disabled` (no handles), `emptyState`. Texts
  `sortableList.handle` and `sortableList.moved` in the six languages; `moveItem` helper; showcase page.

## [1.43.0] - 2026-11-05

### Added
- Prices and offers in the model identity index (CR-119): each `ModelIdentityEntry` carries its models.dev
  price (`cost`: input and output in USD per 1M tokens) when models.dev gives it as numbers, and
  `modelOffers(index, model, providers?)` lists every provider that serves a model, each with its most
  stable id, its `ref` and its price: of the providers given, in their order, else of the whole catalog.
  `resolveModel` is unchanged.

## [1.42.0] - 2026-11-05

### Added
- AI provider `opencode-go` (CR-118): the OpenCode Go subscription (a fixed monthly price, limits in
  dollars per model), next to `opencode` (Zen, pay as you go). The same OpenAI Chat Completions under
  `https://opencode.ai/zen/go/v1`, its own key (`AIConfig.openCodeGoApiKey`), and the session id Go asks
  for (`x-opencode-session`: the `logId` of the conversation, else one per request; without it Go answers
  400). Its models from `/zen/go/v1/models`, free ones left out; prices from models.dev (`opencode-go`);
  the host for server credentials. `completeOpenCode` shared by Zen and Go.

## [1.41.0] - 2026-11-05

### Added
- `Form` takes `requireChanges` (CR-117), default `true` (unchanged behaviour). `requireChanges={false}`
  makes an action form, whose initial values are already a valid submission (start a release with the
  proposed version): `save()` validates and calls `onSave` even when no field changed, `saveDisabled` no
  longer depends on `isDirty`, and no "No changes to save" notice. `isDirty` still tells whether
  something changed.

## [1.40.0] - 2026-11-03

### Added
- `Checkbox` and `Switch` take `disabled` (CR-116): not changed by click nor keyboard, dimmed with a
  not-allowed cursor; their `title` also on the label, so the reason shows on hover (a disabled input
  gets no hover in every browser).

## [1.39.1] - 2026-11-02

### Changed
- `MeasureBarList` (CR-115): grouped bars. Each item once and, next to it, a bar per measure one under
  the other, each measure of its colour in the legend (its parts in place of it) and on its own scale; no
  more column headers.

## [1.39.0] - 2026-11-02

### Added
- Charts: `MeasureBarList` (CR-115) — one row per item and, side by side, a bar per measure, each column on
  its own scale (the time, cost and tokens of each agent on one line); a column with `parts` splits its bar
  in proportion, each part of its colour in the legend. Trailing note, tooltip with every measure,
  `onRowClick`, a data table.

## [1.38.0] - 2026-11-02

### Added
- Charts: `SequenceColumnChart` (CR-114) — columns of segments in the order they happened, bottom to top;
  a series may come back in the same column as a segment of its own (the turns of the agents on one item,
  a rework). Tooltip with the numbered sequence and the total, `onColumnClick`, a data table with the
  sequence; `charts.sequence` in the six languages.

## [1.37.3] - 2026-11-02

### Fixed
- `Modal`: closing gives the inline `overflow` of the body back as it was (one count of the open modals:
  the first keeps it and sets `hidden`, the last puts it back) instead of forcing `auto`, which brought
  back the scrollbar of the window in layouts that keep the page still with `body { overflow: hidden }`.

## [1.37.2] - 2026-11-02

The fixes below were tagged as v1.37.1, which was never published to npm: 1.37.2 is the release that carries them.

### Fixed
- Charts: the axes of `ScatterChart`, `LineChart`, `AreaChart`, `ColumnChart` and `DivergingBarChart`
  fit small values (cents, fractions) instead of reaching 1 at least, which crowded every point in a
  corner (a cost per turn of $0.04 on an axis to $1, a rework of 20% on one to 200%).
- `BarList`: the room for the text after the bars and for the trailing notes comes from the longest of
  each, so a long `valueText` no longer runs over the note on the right.

## [1.37.0] - 2026-11-02

### Added
- Charts (CR-112, GH issue #91): SVG charts with no dependencies, exported from the root.
  `ColumnChart` (values on top, markers, click), `StackedColumnChart` (totals, comparison tick),
  `LineChart` (gaps on null, areas, dashed comparison, min–max band, threshold, baseline, domain),
  `AreaChart` (stacked by default: cumulative flow), `ScatterChart` (a third quantity as the area,
  series, labels, click), `DivergingBarChart` (two quantities around zero, null as no data),
  `BarList` (background bar, trailing change), `Heatmap` (rows × columns), `CalendarHeatmap` (days
  from Monday, a scale from less to more), `Sparkline`, `AnimatedNumber`. Shared parts for custom
  charts: `useChartTooltip`, `ChartLegend`, `ChartDataTable`, `useChartWidth`, `useAnimatedValues`,
  `useReveal`, `useChartFormat`, `chartToken`, `chartFill`, `niceMax`, `ticks`.
- Colours are theme tokens: the categorical palette `--rf-chart-1…8` in `globals.css`, light and dark,
  overridable by a consumer; motion off with `prefers-reduced-motion`; a tooltip that follows the
  pointer and the keyboard; a `sr-only` data table as the text alternative; an empty state.
- i18n namespace `charts` in 6 languages (`noData`, `total`, `less`, `more`, `dataTable`).
- Showcase: the Charts page.

## [1.36.1] - 2026-10-29

### Fixed
- `Dropdown` with `placement="auto"` (and so `Notifications`): a menu taller than the room below its
  trigger opened above it even when there was less room above, so under a trigger at the top of the
  page (the bell of a topbar) it went off the top of the screen. It now opens above only when it
  does not fit below and there is more room above; otherwise it stays below and scrolls within the
  room there.

## [1.36.0] - 2026-10-27

### Added
- Command menus (CR-111, GH issue #90): `EditorCommand.description` is shown under `/name` as a
  muted, truncated second line in the "/" menu of `Chatbot` (and so `Prompt`) and `RichText`, as
  `CodeEditor` already did. `ContextMenu.Item` already had a `description` slot; the menu is now at
  most 28rem wide (or the viewport less 1rem), so long labels and descriptions truncate instead of
  stretching it, and an item with a description carries the full text in its `title`.
- `ContextMenu` filter also matches `description` (besides label and value): typing `/release`
  finds a command described as "Write the release plan".

### Fixed
- `Chatbot` with `commands`: Enter sends again. The textarea skipped Enter whenever `commands` were
  set, and `ContextMenu` handles Enter only while its menu is open, so Enter did nothing. Now Enter
  (without Shift, not during IME composition) sends while the command menu is closed and selects
  the highlighted command while it is open (without sending); Shift+Enter is a new line as before.
- `ContextMenu` on a native `<textarea>`/`<input>`: inserting or replacing text (a chosen command or
  item) now reaches the React `onChange` of a controlled field. The value was assigned with
  `el.value = …`, which also updated React's value tracker, so the dispatched `input` event was
  ignored: the field showed `/name ` while the owner's state kept the text typed before the choice
  (a `Chatbot` sent `/na` if submitted right away). It now writes through the prototype setter.

### Notes
- Confirmed with a test: a command without a `handler` replaces the trigger with `/name ` and a
  message sent from `Chatbot` carries that text as it is (`"/name …"`).

## [1.35.0] - 2026-10-27

### Changed
- `ChatQuestions` (CR-110, GH issue #89): the free-text answer ("Other", or a question without
  options) is a textarea instead of a one-line input. It starts at two lines, grows with the text
  up to 160 px and then scrolls, and can be resized vertically (`resize-y`); it uses the framework
  textarea styles (`fieldTextAreaBaseClass`) and the same auto-grow as `TextArea`/`Chatbot`.
  Keyboard: in the free text Enter adds a line and Ctrl/Cmd+Enter continues to the next question or
  sends (before, Enter continued); while typing, the footer shows the new hint
  `chat.textKeyboardHint` ("Enter adds a line, Ctrl/⌘+Enter continues"), also on free-text-only
  questions. New `I18nDict.chat.textKeyboardHint` key in en, it, de, ru, ar, zh. Answers keep the
  line breaks as written.

## [1.34.0] - 2026-10-26

### Added
- Chat components (CR-109, GH issue #88), to compose the reply of a model:
  - `ChatMarkdown`: GFM Markdown of a chat message (tables, lists, headings, quotes, task lists,
    strikethrough), compact spacing, tables that scroll inside themselves in a narrow panel, fenced
    code with Prism highlighting (loaded on demand, colours from the theme tokens, light and dark),
    language label and copy button, links to addresses in a new tab (`noopener noreferrer`), links to
    routes through `onLinkClick`. Sanitized with `rehype-sanitize`. With `streaming` the end of the
    text is repaired as it arrives (open code fence, table header without its delimiter row,
    `**bold`, `` `code ``, `~~strike`, link destination, setext underline), so the layout does not
    jump. Props `tone` (`muted`), `highlight`, `components`, `classNames`.
  - `ChatReasoning`: the reasoning of the model in a collapsible block, closed behind "Reasoning" /
    "Reasoned for 12 s" (`duration`, minutes included), open while `streaming` and closed again when
    it ends unless the user chose; controlled with `open`/`onOpenChange`; content in `ChatMarkdown`,
    muted.
  - `ChatQuestions`: interactive questions in the shape of the opencode `question` tool and MCP
    elicitation (`{ id?, header?, question, options?: { label, description? }[], multiple?,
    recommended?, custom? }`): one tab per question plus a review and one Submit, choices numbered
    1-2-3 or A-B-C (`numbering`, else inferred from "A) …" / "1. …" labels), the recommended one
    highlighted (index, label or a "(Recommended)" suffix), single or multiple choice, "Other" with
    free text (`allowOther`), free-text questions without options. Keyboard: number (or letter) keys
    choose, left/right arrows move between tabs, up/down between choices, Space toggles, Enter
    continues or sends. ARIA tablist/tab/tabpanel, radiogroup/radio, group/checkbox.
    `onSubmit(answers)` gets `[{ id?, header?, values: string[] }]` (a promise is awaited; the form
    stays when it rejects), then the answered state; `answers` shows a set already answered,
    read-only; `disabled`, `autoFocus`, `submitLabel`, `classNames`.
  - `repairStreamingMarkdown(text)`: the streaming repair, pure.
  - New `I18nDict` namespace `chat` (en, it, de, ru, ar, zh); the code blocks use `code`. The three
    files are covered by the hard-coded text guard.
  - Showcase page "Chat messages" (`/components/chat-messages`, 6 languages) with a streaming demo.

### Changed
- `Code` loads Prism through the shared `src/libs/prism.ts` (same behaviour); `ChatMarkdown` uses it too.

## [1.33.0] - 2026-10-26

### Added
- Visible texts of the components through `I18nDict` (CR-097, GH issue #68), translated in en, it,
  de, ru, ar, zh: new namespaces `errorBoundary`, `themeSwitcher`, `imageField`, `richText`,
  `tabDynamic`, `breadcrumbs`; new keys `notifications.markAllRead`/`empty`/`emptyHint`,
  `grid.tableView`/`galleryView`/`columns`/`fields`, `prompt.role`/`language`/`voice`/`style`/
  `temperature`/`stop`/`stopping`. An Italian app no longer shows "No notifications", "This page ran
  into a problem", "Try again", the `RichText` toolbar titles or the `ThemeSwitcher` labels in
  English. `ErrorBoundary` stays in English outside `<I18nProvider>` (the root one of `<App>`).
- `tests/unit/i18n.hardcodedText.test.ts`: fails when a translated component gets a new hard-coded
  visible text (JSX text, literal in a JSX branch, literal `title`/`aria-label`/`placeholder`/`alt`/
  `label`), with a per-file allowlist. Translation tests in `tests/unit/components/i18n.components.test.tsx`.

### Changed
- `ThemeSwitcher`: `title` and `subtitle` default to the dictionary texts (same English as before).
- `UploadDocument` file-name editor uses `crop.fileName`.

## [1.32.0] - 2026-10-26

### Added
- `Notifications` (CR-108, GH issue #87): a notification can carry a `description` (a line under its
  title), `actions` (`NotificationAction`: buttons under it that act without opening it, loading while
  their promise runs, the menu left open unless `closeOnClick`), an `external` address opened in a new
  tab instead of a route, and an `id` used as its key; `url` is optional (without it the item only
  shows). `onItemClick(item, index)` tells which notification was opened, to mark it read; the menu
  closes. `NotificationItem` and `NotificationAction` are exported. Showcase section "Detail and
  actions" (6 languages).

### Changed
- The public export contract test, which parses the whole showcase and imports the built bundle, has
  30 s instead of 5 s: it timed out on a busy machine.

## [1.31.0] - 2026-10-24

### Added
- `ChatbotAction.onClick`, `disabled`, `showLabel` (CR-107, GH issue #86): an action of the
  Chatbot without `content` is a working button, can be disabled and can show its label.
- `DropdownItem.actions` (`DropdownItemAction`): secondary actions of a menu item, icons at the end
  of the row shown on hover or focus and always on touch screens; they neither select the item nor
  close the menu unless `closeOnClick`. Showcase section "Item actions" (6 languages).

## [1.30.0] - 2026-10-23

### Added
- `Identicon` (CR-106, GH issue #85): an icon drawn from a value, as GitHub draws one for an account
  without a picture — a 5×5 grid symmetric around its middle column, cells and hue from a hash of
  `value`. The same value always gives the same icon; nothing is fetched or stored. Props `value`,
  `size` (px, default 40), `title` (accessible name; without it the icon is decorative), `before` /
  `after`, `className` / `wrapperClassName`; theme key `Identicon` (default `rounded-md bg-muted`).
  `identiconPattern(value)` returns the cells and the hue. Showcase page in the six languages.

## [1.29.0] - 2026-10-23

### Added
- VS Code themes complete and in light/dark pairs (CR-105, GH issue #84). The compiler fills the
  keys a VS Code theme does not list with VS Code's color registry defaults (as VS Code itself
  does), paints translucent colors over the surface they sit on, and compiles each theme from a
  light and a dark source. Before, Dark+/Light+ mapped about 8 tokens out of 17 and the rest fell
  back to the slate palette of `default`, and each theme had one mode only.
- New built-in themes `vscode-dark-modern` and `vscode-light-modern`, from Dark Modern / Light
  Modern, the current default themes of VS Code.
- `ColorScale.canvas` and the `bg-canvas` utility: the page floor behind cards and panels. Optional:
  a theme that does not set it gets its own `background`. In `default` it is slate-50 in light and
  the background in dark. Consumers bridging the tokens in their own `@theme inline` add
  `--color-canvas: hsl(var(--rf-canvas, var(--rf-background)));`.
- Contrast test of every built-in theme in both modes (`tests/unit/themeContrast.test.ts`): WCAG AA
  for text, non-text contrast for primary and focus ring, visible card edges, cards never darker
  than the canvas. The failures that come from the original palettes (Tailwind slate, Light+,
  Dark+, Tokyo Night) are listed with their measured ratio.

### Changed
- VS Code mapping: `input` is now the border of form fields (`input.border`), as the framework uses
  it (`border-input`), not their background; `card` and `canvas` come from the editor and the side
  bar, the lighter one being the card; `muted` and `accent` are the list hover color.
- `vscode-dark-plus`, `vscode-light-plus`, `tokyo-night`, `tokyo-night-light` regenerated: colors
  change, both modes now come from the VS Code sources. VS Code sources updated from upstream.

## [1.28.0] - 2026-10-21

### Added
- Sign-in with GitHub (CR-104, GH issue #82), for apps whose server holds the session: GitHub needs
  the client secret to exchange the code, so the token never reaches the browser. New `githubAuth`
  auth driver (`providers.github = { sessionUrl }`) with `GitHubAuthProvider`, working with
  `AuthButton` and `useAuthProvider`: sign-in goes to `<sessionUrl>/login`, the profile comes from
  `<sessionUrl>/me`, sign-out posts to `<sessionUrl>/logout`. `createGitHubOAuth({ clientId,
  clientSecret, scopes })` in `@llmnative/react/server` gives the authorize URL (state, PKCE S256),
  the code exchange, the profile and the organizations of the person with their role.

## [1.27.0] - 2026-10-21

### Added
- Provider-agnostic identity of AI models from models.dev (CR-103, GH issue #80), for apps that
  prefer a model whatever provider serves it and need its id on the provider they have.
  `canonicalModelName(name)` removes what providers add to a name (release date, Free, Latest, the
  host or region in parentheses) and keeps a mode such as "(Thinking)": "DeepSeek V4.1 Flash 1017"
  and "DeepSeek V4.1 Flash (Alibaba Cloud)" are both `deepseek v4.1 flash`.
  `buildModelIdentityIndex(catalog)` gathers the ids of each model on every models.dev provider,
  the stable one first; `resolveModel(index, model, providers)` gives the id on the first provider
  that serves it (`openrouter/deepseek/deepseek-v4.1-flash`, the form opencode reads);
  `loadModelIdentityIndex()` fetches models.dev once per session. Pure: also exported from
  `@llmnative/react/server`.

## [1.26.0] - 2026-10-21

### Added
- AI providers with credentials held by the app's server (CR-102, GH issue #78), for apps that
  never put a provider key in the browser. `createServerCredentialAIRegistry(connections, { scope })`
  builds the usual adapters with a placeholder where the key goes; each adapter writes it exactly
  where it writes the key (Bearer, `x-api-key`, Gemini's `?key=`). The new Node entry
  `@llmnative/react/server` exports `resolveServerCredentials(request, lookup)`: the app's proxy
  swaps the placeholder for the key of that scope and provider, only towards a host of that
  provider (`AI_PROVIDER_HOSTS`, the `baseUrl` of openai-compatible, the account of Cloudflare);
  any other target is refused. `createProxyPlugin` (Vite) takes the same lookup as a third
  argument. `proxyFetch` never sends a placeholder straight to a provider: without the proxy it
  throws a clear error, and with it a placeholder always goes through the proxy, even to a local
  endpoint (an openai-compatible server on localhost). `createAIProviderRegistry` and `AIConfig` do not change.

## [1.25.4] - 2026-10-15

### Fixed
- Pointer cursor on every enabled button: Tailwind v4 gives buttons the default cursor, so the
  close and fullscreen buttons of `Modal` and the other plain `<button>`s of the framework showed
  an arrow. A base rule (`button:not(:disabled)`, `[role="button"]`) restores the pointer.

## [1.25.3] - 2026-10-15

### Fixed
- `Modal` `stackedBehind`: the backdrop of the modal behind stays as it is instead of fading out.
  The upper modal's backdrop fades in over it, so the page darkens a step per modal; before, the
  page flashed light while one backdrop faded out and the other faded in (CR-101, GH issue #76).

## [1.25.2] - 2026-10-15

### Changed
- `Modal`: side panels opened on the same side stack by themselves. The one on top takes the width
  the first one opened with, whatever its own size; each one below is 10% wider than the one above
  it (100%, 110%, 121%…). Only the width changes, with the slide transition of the modal; a panel
  closing leaves the stack at once, so the ones below shrink back while it slides out. Replaces
  the translate of 1.25.1 (CR-101, GH issue #76).

## [1.25.1] - 2026-10-15

### Changed
- `Modal` `stackedBehind`: the side panel behind measures the modal opened on top of it and
  moves so that a strip of 10% of that modal's width shows beyond it, whatever their two sizes;
  the modal on top keeps its whole size. Still a translate only (3rem until measured), followed
  on resize (CR-101, GH issue #76).

## [1.25.0] - 2026-10-15

### Changed
- `Modal` `stackedBehind`, Google Tag Manager style: the modal behind keeps its size and full
  height; a side panel slides inwards by 3rem so a strip of it peeks out from behind the upper
  one, a veil dims it and its backdrop fades out instead of unmounting. No more `scale` and
  `filter: brightness`: only a translate and opacities, run by the slide transition of the modal
  both ways, so stacking and going back no longer jump (CR-101, GH issue #76).

## [1.24.0] - 2026-10-14

### Added
- `Tree`: an accessible tree of nodes (folders and files, any hierarchy), WAI-ARIA tree pattern with
  one tab stop, arrows, → / ← to open and close, Enter or Space to select. Expansion and selection
  controlled or uncontrolled (`defaultExpanded` may be `true`), optional selectable branches, icons,
  badges and descriptions per node, theme key `Tree`. `treeFromPaths(paths, leaf?)` builds it from
  `a/b/c` paths, folders first (CR-100, GH issue #74).

## [1.23.0] - 2026-10-10

### Added
- The `label` of every data-entry field (`Input`, `TextArea`, `Checkbox`, `Select`, `Autocomplete`,
  `Checklist`, `UploadImage`/`UploadDocument`, `ImageField`, `CodeEditor`, `RichText`,
  `AddressAutocomplete`, `UploadCSV`, `Prompt`) accepts a string or a React node (new type
  `FieldLabel`), drawn inside the `<label>` before the required mark, e.g. a text with an info
  button. No new props: `<Label>` and the floating labels take it as well. Where a text is needed
  (the "required" message of `Form`, the `aria-label` of the `Autocomplete` list and of the
  `RichText` placeholder, the `Prompt` caption) the text of the node is used. New public helper
  `labelText(node)` returns that text (CR-099, GH issue #72).

## [1.22.1] - 2026-10-06

### Fixed
- `UploadDocument` / `UploadImage`: a field that started without a value (`''` / `undefined`, e.g.
  no `defaultValues` for it) looped forever with React "Maximum update depth exceeded" as soon as
  the Form mounted, when a parent mirrored the record through `onRecordChange`. The upload emitted
  `[]` while its value was still empty and the external-reset sync wrote a new `[]` back; the sync
  now ignores its own echoed arrays and an empty value with no files. Workaround no longer needed:
  seeding the field with `[]` in `defaultValues`.

## [1.22.0] - 2026-10-06

### Changed
- `Autocomplete` is now a combobox drawn by the framework instead of a native `<datalist>`: the
  list opens in a portal as wide as the field with the theme's popover style, shows option labels
  (never the technical `value`), filters by label/value ignoring case and accents, and is driven
  by arrows, Enter, Escape (closes only the list, not the surrounding `Modal`), Tab and Backspace.
  Selected chips show the label. Same props and stored value (array of values) (CR-096, GH issue #66).

### Added
- `Autocomplete`: with `creatable`, a "Create «text»" entry; `onCreate` may return `false` (also
  async) to keep the created value out of the selection, e.g. to open a creation form. New props
  and theme keys `listClassName` / `optionClassName`; i18n namespace `autocomplete` (CR-096).

### Fixed
- Docs: `llms-full.txt` showed `<Select.Autocomplete>`/`<Select.Checklist>`, which do not exist;
  they are the named exports `Autocomplete`/`Checklist` (CR-096).

## [1.21.0] - 2026-10-06

### Added
- `SideNav`: new prop `bottomItems` for items pinned at the bottom of the sidebar, above the
  footer and outside the scrolling list (e.g. Settings). Same shape as `items` (groups, children,
  badges, active state); they follow the collapsed/hover state, and in `embedded` mode they come
  after the main items, separated by a border. New theme key `SideNav.bottomNavClassName`
  (CR-095, GH issue #64).

### Fixed
- `SideNav`: the active item and sub-item now carry `aria-current="page"`, so assistive
  technologies announce the current page (before, only the CSS class marked it) (CR-095).
- Docs: `llms-full.txt` showed `<ImageAvatar label size />`; the props are `src`, `width`,
  `height`, `title`, `alt`. Added prop tables for `SideNav` and `ImageAvatar` (CR-095).

## [1.20.0] - 2026-10-05

### Added
- `Modal` closes with the Escape key, through the same animated close as the close button and
  the backdrop. With several modals open only the top-most one reacts (a `stackedBehind` modal
  does not). New prop `closeOnEscape` (default `true`); no effect without `onClose`. Applies to
  `ModalYesNo` and `ModalOk` too. Showcase props table and playground updated (CR-094, GH issue #62).

### Fixed
- Docs: `llms-full.txt` showed `<Modal.YesNo>` and `<Modal.Ok>`, which never existed; the
  exports are `ModalYesNo` and `ModalOk` (also corrected in the 1.19.3 entry below) (CR-094).

## [1.19.5] - 2026-10-05

### Fixed
- `SideNav`: the icon-only group toggle and sidebar collapse button take their text from the new
  `sideNav` i18n namespace (`expandGroup`, `collapseGroup`, `expandSidebar`, `collapseSidebar`,
  translated in en/it/de/ru/zh/ar) instead of fixed English, and expose it as `aria-label` too
  (CR-093, GH issue #60).
- Docs: `llms-full.txt` showed `<Tab.Item>` and a child-less `<Loader />`. Tabs are the separate
  `TabItem` export, and `Loader` wraps content (`<Loader show={loading}>…</Loader>`) (CR-093).

## [1.19.4] - 2026-10-05

### Fixed
- `MockDataProvider` supports sub-collections: `/companies/acme/playbooks/p1` is a record of the
  `/companies/acme/playbooks` sub-collection instead of a record `acme/playbooks/p1` of
  `/companies`. Unknown paths follow the Firestore rule (odd segments = collection, even =
  record), reading a sub-collection never written returns an empty collection and nested writes
  notify the sub-collection subscribers. Collections seeded under multi-segment keys are
  unchanged (CR-092, GH issue #58).

## [1.19.3] - 2026-10-04

### Fixed
- `Modal` (and `ModalYesNo`, `ModalOk`) exposes dialog semantics: `role="dialog"`,
  `aria-modal="true"` on the active modal (not when `stackedBehind`) and `aria-labelledby`
  pointing at the `title` (or a string `header`). Screen readers announce it as a modal dialog
  and tests can find it with `getByRole('dialog', { name })` (CR-091, GH issue #56).

## [1.19.2] - 2026-10-04

### Fixed
- `App`: the built-in `/` filler route no longer shadows the page a consumer assigns to `/` in
  `menuConfig` (also when nested in `children`); it is added only when the menu has no `/` of its
  own (CR-090, GH issue #53, bug #32).
- Scaffold (`npx @llmnative/react create`) works out of the box for every template (CR-089, GH
  issue #52):
  - the npm package now ships `templates/`, `llms.txt` and `llms-full.txt` (#29, #40);
  - `src/index.tsx` no longer passes the non-existent `aiConfig` prop (AI keys go in
    `providers.ai`) and passes `LayoutDefault={Default}` (#31, #33);
  - `--provider=firebase` wires `firestoreDb` + `firebaseAuth` and writes Firestore rules and
    indexes instead of Realtime Database rules; `--provider=supabase` wires `supabaseAuth` (#36, #37);
  - layout and sections are shared by all templates (`templates/_shared`) and use only public
    components — `SideNav`, `AuthButton`, `ActionButton`, `Brand`, `Breadcrumbs`, `Modal` — instead
    of `SignInButton`, `Menu context` and hand-rolled buttons, sidebar and spinner (#30);
  - template pages pass the add/edit fields through `Grid`'s `form` prop and use
    `<Input type="…">`; `SettingsPage` loads its record from the `Form` path (#34, #35);
  - template column renderers convert the `unknown` cell value before using it as a key or
    content, the dashboard stat cards are built on `Card`, and the inventory template stores
    prices in dollars instead of misusing `Grid`'s `onLoad`/`onSave` for a cents conversion;
  - the generated project uses the framework's TypeScript version; an unknown `--template` fails
    with an explicit error instead of producing an empty project.
- Docs: `Input.Number` / `Input.Email` / `Input.Date` never existed — `llms-full.txt`, README and
  `docs/` now use `<Input type="…">`; scaffold reference and quick start describe the generated
  project as it is.

### Added
- `npm run test:e2e:scaffold`: packs the framework, scaffolds every template (and the
  firebase/supabase providers) from the packed CLI, installs the tarball, then runs
  `tsc --noEmit` and `vite build` on each generated app.

## [1.19.1] - 2026-10-02

### Changed
- Node.js 24 LTS stated as a requirement in README, `llms.txt` and the installation guide
  (`engines` stays `>=24.18.0 <25`; Node 26 is still "Current" and not yet supported).
- Dependencies updated to their latest releases: tiptap 3.31, CodeMirror (commands 6.11,
  view 6.43.13, state 6.7.6), liquidjs 10.30, papaparse 5.7, tailwind-merge 3.7. Dev
  tooling: TypeScript 7.0, Vitest 5.0 (and coverage-v8), Vite 8.3, jsdom 30, Playwright 1.63,
  firebase 12.19, supabase-js 2.117, React 19.3. Showcase aligned (gpt-tokenizer 4).
- TypeScript 7 no longer ships the JS compiler API: the scripts that parse sources
  (VS Code theme compiler, README generator, public export contract test) use
  `@typescript/typescript6`. Generated declaration files are identical to 1.19.0.
  Minor change, no CR.

## [1.19.0] - 2026-10-01

### Added
- `DescriptionList` (CR-088, GH issue #50): read-only label → value pairs rendered as a
  semantic `<dl>`/`<dt>`/`<dd>`, for profile data, the facts of a record and summaries.
  `layout="horizontal"` (label column, `labelWidth`, stacked on small screens) or
  `layout="stacked"` (label above the value, `columns` 1–6); `emptyValue` for `null`,
  `undefined` and `''`; `truncate` with the string value as tooltip. Theme keys
  `DescriptionList.{wrapperClassName,className,itemClassName,labelClassName,valueClassName}`.
  New exports: `DescriptionList` and the types `DescriptionListItem`, `DescriptionListLayout`,
  `DescriptionListColumns`, `DescriptionListProps`. Showcase page `/components/description-list`.

## [1.18.1] - 2026-10-01

### Fixed
- `Pagination` (and every paginated `Grid`/`Table`/`Gallery`): the current page is reset to
  the first one whenever the record count changes. A search or filter that narrowed the set
  (e.g. from page 3 of 1430 rows to 2 matches) kept the old offset and rendered an empty page,
  with no page bar left to go back since everything fit on one page. Minor fix, no CR.

## [1.18.0] - 2026-09-24

### Added
- Model picker grouped by provider (CR-086, GH issue #46): `ChatbotModelOption.group`
  renders one section per group with a header that stays sticky at the top of the menu
  while its models scroll; without `group` the list stays flat. `Prompt` groups by the
  new `AIModelDescriptor.providerLabel` and shows only the model name on each row.
  `providerLabel` is also set on model lists already cached. New export:
  `groupModelOptions`.
- AI provider `groq` (CR-087, GH issue #47): OpenAI-compatible Groq API
  (`https://api.groq.com/openai/v1`), configured with `aiConfig.groqApiKey`. Discovery
  keeps only active chat models (no whisper, TTS or guard/safeguard classifiers);
  prices from models.dev.

## [1.17.1] - 2026-09-24

### Fixed
- `opencode`: model discovery no longer offers Zen free-tier models (`*-free`,
  `big-pickle`). Zen now rejects them outside the OpenCode app ("OpenCode's free
  tier can only be used from within OpenCode", verified live on all of them), so
  the picker showed them as free models that always failed.
- `opencode`: `defaultModel` was `deepseek-v4-flash-free`, which Zen no longer
  lists; it is now `deepseek-v4.1-flash`. The fallback list is rebuilt from the
  live catalog, without free-tier and removed ids.

### Changed
- Model catalog localStorage cache key is now `ai.models.v3.<provider>`, so lists
  cached before this fix (with the free-tier models) are not served for up to a day.
- `docs/providers/ai.md`: the OpenCode section no longer describes a
  `chat/completions` filter the adapter stopped applying.

## [1.17.0] - 2026-09-24

### Added
- AI model pricing (CR-085, GH issue #44): `AIModelDescriptor.pricing` (`AIModelPricing`, USD
  per 1M input/output tokens) from the provider listing when it reports prices
  (OpenRouter, Cloudflare) and from the public models.dev catalog otherwise
  (cached 24h in localStorage). Models without a price are kept, with `pricing`
  undefined. `discoverModels` may now return `{ model, pricing }` entries next to
  plain ids. New exports: `AIModelPricing`, `DiscoveredAIModel`, `isFreeAIModel`.
- `ChatbotModelOption.pricing`: the model picker of `Chatbot` and `Prompt` shows
  `$input / $output` per model, highlights free models with a tinted row and
  flags models whose price was not found. New i18n keys
  `prompt.modelPricing`, `prompt.modelPriceNotFound`.

### Changed
- Model catalog localStorage cache key is now `ai.models.v2.<provider>`.

## [1.16.0] - 2026-09-23

### Added
- AI provider `cloudflare` — Cloudflare Workers AI (CR-084, GH issue #43).
  Configure with `aiConfig.cloudflare: { apiToken, accountId }` (the account id
  is part of every Workers AI URL, so the provider registers only when both are
  set). Uses the OpenAI-compatible `/ai/v1/chat/completions` endpoint: chat,
  system role, temperature, multi-turn tool calling, vision, abort and log id
  work like the other built-in providers. Model discovery uses
  `/ai/models/search?task=Text Generation` (Workers AI has no `/models`) and
  hides experimental models, safety classifiers and Workers Paid-only models
  (opt back in with `includePaidModels: true`). `validateApiKey()` checks
  token, account id and permission in one call. New exports:
  `CLOUDFLARE_PROVIDER_DESCRIPTOR` (also appended to `AI_PROVIDER_DESCRIPTORS`,
  credential fields `apiKey` + `accountId`), `createCloudflareProviderDefinition`,
  `CloudflareProviderOptions`.
- `extractProviderError` now reads the `{ errors: [{ message }] }` envelope
  (Cloudflare API) instead of returning the raw JSON.
- `README.md`: CI status badge for the `ci.yml` workflow on `main` and npm
  version badge for `@llmnative/react`, both linked to their respective
  Actions and npm pages. Documentation-only change (GH issue #38).
- `README.md`: Apache-2.0 license badge linked to the repo `LICENSE` file,
  displayed alongside the existing CI and npm badges. Documentation-only change
  (GH issue #41).

## [1.15.5] - 2026-09-23

### Fixed
- `UploadImage`/`UploadDocument`: an external reset of the field's Form value
  (a draft Restore/Discard, or any other `setRecord` not caused by the field
  itself) never reached the rendered thumbnails. `files` was seeded from
  `value` once at mount and never re-synced — the Form's own record was
  correctly restored, but the field kept showing whatever it had before the
  reset, indefinitely. This is the actual root cause behind "I uploaded an
  image, waited for it to finish, left the page, came back, clicked Restore,
  and the image is gone" even with 1.15.3/1.15.4 in place — the record itself
  was right, the field's own displayed state just never picked it up.

## [1.15.4] - 2026-09-22

### Fixed
- `UploadImage`: once a file finished uploading to a real `StorageProvider`
  (`uploadPath` set), the FileProps entry kept its base64 payload forever
  alongside the real `url` — `updateFile()` never cleared it. Every record
  with an uploaded image stayed as heavy as an unsent one, which is exactly
  what routinely exceeds the Form draft-autosave's localStorage quota (see
  1.15.3) even for a successfully persisted upload. `base64` is now cleared
  the moment a real remote URL lands, in both the plain-upload and the
  `srcsetWidths` variants path — a data:/blob: URL fallback (no storage
  configured, or the upload call resolved falsy) still keeps its base64,
  since that's the only persisted form `getFileUrl()` has to fall back to.

## [1.15.3] - 2026-09-22

### Fixed
- `Form`: the local draft autosave (`localStorage.setItem`) had no error
  handling. A record with an unsent base64 file upload (a field with no
  `StorageProvider`/`uploadPath` wired) can easily exceed the ~5-10MB
  localStorage budget on its own — the write then threw uncaught, silently
  stopping the draft from updating. `localStorage` kept the last write that
  DID fit, so a later "Restore" brought back the state from before the
  oversized change, not a partial one. Now caught and surfaced via the
  existing notice banner (new `dict.draftSaveError`, English-only for now,
  same as the other `draft*` keys); the unmount flush swallows the same
  error silently (no UI left to notify during teardown).

## [1.15.2] - 2026-09-22

### Fixed
- `UploadImage`/`UploadDocument`: the icon-only buttons (remove, crop/edit
  pencil, "upload more") never had an explicit `cursor-pointer` — Tailwind v4
  preflight, unlike Bootstrap/Normalize, no longer defaults `<button>` to a
  pointer cursor, so they rendered with the browser's default arrow cursor.
  Minor fix, no CR — no behavior change.

## [1.15.0] - 2026-09-22

### Added
- `UploadImage`/`FileProps`: new optional `alt?: string` field (CR-083),
  editable from the existing crop editor (pencil icon on hover, when
  `editable`) — a new textarea alongside the file name. Deliberately
  independent of `srcset`/`variants`: those are responsive width variants of
  the same image, `alt` is one description per file entry regardless of how
  many width variants exist. New `crop.altText`/`crop.altTextPlaceholder`
  i18n keys in all 6 framework languages. Purely additive — no change to
  existing `UploadImage`/`FileProps` behavior when `alt` is unused.

## [1.14.0] - 2026-09-21

### Added
- `CodeEditor`: new optional `validate` prop — overrides the built-in
  `language`-based syntax check used by `validateSyntax` for a field whose
  content embeds a foreign template syntax inside `language` (e.g. Liquid
  tags inside a `'css'` block: `.x { color: {{ tone | default: "#000" }}; }`,
  where the stock single-language CSS parser has no notion of Liquid and
  false-positives on the `|` filter pipe). Receives the current raw value and
  must return the same shape as the already-exported `getCodeValidationResult`.
  Purely additive: omitting it keeps the exact previous `language`-only check
  unchanged (now routed through `getCodeValidationResult` internally instead
  of a local try/catch around `validateCodeSyntax`, same observable behavior).

## [1.13.0] - 2026-09-16

### Added
- `Repeat`: new theme section (`theme.Repeat`) with `itemClassName` (applies to
  every item shell), `inlineItemClassName` (applies only when
  `layout="inline"`, merged after `itemClassName` so it wins on conflicting
  utilities — lets a consumer flatten the compact inline variant, e.g. inside
  an already-bordered popover, while keeping the carded look for
  `horizontal`/`vertical` repeats) and `addButtonClassName` (the "Add" button
  shown when `label` + `labelPosition="bottom"` are set). Purely additive:
  every field defaults to `''` in the built-in themes (`default`/`flat`/
  `cyber`), so omitting a `themeOverride.Repeat` entry keeps prior behavior
  unchanged.

## [1.12.0] - 2026-09-10

### Added
- `Gallery`: new optional `renderItem` prop — fully replaces an item's default
  content (the mandatory `<img>` + `overlays`) with custom markup, for a card
  with no image at all (icon/text/badges). Selection checkbox, click-handling
  (bubbling to `onRowClick`, same bail-out on interactive descendants as the
  default image) and grid item sizing stay owned by `Gallery`. Purely additive
  and backward compatible: omitting it leaves every existing `img`/`thumbnail`/
  `overlays` consumer unaffected.
- `Grid`/`GridCore`: `views.gallery.renderItem` threads the same capability
  through `GridGalleryView` — when set, it takes over the card entirely
  (`fields`/`overlays` are not computed/merged, since there is no default image
  left for them to sit on).
- (CR-082)

## [1.11.1] - 2026-09-10

### Fixed
- `ActionButton`: the disabled-only wrapper switched `display` to
  `inline-flex`, which establishes its own formatting context and shrinks
  to fit content — a button with `className="w-full"` (or
  `wrapperClassName`) correctly stretched to its container while enabled,
  then visibly shrank the instant it became disabled (e.g. during an async
  submit). Dropped the display override (keeping only the disabled
  cursor), matching the enabled case's default inline layout.

## [1.11.0] - 2026-09-08

### Added
- `SideNav`: new optional controlled-collapse props `collapsed`/
  `onCollapsedChange`, standard controlled/uncontrolled component pattern.
  Omitting both keeps the previous behavior unchanged (internal state
  driven by `defaultCollapsed` and the footer toggle button). Passing them
  lets a consumer decide the collapsed state itself — e.g. auto-collapsing
  to icon-only once its own layout detects the content area has gotten too
  narrow (a sibling panel opened, a responsive breakpoint reached) — since
  `SideNav` has no notion of viewport/layout on its own by design (a
  reusable block can't assume what surrounds it). The footer toggle button
  still works when controlled: it calls `onCollapsedChange` instead of
  flipping internal state, so the consumer stays the single source of
  truth.

## [1.10.3] - 2026-09-08

### Added
- `Chatbot`: new optional `modelPlaceholder` prop — text shown on the
  model-selector trigger when no model is selected, instead of the
  generic `dict.defaultOption` ("Default") shared with the role/language/
  voice/style selectors. A consumer that deliberately never auto-selects
  a model (no implicit `defaultModel` fallback — the user must choose
  explicitly) can now show something clearer, e.g. "Choose a model…",
  without changing the shared "Default" label used everywhere else.

## [1.10.2] - 2026-09-08

### Fixed
- `getAIModelCatalog`: isolates each provider's `getCapabilities()` call in
  its own try/catch instead of a single unguarded `Promise.all`. Before,
  one provider rejecting (an unexpected, unprotected exception — normal
  discovery failures were already caught inside `RuntimeAIProvider`) made
  the *entire* catalog reject, and the consumer's `.catch` silently reset
  every provider's models to empty — including healthy, fully-configured
  ones — with no error logged anywhere. A broken provider now degrades to
  an empty model list for itself only (with a `console.warn` naming it),
  never hiding another provider's models.

## [1.10.1] - 2026-09-07

### Fixed
- `Prompt` (RUN mode): no longer falls back to the provider's hardcoded
  `defaultModel` when no model is explicitly selected. Previously, a
  `localStorage['prompt.model']` value from a model that's no longer in
  the live catalog (or no stored value at all) silently resolved to
  `ai.defaultModel` — a value hand-written in the provider's own file,
  which goes stale every time the provider's actually-available models
  change upstream (far more often than the code gets updated). Now: the
  stored model is validated against the live catalog on every render: if
  it's missing or no longer listed, the selection stays empty and Run
  stays disabled until the user picks a model that's genuinely available
  today — same principle already applied to Agentico's own model catalog
  and composer in the `llmnative-cms` consumer.

## [1.10.0] - 2026-09-07

### Added
- `useFormContext`: new optional `subscribeToFullRecord` parameter (default
  `false`, backward compatible). `Form`'s record now lives in an external
  store (`useSyncExternalStore`, same pattern already used by
  `form-controller.ts`) instead of a plain `useState` propagated through a
  flat React Context — by default, a field consumer now re-renders only
  when its own path changes, not on every keystroke anywhere else in the
  form. Consumers that genuinely need to react to any other field
  (cross-field reads) opt in explicitly with `subscribeToFullRecord: true`
  — migrated `Prompt.tsx` (its live `{{variable}}` interpolation reads
  arbitrary sibling fields by name). A consumer subscribed to a parent
  (non-leaf) path still reacts to any change in a descendant field with no
  opt-in needed, since `applyChangeToRecord` clones every container along
  the edited path up to the root. (CR-081)

### Fixed
- `CodeEditor`: `onUpdate` is no longer a dependency of the CodeMirror
  mount effect (which creates/destroys the whole `EditorView`) — it's now
  read from a ref updated on every render instead. `onUpdate` depended on
  `handleChange`, which changes identity whenever the surrounding `Form`
  re-runs its own validation (e.g. after every save, via `setErrors({})`
  always producing a new object) — even for a field that isn't `required`
  and wasn't touched by the save. The editor was destroying and
  re-creating its `EditorView` on every save, which looked like the whole
  code box flashing empty and reappearing with the same content.

## [1.9.0] - 2026-09-04

### Added
- `Component.input`: added `richtext`, `range`, `url` — the three field
  components the framework already exported (`RichText`, `Range`, `Url`)
  but that were missing from the type→component dispatch table (CR-080,
  follow-up to CR-049). Closes the gap that kept a consumer from using
  `Component.input` as the single source of truth for dynamic field
  rendering.

## [1.8.4] - 2026-09-02

### Fixed
- `AIProviderDefinition` for `opencode`: `discoverModels` filtered the live `/zen/v1/models` response through a check (`entry.endpoint`/`entry.ai_sdk_package`) the endpoint's real response never actually carries — every entry there is just `{id, object, created, owned_by}`. The filter matched nothing, so discovery always returned an empty array and every caller silently fell back to the static `OPENCODE_FALLBACK_MODELS` list (11 models) instead of the full, current catalog (60+ models) OpenCode Zen actually serves. Removed the filter — Zen already normalizes every listed model to the same OpenAI-compatible chat-completions endpoint (`OPENCODE_CHAT_URL`), so there was no real per-model compatibility check to make.
- `ContextMenu.Heading`: made sticky (`sticky top-0`) within its menu's own scrollable list, so a group's heading stays visible while its items scroll past instead of scrolling away with them (affects any grouped `ContextMenu`, e.g. `CodeEditor`'s variable-insertion picker). Moved the menu's `p-1` padding from the scrolling container itself onto an inner wrapper — sticky's `top: 0` resolves against the scrolling ancestor's padding edge, so padding directly on that ancestor left a gap items could still scroll through, in front of the "stuck" heading, before disappearing.

## [1.8.3] - 2026-08-26

### Fixed
- `Grid`'s search match count now reads `X / total unfiltered records` instead of `X / records after filters` — with an active `Grid.filters` chip and no search term, the count previously always read as e.g. `120 / 120` (numerator always equal to denominator), which is meaningless. It now stays a stable "showing X of Y total" summary regardless of filters. (CR-079)
- `Table` column headers no longer wrap onto multiple lines (`whitespace-nowrap`) — a header like "Shipped at" broke into two lines given a narrow column, mis-aligning the sort icon from the label.

### Changed
- Reordered the elements next to `Grid`'s search box: the match count now trails after the active-filter chips instead of sitting between the "Filters" button and its own chips, which read as if the count belonged to the button rather than to the result set. New order: search + Filters icon → active chips → count. (CR-079)

## [1.8.1] - 2026-08-26

### Changed
- The "Filters" trigger in `Grid`'s default header is now icon-only and sits directly next to the search input (instead of a separately labeled button positioned after it). Active-filter chips are now built from real `Badge` + `ActionButton` components instead of hand-rolled `<span>`/`<button>` markup, so the remove control gets proper cursor/focus/disabled styling for free. The filters panel is wider (`size="md"`, was `"sm"`) and the two inputs of a `dateRange`/`numberRange` filter now stack vertically instead of sitting side by side, so the panel never needs a horizontal scrollbar. (CR-079)

## [1.8.0] - 2026-08-26

### Added
- `Grid.filters` now supports `kind: 'select' | 'multiselect' | 'dateRange' | 'numberRange'` alongside the original `'toggle'` (default when `kind` is omitted, fully backward-compatible with the 1.7.x shape). Filters are opened from a new "Filters" button in Grid's own default header (badge shows the active-filter count) and rendered in a side panel (`Modal position="right"`, no `Form` dependency) — a checkbox switch, native `<select>`, checkbox list, date-range pair, or number-range pair depending on `kind`. Each active filter shows as a removable chip on the header row, next to search. New public exports: `GridFilterOption`, `GridFilterToggleConfig`, `GridFilterSelectConfig`, `GridFilterMultiSelectConfig`, `GridFilterDateRangeConfig`, `GridFilterNumberRangeConfig`. (CR-079)

## [1.7.1] - 2026-08-26

### Changed
- `Grid.filters` checkboxes now render with the same toggle-switch visual as the `Switch` field, instead of a plain square checkbox — hand-rolled markup, not the `Switch` component itself, since `Switch` is a Form field and the default header has no `Form` around it. (CR-078)

### Docs
- Showcase (`clients/showcase`): `GridPage.tsx` now has a live example for `filters` (mirroring the existing `searchable` example) and a `readOnly` entry in the playground props list (the `predicate` function can't be represented in the playground's JSON editor, same treatment as `onSave`/`onDelete`/`form`); i18n updated across all 6 languages. (CR-078)

## [1.7.0] - 2026-08-26

### Added
- `Grid.filters` — toggle checkboxes rendered in `Grid`'s own default header, next to `searchable`. Each filter is `{ key, label, defaultValue?, predicate(record, value) }`; applied BEFORE the search term (filters → search → sort → pagination/selection all see the filtered set). Only wired into the default header — a fully custom `header` prop bypasses it. New public export `GridFilterConfig<TRecord>`. (CR-078)

## [1.6.1] - 2026-08-25

### Fixed
- `UploadImage`'s `allowUrl` icon button was missing `cursor-pointer` (Tailwind v4 resets `<button>` to `cursor: default`), so hovering it showed the regular arrow cursor instead of a pointer despite being clickable. (CR-077)

## [1.6.0] - 2026-08-25

### Added
- `UploadImage.allowUrl` — shows a link icon on the drop zone that opens a dialog for pasting an image URL instead of uploading a file. The confirmed URL is stored as a file entry (`progress: 100`, no upload) using the same `FileProps` shape and preview as a real upload — indistinguishable to the Form field either way. Inline URL validation. (CR-077)

## [1.5.0] - 2026-08-02

### Added
- `Grid.searchable` — built-in search box in `Grid`'s own default header. `true` searches every string-valued field on each record; pass a `GridSearchConfig` (`{ fields?, placeholder? }`) to restrict which fields match or customize the placeholder. Filters the records actually rendered (sort/pagination/selection all see the filtered set). Only wired into the default header — a fully custom `header` prop bypasses it. New public export `GridSearchConfig<TRecord>`. (CR-075)
- `Grid.cardClassName` / `Grid.bodyClassName` — control the `Card` root box and body div that `Grid` always renders inside, distinct from the existing `wrapperClassName` (the element around the Card). Needed together with `views.table.heightClassName` for a full-height `Grid` to scroll internally instead of growing past its container. (CR-075)
- `Grid`'s `views.table.className` / `heightClassName` / `scrollClassName` / `headerClassName` are now actually forwarded to the underlying `Table` — previously silently dropped by `GridTableView`/`GridCore` even though `Table` itself already supported them. (CR-075)
- `AuthProvider.getIdTokenClaims(forceRefresh?: boolean)` — optional parameter (backward-compatible) to force a fresh ID token fetch, e.g. after a server-side custom-claims change. (CR-076)

### Fixed
- `Table`: removed a hardcoded `min-w-full` class that had the same CSS specificity as a consumer-supplied `className` with its own `min-w-[...]` — depending on generated-stylesheet order, it could silently cancel the intended horizontal scroll. (CR-075)
- `Table`: when `heightClassName` enables internal scrolling, the header (and footer, if present) now stay visually fixed while only the body rows scroll — `position: sticky` applied to each individual `<th>`/footer cell (not `<thead>`/`<tfoot>`, which browsers don't reliably honor for `sticky`). Automatic, no extra prop needed. (CR-075)
- `Pagination`'s `sticky` wrapper no longer renders an empty, translucent bar pinned to the bottom of every table when there's nothing to paginate — now gated on `records.length > pageLimit`, not unconditionally on the theme's `sticky: true` default. (CR-075)
- `FirestoreDataProvider.subscribe()` now reopens its data listener on `onIdTokenChanged`, not just `onAuthStateChanged` — Firestore security rules can depend on custom claims, which can change while the same user stays signed in; the listener previously kept using stale claims until the next sign-in/out. (CR-076)
- `FirebaseAuthProvider.getConfigurationState()` no longer requires a Realtime Database `databaseURL` — it was incorrectly disabling `AuthButton` for apps that only use Firestore. (CR-076)
- `AuthButton`'s avatar dropdown now closes when clicking outside it or pressing Escape; added `aria-expanded`/`aria-haspopup` to the trigger. (CR-076)

## [1.4.0] - 2026-08-01

### Added
- `Table.recordId` — optional field name or resolver function to derive a stable per-row key, checked before the `_key`/object-identity fallback in `useStableRecordKey`. New public export `RecordKeyResolver<TRecord>`. (CR-074)

### Fixed
- `GridTableView` now forwards its own `recordId` prop into the `<Table>` it renders — previously it computed a stable key for its own internal maps but never passed it down, so `Grid`'s `recordId` prop didn't protect the underlying `Table` at all. Symptom: a `Grid`/`Table` bound to a `Form` (cell inputs writing `rows.{index}.{field}`) would remount the edited row on every keystroke — since `Form.tsx`'s immutable per-field cloning gives the touched row a new object identity, and without a recognized `_key`/`recordId` the row's React key was derived from that identity — dropping focus after the first character typed. (CR-074)

## [1.3.0] - 2026-07-29

### Added
- `Chatbot` (`src/components/widgets/Chatbot.tsx`): standalone AI composer extracted from `Prompt` — textarea, slash-commands, attachments (with drag&drop), model picker, optional role/language/voice/style/temperature dropdowns, run/stop button. No dependency on `Form`, no knowledge of AI providers or template variables — returns a resolved `ChatbotSubmitPayload` to `onSubmit`. `PromptRun` now mounts `Chatbot` internally with zero breaking changes to its public props. (CR-071)
- Drag&drop file attachment on `Chatbot` — drop files anywhere on the composer to attach them, same as the paperclip picker. New i18n key `prompt.dropFilesHere` (6 languages). (CR-071)
- `AICompleteRequest.logId` — optional, stable per-conversation id forwarded as `x-llmnative-log-id` to the dev proxy. `createProxyPlugin(route, logOptions)` accepts `ProxyLogOptions` to append request/response bodies to a per-conversation log file — dev-only, opt-in, never active by default. (CR-073)
- `libs/csv.ts` — `parseCsvText(text)`, CSV/TSV parsing for text already in memory (e.g. a decoded attachment), same engine as `<UploadCSV>`. (CR-073)
- `PromptUtils.isTextAttachment(mimeType)` / `PromptUtils.decodeBase64Text(base64)`. (CR-073)

### Fixed
- `opencode` AI provider now actually sends `request.attachments` to the model — it previously built the user message ignoring attachments entirely, so files silently never reached the model. Capabilities updated to reflect real support (`supportsVision`, `supportsDocuments`). (CR-073)
- `Dropdown` closes after selecting a `DropdownItem` by default. Set `closeOnSelect={false}` for the rare menu that must remain open.
- `Pagination` now honors an explicit `sticky={false}` instead of always falling back to the theme default (`sticky || theme.Pagination.sticky` could never be overridden with `false`).

### Changed
- AI directive files moved under `docs/directives/` (`maintainers/`, `consumers/`), renamed with an `llm-rule-` prefix, and indexed in a single "Direttive" trigger table in `AGENTS.md`; tool-specific files (`CLAUDE.md`, `GEMINI.md`, `.cursorrules`, `.github/copilot-instructions.md`) now only reference that table instead of duplicating trigger text.

## [1.2.1] - 2026-07-25

### Added
- Canonical framework change-and-release workflow shared by Codex, Claude, Copilot, Cursor and Gemini.
- `release:check` preflight validating CR and GitHub Issue state, version metadata, branch synchronization, annotated tag, npm authentication and registry availability.

### Changed
- Agent-specific instruction files now reference the single maintainer workflow instead of duplicating release policy.

### Fixed
- The release preflight invokes npm through the active Node/npm CLI path, including on Windows.

## [1.2.0] - 2026-07-25

> Snapshot realigned to the `modernize` branch, verified 2026-05-27.

### Added
- Public generic `AsyncDropdown<TItem>` with debounced search, request cancellation through
  `AbortSignal`, controlled and uncontrolled modes, and native loading, empty and error states.
- Driver manifest and typed service registry in `src/providers/manifest.ts`, with explicit drivers such as `dbRealtime`, `firestorage`, `googleAuth`, `dropboxAuth` and `gmail`.
- Provider-agnostic `AuthButton` and `DropboxAuthProvider`, integrated into the auth manifest.
- Shared provider configuration state (`getConfigurationState()` / `isConfigured()`) for auth, data, storage and email providers.
- Theme-driven motion system with `prefers-reduced-motion` support, public hooks (`useMotionEffect`, `useMotionState`, `usePressMotion`, `useEnterMotion`) and dedicated documentation in `docs/architecture/motion.md`.
- Self-contained themes in `themes/default.ts`, `themes/flat.ts` and `themes/cyber.ts`, exporting `preset`, `motion` and `components`.
- Real Vite showcase with new component pages and playgrounds for Auth, Motion, Notifications, Buttons, GridArray, GridDB, Prompt, Autocomplete, Checklist, Image, ImageAvatar and LayoutBuilder.
- Expanded test coverage to 25 files / 188 tests, including motion, provider configuration, Table, Modal, Dropdown, Gallery and Buttons.

### Changed
- Runtime baseline moved to Node.js 24 LTS, React 19.2, Vite 8, Vitest 4 and the current stable
  compatible dependency set; CI, showcase, generated scaffolding and CMS consumer are aligned.
- `npm run build` now consistently uses Vite library mode + TypeScript declarations.
- `clients/showcase` is now a real Vite consumer of the package and is no longer part of an active Webpack toolchain.
- Operational documentation realigned to the actual codebase: verified state, current version `0.1.1`, remaining Supabase and showcase stub gaps documented.
- The runtime theme now also centralises motion presets and component-level references.

### Fixed
- Removed stale release notes that described the current version as `1.5.8`.
- Removed changelog references to a `build:webpack` script no longer present in `package.json`.

---

## [0.1.1]

### Present today
- React/Vite framework with provider abstraction for data, storage, auth and email.
- `RuntimeProvider`, theme registry, icon registry and client-side head management mounted by `<App>`.
- Tailwind v4 runtime with compatibility layer CSS and public bundle `dist/index.css`.
- Public `MarkdownReader` with `react-markdown` + remark/rehype pipeline.
- Vite-first CLI scaffolding with separate provider, theme and template selection.
- Local showcase in `clients/showcase/` consuming the package via `file:../../`.

### Known gaps
- `SupabaseDataProvider` and `SupabaseStorageProvider` are still partial fetch-based implementations.
- `FirebaseAuthProvider`, `FirestoreDataProvider` and `SupabaseAuthProvider` are missing.
- Firebase/Supabase integration tests, smoke E2E Playwright tests and CI are missing.
- Some showcase routes for concrete providers and application examples remain stubs.
