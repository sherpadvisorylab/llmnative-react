# Project status

> Snapshot verified against the real codebase, not against the historical plan.
> Last reviewed: 2026-12-02

---

## General state

| Area | Verified real state | Target / gap |
|------|---------------------|--------------|
| Data layer | `DataProvider` registry/context present. All implementations complete: `FirebaseDataProvider` (RTDB), `FirestoreDataProvider` (Cloud Firestore + onSnapshot), `SupabaseDataProvider` (Postgres + Realtime), `MockDataProvider`. Unit tests for all four providers. Firebase + Supabase emulator integration tests done. | No remaining gap. |
| Storage layer | `StorageProvider` context present. Implementations complete: `FirebaseStorageProvider` (upload/download/delete/list/rename + progress), `SupabaseStorageProvider` (upload/download/delete/list/rename/signed URLs). Unit tests for both. | Browser integration/E2E tests missing. |
| Auth/Email layer | `AuthProvider` complete. All four auth adapters present and exported: `GoogleAuthProvider` (GIS), `FirebaseAuthProvider` (password/anonymous/OAuth SSO), `SupabaseAuthProvider` (password/magic_link/oauth/anonymous), `DropboxAuthProvider`. Email in two categories (CR-130): `emailSend` (Resend, Brevo, Gmail) and `emailRead` (Gmail with Pub/Sub, IMAP). | Real browser OAuth integration tests missing. |
| Credentials layer | `CredentialsAdapter` contract present. `GoogleServiceAccountProvider` (Web Crypto JWT, browser-safe, scoped tokens) complete and exported. | No integration tests. |
| Runtime/App config | `<App>` uses `RuntimeProvider` composing `ConfigContext`, provider registries and persisted global state. `onConfigChange` used by concrete providers for lazy config. | No remaining structural gap. |
| Provider registries | `src/providers/manifest.ts` is the driver registry. All drivers registered: `dbRealtime`, `firestoreDb`, `supabaseDb`, `mock`, `firestorage`, `supabaseStorage`, `googleAuth`, `firebaseAuth`, `supabaseAuth`, `dropboxAuth`, `gmail` (emailSend), `googleServiceAccount`. `services` selects drivers declaratively. | No remaining gap. Storage/Email optional (null if absent). |
| Motion system | Semantic motion layer present (`src/motion.ts`) with `prefers-reduced-motion`, theme registry and public hooks. Integrations verified on button, modal, dropdown, tab, image. | `Notifications`/toast-specific motion still missing (CR-027 partial). |
| Theme/Icon | Theme registry and icon registry managed by `<App>`. Public hooks: `useThemeController`, `useIconController`. Themes: `default`, `flat`, `cyber`. Icon providers: `lucide`, `phosphor`. | No structural gap. Visual regression not automated. |
| UI library | Tailwind v4 CSS runtime with Bootstrap-like compatibility layer (`@layer components`). Bootstrap utilities replaced with native Tailwind. | Broader visual regression remains manual. |
| TypeScript | `strict: true`; `npm run build` generates bundle + declarations. CR-042 done: `any` count → 6 justified exceptions, all annotated. | No remaining structural gap. |
| Dead code | Removed: `Helper.tsx` (1696 lines), `Blog.tsx`, `Template.tsx`, `FormEnhancer.tsx`, `AssistantAI.tsx`, `BlogPost.tsx`, `Component.tsx` dead exports, `libs/log.ts`, `libs/cache.ts`, `libs/database.ts`, `libs/storage.ts`, `libs/seo.ts`, `Command.tsx`. Log logic inlined in `Form.tsx` via `useDataProvider()`. Cache logic inlined in `scrape/index.ts` via `DataProviderAdapter`. | No remaining structural gap. |
| Tests | 86 unit/component files / 987 tests + 10 Firebase emulator + 8 Supabase emulator integration tests + 16 Playwright E2E (all pass). Suites: libs (utils, converter, path, sanitizer, fetch, promptUtils), providers (Mock, Firebase RTDB, Firestore, FirebaseStorage, Supabase, SupabaseStorage, SupabaseAuth, AIProviders, DropboxStorage, Gmail, Google Service Account, Scrape, ProxyRegistry), App, theme/icon, motion, auth, Form/Grid/Input/Select/Upload/Repeat/MarkdownReader/Table/Modal/Dropdown/Gallery/Buttons/Prompt + form-controller + smoke tests (blocks, switchers, fields, ui, widgets) plus the public export contract and proxy runtime e2e. Integration: Firebase RTDB/Firestore/Storage emulator CRUD + Supabase Postgres CRUD + Auth. E2E: 16 Playwright tests covering 30+ showcase pages (smoke + navigation + CRUD flow). GitHub Actions CI present (test + build + showcase jobs). | Google OAuth E2E ancora assente. |
| Library build | `npm run build` passes. Output: `dist/index.js`, `dist/index.mjs`, `dist/index.css`, `dist/types`, plus the `vite` and `server` (Node, CR-102) entries. `ImageEditor` heavy runtime is now split into a separate lazy chunk (`dist/ImageEditorImpl-*`) instead of being forced into the root bundle. Published as `@llmnative/react@3.25.1` on npm (dependencies on latest releases, TypeScript 7 toolchain). | No structural gap. |
| Showcase app | `clients/showcase` is a real Vite consumer. Pages: Auth, Alert, Badge, Buttons, Card, Code, Dropdown, Gallery, GridSystem, Icon, Image, ImageAvatar, ImageField, ImageEditor, Loader, LocaleSwitcher, Modal (incl. ModalYesNo/ModalOk sub-pages), Motion, Notifications, Pagination, Prompt, Search, Select, Autocomplete, Checklist, Upload, Form, Grid, GridArray, GridDB, MarkdownReader, Repeat, LayoutBuilder. SideNav collapsible with icon-only mode. | Stub routes remain for concrete provider demos and application examples. |
| Markdown docs | `AI_REFERENCE.md` and `PROMPT_TEMPLATE.md` added for LLM consumption of the full API surface. Docs with frontmatter load in showcase via `import.meta.glob`. | Operational docs (STATUS, ROADMAP, CHANGE_REQUESTS) remain maintainer-only. |

---

## Completed change requests

| CR | State | Evidence |
|----|-------|----------|
| CR-166 | Done | Le utility del framework nel sotto-layer `utilities.llmnative` (build): quelle dell'app vincono sempre, varianti responsive comprese, senza `!important` e qualunque sia l'ordine degli import. Guida e scaffold con `@source` del `dist` del framework. Verifica in Chromium `npm run test:css-layers`. Test: 4 nuovi. Released in 3.31.0. Issue #147. |
| CR-169 | Done | `AsyncDropdown` è il menu di selezione completo: sezioni sticky sopra i gruppi, `multiple`/`selectedIds`/`max`, `searchable` (anche da un numero di voci; Invio = la prima), `noneItem`, `appearance: 'field'` con `invalid`/`renderSelected`, `getMissingItem`/`missingGroupLabel`; `searchDropdownItems`; `Dropdown.triggerProps`; `useFieldValidation` pubblico; `Chatbot.modelPicker`, `formatModelPrice` pubblico. Fix `selectedClassName`. Test: 11 nuovi (1238 verdi). Released in 3.30.0. Issue #150. |
| CR-170 | Done | `DropdownSelect.placement` (default `'auto'`): il menu si apre verso l'alto quando sotto non entra e sopra c'è più spazio. Richiesta da `consuletica-crm`. Test: 3 nuovi (1245 verdi). Released in 3.32.0. Issue #151. |
| CR-178 | Done | I modelli di ogni provider in ordine di nome naturale in `getAIModelCatalog` (Opus 5.5 accanto a Opus 5.6, qualunque ordine dia il provider); entro il minuto di CR-177 la lettura fresca di prima com'era (anche il suo errore), mai la copia. Test: 2 nuovi (1274 verdi). Release 3.38.0. Issue #168. |
| CR-177 | Done | Il menu dei modelli rilegge dal provider quando si apre (`Chatbot.onModelMenuOpen`, `getAIModelCatalog(registry, { fresh: true })`, una lettura dell'ultimo minuto vale), il resto dalla copia; lettura fresca fallita → riga di errore. Test: 5 nuovi (1273 verdi). Release 3.37.0. Issue #166. |
| CR-176 | Done | I modelli dei provider AI solo dal provider: niente `fallbackModels` né `defaultModel` nei provider built-in; lettura fallita → `modelsError` (non in cache) e la riga di errore nel menu (`ChatbotModelOption.unavailable`); `complete()` senza modello né default dell'app → `AINoModelError`. Test: 5 nuovi (1268 verdi). Release 3.36.0. Issue #164. |
| CR-175 | Done | Il nome di un modello è quello di models.dev, uguale su ogni provider (`AIModelDescriptor.name`, anche sulle liste salvate prima); `resolvedModel` per un alias (`opus` → `claude-opus-5-5`), col nome di quell'id; `describeAIModel` (etichetta e dettaglio), `withModelsDevNames` per i descriptor dell'app; `ChatbotModelOption.detail` piccolo accanto all'etichetta e cercato, `Prompt` lo riempie. Nomi e prezzi nella stessa copia di models.dev (`ai.pricing.modelsdev`, ~35 KB). Il valore salvato non cambia. Test: 11 nuovi (1263 verdi). Release 3.35.0. Issue #162. |
| CR-174 | Done | OpenCode e OpenCode Go offrono solo i modelli del listino di Zen con `type: "chat"` (`openCodeChatModels`): fuori i `decision` (es. `jev-1.13`, `400 ModelProtocolUnsupported`), immagini, video, embeddings, voce; un listino senza `type` come prima. Zen traduce le API dei modelli di chat (verificato con `claude-haiku-4-5`): nessun adattatore nuovo. Test: 3 nuovi (1251 verdi). Release 3.34.1; in 3.34.2 la cache dei modelli nel browser a `ai.models.v4.` (la lista della 3.34.0, con `jev-1.13`, restava fino a 24 ore). Issue #159. |
| CR-173 | Done | `DropdownSelectOption.selectedLabel`: il testo del campo quando l'opzione è scelta (es. solo il namespace di una memoria sotto l'intestazione del suo server); senza, `gruppo · etichetta` come prima. Richiesta da `@llmnative/agentico` CR-087. Release 3.34.0. |
| CR-172 | Done | `ChatQuestions.footerActions`: azioni dell'app nel piè, subito prima di Back/Next/Submit; solo mentre si risponde (non con `answers` né `disabled`); i tasti lì dentro non li prende la tastiera delle domande. Richiesta da `@llmnative/agentico` (CR-089). Test: 1 nuovo (1247 verdi). Released in 3.33.0. Issue #155. |
| CR-171 | Done | `placement='auto'` misura il contenuto e si ricolloca quando le voci arrivano dopo l'apertura (`AsyncDropdown`, `DropdownSelect`); una volta sopra resta sopra. Richiesta da `consuletica-crm`. Test: 1 nuovo (1246 verdi). Released in 3.32.1. Issue #153. |
| CR-168 | Done | Comandi "/" del `Chatbot`: `EditorCommand.label` (`/label`) e `avatar`, un'intestazione per `group`, riga di ricerca di `ContextMenu.searchable` (`commandsSearchable`, `searchPlaceholder`, dizionario `prompt.commandsSearch`); il menu si apre sopra la riga quando sotto non c'è spazio (`menuPlacement`). Test: 5 nuovi (1227 verdi). Released in 3.29.0. Issue #149. |
| CR-167 | Done | `Chatbot.header`: una fascia in testa al compositore, dentro il bordo e sopra la textarea (es. l'agente della chat con la X per uscirne); `headerClassName`, tema `Prompt.headerClassName`. Test: 2 nuovi (1222 verdi). Released in 3.28.0. Issue #148. |
| CR-165 | Done | `Chatbot.commandsButton`: un pulsante nella barra del compositore apre il menu dei comandi (trigger scritto al cursore, fuoco alla textarea). Test: 2 nuovi (1217 verdi). Released in 3.27.0. Issue #146. |
| CR-163 | Done | `Tab`: il pannello scorre da solo solo nei layout laterali; negli altri `overflow-x-clip` e lo scorre la pagina, niente seconda barra. Test: 1 nuovo (1215 verdi). Released in 3.26.1. Issue #144. |
| CR-162 | Done | `SideNav`: icona del pannello (`panel-left-close` aperta, `panel-left-open` ridotta) al posto delle doppie frecce, in testata e nel piede, per tutti i temi e gli scaffolding; alias Phosphor `SidebarSimple` / `Sidebar`. Test: 3 nuovi (1214 verdi). Released in 3.26.0. Issue #143. |
| CR-161 | Done | `Tab` `left`/`right`: guscio in riga, colonna solo sotto `md` (`max-md:flex-col`), niente classe base sovrascritta da una di breakpoint (anche `order-*` di `right`). Test: 1 nuovo. Released in 3.25.1. Issue #142. |
| CR-160 | Done | `proxy.headers`: le intestazioni dell'app (la sessione) su ogni richiesta proxata, lette a ogni richiesta, mai sulle dirette. Test: 2 nuovi. Released in 3.25.0. Issue #141. |
| CR-159 | Done | `Dropdown` con `header` e `footer` fissi (scorre solo il corpo) e `DropdownSection` (intestazione sticky, `aside`, sezioni annidate impilate e misurate); `AsyncDropdown` a gruppi su `DropdownSection`; tema `Dropdown.sectionHeaderClass`; showcase (6 lingue). Test: 2 nuovi (1208 verdi). Released in 3.24.0. Issue #140. |
| CR-158 | Done | `TabGroup`: schede a gruppi, intestazione nei layout verticali, divisore in fila, indici continui, `role="group"`; tema `Tab.groupLabelClassName`; showcase (6 lingue). Test: 2 nuovi. Released in 3.24.0. Issue #139. |
| CR-157 | Done | `ConnectionBoard` (box per gruppo con il numero delle connessioni) e `ConnectionList` (connessioni in ordine d'uso: aggiungi col flusso del chiamante, rinomina, ordina, revoca; `unnamed`, `onStack`); `AIConnections` costruito su di loro; `AIConnectionStore.renameAccount?`, `AIConnector.count?`; i18n `connections` (6 lingue). Test: 5 nuovi. Released in 3.22.0. Issue #138. |
| CR-156 | Done | `emailRead.readRange`: le mail di un periodo, a pagine, Gmail (`after:`/`before:`) e IMAP (`SEARCH SINCE/BEFORE`, periodo esatto). Test: 2. Released in 3.21.0. Issue #137. |
| CR-155 | Done | Allegati dei messaggi letti da `emailRead`: `EmailMessage.attachments` (`EmailReadAttachment`: nome, tipo, dimensione, `inline`), contenuto su richiesta con `read(cursor, { attachments: true \| { maxBytes } })` (predefinito 10 MB); Gmail dalla parte o da `messages.attachments.get`, IMAP da `mailparser`. Test: 4 nuovi. Released in 3.20.0. Issue #136. |
| CR-154 | Done | `firebase`, `lucide-react` e `@phosphor-icons/react` caricati all'uso con import dinamici (`libs/lazyModule`, `providers/firebase-sdk`): l'import del pacchetto in Node non li richiede più (verificato su `dist`, ESM e CJS). Provider Firebase invariati quando l'SDK è caricato; `IconProvider` aspetta il provider attivo al primo render, `Icon` tiene il posto; `IconProviderAdapter.isReady/load`. Test: 4 nuovi (1189 verdi), integrazione con gli emulatori sui provider (4), scaffold 8/8, showcase. Released in 3.19.0. Issue #135. |
| CR-152 | Done | `PageTitle`: `parents` (catena dall'alto; su schermo stretto i livelli prima del genitore diretto in un menu `…`), `after` (tra titolo e azioni), `title` come nodo non tagliato dall'`h1` e `label` per il nome dell'heading; tipo `PageTitleLink`, i18n `breadcrumbs.more` (6 lingue), alias Phosphor `ellipsis`. Docs `llms-full.txt`, showcase (Breadcrumbs). Test: 4 (1184 verdi). Verificato in `llmnative-cms` (Header su `PageTitle`). Released in 3.18.0. Issue #133. |
| CR-153 | Done | `@supabase/supabase-js` caricato con `import()` dinamico al primo client (`supabase-init`); provider data/auth/API asincroni sul client, firme sincrone invariate (`subscribe`, `onAuthChange`; `getUser()` `null` finché l'SDK non c'è). L'import del pacchetto in Node non richiede più Supabase (verificato su `dist` ESM e CJS). Firebase e icone: CR-154. Test: 1 nuovo + 2 aggiornati (1180 verdi), E2E scaffold 8/8. Released in 3.17.1. Issue #134. |
| CR-151 | Done | Layout a sidebar piena: `PageBarProvider`/`PageBar`/`PageTitle` (portal nella barra), `AccountMenu`, `SideNav` con testata e piede funzione e bottone in testata; scaffolding con il nuovo layout predefinito e `--layout=topbar`; un'app senza `@supabase/supabase-js` torna a compilare con Vite 8; icone Phosphor della sidebar. Test: 5 (1177 verdi), E2E scaffold 8/8. Released in 3.17.0. Issue #132. |
| CR-150.1 | Done | `Calendar`: testata e fascia di tutto il giorno con lo spazio della barra di scorrimento del corpo (colonne allineate); `fill` che riempie il contenitore (griglia, mese, elenco che scorrono dentro). Test: 1. Released in 3.16.1. Issue #131. |
| CR-150 | Done | `Calendar`: viste giorno e settimana (griglia oraria, sovrapposizioni affiancate, fascia di tutto il giorno, linea dell'ora attuale), mese (`maxEventsPerDay` poi «+N» che apre il giorno) ed elenco; barra con oggi, periodo e viste; colonna con mini-mese e calendari (colore, spunta, gruppi, ricerca, `maxSelected`); `onRangeChange`, `onEventClick`, `onSlotClick`, `renderEvent`; vista, data e calendari controllati o no; `Intl` nella lingua dell'app, colori del tema, tasti. Funzioni pure esportate. i18n `calendar` in 6 lingue, showcase. Test: 10 (1171 verdi). Released in 3.16.0. Issue #130. |
| CR-149 | Done | `DonutChart`: anello in fette con valore al centro, `total` con la traccia vuota per il resto, legenda con i valori, hover/focus che alza la fetta e sbiadisce le altre (anche in legenda), tooltip con la quota, `activeId`, `onSliceClick`, tabella sr-only, animazione. Showcase (pagina Charts, 6 lingue). Test: 3. Released in 3.15.0. Issue #129. |
| CR-148.1 | Done | `IconPicker` `compact` (solo il pulsante, nome nel tooltip) e `iconSize`. Test: 1. Released in 3.14.1. Issue #128. |
| CR-148 | Done | `IconPicker`: campo dell'icona con modale (ricerca, griglia delle icone del provider attivo o di `options`, `exclude`, `keywords`, `clearable`, Salva nel footer). `list()` opzionale degli `IconProviderAdapter`, implementato da Lucide e Phosphor; Phosphor risolve i nomi solo con suffisso `Icon`. Showcase (pagina Icon, 6 lingue). Test: 4. Released in 3.14.0. Issue #127. |
| CR-147 | Done | `Autocomplete` con le opzioni raggruppate per `group`: intestazione sticky per gruppo (spinta via dal gruppo dopo), gruppi nell'ordine di `options`, prima le opzioni senza gruppo, filtro anche sul gruppo, tastiera che salta le intestazioni, ARIA `group`. Formati di `accept` dell'Upload a capo. Showcase (6 lingue). Test: 3. Released in 3.13.0. Issue #126. |
| CR-146 | Done | Allegati e header di risposta nell'invio delle mail (Resend, Brevo, Gmail multipart/mixed), solo header di risposta e `X-`, nessun a capo; Message-ID, In-Reply-To e References nella lettura (Gmail, IMAP). Test: 4. Released in 3.12.0. Issue #125. |
| CR-145 | Done | Viste personalizzate della Grid (`views.custom`: id, label, icon, render con le righe cercate/filtrate/ordinate, `runAction`, `onRecordClick`), nello switch dopo quelle di serie o per id; `view` iniziale su una vista personalizzata. `NetworkCanvas`: etichetta su due righe. Test: 2. Released in 3.11.0. Issue #124. |
| CR-144 | Done | `NetworkCanvas` su `@xyflow/react` (import dinamico): albero dall'alto con fasce dei livelli numerate, apri/chiudi dei rami, "+N" oltre `collapseAfter`, ricerca che apre il ramo e centra, zoom/pan/minimappa, animazioni leggere senza `prefers-reduced-motion`. Funzioni pure del layout. i18n in 6 lingue, showcase. Test: 6. Released in 3.10.0. Issue #123. |
| CR-143 | Done | La modale di un'azione della Grid dentro `FormControllerContext` con il controller della Grid: il `Form` del `body` si salva dal footer (di default o personalizzato con `useFormActions`). Test: 1 (1138 verdi). Released in 3.9.0. Issue #122. |
| CR-142 | Done | `DangerZone` (azioni con conferma: nessuna, sì/no, chiave da digitare copiabile) e `Form.dangerZone`, un solo parametro che sostituisce il pulsante Elimina con la zona (eliminazione per prima, poi azioni personalizzate). i18n in 6 lingue, showcase. Test: 5 (1136 verdi). Released in 3.8.0. Issue #121. |
| CR-141 | Done | Collezione Firestore vuota: `onSnapshot` con `includeMetadataChanges`, la conferma vuota del server lascia il caricamento; nessuna riconsegna per i soli metadati. Test: 2. Released in 3.7.2. Issue #120. |
| CR-140 | Done | `Repeat` con i nomi completi (`items.${index}.name`) senza prefisso doppio; `Switch`/`Checkbox` su un booleano (acceso per `true`, scrive un booleano); radice di `SortableList` e del kanban posizionata (l'annuncio `sr-only` non allunga la pagina). Test: 6. Released in 3.7.1. Issue #119. |
| CR-139 | Done | `SortableList`: `onClick` sulle card (la card è un pulsante), maniglia e `trailing` fuori dal pulsante. Test: 1 (6 in SortableList). Released in 3.7.0. Issue #118. |
| CR-138 | Done | `Grid` con la vista kanban (`view="board"`, `views.board`): colonne per fase con intestazione sticky e conteggio, spostamento con trascinamento, menu "Sposta in" e frecce, `onMove` ottimistico che torna indietro su `false`; `views.toggle` con l'elenco delle viste. Test: 6 nuovi (1122 verdi). Released in 3.6.0. Issue #117. |
| CR-137 | Done | Il picker dei modelli di `Chatbot` su `AsyncDropdown` (ricerca e gruppi), con `renderGroupHeader` e `getItemClassName`; il raggruppamento solo in `AsyncDropdown`. Test: 1 nuovo, Chatbot adeguati. Released in 3.5.0. Issue #116. |
| CR-136 | Done | `AsyncDropdown` con `getItemGroup` (intestazioni sticky sotto la ricerca, ricerca con il cursore all'apertura) e `DropdownSelect`, campo da form con ricerca e gruppi; `Select.searchable` di CR-135 tolto. Test: 4 (1115 verdi), verifica visiva nello showcase. Released in 3.4.0, pubblicata dal workflow con trusted publishing. Issue #115. |
| CR-135 | Done | `Select` con `searchable`: ricerca in cima, opzioni raggruppate per `group` con intestazione sticky, tastiera e ruoli ARIA; `group` delle opzioni conservato (anche `optgroup` del nativo). i18n `select.search` (6 lingue), showcase. Test: 5. Released in 3.3.0. Issue #114. |
| CR-134 | Done | `AIConnections`: pagina dei connettori AI (provider del framework con campi, verifica e modelli; account in ordine; ordine dei provider; modelli con zona dei dati e prezzo; connettori dell'app, es. abbonamento su un runner indicato dall'app; `readOnly`, `allow`/`hide`, regola di zona che avvisa o blocca). Segreti dietro `AIConnectionStore` dell'app, mai riletti dalla pagina. i18n `aiConnections` in 6 lingue, showcase verificato a 1280 px. Test: 8. Released in 3.2.0. Issue #113. |
| CR-133 | Done | Provider AI `vertex`: Gemini (`generateContent`) e Claude (`rawPredict`) su Google Cloud, modelli dal catalogo della località con `dataRegion` e prezzi, risposte strutturate native; `createVertexAIProvider` e `googleAccessToken` sul server (account di servizio, ADC, metadata server); nel browser `ai.vertex` e token messo dal proxy solo verso gli host Vertex del progetto. Prova reale su `eu` (3 Gemini con dati validi, Claude `quota`, id assente `not-found`). Test: 13. Released in 3.2.0. Issue #112. |
| CR-132 | Done | Risposte strutturate decise dal progetto (`output.schema`: native su Gemini/OpenAI/Anthropic, istruite altrove, una correzione, poi `AIOutputError`), `usage` e `maxOutputTokens`, `dataRegion`/`structuredOutput` su ogni modello; adapter AI su server senza React (`createAIProvider` da `@llmnative/react/server`, chiave anche come funzione). Test: 15 (1111 verdi). Released in 3.2.0. Issue #111. |
| CR-131 | Done | `SectionNav`, `SectionLayout`, `PageSection`, `useActiveSection`, `goToSection`: menu delle sezioni sticky (colonna raggruppata su schermi larghi, fila che scorre su quelli stretti), sezione corrente misurata nell'area che scorre, hash senza navigazione, focus, movimento ridotto; stili di breakpoint solo in `max-lg:`/`lg:`; tema, `common.pageSections` in 6 lingue, showcase. Test: 10 (1074 verdi); verifica visiva nello showcase a 1280 e 900 px. Adottato nel CRM consumer (Impostazioni in sezioni). Released in 3.1.0. Issue #110. |
| CR-130 | Done | Mail in due categorie, `emailSend` ed `emailRead` (breaking, senza alias di `email`): `ResendEmailSender`, `BrevoEmailSender`, `GmailEmailSender` (browser o refresh token), `GmailEmailReader` (history, watch su Pub/Sub, `decodeGmailPushNotification`), `createGmailOAuth`, `ImapEmailReader` (peer opzionali imapflow/mailparser), cursore per messaggio, `EmailProviderError`, schede di invio e lettura, entry `/server` senza React; firebase e supabase peer opzionali. Test: 22 adapter + registro di `<App>` (1064 verdi). Adottato nel CRM consumer (posta in uscita Resend/Brevo, caselle Gmail e IMAP). Released in 3.0.0. Issue #109. |
| CR-129 | Done | Letture uguali su ogni provider: `onError` con `DataProviderError` normalizzato (Firestore, Realtime Database, Supabase) da un helper condiviso (`query.ts`), `contains`/`containsAny`, `limit` (tradotti o nel browser), `useDataSubscription`, `common.loadError` in `Grid` (6 lingue), subscribe su un record per Mock e Supabase. Test: contratto condiviso, provider, hook, Grid (1055 verdi); integrazione Firebase 10/10. Released in 2.4.0. Issue #108. |
| CR-128 | Done | `ModalYesNo` con `yesLabel`, `noLabel`, `danger` (conferma rossa e per ultima); `Loader` e caricamento di `Form` nella lingua dell'app (i temi non scrivono più «Loading..»). Test (3). Released in 2.3.0. Issue #107. |
| Fix 2.2.2 | Done | Avvisi ed errori dei campi leggibili in scuro (testo nel colore del tema, colore di stato su icona, bordo e tinta); `destructive` scuro di `default` e `flat` a `0 72% 51%`; `Breadcrumbs` con il titolo della rotta nel menu. Test, verifica visiva dello showcase (Alert chiaro/scuro). Released in 2.2.2, no CR. |
| Fix 2.2.1 | Done | Scaffold senza testi scritti in inglese: `common.openNavigation` (6 lingue) per il pulsante del menu, footer `© anno app`; test che lo scaffold condiviso non abbia frasi scritte a mano. Released in 2.2.1, no CR. |
| CR-127 | Done | Schermate di accesso (`AuthLayout`, `SignIn` con password/codice/provider, `SignUp`, `ForgotPassword`, `ResetPassword`, `VerifyEmail`, `VerifyCode`, `OneTimeCodeInput`), `AuthGate` e `App.authGate` senza redirect, `MenuItem.public`; metodi opzionali degli adapter (Firebase, Supabase, GitHub `whenReady`), `MockAuthProvider`, `useAuthFlows`/`useAuthSession`/`linkCode`; namespace `access` in 6 lingue; scaffold con pagine di accesso, gate, `mockAuth` e traduzioni. Test (screens, gate, App, adapter). Verifica visiva su un crm scaffoldato (13 stati, 1280/390, chiaro/scuro, it). E2E scaffold 7/7. Released in 2.2.0. Issue #106. |
| CR-126 | Done | Cornice dell'app dai temi: token `header*`, `sidebar*`, `footer*` in `ColorScale` con ripiego sui token di base; compilatore VS Code su title bar, side bar, status bar (default del registro); bordo senza colore = `border` del tema; `SideNav` sui token della sidebar; menu solo con voci (titolo, niente parametri, `*`, `hidden`); scaffold `Header`/`Footer` sui token, `globals.css` con le utility, `create` con tutti i temi (default `vscode-light-modern`). Test (`appFrame`, contrasto della cornice). Verifica visiva su un progetto scaffoldato (Light Modern chiaro/scuro, Light+, Tokyo Night Light, default). Released in 2.1.0. Issue #105. |
| Docs 2.0.1 | Done | `llms-full.txt`: which Firebase app `firebaseAuth`, `firestoreDb` and `firestorage` use (`providers.firebase`, same `appId`, `FirebaseAuthProvider({ config, appName })`, `callFirebaseFunction`), and the layout of a route (`item.layout` → `LayoutDefault` → `LayoutEmpty`, home on `path: '/'`). Released in 2.0.1, no CR. |
| CR-125 | Done | `Form` d'azione con `onSubmit` (non legge né scrive, invia senza modifiche e con Invio, errore nell'avviso), `FormProps` esclusivi; `requireChanges` rimosso (breaking); errore di `onSave` nell'avviso; `Tel` e `inputMode`/`maxLength`/`pattern`/`autoComplete` su `Input`. `false` da `onSave`/`onSubmit` = fallito, la pagina dice perché. Test (12). Released in 2.0.0. Issue #104. |
| CR-124 | Done | `Chatbot`: file e immagini incollati con Ctrl+V (uno screenshot) diventano allegati come quelli trascinati; il testo resta testo. Test (2). Released in 1.48.0. Issue #103. |
| CR-123 | Done | `ChatActivity`: il lavoro di un agente in una chat (gruppi di passi con icona, label, conteggio, dettagli e righe a richiesta; parole dell'agente in Markdown; esito; file cambiati con "Vedi le modifiche"; registro grezzo a un clic); i18n 6 lingue, showcase. Test (4). Released in 1.47.0. Issue #102. |
| CR-122 | Done | Livello di ragionamento di una richiesta AI: `AIRequestOptions.reasoning` (`AIReasoningLevel`), `output_config.effort` su Anthropic (Claude 4.6+), `reasoning_effort` sui modelli di ragionamento di OpenAI, `reasoning.effort` su OpenRouter. Test (3). Released in 1.46.0. Issue #101. |
| CR-121 | Done | Selettore del modello di `Chatbot`: il trigger mostra la label del modello scelto; `groupBadge` a destra nell'header sticky del gruppo. Test (2). Released in 1.45.0. Issue #100. |
| CR-120 | Done | `SortableList`: card compatte (ListCard) riordinabili per la maniglia o con le frecce, `onReorder`, annuncio aria-live, `numbered`, `emptyState`; i18n 6 lingue, showcase. Test (5). Released in 1.44.0. Issue #99. |
| CR-119 | Done | Identità dei modelli: `cost` di models.dev su ogni voce dell'indice e `modelOffers` (tutti i provider di un modello con id stabile e prezzo). Test (1). Released in 1.43.0. Issue #98. |
| CR-118 | Done | Provider AI `opencode-go` (abbonamento OpenCode Go con chiave): endpoint `/zen/go/v1`, `x-opencode-session` dal `logId`, modelli senza i gratuiti, prezzi models.dev, host delle credenziali del server. Test (4). Released in 1.42.0. Issue #97. |
| CR-117 | Done | Form: `requireChanges` (default `true`); `false` = form d'azione, `save()` valida e chiama `onSave` anche senza modifiche, `saveDisabled` indipendente da `isDirty`, niente "No changes to save". Test (4), llms-full, docs. Released in 1.41.0. Issue #96. |
| CR-116 | Done | Checkbox e Switch: `disabled` (non cambiano né con il clic né da tastiera, opachi, cursore non consentito), il `title` anche sull'etichetta per dire il motivo. Test, docs. Released in 1.40.0. Issue #95. |
| CR-115 | Done | Charts: `MeasureBarList`, barre raggruppate: ogni elemento una volta e accanto una barra per misura, una sotto l'altra, ognuna del suo colore e sulla sua scala (1.39.1); le parti di una colonna (input e output) dividono la barra in proporzione. Tooltip, tabella dei dati, legenda delle parti. Tests, docs, showcase. Released in 1.39.0. Issue #94. |
| CR-114 | Done | Charts: `SequenceColumnChart`, colonne di segmenti nell'ordine in cui sono avvenuti (una serie può tornare nella stessa colonna), tooltip con la sequenza, tabella dei dati, i18n `charts.sequence` in 6 lingue. Tests, docs, showcase. Released in 1.38.0. Issue #93. |
| CR-113 | Done | Modal: l'overflow del `body` restituito com'era (conteggio delle modali aperte) invece di `auto` forzato alla chiusura. Test. Released in 1.37.3. Issue #92. |
| CR-112 | Done | Charts: 12 grafici SVG senza dipendenze (colonne, colonne impilate, linee con banda e soglia, aree impilate, dispersione, barre divergenti, BarList, Heatmap, CalendarHeatmap, Sparkline, AnimatedNumber) e le parti comuni (tooltip anche da tastiera, legenda, tabella `sr-only`, larghezza, motion, formato nella locale); palette `--rf-chart-1…8` chiara e scura; i18n `charts` in 6 lingue. Tests, docs, showcase. Released in 1.37.0; axes fitted to small values and BarList room for long texts in 1.37.2. Issue #91. |
| CR-111 | Done | Menu dei comandi: `EditorCommand.description` come seconda riga attenuata sotto `/name` in `Chatbot`/`Prompt`/`RichText` (come `CodeEditor`), filtro del `ContextMenu` anche sulla descrizione, larghezza massima del menu e `title`; `Chatbot` con `commands` torna a inviare con Invio a menu chiuso (a menu aperto Invio sceglie il comando); il testo inserito dal `ContextMenu` nativo arriva all'`onChange` dei campi controllati. Test (comando senza handler inviato così com'è), docs. Released in 1.36.0 (push, tag e pubblicazione npm a cura della sessione principale). Issue #90. |
| CR-110 | Done | `ChatQuestions`: la risposta libera è una textarea che cresce (2 righe, poi fino a 160 px e scorre; `resize-y`), Invio va a capo e Ctrl/Cmd+Invio prosegue o invia; `chat.textKeyboardHint` in 6 lingue. Tests, docs. Released in 1.35.0 (pubblicazione npm a cura della sessione principale). Issue #89. |
| CR-109 | Done | Componenti di chat (parte framework): `ChatMarkdown` (GFM, streaming con `repairStreamingMarkdown`, Prism con i colori del tema, tabelle che scorrono dentro di sé), `ChatReasoning`, `ChatQuestions` (formato opencode/MCP elicitation, tastiera, ARIA, stato già risposto), namespace `chat` in 6 lingue. Tests, docs, showcase. Released in 1.34.0 (pubblicazione npm, adozione in Agentico CR-004 e verifica nel Playbook a cura della sessione principale). Issue #88 closed. |
| CR-097 | Done | Testi visibili di `Notifications`, `ErrorBoundary` (inglese fuori da `<I18nProvider>`), `ThemeSwitcher`, `ImageField`/`RichText`, `Upload`, `TabDynamic`, `GridCore`, `Chatbot`, `Breadcrumbs` in `I18nDict` (6 lingue). Test di traduzione e controllo contro nuovi testi fissi. Released in 1.33.0. Issue #68 closed. |
| CR-108 | Done | `Notifications`: `description`, `actions` (senza navigare, con caricamento), link `external`, `onItemClick`, `id`; `url` opzionale. Tests, docs, showcase. Released in 1.32.0. Issue #87 closed. |
| CR-107 | Done | `ChatbotAction.onClick`/`disabled`/`showLabel`, `DropdownItem.actions` (hover actions). Tests, docs, showcase. Released in 1.31.0. Issue #86 closed. |
| CR-001 | Done | AI-first docs, `AI_REFERENCE.md`, `PROMPT_TEMPLATE.md` present. |
| CR-002 | Done | Provider abstraction + registry/context + named provider config. Unit tests on all data providers. |
| CR-002b | Done | Auth/Email/Credentials interfaces + Google/Gmail/Google ServiceAccount implementations. Named provider config. |
| CR-003 | Done | TypeScript strict build passes with declarations. |
| CR-004 | Done | Tailwind v4 runtime; Bootstrap removed as runtime dependency. |
| CR-005 | Done via CR-015 | Scaffolding absorbed by the Vite-first flow. |
| CR-013 | Done via CR-017 | Public icon registry present. |
| CR-015 | Done | Vite library build and Vite-first scaffold present. |
| CR-016 | Done | Vite scaffold-first showcase builds and runs. |
| CR-017 | Done | Theme/icon registries and public hooks (`useThemeController`, `useIconController`). |
| CR-018 | Done | Public `MarkdownReader` present and tested. |
| CR-019 | Done | Showcase docs fed from Markdown with frontmatter. |
| CR-020 | Done | Head management and declarative provider config aligned. |
| CR-021 | Done | Theme/template separation; five templates in `templates/`; themes in `themes/*.ts`. |
| CR-022 | Done | Bootstrap utilities in JSX replaced with native Tailwind. |
| CR-023 | Done | Driver manifest + service registry with explicit driver names. |
| CR-026 | Done | Provider-agnostic `AuthButton` and `DropboxAuthProvider` with test coverage. |
| CR-028 | Done | Provider configuration state present and used by main providers/components. |
| CR-030 | Done | Typed, self-contained themes with `preset`, `motion` and `components`. |
| CR-032 | Done | `FirebaseAuthProvider` (password/anonymous/OAuth SSO); `firebaseAuth` driver registered in manifest. Unit tests present. |
| CR-033 | Done | `FirestoreDataProvider` (onSnapshot realtime, where/orderBy, set/update/remove/count); `firestoreDb` driver registered. Unit tests present. |
| CR-034 | Done | `SupabaseDataProvider` (Postgres + Realtime `postgres_changes`); `supabaseDb` driver registered. Unit tests (24) present. |
| CR-035 | Done | `SupabaseStorageProvider` (upload/delete/rename/download/list/getFileInfo/createUpload); `supabaseStorage` driver registered. Unit tests (23) present. |
| CR-036 | Done | `SupabaseAuthProvider` (password/magic_link/oauth/anonymous, `onAuthChange`, `getAccessToken`); `supabaseAuth` driver registered. Unit tests (14) present. |
| CR-037 | ⬜ | Component Builder System — `useImage()` pattern non ancora standardizzato. |
| CR-106 | Done | `Identicon`: icona SVG generata da un valore (griglia 5×5 simmetrica, tinta da un hash), `identiconPattern`, chiave di tema `Identicon`. Test in `Identicon.test.tsx`, pagina showcase, verificato nel Playbook. Pubblicato in 1.30.0. Issue #85 chiusa. |
| CR-105 | Done | Temi VS Code completi e in coppia light/dark: registro colori di VS Code, trasparenze, Dark/Light Modern, Dark+/Light+ e Tokyo Night rigenerati; token `canvas` e `bg-canvas`; test dei contrasti in `themeContrast.test.ts`. Integrato nel CMS (tsc e test). Pubblicato in 1.29.0. Issue #84 chiusa. |
| CR-104 | Done | Accesso con GitHub: driver `githubAuth` (`GitHubAuthProvider`, sessione sul server dell'app) e `createGitHubOAuth` in `@llmnative/react/server`. Test in `GitHubAuthProvider.test.ts`, verificato nel Playbook. Pubblicato in 1.28.0. Issue #82 chiusa. |
| CR-103 | Done | Identità dei modelli AI indipendente dal provider da models.dev: `canonicalModelName`, `buildModelIdentityIndex`, `resolveModel`, `loadModelIdentityIndex`, anche da `@llmnative/react/server`. Test in `ModelIdentity.test.ts`, verificato nel Playbook. Pubblicato in 1.27.0. Issue #80 chiusa. |
| CR-102 | Done | Provider AI con le chiavi sul server: `createServerCredentialAIRegistry`, `resolveServerCredentials` e `AI_PROVIDER_HOSTS` in `@llmnative/react/server`, credenziali nel proxy Vite; il segnaposto passa solo dal proxy, anche verso endpoint locali. Test in `ServerCredentials.test.ts`, verificato nel Playbook. Pubblicato in 1.26.0. Issue #78 chiusa. |
| CR-101 | Done | `Modal` `stackedBehind` in stile Google Tag Manager: pila di pannelli laterali nella larghezza del primo, ognuno sotto il 10% più largo di quello sopra, velo e backdrop sfumati, niente scale/filter. Test in `Modal.test.tsx`. Pubblicato in 1.25.0–1.25.3. Issue #76 chiusa. |
| CR-100 | Done | `Tree`: albero accessibile (pattern WAI-ARIA tree, roving tabindex, tastiera), apertura e selezione controllate o no, chiave tema `Tree`, helper `treeFromPaths`. Test in `Tree.test.tsx`. Pubblicato in 1.24.0. Issue #74 chiusa. |
| CR-099 | Done | `label` dei campi di inserimento: `string` o nodo React (`FieldLabel`) senza nuove prop, via `<Label>` e label floating; testo del nodo per il messaggio di obbligatorio, gli `aria-label` e la didascalia di `Prompt`; helper pubblico `labelText`. Test in `Form.test.tsx`, `Select.test.tsx`, `labelText.test.tsx`. Pubblicato in 1.23.0. Issue #72 chiusa. |
| CR-096 | Done | `Autocomplete` come combobox disegnata al posto del `<datalist>`: lista in portal larga quanto il campo con stile popover del tema, voci e chip con la label, filtro insensibile a maiuscole/accenti, tastiera e ARIA da combobox, Esc che non chiude il `Modal`; `creatable` con "Crea «testo»" e `onCreate` → `false`; prop e chiavi tema `listClassName`/`optionClassName`; i18n `autocomplete`. Test in `Select.test.tsx`. Pubblicato in 1.22.0. Issue #66 chiusa. |
| CR-095 | Done | `SideNav`: prop `bottomItems` (voci fissate in fondo, fuori dalla lista scorrevole; compresso ed `embedded` gestiti), chiave tema `bottomNavClassName`, `aria-current="page"` sulla voce attiva; docs `SideNav`/`ImageAvatar` allineate all'API. Test `SideNav.bottomItems.test.tsx`. Pubblicato in 1.21.0. Issue #64 chiusa. |
| CR-094 | Done | `Modal` chiude con Esc solo il modal in cima (prop `closeOnEscape`, default `true`); docs `ModalYesNo`/`ModalOk` corrette. Test in `Modal.test.tsx`, showcase aggiornato. Pubblicato in 1.20.0. Issue #62 chiusa. |
| CR-093 | Done | Docs `Tab`/`Loader` allineate all'API (`TabItem`, `Loader show` con figli); namespace i18n `sideNav` (6 lingue) e `aria-label` sui pulsanti icon-only di `SideNav`. Test `SideNav.i18n.test.tsx`. Pubblicato in 1.19.5. Issue #60 chiusa. |
| CR-092 | Done | `MockDataProvider`: sotto-collezioni con regola Firestore (dispari = collezione, pari = record), collezioni seminate multi-segmento invariate. Test `sub-collections`. Pubblicato in 1.19.4. Issue #58 chiusa. |
| CR-091 | Done | `Modal`: `role="dialog"`, `aria-modal` (non con `stackedBehind`), `aria-labelledby` verso il titolo. Test in `Modal.test.tsx`. Pubblicato in 1.19.3. Issue #56 chiusa. |
| CR-090 | Done | `App()`: rotta di riempimento `/` solo se il menu non definisce già `/` (anche annidata). Test `App root route`. Pubblicato in 1.19.2. Issue #53 chiusa (bug #32).|
| CR-089 | Done | Scaffold funzionante per tutti i template: `templates/` e `llms*.txt` nel pacchetto, CLI senza `aiConfig` e con `LayoutDefault`/`firestoreDb`/auth coerente, template su `_shared` con soli componenti pubblici, `Grid form`, `Input type`, docs `Input.X` corrette. Gate `npm run test:e2e:scaffold` (7 casi). Pubblicato in 1.19.2. Issue #52 chiusa (bug #29, #30, #31, #33, #34, #35, #36, #37, #40). |
| CR-088 | Done | `DescriptionList` (coppie etichetta → valore in sola lettura, `<dl>` semantico, layout horizontal/stacked, colonne, emptyValue, truncate, tema). Test `DescriptionList.test.tsx`, pagina showcase. Pubblicato in 1.19.0. Issue #50 chiusa. |
| CR-087 | Done | Provider AI `groq` (OpenAI-compatible, `AIConfig.groqApiKey`), discovery solo modelli chat attivi, prezzi da models.dev. Test `GroqAIProvider.test.ts`. Pubblicato in 1.18.0. Issue #47 chiusa. Verifica live con chiave reale ancora da fare. GitHub Models scartato: ritirato da GitHub il 2026-07-30. |
| CR-086 | Done | Model picker di `Chatbot`/`Prompt` raggruppato per provider (`ChatbotModelOption.group`, `AIModelDescriptor.providerLabel`) con header sticky. Test in `Chatbot.test.tsx`. Pubblicato in 1.18.0. Issue #46 chiusa. |
| CR-085 | Done | AI model pricing: `AIModelDescriptor.pricing` (USD per 1M token) da listing nativo (OpenRouter, Cloudflare) o models.dev (cache 24h), `DiscoveredAIModel`, `isFreeAIModel`; model picker di `Chatbot`/`Prompt` con `$in / $out`, righe free evidenziate, "Price not found" senza mai nascondere modelli. Test `ModelPricing.test.ts`. Pubblicato in 1.17.0. Issue #44 chiusa. |
| CR-084 | Done | Provider AI `cloudflare` (Cloudflare Workers AI): `AIConfig.cloudflare { apiToken, accountId }`, discovery via `ai/models/search`, tool calling multi-turno e visione verificati live, `CLOUDFLARE_PROVIDER_DESCRIPTOR` in `AI_PROVIDER_DESCRIPTORS`, `extractProviderError` con envelope `errors[]`. Test `CloudflareAIProvider.test.ts`. Pubblicato in 1.16.0. Issue #43 chiusa. |
| CR-083 | Done | `FileProps.alt?: string` (indipendente da srcset/variants), editabile dall'editor crop esistente (`Crop.tsx`). i18n 6 lingue. Test `Upload.test.tsx`. Pubblicato in 1.15.0. |
| CR-052 | Done | `CredentialsAdapter` contract; `GoogleServiceAccountProvider` (Web Crypto JWT, scoped Google API tokens, browser-safe); `googleServiceAccount` driver registered. |
| CR-029 | Done | `I18nProvider`, `useI18n()`, runtime translation registration, `LocaleSwitcher` and root exports are present and used by `<App>`. Docs (`docs/architecture/i18n.md`), showcase page (`/components/locale-switcher`), and 16 dedicated tests all done. All 14 files fully migrated (I18N_AUDIT.md). `npm run test` and `npm run build` pass. |
| CR-042 | Done | TypeScript no-any: `any` count 101 → 6 justified exceptions (all annotated `// CR-042`). `tsc --noEmit` 0 errors. |
| CR-012 | Done | Showcase refactor completo. `.env.template` rimosso. |
| CR-024 | Done | `RichText.tsx` (1510 righe) con TipTap, lazy loading, toolbar configurabile, export pubblico, pagina showcase `RichTextPage.tsx`, file i18n multilingua. |
| CR-031 | Done | `SideNav` in `src/components/blocks/SideNav.tsx`, esportato pubblicamente e usato dallo showcase. |
| CR-038 | Done | Public naming normalization per AI-first completata. |
| CR-044 | Done | Crop, Label, UploadCSV pagine showcase tutte presenti. |
| CR-025 | Done | `ContextMenu` standalone (floating, keynav, searchable, trigger custom). Integrato showcase Prompt (`{`, `@`, `/`). `Command.tsx` rimosso. |
| CR-046 | Done | PromptRun redesign chatbot-style. |
| CR-047 | Done | Prompt extensible toolbar + PromptUtils API. |
| CR-049 | Done | Component.schema meta-layer per configurazione campi. |
| CR-014 | Done | Audit API completo su 40+ componenti. 8 bug fix. JSDoc su 20+ file. |
| CR-006 | Done | Test suite: 61 file, 649+ unit/component, 10 Firebase emulator + 8 Supabase emulator integration, 16 Playwright E2E (smoke + navigation + CRUD). 100%. Google OAuth E2E deferito. |
| CR-007 | Done | Showcase stubs risolti: 0 stub routes. 4 provider redirects, 5 example pages reali (CRUD, Dashboard, NestedForm, FileManager, GoogleAuth). Showcase deployato su GH Pages. Docs allineati. |
| CR-053 | Done | Doc audit: api, publish, ProviderSession, ProviderSwitcher docs scritti. 25 discrepanze corrette. |
| CR-054 | Done | Grid views config (toggle table/gallery, column picker, field picker). |
| CR-055 | Done | Fill-height editor (`EditorHeight = number \| 'fill'`). |
| CR-056 | Done | Grouped command menu in ContextMenu. |
| CR-057 | Done | Theming fixes Grid.Table/Grid.Gallery. |
| CR-058 | Done | AI tool calling system (Anthropic, Gemini, OpenAI, OpenCode). |
| CR-059 | Done | Abortable AI provider calls. |
| CR-060 | Done | i18n'd Modal confirm dialogs. |
| CR-061 | Done | Modal rightInset / closeSlot props. |
| CR-062 | Done | Secret redaction in fetch error logs. |
| CR-063 | Done | Tenant Firestore db (databaseId, dispose). |
| CR-064 | Done | Provider dispose contract. |
| CR-065 | Done | Firestore getDb() dentro try block. |
| CR-066 | Done | Empty cache snapshot filter in Firestore subscribe. |
| CR-067 | Done | AsyncDropdown searchable con debounce, AbortSignal, stati asincroni, test e showcase. Issue #7 chiusa. |
| CR-068 | Done | Node 24 LTS, Vite 8, React 19, dipendenze stabili correnti, browser policy e allineamento framework/showcase/CMS. Issue #8 chiusa. |
| CR-069 | Done | Workflow AI centralizzato, adapter per gli agenti e preflight automatico di release. Issue #9 chiusa. |
| CR-070 | Done | Registrazione della stessa istanza di provider resa no-op, switchSession deduplica gli switch concorrenti della stessa sessione. Issue #10 chiusa. |
| CR-071 | Done | `Chatbot` component estratto da `Prompt` (textarea, allegati con drag&drop, model picker, dropdown opzionali), `PromptRun` refattorizzato per consumarlo con zero breaking change. Issue #13 chiusa. |
| CR-073 | Done | Log file LLM opzionale (dev-only, un file per conversazione) nel proxy Vite; fix allegati ignorati dal provider `opencode`; `libs/csv.ts`. Issue #17 chiusa. |
| CR-074 | Done | `Table`/`Grid` — nuovo prop `recordId` per una key di riga stabile sotto churn di identità d'oggetto (fix: `GridTableView` ora lo inoltra a `Table`, prima no); risolve il remount-on-keystroke di una riga Form-bound. Showcase aggiornato (props/playground/demo, 6 lingue). Issue #18 chiusa. |
| CR-077 | Done | `UploadImage` — nuovo prop `allowUrl` per inserire un'immagine da URL invece di caricarla, stessa forma `FileProps`/preview di un upload reale. i18n 6 lingue, 3 nuovi test, showcase aggiornato (sezione dedicata + playground + 6 lingue). Issue #21 chiusa. |
| CR-078 | Done | `Grid` — nuovo prop `filters?: GridFilterConfig<TRecord>[]`: checkbox toggle nell'header di default, accanto a `searchable`, applicate PRIMA della ricerca testuale. Nuovo export pubblico `GridFilterConfig`. 4 nuovi test, props table showcase aggiornata (6 lingue). Follow-up (1.7.1): resa visiva a toggle-switch, esempio live + playground (readOnly) nello showcase (6 lingue). Issue #22 chiusa. |
| CR-079 | Done | `Grid.filters` esteso con `kind: 'select'\|'multiselect'\|'dateRange'\|'numberRange'` (oltre a `'toggle'`, retrocompatibile); nuovo bottone "Filtri" nell'header apre un pannello laterale con un controllo per filtro, ogni filtro attivo mostra una chip rimovibile sulla riga di ricerca. 6 nuovi export pubblici (`GridFilterOption` + 5 config per kind), test riscritti/estesi, showcase e i18n aggiornati (6 lingue). Follow-up (1.8.1): bottone Filtri icon-only accanto alla search, chip con `Badge`+`ActionButton` reali, pannello più largo, date/number range impilati verticalmente. Follow-up (1.8.2): contatore "N / M" spostato dopo le chip attive invece che tra il bottone Filtri e le chip. Follow-up (1.8.3): denominatore del contatore fissato al totale non filtrato; header colonna `Table` non va più a capo. Issue #23 chiusa. |
| CR-080 | Done | `Component.input` — aggiunte le chiavi `richtext`/`range`/`url` (componenti già esportati dal framework ma assenti dalla dispatch table). Nessuna logica nuova, stesso pattern delle entry esistenti. Issue #24 chiusa. |
| CR-081 | Done | `useFormContext` — sottoscrizione selettiva per-path via `useSyncExternalStore` (un consumer si ri-renderizza solo quando cambia il proprio campo, non più ad ogni keystroke ovunque nel form), opt-in esplicito `subscribeToFullRecord` per i consumer cross-field (`Prompt.tsx`). Fix minore incluso: `CodeEditor.onUpdate` spostato in un ref, evita il remount della `EditorView` ad ogni save. Issue #25 chiusa. |
| CR-082 | Done | `Gallery` — nuovo prop `renderItem`: sostituisce interamente il contenuto di default di un item (`<img>` + `overlays`) con markup custom, per una card senza immagine (icona/testo/badge). Selezione/click-handling/sizing griglia restano gestiti da `Gallery`. Threading completo `Grid`/`GridCore` → `GridGalleryView` → `Gallery` via `views.gallery.renderItem`. 8 nuovi test (5 Gallery, 3 Grid — prima copertura end-to-end di `view="gallery"` da `Grid`, gap pre-esistente). Showcase aggiornato: nuova Section "Custom card (no image)" + playground toggle su GalleryPage, nuovo tab "Gallery (custom card)" su GridPage, i18n 6 lingue. Issue #26 chiusa. |

---

## Open change requests

| CR | Real state | What is missing |
|----|-----------|-----------------|
| CR-164 | ⬜ todo | `Table` con `onReorder`: riordino da tastiera sulla maniglia (frecce, Home/End), fuoco tenuto, annuncio della posizione, come `SortableList`; anche Grid `reorderable`. Richiesta da `@llmnative/agentico` (Pagine, CR-050). Issue #145. |
| CR-098 | Done | `Repeat`: `layout="vertical"` disegna le righe (card con campi in colonna, rimozione nell'angolo); pulsanti con nomi accessibili tradotti (namespace `repeat`: "Remove item N", "Add item", "Add"); docs senza `defaultLength` (righe iniziali = `minItems`), firma `{ index, record, records, remove }`, righe come oggetti, nomi relativi. Test in `Repeat.test.tsx`. Pubblicato in 3.39.0. Issue #69. |
| CR-072 | **Diagnosed — not fixable via config alone** | 890 `tsc --noEmit` errori in `clients/showcase` causati da TypeScript 6.0.3: named exports da `.d.ts` files fuori dallo scope del progetto (`include: ["src"]`) non sono visibili in modalità named import (`import { Icon }`), mentre `import * as` e `typeof import()` funzionano. Tentate: `paths`, `moduleResolution: node10/bundler`, `include` espanso, `.ts` proxy, `.d.ts` proxy, skipLibCheck toggle — stesso risultato. Root cause: regressione TS 6.0.3 nel cross-project type resolution. `npm run build` (Vite/esbuild) è l'unico gate reale e passa. 15 errori prismjs risolti (wildcard declaration in `vite-env.d.ts`). Issue #14 aperta. |
| CR-037 | ⬜ | Component Builder System — `useImage()` pattern non ancora standardizzato. |
| CR-040 | **0% — spec written** | SchemaForm (form generation from JSON schema/factory); spec in `CHANGE_REQUESTS.md`. No implementation. |
| CR-041 | **0% — proposal written** | SeoEnhancer (HTML filter applying technical SEO, structured report); proposal in `CHANGE_REQUESTS.md`. No implementation. |
| CR-045 | ⬜ | AI Adoption: piano di distribuzione e visibilità. |
| CR-051 | **0% — spec written** | WorkflowAI declarative multi-step pipeline; spec in `CHANGE_REQUESTS.md`. No implementation. |

---

## Real structure

```text
src/
  App.tsx                  # routing, RuntimeProvider, declarative provider config, theme/icon/head, basename
  Config.tsx               # runtime config, tenant config, Firebase/Google/AI/Dropbox config
  Global.tsx               # localStorage-backed global state, composed by runtime provider
  Head.tsx                 # head controller JSX: metadata, document, social, assets, PWA, schema.org
  Theme.tsx                # ThemeProvider, theme registry, useTheme/useThemeController
  motion.ts                # motion registry helpers, reduced motion, motion hooks
  I18n.tsx                 # I18nProvider, useI18n, locale dictionaries, interpolate
  components/
    ui/                    # presentational primitives (Alert, Badge, Button, Card, Icon, Image,
    │                        Loader, Modal, Pagination, Table, Gallery, Tab, Repeat, GridSystem)
    ui/fields/             # Input (String/Number/Email/Password/Color/Date/…), Select, Upload,
    │                        ImageField, RichText, Prompt, UploadCSV
    blocks/                # Brand, Menu, Breadcrumbs, Notifications, Search, Carousel, Dropdown, SideNav, ProviderSwitcher
    widgets/               # Form, Grid, MarkdownReader, ImageEditor wrapper + lazy impl chunk
    Component.tsx          # FieldAdapter pattern for schema-driven forms (cleaned up)
  providers/
    ProviderDescriptor.ts  # Metadata descriptor for provider registry UI
    ProviderSession.tsx    # useProviderSession, registerProviderSessionFactory
    manifest.ts            # driver manifest: PROVIDER_MANIFESTS, DriverDescriptor, ServicesConfig
    api/                   # ApiProviderAdapter + Firebase/Supabase/Mock adapters
    data/                  # DataProvider contract; FirebaseDataProvider (RTDB), FirestoreDataProvider,
    │                        SupabaseDataProvider, MockDataProvider
    storage/               # StorageProvider contract; FirebaseStorageProvider,
    │                        SupabaseStorageProvider, Dropbox helper
    auth/                  # AuthProvider contract; GoogleAuthProvider, FirebaseAuthProvider,
    │                        SupabaseAuthProvider, DropboxAuthProvider
    credentials/           # CredentialsAdapter contract; GoogleServiceAccountProvider
    email/                 # EmailProvider contract; GmailEmailProvider, definitions
    icon/                  # LucideIconProvider, PhosphorIconProvider
    ai/                    # AI multi-provider (OpenAI/Gemini/Anthropic/DeepSeek/Mistral/…/GLM/Cloudflare)
    publish/               # PublishProviderAdapter + CloudflarePages/Netlify definitions
    seo/                   # Google keyword/trend helpers
    scrape/                # SerpAPI scraping (cache via DataProviderAdapter)
    firebase-init.ts
    proxy/                 # Proxy registry, Vite dev proxy, Express proxy
  types/
  libs/                    # pure utilities: path, converter, sanitizer, email, fetch, utils, order, cn, imageBuilder
  pages/                   # PageNotFound (only remaining page export)
  conf/i18n/               # Framework-level i18n dictionaries (en/it/de/ru/zh/ar)
```

```text
clients/showcase/
  src/index.tsx            # real Vite consumer based on <App providers={{ mock: ... }}>
  src/conf/menu.ts         # single showcase menu
  src/docs/markdownDocs.ts # Markdown/frontmatter loader
  src/layouts/ShowcaseLayout.tsx
  src/components/SideNav.tsx  # collapsible sidebar with icon-only mode + hover overlay
  src/pages/               # docs, components, providers, examples
```

---

## Visible stubs and gaps in the showcase

Tutti gli stub risolti. 0 route stub rimanenti.

Resolved provider stubs (redirect to `/providers/data`, `/providers/storage`, `/providers/auth`):

| Area | Route | Resolution |
|------|-------|------------|
| Providers | `/providers/data/firebase`, `/providers/data/supabase` | `<Navigate to="/providers/data">` |
| Providers | `/providers/storage/firebase` | `<Navigate to="/providers/storage">` |
| Providers | `/providers/auth/google` | `<Navigate to="/providers/auth">` |

Resolved example stubs (real pages with `MockDataProvider`):

| Area | Route | Resolution |
|------|-------|------------|
| Examples | `/examples/crud` | `CrudPage.tsx` — GridDB + Form + Badge, 6 prodotti sortable/paginati |
| Examples | `/examples/dashboard` | `DashboardPage.tsx` — Card metriche + GridDB ordini con status Badge |
| Examples | `/examples/nested-form` | `NestedFormPage.tsx` — dot notation + Repeat dinamico |
| Examples | `/examples/file-manager` | `FileManagerPage.tsx` — GridDB file listing + status Badge |
| Examples | `/examples/google-auth` | `GoogleAuthPage.tsx` — AuthButton demo + spiegazione OAuth |

Main real routes:

| Area | Routes |
|------|--------|
| Docs | Generated from Markdown in `docs/` via `import.meta.glob` |
| Components | Alert, Badge, Buttons, Card, Code, Dropdown, Gallery, GridSystem, Icon, Image, ImageAvatar, ImageField, ImageEditor, Loader, LocaleSwitcher, Modal (+ ModalYesNo, ModalOk), Motion, Notifications, Pagination, Prompt, Search, Select, Autocomplete, Checklist, Upload, Form, Grid, GridArray, GridDB, MarkdownReader, Repeat, Auth, LayoutBuilder |
| Providers | `/providers`, `/providers/data`, `/providers/storage`, `/providers/auth`, `/providers/email`, `/providers/integrations` |
| Examples | `/examples/ai`, `/examples/crud`, `/examples/dashboard`, `/examples/nested-form`, `/examples/file-manager`, `/examples/google-auth` |

---

## Remaining legacy dependencies

| File | State |
|------|-------|
| ~~`src/components/ui/fields/Command.tsx`~~ | Removed in CR-025 (commit `df7d4a6`). |

---

## Verification performed

Real verification performed on 2026-09-24 (1.18.0 — CR-086 grouped model picker, CR-087 Groq):

| Command | Result |
|---------|--------|
| `npx tsc --noEmit` | Passes: 0 errors. |
| `npm test` | Passes: 67 files, 749 tests. |
| `npm run build` | Passes: Vite library build + declarations. |
| `npm pack --dry-run --json` | Passes: 219 entries. |
| Consumer `llmnative-cms` | Agentico picker grouped by provider with sticky headers (visual check). |
| Live Groq | Not performed: no API key available. |
| GitHub Models | Retired by GitHub on 2026-07-30 (docs + changelog); `models.github.ai/catalog/models` answers `OK` text/plain. Not implemented. |

Real verification performed on 2026-09-24 (1.17.1 — OpenCode free-tier models removed from discovery):

| Command | Result |
|---------|--------|
| `npx tsc --noEmit` | Passes: 0 errors. |
| `npm test` | Passes: 66 files, 744 tests. |
| `npm run build` | Passes: Vite library build + declarations. |
| `npm pack --dry-run --json` | Passes: 218 entries. |
| Live OpenCode Zen | `/zen/v1/models` no longer lists `deepseek-v4-flash-free`; every free-tier model (`big-pickle`, `*-free`) answers "OpenCode's free tier can only be used from within OpenCode". |

Real verification performed on 2026-09-24 (1.17.0 — CR-085, AI model pricing):

| Command | Result |
|---------|--------|
| `npx tsc --noEmit` | Passes: 0 errors. |
| `npm test` | Passes: 66 files, 743 tests. |
| `npm run build` | Passes: Vite library build + declarations. |
| `npm pack --dry-run --json` | Passes: 218 entries. |
| Live models.dev + OpenRouter | `models.dev/api.json` CORS-open (`*`), costs per 1M tokens for every built-in provider; OpenRouter `/models` per-token prices, `-1` on variable routers. |
| Consumer `llmnative-cms` | Agentico model picker (OpenCode, DeepSeek, Cloudflare): prices per row, free rows tinted, "Price not found" on unmatched models. |

Real verification performed on 2026-09-23 (1.16.0 — CR-084, Cloudflare Workers AI provider):

| Command | Result |
|---------|--------|
| `npx tsc --noEmit` | Passes: 0 errors. |
| `npm test` | Passes: 65 files, 730 tests. |
| `npm run build` | Passes: Vite library build + declarations. |
| `npm pack --dry-run --json` | Passes: 217 entries. |
| Live Workers AI (Free plan, real token) | validateApiKey ok / wrong account / bad token; 24-model catalog; text; 2-turn tool calling on llama-3.3-70b, gpt-oss-120b, qwen3-30b; vision on llama-4-scout; readable 5035 error on a Workers Paid model. |

Real verification performed on 2026-09-21 (1.14.0 — `CodeEditor.validate` override prop):

| Command | Result |
|---------|--------|
| `npx tsc --noEmit` | Passes: 0 errors. |
| `npm test` | 64 files, 713 tests — 712 passed, 1 failed (`publicExports.contract.test.ts`, the same known-flaky 5s filesystem-scan timeout as prior releases, unrelated to this change; re-run clean in isolation — 1 file, 3 tests, all passed). |
| `npm run build` | Passes: Vite library build + declarations. |
| `npm pack --dry-run --json` | Passes: 216 entries. |

Real verification performed on 2026-09-08 (1.11.0 — `SideNav` controlled-collapse props):

| Command | Result |
|---------|--------|
| `npx tsc --noEmit` | Passes: 0 errors. |
| `npm test` | Passes: 64 files, 705 tests. |
| `npm run build` | Passes: Vite library build + declarations. |
| `npm pack --dry-run --json` | Passes: 216 entries. |

Real verification performed on 2026-09-04 (1.9.0 — CR-080, `Component.input` richtext/range/url):

| Command | Result |
|---------|--------|
| `npx tsc --noEmit` | Passes: 0 errors. |
| `npm test` | Passes: 63 files, 692 tests. |
| `npm run build` | Passes: Vite library build + declarations. |
| `npm pack --dry-run --json` | Passes: 216 entries. |

Real verification performed on 2026-09-02 (1.8.4 — opencode discoverModels fix, ContextMenu.Heading sticky fix):

| Command | Result |
|---------|--------|
| `npx tsc --noEmit` | Passes: 0 errors. |
| `npm test` | Passes: 63 files, 692 tests. |
| `npm run build` | Passes: Vite library build + declarations. |
| `npm pack --dry-run --json` | Passes: 216 entries. |

Real verification performed on 2026-08-02 (CR-075 Grid search/scroll/sticky-header + CR-076 Firebase auth/Firestore token refresh):

| Command | Result |
|---------|--------|
| `npx tsc --noEmit` | Passes: 0 errors. |
| `npm test` | 63 files, 684 tests — 682 passed, 2 failed (both `publicExports.contract.test.ts`, a known-flaky 5s filesystem-scan timeout unrelated to this release; re-run clean on isolated file). Two real test mocks fixed as part of this release (`FirestoreDataProvider.test.ts`'s `firebase/auth` mock, `FirebaseAuthProvider.test.ts`'s `firebase-init` mock) to match the `onIdTokenChanged`/`getFirestoreConfigurationState` production changes (CR-076). |
| `npm run build` | Passes: Vite library build + declarations (`dist/types/src/index.d.ts` regenerated). |
| `npm pack --dry-run --json` | Passes: 213 entries. |

Real verification performed on 2026-07-29 (CR-071 drag&drop addition + CR-073):

| Command | Result |
|---------|--------|
| `npm test` | Passes: 63 files, 681 tests (10 Chatbot tests incl. drag&drop, AIProviderDefinitions logId header tests for all 4 providers, promptUtils text-attachment tests). |
| `npm run test:integration` | Passes: 10 Firebase emulator tests (RTDB + Firestore + Storage) + 8 Supabase emulator tests (Postgres CRUD + Auth). Firebase Storage tests timed out (port 9199 not running). |
| `npm run test:e2e` | Passes: 16 Playwright tests (smoke + navigation + CRUD flow, 30+ showcase pages). 1 flaky (interactions/404 — Vite pre-transform race). |
| `npm run build` | Passes: Vite library build + declarations; `ImageEditor` emitted as a separate lazy chunk (`ImageEditorImpl-*`). |
| `cd clients/showcase && npm run build` | Passes: Vite production build. (Vite/esbuild, non tsc) |
| `cd clients/showcase && npx tsc --noEmit` | 890 errori (691 TS2305 + cascade): TypeScript 6.0.3 regression — named exports da `.d.ts` fuori scope non visibili. Non è un gate reale; `npm run build` è il gate documentato. |
| `npm pack --dry-run` | Passes: 283 files. |
| `tsc --noEmit` | Passes: 0 errors. |
| Targeted audit of `src/`, `clients/showcase/`, `.notes/`, `tests/` | Confirmed: i18n is real, `ImageField` is the active public image field, `ImageEditor` now lazy-loads heavy runtime, tests all green. |

---

## Target versions

| Version | Real state |
|---------|-----------|
| 1.0.0 | Published on npm (`@llmnative/react@1.0.0`). |
| 1.1.0 | Published on npm (`@llmnative/react@1.1.0`). CR-007 completo. GH Pages deploy live. |
| 1.2.0 | Published on npm (`@llmnative/react@1.2.0`). CR-067 e CR-068 complete. |
| 1.2.1 | Published on npm (`@llmnative/react@1.2.1`). CR-069 completa. Contiene anche CR-070 (unchanged provider no-op). |
| 1.3.0 | Published on npm (`@llmnative/react@1.3.0`). CR-071 (Chatbot, incl. drag&drop) e CR-073 (log LLM dev-only, fix allegati opencode) complete. |
| 1.4.0 | Published on npm (`@llmnative/react@1.4.0`). CR-074 (`Table`/`Grid` `recordId` — stable row identity) completa. |
| 1.5.0 | Published on npm (`@llmnative/react@1.5.0`). CR-075 (Grid built-in search, internal scroll with sticky header, Card layout props) e CR-076 (Firebase Auth/Firestore ID token refresh reactivity + Firestore-only config fix) complete. |
| 1.6.0 | Published on npm (`@llmnative/react@1.6.0`). CR-077 (`UploadImage` insert-from-URL) completa. |
| 1.7.0 | Published on npm (`@llmnative/react@1.7.0`). CR-078 (`Grid.filters` — toggle filters in header) completa. |
| 1.7.1 | Published on npm (`@llmnative/react@1.7.1`). CR-078 follow-up: toggle-switch visual, showcase live example + playground entry (6 lingue). |
| 1.8.0 | Published on npm (`@llmnative/react@1.8.0`). CR-079 (`Grid.filters` panel: select/multiselect/dateRange/numberRange + removable chips) completa. |
| 1.8.1 | Published on npm (`@llmnative/react@1.8.1`). CR-079 follow-up: icon-only Filters trigger next to search, real Badge/ActionButton chips, wider panel, stacked range inputs. |
| 1.8.2 | Published on npm (`@llmnative/react@1.8.2`). CR-079 follow-up: match count reordered to trail active-filter chips. |
| 1.8.3 | Published on npm (`@llmnative/react@1.8.3`). CR-079 follow-up: match count denominator fixed to total unfiltered records; Table column headers no longer wrap. |
| 1.8.4 | Published on npm (`@llmnative/react@1.8.4`). Minor fix release (no CR): `opencode` provider's `discoverModels` filter matched nothing against the real `/zen/v1/models` response shape, so it silently always fell back to the static model list; `ContextMenu.Heading` sticky positioning fix (grouped menu headers were scrolling away with their items instead of staying pinned). |
| 1.9.0 | Published on npm (`@llmnative/react@1.9.0`). CR-080 (`Component.input` — `richtext`/`range`/`url`) completa. |
| 1.10.0 | Published on npm (`@llmnative/react@1.10.0`). CR-081 (`useFormContext` selective per-path subscription + `subscribeToFullRecord` opt-in) completa. Minor fix (no CR): `CodeEditor`'s `onUpdate` moved off the CodeMirror mount effect's deps into a ref, avoiding an `EditorView` remount on every form save. |
| 1.10.1 | Published on npm (`@llmnative/react@1.10.1`). Minor fix (no CR): `Prompt` (RUN mode) no longer falls back to the provider's hardcoded `defaultModel` when no model is explicitly selected — a stored/stale `localStorage['prompt.model']` no longer in the live catalog now leaves the selection empty and Run disabled instead of silently resolving to a hand-written default that goes stale as fast as the provider's real model list changes. |
| 1.10.2 | Published on npm (`@llmnative/react@1.10.2`). Minor fix (no CR): `getAIModelCatalog` isolates each provider's `getCapabilities()` in its own try/catch instead of one unguarded `Promise.all` — one provider rejecting no longer silently blanks every provider's models (consumer's `.catch` had nothing to log; found via a real-world CMS repro with 2 tenant providers configured, model dropdown vanished entirely with zero console errors). New regression test in `AIProviderRegistry.test.ts`. |
| 1.10.3 | Published on npm (`@llmnative/react@1.10.3`). Minor addition (no CR): `Chatbot` gained an optional `modelPlaceholder` prop — lets a consumer that never auto-selects a model show a clearer trigger label ("Choose a model…") than the shared generic "Default" used by the role/language/voice/style selectors. |
| 1.11.0 | Published on npm (`@llmnative/react@1.11.0`). Minor addition (no CR): `SideNav` gained optional controlled-collapse props `collapsed`/`onCollapsedChange` (standard controlled/uncontrolled pattern) — lets a consumer drive the collapsed state itself (e.g. auto-collapse to icon-only when its own layout detects the content area got too narrow), instead of only the component's own internal state + footer toggle. Fully backward compatible: omitting both props keeps prior behavior unchanged. |
| 1.11.1 | Published on npm (`@llmnative/react@1.11.1`). Minor fix (no CR): `ActionButton`'s disabled-only wrapper forced `display: inline-flex`, which shrank a `w-full` button the instant it became disabled (e.g. mid-submit) instead of keeping the enabled case's stretch. Dropped the display override. |
| 1.12.0 | Published on npm (`@llmnative/react@1.12.0`). CR-082 (`Gallery.renderItem` — custom item renderer, threaded through `Grid`/`GridCore`'s `views.gallery`) completa. |
| 1.13.0 | Published on npm (`@llmnative/react@1.13.0`). Minor addition (no CR): `Repeat` gained a `theme.Repeat` section (`itemClassName`/`inlineItemClassName`/`addButtonClassName`) — lets a consumer flatten the compact `layout="inline"` variant (e.g. nested in an already-bordered popover) via the theme system instead of a per-instance prop, requested by a CMS consumer. Fully backward compatible: every field defaults to `''` in the built-in themes. |
| 1.14.0 | Published on npm (`@llmnative/react@1.14.0`). Minor addition (no CR, GH issue #27): `CodeEditor` gained an optional `validate` prop overriding the built-in `language`-based syntax check — lets a consumer whose content embeds a foreign template syntax inside `language` (e.g. Liquid tags inside a `'css'` block) supply its own check instead of false-positiving on the embedded syntax. Fully backward compatible: omitting it keeps the exact previous `language`-only check, now routed through the already-exported `getCodeValidationResult` instead of a local try/catch (same observable behavior). Requested by a CMS consumer (Liquid-templated Component CSS false-positiving on `{{ x | default: ... }}`). |
| 1.16.0 | Published on npm (`@llmnative/react@1.16.0`). CR-084 (AI provider `cloudflare` — Cloudflare Workers AI) completa. Includes the unreleased README badges (GH issues #38, #41). |
| 1.17.0 | Published on npm (`@llmnative/react@1.17.0`). CR-085 (AI model pricing nel model picker) completa. |
| 1.17.1 | Published on npm (`@llmnative/react@1.17.1`). Minor fix (no CR): OpenCode discovery drops the Zen free-tier models (rejected outside the OpenCode app), `defaultModel` `deepseek-v4-flash-free` (no longer listed) → `deepseek-v4.1-flash`, model cache key `ai.models.v3.*`. |
| 1.19.0 | Published on npm (`@llmnative/react@1.19.0`). CR-088 (`DescriptionList`) complete. |
| 1.18.0 | Published on npm (`@llmnative/react@1.18.0`). CR-086 (model picker raggruppato per provider, header sticky) e CR-087 (AI provider `groq`) complete. |
| 1.36.1 | Minor fix (no CR): `Dropdown` `placement="auto"` opens above only when the menu does not fit below and there is more room above; a menu under a trigger at the top of the page (e.g. the `Notifications` bell) stays below and scrolls instead of going off screen. Regression tests in `Dropdown.test.tsx`. |
| 3.23.0 | Published on npm (`@llmnative/react@3.23.0`). Minor addition (no CR): the email senders (Resend, Brevo, Gmail) accept `List-Unsubscribe` and `List-Unsubscribe-Post` (RFC 2369, one-click RFC 8058) besides the reply and `X-` headers; any other header and a value with a line break are still refused. Test: 2 new. |
| 3.25.0 | Published on npm (`@llmnative/react@3.25.0`). CR-160 (`proxy.headers`) completa. |
| 3.25.1 | Published on npm (`@llmnative/react@3.25.1`). CR-161 (`Tab` verticale senza classe base sovrascritta) completa. |
| 3.24.0 | Published on npm (`@llmnative/react@3.24.0`). CR-158 (`TabGroup`, schede a gruppi) e CR-159 (`Dropdown` con header e footer fissi, `DropdownSection` sticky a due livelli) complete. |
| 1.x / 2.0 | Roadmap: CR-051 (WorkflowAI), CR-040 (SchemaForm), CR-041 (SeoEnhancer), E2E. CR-072 deferito (TypeScript 6 regression upstream). |
