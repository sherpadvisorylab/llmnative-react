# Change Requests

> Ogni CR rappresenta un'unità di lavoro autonoma con motivazione, scope e checklist.  
> Stato: `⬜ todo` · `🔄 in progress` · `✅ done` · `🚫 cancelled`  
> Ultima revisione: 2026-07-25

---

## Indice

| CR | Titolo | Priorità | Dipende da | Stato |
|----|--------|----------|-----------|-------|
| [CR-001](#cr-001--documentazione-ai-first) | Documentazione AI-first | Alta | — | ✅ |
| [CR-002](#cr-002--provider-abstraction-layer) | Provider abstraction layer | Critica | — | ✅ |
| [CR-002b](#cr-002b--authprovideradapter--emailprovideradapter-contracts) | AuthProviderAdapter + EmailProviderAdapter contracts | Alta | CR-002 | ✅ |
| [CR-003](#cr-003--typescript-strict) | TypeScript strict | Alta | — | ✅ |
| [CR-004](#cr-004--shadcnui--tailwind-css) | shadcn/ui + Tailwind CSS | Alta | CR-002 | ✅ |
| [CR-005](#cr-005--cli-update-e-scaffolding) | CLI update e scaffolding | Media | CR-002, CR-004 | ✅ |
| [CR-006](#cr-006--batterie-di-test) | Batterie di test | Alta | CR-002, CR-003 | ✅ |
| [CR-007](#cr-007--showcase-app) | Showcase app | Alta | CR-002, CR-004 | ✅ |
| [CR-008](#cr-008--tema-empty--tailwind--shadcnui) | Tema `empty` → Tailwind + shadcn/ui | Bassa | CR-004 | ✅ |
| [CR-009](#cr-009--tema-default--tailwind--shadcnui) | Tema `default` → Tailwind + shadcn/ui | Bassa | CR-004 | ✅ |
| [CR-010](#cr-010--tema-flat--tailwind--shadcnui) | Tema `flat` → Tailwind + shadcn/ui | Bassa | CR-004 | ✅ |
| [CR-011](#cr-011--tema-cyber--tailwind--shadcnui) | Tema `cyber` → Tailwind + shadcn/ui | Bassa | CR-004 | ✅ |
| [CR-021](#cr-021--use-case-templates) | Use case templates (crm, admin, inventory, project) | Media | CR-005, CR-017 | ✅ |
| [CR-012](#cr-012--showcase-refactor--react-firestrap-native) | Showcase refactor — react-firestrap native | Alta | CR-004, CR-007 | ✅ |
| [CR-013](#cr-013--icon-provider-system) | Icon provider system | Media | CR-004 | ✅ |
| [CR-014](#cr-014--raffinazione-componenti--props-e-comportamenti) | Raffinazione componenti — props e comportamenti | Media | — | ✅ done |
| [CR-015](#cr-015--vite-toolchain-framework--scaffolding) | Vite toolchain framework + scaffolding | Alta | CR-003, CR-004, CR-006 | ✅ |
| [CR-016](#cr-016--showcase-vite--scaffold-first) | Showcase Vite + scaffold-first | Alta | CR-012, CR-015 | ✅ |
| [CR-017](#cr-017--app-managed-theme--icon-registries) | App-managed theme + icon registries | Alta | CR-004, CR-013 | ✅ |
| [CR-018](#cr-018--markdownreader-component) | MarkdownReader component | Alta | CR-004, CR-017 | ✅ |
| [CR-019](#cr-019--markdown-powered-showcase-docs) | Markdown-powered showcase docs | Alta | CR-018 | ✅ |
| [CR-020](#cr-020--head-management--declarative-provider-config) | Head management + declarative provider config | Alta | CR-017, CR-019 | ✅ |
| [CR-022](#cr-022--bootstrap-utility-cleanup) | Bootstrap utility cleanup — JSX → Tailwind nativo | Media | CR-004 | ✅ |
| [CR-023](#cr-023--driver-manifest--service-registry) | Driver manifest + service registry | Alta | CR-002, CR-002b | ✅ |
| [CR-024](#cr-024--wysiwyg-editor-component) | WYSIWYG editor component (`RichText`) | Alta | CR-004, CR-014 | ✅ |
| [CR-025](#cr-025--contextmenu-con-comandi-e-mention) | ContextMenu con comandi e @mention | Alta | CR-024 | ✅ |
| [CR-026](#cr-026--authbutton-provider-agnostic--dropboxauthprovider) | AuthButton provider-agnostic + DropboxAuthProvider | Alta | CR-002b, CR-023 | ✅ |
| [CR-027](#cr-027--motion-system-e-interazioni-animate) | Motion system e interazioni animate | Media | CR-017, CR-022 | ✅ |
| [CR-028](#cr-028--stato-configurazione-provider) | Stato configurazione provider | Alta | CR-002, CR-023, CR-026 | ✅ |
| [CR-029](#cr-029--internationalization-i18n-del-framework) | Internationalization i18n del framework | Alta | CR-017, CR-019 | ✅ |
| [CR-030](#cr-030--self-contained-typed-themes) | Self-contained typed themes | Alta | CR-017, CR-027 | ✅ |
| [CR-031](#cr-031--sidebar-block-del-framework) | Sidebar block del framework (`SideNav`) | Media | CR-007, CR-017 | ✅ |
| [CR-032](#cr-032--firebaseauthprovider) | FirebaseAuthProvider (email/password + anonymous) | Alta | CR-002b, CR-023 | ✅ |
| [CR-033](#cr-033--firestoredataprovider) | FirestoreDataProvider (Cloud Firestore) | Alta | CR-002, CR-023, CR-039 | ✅ |
| [CR-034](#cr-034--supabasedataprovider-completo) | SupabaseDataProvider completo (SDK + real-time) | Alta | CR-002, CR-023 | ✅ |
| [CR-035](#cr-035--supabasestorageprovider-completo) | SupabaseStorageProvider completo (SDK) | Media | CR-002, CR-023 | ✅ |
| [CR-036](#cr-036--supabaseauthprovider) | SupabaseAuthProvider (email/password + OAuth) | Alta | CR-002b, CR-023 | ✅ |
| [CR-037](#cr-037--component-builder-system) | Component Builder System — useX() hooks per export HTML/JSON | Media | CR-007 | ⬜ |
| [CR-038](#cr-038--ai-first-naming-normalization) | AI-first naming normalization | Alta | CR-014, CR-037 | ✅ done |
| [CR-039](#cr-039--firebase-sdk-compat--modular-v9) | Firebase SDK compat → modular v9+ | Alta | CR-002, CR-023 | ✅ |
| [CR-040](#cr-040--schemaform-form-generation-da-schema-json--factory) | SchemaForm: form generation da schema JSON / factory | Alta | CR-037 | ⬜ |
| [CR-041](#cr-041--seoenhancer-filtro-seo-tecnica-su-html-generato-proposta) | SeoEnhancer: filtro SEO tecnica su HTML generato (proposta) | Media | CR-007 | ⬜ |
| [CR-042](#cr-042--typescript-no-any-eliminazione-di-tutti-gli-usi-di-any) | TypeScript no-any: eliminazione di tutti gli usi di `any` | Alta | CR-003 | ✅ done |
| [CR-043](#cr-043--token-benchmark-page-nel-showcase) | Token Benchmark page nel showcase | Media | CR-016 | ✅ done |
| [CR-044](#cr-044--showcase-pagine-mancanti-label-uploadcsv-crop-command) | Showcase pagine mancanti (Label, UploadCSV, Crop, Command) | Bassa | CR-007 | ✅ |
| [CR-045](#cr-045--ai-adoption-piano-di-distribuzione-e-visibilita) | AI Adoption: piano di distribuzione e visibilità | Alta | CR-001, CR-016 | ⬜ |
| [CR-046](#cr-046--promptrun-visual-redesign--chatbot-style) | PromptRun visual redesign — chatbot style | Alta | — | ✅ |
| [CR-047](#cr-047--prompt-extensible-toolbar-commands-attachments-actions-statusitems--promptutils-api) | Prompt extensible toolbar + PromptUtils API | Alta | CR-046 | ✅ |
| [CR-048](#cr-048--prompt-file-attachment--ai-provider-visiondocs-integration) | Prompt file attachment — AI provider vision/docs | Media | CR-047 | ✅ done |
| [CR-049](#cr-049--componentschema--meta-layer-per-configurazione-campi) | Component.schema — meta-layer configurazione campi | Alta | — | ✅ |
| [CR-050](#cr-050--contextmenu-adapter-system-proposal) | ContextMenu adapter system | Media | CR-025 | ✅ done |
| [CR-051](#cr-051--workflowai-orchestrazione-pipeline-di-prompt) | WorkflowAI: orchestrazione pipeline di prompt | Alta | CR-039 | ⬜ |
| [CR-052](#cr-052--credentialsadapter-e-googleserviceaccountprovider) | CredentialsAdapter + GoogleServiceAccountProvider | Media | CR-002 | ✅ |
| [CR-053](#cr-053--doc-audit-api-publish-providersession-providerswitcher) | Doc audit: api, publish, ProviderSession, ProviderSwitcher | Media | — | ✅ |
| [CR-054](#cr-054--grid-views-config) | Grid views config (toggle table/gallery, column picker, field picker) | Media | — | ✅ |
| [CR-055](#cr-055--fill-height-editor) | Fill-height editor (`EditorHeight = number \| 'fill'`) | Bassa | — | ✅ |
| [CR-056](#cr-056--grouped-command-context-menu) | Grouped command menu in ContextMenu | Bassa | CR-025 | ✅ |
| [CR-057](#cr-057--theming-fixes-grid-table-gallery) | Theming fixes (Grid.Table, Grid.Gallery wrapper) | Bassa | — | ✅ |
| [CR-058](#cr-058--ai-tool-calling-system) | AI tool calling system (AIToolDefinition, AIToolCall, AIToolResult) | Alta | — | ✅ |
| [CR-059](#cr-059--abortable-ai-provider-calls) | Abortable AI provider calls (AbortSignal) | Alta | — | ✅ |
| [CR-060](#cr-060--i18n-modal-confirm-dialogs) | i18n'd Modal confirm dialogs | Media | CR-029 | ✅ |
| [CR-061](#cr-061--modal-rightinset-closeslot) | Modal rightInset / closeSlot props | Media | — | ✅ |
| [CR-062](#cr-062--secret-redaction-in-fetch-logs) | Secret redaction in fetch error logs | Alta | — | ✅ |
| [CR-063](#cr-063--tenant-firestore-databaseid-dispose) | Tenant Firestore db (databaseId, dispose) | Alta | CR-033 | ✅ |
| [CR-064](#cr-064--provider-dispose-contract) | Provider dispose contract (DataProviderAdapter.dispose) | Media | CR-002 | ✅ |
| [CR-065](#cr-065--firestore-getdb-inside-try-block) | Firestore getDb() dentro try block (race condition fix) | Alta | CR-033 | ✅ |
| [CR-066](#cr-066--empty-cache-snapshot-filter-firestore) | Empty cache snapshot filter in Firestore subscribe | Media | CR-033 | ✅ |
| [CR-067](#cr-067--asyncdropdown-searchable-component) | AsyncDropdown: componente searchable con AbortSignal | Media | — | ✅ |
| [CR-068](#cr-068--modern-runtime-and-dependency-baseline) | Modern runtime and dependency baseline | Alta | — | ✅ |
| [CR-069](#cr-069--centralized-ai-change-and-release-workflow) | Centralized AI change and release workflow | Alta | — | ✅ |
| [CR-070](#cr-070--unchanged-runtime-provider-is-a-no-op) | Unchanged runtime provider is a no-op | Alta | CR-064 | ✅ |
| [CR-071](#cr-071--chatbot-componente-condiviso-estratto-da-prompt) | Chatbot — componente condiviso estratto da Prompt | Alta | CR-046, CR-047, CR-048 | ✅ |
| [CR-072](#cr-072--fix-errori-tsc---noemit-in-clientsshowcase) | Fix errori `tsc --noEmit` in `clients/showcase` | Bassa | — | ⬜ |
| [CR-073](#cr-073--dev-only-llm-requestresponse-file-logging-e-fix-allegati) | Dev-only LLM request/response file logging e fix allegati | Media | CR-069 | ✅ |
| [CR-074](#cr-074--table-recordid--identita-di-riga-stabile) | Table recordId — identità di riga stabile | Media | — | ✅ |
| [CR-077](#cr-077--uploadimage-inserimento-logoimmagine-da-url) | UploadImage — inserimento logo/immagine da URL (`allowUrl`) | Media | — | ✅ |
| [CR-078](#cr-078--grid-filtri-toggle-nellheader-filters) | Grid — filtri toggle nell'header (`filters`) | Media | — | ✅ |
| [CR-079](#cr-079--grid-pannello-filtri-selectmultiselectdaterangenumberrange-con-chip-rimovibili) | Grid — pannello filtri (select/multiselect/dateRange/numberRange) con chip rimovibili | Media | CR-078 | ✅ |
| [CR-080](#cr-080--componentinput-richtextrangeurl) | Component.input: richtext/range/url | Media | CR-049 | ✅ |
| [CR-081](#cr-081--form-sottoscrizione-selettiva-per-path) | Form: sottoscrizione selettiva per-path | Alta | — | ✅ |
| [CR-082](#cr-082--gallery-renderitem-custom-item-renderer) | Gallery: `renderItem` (custom item renderer) | Media | — | ✅ |
| [CR-083](#cr-083--uploadimage-alt-text-field-indipendente-da-srcsetvarianti) | UploadImage: alt text field (indipendente da srcset/varianti) | Media | — | ✅ |
| [CR-084](#cr-084--ai-provider-cloudflare-workers-ai) | AI provider: Cloudflare Workers AI | Media | CR-058 | ✅ |
| [CR-085](#cr-085--ai-model-pricing-prezzi-inputoutput-nel-model-picker) | AI model pricing: prezzi input/output nel model picker | Media | CR-084 | ✅ |
| [CR-086](#cr-086--model-picker-modelli-raggruppati-per-provider-con-header-sticky) | Model picker: modelli raggruppati per provider con header sticky | Media | CR-085 | ✅ |
| [CR-087](#cr-087--ai-provider-groq) | AI provider: Groq | Media | CR-085 | ✅ |
| [CR-088](#cr-088--descriptionlist-coppie-etichetta--valore-in-sola-lettura) | DescriptionList: coppie etichetta → valore in sola lettura | Media | — | ✅ |
| [CR-089](#cr-089--scaffold-pacchetto-npm-cli-e-template-allineati-allapi) | Scaffold: pacchetto npm, CLI e template allineati all'API | Alta | CR-005 | ✅ |
| [CR-090](#cr-090--app-la-rotta-di-fallback--non-copre-la-pagina-del-consumer) | App: la rotta di fallback `/` non copre la pagina del consumer | Alta | — | ✅ |
| [CR-091](#cr-091--modal-semantica-di-dialog-accessibile) | Modal: semantica di dialog accessibile | Media | — | ✅ |
| [CR-092](#cr-092--mockdataprovider-sotto-collezioni) | MockDataProvider: sotto-collezioni | Alta | — | ✅ |
| [CR-093](#cr-093--docs-tabloader-allineate-allapi-e-sidenav-internazionalizzato) | Docs Tab/Loader allineate all'API e SideNav internazionalizzato | Media | CR-029 | ✅ |
| [CR-094](#cr-094--modal-chiusura-con-esc-e-docs-modalyesnomodalok) | Modal: chiusura con Esc e docs ModalYesNo/ModalOk | Media | CR-091 | ✅ |
| [CR-095](#cr-095--sidenav-voci-fissate-in-fondo-bottomitems-docs-imageavatar) | SideNav: voci fissate in fondo (bottomItems); docs ImageAvatar | Media | CR-093 | ✅ |
| [CR-096](#cr-096--autocomplete-combobox-disegnata-al-posto-del-datalist-nativo) | Autocomplete: combobox disegnata al posto del datalist nativo | Alta | — | ✅ |
| [CR-097](#cr-097--testi-visibili-dei-componenti-traducibili-i18n) | Testi visibili dei componenti traducibili (i18n) | Media | CR-093 | ✅ |
| [CR-098](#cr-098--repeat-documentazione-allineata-al-comportamento-layout-vertical-e-accessibilità) | Repeat: documentazione allineata al comportamento, layout vertical e accessibilità | Media | — | ✅ |
| [CR-099](#cr-099--label-dei-campi-stringa-o-nodo-react) | Label dei campi: stringa o nodo React | Media | — | ✅ |
| [CR-100](#cr-100--tree-albero-di-nodi-accessibile) | Tree: albero di nodi accessibile | Media | — | ✅ |
| [CR-101](#cr-101--modal-stackedbehind-in-stile-google-tag-manager) | Modal stackedBehind in stile Google Tag Manager | Media | — | ✅ |
| [CR-102](#cr-102--provider-ai-con-le-chiavi-sul-server) | Provider AI con le chiavi sul server | Alta | — | ✅ |
| [CR-103](#cr-103--identità-dei-modelli-ai-indipendente-dal-provider) | Identità dei modelli AI indipendente dal provider | Media | — | ✅ |
| [CR-104](#cr-104--accesso-con-github-driver-githubauth-sessione-sul-server) | Accesso con GitHub (driver githubAuth, sessione sul server) | Alta | — | ✅ |
| [CR-105](#cr-105--temi-vs-code-completi-e-in-coppia-lightdark-token-canvas-verifica-dei-contrasti) | Temi VS Code completi e in coppia light/dark, token canvas, verifica dei contrasti | Alta | — | ✅ |
| [CR-106](#cr-106--identicon-icona-generata-da-un-valore-stile-github) | Identicon: icona generata da un valore (stile GitHub) | Media | — | ✅ |
| [CR-107](#cr-107--azioni-cliccabili-nel-chatbot-e-azioni-al-passaggio-del-mouse-in-dropdownitem) | Azioni cliccabili nel Chatbot e azioni al passaggio del mouse in DropdownItem | Media | — | ✅ |
| [CR-110](#cr-110--chatquestions-risposta-libera-su-più-righe) | ChatQuestions: risposta libera su più righe | Media | CR-109 | ✅ |
| [CR-111](#cr-111--menu-dei-comandi-descrizione-del-comando-e-ricerca-nella-descrizione) | Menu dei comandi: descrizione del comando e ricerca nella descrizione | Media | CR-047, CR-056 | ✅ |
| [CR-116](#cr-116--checkbox-e-switch-disabilitati-con-il-motivo) | Checkbox e Switch disabilitati, con il motivo | Bassa | — | ✅ |
| [CR-117](#cr-117--form-requirechanges-form-dazione) | Form: requireChanges, un form d'azione salva anche senza modifiche | Media | — | ✅ |
| [CR-118](#cr-118--provider-ai-opencode-go) | Provider AI OpenCode Go (abbonamento con chiave) | Media | — | ✅ |
| [CR-115](#cr-115--measurebarlist-misure-affiancate-ognuna-sulla-sua-scala) | MeasureBarList: misure affiancate, ognuna sulla sua scala | Media | CR-112 | ✅ |
| [CR-114](#cr-114--sequencecolumnchart-colonne-di-segmenti-in-sequenza) | SequenceColumnChart: colonne di segmenti in sequenza | Media | CR-112 | ✅ |
| [CR-113](#cr-113--modal-overflow-del-body-restituito-comera) | Modal: overflow del body restituito com'era | Media | — | ✅ |
| [CR-112](#cr-112--charts-grafici-svg-del-framework-senza-dipendenze) | Charts: grafici SVG del framework, senza dipendenze | Alta | CR-013 | ✅ |

---

## CR-086 — Model picker: modelli raggruppati per provider con header sticky

**Stato:** ✅ done — rilasciato in 1.18.0
**Issue:** [#46](https://github.com/sherpadvisorylab/llmnative-react/issues/46)
**Priorità:** Media
**Dipende da:** CR-085

### Motivazione

Con più provider configurati il picker di `Chatbot`/`Prompt` era una lista lunga di righe
"Provider / modello": scorrendo non si capiva dove finisse un provider e iniziasse l'altro.
Richiesto dal consumer `llmnative-cms`.

### Scope

- `ChatbotModelOption.group?`: con almeno un gruppo, una sezione per gruppo (ordine di prima
  comparsa) con header sticky in cima al menu (`-top-1`/`-mx-1` compensano il `p-1` del menu,
  sfondo opaco); senza `group` la lista resta piatta. `groupModelOptions()` esportata.
- `AIModelDescriptor.providerLabel`, impostato da `normalizeModels` e anche sulle liste già in
  cache (`RuntimeAIProvider.getCapabilities`), senza cambiare la chiave della cache.
- `Prompt`: `group = providerLabel ?? provider`, sulla riga solo il nome del modello.

### Checklist

- [x] Rendering a gruppi + header sticky
- [x] `providerLabel` nel catalogo, anche da cache
- [x] Test `Chatbot.test.tsx`
- [x] Docs `docs/providers/ai.md`, `llms-full.txt`
- [x] Verifica visiva nel consumer `llmnative-cms` (picker Agentico: header per OpenCode, DeepSeek, Cloudflare Workers AI, sticky durante lo scroll)
- [x] Release 1.18.0

---

## CR-178 — I modelli in ordine di nome nel menu; la lettura fresca dell'ultimo minuto com'era

**Stato:** ✅ done (3.38.0)
**Issue:** [#168](https://github.com/sherpadvisorylab/llmnative-react/issues/168)
**Priorità:** Media
**Dipende da:** CR-177 · con Agentico CR-104

### Motivazione

I modelli di un provider arrivavano nell'ordine del provider: con OpenCode (119 modelli) Opus 5.6 e Sonnet 5.6 erano
alle posizioni 116 e 117, lontani da Opus 5.5, e sembrava che il menu non si aggiornasse. Inoltre, entro il minuto di
CR-177, una lettura fresca restituiva la copia: dopo una lettura fallita la lista vecchia, e la riga d'errore spariva.

### Scope

1. `getAIModelCatalog`: i modelli di ogni provider per nome (`name`, altrimenti l'id), in ordine naturale
   (`Intl.Collator` numeric), in `models`, `modelsByProvider` e `capabilitiesByProvider`.
2. Entro `AI_MODELS_FRESH_MS` una lettura fresca restituisce l'ultima lettura fresca del provider com'era (modelli o
   errore), senza chiamarlo e mai la copia.

### Criteri di accettazione

- [x] Ordine per nome, naturale, in ogni vista del catalogo (test `AIModelsFresh.test.ts`).
- [x] Lettura fresca fallita, riaperta entro un minuto: ancora l'errore, provider non richiamato (test).
- [x] Docs `docs/providers/ai.md`, `llms-full.txt`; CHANGELOG.
- [x] Release 3.38.0.

---

## CR-177 — Il menu dei modelli rilegge dal provider quando si apre, il resto dalla copia

**Stato:** ✅ done (3.37.0)
**Issue:** [#166](https://github.com/sherpadvisorylab/llmnative-react/issues/166)
**Priorità:** Media
**Dipende da:** CR-176 · con llmnative-runner#55 e Agentico CR-103

### Motivazione

La copia nel browser dura 24 ore: un modello nuovo (Opus 5.6 su OpenCode Zen il 30/12) compariva con un giorno di
ritardo. La lista aggiornata serve quando la persona apre il menu per scegliere; il resto (nome sul pulsante, prezzi,
modello salvato) può stare sulla copia.

### Scope

1. `Chatbot.onModelMenuOpen`: il menu dei modelli si è aperto. `Prompt` lo usa per rileggere ogni provider
   (`getAIModelCatalog(registry, { fresh: true })`) e aggiornare la copia; il menu mostra subito la copia, poi il nuovo.
2. Lettura fresca fallita → riga di errore del provider (CR-176), mai la copia.
3. Un provider letto fresco nell'ultimo minuto (`AI_MODELS_FRESH_MS`) non è riletto.
4. Senza aprire il menu, la copia come prima; `getAIModelCatalog(registry, true)` invariato.

### Criteri di accettazione

- [x] Aprire il menu rilegge e mostra un modello nuovo senza ricaricare la pagina (test `Prompt.test.tsx`).
- [x] Il menu mostra subito la copia, poi l'elenco nuovo (test).
- [x] Lettura fresca fallita → errore del provider (test `AIModelsFresh.test.ts`).
- [x] Riaprire entro un minuto non rilegge (test).
- [x] Senza aprire il menu solo la copia (test).
- [x] Docs `docs/providers/ai.md`, `llms-full.txt`; CHANGELOG.
- [x] Release 3.37.0.

---

## CR-176 — I modelli dei provider AI sempre letti dal provider, senza liste né riserve nel codice

**Stato:** ✅ done (3.36.0)
**Issue:** [#164](https://github.com/sherpadvisorylab/llmnative-react/issues/164)
**Priorità:** Media
**Dipende da:** CR-118, CR-174 · stesso standard di llmnative-runner#53 e Agentico CR-102

### Motivazione

Ogni provider AI aveva una lista di modelli nel codice (`fallbackModels`, `OPENCODE_GO_FALLBACK_MODELS` "del listino
del 2026-11-05"…) usata quando la lettura falliva, e un `defaultModel` scritto nel framework. Le liste invecchiano e
nascondono il fallimento: il menu sembrava vero, nessuno si accorgeva dell'errore, ogni modello nuovo chiedeva una release.

### Scope

1. Tolti `fallbackModels` e `defaultModel` dai provider built-in (anche Cloudflare e Vertex: un default solo se l'app
   lo configura). `AIProviderDefinition.fallbackModels` deprecato e ignorato; `defaultModel` opzionale anche su
   `AIProviderAdapter`.
2. `getCapabilities()`: lettura fallita o vuota → `models: []` e `modelsError: { code: 'models-unavailable', detail }`,
   non in cache (la lettura dopo riprova); `getAIModelCatalog` lo dice anche per un adapter che lancia.
3. Il menu di `Prompt` mostra nel gruppo del provider la riga "Models not read from the provider" con badge di errore;
   `ChatbotModelOption.unavailable`: attenuata, mai scelta.
4. `complete()` senza modello e senza default dell'app → `AINoModelError` (`code: 'no-model'`).
5. `openAICompatible.fallbackModels` resta la lista dell'app (`configuredModels`), usata solo se l'endpoint non elenca.

### Criteri di accettazione

- [x] Nessuna lista e nessun modello predefinito nei provider built-in (test `AIModelsFromProvider.test.ts`).
- [x] Lettura fallita o vuota → `models: []` e `modelsError`, non in cache, la lettura dopo riprova (test).
- [x] Riga di errore nel gruppo del provider, non selezionabile (test `Chatbot.test.tsx`).
- [x] `complete()` senza modello né default dell'app → `AINoModelError`; con il default dell'app lo usa (test).
- [x] I provider che leggono bene la lista funzionano come prima (suite).
- [x] Docs `docs/providers/ai.md`, `docs/getting-started/app-configuration.md`, `llms-full.txt`; CHANGELOG.
- [x] Release 3.36.0.

---

## CR-175 — Il menu dei modelli mostra il nome di models.dev, uguale per ogni provider

**Stato:** ✅ done (3.35.0)
**Issue:** [#162](https://github.com/sherpadvisorylab/llmnative-react/issues/162)
**Priorità:** Media
**Dipende da:** CR-103, CR-119

### Motivazione

Il menu dei modelli mostra l'id tecnico del provider (`Prompt.tsx`: `label: model.model`), che cambia da provider a
provider per lo stesso modello, e per gli abbonamenti (Claude Code sul runner: `opus`) non dice la versione. models.dev,
già letto per prezzi (CR-119) e identità (CR-103), dà a ogni modello un nome leggibile uguale su ogni provider.

### Scope

1. `AIModelDescriptor` riceve il nome di models.dev (`ModelIdentity.name`) dal catalogo già caricato.
2. Il menu mostra quel nome; l'id resta cercabile e visibile in piccolo; un modello sconosciuto mostra l'id.
3. `resolvedModel` su un descriptor (alias → id, es. `opus` → `claude-opus-5-5`): il menu mostra il nome dell'id e
   l'alias. La versione degli alias di Claude Code la dice il runner (llmnative-runner#45).
4. Il valore salvato non cambia (provider + id).
5. Helper pubblico per le app che costruiscono i loro descriptor (Agentico, modelli del runner).

### Criteri di accettazione

1. **AC1:** Un modello noto a models.dev compare col suo nome (`claude-opus-5-5` → "Claude Opus 5.5").
2. **AC2:** Lo stesso modello su due provider ha lo stesso nome.
3. **AC3:** Un modello sconosciuto compare col suo id; l'id è cercabile.
4. **AC4:** Un descriptor con `resolvedModel` mostra il nome dell'id e l'alias.
5. **AC5:** Il valore salvato non cambia; senza models.dev il menu funziona con gli id.

### Checklist

- [x] Nome di models.dev nei descriptor, helper pubblico (`withModelsDevNames`, `describeAIModel`)
- [x] Menu: nome, id in piccolo e cercabile (`ChatbotModelOption.detail`), `resolvedModel`
- [x] Test
- [x] CHANGELOG, `llms-full.txt`, `docs/providers/ai.md`
- [x] Release

---

## CR-174 — OpenCode: solo i modelli di chat del listino

**Stato:** ✅ done (3.34.1)
**Issue:** [#159](https://github.com/sherpadvisorylab/llmnative-react/issues/159)
**Priorità:** Media
**Dipende da:** CR-118

### Motivazione

Il provider OpenCode (e OpenCode Go) offre ogni modello del listino di Zen e li chiama tutti su `chat/completions`. Il
listino dice il `type` di ogni voce: 93 su 145 sono `chat`, le altre `decision` (System One, es. `jev-1.13`), immagini,
video, embeddings, voce. Verificato con una chiave reale (2026-12-28): un modello `chat` risponde su `chat/completions`
anche quando il listino gli dà un'altra API (Zen traduce, es. `claude-haiku-4-5`); `jev-1.13` risponde
`400 ModelProtocolUnsupported`, e in Agentico il titolo automatico delle chat falliva in silenzio con lui. Non servono
adattatori per API.

### Scope

1. `discoverModels` di OpenCode e di OpenCode Go tengono solo le voci con `type: "chat"`; una voce senza `type` resta.
2. Correggere il commento di `discoverModels`.

Fuori scope: i modelli `decision` (API `systemone`), da valutare a parte.

### Criteri di accettazione

1. **AC1:** Un modello con `type` diverso da `chat` (es. `jev-1.13`) non compare tra i modelli di OpenCode né di Go.
2. **AC2:** Un modello `chat` compare come oggi, anche se il listino gli dà un'API diversa da `chat-completions`.
3. **AC3:** Un listino senza `type` dà gli stessi modelli di prima.

### Checklist

- [x] `openCodeChatModels` in `opencode.ts`, usata da OpenCode e OpenCode Go
- [x] Test con un listino misto
- [x] CHANGELOG, `llms-full.txt`
- [x] Release
- [x] La chiave della cache dei modelli nel browser a `ai.models.v4.` (3.34.2): la lista salvata dalla 3.34.0 restava
      fino a 24 ore, con `jev-1.13` dentro

---

## CR-173 — DropdownSelect: il testo dell'opzione scelta

**Stato:** ✅ done (3.34.0)
**Issue:** [#157](https://github.com/sherpadvisorylab/llmnative-react/issues/157)
**Priorità:** Media
**Dipende da:** CR-136

### Motivazione

`DropdownSelect` mostra l'opzione scelta come `gruppo · etichetta`. Agentico (CR-087) raggruppa le memorie di un
progetto per server, ma come valore vuole solo il namespace, che contiene già l'organizzazione.

### Scope

1. `DropdownSelectOption.selectedLabel?: string`: il testo del campo quando l'opzione è scelta.
2. Senza, il comportamento di prima; le righe del menu e la ricerca non cambiano.

### Criteri di accettazione

1. **AC1:** Con `selectedLabel` il campo mostra solo quel testo.
2. **AC2:** Senza, `gruppo · etichetta` come prima.
3. **AC3:** Le righe del menu restano sotto le intestazioni.

### Checklist

- [x] `DropdownSelectOption.selectedLabel`
- [x] Test `DropdownSelect.test.tsx`
- [x] CHANGELOG, `llms-full.txt`
- [x] Release

---

## CR-172 — ChatQuestions: un'azione dell'app accanto a Next

**Stato:** ✅ done (3.33.0)
**Issue:** [#155](https://github.com/sherpadvisorylab/llmnative-react/issues/155)
**Priorità:** Media
**Dipende da:** CR-110

### Motivazione

Agentico ancora le domande di un agente al posto del campo di testo e, con la sua CR-088, la persona può uscirne per
scrivere a parole sue. Il link stava sotto il componente perché `ChatQuestions` non aveva un posto per un'azione
dell'app: il posto naturale è nella barra in basso, accanto a Next.

### Scope

1. `ChatQuestionsProps.footerActions?: React.ReactNode`, nel piè subito prima di Indietro/Avanti/Invia, sulla stessa
   riga; il suggerimento della tastiera resta a sinistra.
2. Solo mentre le domande si rispondono: non con `answers` né con `disabled`.
3. I tasti premuti dentro le azioni non li prende la tastiera delle domande (`data-rf-footer-actions`).

### Criteri di accettazione

1. **AC1:** `footerActions` è reso prima di Next, sulla stessa riga.
2. **AC2:** Non è reso con `answers` né con `disabled`.
3. **AC3:** Numeri e Invio dentro le azioni non scelgono e non proseguono.

### Checklist

- [x] `ChatQuestions.footerActions`
- [x] Test `Chat.test.tsx`
- [x] CHANGELOG, `llms-full.txt`
- [x] Release

---

## CR-171 — Dropdown: `placement` auto anche quando le voci arrivano dopo l'apertura

**Stato:** ✅ done (3.32.1)
**Issue:** [#153](https://github.com/sherpadvisorylab/llmnative-react/issues/153)
**Priorità:** Alta
**Dipende da:** CR-170

### Motivazione

Con `placement='auto'` la direzione si sceglie all'apertura dall'altezza del menu. `AsyncDropdown` carica le voci
dopo l'apertura: il menu ha solo la ricerca, entra sotto e resta sotto. Visto in `consuletica-crm` con 3.32.0.

### Scope

1. L'altezza è quella del contenuto: la somma degli `scrollHeight` delle parti del menu (intestazione, corpo, piede).
2. Il menu si ricolloca quando il suo contenuto cambia mentre è aperto; una volta sopra resta sopra finché è aperto.

### Criteri di accettazione

1. **AC1:** Con le voci caricate dopo l'apertura che non entrano sotto e più spazio sopra, il menu si apre verso l'alto.
2. **AC2:** I criteri di CR-170 restano veri.

### Checklist

- [x] `Dropdown`: misura del contenuto e `MutationObserver` mentre è aperto
- [x] Test `DropdownSelect.test.tsx`
- [x] CHANGELOG, `llms-full.txt`
- [x] Release

---

## CR-170 — DropdownSelect: il menu si apre verso l'alto quando sotto non c'è spazio

**Stato:** ✅ done (3.32.0)
**Issue:** [#151](https://github.com/sherpadvisorylab/llmnative-react/issues/151)
**Priorità:** Media
**Dipende da:** —

### Motivazione

Richiesta dal consumer `consuletica-crm`: in una modale un `DropdownSelect` vicino al fondo della finestra apre il menu
sempre verso il basso, con solo lo spazio rimasto sotto (minimo 160px): si vede una voce sola. `AsyncDropdown` e
`Dropdown` sanno già aprire verso l'alto (`placement="auto"`), ma `DropdownSelect` non lo passa.

### Scope

1. `DropdownSelect.placement?: 'auto' | 'top' | 'bottom'`, passato al menu; default `'auto'`.
2. `llms-full.txt`, CHANGELOG, test.

### Criteri di accettazione

1. **AC1:** Senza spazio sotto e con più spazio sopra il menu si apre verso l'alto.
2. **AC2:** Con spazio sotto si apre verso il basso, come prima.
3. **AC3:** `placement="bottom"` apre sempre verso il basso.

### Checklist

- [x] `placement` in `DropdownSelect`, default `'auto'`
- [x] Test `DropdownSelect.test.tsx`
- [x] `llms-full.txt`, CHANGELOG
- [x] Release

---

## CR-169 — AsyncDropdown: il menu di selezione completo

**Stato:** ✅ done (3.30.0)
**Issue:** [#150](https://github.com/sherpadvisorylab/llmnative-react/issues/150)
**Priorità:** Media
**Dipende da:** —

### Motivazione

Richiesta dal consumer `@llmnative/agentico` (CR-065): una sola scelta del modello in tutte le app (pannello,
compositore della chat, pagine delle app), specializzata su `AsyncDropdown` con lo sforzo nel footer. Mancavano due
livelli di gruppi, più scelte in ordine, una ricerca solo con molte voci, una voce "nessuno", un trigger da campo e,
per un campo costruito fuori dal framework, la validazione del `Form` (`useFieldValidation` non era pubblico).
`Dropdown` resta il menu semplice; `Select`/`Autocomplete` restano campi a sé.

### Scope

1. `getItemSection`, `renderSectionHeader`: sezioni sopra i gruppi, sticky (`DropdownSection` annidate).
2. `multiple`, `selectedIds`, `max`: numero d'ordine, menu aperto, oltre `max` nessuna scelta.
3. `searchable: boolean | number`; Invio sceglie la prima voce mostrata; `searchDropdownItems` (testo, gruppo, sezione).
4. `noneItem: { label, onSelect }` (invece di `onSelect(null)`, per non cambiare il tipo di `onSelect`).
5. `appearance: 'field'`, `invalid`, `renderSelected`; `Dropdown.triggerProps` (`id`, `disabled`, `aria-*`).
6. `getMissingItem`, `missingGroupLabel`: scelte non più offerte in un gruppo in testa.
7. `useFieldValidation`, `FieldValidationConstraints` pubblici.
8. `llms-full.txt`, showcase (sezione "Sections, more choices, a field"), CHANGELOG, test.
   Correzione: `selectedClassName` solo sulla voce scelta (era su tutte; nessun consumer la usava).
9. `Chatbot.modelPicker` (la scelta del modello dell'app nel compositore) e `formatModelPrice` pubblico.

### Criteri di accettazione

1. **AC1:** Con `getItemSection` le voci stanno sotto sezione e gruppo, intestazioni sticky.
2. **AC2:** Con `multiple` numero d'ordine, menu aperto dopo un clic, `max` rispettato.
3. **AC3:** `searchable={8}`: ricerca solo oltre 8 voci; Invio sceglie la prima.
4. **AC4:** `noneItem` per primo, il suo `onSelect` arriva all'app.
5. **AC5:** `appearance="field"` + `invalid`: largo come i campi, in errore, nominato da un `<label htmlFor>`.
6. **AC6:** Un campo esterno con `useFormContext` + `useFieldValidation` `required` blocca il `Form` e mostra l'errore.
7. **AC7:** Senza le nuove prop `AsyncDropdown` (e il menu dei modelli di `Chatbot`) è identico a oggi.
8. **AC8:** Con `modelPicker` il compositore mostra quello al posto del suo menu e invia `selectedModel`.

### Checklist

- [x] `AsyncDropdown` (sezioni, multiple, searchable, noneItem, field, missing), `Dropdown.triggerProps`
- [x] `useFieldValidation` pubblico
- [x] `Chatbot.modelPicker`, `formatModelPrice` pubblico
- [x] Test (9 in `AsyncDropdown.cr169.test.tsx`, 1 in `Form.test.tsx`, 1 in `Chatbot.test.tsx`), `llms-full.txt`, showcase, CHANGELOG
- [x] Rilascio 3.30.0

---

## CR-168 — Chatbot: comandi "/" con etichetta, gruppi e ricerca

**Stato:** ✅ done (3.29.0)
**Issue:** [#149](https://github.com/sherpadvisorylab/llmnative-react/issues/149)
**Priorità:** Media
**Dipende da:** —

### Motivazione

Richiesta dal consumer `@llmnative/agentico`: il menu "/" della chat elenca gli agenti col nome tecnico
(`/playbook/software-delivery/anna_analyst`). Si vuole come la scelta del modello: una ricerca in alto, un'intestazione
per gruppo ("Software delivery (playbook)") e sotto `/Anna (analyst)`. `Chatbot` mostrava sempre `/name`, scartava il
`group` dei comandi e `ContextMenu.searchable` non faceva nulla.

### Scope

1. `EditorCommand.label?`: mostrato come `/label` (Chatbot, Prompt, RichText, CodeEditor); il filtro lo cerca.
   `EditorCommand.avatar?` (e `ContextMenu.Item avatar`): un'immagine al posto dell'icona (l'avatar dell'agente).
2. `Chatbot`: un `ContextMenu.Heading` per gruppo, nell'ordine di comparsa; i comandi senza gruppo in testa.
3. `ContextMenu.searchable`: riga di ricerca in cima col testo digitato dopo il trigger (fuoco nel campo),
   `searchPlaceholder`; filtrando, le intestazioni senza voci spariscono.
4. `Chatbot.commandsSearchable?`: forza la ricerca (di serie da 10 comandi); dizionario `prompt.commandsSearch` (6 lingue).
   Il menu si apre sopra la riga del trigger quando sotto non c'è spazio (compositore in fondo alla pagina) e non è
   mai più alto dello spazio che ha (`menuPlacement`).
5. `llms-full.txt`, showcase (sezione "Grouped commands", prop), CHANGELOG, test.

### Criteri di accettazione

1. **AC1:** Un comando con `label` compare come `/label` e la scelta esegue il suo `handler`.
2. **AC2:** I gruppi hanno le loro intestazioni; filtrando, un'intestazione senza voci sparisce.
3. **AC3:** Con `commandsSearchable` (o da 10 comandi) la riga di ricerca mostra il testo digitato dopo "/".
4. **AC4:** Senza `label`, `group` e `commandsSearchable` il menu del `Chatbot` sotto i 10 comandi è identico a oggi.

### Checklist

- [x] `EditorCommand.label`, gruppi in `Chatbot`, riga di ricerca in `ContextMenu`, `commandsSearchable`
- [x] Test (5 nuovi), `llms-full.txt`, showcase, CHANGELOG
- [x] Rilascio 3.29.0

---

## CR-167 — Chatbot: una fascia in testa al prompt

**Stato:** ✅ done (3.28.0)
**Issue:** [#148](https://github.com/sherpadvisorylab/llmnative-react/issues/148)
**Priorità:** Media
**Dipende da:** —

### Motivazione

Richiesta dal consumer `@llmnative/agentico`: sopra il prompt c'è l'agente con cui parla la chat (es. "Jonny" in
Playbook) con una X per uscirne. Senza un punto dentro il bordo del `Chatbot` è un badge staccato sopra il riquadro;
si vuole una fascia larga quanto il prompt, dentro il riquadro, sopra la textarea.

### Scope

1. `ChatbotProps.header?: React.ReactNode`: una fascia dentro il bordo, a tutta larghezza, sopra gli allegati e la
   textarea, con una riga sotto; `headerClassName` e tema `Prompt.headerClassName` per lo stile.
2. Documentazione (`llms-full.txt`), showcase (sezione "Header band", props), CHANGELOG, test.

### Criteri di accettazione

1. **AC1:** Con `header` la fascia è dentro il bordo del compositore, prima della textarea; i suoi pulsanti funzionano.
2. **AC2:** `headerClassName` ne sostituisce le classi; senza `header` il prompt è identico a oggi.
3. **AC3:** Test unitari; tsc, build e vitest puliti.

### Checklist

- [x] `header` e `headerClassName` su `Chatbot`, tema `Prompt.headerClassName` (default, flat, cyber)
- [x] Test (2 nuovi, 1222 verdi), `llms-full.txt`, showcase, CHANGELOG
- [x] Rilascio 3.28.0

---

## CR-166 — Il CSS del framework annulla le varianti responsive delle app

**Stato:** ✅ done (3.31.0)
**Issue:** [#147](https://github.com/sherpadvisorylab/llmnative-react/issues/147)
**Priorità:** Media

Le utility di Tailwind in `dist/index.css`, importato dopo Tailwind dell'app, vincevano sulle varianti responsive
dell'app sullo stesso elemento (es. `overflow-auto md:overflow-hidden` nel corpo di una `Modal`): stesso layer
`utilities`, stessa specificità, viene dopo.

### Soluzione

- La build mette le utility del framework nel sotto-layer `utilities.llmnative` (`scripts/css/nestUtilitiesLayer.mjs`,
  plugin di Vite): le regole scritte direttamente in un layer vincono su quelle dei suoi sotto-layer, qualunque sia
  l'ordine. Le utility dell'app vincono sempre; quelle del framework vincono ancora su base e componenti.
- La guida chiede `@source` del `dist` del framework: l'app genera anche le classi del framework, tutte nell'ordine di
  Tailwind. Senza, un componente con abbreviazione e forma estesa (`p-4 px-2`) può perdere la forma estesa contro la
  copia dell'abbreviazione generata dall'app (misurato).
- Scartate: togliere le utility da `dist/index.css` (le app senza Tailwind resterebbero senza stili); solo cambiare
  l'ordine degli import (lo stesso problema di `p-4 px-2`, e dipende da come ogni app importa).

### Verifica

`npm run test:css-layers` (`scripts/css/check-layers.mjs`): compila con Tailwind il CSS di un'app che segue la guida,
lo apre in Chromium a 1400 px e legge lo stile calcolato. Con 3.30.0: 3 casi su 4 sbagliati; con 3.31.0 e `@source`:
4 su 4; con 3.31.0 senza `@source`: sbagliato solo `p-4 px-2`.

### Checklist

- [x] Utility del framework in `utilities.llmnative` (build) e test del trasformatore
- [x] Verifica in Chromium (`test:css-layers`)
- [x] Guida (`manual-setup.md`, `docs/architecture/index.md`, `llms-full.txt`) e scaffold con `@source`
- [x] CHANGELOG con la nota per i consumer
- [x] Rilascio 3.31.0

---

## CR-165 — Chatbot: pulsante che apre il menu dei comandi

**Stato:** ✅ done (3.27.0)
**Issue:** [#146](https://github.com/sherpadvisorylab/llmnative-react/issues/146)
**Priorità:** Alta
**Dipende da:** comandi del `Chatbot` (`commands`, `ContextMenu` sulla textarea)

### Motivazione

Richiesta dal consumer `@llmnative/agentico` (CR-060, sotto agenti in linea e menu con `/`): il menu dei comandi del
`Chatbot` si apre solo digitando il trigger (`/`). Chi non lo sa non trova i comandi: i chatbot del settore hanno un
pulsante nella barra del compositore, accanto all'allegato, che apre lo stesso elenco.

### Scope

1. `ChatbotProps.commandsButton?: boolean | { label?: string; icon?: string }`: con `commands` presenti, un pulsante
   nella barra del compositore, dopo l'allegato, che inserisce il trigger al cursore (con uno spazio prima, se il testo
   prima non finisce con uno spazio), dà il fuoco alla textarea e apre il menu, come se il trigger fosse digitato. La
   scelta di un comando funziona come oggi (`handler` o `/<name> `).
2. Etichetta predefinita dal dizionario (`chatbot.commandsMenu`, in tutte le lingue), icona predefinita `slash`.
3. Senza `commandsButton`, o senza `commands`, nulla cambia.

### Criteri di accettazione

1. **AC1:** Con `commands` e `commandsButton`, il pulsante compare con nome accessibile; cliccato, la textarea ha il
   trigger al cursore e il menu dei comandi è aperto.
2. **AC2:** Scelto un comando dal menu aperto dal pulsante, il testo è quello del comando come digitando `/`.
3. **AC3:** Senza `commandsButton` o senza `commands` il pulsante non c'è.
4. **AC4:** Test unitari; tsc, build e vitest puliti.

---

## CR-164 — Table: riordino delle righe anche da tastiera

**Stato:** ⬜ todo
**Issue:** [#145](https://github.com/sherpadvisorylab/llmnative-react/issues/145)
**Priorità:** Media
**Dipende da:** CR-120, CR-140

### Motivazione

Richiesta dal consumer `@llmnative/agentico` (pagina Pagine, CR-050): le regole si riordinano con il drag & drop del `Table` (`onReorder`), ma il `Table` riordina solo col mouse. La maniglia è un pulsante con nome (`reorderRow`), quindi la tastiera la raggiunge, ma non la può usare: chi non usa il mouse non può cambiare l'ordine. `SortableList` (CR-120/CR-140) invece si riordina già con le frecce sulla maniglia e annuncia la nuova posizione.

### Scope

- `Table` con `onReorder`: sulla maniglia di una riga, `ArrowUp` e `ArrowDown` la spostano di un posto (`Home` / `End` in cima e in fondo). `onReorder` riceve lo stesso `meta` del drag (`fromIndex`, `toIndex`, `record`). Il fuoco resta sulla maniglia della riga spostata.
- Un annuncio `aria-live="polite"` (`sr-only`) dice dove è andata la riga, come in `SortableList`; il nome della maniglia dice anche la posizione ("Riordina la riga {key}, {position} di {total}"), con le chiavi i18n in tutte le lingue.
- Ai bordi nessun evento; con la paginazione lo spostamento resta dentro i record visibili, come il drag.
- `GridTableView` (Grid `reorderable`) lo eredita.
- Docs (`llms-full.txt`, docs del Table), showcase e test.

### Criteri di accettazione

- [ ] AC1 — Con la tastiera una riga si sposta su e giù, in cima e in fondo; `onReorder` riceve l'ordine nuovo e il `meta`. Test.
- [ ] AC2 — Il fuoco resta sulla maniglia della riga spostata e l'annuncio dice la nuova posizione. Test.
- [ ] AC3 — Ai bordi nessun `onReorder`; il drag col mouse resta com'è. Test.
- [ ] AC4 — Grid `reorderable` lo ha uguale. Test.
- [ ] AC5 — Docs, showcase e release minor.

## CR-163 — Tab: niente seconda barra di scorrimento nei layout orizzontali

**Stato:** ✅ done
**Issue:** [#144](https://github.com/sherpadvisorylab/llmnative-react/issues/144)
**Priorità:** Media
**Dipende da:** CR-161

### Motivazione
Richiesta dal consumer `consuletica-crm`: la Dashboard a schede mostrava due barre verticali, quella della pagina e
quella del pannello della scheda, che era un contenitore di scorrimento anche senza altezza limitata.

### Scope
- `getTabPaneClassName(className, layout)`: `overflow-y-auto` e `h-full` solo con `left` e `right`; negli altri layout
  `min-w-0 overflow-x-clip`.
- `Tab` e `TabDynamic` passano il loro layout.

### Criteri di accettazione
- [x] AC1: in `default`, `top` e `bottom` il pannello non scorre da solo (`overflow-x-clip`). Test `Tab.test.tsx`.
- [x] AC2: in `left` e `right` il pannello scorre ancora da solo. Test `Tab.test.tsx`.
- [x] AC3: release patch 3.26.1.

## CR-162 — SideNav: icona classica del pannello per aprire e chiudere la sidebar

**Stato:** ✅ done
**Issue:** [#143](https://github.com/sherpadvisorylab/llmnative-react/issues/143)
**Priorità:** Media
**Dipende da:** CR-151

### Motivazione
Richiesta dal consumer `consuletica-crm`: il bottone che riduce la sidebar usava le doppie frecce; le app comuni
usano l'icona del pannello laterale, che cambia con lo stato (chiudi con la sidebar aperta, apri con la sidebar ridotta).

### Scope
- `SideNav`: `panel-left-close` con la sidebar aperta, `panel-left-open` con la sidebar ridotta, in testata e nel
  piede: tutti i temi e gli scaffolding (`templates/_shared`, layout predefinito e topbar) usano quel bottone.
- Icon system: Lucide risolve i due nomi direttamente (`PanelLeftClose`, `PanelLeftOpen`); Phosphor con gli alias
  `SidebarSimple` e `Sidebar`.
- Etichette e i18n invariate.

### Criteri di accettazione
- [x] AC1: con la sidebar aperta il bottone mostra `panel-left-close`, dopo il clic `panel-left-open` (piede e testata). Test `SideNav.collapseIcon.test.tsx`.
- [x] AC2: con Phosphor i due nomi si risolvono in due icone. Test `SideNav.collapseIcon.test.tsx`.
- [x] AC3: nessun altro cambiamento del SideNav (test SideNav esistenti verdi).
- [x] AC4: release minor 3.26.0.

---

## CR-161 — Tab: il layout a sinistra senza classe base sovrascritta

**Stato:** ✅ done (3.25.1)
**Issue:** [#142](https://github.com/sherpadvisorylab/llmnative-react/issues/142)
**Priorità:** Alta
**Dipende da:** CR-158

### Motivazione
Emersa l'8/12/2026 dal pannello di Agentico nel CMS: le schede si aprivano sotto il menu anche su schermo largo. Il guscio
dei layout `left` e `right` aveva `flex-col md:flex-row`; il CMS carica il suo Tailwind dopo il CSS del framework e
genera `flex-col` per conto suo (non `md:flex-row`, non scansionando il framework): nello stesso layer vince il suo.

### Scope
- Guscio di `left` e `right`: `flex` in riga, `max-md:flex-col` sotto `md`; in `right` anche `order-*` solo con
  breakpoint (`max-md:order-1` / `md:order-2`). È la regola già scritta per i gruppi della CR-158.
- Test sulle classi del guscio.

### Criteri di accettazione
- [x] AC1: il guscio di `left` e `right` non ha `flex-col` né `md:flex-row`; ha `max-md:flex-col`.
- [x] AC2: nessun altro cambiamento visibile del Tab.
- [x] AC3: release patch 3.25.1.

---

## CR-160 — Proxy con le intestazioni dell'app (`proxy.headers`)

**Stato:** ✅ done (3.25.0)
**Issue:** [#141](https://github.com/sherpadvisorylab/llmnative-react/issues/141)
**Priorità:** Alta
**Dipende da:** CR-102

### Motivazione
Emersa il 7/12/2026 dalla migrazione del CMS ad Agentico (CR-038 di Agentico): le chiavi AI del tenant passano ai
segreti del server di Agentico, una Cloud Function di un'altra origine. Il browser usa gli adapter con il segnaposto
(CR-102) e il proxy di Agentico (`ai/proxy`) mette la chiave, ma deve sapere chi chiede: `proxyFetch` non mandava la
sessione dell'app.

### Scope
- `ProxyConfig.headers?: () => HeadersInit | Promise<HeadersInit>`: aggiunte a ogni richiesta proxata, lette a ogni
  richiesta (un token che scade si rinnova), vincono su un'intestazione della richiesta con lo stesso nome; mai sulle
  richieste dirette.
- Docs `llms-full.txt` (sezione CR-102), test.

### Criteri di accettazione
- [x] AC1: con `proxy: { enabled, route, headers }` una richiesta proxata porta le intestazioni date, lette a ogni
  richiesta; una richiesta diretta no.
- [x] AC2: senza `headers` nulla cambia.
- [x] AC3: release minor.

### Verifica
`tests/unit/libs/fetch.test.ts` (2 nuovi: intestazioni lette a ogni richiesta, vincono su quelle della richiesta, non
sulle dirette; senza `headers` solo `x-llmnative-proxy`).

---

## CR-159 — Dropdown con header e footer fissi e sezioni sticky a due livelli (`DropdownSection`)

**Stato:** ✅ done (3.24.0)
**Issue:** [#140](https://github.com/sherpadvisorylab/llmnative-react/issues/140)
**Priorità:** Media
**Dipende da:** CR-136, CR-137

### Motivazione
Emersa il 2/12/2026 dal selettore di modello ed effort del pannello di Agentico (chat, progetti, agenti): un menu con
le fonti (runner, Cloud, abbonamenti), sotto ciascuna i provider, sotto i modelli; in fondo l'effort, sempre visibile.
`Dropdown` scorreva tutto insieme: `header` e `footer` scorrevano con le voci e `DropdownHeader` non restava fermo.

### Scope
- `Dropdown`: menu in colonna, `header` e `footer` fissi, scorre solo il corpo (`data-dropdown-body`).
- `DropdownSection` (`label`, `aside?`, `ariaLabel?`, classi): intestazione sticky; le sezioni annidate si impilano
  (contesto con la profondità e l'altezza misurata delle intestazioni sopra), `role="group"`.
- `AsyncDropdown` con `getItemGroup` usa `DropdownSection`; la misura della ricerca è tolta.
- Tema `Dropdown.sectionHeaderClass`; docs `llms-full.txt`; showcase (Dropdown, 6 lingue).

### Criteri di accettazione
- [x] AC1: in un menu lungo il piede resta visibile e le intestazioni di due livelli restano ferme scorrendo.
- [x] AC2: `AsyncDropdown`, `DropdownSelect` e il picker di `Chatbot` invariati per chi li usa; nessuna regressione.
- [x] AC3: release minor.

### Verifica
`tests/unit/components/Dropdown.test.tsx` (2 nuovi: header e footer fuori dal corpo che scorre; intestazioni annidate
impilate con `top` e `z-index`); Chatbot, DropdownSelect e AsyncDropdown invariati. Suite intera 106 file / 1208 test.
Verifica visiva nello showcase a 1280 px (menu con due livelli e piede dell'effort, scorrimento a metà e in fondo).

---

## CR-158 — Tab a gruppi: `TabGroup` per le schede verticali

**Stato:** ✅ done (3.24.0)
**Issue:** [#139](https://github.com/sherpadvisorylab/llmnative-react/issues/139)
**Priorità:** Media
**Dipende da:** CR-093

### Motivazione
Emersa il 2/12/2026 dal pannello di Agentico: il menu delle impostazioni è a gruppi (una prima parte senza
intestazione, poi *Workspace · organizzazione*, poi *App*). `Tab` con `layout="left"` faceva le schede verticali ma
senza gruppi; i gruppi c'erano solo in `SideNav`, la barra laterale dell'app.

### Scope
- `TabGroup` (`label?`, `ariaLabel?`, figli `TabItem`); `TabItem` fuori da un gruppo formano gruppi senza intestazione.
- Layout verticali: intestazione sopra le schede del gruppo; in fila (orizzontali, schermo stretto) un divisore.
- Indici continui fra i gruppi; `role="group"` con `aria-label`.
- Solo classi di breakpoint dove cambia il display (nessuna classe base con il suo override), perché un'app che carica
  il suo Tailwind dopo il CSS del framework vincerebbe con la classe base.
- Tema `Tab.groupLabelClassName`; docs `llms-full.txt`; showcase (Tab, 6 lingue).

### Criteri di accettazione
- [x] AC1: un `Tab` con `layout="left"` mostra le schede in gruppi, il primo senza intestazione.
- [x] AC2: indici, selezione e `onChange` uguali a un `Tab` senza gruppi; nessuna regressione.
- [x] AC3: release minor.

### Verifica
`tests/unit/components/Tab.test.tsx` (2 nuovi: gruppi con intestazione e indici continui, `defaultIndex` su un gruppo e
nessuna intestazione in orizzontale). Suite intera 106 file / 1208 test. Verifica visiva nello showcase a 1280 px.

---

## CR-157 — Connessioni a box: `ConnectionBoard` e `ConnectionList`, le stesse per il Cloud e per il runner

**Stato:** ✅ done (3.22.0)
**Issue:** [#138](https://github.com/sherpadvisorylab/llmnative-react/issues/138)
**Priorità:** Alta
**Dipende da:** CR-134

### Motivazione
Emersa il 28/11/2026 dai consumer (Playbook, Agentico): il Cloud (`AIConnections`, a box con una modale per provider) e gli
abbonamenti del runner (`RunnerAccounts` di `@llmnative/runner`, a sezioni una sotto l'altra) hanno due forme diverse per
la stessa cosa. Si vuole la stessa forma: ogni connessione, abbonamento o a consumo, è un box con il numero delle
connessioni configurate; il box apre la sua modale con le connessioni unite, da revocare o da aggiungere (OAuth per un
abbonamento, la chiave API secondo le regole del provider per uno a consumo), quante se ne vuole, usate in ordine con la
successiva come riserva. Nel Cloud il box dice il numero solo da due chiavi in su, e la modale mostra l'elenco delle chiavi
solo da due in su.

### Scope
- **`ConnectionBoard`** (blocco): i provider come box (`ListCard`) raggruppati in Abbonamenti e A consumo; su ogni box il
  numero delle connessioni (o "Da collegare") e uno stato del chiamante (es. senza credito); il box chiama `onOpen`.
- **`ConnectionList`** (blocco): le connessioni di un provider nel loro ordine (`SortableList`, numerate da due in su),
  ciascuna con nome, data, stato (pronta, senza credito fino a); rinomina, revoca e ordine quando il chiamante li dà;
  "Aggiungi" apre il flusso del chiamante (`renderAdd`), una chiave o un accesso OAuth. Nessun dato del provider dentro.
- **`AIConnections`** costruito su di loro: il conteggio sempre sul box; nella modale l'elenco delle chiavi anche con una
  sola, con "Aggiungi" quando lo store sa `addAccount`; revocare l'ultima scollega il provider.
  `AIConnectionStore.renameAccount?(provider, accountId, label)` opzionale.
- i18n (6 lingue), docs (`llms-full.txt`), test.

### Criteri di accettazione
- [x] AC1: un consumer mostra i suoi provider come box con il conteggio e apre la modale di uno.
- [x] AC2: nella modale si aggiungono, rinominano (se il chiamante lo sa), ordinano e revocano più connessioni.
- [x] AC3: `AIConnections` ha la stessa forma; nessuna regressione dei test esistenti.
- [x] AC4: release minor; il runner (`RunnerAccounts`) e Agentico lo adottano subito dopo.

### Verifica
`tests/unit/components/Connections.test.tsx` (5: box con conteggio e stato, lista con aggiungi/rinomina/revoca, sola lettura, `AIConnections` con più chiavi, revoca dell'ultima che scollega); `AIConnections.test.tsx` aggiornato; suite intera 106 file / 1202 test. Prova con i pacchetti locali nel consumer `@llmnative/runner` (`RunnerAccounts` a box, 55 test) e in Agentico (147 test).

---

## CR-156 — Le mail di un periodo con `emailRead` (Gmail, IMAP)

**Stato:** ✅ done (3.21.0)
**Issue:** [#137](https://github.com/sherpadvisorylab/llmnative-react/issues/137)
**Priorità:** Alta
**Dipende da:** CR-130, CR-155

### Motivazione
I lettori di `emailRead` leggono le mail nuove da un cursore (CR-130). Un'app che collega una casella dopo, o che vuole
rielaborare le mail di un periodo passato, non può leggere le mail di un intervallo di date.

### Scope
- `EmailReadAdapter.readRange?(options)`: le mail ricevute da `from` (incluso) a `to` (escluso), a pagine (`limit`, `page` =
  `next` della pagina prima), `attachments` come in `read`; i messaggi hanno `cursor: ''`.
- Gmail: `messages.list` con `after:`/`before:` in secondi sull'etichetta del lettore; `nextPageToken` come `next`.
- IMAP: `SEARCH SINCE/BEFORE` per giorno, poi solo il periodo esatto; UID crescenti, la posizione come `next`.
- Facoltativo nel contratto.

### Criteri di accettazione
- [x] AC1: Gmail legge un periodo a pagine, con l'etichetta, la query in secondi; un messaggio cancellato nel frattempo si salta.
- [x] AC2: IMAP legge un periodo a pagine, esattamente da `from` a `to`.
- [x] AC3: tipi esportati (`EmailReadRangeOptions`, `EmailReadRangeBatch`), `llms-full.txt`, test unitari (2), release minor 3.21.0.
  Verifica nel consumer: un CRM che sincronizza le mail di un periodo passato delle sue caselle.

---

## CR-155 — Allegati dei messaggi letti da `emailRead` (Gmail, IMAP)

**Stato:** ✅ done (3.20.0)
**Issue:** [#136](https://github.com/sherpadvisorylab/llmnative-react/issues/136)
**Priorità:** Alta
**Dipende da:** CR-130, CR-146

### Motivazione
I lettori di `emailRead` (Gmail, IMAP, CR-130) danno il testo di un messaggio e scartano gli allegati. Un'app che archivia la
posta in arrivo (per esempio nei documenti di una pratica) non può tenere i file che il mittente ha allegato.

### Scope
- `EmailMessage.attachments?: EmailReadAttachment[]` (`filename`, `contentType`, `size`, `inline?`, `content?`): le parti con un nome
  di file, elencate per ogni messaggio che ne ha.
- `EmailReadOptions.attachments?: boolean | { maxBytes?: number }`: con l'opzione il lettore dà anche `content` (`Uint8Array`) di ogni
  file fino a `maxBytes` (predefinito 10 MB); un file più grande resta elencato senza `content`.
- Gmail: le parti con `filename`; il contenuto da `messages.attachments.get` o dal `body.data` della parte.
- IMAP: gli `attachments` di `mailparser`.
- Nessun cambiamento per chi non chiede il contenuto: i file sono elencati, i byte non si leggono.

### Criteri di accettazione
- [x] AC1: Gmail elenca i file di un messaggio e, con l'opzione, ne legge il contenuto (per id e inline), saltando quello di un file
  sopra `maxBytes`. Test in `tests/unit/providers/EmailProviders.test.ts`.
- [x] AC2: IMAP fa lo stesso dalla mail analizzata. Stesso file di test.
- [x] AC3: tipi esportati (`EmailReadAttachment` da `@llmnative/react` e `@llmnative/react/server`), `llms-full.txt`, release minor 3.20.0. Verifica nel consumer: il CRM che archivia la posta in arrivo legge gli allegati e li mette nei documenti delle pratiche.

---

## CR-154 — Peer opzionali Firebase e provider di icone non caricati all'import

**Stato:** ✅ done (3.19.0)
**Issue:** [#135](https://github.com/sherpadvisorylab/llmnative-react/issues/135)
**Priorità:** Media
**Dipende da:** CR-153

### Motivazione
Seguito di CR-153, che carica Supabase solo all'uso. L'entry radice carica ancora all'import altri peer opzionali:
- `firebase/app`, `firebase/auth`, `firebase/database`, `firebase/firestore`, `firebase/storage`;
- i provider di icone `lucide-react` e `@phosphor-icons/react` (dal chunk del layout).

Un'app che non li installa non importa `@llmnative/react` in Node (Vitest, SSR, script): fallisce con «module not found». Questo succede a un'app su Supabase o su dati mock che non ha Firebase, e a un'app che usa un solo provider di icone.

A differenza di Supabase, i provider Firebase usano l'SDK in modo sincrono in molti punti:
- `firebase-init`;
- data RTDB e Firestore;
- `FirebaseStorageProvider`;
- auth Firebase e Google, e `GoogleAuth`.

Per questo serve una CR a sé. `callFirebaseFunction` carica già `firebase/functions` con un import dinamico.

### Scope
- Firebase: caricare l'SDK al primo avvio di un provider Firebase, con import dinamico o con un entry separato; la scelta si fa in implementazione, senza cambiare cosa esporta l'entry radice. I metodi sincroni del contratto (`getUser()`, `subscribe`, `onAuthChange`) mantengono la firma, come in CR-153.
- Icone: il pacchetto di un provider si carica solo quando quel provider è attivo. Le icone del provider predefinito compaiono senza flash.
- Senza un peer, l'errore è chiaro e compare solo all'uso.

### Criteri di accettazione
- [x] AC1: `libs/lazyModule` (import dinamico, modulo tenuto dopo il primo caricamento, errore «Install…»); `providers/firebase-sdk` (app, auth, Firestore, Realtime Database, Storage, ognuno un chunk). Test `optionalPeersFirebaseIcons`: con firebase, lucide e phosphor «non installati» il pacchetto si importa; i provider dicono di installare firebase solo all'uso; un'icona tiene il suo posto. Verificato anche sul `dist` in Node puro, con firebase, lucide, phosphor e supabase irrisolvibili: ESM e CJS passano. La 3.18.0 falliva con «Cannot find module lucide-react».
- [x] AC2: le firme dei provider Firebase non cambiano; caricato l'SDK, anche i tempi sono quelli di prima. Al primo uso `subscribe` e `onAuthChange` si collegano quando l'SDK è pronto. Unit test Firebase verdi: 84. Nuova suite `tests/integration/firebase/firebase-providers.test.ts`, che passa dai provider veri, verde sugli emulatori: 4 test, con auth anonima e `subscribe`. È stata eseguita su porte temporanee, perché gli emulatori di un altro progetto erano attivi. `test:integration` ora avvia anche l'emulatore auth.
- [x] AC3:
  - Al primo render `<App>` aspetta il provider attivo (`IconProvider` sospende), e `setProvider` carica il nuovo provider prima di mostrarlo.
  - `Icon` tiene il posto dell'icona finché il pacchetto non c'è; `IconPicker` si aggiorna quando il pacchetto è caricato.
  - `Table` passa dal provider attivo, con gli alias Phosphor `arrow-up-down` e `grip-vertical`.
  - Test `IconLazyProvider`: 2. Suite completa verde, 1189 test; build dello showcase verde; E2E di scaffolding 8 su 8.
  - Le icone non sono state confrontate a vista nel browser.
- [x] AC4: verificato in `llmnative-cms` con il pacchetto locale: tsc, test (508) e build verdi. Release minor 3.19.0.

---

## CR-153 — Peer opzionali (Supabase, Firebase) non caricati all'import in Node

**Stato:** ✅ done (3.17.1)
**Issue:** [#134](https://github.com/sherpadvisorylab/llmnative-react/issues/134)
**Priorità:** Media
**Dipende da:** CR-151

### Motivazione
`@supabase/supabase-js` è un peer opzionale, ma l'entry radice (`dist/index.js`, `dist/index.mjs`) lo carica in testa (`require("@supabase/supabase-js")` / import statico del namespace). Il fix della 3.17.0 fa compilare un'app Vite senza Supabase, ma in Node (Vitest, SSR, script) l'import di `@llmnative/react` fallisce con «module not found» se Supabase non è installato. `llmnative-cms` (su Firebase) deve tenere `@supabase/supabase-js` come devDependency solo per far girare i test.

### Scope
- Caricare l'SDK Supabase solo quando si usa un provider Supabase (import dinamico all'avvio del provider, o un entry separato come `@llmnative/react/supabase`), senza cambiare cosa esporta l'entry radice.
- Stessa verifica per `firebase`, anch'esso peer opzionale caricato dall'entry radice.
- Senza il peer, l'errore resta chiaro («Install @supabase/supabase-js…») e compare solo all'uso di un provider Supabase.

### Criteri di accettazione
- [x] AC1: un test in Node conferma che l'import di `@llmnative/react` funziona senza `@supabase/supabase-js` installato. Il test è `tests/unit/providers/supabaseOptionalPeer.test.ts`: lì l'SDK lancia un errore al caricamento, il pacchetto si importa comunque e l'errore «Install…» compare solo all'uso. La verifica è stata ripetuta sul `dist` in Node puro, con l'SDK reso irrisolvibile: l'import ESM e il `require` CJS passano. Prima del fix il `require` falliva con «Cannot find module».
- [x] AC2: i provider Supabase restano invariati nel comportamento e gli unit test data e auth sono verdi. Le firme sincrone restano: `subscribe` e `onAuthChange` si collegano quando il client è pronto, `getUser()` dà `null` finché l'SDK non è caricato. L'integrazione con l'emulatore non è stata eseguita: Docker non era attivo, e comunque quei test usano `createClient` direttamente, non i provider.
- [x] AC3: release patch 3.17.1. I test (1180) e lo scaffolding E2E (8 casi su 8) sono verdi. La verifica nel consumer `llmnative-cms` è fatta, senza `@supabase/supabase-js` installato: tsc, test (508 su 508) e build verdi. Commit CMS `dfa2260`.

**Firebase:** la verifica prevista dallo scope è stata fatta. `firebase/*` e i provider di icone (`lucide-react`, `@phosphor-icons/react`) si caricano ancora all'import. I provider Firebase usano l'SDK in modo sincrono, quindi il lavoro passa a CR-154 (#135).

---

## CR-152 — PageBar: briciole a più livelli e un posto accanto al titolo

**Stato:** ✅ done (3.18.0)
**Issue:** [#133](https://github.com/sherpadvisorylab/llmnative-react/issues/133)
**Priorità:** Media
**Dipende da:** CR-151

### Motivazione
`llmnative-cms` non può portare la sua barra in alto su `PageBar`/`PageTitle` (CR-151) senza perdere quello che mostra oggi. Gli switcher di tenant e sito e i bottoni dell'app restano nell'header del consumer, ai lati di `<PageBar />`; mancano invece due cose della pagina:
- le briciole a più livelli: `PageTitle` ha un solo `parent`, il CMS ha percorsi come `Library › Components › Edit component` o `Site › Settings › Email`;
- un posto accanto al titolo, prima delle azioni, per un controllo che riguarda la pagina aperta (lo switcher della lingua della Page, con lo stato di traduzione di ogni lingua).

Il CMS usa anche il titolo come nodo interattivo (lo switcher dell'entità: un menu per passare a un'altra Page/Component della stessa lista): `title` è già un `ReactNode`, ma va disegnato bene dentro l'`h1` (niente troncamento del menu, nome accessibile).

### Scope
- `PageTitle.parents`: la catena delle pagine sopra, dalla più alta (`{ label, to }[]`), con i separatori; `parent` resta come scorciatoia di un livello. Su schermi stretti i livelli intermedi si riducono (ellissi con il percorso completo nel `title`), il genitore diretto resta.
- `PageTitle.after`: un nodo subito dopo il titolo, prima delle azioni (uno switcher, un badge di stato).
- Un `title` interattivo (un menu) dentro l'`h1`: troncato il testo, non il menu; esempio nei docs.
- Nessuna modifica a `PageBar`: le zone dell'app restano dell'header del consumer (docs con l'esempio: menu, switcher, `<PageBar />`, azioni dell'app).

### Criteri di accettazione
- [x] AC1: `parents` disegna la catena con i link e i separatori. `parent` resta invariato, come scorciatoia di un livello. Su schermo stretto i livelli prima del genitore diretto vanno in un menu `…` (`Dropdown`, i18n `breadcrumbs.more`); è un menu e non un `title`, quindi funziona anche al tocco.
- [x] AC2: `after` sta tra il titolo e le azioni. Quando il `title` è un nodo, l'`h1` non lo tronca e il menu si apre in un portal; `label` dà il nome all'heading. Test: 4 in `AppShell.test.tsx` (1184 verdi).
- [x] AC3: docs in `llms-full.txt`; sezione nello showcase (pagina Breadcrumbs, 6 lingue, build Vite verde); release minor 3.18.0. Verifica nel consumer `llmnative-cms`: l'Header disegna `PageTitle` con `parents`, lo switcher dell'entità come `title`, la lingua in `after` e le azioni della pagina; tsc, test (508) e build verdi con il pacchetto locale. Non verificato nel browser. Restano lavoro del CMS gli `h1` delle pagine, che duplicherebbero il titolo della barra, e l'adozione di `PageBarProvider`/`PageBar`.

---

## CR-151 — Layout a sidebar piena: titolo e azioni della pagina nella barra, account nella sidebar

**Stato:** ✅ done
**Issue:** [#132](https://github.com/sherpadvisorylab/llmnative-react/issues/132)
**Priorità:** Media

### Motivazione
Il layout dei gestionali moderni: la sidebar a tutta altezza, con il marchio in testata e l'account nel piede, e la barra in alto che porta il titolo e le azioni della pagina. Il contenuto guadagna lo spazio che oggi prendono briciole, titolo e sottotitolo.

### Scope
- `PageBarProvider`, `PageBar` (titolo, icona, genitore, azioni della pagina; le briciole quando la pagina non dà un titolo) e `PageTitle` (portal nella barra: le azioni conservano i contesti della pagina; senza provider al suo posto).
- `SideNav`: `header` e `footer` anche come funzioni (`{ expanded, collapsed, toggle }`) sempre disegnate; `collapseButtonPlacement: 'header'` per il bottone in testata.
- `AccountMenu`: avatar, nome e una riga, il menu verso l'alto con le voci dell'app ed Esci; ridotto solo l'avatar.
- Scaffolding: il layout a sidebar piena predefinito per ogni template e tema; quello di prima con `--layout topbar`.
- Correzione: un'app senza `@supabase/supabase-js` (peer opzionale) torna a compilare con Vite 8; le icone Phosphor della sidebar e dell'account.

### Criteri di accettazione
- [x] AC1: il titolo e le azioni di una pagina stanno nella barra; senza titolo le briciole.
- [x] AC2: sidebar ridotta a icone dalla testata; account nel piede con il suo menu.
- [x] AC3: scaffolding con le due varianti (E2E: 8 progetti, tipi e build); test (5), docs (`llms-full.txt`); release minor 3.17.0.

---

## CR-150.1 — Calendar: colonne allineate e fill

**Stato:** ✅ done
**Issue:** [#131](https://github.com/sherpadvisorylab/llmnative-react/issues/131)

La testata e la fascia di tutto il giorno della griglia oraria tengono lo spazio della barra di scorrimento del corpo (`scrollbar-gutter: stable`): le colonne sono allineate. `fill`: il calendario prende l'altezza del contenitore; griglia oraria, mese (settimane che si dividono l'altezza) ed elenco lo riempiono e scorrono dentro. Test: 1 (11 del calendario). Docs; release patch 3.16.1.

---

## CR-150 — Calendar: calendario a giorno, settimana, mese ed elenco

**Stato:** ✅ done
**Issue:** [#130](https://github.com/sherpadvisorylab/llmnative-react/issues/130)
**Priorità:** Media

### Motivazione
Le app gestionali mostrano attività e appuntamenti di più persone: serve un calendario come quelli di uso comune (viste a giorno, settimana, mese, elenco; più calendari con il loro colore da mostrare o nascondere), leggero, nel sistema di temi, icone e lingue del framework, senza una libreria esterna.

### Scope
- `Calendar`: barra con Oggi, precedente/successivo, periodo e scelta della vista (`views`); viste `day`, `week` (griglia oraria, eventi affiancati se si sovrappongono, eventi di tutto il giorno in alto, linea dell'ora attuale, apertura su `scrollToHour`), `month` (al massimo alcuni eventi per giorno, poi «+N altri» che apre il giorno), `agenda` (elenco per giorno).
- Colonna laterale (`sidebar`): mini-mese per saltare a una data; `calendars` (id, label, colore del tema, descrizione) con la spunta controllata o non controllata (`selectedCalendarIds`, `onSelectedCalendarsChange`, `maxSelected`).
- Dati dall'app: `events` (id, calendarId, title, start, end, allDay, icon, color, description), `onRangeChange` con il periodo visibile, `onEventClick`, `onSlotClick` (predisposto per creare), `renderEvent`, `loading`, `actions` nella barra.
- Stato controllato o no di vista e data (`view`/`defaultView`, `date`/`defaultDate`); `weekStartsOn`; date e nomi con `Intl` nella lingua dell'app; i18n `calendar` in 6 lingue; tastiera e ARIA; su schermi stretti la vista `agenda` o `day`.
- Funzioni pure esportate per il calcolo (periodo di una vista, griglia del mese, disposizione degli eventi sovrapposti).

### Criteri di accettazione
- [x] AC1: le quattro viste mostrano gli eventi nel periodo giusto; le sovrapposizioni stanno affiancate; il mese limita gli eventi per giorno con «+N altri».
- [x] AC2: navigazione (Oggi, precedente/successivo, vista) e `onRangeChange` con il periodo visibile; calendari con colore e spunta.
- [x] AC3: clic su evento e su uno spazio vuoto; tastiera e ARIA.
- [x] AC4: test (10), docs (`llms-full.txt`), testi del componente in 6 lingue, pagina di showcase; release minor 3.16.0.

---

## CR-149 — DonutChart: un intero diviso in fette

**Stato:** ✅ done
**Issue:** [#129](https://github.com/sherpadvisorylab/llmnative-react/issues/129)
**Priorità:** Media

### Motivazione
Mostrare come si divide un intero (una provvigione fatta 100: chi prende cosa) in modo leggibile a colpo d'occhio: le barre del modulo charts non danno l'idea della parte sul tutto.

### Scope
- `DonutChart` nel modulo charts: fette con i colori del tema (slot o token), valore al centro (`center`, di default la somma), `total` maggiore delle fette lascia il resto come traccia vuota.
- Legenda con etichetta e valore di ogni fetta; hover/focus alza la fetta e sbiadisce le altre, anche passando sulla legenda; `activeId`; `onSliceClick`.
- Tooltip con la quota sul totale; tabella sr-only; animazione (spenta con `prefers-reduced-motion`); stato vuoto.

### Criteri di accettazione
- [x] AC1: una fetta per valore sopra zero, del suo colore, in ordine; il resto di `total` come traccia.
- [x] AC2: tooltip con la quota, tastiera, clic; legenda e tabella con i valori.
- [x] AC3: test, docs (`llms-full.txt`), showcase in 6 lingue; release minor 3.15.0.

---

## CR-148.1 — IconPicker compatto

**Stato:** ✅ done
**Issue:** [#128](https://github.com/sherpadvisorylab/llmnative-react/issues/128)

L'icona nel titolo di una pagina che si cambia al clic: `compact` mostra solo il pulsante (nome nel tooltip), `iconSize` la dimensione dell'icona. Test e docs; release patch 3.14.1.

---

## CR-148 — IconPicker: scegliere un'icona del provider attivo

**Stato:** ✅ done
**Issue:** [#127](https://github.com/sherpadvisorylab/llmnative-react/issues/127)
**Priorità:** Media

### Motivazione
Un record con la sua icona (es. un prodotto) va scelto tra le icone della libreria dell'app, cercandole, senza scrivere il nome a mano.

### Scope
- `IconPicker`: pulsante con l'icona attuale; modale con ricerca, griglia (al massimo 240 risultati), Salva nel footer; `options`, `exclude` (l'attuale resta), `keywords`, `clearable`, `modalTitle`.
- `IconProviderAdapter.list()` opzionale; Lucide e Phosphor lo implementano; gli alias lo mantengono.
- Phosphor: risolve anche i nomi esportati solo con il suffisso `Icon`.

### Criteri di accettazione
- [x] AC1: la modale cerca per nome e `keywords`, sceglie e salva il nome nel campo.
- [x] AC2: `exclude` toglie i nomi presi tranne l'attuale; senza `options` le icone del provider attivo.
- [x] AC3: `list()` di Lucide e Phosphor restituisce solo nomi che `resolve` trova.
- [x] AC4: test, docs (`llms-full.txt`), showcase; release minor 3.14.0.

---

## CR-147 — Autocomplete con le opzioni raggruppate

**Stato:** ✅ done
**Issue:** [#126](https://github.com/sherpadvisorylab/llmnative-react/issues/126)
**Priorità:** Media
**Dipende da:** CR-135, CR-136

### Motivazione
Un campo a più valori (es. i destinatari di una mail) mostra opzioni di provenienza diversa: prima quelle del contesto, poi le altre per tipo. Senza intestazioni non si capisce a chi appartiene una voce.

### Scope
- `Autocomplete`: opzioni con `group` sotto un'intestazione per gruppo, sticky in alto mentre la lista scorre; prima le opzioni senza gruppo, poi i gruppi nell'ordine di `options`; filtro anche sul gruppo; tastiera che salta le intestazioni; "Crea" in fondo.
- `UploadDocument`/`UploadImage`: i formati di `accept` vanno a capo nella drop zone.

### Criteri di accettazione
- [x] AC1: intestazioni per gruppo, sticky durante lo scroll, non selezionabili.
- [x] AC2: frecce/Invio saltano le intestazioni; filtro per etichetta, valore o gruppo.
- [x] AC3: formati dell'Upload a capo in una colonna stretta.
- [x] AC4: test, docs (`llms-full.txt`), showcase; release minor 3.13.0.

---

## CR-146 — Allegati e header di risposta nelle mail inviate e lette

**Stato:** ✅ done
**Issue:** [#125](https://github.com/sherpadvisorylab/llmnative-react/issues/125)
**Priorità:** Media
**Dipende da:** CR-130

### Motivazione
Un'applicazione manda per mail un commento con i suoi allegati e deve riconoscere la risposta che torna nella sua casella: servono gli allegati e gli header di una risposta nell'invio, e gli stessi header nella lettura.

### Scope
- `EmailSendParams.attachments` (`filename`, `content` base64, `contentType`) con Resend, Brevo, Gmail (`multipart/mixed`).
- `EmailSendParams.headers`: solo `Message-ID`, `In-Reply-To`, `References` e `X-…`, valori senza a capo (header injection).
- `EmailMessage.messageId`, `inReplyTo`, `references` dai lettori Gmail e IMAP.

### Criteri di accettazione
- [x] AC1: gli allegati arrivano con i tre mittenti.
- [x] AC2: gli header in più arrivano; un nome non permesso o un valore con un a capo è rifiutato.
- [x] AC3: i lettori danno gli header di risposta.
- [x] AC4: test, documentazione; release minor.

---

## CR-145 — Viste personalizzate della Grid

**Stato:** ✅ done
**Issue:** [#124](https://github.com/sherpadvisorylab/llmnative-react/issues/124)
**Priorità:** Media
**Dipende da:** CR-138, CR-144

### Motivazione
Un'applicazione vuole mostrare le persone di una Grid anche come albero (il `NetworkCanvas`), dallo stesso switch di tabella, galleria e kanban, con la stessa ricerca e gli stessi filtri.

### Scope
- `views.custom: GridCustomView[]` (`id`, `label`, `icon`, `render(ctx)`), con `ctx.records` cercati/filtrati/ordinati, `ctx.runAction`, `ctx.onRecordClick`.
- `views.toggle: true` le offre dopo quelle di serie; un elenco le nomina per `id`; `view` accetta un `id`.
- `NetworkCanvas`: l'etichetta di un nodo va a capo su due righe.

### Criteri di accettazione
- [x] AC1: lo switch mostra le viste personalizzate con icona e nome.
- [x] AC2: la vista riceve le righe cercate e filtrate e il click su un record.
- [x] AC3: `view` iniziale su una vista personalizzata; elenco del toggle per id.
- [x] AC4: test, documentazione, showcase; release minor.

---

## CR-144 — NetworkCanvas, un albero a livelli su canvas

**Stato:** ✅ done
**Issue:** [#123](https://github.com/sherpadvisorylab/llmnative-react/issues/123)
**Priorità:** Media

### Motivazione
Un'applicazione disegna il network dei suoi collaboratori (chi ha invitato chi, fino a dieci livelli): una tabella non mostra la forma della rete. Serve un canvas con i livelli in fasce, i rami che si aprono, i gruppi quando un nodo ha molti figli, la ricerca.

### Scope
- `NetworkCanvas` su `@xyflow/react`, caricato con un import dinamico (come `ImageEditor`): nodi con `parentId`, layout ad albero dall'alto, una fascia numerata per livello (`rootLevel`, `levelLabel`).
- Rami aperti fino a `initialDepth`; il "+" sotto un nodo apre e chiude i suoi figli; oltre `collapseAfter` figli un nodo "+N" li mostra tutti.
- Ricerca per etichetta e descrizione (senza maiuscole né accenti): apre il ramo del risultato e lo centra; `focusId` fa lo stesso dalla pagina.
- Zoom, pan, minimappa, controlli; animazioni leggere delle posizioni, nessuna con `prefers-reduced-motion`.
- Tema (token del framework), icon provider, i18n `networkCanvas` in 6 lingue, showcase, documentazione.

### Criteri di accettazione
- [x] AC1: layout ad albero, padre centrato sui figli, fasce dei livelli.
- [x] AC2: apri/chiudi; "+N" che si espande al click; un ciclo nei dati non si disegna all'infinito.
- [x] AC3: ricerca che apre il ramo e centra il nodo.
- [x] AC4: zoom, pan, minimappa; animazioni rispettose di `prefers-reduced-motion`.
- [x] AC5: test unitari (layout e componente), showcase, documentazione; release minor.

---

## CR-143 — La modale di un'azione della Grid dà il suo controller del form al contenuto e al footer

**Stato:** ✅ done
**Issue:** [#122](https://github.com/sherpadvisorylab/llmnative-react/issues/122)
**Priorità:** Media
**Dipende da:** CR-142

### Motivazione
Visto in un'applicazione il 18/11/2026: una modale di modifica della Grid con il form dell'applicazione (`body`) aveva i pulsanti Salva/Annulla dentro il contenuto, sopra la zona pericolosa, invece che nel footer fisso della modale. Il footer personalizzato (`footer: (ctx) => …`) non poteva salvare il form del contenuto né sapere se stava salvando.

### Scope
- La modale di un'azione `modal` (e `delete`) della Grid è dentro `FormControllerContext` con il controller del form della Grid: un `Form` nel `body` lo usa con `controller={useContext(FormControllerContext)}`, un footer personalizzato salva con `useFormActions().save()` e mostra `isSaving`.
- Il footer di default (Salva della Grid) salva anche un form del `body` che usa quel controller.
- Documentazione e test.

### Criteri di accettazione
- [x] AC1: un footer personalizzato con `useFormActions().save()` salva il `Form` del `body` che usa il controller del contesto.
- [x] AC2: il comportamento delle modali con `form` della Grid non cambia.
- [x] AC3: release minor.

---

## CR-142 — DangerZone, e il Form che la usa al posto del pulsante Elimina

**Stato:** ✅ done
**Issue:** [#121](https://github.com/sherpadvisorylab/llmnative-react/issues/121)
**Priorità:** Media
**Dipende da:** —

### Motivazione
Visto in un'applicazione il 18/11/2026: nelle tabelle ogni riga aveva i pulsanti «Modifica» ed «Elimina»/«Disabilita» in rosso, pesanti da vedere e facili da premere per sbaglio. La convenzione delle applicazioni mature è aprire la scheda con un clic sulla riga e raccogliere le azioni pericolose in una «zona pericolosa» in fondo alla scheda; quelle che non si annullano chiedono di digitare una chiave.

### Scope
- Nuovo componente `DangerZone`: una sezione in fondo (bordo e titolo in tono distruttivo tenue) con un elenco di azioni, ciascuna con titolo, descrizione e pulsante. Ogni azione ha la sua conferma: nessuna, sì/no, oppure digitare una chiave (mostrata, copiabile con un pulsante, incollabile in un campo; il pulsante rosso si attiva solo quando la chiave coincide). `onConfirm` può restituire `false` per lasciare aperta la conferma.
- `Form` con un solo parametro nuovo, `dangerZone` (oggetto): valorizzato, il pulsante Elimina sparisce dal footer e la DangerZone compare in fondo al form; la sua prima azione è l'eliminazione del record (lo stesso `onDelete`/percorso di prima, conferma con la chiave), seguita da `actions` personalizzate. Senza `dangerZone`, il Form è com'era.
- i18n del namespace `dangerZone` nelle 6 lingue; documentazione (`llms-full.txt`, `AI_REFERENCE.md`), showcase, test.

### Criteri di accettazione
- [x] AC1: `DangerZone` mostra le azioni; la conferma con la chiave attiva il pulsante solo con la chiave esatta; il pulsante «Copia» copia la chiave.
- [x] AC2: un'azione senza conferma esegue subito; con sì/no chiede prima; `onConfirm` che restituisce `false` lascia aperta la conferma.
- [x] AC3: `Form` con `dangerZone`: niente Elimina nel footer, eliminazione come prima azione della DangerZone (stesso percorso o `onDelete`), poi le azioni personalizzate; un record nuovo non ha l'eliminazione.
- [x] AC4: `Form` senza `dangerZone` invariato.
- [x] AC5: i18n nelle 6 lingue, documentazione, showcase; release minor.

---

## CR-141 — Una collezione Firestore vuota lascia il caricamento

**Stato:** ✅ done
**Issue:** [#120](https://github.com/sherpadvisorylab/llmnative-react/issues/120)
**Priorità:** Alta
**Dipende da:** —

### Motivazione
Visto in un'applicazione il 17/11/2026: le Grid su collezioni vuote (settori, zone, tariffe) restavano in «Loading…» per sempre. Il listener di Firestore salta la prima istantanea vuota presa dalla cache, per non mostrare un attimo di «nessun dato», e aspetta quella del server; ma se il server conferma lo stesso risultato vuoto cambiano solo i metadati, e Firestore non emette niente se non gli si chiede `includeMetadataChanges`.

### Scope
- `FirestoreDataProvider.subscribe` di una collezione: `onSnapshot` con `{ includeMetadataChanges: true }`; resta saltata solo l'istantanea vuota dalla cache; una volta consegnati i record, un cambio dei soli metadati (nessun `docChanges`) non li riconsegna.
- Il listener di un documento non cambia (non salta niente). Supabase e il provider mock non hanno il problema.
- Test.

### Criteri di accettazione
- [x] AC1: una collezione vuota consegna `[]` quando arriva l'istantanea del server.
- [x] AC2: i record dalla cache arrivano subito; un cambio dei soli metadati non li riconsegna.
- [x] AC3: release patch.

---

## CR-140 — Repeat con i nomi completi, Switch su un booleano, annunci delle liste dentro la pagina

**Stato:** ✅ done
**Issue:** [#119](https://github.com/sherpadvisorylab/llmnative-react/issues/119)
**Priorità:** Alta
**Dipende da:** CR-139

### Motivazione
Tre difetti visti nel CRM il 17/11/2026:
- un campo di una riga di `Repeat` scritto con il nome completo, come nell'esempio della documentazione (`items.${index}.name`), riceveva il prefisso due volte (`items.0.0.name`): la modale si apriva vuota e salvava nel posto sbagliato;
- `Switch` (e `Checkbox`) in un `Form` restava spento con il valore `true` e scriveva `"on"`/`""`: confrontava con `valueChecked` (`"on"`);
- l'annuncio per gli screen reader di `SortableList` e del kanban della `Grid` (`sr-only`, assoluto) usciva da un contenitore che scorre non posizionato e allungava la pagina: una seconda barra di scorrimento, il footer che sale.

### Scope
- `setParentName`: un nome che comincia già con il prefisso della riga resta com'è; un nome relativo riceve il prefisso come prima.
- `useCheckboxField`: con un valore booleano (o un default booleano) il campo è acceso per `true` e scrive un booleano; altrimenti come prima.
- La radice di `SortableList` e del kanban è posizionata (`relative`).
- Test, documentazione di `Repeat`, CHANGELOG.

### Criteri di accettazione
- [x] AC1: in una riga di `Repeat` un campo con il nome relativo e uno con il nome completo leggono e scrivono `items.0.name`.
- [x] AC2: `Switch` con il valore `true` è acceso, spegnerlo scrive `false`; anche in una riga di `Repeat`; un valore non booleano resta come prima.
- [x] AC3: la radice di `SortableList` e del kanban ha `relative`.
- [x] AC4: release patch.

---

## CR-139 — SortableList: una card si clicca e apre il suo elemento

**Stato:** ✅ done
**Issue:** [#118](https://github.com/sherpadvisorylab/llmnative-react/issues/118)
**Priorità:** Media
**Dipende da:** CR-120

### Motivazione
Richiesta del 17/11/2026 da un consumer: i documenti di un prodotto si ordinano trascinandoli e un clic su un documento apre la sua modale. `SortableList` oggi ha card solo da leggere.

### Scope
- `SortableListCard` accetta `onClick`: la card diventa un pulsante.
- La maniglia (trascinamento e frecce) resta fuori dal pulsante e non lo attiva.
- I pulsanti di `trailing` restano fuori dal pulsante della card (un pulsante dentro un pulsante non è valido e il suo clic aprirebbe la card), posati sul bordo destro; la card tiene lo spazio per loro.
- Test, llms-full, changelog.

### Criteri di accettazione
- [x] AC1: un clic sulla card chiama `onClick`; un clic su un pulsante di `trailing` chiama solo il suo.
- [x] AC2: maniglia, frecce e trascinamento riordinano come prima senza aprire la card.
- [x] AC3: release minor.

---

## CR-138 — Grid con la vista kanban (board), accanto a tabella e galleria

**Stato:** ✅ done
**Issue:** [#117](https://github.com/sherpadvisorylab/llmnative-react/issues/117)
**Priorità:** Media
**Dipende da:** —

### Motivazione
Decisione dell'utente del 16/11/2026: un'applicazione che porta dei record lungo delle fasi (le Pratiche di un CRM in una Pipeline) li vuole vedere anche a colonne, una per fase, e spostarli da una colonna all'altra. Il kanban è una vista della `Grid`, non un componente a parte: la stessa ricerca, gli stessi filtri e lo stesso switch delle viste di tabella e galleria.

### Scope
- `GridLayout` con `"board"`; `views.board: GridBoardViewConfig` — `columns` (`{ id, label, hint?, className? }`, in ordine), `column` (campo o funzione che dà la colonna di un record), `renderCard(record, ctx)` (di default una card con i valori delle prime colonne della tabella), `onMove(record, to, from)` (spostamento ottimistico; `false` o un errore lo annullano), `canMove(record, to)`, `emptyColumn`, `columnClassName`, `heightClassName`.
- Spostamento con il trascinamento e da tastiera: un menu "Sposta in" su ogni card e le frecce sinistra/destra sulla card; un annuncio per chi usa uno screen reader.
- Colonne con l'intestazione sticky (nome e conteggio), scorrimento verticale per colonna e orizzontale sulla board; il clic su una card fa quello del clic su una riga.
- `views.toggle` accetta anche l'elenco delle viste (`['table', 'board']`); con `true` mostra tabella, galleria e — se configurata — la board.
- Testi i18n in tutte le lingue, icone dal provider, test, docs, showcase.

### Criteri di accettazione
- [x] AC1: la board mostra i record filtrati e cercati nelle loro colonne, con il conteggio e lo stato vuoto.
- [x] AC2: lo switch tabella/board conserva ricerca e filtri.
- [x] AC3: spostare una card (trascinamento, menu o tastiera) chiama `onMove` con le colonne; `false` o un errore la riportano indietro.
- [x] AC4: release minor.

---

## CR-137 — Il selettore dei modelli di Chatbot su AsyncDropdown: ricerca e gruppi, una sola volta

**Stato:** ✅ done
**Issue:** [#116](https://github.com/sherpadvisorylab/llmnative-react/issues/116)
**Priorità:** Media
**Dipende da:** CR-136

### Motivazione
Decisione dell'utente del 16/11/2026: il raggruppamento con le intestazioni sticky esisteva due volte, nel selettore dei modelli di `Chatbot` (CR-086, CR-121) e in `AsyncDropdown` (`getItemGroup`, CR-136). `Dropdown` resta il menu di base, `AsyncDropdown` la sua estensione con ricerca e gruppi; `Chatbot` usa `AsyncDropdown` e guadagna la ricerca tra i modelli.

### Scope
- `AsyncDropdown`: `renderGroupHeader(group)` per il contenuto dell'intestazione di un gruppo (es. il nome e un badge) e `getItemClassName(item)` per lo stile di una voce (es. un modello gratuito).
- `Chatbot`: il selettore dei modelli è un `AsyncDropdown` (in alto, a sinistra del composer) con la ricerca (etichetta, valore, gruppo), i gruppi con il loro badge (`groupBadge`), il prezzo a destra, i gratuiti evidenziati; il codice di raggruppamento proprio di `Chatbot` va via (`groupModelOptions` resta esportata, con la stessa logica).
- Test di `Chatbot` adeguati, showcase e verifica in Agentico.

### Criteri di accettazione
- [x] AC1: il selettore di `Chatbot` cerca e raggruppa con l'intestazione sticky, badge e prezzi come prima.
- [x] AC2: un solo raggruppamento nel framework (in `AsyncDropdown`).
- [x] AC3: API pubblica di `Chatbot` invariata; release minor.

---

## CR-136 — AsyncDropdown con i gruppi, e DropdownSelect: il campo con ricerca e gruppi; Select torna semplice

**Stato:** ✅ done (3.4.0)
**Issue:** [#115](https://github.com/sherpadvisorylab/llmnative-react/issues/115)
**Priorità:** Media
**Dipende da:** CR-135

### Motivazione
Decisione dell'utente del 16/11/2026, dopo CR-135: `Select` resta il campo semplice; la scelta tra molte opzioni raggruppate (i modelli di più provider) si fa con il menu che il framework ha già — `Dropdown` con le intestazioni sticky (il picker dei modelli di `Chatbot`) e `AsyncDropdown` con la ricerca — portato a un campo da form. CR-135 aveva messo ricerca e gruppi dentro `Select`.

### Scope
- `AsyncDropdown` con `getItemGroup(item)`: gli elementi raggruppati per gruppo (ordine di prima comparsa), ogni gruppo con la sua intestazione sticky sotto la casella di ricerca, che resta anch'essa ferma in cima; come il picker dei modelli di `Chatbot`.
- `DropdownSelect`: un campo da form (un valore, `name`, `label`, `required`, `validator`, `feedback`) su `AsyncDropdown`, con `options: { label, value, group?, hint? }[]` filtrate in locale per etichetta, valore e gruppo; il campo mostra "gruppo · etichetta"; un input nascosto con `name`.
- `Select`: tolto `searchable` (CR-135, pubblicato il giorno prima, usato solo dal consumer che lo chiede); resta la correzione che conserva `group` delle opzioni (`optgroup`).
- Test, docs, showcase (pagina AsyncDropdown).

### Verifica
Test: 4 (1115 verdi). Verifica visiva nello showcase (pagina AsyncDropdown) a 1280×520: ricerca ferma in cima e con il cursore all'apertura, intestazioni dei gruppi sticky sotto la ricerca durante lo scorrimento, filtro per gruppo.

### Criteri di accettazione
- [x] AC1: `AsyncDropdown` con `getItemGroup` mostra le intestazioni sticky durante lo scorrimento, la ricerca sempre a vista.
- [x] AC2: `DropdownSelect` cerca, sceglie e dà il valore al form come gli altri campi; Esc chiude solo il menu.
- [x] AC3: `Select` senza `searchable`, nativo come prima di CR-135.
- [x] AC4: release minor.

---

## CR-135 — Select con ricerca e gruppi con l'intestazione sticky

**Stato:** ✅ done (3.3.0) — `searchable` tolto in 3.4.0 da CR-136
**Issue:** [#114](https://github.com/sherpadvisorylab/llmnative-react/issues/114)
**Priorità:** Media

### Motivazione
Emersa il 16/11/2026 in un consumer (un CRM): la scelta del modello di ogni agente tra decine di modelli di più provider. Il `Select` nativo con `optgroup` non cerca e non tiene a vista il provider mentre si scorre; il picker raggruppato con header sticky esiste solo dentro `Chatbot` (CR-086), non come campo di un form; `Autocomplete` cerca ma è a più valori e senza gruppi.

### Scope
- `Select` con `searchable`: un combobox a un valore. Il campo mostra l'etichetta scelta; aperto, una casella di ricerca in cima e la lista delle opzioni raggruppate per `group` (ordine di prima comparsa) con l'intestazione del gruppo sticky in cima mentre si scorre, come il picker di `Chatbot`. La ricerca filtra su etichetta, valore e gruppo (senza accenti né maiuscole).
- Tastiera: frecce, Invio, Esc (chiude solo la lista, non la Modal), Tab; mouse; `aria` di combobox/listbox con i gruppi (`role="group"` con `aria-label`).
- Il valore resta una stringa come il `Select` nativo; il segnaposto (`placeholderOption`) come opzione vuota; un input nascosto con `name` per chi legge il form.
- i18n `select.search` (6 lingue); docs, showcase, test.

### Verifica
Test: 5. Verifica visiva nello showcase a 1280 px: intestazioni sticky durante lo scorrimento, ricerca, gruppi. Corretto anche `normalizeOption`, che perdeva `group`.

### Criteri di accettazione
- [x] AC1: con `searchable` si cerca e si sceglie un'opzione, il valore va al form come con il `Select` nativo.
- [x] AC2: i gruppi hanno l'intestazione sticky; senza `group` la lista è piatta.
- [x] AC3: tastiera e lettori di schermo; Esc non chiude la Modal.
- [x] AC4: senza `searchable` nulla cambia; release minor.

---

## CR-134 — Connettori AI: la pagina per collegare i provider, con l'archivio delle credenziali del progetto

**Stato:** ✅ done (3.2.0)
**Issue:** [#113](https://github.com/sherpadvisorylab/llmnative-react/issues/113)
**Priorità:** Alta
**Dipende da:** CR-132, CR-133

### Motivazione
Emersa il 15/11/2026: lo studio di un consumer (Playbook) ha una sua schermata per collegare i provider AI (chiavi, più account per provider, ordine di preferenza, modelli, abbonamenti su un runner); un secondo consumer (un CRM) ne ha bisogno uguale, e Agentico la vuole nella sua modale delle impostazioni. Gli adapter descrivono già da sé i campi (`credentialFields`), la verifica (`validateApiKey`) e i modelli (`getCapabilities`): la pagina può nascere da loro, una volta sola, nel framework.

### Scope
- **`AIConnections`** (blocco) e una pagina pronta da menu: l'elenco dei provider registrati, per ciascuno lo stato (collegato, da collegare, errore), "Collega" in una modale con i campi dell'adapter, verifica della connessione, i modelli con prezzo e **zona dei dati** (CR-132), più account per provider con ordine di preferenza, ordine dei provider.
- **Porta dell'archivio** (`AIConnectionStore`), implementata dal progetto: `list()` (cosa è collegato, senza valori segreti), `save(provider, account, fields)`, `remove`, `reorder`, `test`. I segreti restano dove li tiene il progetto (server, Firestore protetto…): la pagina non li rilegge mai, come per la chiave della posta. Un adattatore pronto per il server con il proxy di CR-102.
- **Connettori del progetto**: oltre ai provider AI, il progetto registra connettori propri con un loro flusso (es. l'abbonamento di Claude Code o di opencode su un runner). Un connettore dichiara i campi che chiede, tra cui **dove sta il runner** (indirizzo e accesso), così due progetti possono usare lo stesso runner; la pagina li mostra accanto ai provider con il badge "Abbonamento".
- **Regole dal codice**: provider ammessi, nascosti, in sola lettura; zona dei dati consigliata (avviso sui modelli fuori zona) o richiesta (blocco), come dichiara il progetto.
- Tema, i18n (6 lingue), docs, showcase, test.

### Criteri di accettazione
- [x] AC1: un progetto mostra la pagina con i soli provider registrati e salva tramite la sua porta; nessun segreto torna al browser dopo il salvataggio.
- [x] AC2: più account per provider e ordine dei provider, come nello studio.
- [x] AC3: un connettore del progetto con runner configurabile (indirizzo, accesso) compare e si collega dalla stessa pagina.
- [x] AC4: zona dei dati visibile per ogni modello; la regola di zona del progetto avvisa o blocca come dichiarato.
- [x] AC5: release minor; l'adozione nello studio (Playbook) e nel CRM è lavoro dei consumer, fatto subito dopo con la release.

---

## CR-133 — Provider AI Vertex: Gemini e Claude su Google Cloud, con l'account di servizio e la località

**Stato:** ✅ done (3.2.0)
**Issue:** [#112](https://github.com/sherpadvisorylab/llmnative-react/issues/112)
**Priorità:** Alta
**Dipende da:** CR-132

### Motivazione
Emersa il 15/11/2026: un consumer (un CRM) vuole i suoi agenti su Vertex AI, pagati a consumo sul conto Google Cloud ed elaborati in UE; oggi lo fa con Genkit, fuori dal framework. Verifica reale dello stesso giorno: in UE i Gemini recenti rispondono solo sull'endpoint multi-regione `eu` (`aiplatform.eu.rep.googleapis.com`), non sulle regioni singole; i Claude 5.x sono nel catalogo `eu` ma con quota da chiedere; alcuni id (es. `gemini-3-flash-preview`) esistono solo su `global`.

### Scope
- **Adapter `vertex`** con tutte le funzioni degli altri: `complete` (testo, allegati e visione, ragionamento, temperatura), output strutturato (CR-132), `getCapabilities` con i modelli presi dal catalogo dell'endpoint (`publishers/google/models`, `publishers/anthropic/models`), prezzi (models.dev), verifica della connessione.
- **Credenziali**: progetto, località (`eu`, `us`, `global` o una regione) e account di servizio; sul server anche l'identità del server (ADC) senza file. Token firmato dall'account di servizio (riuso di `GoogleServiceAccountProvider`), rinnovato prima della scadenza.
- **Dal browser**: il proxy di CR-102 impara a mettere un token Bearer generato dal server al posto della chiave (`serverCredentials`); il browser non vede mai il JSON dell'account.
- **Zona dei dati** di ogni modello dalla località (`eu` → `eu`; `global` → `global`, nessuna garanzia).
- Gemini con `generateContent`, Claude con `rawPredict` (formato Anthropic), dietro lo stesso adapter.
- Disponibile anche dall'entry `@llmnative/react/server`.
- Docs (endpoint `eu`, quota dei modelli Claude), test con fetch finto, prova reale documentata.

### Verifica
Prova reale il 15/11/2026 dal bundle server su un progetto con Vertex attivo, località `eu`: `gemini-3.5-flash-lite`, `gemini-3.5-flash` e `gemini-4-argon` danno dati validi sullo schema con i token; `claude-haiku-5-5` dà `quota` (429, quota iniziale 0); `gemini-3-flash` dà `not-found`; 23 modelli di testo nel catalogo `eu`, tutti con prezzo.

### Criteri di accettazione
- [x] AC1: un progetto chiama Gemini su `eu` dal server con ADC e dal browser tramite il proxy, con la stessa API degli altri provider.
- [x] AC2: i modelli offerti sono quelli del catalogo dell'endpoint scelto, ciascuno con la zona dei dati.
- [x] AC3: output strutturato nativo (`responseSchema`) per Gemini; per Claude come da CR-132.
- [x] AC4: errori senza segreti né testo del prompt; modello assente (404), quota (429) e permesso (403) distinti.
- [x] AC5: release minor.

---

## CR-132 — Provider AI: risposte strutturate decise dal progetto e zona dei dati dei modelli

**Stato:** ✅ done (3.2.0)
**Issue:** [#111](https://github.com/sherpadvisorylab/llmnative-react/issues/111)
**Priorità:** Alta

### Motivazione
Emersa il 15/11/2026: gli agenti di un consumer (un CRM) vogliono la risposta in un formato che decide il progetto (uno schema JSON per agente), qualunque sia il provider scelto; oggi il contratto `AIProvider` restituisce solo testo e il consumer valida a mano. Lo stesso consumer vuole scegliere il provider per agente sapendo **dove viene elaborato il dato** da ogni modello, cosa che nessun descrittore dice.

### Scope
- **`complete({ …, output: { schema, name? } })`**: il progetto passa uno schema JSON; il risultato porta `data` già validato, oltre al testo. Ogni adapter usa il modo nativo dove c'è (Gemini/Vertex `responseSchema`, OpenAI e compatibili `response_format: json_schema`, Anthropic output strutturato o tool forzato); dove manca, il framework **istruisce il modello** con lo schema nel prompt, estrae il JSON dalla risposta, lo valida e, se non va, fa **un** tentativo di correzione con l'errore di validazione. Fallito anche quello: errore `invalid-output` con il motivo, mai dati non validi.
- **Capacità** del modello: `structuredOutput: 'native' | 'prompted'`, per mostrarla nelle pagine.
- **Validatore JSON Schema** del framework, sul sottoinsieme che i provider accettano (object, array, string con enum, number, integer, boolean, required, description), esportato anche da solo.
- **Zona dei dati** su `AIModelDescriptor`: `dataRegion: 'eu' | 'us' | 'global' | … | 'unknown'`, con la fonte (dal provider, dall'endpoint configurato, dalla documentazione). Default `unknown`; ogni adapter mette solo quella che il suo endpoint garantisce, mai una supposta.
- Docs (`llms-full.txt`), test per ogni adapter e per il ramo istruito.

### Criteri di accettazione
- [x] AC1: lo stesso schema dà `data` validato con almeno Gemini, OpenAI, Anthropic e un provider senza modo nativo.
- [x] AC2: una risposta non conforme produce un solo tentativo di correzione, poi `invalid-output`.
- [x] AC3: ogni modello ha `dataRegion`, `unknown` se il provider non la dichiara.
- [x] AC4: retrocompatibile (senza `output` nulla cambia); release minor.

---

## CR-131 — SectionNav: menu delle sezioni di una pagina, con la sezione corrente

**Stato:** ✅ done (3.1.0)
**Issue:** [#110](https://github.com/sherpadvisorylab/llmnative-react/issues/110)
**Priorità:** Media

### Motivazione
Emersa il 15/11/2026 rifacendo la pagina Impostazioni di un consumer (un CRM): tante sezioni in una colonna (configurazione e dati), come le pagine di impostazioni di Stripe, Linear, Vercel e GitHub, con un menu che resta fermo a lato, dice in che sezione si è e porta a ciascuna. Il framework non ha né il menu né un blocco di sezione con un'ancora: il consumer dovrebbe scrivere a mano IntersectionObserver, scroll, hash e layout responsive.

### Scope
- **`SectionNav`**: il menu delle sezioni (`sections: { id, label, icon?, badge?, group? }[]`). Su schermi larghi una colonna verticale `sticky`, raggruppata per `group`; su schermi stretti una fila orizzontale che scorre, `sticky` in alto. La voce della sezione visibile è evidenziata (`aria-current="location"`); il clic porta alla sezione (scorrimento morbido, istantaneo con `prefers-reduced-motion`), ne aggiorna l'hash dell'indirizzo senza navigare e le sposta il focus. All'apertura con un hash va a quella sezione.
- **`useActiveSection(ids, { offset, menu })`**: la sezione corrente, come la vede chi legge: l'ultima il cui inizio ha passato la linea sotto l'header (e sotto la fila del menu su schermi stretti), misurata nell'area che scorre (la finestra o il `main` del layout); in fondo alla pagina resta quella scelta. `goToSection(id)`.
- **`PageSection`**: una sezione con `id` (ancora), titolo, descrizione, azioni a destra e `scroll-margin` per non finire sotto un header fisso.
- **`SectionLayout`**: menu e contenuto affiancati (menu sopra su schermi stretti), con `offset` per l'header dell'app.
- Tema (`SectionNav`, `PageSection`), i18n `common.pageSections` (6 lingue), docs, showcase, test.

### Criteri di accettazione
- [x] AC1: il menu evidenzia la sezione visibile e porta a quella cliccata, aggiornando l'hash senza una navigazione del router; un hash all'apertura porta alla sua sezione.
- [x] AC2: tastiera e lettori di schermo: link veri, `nav` con etichetta tradotta, `aria-current`, focus sulla sezione raggiunta; movimento ridotto rispettato.
- [x] AC3: su schermi stretti il menu diventa una fila orizzontale `sticky`, senza scroll orizzontale della pagina.
- [x] AC4: test, `llms-full.txt`, showcase, CHANGELOG, release minor.

---

## CR-130 — Mail: categorie `emailSend` ed `emailRead`, Resend, Brevo, Gmail e IMAP

**Stato:** ✅ done (3.0.0)
**Issue:** [#109](https://github.com/sherpadvisorylab/llmnative-react/issues/109)
**Priorità:** Alta

### Motivazione
Emersa il 15/11/2026 portando un consumer (un CRM su Firebase) a spedire e leggere mail con i provider del framework. La categoria `email` ha un solo contratto, `send({ to, bcc, subject, message })`, e un solo adattatore, `GmailEmailProvider`, che vive nel browser (token OAuth di Google Identity Services). Le schede di `EMAIL_PROVIDER_DEFINITIONS` (Resend, SendGrid, …) non hanno un adattatore, Brevo manca. Leggere una casella non è previsto: il consumer ha scritto da sé l'invio con Resend, la lettura di Gmail (watch su Pub/Sub, history) e quella IMAP, tutte su un server.

La soluzione è separare le due cose che fa una casella, ognuna con il suo contratto e i suoi adattatori come le altre categorie, così il codice dell'app non cambia se cambia il provider: `emailSend` (spedire) ed `emailRead` (leggere le mail nuove a partire da un cursore). È un cambiamento incompatibile: la categoria `email` sparisce senza alias.

### Scope
- **Categorie**: `emailSend` (`EmailSendAdapter`) ed `emailRead` (`EmailReadAdapter`) al posto di `email` in `ProviderAdapterMap`, `ServicesConfig`, `providers.custom`, `<App>`; hook `useEmailSendProvider(name?)` e `useEmailReadProvider(name?)` al posto di `useEmailProvider`.
- **Invio**: `send({ from?, to, cc?, bcc?, replyTo?, subject, html?, text?, threadId? })` → `{ id, threadId? }`; indirizzi come stringa o `{ email, name }`. Adattatori `ResendEmailSender` e `BrevoEmailSender` (`{ apiKey, from }`, solo `fetch`) e `GmailEmailSender` (token del browser come oggi, oppure client OAuth + refresh token su un server). Il driver `gmail` del manifest diventa di `emailSend`.
- **Lettura**: `start()` → `{ cursor, expiresAt? }` (da adesso: le mail già presenti restano fuori), `read(cursor, { limit? })` → `{ messages, cursor }` con `EmailMessage` (`id`, `threadId`, `from`, `to`, `subject`, `date` ISO, `text`, `direction`). Un cursore non più valido riparte da adesso, senza leggere il passato. Adattatori `GmailEmailReader` (watch su un topic Pub/Sub, history; `decodeGmailPushNotification`) e `ImapEmailReader` (per UID, UIDVALIDITY; `imapflow` e `mailparser` come peer opzionali, caricati solo quando serve).
- **OAuth di Gmail sul server**: `createGmailOAuth({ clientId, clientSecret, redirectUri })` (URL di consenso, scambio del codice → indirizzo e refresh token), `GMAIL_SCOPES`.
- **Cursore per messaggio**: ogni `EmailMessage` ha il `cursor` dopo di sé, per riprendere dopo l'ultimo messaggio gestito.
- **Peer**: `firebase` e `@supabase/supabase-js` opzionali (un server che usa solo `/server` non li installa).
- **Errori**: `EmailProviderError` (`code`: `not-configured` | `invalid-message` | `unauthorized` | `rejected` | `rate-limited` | `unavailable` | `unknown`, `provider`, `status`), con un messaggio che non porta mai chiavi né corpo della risposta.
- **Schede**: `EMAIL_SEND_PROVIDER_DEFINITIONS` (con Brevo e Gmail) ed `EMAIL_READ_PROVIDER_DEFINITIONS` (Gmail, IMAP) al posto di `EMAIL_PROVIDER_DEFINITIONS`.
- **Entry `@llmnative/react/server`**: esporta adattatori, errori e OAuth di Gmail (niente React); l'entry principale esporta i contratti, gli hook e gli adattatori senza dipendenze Node.
- Rimossi `GmailEmailProvider`, `sendEmail` (helper di Gmail) e `libs/email.ts` (non usato).

### Criteri di accettazione
- [x] AC1: `emailSend` ed `emailRead` sono categorie del registro (`<App>`, `services`, `custom`, `setProvider`, hook); `email` non esiste più.
- [x] AC2: Resend, Brevo e Gmail spediscono lo stesso messaggio (mittente, destinatari, cc, bcc, risposta, testo e HTML) traducendolo nell'API di ciascuno; gli errori diventano `EmailProviderError` senza segreti.
- [x] AC3: Gmail e IMAP leggono dal cursore le mail nuove con lo stesso `EmailMessage`, rispettano `limit` riprendendo dal punto giusto e ripartono da adesso con un cursore scaduto (history di Gmail, UIDVALIDITY di IMAP).
- [x] AC4: `@llmnative/react/server` si importa in Node senza React; IMAP chiede `imapflow`/`mailparser` solo quando legge.
- [x] AC5: test degli adattatori (fetch e IMAP simulati), docs `docs/providers/email.md`, `llms-full.txt`, CHANGELOG, release 3.0.0.

---

## CR-129 — Letture uguali su ogni provider: errori alla pagina, `contains` e `limit`

**Stato:** ✅ done (2.4.0)
**Issue:** [#108](https://github.com/sherpadvisorylab/llmnative-react/issues/108)
**Priorità:** Alta

### Motivazione
Emersa il 14/11/2026 portando un consumer a leggere i dati in tempo reale dal data provider (pagine data-driven). Tre lacune costringono il consumer a scrivere codice suo:
- un'iscrizione che il database rifiuta (regole, indice mancante, rete) non arriva mai alla pagina: Firestore e Realtime Database la scrivono in console, Supabase restituisce una lista vuota. La pagina resta in caricamento o mostra «vuoto» invece dell'errore;
- non c'è un operatore «il campo lista contiene» né un `limit`: liste lunghe (un registro) si scaricano intere e un filtro su un array si fa a mano;
- `MockDataProvider` non segue un singolo record (`subscribe('/users/u1')`), mentre Firestore sì: lo stesso codice si comporta diversamente nei test.

La soluzione sta nell'adapter: lo stesso contratto e gli stessi operatori su ogni provider, tradotti nei comandi del database (o applicati nel browser dove il database non li ha), così il codice dell'app non cambia se cambia il database.

### Scope
- **Errori**: `DataProviderError` (`code`: `permission-denied` | `unauthenticated` | `invalid-query` | `unavailable` | `unknown`, `message`, `cause`, `path`); `DatabaseOptions.onError(error)` su `subscribe`. Ogni provider normalizza i suoi errori (Firestore, Realtime Database, Supabase) con un solo helper condiviso; senza `onError` il comportamento resta quello di prima.
- **Operatori**: `contains` (il campo lista contiene il valore) e `containsAny` (contiene almeno uno dei valori) in `Condition`. Firestore `array-contains`/`array-contains-any`, Supabase `contains`/`overlaps`, Realtime Database e Mock nel browser.
- **`limit`** in `DatabaseOptions` e `ReadOptions`: Firestore `limit()`, Supabase `.limit()`, Realtime Database `limitToFirst`/`limitToLast` secondo l'ordine (nel browser dopo i filtri che il database non applica), Mock dopo filtro e ordine.
- **`useDataSubscription(path, options)`**: `{ records, loading, error }` sopra `subscribe` con `onError`, per ogni provider.
- **`Grid`** con `path`: mostra l'errore di lettura (`common.loadError`, 6 lingue) invece della tabella vuota.
- **Mock**: `subscribe` su un record segue quel record, come Firestore.

### Criteri di accettazione
- [x] AC1: un'iscrizione rifiutata chiama `onError` con un `DataProviderError` normalizzato su Firestore, Realtime Database e Supabase; senza `onError` nulla cambia.
- [x] AC2: `contains`, `containsAny` e `limit` danno lo stesso risultato su Mock, Firestore, Supabase e Realtime Database (tradotti o applicati nel browser), in `read` e in `subscribe`.
- [x] AC3: `useDataSubscription` dà `loading`, poi i record o l'errore; `Grid` con `path` mostra l'errore.
- [x] AC4: Mock segue un singolo record come Firestore.
- [x] AC5: test (contratto condiviso e provider), `llms-full.txt`, CHANGELOG.

---

## CR-128 — Conferma di un'azione distruttiva e caricamento nella lingua dell'app

**Stato:** ✅ done (2.3.0)
**Issue:** [#107](https://github.com/sherpadvisorylab/llmnative-react/issues/107)
**Priorità:** Media

### Motivazione
Emersa il 14/11/2026 provando un consumer: la conferma di «Revoca» di un invito usa `ModalYesNo`, che offre solo «Sì» (primario, blu) e «No», mentre un'azione che non si annulla va nominata e segnata in rosso. Il `Loader` dice «Loading..» in ogni lingua (titolo scritto nei temi) e il caricamento di `Form` dice «Loading...».

### Scope
- `ModalYesNo`: `yesLabel`, `noLabel`, `danger` (bottone di conferma `danger`, l'altro per primo). Senza le nuove prop resta com'è.
- `Loader`: titolo del tema se c'è, altrimenti `common.loading`; i temi non scrivono più «Loading..». `Form` usa `common.loading`.

### Criteri di accettazione
- [x] AC1: con `danger`, `yesLabel`, `noLabel` la conferma mostra le parole date, la conferma è rossa e viene dopo l'altra.
- [x] AC2: senza le nuove prop, «Sì» primario e «No» come prima.
- [x] AC3: il `Loader` e il caricamento di `Form` sono nella lingua dell'app.
- [x] AC4: test, `llms-full.txt`, CHANGELOG.

---

## CR-127 — Schermate di accesso, gate senza redirect e pagine nello scaffolding

**Stato:** ✅ done (2.2.0)
**Issue:** [#106](https://github.com/sherpadvisorylab/llmnative-react/issues/106)
**Priorità:** Alta

### Motivazione

Emersa il 13/11/2026 da un consumer: ogni app rifà a mano le schermate di accesso (login, codice via email,
registrazione, recupero della password) e le impagina male; il framework ha solo `AuthButton`. Un'app
riservata vuole mostrare l'accesso al posto della pagina richiesta, senza una pagina di login e senza redirect:
dopo l'accesso la persona resta sull'indirizzo che aveva aperto. Lo scaffolding non ha pagine di accesso.

### Scope

- **Schermate** (`src/components/auth/`), indipendenti dal backend: ricevono le funzioni da chiamare (una
  promessa; un errore lanciato diventa il messaggio della schermata) e i link alle altre:
  - `AuthLayout`: la cornice di ogni schermata (marchio, titolo, descrizione, contenuto, piè di pagina, angolo
    per tema e lingua), centrata, nei token del tema, da 320 px in su.
  - `SignIn`: password (con "Password dimenticata?"), codice via email (email → codice), provider esterni
    (Google, Apple, GitHub, Microsoft…), in qualsiasi combinazione, con il separatore "oppure".
  - `SignUp`: nome (opzionale), email, password con i requisiti mostrati mentre si scrive, consenso ai termini
    (opzionale); poi "controlla la tua email" quando l'indirizzo va confermato.
  - `ForgotPassword`: email → conferma neutra (non dice se l'account esiste), nuovo invio con attesa.
  - `ResetPassword`: nuova password con i requisiti → conferma e link all'accesso; link scaduto.
  - `VerifyEmail`: attivazione dell'account, con il codice del link (verifica, riuscita, link scaduto) o in
    attesa della conferma (nuovo invio con attesa, "ho confermato").
  - `VerifyCode` e `OneTimeCodeInput`: codice di N cifre in caselle (incolla, avanzamento, cancella indietro,
    `one-time-code`), invio automatico a codice completo, nuovo invio con attesa, cambio email.
- **`AuthGate`** e `App.authGate`: senza sessione mostra la schermata d'accesso al posto della pagina (layout
  compreso), senza cambiare indirizzo; caricamento finché la sessione non è nota; `allow(user)` e `denied` per
  chi è entrato ma non è ammesso. `MenuItem.public` per le rotte aperte (registrazione, link di un'email).
- **Adapter**: metodi opzionali di `AuthProviderAdapter` — `whenReady`, `signUp`, `sendPasswordReset`,
  `confirmPasswordReset`, `sendEmailVerification`, `verifyEmail`, `requestEmailCode`, `verifyEmailCode` —
  implementati da Firebase e Supabase dove il servizio li ha; `MockAuthProvider` (`mockAuth`) di prova, in
  memoria; `useAuthFlows(provider?)` lega le schermate all'adapter.
- **Testi** nel dizionario `auth` in 6 lingue; i messaggi d'errore noti di Firebase e Supabase tradotti
  (`authErrorMessage`), mai il testo grezzo del servizio.
- **Scaffolding**: pagine `sign-up`, `forgot-password`, `reset-password`, `verify-email` pubbliche, gate attivo
  con l'accesso al posto della pagina, adapter `mockAuth` quando il provider è `mock`.

### Criteri di accettazione

- [x] AC1: ogni schermata si usa con la tastiera e un lettore di schermo (etichette, errori annunciati e legati
  al campo, focus sul primo campo e sul primo errore), con `autocomplete` corretti per i gestori di password.
- [x] AC2: `SignIn` combina password, codice via email e provider; un errore della funzione appare nella
  schermata, tradotto, senza perdere quanto scritto.
- [x] AC3: `OneTimeCodeInput` accetta un codice incollato, avanza e torna indietro, invia a codice completo.
- [x] AC4: `ForgotPassword` dà la stessa conferma con e senza account; i nuovi invii aspettano.
- [x] AC5: `AuthGate` mostra il caricamento, poi la pagina o l'accesso al suo posto senza cambiare indirizzo;
  dopo l'accesso la pagina richiesta; una rotta `public` non è mai coperta.
- [x] AC6: Firebase, Supabase e mock implementano i metodi che il servizio ha; `useAuthFlows` li lega.
- [x] AC7: le schermate a 1280 e 390 px, in chiaro e in scuro, su un progetto scaffoldato (screenshot).
- [x] AC8: test, `llms-full.txt`, CHANGELOG, showcase.

---

## CR-126 — Cornice dell'app dai temi, scaffolding allineato al tema

**Stato:** ✅ done (2.1.0)
**Issue:** [#105](https://github.com/sherpadvisorylab/llmnative-react/issues/105)
**Priorità:** Alta

### Motivazione

Emersa il 13/11/2026 guardando un consumer appena scaffoldato: `Header` e `Footer` dei template usano
`border-b`/`border-t` senza colore e con Tailwind 4 il bordo prende il colore del testo (una riga quasi nera). I
temi compilati dagli IDE portano solo i colori di base: title bar, side bar e status bar dell'IDE non arrivano
all'app. Il menu laterale mostra come voci vuote anche le rotte che non sono pagine (senza titolo, con parametri,
`*`). `create` propone solo `default`, `flat`, `cyber`.

### Scope

- Token di cornice opzionali in `ColorScale`: `header`, `headerForeground`, `headerBorder`, `sidebar`,
  `sidebarForeground`, `sidebarBorder`, `sidebarAccent`, `sidebarAccentForeground`, `footer`, `footerForeground`,
  `footerBorder`; `--rf-*` e utility Tailwind con ripiego sui token di base.
- Compilatore VS Code: title bar → header, side bar → sidebar (selezione → sidebarAccent), status bar → footer,
  con i default del registro di VS Code.
- Base CSS: un bordo senza colore usa `border` del tema.
- `SideNav` del tema di default sui token della sidebar; il menu salta le voci senza titolo, con parametri o `*`.
- Template `_shared` sui token di cornice, `globals.css` dello scaffolding con le nuove utility, `create` con tutti
  i temi (quelli degli IDE per primi).

### Criteri di accettazione

- [x] AC1: un tema VS Code compilato porta title bar, side bar e status bar del suo IDE, chiaro e scuro.
- [x] AC2: un tema senza token di cornice resta come prima.
- [x] AC3: `border`, `border-b`, `border-t` senza colore usano il bordo del tema.
- [x] AC4: il menu non mostra rotte senza titolo, con parametri o `*`.
- [x] AC5: un progetto scaffoldato ha header, sidebar e footer nei colori del tema (screenshot chiaro e scuro).
- [x] AC6: test, `llms-full.txt`, docs dei temi, CHANGELOG.

---

## CR-125 — Form d'azione con `onSubmit`, `Tel` e le prop di un codice su `Input`

**Stato:** ✅ done (2.0.0, breaking)
**Issue:** [#104](https://github.com/sherpadvisorylab/llmnative-react/issues/104)
**Priorità:** Alta

### Motivazione

Emersa il 12/11/2026 da un CR di un consumer: un agente AI, leggendo solo le note in linea, ha concluso che il
framework non ha un form d'invio. Un Form che esegue un'azione si scriveva con tre indizi (niente `path`,
`requireChanges={false}`, un `onSave` che restituisce `undefined`) e la nota di `onSave` era sbagliata. Mancavano
anche il tipo telefono e gli attributi di un codice monouso.

### Scope

- `onSubmit({ record })`: il Form d'azione. Non legge né scrive (nemmeno il record dell'hash della route), invia
  anche senza modifiche e con Invio in un campo, niente pulsante Salva, breadcrumb e "Salvato"; `onComplete`
  riceve `action: 'submit'`.
- `FormProps = FormSaveProps | FormSubmitProps`: `onSubmit` esclude `path`, `onSave`, `onDelete`, `keyGenerator`
  nei tipi e a runtime (errore esplicito).
- **Breaking:** `requireChanges` rimosso; `FormFinallyArgs.action` include `'submit'`; l'errore di
  `onSave`/`onSubmit` appare nell'avviso del Form e `save()` restituisce `false` (rigetta solo con `showNotice={false}`).
- `onSave`/`onSubmit` possono restituire `false`: fallito, la pagina dice già perché (niente scrittura, avviso, `onComplete`).
- Note in linea di `path`, `onSave`, `onSubmit`, `showNotice` riscritte; `form.saveError` in 6 lingue.
- `Tel` (`type="tel"`, `autoComplete="tel"`), `'tel'` in `InputType`; `inputMode`, `maxLength`, `pattern`,
  `autoComplete` su `Input`.

### Criteri di accettazione

- [x] AC1: `onSubmit` riceve il record senza modifiche, non legge/scrive nel provider, non dice "Salvato"; Invio invia.
- [x] AC2: l'errore di `onSubmit` e di `onSave` appare nell'avviso del Form.
- [x] AC3: `onSubmit` con `path`/`onSave` è errore di tipo (`@ts-expect-error`) e a runtime.
- [x] AC4: `Tel` e le quattro prop arrivano all'`<input>`.
- [x] AC5: test (12), `docs/patterns/form.md`, `llms-full.txt`, CHANGELOG con la migrazione.

---

## CR-124 — Chatbot: allegati incollati dagli appunti

**Stato:** ✅ done (1.48.0)
**Issue:** [#103](https://github.com/sherpadvisorylab/llmnative-react/issues/103)
**Priorità:** Media

### Motivazione

Emersa nel Playbook l'11/11/2026: negli assistenti degli IDE uno screenshot si incolla nel prompt con Ctrl+V.
Chatbot prendeva i file scelti e trascinati, non quelli incollati.

### Scope

- Con `attachments`, i file negli appunti incollati nel testo diventano allegati (anteprima, rimovibili); un'immagine
  senza nome riceve `pasted-<data>.png`. Il testo incollato resta testo; senza `attachments` nulla cambia.

### Criteri di accettazione

- [x] AC1: un'immagine incollata diventa un allegato con la sua anteprima, inviato con `files`.
- [x] AC2: il testo incollato resta testo; senza `attachments` niente allegati.
- [x] AC3: test (2), llms-full, CHANGELOG.

---

## CR-123 — ChatActivity: il lavoro di un agente in una chat

**Stato:** ✅ done (1.47.0)
**Issue:** [#102](https://github.com/sherpadvisorylab/llmnative-react/issues/102)
**Priorità:** Media

### Motivazione

Emersa nel Playbook il 09/11/2026: la chat di una CR mostrava il registro di un turno di un agente come comandi
grezzi (`⚙ Bash git log | head; ls …`), difficile da leggere. Gli assistenti AI degli IDE mostrano invece cosa ha
fatto l'agente, raggruppato, con i comandi su richiesta e i file cambiati alla fine. Serve anche ad Agentico.

### Scope

- `ChatActivity` con un modello neutro: gruppi di passi (`steps`: icona, label, conteggio, dettagli, falliti,
  righe aperte da un pulsante), parole dell'agente (`text`, Markdown), esito (`end`), `files` con
  `onShowChanges`, `log` grezzo a un clic. Il consumer traduce il proprio registro negli item.
- i18n `chat.activity*` in 6 lingue; export, test, llms-full, llms, showcase, CHANGELOG.

### Criteri di accettazione

- [x] AC1: un gruppo per riga con icona, label, conteggio e dettagli; le righe si aprono e chiudono col pulsante.
- [x] AC2: il testo dell'agente in Markdown; l'esito ok o fallito.
- [x] AC3: i file con l'azione per vedere le modifiche; il registro grezzo e il ritorno ai passi.
- [x] AC4: testi dal dizionario (6 lingue); test (4), docs, showcase.

---

## CR-122 — Livello di ragionamento di una richiesta AI

**Stato:** ✅ done (1.46.0)
**Issue:** [#101](https://github.com/sherpadvisorylab/llmnative-react/issues/101)
**Priorità:** Alta

### Motivazione

Emersa nel Playbook il 06/11/2026: le chat di un'app (Agentico) impostano per provider quanto ragiona il modello;
via API non c'era modo di dirlo.

### Scope

- `AIRequestOptions.reasoning?: AIReasoningLevel` (`low`, `medium`, `high`, `max`).
- Anthropic: `output_config.effort` sui Claude 4.6 e successivi; `thinking: adaptive` anche su Opus 4.6-4.8 e
  Sonnet 4.6. Modelli più vecchi: niente.
- Formato OpenAI (OpenAI, OpenCode Zen e Go, DeepSeek, Groq, Mistral, GLM, Cloudflare): `reasoning_effort` solo sui
  modelli di ragionamento di OpenAI (serie o, GPT-5; `max` come `high`); OpenRouter: `reasoning.effort` su ogni modello.
- Gemini: non ancora (parametri diversi per generazione).

### Criteri di accettazione

- [x] AC1: senza `reasoning` la richiesta è invariata.
- [x] AC2: ogni formato manda il suo campo solo sui modelli che lo accettano.
- [x] AC3: test (3), llms-full, docs, CHANGELOG.

---

## CR-121 — Selettore del modello: nome scelto e badge del gruppo

**Stato:** ✅ done (1.45.0)
**Issue:** [#100](https://github.com/sherpadvisorylab/llmnative-react/issues/100)
**Priorità:** Media

### Motivazione

Emersa nel Playbook il 06/11/2026: i modelli di Agentico raggruppati per harness (Claude Code, opencode, API),
con valori opachi e un'indicazione di come si paga ogni gruppo.

### Scope

- Il trigger del selettore del modello mostra la `label` dell'opzione scelta; senza, la parte finale del ref.
- `ChatbotModelOption.groupBadge?: { label, variant? }`: Badge a destra nell'header sticky del gruppo.

### Criteri di accettazione

- [x] AC1: il trigger mostra la label dell'opzione scelta; senza opzione corrispondente, come prima.
- [x] AC2: `groupBadge` di un'opzione appare a destra nell'intestazione del suo gruppo.
- [x] AC3: test, docs, CHANGELOG.

---

## CR-120 — SortableList: card riordinabili

**Stato:** ✅ done (1.44.0)
**Issue:** [#99](https://github.com/sherpadvisorylab/llmnative-react/issues/99)
**Priorità:** Media

### Motivazione

Emersa nel Playbook il 05/11/2026: gli account di un provider (chiavi API, abbonamenti) sono in un ordine che
la persona sceglie e cambia trascinandoli; le card sono più leggibili delle righe di una tabella, ma solo le
righe di `Table` erano riordinabili.

### Scope

- `SortableList<TItem>`: `items`, `getKey`, `renderItem` (il contenuto di una `ListCard` compatta), `onReorder`
  (nuovo ordine e `{ fromIndex, toIndex, item }`), `label`, `numbered`, `disabled`, `emptyState`, classi.
- Maniglia trascinabile (HTML drag and drop, indicatore della posizione di rilascio) e frecce su/giù sulla
  maniglia; annuncio `aria-live` della nuova posizione. `moveItem` esportato.
- i18n `sortableList.handle` e `sortableList.moved` nelle 6 lingue; pagina dello showcase; llms-full.

### Criteri di accettazione

- [x] AC1: trascinare una card per la maniglia la sposta e chiama onReorder con il nuovo ordine e from/to.
- [x] AC2: frecce su/giù sulla maniglia spostano la card, con annuncio aria-live.
- [x] AC3: ogni card è una ListCard compatta (titolo, descrizione, meta, badge, azioni), nessuna primitiva nuova.
- [x] AC4: i18n nelle 6 lingue, pagina dello showcase, documentazione.

---

## CR-119 — Identità dei modelli: prezzi e offerte per provider

**Stato:** ✅ done (1.43.0)
**Issue:** [#98](https://github.com/sherpadvisorylab/llmnative-react/issues/98)
**Priorità:** Media

### Motivazione

Emersa nel Playbook il 05/11/2026: l'organizzazione ordina i provider collegati e un modello scelto per nome
gira sul primo che lo serve; tra i provider a consumo l'ordine automatico sceglie il più economico per quel
modello. Serve sapere, per un nome, tutti i provider che lo servono e a che prezzo.

### Scope

- `ModelIdentityEntry.cost?: { input, output }` (USD per 1M token) da models.dev, solo se numerici.
- `modelOffers(index, model, providers?)`: ogni provider che serve il modello (quelli dati nel loro ordine,
  altrimenti tutto il catalogo per chiave), con id stabile, `ref` e prezzo. Esportato anche da `/server`.

### Criteri di accettazione

- [x] AC1: `buildModelIdentityIndex` legge `cost.input` e `cost.output` numerici di models.dev.
- [x] AC2: `modelOffers` restituisce tutti i provider (o quelli dati, nel loro ordine) con id stabile, ref e prezzo.
- [x] AC3: `resolveModel` non cambia.

---

## CR-118 — Provider AI OpenCode Go

**Stato:** ✅ done (1.42.0)
**Issue:** [#97](https://github.com/sherpadvisorylab/llmnative-react/issues/97)
**Priorità:** Media

### Motivazione

Emersa nel Playbook il 05/11/2026: OpenCode Go è un abbonamento a prezzo fisso a una trentina di modelli,
usabile da client di terzi con una chiave API: l'alternativa consentita agli abbonamenti dei vendor via
OAuth, che i loro termini vietano fuori dai loro strumenti.

### Scope

- Provider `opencode-go`: Chat Completions su `https://opencode.ai/zen/go/v1`, `Authorization: Bearer`,
  `x-opencode-session` (il `logId`, altrimenti uno per richiesta: senza Go risponde 400 `MissingSessionID`).
- Modelli da `/zen/go/v1/models` (senza i gratuiti), prezzi da models.dev, host per le credenziali del
  server, `AIConfig.openCodeGoApiKey`, manifest. `completeOpenCode` condiviso con Zen.

### Criteri di accettazione

- [x] AC1: chiama l'endpoint di Go con la chiave e la sessione.
- [x] AC2: elenca i modelli di Go senza i gratuiti.
- [x] AC3: il provider `opencode` (Zen) non cambia.

---

## CR-117 — Form: requireChanges, form d'azione

**Stato:** ✅ done (1.41.0)
**Issue:** [#96](https://github.com/sherpadvisorylab/llmnative-react/issues/96)
**Priorità:** Media

### Motivazione

Emersa nel Playbook il 05/11/2026: un `Form` salva solo se un campo è cambiato ("No changes to save").
Giusto per un form che modifica un record, non per uno che esegue un'azione con valori proposti già
validi (avviare una release con la versione e le note proposte, chiudere una sessione con il titolo
proposto): lì il pulsante non faceva nulla e ogni pagina aggirava il controllo a mano.

### Scope

- `FormProps.requireChanges?: boolean`, default `true`.
- Con `false`: `save()` valida e chiama `onSave` anche senza modifiche; `saveDisabled` non dipende da
  `isDirty` (pulsante del footer, controller, scorciatoia); niente avviso "No changes to save".
- `isDirty` resta vero solo per le modifiche reali; validazione, bozze, notifiche e `onComplete` invariati.
- Test, llms-full, docs (patterns/form), versione 1.41.0.

### Criteri di accettazione

- [x] AC1: con `requireChanges={false}` un form non modificato chiama `onSave` con i valori iniziali.
- [x] AC2: con `requireChanges={false}` i campi obbligatori bloccano il salvataggio come prima.
- [x] AC3: senza la prop il comportamento è quello di prima (salvataggio disabilitato, "No changes to save", nessun `onSave`).

---

## CR-116 — Checkbox e Switch disabilitati, con il motivo

**Stato:** ✅ done (1.40.0)
**Issue:** [#95](https://github.com/sherpadvisorylab/llmnative-react/issues/95)
**Priorità:** Bassa

### Motivazione

Emersa nel Playbook il 03/11/2026: l'interruttore "Passa dalla CI" di una rotta non si può accendere
quando l'agente non committa. Va mostrato disabilitato, con il motivo al passaggio del mouse; `Switch` e
`Checkbox` avevano il `title` ma non `disabled`, che gli altri campi hanno.

### Scope

- `disabled` in `CheckboxProps`, per `Checkbox` e `Switch`: l'input non cambia né con il clic né da
  tastiera, opaco e con il cursore "non consentito".
- Il `title` anche sull'etichetta quando è disabilitato: un input disabilitato non riceve l'hover in ogni
  browser.
- llms-full, test.

### Criteri di accettazione

- [x] Disabilitato, l'input è `disabled` e l'etichetta dice il motivo nel suo `title`.
- [x] Abilitato, nulla cambia.

---

## CR-115 — MeasureBarList: misure affiancate, ognuna sulla sua scala

**Stato:** ✅ done (1.39.0; barre raggruppate in 1.39.1)
**Issue:** [#94](https://github.com/sherpadvisorylab/llmnative-react/issues/94)
**Priorità:** Media
**Dipende da:** CR-112 (charts)

### Motivazione

Emersa nel Playbook il 02/11/2026: le statistiche vogliono, per ogni agente su una riga sola, il tempo,
il costo e i token (divisi tra input e output) affiancati. Un `BarList` ha una sola scala: tempo e costo
insieme si schiacciano, e due `BarList` separati non si leggono per riga.

### Scope

- `MeasureBarList`: barre raggruppate. `columns` (le misure: id, nome, formato, colore, `parts`
  facoltative) e `rows` con un valore per misura (un numero, o uno per parte). Ogni elemento compare una
  volta, accanto le sue barre una sotto l'altra, una per misura, del suo colore (in legenda) e sulla sua
  scala; la barra di una misura con parti è divisa in proporzione, ogni parte del suo colore.
- Nota a destra con tono (`trailing`), tooltip con tutte le misure della riga (anche da tastiera),
  `onRowClick`, tabella dei dati, stato vuoto, motion.
- llms-full, showcase (6 lingue), test.

### Criteri di accettazione

- [x] Ogni misura è piena al suo massimo, indipendente dalle altre; ogni elemento compare una volta.
- [x] Le parti dividono la barra in proporzione; una parte di valore zero non si disegna.
- [x] Tooltip e tabella dei dati dicono ogni misura e le parti.

---

## CR-114 — SequenceColumnChart: colonne di segmenti in sequenza

**Stato:** ✅ done (1.38.0)
**Issue:** [#93](https://github.com/sherpadvisorylab/llmnative-react/issues/93)
**Priorità:** Media
**Dipende da:** CR-112 (charts)

### Motivazione

Emersa nel Playbook il 02/11/2026: le statistiche vogliono, per ogni CR, il tempo dei turni degli agenti
nell'ordine in cui sono avvenuti (architect → developer → reviewer → developer di rework → reviewer →
tester). `StackedColumnChart` ha un colore e un ordine fissi per serie, uguali in ogni colonna, e
fonde in un solo segmento una serie che torna: il rework sparisce.

### Scope

- `SequenceColumnChart`: `series` (id, etichetta, colore: la legenda) e `columns`, ognuna con i suoi
  `segments` `{ series, value }` dal basso verso l'alto, nell'ordine in cui sono avvenuti; una serie può
  tornare nella stessa colonna, con il suo colore, come segmento a sé.
- Tooltip con la sequenza numerata e il totale (anche da tastiera), righe in più per colonna,
  `onColumnClick`, tabella dei dati con la sequenza, stato vuoto, motion.
- i18n `charts.sequence` in 6 lingue; llms-full, showcase, test.

### Criteri di accettazione

- [x] L'ordine dei segmenti di ogni colonna è quello dato; una serie che torna è un segmento suo.
- [x] Un segmento di valore zero non si disegna.
- [x] Tooltip e tabella dei dati dicono la sequenza.

---

## CR-113 — Modal: overflow del body restituito com'era

**Stato:** ✅ done (1.37.3)
**Issue:** [#92](https://github.com/sherpadvisorylab/llmnative-react/issues/92)
**Priorità:** Media
**Dipende da:** —

### Motivazione

Emersa nel Playbook il 02/11/2026: chiudendo una `Modal` il framework scriveva `overflow: auto` sul
`body` (alla chiusura e allo smontaggio) invece di togliere l'`hidden` che aveva messo. Un layout che
tiene ferma la pagina con `body { overflow: hidden }` nel suo CSS (una shell dove scorre solo il
contenuto) si ritrovava la barra di scorrimento della finestra dopo ogni modale; due modali impilate
la facevano comparire anche da aperte.

### Scope

- Un conteggio delle modali aperte: la prima che si apre tiene lo stile inline `overflow` del `body`
  com'era (spesso nessuno) e mette `hidden`; l'ultima che si chiude lo rimette. Ogni modale lo
  restituisce una volta sola, alla chiusura o allo smontaggio.
- Test: modali impilate, il `body` lasciato senza `overflow` inline.

### Criteri di accettazione

- [x] Dopo la chiusura dell'ultima modale il `body` non ha `overflow` inline: decide il CSS del consumer.
- [x] Con due modali aperte, chiudere quella sopra non sblocca la pagina.

---

## CR-112 — Charts: grafici SVG del framework, senza dipendenze

**Stato:** ✅ done (1.37.0)
**Issue:** [#91](https://github.com/sherpadvisorylab/llmnative-react/issues/91)
**Priorità:** Alta
**Dipende da:** CR-013 (icon provider), motion system, i18n

### Motivazione

Emersa nel Playbook il 02/11/2026: la pagina Statistiche (costo per CR, valore e margine, lead time,
first-pass yield, flow efficiency, diagramma di flusso cumulativo, cycle time per fase, confronto
modello × agente) e il pannello per agente dell'Avanzamento hanno bisogno di grafici, e il framework
non ne ha. Un progetto consumer (un CRM) ne ha già scritti in casa: SVG a mano, senza librerie,
con animazioni, tooltip, legenda e larghezza adattiva (circa 1.300 righe). Portarli nel framework
li rende disponibili a tutti i consumer, con tema, modalità scura, icon provider e i18n del
framework, invece di riscriverli in ogni progetto. Il consumer potrà poi deprecare i suoi a favore
di questi (fuori da questa CR, nel suo repository).

### Scope

- Nuovo modulo `src/components/charts/`, esportato dalla radice: SVG puro, nessuna dipendenza
  nuova (nessun Recharts/ECharts), quindi niente lazy chunk.
- Grafici generici, portati dal consumer e resi generici (nessun formato di dominio):
  `ColumnChart`, `StackedColumnChart`, `LineChart`, `TimeSeriesChart`, `DivergingBarChart`,
  `MirrorColumnChart`, `BarList`, `Sparkline`, `Heatmap` (giorno × ora), `CalendarHeatmap`,
  `AnimatedNumber`.
- Nuovi, per le statistiche: `AreaChart` (anche impilato: diagramma di flusso cumulativo) e
  `ScatterChart` (punti con dimensione e colore per serie: costo contro rework).
- Parti comuni pubbliche: `ChartLegend`, `ChartTooltip` (portal, segue il puntatore e la tastiera),
  `useChartWidth` (ResizeObserver), scale e tick "nice", formattatori numerici con la locale
  (`Intl.NumberFormat`), formatter delle etichette passati dal consumer (`valueFormat`, `labelFormat`).
- Tema: colori dai token (`--rf-*`); palette categoriale `--rf-chart-1…8` aggiunta ai temi
  `default`, `flat`, `cyber` con la variante scura; griglia e assi dai token muted/border.
- Movimento: animazioni d'ingresso e di aggiornamento dal motion system, spente con
  `prefers-reduced-motion`.
- i18n: namespace `charts` in 6 lingue (nessun dato, legenda, totale, valori del tooltip).
- Accessibilità: `role="img"` e `aria-label`, tabella dei dati `sr-only` come alternativa testuale,
  tooltip raggiungibile da tastiera.
- Prop con le convenzioni del framework (`data`, `series`, `xKey`, `height`, `className`,
  `valueFormat`, `onPointClick`); nessun tipo del consumer.
- Fuori scope: i grafici di dominio del consumer (energia, batterie), la sua migrazione.

### Checklist

- [x] Issue GitHub aperta e collegata (`pending`), poi `in-progress` all'avvio
- [x] Modulo `charts`: comuni (legenda, tooltip, scale, larghezza, formattatori, motion)
- [x] Grafici portati e resi generici: `TimeSeriesChart` confluito in `LineChart` (banda min–max, baseline), `MirrorColumnChart` in `DivergingBarChart`, `WeekHourHeatmap` in `Heatmap` (righe × colonne qualunque)
- [x] `AreaChart` (impilato) e `ScatterChart`
- [x] Token `--rf-chart-1…8` in `globals.css`, chiari e scuri (i temi non cambiano contratto; il consumer li sovrascrive)
- [x] Namespace i18n `charts` in 6 lingue
- [x] Accessibilità: `role="img"`, `aria-label`, tabella `sr-only`, tastiera sul tooltip (fino a 40 aree)
- [x] Test (`tests/unit/components/Charts.test.tsx`, 15); contratto degli export pubblici
- [x] Docs (`llms-full.txt`: sezione Charts con esempi), showcase (pagina Charts, 6 lingue), CHANGELOG
- [x] Release 1.37.0. Gate: `tsc --noEmit` 0 errori, `npm test` 82 file / 943 test (il contratto degli export richiede la build aggiornata), `npm run build` OK, build dello showcase OK (pagina Charts 6,6 kB), `npm pack --dry-run` OK (1.845.400 B, 287 file)

---

## CR-111 — Menu dei comandi: descrizione del comando e ricerca nella descrizione

**Stato:** ✅ done (1.36.0) — parte framework; push, tag e pubblicazione npm a cura della sessione principale
**Issue:** [#90](https://github.com/sherpadvisorylab/llmnative-react/issues/90)
**Priorità:** Media
**Dipende da:** CR-047, CR-056

### Motivazione

Emersa nel Playbook il 27/10/2026: il `Chatbot` riceve `commands` (`EditorCommand[]`) e apre il menu
su "/", ma le voci mostrano solo `/name` e l'icona; `EditorCommand.description` è ignorata, quindi
chi scrive deve indovinare cosa fa un comando. Lo stesso in `RichText`; `CodeEditor` la mostrava già.

### Scope

- `Chatbot` (e quindi `Prompt`, che gli passa `commands`) e `RichText` passano `description` a
  `ContextMenu.Item`, che ha già lo slot: seconda riga `text-xs text-muted-foreground`, troncata.
- `ContextMenu`: larghezza massima del menu `min(28rem, 100vw − 1rem)` perché la troncatura agisca
  (prima il menu si allargava col testo); `title` con label e descrizione sulle voci che la hanno.
  Retrocompatibile: voci senza descrizione invariate.
- Filtro del `ContextMenu`: oltre a label e value cerca nella descrizione (tutti i consumer).
- `Chatbot` con `commands`: Invio non inviava più (il ramo di invio era escluso quando c'erano
  comandi e il `ContextMenu` gestisce Invio solo a menu aperto). Ora Invio (senza Maiusc, non durante
  la composizione IME) invia a menu chiuso e sceglie il comando evidenziato a menu aperto, senza
  inviare; Maiusc+Invio va a capo come prima.
- `ContextMenu` nativo: il testo inserito o sostituito (`insert`/`replace`) arriva all'`onChange`
  di React di un campo controllato (prima `el.value = …` aggiornava anche il tracker di React e
  l'evento `input` veniva ignorato: il campo mostrava `/name ` ma lo stato restava `/na`). Scrittura
  col setter del prototipo.
- Verifica: un comando senza `handler` inserisce `/name ` e l'invio del `Chatbot` manda il testo
  così com'è (comportamento voluto, nessuna modifica).

### Checklist

- [x] `Chatbot`, `RichText` passano `description`; `CodeEditor` già lo faceva
- [x] `ContextMenu`: filtro anche sulla descrizione, larghezza massima, `title`
- [x] `ContextMenu`: `insert`/`replace` nativi notificano l'`onChange` dei campi controllati
- [x] `Chatbot`: Invio invia a menu chiuso, sceglie il comando a menu aperto; Maiusc+Invio e IME a capo
- [x] Test (`tests/unit/components/Chatbot.test.tsx`: descrizione nel menu, filtro sulla descrizione, comando senza handler inviato così com'è, Invio a menu chiuso/aperto, Maiusc+Invio, IME)
- [x] Docs (`llms-full.txt`: ContextMenu, EditorCommand, Chatbot), CHANGELOG, versione 1.36.0
- [ ] Release: framework pronto in 1.36.0. Gate: `tsc --noEmit` 0 errori, `npm test` 81 file / 926 test (il contratto degli export pubblici è andato in timeout una volta nella suite completa sotto carico e passa da solo), `npm run build` OK, `npm pack --dry-run` OK (1.764.564 B). Commit locale; push, tag `v1.36.0` e pubblicazione npm a cura della sessione principale

---

## CR-110 — ChatQuestions: risposta libera su più righe

**Stato:** ✅ done (1.35.0) — parte framework; pubblicazione npm e adozione in Agentico/Playbook a cura della sessione principale
**Issue:** [#89](https://github.com/sherpadvisorylab/llmnative-react/issues/89)
**Priorità:** Media
**Dipende da:** CR-109

### Motivazione

Emersa nel Playbook (agente di progettazione in Agentico) il 27/10/2026: la risposta libera di
`ChatQuestions` ("Altro", o una domanda senza opzioni) era un input di una riga. Le risposte libere
a un agente di progettazione sono spesso di più righe e non si vedevano mentre si scrivevano.

### Scope

- Il testo libero diventa una `textarea`: 2 righe all'inizio, cresce col testo fino a 160 px e poi
  scorre; ridimensionabile in verticale (`resize-y`). Stili di `fieldTextAreaBaseClass` (token del
  tema), auto-grow come `TextArea`/`Chatbot` (`useEditorHeight`).
- Tastiera: nella textarea Invio va a capo, Ctrl/Cmd+Invio prosegue o invia (non durante la
  composizione IME). Il resto della tastiera di CR-109 resta com'era.
- Suggerimento nel piè mentre si scrive (e sulle domande solo a testo libero): nuova chiave
  `chat.textKeyboardHint` in 6 lingue.
- Fuori scope: il layout del thread e del composer (docking: CR di Agentico).

### Checklist

- [x] Textarea che cresce (min 2 righe, max 160 px poi scorre, `resize-y`), stili del framework
- [x] Invio a capo, Ctrl/Cmd+Invio prosegue o invia; focus su "Altro" sulla textarea
- [x] `chat.textKeyboardHint` in en, it, de, ru, ar, zh; `I18nDict`
- [x] Test (`tests/unit/components/Chat.test.tsx`: textarea, Invio/Ctrl+Invio/Cmd+Invio, crescita e tetto), docs (`llms-full.txt`, `.notes/I18N_AUDIT.md`), CHANGELOG
- [ ] Release: framework pronto in 1.35.0. Gate: `tsc --noEmit` 0 errori, `npm test` 81 file / 921 test, `npm run build` OK, `npm pack --dry-run` OK (1.762.503 B). Commit locale; push, tag `v1.35.0` e pubblicazione npm a cura della sessione principale

---

## CR-109 — Componenti di chat: Markdown in streaming, ragionamento, domande interattive

**Stato:** ✅ done (1.34.0) — parte framework; adozione in Agentico (CR-004) e Playbook e pubblicazione npm a cura della sessione principale
**Issue:** [#88](https://github.com/sherpadvisorylab/llmnative-react/issues/88)
**Priorità:** Alta
**Dipende da:** —

### Motivazione

Emersa nel Playbook il 26/10/2026, con l'agente di progettazione in Agentico. Le risposte dei modelli
non arrivano agli standard degli altri chatbot:
- le tabelle Markdown, gli elenchi e i titoli escono come testo grezzo;
- il ragionamento del modello non ha un posto suo;
- le domande del modello all'utente sono testo da leggere e ricopiare, anche quando arrivano strutturate
  (lo strumento `question` di opencode ha domanda, intestazione, opzioni e scelta multipla).

Riferimenti adottati come formato, non come dipendenza di UI: il modello a "parti" dei messaggi
(Vercel AI SDK, protocollo AG-UI), la *elicitation* di MCP per le domande strutturate, il pattern
AskUserQuestion (Claude Code). Componenti nostri, tema Tailwind del framework.

### Scope

- **Markdown dei messaggi in streaming**: GFM completo (tabelle, elenchi, titoli, citazioni, codice con
  evidenziazione e copia) robusto mentre il testo arriva (tabelle e blocchi non ancora chiusi). Valutare
  Streamdown (Vercel, Tailwind) contro `MarkdownReader` reso adatto allo streaming; scelta documentata.
  Componente `ChatMarkdown` (o prop di `MarkdownReader`) usabile da `Chatbot` e da Agentico.
- **`ChatReasoning`**: blocco richiudibile del ragionamento del modello ("Ha ragionato per 12 s"),
  chiuso di default, aperto mentre arriva.
- **`ChatQuestions`**: domande interattive. Una scheda per domanda (titolo breve), le opzioni cliccabili
  numerate come le presenta il modello (1-2-3 o A-B-C), la consigliata in evidenza, scelta multipla,
  "Altro" con risposta libera; riepilogo e invio di tutte le risposte insieme; tastiera (numeri, frecce,
  Invio); accessibile. Formato in ingresso allineato allo strumento `question` di opencode e alla
  elicitation di MCP: `{ header?, question, options: [{ label, description? }], multiple?, recommended? }`.
  Uscita: le risposte per domanda (etichette scelte o testo libero).
- Test, `llms-full.txt`, showcase (6 lingue), CHANGELOG.

### Checklist

### Scelta del renderer (26/10/2026)

Scelto **lo stack già presente** (`react-markdown` + `remark-gfm` + `rehype-sanitize` + Prism), non
Streamdown. Motivi:
- **Dipendenze e peso**: Streamdown porta Shiki (grammatiche e temi, diversi MB), KaTeX, Mermaid e
  `harden-react-markdown`: decine di pacchetti nuovi per un framework che ha già tutto il necessario.
  Con lo stack esistente: zero dipendenze nuove; pacchetto npm +65 KB compresso (1.693.751 →
  1.758.362 B; spacchettato +242 KB, quasi tutto source map e tipi), `dist/index.mjs` +30 KB, CSS +2 KB.
- **Tema**: Streamdown chiede di far scansionare a Tailwind i suoi `dist` e porta i suoi stili;
  qui ogni elemento usa i token del tema (`bg-muted`, `border-border`, `text-primary`) e i colori della
  sintassi vengono dai token `--rf-*` (chiaro e scuro) invece che da un tema Shiki.
- **Sicurezza**: `rehype-sanitize` (già usato da `MarkdownReader`) toglie HTML grezzo e link
  `javascript:`; i link a indirizzi si aprono con `noopener noreferrer`.
- **Streaming**: la parte utile di Streamdown (chiudere ciò che la coda del testo lascia aperto) è una
  funzione pura e piccola: `repairStreamingMarkdown` (fence, intestazione di tabella senza riga di
  separazione, `**`/`*`/`_`/`~~`, `` ` ``, destinazione di un link, sottolineatura setext), testata a sé.
- `MarkdownReader` resta com'è (imposta il titolo della pagina dall'H1 e ha spaziatura da documento):
  `ChatMarkdown` è un componente a parte con spaziatura da chat. Il caricamento di Prism è stato
  estratto da `Code` in `src/libs/prism.ts` e condiviso.

### Checklist

- [x] Scelta del renderer Markdown in streaming (Streamdown o `MarkdownReader`), motivata: stack esistente (sopra)
- [x] `ChatMarkdown`: GFM completo, streaming robusto (`repairStreamingMarkdown`), copia del codice, evidenziazione Prism con i colori del tema, tabelle che scorrono dentro di sé, link sicuri
- [x] `ChatReasoning` (chiuso di default, "Ha ragionato per 12 s", aperto durante lo streaming, controllabile)
- [x] `ChatQuestions` (schede, opzioni numerate 1-2-3/A-B-C, consigliata, multipla, "Altro", riepilogo e un solo invio, tastiera numeri/frecce/Invio/Spazio, ruoli ARIA, stato già risposto)
- [x] Test (`tests/unit/libs/streamingMarkdown.test.ts` 12, `tests/unit/components/Chat.test.tsx` 25; controllo dei testi fissi esteso ai tre file), docs (`llms-full.txt`, `llms.txt`, `docs/architecture/i18n.md`, `.notes/I18N_AUDIT.md`), namespace `chat` in 6 lingue, showcase (pagina "Chat messages", 6 lingue, verificata nel browser in chiaro e scuro), CHANGELOG
- [ ] Usato da Agentico (CR-004 di Agentico) e verificato nel Playbook: adozione in Agentico CR-004 e Playbook: a cura della sessione principale
- [ ] Release: framework pronto in 1.34.0 (commit e tag `v1.34.0`). Gate: `tsc --noEmit` 0 errori, `npm test` 81 file / 919 test, `npm run build` OK, `npm pack --dry-run` OK (+65 KB), build dello showcase OK. Pubblicazione npm: a cura della sessione principale

---

## CR-108 — Notifications: dettaglio, azioni sulla voce, lettura singola e link esterni

**Stato:** ✅ done (1.32.0)
**Issue:** [#87](https://github.com/sherpadvisorylab/llmnative-react/issues/87)
**Priorità:** Media
**Dipende da:** CR-097 (testi fissi in inglese di Notifications)

### Motivazione

È emersa nel Playbook il 26/10/2026, con la campanella delle notifiche dello studio: una fonte senza
la sua Action, un'issue bloccata, una release nuova del runner, sapere da rivedere. Oggi una voce di
`Notifications` ha solo titolo, icona, ora, link interno e letta/non letta. Mancano:
- una riga di dettaglio sotto il titolo (cosa e dove: `testt · sources/conversations/…`);
- azioni sulla voce, per risolvere senza cambiare pagina ("Riapri l'Action", "Aggiorna");
- segnare come letta una voce sola, quando la si apre;
- un link esterno (una issue su GitHub): oggi `url` è sempre un `Link` del router.

### Scope

- `NotificationItem.description?: ReactNode`: riga secondaria sotto il titolo.
- `NotificationItem.actions?: Array<{ icon?: string; label: string; onClick: () => void | Promise<void>; variant? }>`:
  pulsanti sulla voce. Il click non apre il link e non chiude il menu (salvo `closeOnClick`); stato di
  caricamento durante una promessa. Accessibili (nome, tastiera).
- `NotificationItem.external?: boolean` (o un `url` assoluto riconosciuto): `<a target="_blank" rel="noopener">`
  invece di `Link`.
- `onItemClick?: (item, index) => void` su `Notifications`: per segnare letta la voce aperta.
- `NotificationItem.id?: string` come chiave stabile (oggi la chiave è l'indice).
- Test, `llms-full.txt`, showcase (6 lingue), CHANGELOG.

### Checklist

- [x] `description`, `actions`, `external`, `id` su `NotificationItem` (`url` opzionale)
- [x] `onItemClick` su `Notifications` (il menu si chiude)
- [x] Test (azioni senza navigazione e con caricamento, link esterno, voce senza url, `onItemClick`), docs (`llms-full.txt`), showcase (sezione "Dettaglio e azioni", 6 lingue), CHANGELOG
- [x] Usato nel Playbook (campanella dello studio: dettaglio, "Apri l'Action" e "Scarica" dalla tendina, issue su GitHub in una nuova scheda, letta all'apertura)
- [x] Release: 1.32.0 (26/10/2026). Gate: `tsc --noEmit` 0 errori, `npm test` 77 file / 852 test, `npm run build` OK, build dello showcase OK.

---

## CR-107 — Azioni cliccabili nel Chatbot e azioni al passaggio del mouse in DropdownItem

**Stato:** ✅ done (1.31.0)
**Issue:** [#86](https://github.com/sherpadvisorylab/llmnative-react/issues/86)
**Priorità:** Media
**Dipende da:** —

### Motivazione

È emersa nel Playbook il 24/10/2026, con l'agente di progettazione in Agentico. Servono due cose:
- un comando del prompt ("Concludi e apri la PR") come pulsante nella barra del `Chatbot`;
- un'azione "Archivia" sulle righe dello storico chat, visibile solo al passaggio del mouse.

Oggi `ChatbotAction` senza `content` disegna un pulsante che non fa nulla: non ha `onClick`, e
funzionano solo le azioni a tendina. `DropdownItem` è un unico `<button>`/`<a>`, senza azioni
secondarie, e mettere un pulsante dentro un altro non è HTML valido.

### Scope

- `ChatbotAction.onClick?: () => void` e `disabled?: boolean`: un'azione senza `content` chiama
  `onClick`. Opzionale `label` visibile accanto all'icona (`showLabel`), per un comando che va letto.
- `DropdownItem.actions?: Array<{ icon: string; label: string; onClick: () => void }>`: icone a
  destra della voce, visibili solo al passaggio del mouse o al focus (sempre visibili sui
  dispositivi touch). Il click non seleziona la voce e non chiude il menu, salvo `closeOnClick`.
  Accessibili (nome, tastiera).
- Test, `llms-full.txt`, showcase (Chatbot, Dropdown; 6 lingue), CHANGELOG.

### Checklist

- [x] `ChatbotAction.onClick` / `disabled` / `showLabel`
- [x] `DropdownItem.actions` (hover, focus, touch, accessibilità)
- [x] Test (Dropdown, Chatbot), docs (`llms-full.txt`), showcase (sezione "Azioni sulle voci", 6
  lingue), CHANGELOG
- [x] Verificato in Agentico (comando "Concludi" nel prompt, Archivia nello storico) e nel Playbook
  (tarball locali; typecheck, test e build OK)
- [x] Release: 1.31.0 (24/10/2026). Gate: `tsc --noEmit` 0 errori, `npm test` 77 file / 851 test,
  `npm run build` OK, build dello showcase OK.

---

## CR-106 — Identicon: icona generata da un valore (stile GitHub)

**Stato:** ✅ done (1.30.0)
**Issue:** [#85](https://github.com/sherpadvisorylab/llmnative-react/issues/85)
**Priorità:** Media
**Dipende da:** —

### Motivazione

Emersa nel Playbook (23/10/2026): negli elenchi di issue di più progetti e nella pagina Progetti serve
riconoscere a colpo d'occhio il repository. Le app non hanno un'immagine per ogni entità (repository,
tenant, utente senza foto): GitHub usa gli identicon, un disegno generato dal nome e sempre uguale per
lo stesso nome. Il framework ha `ImageAvatar` (un'immagine data), nulla per un'icona derivata da un valore.

### Scope

- Componente `Identicon`: SVG 5×5 simmetrico, celle e tinta da un hash del `value`; deterministico,
  senza rete né immagini, leggibile in light e dark.
- Props `value`, `size`, `title`, `className`/`wrapperClassName`, `before`/`after`; chiave di tema `Identicon`.
- Test unitari, `llms-full.txt`, showcase (6 lingue), CHANGELOG.

### Checklist

- [x] Componente ed export dalla root (`Identicon`, `identiconPattern`, chiave di tema `Identicon`)
- [x] Test (`tests/unit/components/Identicon.test.tsx`)
- [x] Docs (`llms-full.txt`), showcase (pagina, 6 lingue), CHANGELOG
- [x] Verificato nel Playbook (tarball locale: icona dei progetti e delle issue; typecheck e test OK)
- [x] Release: 1.30.0 (23/10/2026). Gate: `tsc --noEmit` 0 errori, `npm test` 77 file / 848 test,
  `npm run build` OK, build dello showcase OK.

---

## CR-105 — Temi VS Code completi e in coppia light/dark, token canvas, verifica dei contrasti

**Stato:** ✅ done (1.29.0)
**Issue:** [#84](https://github.com/sherpadvisorylab/llmnative-react/issues/84)
**Priorità:** Alta
**Dipende da:** —

### Motivazione

Emersa nel CMS (22/10/2026): nell'admin i contrasti sono sbagliati in light e in dark. I temi VS Code
sono compilati dai JSON pubblici di Dark+/Light+, che contengono solo una parte dei colori: il resto
VS Code lo prende dal suo registro colori. Il compilatore trova circa 8 token su 17, scarta i colori
con trasparenza e il resto ricade sulla palette slate di `default`. Ogni tema VS Code ha una sola
modalità. Non esiste un token per lo sfondo della pagina dietro le card: il CMS usa `muted`, che in
`default` dark coincide con `border` (contrasto 1.00) ed è più chiaro delle card.

### Scope

- Compilatore: valori predefiniti del registro colori di VS Code per modalità, composizione dei
  colori con trasparenza, manifest a coppie (id = sorgente light + sorgente dark + modalità iniziale).
- Mappatura VS Code → token rivista, nuovo token `canvas`.
- Nuovi temi `vscode-dark-modern` / `vscode-light-modern` (Dark Modern / Light Modern, i temi
  predefiniti attuali di VS Code); Dark+/Light+ e Tokyo Night rigenerati in coppia; sorgenti
  riallineati a upstream.
- `ColorScale.canvas` opzionale, utility `bg-canvas`, ricade su `background`.
- Test dei contrasti su tutti i temi integrati in entrambe le modalità.
- Docs, showcase, CHANGELOG.

### Checklist

- [x] Compilatore: registro colori, trasparenze, coppie
- [x] Temi Modern + rigenerazione Dark+/Light+/Tokyo Night
- [x] `ColorScale.canvas` + `bg-canvas`
- [x] Test dei contrasti
- [x] Docs, showcase, CHANGELOG
- [x] Verificato nel CMS (integrato da tarball locale: tsc e test OK)
- [x] Release: 1.29.0 (23/10/2026). Gate: `tsc --noEmit` 0 errori, `npm test` 76 file / 843 test,
  `npm run build` OK, `npm pack --dry-run` 274 file.

---

## CR-104 — Accesso con GitHub (driver githubAuth, sessione sul server)

**Stato:** ✅ done — rilasciato in 1.28.0
**Issue:** [#82](https://github.com/sherpadvisorylab/llmnative-react/issues/82)
**Priorità:** Alta
**Dipende da:** —

### Motivazione

Emersa nel Playbook (21/10/2026): le persone accedono allo studio con GitHub e scelgono
l'organizzazione di una company da un elenco. Il framework ha un driver di autenticazione per
provider (googleAuth, dropboxAuth…) dietro `AuthButton`, ma il suo flusso OAuth generico scambia il
codice nel browser come client pubblico PKCE e tiene i token in `localStorage`. GitHub richiede ancora
il client secret per lo scambio, e le app che non mettono mai un token nel browser hanno bisogno che
scambio e sessione stiano sul loro server.

### Scope

- Driver `githubAuth` nel manifest, configurazione `providers.github = { sessionUrl }`.
- `GitHubAuthProvider` (`AuthProviderAdapter`): l'accesso porta a `<sessionUrl>/login`, il profilo
  arriva da `<sessionUrl>/me` (401 senza sessione), l'uscita è un POST a `<sessionUrl>/logout`;
  funziona con `AuthButton` (pulsante e avatar) e `useAuthProvider`. Il browser vede solo il profilo.
- `createGitHubOAuth({ clientId, clientSecret })` in `@llmnative/react/server`: indirizzo di
  autorizzazione (state, PKCE), scambio del codice, profilo, organizzazioni in cui l'utente è admin.
- Test, `llms-full.txt`, CHANGELOG.

### Checklist

- [x] `GitHubAuthProvider` e driver `githubAuth` (manifest, `AuthDriverName`, config)
- [x] `createGitHubOAuth` in `@llmnative/react/server`
- [x] Test di adapter, manifest e helper
- [x] Verificato nel Playbook (integrato: typecheck, test delle rotte di sessione; il giro nel browser richiede la OAuth App dello studio)
- [x] Release

---

## CR-103 — Identità dei modelli AI indipendente dal provider

**Stato:** ✅ done
**Issue:** [#80](https://github.com/sherpadvisorylab/llmnative-react/issues/80)
**Priorità:** Media
**Dipende da:** —

### Motivazione

Emersa nel Playbook (21/10/2026): un agente preferisce un modello ("DeepSeek V4.1 Flash") qualunque
provider lo serva; chi lo esegue (per esempio opencode su una VPS) ha bisogno dell'id di quel modello
sul provider che ha: OpenRouter `deepseek/deepseek-v4.1-flash`, DeepSeek `deepseek-flash`, Cloudflare
`@cf/deepseek-ai/deepseek-v4.1-flash-1017`. models.dev dà a ogni modello un nome coerente tra i
provider, una volta tolte date di rilascio e varianti (Free, Latest).

### Scope

- `canonicalModelName(name)`: la chiave di un modello indipendente dal provider.
- `buildModelIdentityIndex(catalog)`: dal catalogo models.dev, una voce per modello canonico con il
  nome da mostrare e i suoi id su ogni provider.
- `resolveModel(index, model, providers)`: l'id del modello sul primo dei provider dati che lo
  serve, preferendo id stabili (senza data, senza alias `~`, senza free tier).
- `loadModelIdentityIndex()`: un solo fetch per sessione.
- TypeScript puro, esportato dall'entry principale e da `@llmnative/react/server`.
- Test, `llms-full.txt`, CHANGELOG.

### Checklist

- [x] `canonicalModelName`: date, Free, Latest, maiuscole, host o regione tra parentesi; le modalità (Thinking, Reasoning, Fast) restano
- [x] `buildModelIdentityIndex` e `resolveModel` (DeepSeek V4.1 Flash su deepseek, openrouter, opencode, cloudflare-workers-ai; varianti non preferite; modello o provider sconosciuto)
- [x] `loadModelIdentityIndex` con un solo fetch per sessione
- [x] Export da entry principale e `@llmnative/react/server`; sul catalogo reale 2469 modelli canonici su 232 provider
- [x] Verificato nel Playbook: modello preferito su skill e agente, tab Runtime con i provider, pacchetto opencode con `model: openrouter/deepseek/deepseek-v4.1-flash` e INSTALL.md che dice il modello di ogni agente
- [x] Release 1.27.0

---

## CR-102 — Provider AI con le chiavi sul server

**Stato:** ✅ done
**Issue:** [#78](https://github.com/sherpadvisorylab/llmnative-react/issues/78)
**Priorità:** Alta
**Dipende da:** —

### Motivazione

Emersa nel Playbook (20/10/2026): lo studio tiene ogni segreto sul suo server e mai nel browser, ma
un adapter AI riceve la chiave come stringa e la scrive da sé nella richiesta (Bearer, `x-api-key`,
`?key=` per Gemini). Un'app che non può tenere le chiavi nel browser non ha modo di usare i provider
AI, e con loro Agentico, `Prompt` e `Chatbot`.

### Scope

- `createServerCredentialAIRegistry(connections, { scope })`: gli stessi adapter, con un segnaposto
  (`llmnative-server-credential:<scope>:<provider>`) dove andrebbe la chiave. Ogni adapter lo mette
  esattamente dove metterebbe la chiave: il framework non deve sapere come si autentica ciascun
  provider. Additiva: `createAIProviderRegistry` e `AIConfig` non cambiano.
- `proxyFetch` non manda mai un segnaposto direttamente a un provider: senza proxy lancia un errore
  chiaro.
- Nuovo entry Node `@llmnative/react/server`: `resolveServerCredentials(request, lookup)` sostituisce
  il segnaposto in header e URL con la chiave di quello scope e provider, solo se la destinazione è
  un host di quel provider (`aiProviderHosts`: host fissi, il `baseUrl` di openai-compatible,
  l'account di Cloudflare). Altrimenti rifiuta: la chiave non può essere mandata altrove.
- `createProxyPlugin` (Vite) accetta un lookup delle credenziali opzionale.
- Test, `llms-full.txt`, CHANGELOG.

### Checklist

- [x] `AI_PROVIDER_HOSTS` copre ogni URL degli adapter integrati (test di coerenza in `ServerCredentials.test.ts`)
- [x] `createServerCredentialAIRegistry` con segnaposto per ogni provider, scope validato
- [x] `proxyFetch` rifiuta il segnaposto senza proxy, e con il proxy lo manda sempre al proxy, anche verso un endpoint locale (test)
- [x] `resolveServerCredentials`: header, query (Gemini), Cloudflare per account, openai-compatible per `baseUrl`, host estraneo rifiutato
- [x] Entry `@llmnative/react/server` senza React, nel build e negli `exports` (verificato con Node puro su `dist/server.mjs`)
- [x] Opzione credenziali in `createProxyPlugin`
- [x] Registri esistenti invariati (test esistenti verdi)
- [x] Verificato nel Playbook: tab Brain → Models, chiave verificata dal provider attraverso il proxy del server, chiave errata rifiutata da Anthropic e non salvata, Agentico risponde con il modello di un endpoint openai-compatible che riceve la chiave vera e mai il segnaposto
- [x] Release 1.26.0

---

## CR-101 — Modal stackedBehind in stile Google Tag Manager

**Stato:** ✅ done
**Issue:** [#76](https://github.com/sherpadvisorylab/llmnative-react/issues/76)
**Priorità:** Media
**Dipende da:** —

### Motivazione

Emersa nel Playbook (15/10/2026): una modale laterale aperta sopra un'altra si animava in modo
forzato e a scatti. La modale sotto si rimpiccioliva (`scale(0.94)`) e si scuriva con
`filter: brightness`, e il suo backdrop veniva smontato di colpo. Il riferimento atteso è Google
Tag Manager: pannelli a tutta altezza, quello sotto che sporge di lato, entrata e uscita con un
semplice slide da destra a sinistra.

### Scope

- `stackedBehind`: niente scale né filter. Un pannello `left`/`right` trasla verso l'interno di
  3rem, a tutta altezza; un velo (`data-rf-modal-veil`) lo scurisce con transizione di opacità.
- Il backdrop della modale sotto resta montato e sfuma a opacità 0 senza ricevere il puntatore,
  mentre quello della modale sopra entra.
- Le transizioni sono quelle dello slide della modale, nei due versi.
- Test, `llms-full.txt`, CHANGELOG.

### Checklist

- [x] Traslazione di 3rem per `right` e `left`, senza scale né filter, e ritorno a riposo (`Modal.test.tsx`)
- [x] Velo e backdrop sfumati invece che smontati (`Modal.test.tsx`)
- [x] Verificato nel Playbook con due pannelli laterali sovrapposti
- [x] Release 1.25.0
- [x] La striscia sporgente è il 10% della larghezza della modale sopra, qualunque siano le due dimensioni; la modale sopra tiene tutta la sua dimensione (`Modal.test.tsx`, verificato nel Playbook: 38px su 384px)
- [x] Release 1.25.1
- [x] Pila di pannelli laterali: quello in cima nella larghezza del primo, ognuno sotto il 10% più largo di quello sopra (100%, 110%, 121%…); solo la larghezza, niente traslazione (`Modal.test.tsx`, verificato nel Playbook: 576, 576, 634px)
- [x] Release 1.25.2
- [x] Il backdrop della modale sotto resta com'è: quello della modale sopra entra sopra, la pagina si scurisce di un gradino per modale senza lampeggiare (`Modal.test.tsx`, verificato nel Playbook)
- [x] Release 1.25.3

---

## CR-100 — Tree: albero di nodi accessibile

**Stato:** ✅ done
**Issue:** [#74](https://github.com/sherpadvisorylab/llmnative-react/issues/74)
**Priorità:** Media
**Dipende da:** —

### Motivazione

Emersa nel Playbook (14/10/2026): i file di un pacchetto generato vanno mostrati come albero di
cartelle, aprendo e chiudendo le cartelle e selezionando un file da mostrare accanto. Il framework non
aveva un albero; liste annidate di pulsanti non sono accessibili né navigabili da tastiera.

### Scope

- Componente `Tree`: nodi `{ id, label, icon?, badge?, description?, children?, disabled? }`,
  apertura e selezione controllate o no, rami selezionabili a scelta.
- Accessibilità: pattern WAI-ARIA tree, roving tabindex, ↑ ↓ → ← Home End Invio Spazio.
- Chiave tema `Tree` nei temi default, flat, cyber.
- Helper `treeFromPaths(paths, leaf?)`.
- Test, `llms-full.txt`, CHANGELOG.

### Checklist

- [x] Cartelle aperte e chiuse da click e tastiera; file selezionati da click, Invio, Spazio (`Tree.test.tsx`)
- [x] Ruoli e stati ARIA del tree; un solo tab stop (`Tree.test.tsx`)
- [x] Apertura e selezione controllate e non controllate (`Tree.test.tsx`)
- [x] `treeFromPaths`: cartelle prima dei file, percorsi completi come id (`Tree.test.tsx`)
- [x] Release 1.24.0

---

## CR-099 — Label dei campi: stringa o nodo React

**Stato:** ✅ done
**Issue:** [#72](https://github.com/sherpadvisorylab/llmnative-react/issues/72)
**Priorità:** Media
**Dipende da:** —

### Motivazione

Emersa nel Playbook (10/10/2026): accanto alla label "Skill" di un `Select` serve un'icona info che
apre la skill in un `Modal` sovrapposto (`stackedBehind`). Oggi `label` è `string` su tutti i campi:
l'unica strada è markup fuori dalla label. Si estende la label stessa, senza nuove prop.

### Scope

- `label` dei campi di inserimento accetta `string` o un nodo React (`FieldLabel = React.ReactNode`):
  `FormFieldProps`, `<Label>`, label floating, e i campi che la ridichiarano (`CodeEditor`,
  `ImageField`, `UploadCSV`, campi di `Prompt`).
- Dove serve un testo si usa il testo del nodo: messaggio "obbligatorio" della validazione del form,
  `aria-label` della lista di `Autocomplete` e del placeholder di `RichText`, didascalia di `Prompt`.
- Helper pubblico `labelText(node)`: il testo semplice di una label.
- Test, `llms-full.txt`, CHANGELOG.

### Checklist

- [x] Un campo con label JSX la disegna dentro il suo `<label>`, con l'asterisco di obbligatorio (`Form.test.tsx`)
- [x] Il messaggio di obbligatorio di una label JSX usa il suo testo (`Form.test.tsx`)
- [x] Gli `aria-label` restano testo semplice (`Select.test.tsx`, `labelText.test.tsx`)
- [x] Le label stringa si comportano come prima (suite completa: 790 test)
- [x] Release 1.23.0

---

## CR-098 — Repeat: documentazione allineata al comportamento, layout vertical e accessibilità

**Stato:** ✅ done (3.39.0)
**Issue:** [#69](https://github.com/sherpadvisorylab/llmnative-react/issues/69)
**Priorità:** Media
**Dipende da:** —

### Motivazione

Emersa nel CRM Voltab (06/10/2026): seguendo `llms-full.txt` i campi dentro `Repeat` perdevano i
valori. `Repeat` passa `parentName = ${name}.${index}` a `setFormFieldsName` e `setParentName` con un
nome puntato raddoppia l'indice (`lines.0.productId` → `lines.0.0.productId`); funziona solo il nome
relativo. Inoltre l'esempio della sezione Form usa `{(i) => ...}` (la funzione riceve
`{ index, record, records, remove }`), l'esempio principale usa `layout="vertical"` che in
`Repeat.tsx` restituisce un fragment vuoto, e i pulsanti aggiungi/rimuovi non hanno nome accessibile.

### Scope

- Docs (`llms-full.txt`, showcase): nomi relativi, firma dei children, esempio con layout funzionante.
- `setParentName`: accettare il percorso completo coerente con il parent o segnalarlo; test.
- `layout="vertical"`: implementare o rimuovere da tipo e docs.
- `aria-label` i18n per aggiungi/rimuovi riga.
- CHANGELOG.

### Checklist

- [x] Docs corrette e copiabili
- [x] Nomi completi gestiti o segnalati, con test
- [x] Layout vertical funzionante o rimosso
- [x] Nomi accessibili tradotti
- [x] Release

### Esito (3.39.0)

- `layout="vertical"`: una card per riga con i campi in colonna e la rimozione nell'angolo (prima un fragment vuoto).
- Nomi accessibili: rimozione "Remove item N" (`aria-label` e `title`), aggiunta a icona accanto all'etichetta "Add
  item"; il testo fisso "Add" è `dict.add`. Namespace i18n `repeat` (`add`, `addItem`, `removeItem` con `{index}`)
  in 6 lingue.
- Nomi completi: già gestiti dalla CR-140 (`items.0.name` nella riga `items.0` resta com'è).
- Docs (`llms-full.txt`, `llms.txt`, README, `docs/patterns`, `docs/examples/form-nested.md`, showcase): niente più
  `defaultLength` (non esiste: le righe iniziali sono `minItems`), la funzione riceve `{ index, record, records,
  remove }`, righe come oggetti (un array di valori semplici non è supportato), nomi relativi alla riga, `readOnly`
  tolto dall'esempio principale; il playground offre `vertical`.
- La PR #71 (ottobre, framework 1.x) è stata rifatta su `main`, non fatta entrare.
- Test: `tests/unit/components/Repeat.test.tsx`.

---

## CR-097 — Testi visibili dei componenti traducibili (i18n)

**Stato:** ✅ done (1.33.0)
**Issue:** [#68](https://github.com/sherpadvisorylab/llmnative-react/issues/68)
**Priorità:** Media
**Dipende da:** CR-093 (già done in 1.19.5: namespace `sideNav`; non bloccava)

### Motivazione

Emersa nel CRM Voltab (06/10/2026): il pannello notifiche mostra "No notifications" / "You're all
caught up" in inglese in un'app italiana, e così la schermata d'errore ("This page ran into a
problem", "Try again", "Go to home"). Diversi componenti hanno testi visibili scritti nel codice
invece di passare da `useI18n`, quindi il consumer non può tradurli.

### Scope

- `I18nDict` + traduzioni en/it/de/ru/ar/zh per i testi fissi di: `blocks/Notifications.tsx`
  ("Mark all read", "No notifications", "You're all caught up"); `ErrorBoundary.tsx` (titolo,
  descrizione, "Technical details", "Context", "Time", "Agent", "Component tree", copia/invio
  report, "Try again", "Go to home", con fallback inglese fuori da `<I18nProvider>`);
  `blocks/ThemeSwitcher.tsx` ("Sharp", "Rounded", "Weight"); `ui/fields/ImageField.tsx` e
  `ui/fields/RichText.tsx` (title dei pulsanti, "New tab"/"Same tab"); `ui/fields/Upload.tsx`
  ("File name"); `TabDynamic` ("Add tab"); `GridCore` ("Table view", "Gallery view"); `Chatbot`
  ("Temperature"); `Breadcrumbs` (aria-label "Breadcrumb").
- Test di traduzione per componente e controllo automatico contro nuovi testi visibili fissi.
- `.notes/I18N_AUDIT.md`: aggiornare (al 19/06 dichiarava 14/14 file migrati, i componenti sopra non erano censiti).
- Docs `llms-full.txt`, CHANGELOG.
- Fuori scope: callback al click della singola notifica (CR separata), messaggi di errore tecnici.

### Checklist

- [x] Testi spostati nel dizionario e tradotti: namespace nuovi `errorBoundary`, `themeSwitcher`, `imageField` (anche dialoghi immagine di `RichText`), `richText`, `tabDynamic`, `breadcrumbs`; chiavi nuove in `notifications`, `grid` (`tableView`, `galleryView`, `columns`, `fields`), `prompt` (`Chatbot`: `role`, `language`, `voice`, `style`, `temperature`, `stop`, `stopping`); `Upload` usa `crop.fileName`. 6 lingue (en/it/de/ru/ar/zh). Oltre ai testi elencati, tradotti anche gli altri testi visibili degli stessi file (sezioni di `ThemeSwitcher`, toolbar e dialoghi di `RichText`, "Columns"/"Fields" di `GridCore`, "Stop" di `Chatbot`)
- [x] ErrorBoundary con fallback senza provider: `useI18nDictOrEnglish()` interno (non esportato), inglese fuori da `<I18nProvider>` (test dedicato)
- [x] Test e controllo contro nuovi testi fissi: `tests/unit/components/i18n.components.test.tsx` (14 test, in italiano per ogni componente), `tests/unit/i18n.hardcodedText.test.ts` (scansione righe dei 12 file con allowlist per file: testo JSX, letterali nei rami JSX, `title`/`aria-label`/`placeholder`/`alt`/`label` letterali; 13 test, ~10 ms per file)
- [x] Docs (`llms-full.txt` sezione "Testi dei componenti (i18n)", `docs/architecture/i18n.md`, `.notes/I18N_AUDIT.md`), CHANGELOG
- [x] Release: 1.33.0 (26/10/2026). Gate: `tsc --noEmit` 0 errori, `npm test` 79 file / 879 test, `npm run build` OK, `npm pack --dry-run` OK, build dello showcase OK. Pubblicazione npm: a cura della sessione principale.

---

## CR-096 — Autocomplete: combobox disegnata al posto del datalist nativo

**Stato:** ✅ done — rilasciato in 1.22.0
**Issue:** [#66](https://github.com/sherpadvisorylab/llmnative-react/issues/66)
**Priorità:** Alta
**Dipende da:** —

### Motivazione

Emersa nel CRM Voltab (form "Nuovo ticket"): `Autocomplete` usava un `<datalist>` nativo. Il menu
lo disegnava il browser, quindi non si allargava né seguiva il tema; Chrome mostrava il `value`
tecnico come titolo (`odoo-6364`, `__new__`) e la label sotto; il chip selezionato mostrava il
`value`. Nessun filtro per label né navigazione coerente da tastiera.

### Scope

- `src/components/ui/fields/Select.tsx`: `Autocomplete` come combobox (input `role="combobox"`,
  `aria-expanded`/`aria-controls`/`aria-activedescendant`; lista `role="listbox"` in portal su
  `document.body`, posizione fissa sotto o sopra il campo e larga quanto il campo, stile popover
  come `Dropdown`); voci e chip con la label; filtro per label/value insensibile a maiuscole e
  accenti; frecce, Invio, Esc (chiude solo la lista: l'evento non arriva al `Modal`), Tab,
  Backspace su campo vuoto; click fuori chiude. Stessa API e stesso valore salvato.
- `creatable`: voce "Crea «testo»"; `onCreate` può restituire `false` (anche async) per non
  selezionare il valore creato. Nuove prop `listClassName`/`optionClassName`.
- `src/Theme.tsx` e temi `default`, `flat`, `cyber`: `Autocomplete.listClassName`/`optionClassName`.
- i18n (`autocomplete.noResults`, `create`, `createPlaceholder`, `remove`) in tutte le lingue.
- Docs `llms-full.txt` (anche `Select.Autocomplete` → export nominato `Autocomplete`), showcase.

### Checklist

- [x] Combobox con lista disegnata, label al posto dei value, filtro, tastiera, ARIA
- [x] `creatable` con "Crea «testo»" e `onCreate` → `false`
- [x] Test `Select.test.tsx` (7 per Autocomplete); E2E showcase 32/32
- [x] Docs `llms-full.txt`, showcase, CHANGELOG
- [x] Verifica visiva nel consumer CRM Voltab (lista larga quanto il campo, tema, Esc non chiude il `Modal`, "Crea «testo»")
- [x] Release 1.22.0 (minor: nuove prop pubbliche)

---

## CR-095 — SideNav: voci fissate in fondo (bottomItems); docs ImageAvatar

**Stato:** ✅ done — rilasciato in 1.21.0
**Issue:** [#64](https://github.com/sherpadvisorylab/llmnative-react/issues/64)
**Priorità:** Media
**Dipende da:** CR-093

### Motivazione

Emersa costruendo la sidebar di `llmnative/playbook` su 1.20.0: le impostazioni vanno fissate in
fondo alla barra laterale, separate dalla navigazione principale, e `SideNav` non permetteva voci
ancorate in basso (solo una lista scorrevole divisa in gruppi). `llms-full.txt` documentava
`<ImageAvatar label size />`, prop inesistenti (l'API è `src`, `width`, `height`, `title`, `alt`).

### Scope

- `src/components/blocks/SideNav.tsx`: prop `bottomItems?: SideNavItemDef[]`, rese in un blocco
  `shrink-0` tra la lista scorrevole e il footer, con gli stessi gruppi/figli/badge/stato attivo e
  lo stato compresso/hover; in `embedded` dopo le voci principali, separate da un bordo. Le voci
  attive hanno `aria-current="page"`.
- `src/Theme.tsx`: chiave `SideNav.bottomNavClassName`, valorizzata nei temi `default`, `flat`, `cyber`.
- Docs `llms-full.txt`: tabelle prop `SideNav` e `ImageAvatar`, esempio `ImageAvatar` corretto.
- Fuori scope: pagina showcase dedicata a `SideNav` (non esiste; la sidebar dello showcase non ha
  voci da fissare in fondo).

### Checklist

- [x] `bottomItems` fuori dalla lista scorrevole, attive con la rotta, compresso ed `embedded`
- [x] `aria-current="page"` sulle voci attive
- [x] Test `SideNav.bottomItems.test.tsx` (5)
- [x] Docs `SideNav` e `ImageAvatar`
- [x] CHANGELOG, STATUS
- [x] Release 1.21.0 (minor: nuova prop pubblica)

## CR-094 — Modal: chiusura con Esc e docs ModalYesNo/ModalOk

**Stato:** ✅ done — rilasciato in 1.20.0
**Issue:** [#62](https://github.com/sherpadvisorylab/llmnative-react/issues/62)
**Priorità:** Media
**Dipende da:** CR-091

### Motivazione

Emersi costruendo il canvas di `llmnative/playbook` su 1.19.5: `llms-full.txt` (e il CHANGELOG di
1.19.3) indicavano `Modal.YesNo`/`Modal.Ok`, inesistenti (gli export sono `ModalYesNo`/`ModalOk`);
`Modal` non si chiudeva con Esc, comportamento atteso di una finestra modale.

### Scope

- `src/components/ui/Modal.tsx`: pila dei modal aperti a livello di modulo; Esc chiude solo quello in
  cima (un `stackedBehind` esce dalla pila) con la stessa chiusura animata; prop `closeOnEscape`
  (default `true`), nessun effetto senza `onClose`.
- Docs `llms-full.txt`, CHANGELOG 1.19.3 corretto; showcase: tabella prop e playground (6 lingue).
- Fuori scope: focus trap e ripristino del focus.

### Checklist

- [x] Esc sul modal in cima, `closeOnEscape`
- [x] Test `Modal.test.tsx` (3 nuovi; 2 falliscono su 1.19.5)
- [x] Docs e showcase
- [x] CHANGELOG, STATUS
- [x] Release 1.20.0 (minor: nuova prop pubblica)

## CR-093 — Docs Tab/Loader allineate all'API e SideNav internazionalizzato

**Stato:** ✅ done — rilasciato in 1.19.5
**Issue:** [#60](https://github.com/sherpadvisorylab/llmnative-react/issues/60)
**Priorità:** Media
**Dipende da:** CR-029

### Motivazione

Emersi costruendo `llmnative/playbook` su 1.19.4: `llms-full.txt` documentava `<Tab.Item>` e
`<Loader />` senza figli (errori TypeScript per chi segue la reference: l'API è `TabItem` e
`Loader` con `children`/`show`); i pulsanti icon-only di `SideNav` avevano testo inglese fisso nel
`title` e nessun `aria-label`.

### Scope

- `llms-full.txt`: sezioni `Tab` e `Loader` allineate all'API reale.
- `I18nDict.sideNav` (`expandGroup`, `collapseGroup`, `expandSidebar`, `collapseSidebar`) in
  `src/I18n.tsx` e nei 6 dizionari; `SideNav` usa `useI18n('sideNav')` e mette `aria-label`.
- Fuori scope: altri testi fissi fuori da `SideNav` (es. fullscreen di `Modal`).

### Checklist

- [x] Docs `llms-full.txt`, `docs/architecture/i18n.md`
- [x] Namespace `sideNav` + traduzioni en/it/de/ru/zh/ar
- [x] `SideNav` tradotto con `aria-label`
- [x] Test `tests/unit/components/SideNav.i18n.test.tsx` (2; quello in italiano fallisce su 1.19.4)
- [x] CHANGELOG, STATUS
- [x] Release 1.19.5

## CR-092 — MockDataProvider: sotto-collezioni

**Stato:** ✅ done — rilasciato in 1.19.4
**Issue:** [#58](https://github.com/sherpadvisorylab/llmnative-react/issues/58)
**Priorità:** Alta

### Motivazione

`set('/companies/acme/playbooks/p1')` salvava il record `acme/playbooks/p1` nella collezione
`/companies` (finta company in `read('/companies')`, `read('/companies/acme/playbooks')` =
`undefined`): un'app su provider mock non poteva modellare dati annidati per tenant, che Firestore e
Realtime Database gestiscono nativamente. Riprodotto in `llmnative/playbook` (company → playbook).
Causa: `resolvePath` accettava come collezione il prefisso noto più lungo anche con altri `/` nel resto.

### Scope

- `src/providers/data/mock.ts` › `resolvePath`: chiave esistente → collezione (invariato); sotto una
  collezione nota → record solo se il resto è un segmento; altrimenti regola Firestore (dispari =
  collezione, pari = record).
- Fuori scope: cancellazione a cascata delle sotto-collezioni; provider Firebase/Supabase.

### Checklist

- [x] Fix `resolvePath`
- [x] Test `tests/unit/providers/MockDataProvider.test.ts` › `sub-collections` (4; 3 falliscono su 1.19.3)
- [x] Docs `docs/providers/data.md` (Nested collections), CHANGELOG, STATUS
- [x] Release 1.19.4

## CR-091 — Modal: semantica di dialog accessibile

**Stato:** ✅ done — rilasciato in 1.19.3
**Issue:** [#56](https://github.com/sherpadvisorylab/llmnative-react/issues/56)
**Priorità:** Media

### Motivazione

Il contenitore del dialog di `Modal` era un `<div>` senza `role="dialog"`, `aria-modal` né
collegamento al titolo: screen reader e test (`getByRole('dialog')`) non lo riconoscevano.
Emerso nello smoke test Playwright dello scaffold 1.19.2 in `llmnative/playbook`.

### Scope

- `src/components/ui/Modal.tsx`: `role="dialog"`, `aria-modal="true"` (assente con
  `stackedBehind`), `aria-labelledby` verso l'`<h3>` del titolo (id da `useId`) quando c'è `title`
  o un `header` stringa non vuoto. Vale anche per `Modal.YesNo` e `Modal.Ok`.
- Fuori scope: `Esc`, focus trap, ripristino del focus (comportamento nuovo, CR separata).

### Checklist

- [x] Implementazione, nessuna nuova prop pubblica
- [x] Test `tests/unit/components/Modal.test.tsx` (4 nuovi; falliscono su 1.19.2)
- [x] `llms-full.txt`, CHANGELOG, STATUS
- [x] Release 1.19.3

## CR-090 — App: la rotta di fallback `/` non copre la pagina del consumer

**Stato:** ✅ done — rilasciato in 1.19.2
**Issue:** [#53](https://github.com/sherpadvisorylab/llmnative-react/issues/53) (bug: [#32](https://github.com/sherpadvisorylab/llmnative-react/issues/32))
**Priorità:** Alta

### Motivazione

`App()` aggiunge sempre la rotta di riempimento `default: [{ path: "/" }]` (senza `page`) prima del
`menuConfig` del consumer. A parità di path React Router sceglie la prima rotta dichiarata: la pagina
che il consumer assegna a `/` viene ignorata e il framework prova a caricare `./pages/Home.js`
(404, `Missing Page`). Riprodotto in `mybblo-marketing-solution` (1.15.3), aggirato là con uno shim.

### Scope

- `src/App.tsx`: rotta di riempimento `/` solo se nessuna voce del menu (anche annidata) ha `path: "/"`.
- Test di regressione su `App`.
- `llms-full.txt`: rimossa la voce "Route `/` non funziona" dai Gotchas.

### Checklist

- [x] Fix in `src/App.tsx` (`definesPath` ricorsivo su `menu`, `rootFallback` solo se manca `/`)
- [x] Test di regressione `tests/unit/App.test.tsx` › `App root route` (3; i 2 sul menu con `/` falliscono sul codice precedente)
- [x] Docs `llms-full.txt`, CHANGELOG, STATUS
- [x] Release 1.19.2

## CR-089 — Scaffold: pacchetto npm, CLI e template allineati all'API

**Stato:** ✅ done — rilasciato in 1.19.2
**Issue:** [#52](https://github.com/sherpadvisorylab/llmnative-react/issues/52) (bug: #29, #30, #31, #33, #34, #35, #36, #37, #40)
**Priorità:** Alta
**Dipende da:** CR-005

### Motivazione

`npx @llmnative/react create` non produce un progetto funzionante per nessun template: la cartella
`templates/` non è nel pacchetto npm, il codice generato usa API rinominate o inesistenti
(`SignInButton`, `Menu context`, `aiConfig`, `Grid` children, `inputType`) e il wiring è rigido
(`dbRealtime`, `googleAuth`, nessun `LayoutDefault`). Bug segnalati e riprodotti da consumer reali
(`mybblo-marketing-solution` su 1.15.3, `llmnative/playbook` su 1.19.1). In più i template violano la
direttiva UI consumer (pulsanti, sidebar e spinner scritti a mano) e la documentazione indica
`Input.Number`/`Input.Email`/`Input.Date`, che non esistono: l'API è `<Input type="…">`.

### Scope

- Packaging: `package.json#files` con `templates`, `llms.txt`, `llms-full.txt` (#29, #40).
- CLI `scripts/cli/setup-project.js`: niente `aiConfig` (#31), `LayoutDefault` passato ad `<App>` (#33),
  Firebase su `firestoreDb` con regole Firestore (#36), auth coerente col provider (#37), errore
  esplicito su template inesistente, TypeScript allineato alla toolchain del framework.
- Template: layout e sezioni comuni in `templates/_shared` con soli componenti pubblici (`AuthButton`,
  `Menu menuKey`, `SideNav`, `ActionButton`, `Brand`, `Breadcrumbs`, `Modal`) (#30); `PreLoader`
  rimosso (`App` mostra già il loader durante il caricamento delle pagine); pagine CRUD con
  `Grid form` (#34) e `Input type` (#35).
- Emersi dal gate `test:e2e:scaffold` (non segnalati prima): renderer di colonna che usano il
  valore `unknown` come chiave/contenuto senza conversione; `ProductsPage` con `onLoad`/`onSave` di
  `Grid` usati con firme sbagliate per convertire i centesimi (prezzi ora in dollari);
  `SettingsPage` con `recordId` inesistente su `Form` (ora `path="/settings/app"`); `StatCard`
  delle dashboard costruita a mano (ora su `Card`).
- Docs: `Input.X` → `<Input type="…">` in `llms-full.txt` e `docs/`.
- Verifica: `scripts/e2e/test-scaffold-templates.js` (`npm run test:e2e:scaffold`).

### Checklist

- [x] Packaging (`files`): `templates/**`, `llms.txt`, `llms-full.txt` nel tarball (`npm pack --dry-run`)
- [x] CLI
- [x] Template `_shared` + pagine dei 5 template
- [x] Docs (`llms-full.txt`, README, `docs/examples`, `docs/patterns`, `docs/getting-started`, `docs/reference/scaffolding.md`)
- [x] `test:e2e:scaffold` verde: blank/admin/crm/inventory/project (mock) + blank (firebase, supabase) passano `tsc --noEmit` e `vite build`
- [x] CHANGELOG, STATUS
- [x] Release 1.19.2

Nota: `npm run test:e2e:proxy-scaffold` fallisce già su 1.19.1 (usa `--proxy-provider=viteDevProxy`, che la CLI non riconosce più): preesistente, fuori scope.

---

## CR-088 — DescriptionList: coppie etichetta → valore in sola lettura

**Stato:** ✅ done — rilasciato in 1.19.0
**Issue:** [#50](https://github.com/sherpadvisorylab/llmnative-react/issues/50)
**Priorità:** Media

### Motivazione

I consumer devono mostrare dati in sola lettura come coppie etichetta → valore (profilo utente,
scheda di un record, riepiloghi). Il framework non aveva un componente per farlo e i consumer
scrivevano `<dl>`/`<dt>`/`<dd>` a mano, contro la direttiva UI consumer. Caso reale: CRM Voltab
Energy (pagina Profilo, scheda prodotto).

### API

`<DescriptionList items layout columns labelWidth emptyValue truncate />` — vedi `llms-full.txt`.
Semantica `<dl>`, token `--rf-*`, tema `DescriptionList`.

### Checklist

- [x] `src/components/ui/DescriptionList.tsx`, export pubblico da `@llmnative/react`
- [x] Chiavi di tema `DescriptionList` (default, flat, cyber)
- [x] Test `tests/unit/components/DescriptionList.test.tsx` (6: semantica, valori vuoti, labelWidth, colonne, truncate, classi)
- [x] Pagina showcase `/components/description-list` (en, it; le altre lingue ricadono su en)
- [x] Docs `llms.txt`, `llms-full.txt`, CHANGELOG, STATUS
- [x] Release 1.19.0

## CR-087 — AI provider: Groq

**Stato:** ✅ done — rilasciato in 1.18.0 (verifica live ancora da fare, vedi checklist)
**Issue:** [#47](https://github.com/sherpadvisorylab/llmnative-react/issues/47)
**Priorità:** Media
**Dipende da:** CR-085

### Motivazione

Groq offre inferenza molto veloce su modelli open-weight con un piano gratuito senza carta,
tramite un endpoint compatibile OpenAI. Il consumer `llmnative-cms` lo vuole tra i provider AI.
GitHub Models, valutato insieme, non è implementabile: GitHub lo ha ritirato il 2026-07-30
(catalogo e inferenza spenti; `models.github.ai/catalog/models` risponde solo `OK` text/plain).

### Scope

- `src/providers/ai/groq.ts` su `createOpenAICompatibleProviderDefinition`
  (`https://api.groq.com/openai/v1`), default `openai/gpt-oss-120b`.
- `AIConfig.groqApiKey`, `AI_PROVIDER_DEFINITIONS`, `AI_MANIFEST.groq`, `AIDriverName`,
  `BuiltInAIProviderId`.
- Discovery `/models` via `mapModelEntry`: solo modelli chat attivi (esclusi whisper,
  orpheus/TTS, llama-guard/prompt-guard/gpt-oss-safeguard, `active: false`).
- Prezzi via models.dev (chiave `groq`).

### Checklist

- [x] Adapter + config + registry + manifest
- [x] Test `GroqAIProvider.test.ts`
- [x] Docs `docs/providers/ai.md`, `docs/getting-started/app-configuration.md`, `llms.txt`, `llms-full.txt`
- [x] Release 1.18.0
- [ ] Verifica live con API key reale (catalogo, testo, tool calling multi-turno): nessuna chiave disponibile al rilascio — follow-up

---

## CR-085 — AI model pricing: prezzi input/output nel model picker

**Stato:** ✅ done — rilasciato in 1.17.0
**Issue:** [#44](https://github.com/sherpadvisorylab/llmnative-react/issues/44)
**Priorità:** Media
**Dipende da:** CR-084

### Motivazione

Nel model picker di `Chatbot`/`Prompt` l'utente sceglie tra decine di modelli di
provider diversi senza sapere quanto costano. Il consumer (`llmnative-cms`) vuole
vedere per ogni modello il costo di input e output e riconoscere a colpo d'occhio
quelli gratuiti, per tutti i provider AI built-in.

### Verifica live (2026-09-24)

- Solo OpenRouter (`/models` → `pricing.prompt`/`pricing.completion`, USD per
  token come stringa; `-1` sui router a prezzo variabile) e Cloudflare
  (`properties[].price` nel catalogo `ai/models/search`) riportano i prezzi nel
  listing modelli. OpenAI, Anthropic, Gemini, DeepSeek, Mistral, GLM e OpenCode no.
- `https://models.dev/api.json`: catalogo pubblico, `access-control-allow-origin: *`,
  ~4.9 MB, `cost.input`/`cost.output` in USD per 1M token; copre tutti i provider
  built-in (`google` = gemini, `zhipuai`/`zai` = glm, `cloudflare-workers-ai`);
  i modelli free di OpenCode hanno costo 0.

### Scope

- `AIModelPricing { input, output, currency: 'USD', source: 'provider' | 'models.dev' }`
  (per 1M token) e `AIModelDescriptor.pricing?` (assente = prezzo non trovato);
  helper `isFreeAIModel()`.
- `AIProviderDefinition.discoverModels` può restituire `string | DiscoveredAIModel`
  (`{ model, pricing? }`) — compatibile con le definizioni che restituiscono `string[]`.
- Prezzi nativi: OpenRouter (`parseOpenRouterPricing`, via nuova opzione
  `mapModelEntry` di `createOpenAICompatibleProviderDefinition`) e Cloudflare
  (`parseCloudflarePricing`).
- `modelsDevPricing.ts`: fallback models.dev per i modelli senza prezzo nativo —
  una fetch condivisa, indice compatto (solo provider mappati) in localStorage per
  24h, match esatto poi alias senza data; fetch fallita = nessun prezzo, non in cache.
  `openai-compatible` escluso (endpoint arbitrario).
- Nessun modello viene mai scartato per mancanza di prezzo.
- Cache modelli portata a `ai.models.v2.*` (le voci v1 non hanno prezzi).
- `ChatbotModelOption.pricing?: AIModelPricing | null`: prezzo `$in / $out` a
  destra della riga (tooltip "per 1M token"), riga free con sfondo `bg-success/10`,
  `null` = "Price not found" evidenziato; omesso = nessuna indicazione.
  `Prompt` passa il pricing del catalogo. i18n `prompt.modelPricing`,
  `prompt.modelPriceNotFound` in 6 lingue.

### Checklist

- [x] Tipi + discovery con prezzi nativi (OpenRouter, Cloudflare)
- [x] Fallback models.dev con cache
- [x] Rendering nel picker di Chatbot + Prompt
- [x] Test: `ModelPricing.test.ts`, `CloudflareAIProvider.test.ts`, `Chatbot.test.tsx`
- [x] Docs: `docs/providers/ai.md` (sezione Model pricing), `llms-full.txt`
- [x] `npx tsc --noEmit`, `npm test` (66 file / 743 test), `npm run build`, `npm pack --dry-run` (218 entries)
- [x] Verifica nel consumer `llmnative-cms` (picker Agentico con OpenCode/DeepSeek/Cloudflare): prezzi, righe free evidenziate, "Price not found"
- [x] GitHub Issue #44, release 1.17.0, pubblicazione npm

---

## CR-084 — AI provider: Cloudflare Workers AI

**Stato:** ✅ done — rilasciato in 1.16.0
**Issue:** [#43](https://github.com/sherpadvisorylab/llmnative-react/issues/43)
**Priorità:** Media
**Dipende da:** CR-058 (tool calling)

### Motivazione

Cloudflare Workers AI espone LLM open-weight (Llama 3.3/4, GPT-OSS, Qwen3, Gemma,
GLM, Mistral…) tramite un endpoint compatibile OpenAI, con 10.000 Neurons/giorno
gratuiti anche sul piano Free. Un consumer (`llmnative-cms`) vuole offrirlo come
provider AI a costo zero con le stesse capability degli altri: chat, tool calling
multi-turno, visione, temperature, abort, log id.

### Verifica live (2026-09-23, piano Free)

- `POST /accounts/{accountId}/ai/v1/chat/completions`: testo, system role,
  temperature, tool calling (`tools` → `tool_calls` standard) su
  llama-3.3-70b, gpt-oss-120b, qwen3-30b, glm-4.7-flash; visione (`image_url`
  data URI) su llama-4-scout.
- `/ai/v1/models` non esiste (405): discovery via
  `GET /accounts/{accountId}/ai/models/search?task=Text Generation`
  (`result[].name` = `@cf/...`, `properties[]` con `function_calling`,
  `vision`, `require_workers_paid`, …).
- Nel turno dopo una tool call, il messaggio assistant con `tool_calls` deve
  avere `content: ''`: con `null` (quello che invia `toOpenAIMessages`)
  l'API risponde 5006 su llama-3.3, gpt-oss e qwen3.
- Errori nel formato `{ errors: [{ code, message }] }` (5035 modello Workers
  Paid su piano Free, 10000 account errato) — `extractProviderError` non lo
  gestiva e mostrava il JSON grezzo.
- Il preflight CORS è rifiutato (405): nel browser serve il proxy, come per gli
  altri provider.

### Scope

- `src/providers/ai/cloudflare.ts`: `createCloudflareProviderDefinition({ accountId, defaultModel?, includePaidModels? })`
  sopra `createOpenAICompatibleProviderDefinition` (stesso wire format, tool
  calling, allegati, logId, abort). Costruita per account perché
  `complete()`/`discoverModels()` ricevono solo il token.
- `AIConfig.cloudflare: { apiToken, accountId, defaultModel?, includePaidModels? }`;
  registrazione solo con entrambe le credenziali in `createAIProviderRegistry`
  (definizione dinamica, come `openai-compatible`) e nel driver `AI_MANIFEST.cloudflare`.
- `discoverModels`: `ai/models/search` paginato, senza modelli sperimentali,
  classificatori (`*-guard-*`) e `require_workers_paid` (salvo `includePaidModels`).
- `validateApiKey`: `ai/models/search?per_page=1` — verifica token, account
  id e permesso Workers AI in una sola chiamata.
- History: assistant `content` vuoto normalizzato a `''` solo per Cloudflare
  (il mapper condiviso resta invariato per gli altri provider).
- `extractProviderError`: supporto a `errors[0].message`.
- Export pubblici: `CLOUDFLARE_PROVIDER_DESCRIPTOR` (incluso in
  `AI_PROVIDER_DESCRIPTORS`, campi `apiKey` + `accountId`),
  `createCloudflareProviderDefinition`, tipo `CloudflareProviderOptions`.
- Nessuna breaking change: nuovi campi opzionali, nuovo id nelle union.

### Checklist

- [x] Adapter `cloudflare.ts` + `AIConfig.cloudflare` + registry + driver manifest + descriptor
- [x] `extractProviderError` con envelope `errors[]`
- [x] Test unit `tests/unit/providers/CloudflareAIProvider.test.ts`
- [x] Verifica live con token reale (validate ok/account errato/token errato,
      catalogo 24 modelli, testo, tool calling 2 turni su 3 modelli, visione,
      errore leggibile su modello Workers Paid)
- [x] Docs: `docs/providers/ai.md`, `docs/getting-started/app-configuration.md`,
      `llms.txt`, `llms-full.txt`; CHANGELOG
- [x] Gate: `npx tsc --noEmit` (0 errori), `npm test` (65 file, 730/730), `npm run build`, `npm pack --dry-run --json` (217 entries)
- [x] Versione SemVer (minor) e `npm publish` — 1.16.0

### Note

Consumer CMS (`llmnative-cms`) collega il provider separatamente (secret
tenant con `accountId`, `buildAIConfig`, form di collegamento) — commit CMS
autonomo, non incluso qui.

---

## CR-083 — UploadImage: alt text field (indipendente da srcset/varianti)

**Stato:** ✅ done — rilasciato in 1.15.0
**Issue:** [#28](https://github.com/sherpadvisorylab/llmnative-react/issues/28)
**Priorità:** Media
**Dipende da:** —

### Motivazione

`FileProps`/`UploadImage` non hanno mai avuto un campo per il testo alternativo
dell'immagine. Un consumer (`llmnative-cms`) ha bisogno di un alt text
per-immagine per i meta tag SEO/accessibilità delle pagine pubblicate — oggi
può solo salvare un pattern di default a livello pagina (`page.seo.imageAltPattern`),
senza un vero campo per-immagine nel framework.

### Scope

- Nuovo campo opzionale `FileProps.alt?: string` (`Upload.tsx`) — deliberatamente
  ortogonale a `srcset`/`variants`: quelli sono varianti di larghezza della
  stessa immagine per il responsive, l'alt è un solo valore descrittivo per
  entry indipendentemente da quante varianti di larghezza esistano.
- Editabile dall'editor immagine esistente (`CropImage`, aperto dal pulsante
  matita quando `editable`) — nuovo campo textarea nella sidebar, accanto al
  nome file. Nessuna nuova prop pubblica su `UploadImage`: l'alt è solo un
  altro campo di `FileProps`, già propagato genericamente da `FileEditor`/
  `useFileUpload.handleSave` (`Partial<FileProps>`).
- `CropImage.handleSave` (imperative handle) ritorna `alt` insieme a
  `fileName`/`variants` — anche nel path di fallback (canvas/context non
  disponibili) l'alt viene comunque restituito.
- i18n: nuove chiavi `crop.altText`/`crop.altTextPlaceholder` in tutte le 6
  lingue del framework (`en`/`it`/`de`/`ru`/`zh`/`ar`) e nell'`I18nDict`.
- Nessuna modifica al contratto pubblico esistente: `alt` è opzionale, i
  consumer che non lo leggono/scrivono non sono impattati.

### Checklist

- [x] `FileProps.alt?: string` in `Upload.tsx`
- [x] `FileEditorProps.onSave`/`cropRef` tipizzati con `alt?: string`
- [x] Campo alt text in `CropImage` (`Crop.tsx`), incluso nel return di
      `handleSave` (anche nel branch di fallback senza canvas)
- [x] i18n `crop.altText`/`crop.altTextPlaceholder` — `I18nDict` (`I18n.tsx`)
      + 6 lingue (`en`/`it`/`de`/`ru`/`zh`/`ar`)
- [x] Test `Upload.test.tsx` — apre l'editor via hover+click, edita l'alt,
      salva, verifica che l'alt sia propagato e che `fileName` resti
      invariato (prova esplicita dell'indipendenza da fileName/variants)
- [x] Showcase — descrizione sezione "Editable (crop)" aggiornata in
      `uploadImage.*.ts` (6 lingue) per menzionare il nuovo campo
- [x] `npx tsc --noEmit` (0 errori), `npm test` (64 file, 714/714),
      `npm run build`, `npm pack --dry-run --json` (216 entries)
- [x] `cd clients/showcase && npm run build` — verde
- [x] Issue GitHub collegata (#28)
- [x] Versione SemVer (minor) e `npm publish` — 1.15.0 pubblicata su npm, verificata via `npm view`

### Note

Consumer CMS (`llmnative-cms`, repo sibling) migra su questa capability
separatamente (bump dipendenza, poi collega `alt` al fallback
`site.seo.imageAlt.pattern`/`page.seo.imageAltPattern` nel build engine) —
commit CMS autonomo, non incluso qui.

---

## CR-082 — Gallery: `renderItem` (custom item renderer)

**Stato:** ✅ done — rilasciato in 1.12.0
**Issue:** [#26](https://github.com/sherpadvisorylab/llmnative-react/issues/26)
**Priorità:** Media
**Dipende da:** —

### Motivazione

`Gallery` (e `views.gallery` di `Grid`/`GridCore`) renderizza sempre un'immagine come
base della card (`getImage()` — fallback a un pixel trasparente se `item.thumbnail`
è assente), con `overlays` come badge assoluti sopra. Non esiste un modo di
sostituire l'intera card con contenuto arbitrario (es. una card senza immagine:
icona + testo + badge).

Un consumer (`llmnative-cms`) ha due gallerie per lo stesso tipo di elemento
(Component) rese diversamente per questo vincolo — una scritta a mano fuori da
`Grid`, una tramite `Grid`/`Gallery` con thumbnail sintetico — e vuole unificarle
sulla stessa card tramite `Grid`.

### Scope

- Nuova prop opzionale `renderItem` su `Gallery` (`GalleryItemRender`), additiva e
  retrocompatibile: quando presente, sostituisce interamente `<img>` + `overlays`
  di quell'item. Checkbox di selezione, click-handling e sizing di griglia restano
  gestiti da `Gallery`.
- Threading attraverso `GridGalleryViewConfig<TRecord>`/`GridGalleryViewProps<TRecord>`
  (`grid-core/types.ts`) → `GridGalleryView.tsx` → `GridCore.tsx`
  (`views.gallery.renderItem`).
- Il path custom (`renderItem` presente) NON usa la cache `visualCacheRef`
  esistente (quella resta invariata per il path di default) — renderizzato
  fresco a ogni giro, deliberatamente: a differenza del clone/posizionamento
  dell'`<img>` che quella cache esiste per evitare, il contenuto di un
  consumer è tipicamente pochi elementi economici, e mettere in cache-key
  anche `isSelected` (che cambia a ogni toggle selezione, non solo per
  record/index) avrebbe comprato poco a fronte della bookkeeping in più.
- Nessuna modifica al contratto pubblico esistente: `overlays`/`img`/`thumbnail`
  restano invariati quando `renderItem` è assente.

### Checklist

- [x] `GalleryItemRender`/`GalleryItemRenderContext` in `Gallery.tsx`
- [x] Threading in `grid-core/types.ts` / `GridGalleryView.tsx` / `GridCore.tsx`
- [x] Export pubblico dei tipi da `src/index.ts` (via `export * from './ui/Gallery'`
      in `components/index.ts` — già copriva `GalleryOverlay`, copre anche i nuovi
      tipi automaticamente; `GridGalleryViewProps`/`GridGalleryViewConfig` erano
      già esportati per nome, `renderItem` vi si aggiunge senza altre modifiche)
- [x] Test `Gallery.test.tsx` (niente `<img>` quando `renderItem` è presente,
      selezione/click invariati, click su discendente interattivo non propaga,
      contenuto sempre fresco — 5 nuovi test)
- [x] Test `Grid.test.tsx` — prima copertura end-to-end di `view="gallery"`
      con `views.gallery.renderItem` (3 nuovi test; ha anche scoperto e corretto
      un mock del tema del file di test errato — mai esercitato prima da nessun
      test esistente, da qui il gap)
- [x] Showcase: nuova Section "Custom card (no image)" in `GalleryPage.tsx`
      (`AssetCard`, niente `<img>`), `PropDocsTable` (`renderItem`, control
      boolean), toggle nel Playground, i18n (ar/de/en/it/ru/zh); nuovo tab
      "Gallery (custom card)" in `GridPage.tsx` con lo stesso pattern, i18n
      6 lingue
- [x] `npx tsc --noEmit` (0 errori), `npm test` (64 file, 713/713), `npm run build`,
      `npm pack --dry-run --json` (216 entries)
- [x] `cd clients/showcase && npm run build` — verde
- [x] Issue GitHub collegata (#26)
- [x] Versione SemVer (minor) e `npm publish` — 1.12.0 pubblicata su npm, verificata via `npm view`

### Note

Consumer CMS (`llmnative-cms`, repo sibling) migra su questa capability separatamente
(bump dipendenza a `^1.12.0`, poi Library/Site Components unificate sulla stessa card
tramite `views.gallery.renderItem`) — commit CMS autonomo, non incluso qui.

---

## CR-072 — Fix errori `tsc --noEmit` in `clients/showcase`

**Stato:** ⬜ todo
**Issue:** [#14](https://github.com/sherpadvisorylab/llmnative-react/issues/14)
**Priorità:** Bassa
**Dipende da:** —

### Motivazione

Lanciando `npx tsc --noEmit` dentro `clients/showcase` (non il comando verificato in
`.notes/STATUS.md`, che elenca solo `cd clients/showcase && npm run build`) emergono ~934
errori. Due famiglie distinte, verificate durante il lavoro su CR-071:

1. **Duplicazione di `@types/react`**: `clients/showcase/node_modules/@types/react` e
   `node_modules/@types/react` (radice) sono due copie fisicamente distinte anche se
   entrambe alla versione `19.2.17` — TS le tratta come tipi nominalmente diversi
   ("Two different types with this name exist, but they are unrelated"), rompendo
   `MarkdownReader.tsx` (props `ref` su elementi HTML). Sintomo classico di monorepo senza
   dedup/hoisting dei type packages.
2. **`@llmnative/react` risolto senza i suoi export**: una cascata di errori
   "Module '@llmnative/react' has no exported member 'Icon'/'defineLocaleMessages'/..." su
   praticamente ogni file showcase — sembra un problema di risoluzione moduli/tipi tra
   `tsc --noEmit` lanciato da solo in `clients/showcase` e il modo in cui il progetto viene
   normalmente buildato (Vite, che invece risolve correttamente: `npm run build` passa,
   incluso il nuovo `ChatbotPage`).

**Non blocca nulla oggi** — `npm run build` (il vero gate documentato) passa. Rimandato
esplicitamente: va fatto in un momento dedicato, non contestualmente a CR-071.

### Scope (da investigare, non ancora deciso)

- Capire se `tsc --noEmit` a livello showcase è mai stato un gate reale o solo un comando
  non documentato/non funzionante da sempre.
- Se va reso un gate reale: dedup dei type package (npm workspaces/hoisting, o
  `skipLibCheck`/path mapping mirato), e capire perché la risoluzione di
  `@llmnative/react` perde gli export solo in questo contesto.
- Aggiornare `.notes/STATUS.md`/verification table di conseguenza una volta chiuso.

### Checklist

- [ ] Diagnosticare la causa esatta della duplicazione `@types/react`
- [ ] Diagnosticare perché `@llmnative/react` perde i suoi export in questo tsc run
- [ ] Decidere se correggere o formalizzare `tsc --noEmit` come non-gate per showcase
- [ ] Aggiornare `.notes/STATUS.md` con l'esito

---

## CR-073 — Dev-only LLM request/response file logging e fix allegati

**Stato:** ✅ done — rilasciato in 1.3.0
**Issue:** [#17](https://github.com/sherpadvisorylab/llmnative-react/issues/17)
**Priorità:** Media
**Dipende da:** CR-069

### Motivazione

Un consumer (Agentico, CMS) aveva bisogno di ispezionare il prompt finale
assemblato e la risposta grezza di ogni turno per verificare il prompt
engineering di una conversazione multi-turno con tool-calling e allegati
grandi — nessun logging esisteva oltre alla console del browser, che non
mostra mai il body HTTP reale. Nel debug di quel flusso è emerso un bug
indipendente ma reale: il provider `opencode` (`src/providers/ai/opencode.ts`)
costruiva il messaggio utente ignorando `request.attachments` — un allegato
veniva accettato dalla UI ma non arrivava mai al modello, senza errore.

### Scope

- `AICompleteRequest.logId?: string` (`AIProvider.ts`) — id stabile per
  l'intera conversazione, generato una volta da chi possiede la sessione
  (es. `useAgent` lato CMS), mai dal provider.
- `createProxyPlugin(route, logOptions?: ProxyLogOptions)`
  (`providers/proxy/vite.ts`) — se `logOptions.enabled`, il proxy dev
  intercetta l'header `x-llmnative-log-id` (mai inoltrato upstream, consumato
  come `PROXY_CALLER_HEADER`) e accoda request/response body (JSON
  pretty-printed o testo grezzo) a `logOptions.dir/<logId>.txt`. Un file per
  conversazione, non uno per singola chiamata. Un errore di scrittura non fa
  mai fallire la richiesta reale (solo `console.warn`).
  `providers/proxy/logHeader.ts` esporta la costante header condivisa.
  Nessun log su chiamate che non impostano `logId` — i provider AI portano
  l'header solo se lo ricevono, il proxy non ha bisogno di sapere quali URL
  sono "un LLM".
- Header aggiunto in tutte le chiamate `complete()`: `anthropic.ts`,
  `gemini.ts`, `openaiCompatible.ts`, `opencode.ts`.
- **Fix**: `opencode.ts` costruisce ora il content block utente con lo stesso
  schema di `openaiCompatible.ts` (image inline per `image/*`, testo decodificato
  per mimetype testuali via le nuove `PromptUtils.isTextAttachment`/
  `decodeBase64Text`, placeholder altrimenti) — prima ignorava
  `request.attachments` del tutto. `capabilities` aggiornate
  (`supportsVision`/`supportsDocuments: true`), coerenti col fix.
- `libs/csv.ts` (nuovo) — `parseCsvText(text)`, stesso motore (`papaparse`) di
  `<UploadCSV>` ma per testo già in memoria (un allegato decodificato lato
  agente non ha un `File`/`ChangeEvent` da passare a quel componente).

### Checklist

- [x] `AICompleteRequest.logId` + header su tutti e 4 i provider
- [x] `ProxyLogOptions`/logging file, un file per conversazione, mai in produzione
- [x] Fix allegati ignorati in `opencode.ts`
- [x] `PromptUtils.isTextAttachment`/`decodeBase64Text`
- [x] `libs/csv.ts` — `parseCsvText`
- [x] Nuovi test in `tests/unit/providers/AIProviderDefinitions.test.ts` (header
      presente/assente per i 4 provider) e `tests/unit/libs/promptUtils.test.ts`
- [x] `npx tsc --noEmit` — 0 errori
- [x] `npm test` — 681/681
- [x] `npm run build` — bundle + dichiarazioni generati
- [x] Issue GitHub collegata (#17)
- [x] Versione SemVer (minor, cumulata con CR-071) e `npm publish` — 1.3.0

---

## CR-077 — UploadImage: inserimento logo/immagine da URL

**Stato:** ✅ done — rilasciato in 1.6.0
**Issue:** [#21](https://github.com/sherpadvisorylab/llmnative-react/issues/21)
**Priorità:** Media
**Dipende da:** —

### Motivazione

Un consumer (CRM) doveva impostare il logo di un'anagrafica sia tramite
upload file sia incollando un URL già esistente (es. un favicon/logo ospitato
altrove). `UploadImage` supportava solo l'upload; `Url` (campo stringa
generico) non produce lo stesso descrittore `FileProps` né la stessa
anteprima, quindi comporre i due componenti lato consumer avrebbe duplicato
la UI di preview/rimozione che `UploadImage` già offre.

### Scope

- `Upload.tsx`: nuovo prop `allowUrl?: boolean` su `UploadImageProps`
  (default `false`). Quando attivo, un'icona link compare sull'angolo del box
  di upload; il click apre una `Modal` con un input URL nativo (pattern
  "pure HTML, no Form context dependency" già usato da
  `NativeFileNameEditor` in `Crop.tsx`, dato che la Modal condivide il
  contesto React con il Form del consumer). Alla conferma l'URL è validato
  (`new URL(...)`) e salvato tramite `setFiles` con la stessa forma
  `FileProps` (`progress: 100`) prodotta da un vero upload — l'anteprima e il
  valore nel Form record sono quindi identici indipendentemente dal percorso
  scelto.
- i18n: nuove chiavi `insertFromUrl`/`urlPlaceholder`/`invalidUrl` nel
  namespace `upload` di `I18n.tsx` e in tutte e 6 le lingue
  (`conf/i18n/{ar,de,en,it,ru,zh}.ts`).
- Showcase (`clients/showcase`): nuova sezione "Insert from URL" in
  `UploadImagePage.tsx` (preview live, snippet, entry nella props table),
  prop `allowUrl` nel playground interattivo; i18n aggiornato in
  `uploadImage.*.ts` per tutte e 6 le lingue e nel tipo
  `types/i18n.d.ts` (nuova sezione `insertFromUrl` + label `logoUrl`).
- Test: 3 nuovi in `tests/unit/components/Upload.test.tsx` (icona nascosta
  di default, inserimento URL valido, rifiuto URL non valido senza chiudere
  il dialog).

### Checklist

- [x] `Upload.tsx` — prop `allowUrl`, icona overlay, modale, validazione URL
- [x] i18n framework — `I18n.tsx` + 6 lingue
- [x] Test — `Upload.test.tsx` (3 nuovi casi)
- [x] Showcase — `UploadImagePage.tsx`, `uploadImage.*.ts` (6 lingue), `types/i18n.d.ts`
- [x] `npx tsc --noEmit` — 0 errori
- [x] `npm test` — 687/687 verde
- [x] `npm run build` — bundle + dichiarazioni generati (`allowUrl` presente in `dist/types`)
- [x] `cd clients/showcase && npm run build` — Vite build verde (0 errori)
- [x] Issue GitHub collegata (#21)
- [x] Versione SemVer (minor) e `npm publish` — 1.6.0
- [x] Fix follow-up (patch 1.6.1): icona `allowUrl` senza `cursor-pointer` (Tailwind v4 resetta `<button>` a `cursor: default`)

---

## CR-078 — Grid: filtri toggle nell'header (`filters`)

**Stato:** ✅ done — rilasciato in 1.7.0
**Issue:** [#22](https://github.com/sherpadvisorylab/llmnative-react/issues/22)
**Priorità:** Media
**Dipende da:** —

### Motivazione

Un consumer (CRM) aveva bisogno di un filtro "mostra/nascondi record nascosti"
dentro l'header della griglia, accanto alla ricerca. `Grid` supportava solo
`searchable` (ricerca testuale libera); non esisteva un modo dichiarativo per
aggiungere filtri toggle (checkbox) su un campo booleano/derivato, costringendo
i consumer a gestire lo stato del filtro fuori dalla griglia.

### Scope

- Nuova prop `filters?: GridFilterConfig<TRecord>[]` su `GridBehavior`
  (`types.ts`), disponibile su `<Grid>` sia array-backed che DB-backed.
- Ogni filtro: `{ key, label, defaultValue?, predicate(record, value) }` —
  una checkbox per filtro, renderizzata nell'header di default accanto alla
  ricerca (stesso punto di estensione di `searchable`; un `header` custom la
  bypassa, come già per la search box).
- Pipeline: filtri applicati PRIMA della ricerca testuale (filters → search →
  sort → pagination/selezione); il contatore "N / M" nell'header riflette il
  totale POST-filtri, PRE-ricerca.
- Test unitari in `GridCore`/`Grid`, changelog.

### Checklist

- [x] `types.ts` — `GridFilterConfig<TRecord>`, prop `filters` su `GridBehavior`
- [x] `GridCore.tsx` — stato filtri, pipeline filters→search, checkbox nell'header
- [x] Export pubblico `GridFilterConfig` in `src/index.ts`
- [x] Test — 4 nuovi casi in `tests/unit/components/Grid.test.tsx` (default, toggle on, `defaultValue: true`, combinato con `searchable`)
- [x] `npx tsc --noEmit` — 0 errori
- [x] `npm test` — 63 file, 691/691 verdi
- [x] `npm run build` — bundle + dichiarazioni generati (`GridFilterConfig` presente in `dist/types`)
- [x] `npm pack --dry-run --json` — 216 entries
- [x] Issue GitHub collegata (#22)
- [x] Versione SemVer (minor) e `npm publish` — 1.7.0
- [x] Follow-up (patch 1.7.1): checkbox dei filtri renderizzata con lo stile toggle-switch (stessa resa visiva di `Switch`, senza dipendere da `Form`/`useCheckboxField`, dato che l'header di default non ha un `Form` attorno); showcase completato con sezione esempio live (`FiltersGridPreview`) + voce nel playground (`readOnly`, essendo `predicate` una funzione non serializzabile in JSON) + i18n 6 lingue

---

## CR-079 — Grid: pannello filtri (select/multiselect/dateRange/numberRange) con chip rimovibili

**Stato:** ✅ done — rilasciato in 1.8.0
**Issue:** [#23](https://github.com/sherpadvisorylab/llmnative-react/issues/23)
**Priorità:** Media
**Dipende da:** CR-078

### Motivazione

CR-078 (1.7.x) aveva introdotto `Grid.filters` come semplice checkbox
toggle, inline nell'header. Un consumer (CRM) aveva bisogno di filtri più
ricchi (stato multi-selezione, tipo acquirente, range di date, range di
prezzo) organizzati con un pattern standard nei prodotti SaaS: un bottone
"Filtri" che apre un pannello, con i filtri attivi mostrati come chip
rimovibili sulla riga della ricerca — non più checkbox sparse inline.

### Scope

- `GridFilterConfig<TRecord>` (`types.ts`) diventa una union discriminata
  per `kind`: `'toggle'` (default se omesso, retrocompatibile con la forma
  1.7.x — stessa firma `predicate(record, value: boolean)`), `'select'`
  (`predicate(record, value: string)`), `'multiselect'`
  (`predicate(record, values: string[])`), `'dateRange'`
  (`predicate(record, { from, to })`), `'numberRange'`
  (`predicate(record, { min, max })`).
- `GridCore.tsx`: nuovo bottone "Filtri" nell'header di default (badge con
  conteggio filtri attivi) che apre un pannello laterale
  (`Modal position="right"`, no `Form`) con un controllo nativo per ogni
  filtro (checkbox-switch, `<select>`, lista di checkbox, due `<input
  type="date">`, due `<input type="number">`). Applicazione istantanea,
  footer con "Cancella tutti".
- Ogni filtro attivo appare come chip (`label: valore`) con "×" sulla riga
  della ricerca, rimovibile singolarmente senza riaprire il pannello.
- Nuovi export pubblici: `GridFilterOption`, `GridFilterToggleConfig`,
  `GridFilterSelectConfig`, `GridFilterMultiSelectConfig`,
  `GridFilterDateRangeConfig`, `GridFilterNumberRangeConfig`.
- i18n: nuove chiavi nel namespace `grid` (`filtersButton`,
  `filtersPanelTitle`, `filtersClearAll`, `filtersSelectPlaceholder`,
  `filtersRangeFrom/To/Min/Max`, `filtersSelectedCountTemplate`) in tutte
  e 6 le lingue.
- Showcase (`clients/showcase`): `FiltersGridPreview` estesa con un
  filtro `select` oltre al `toggle` esistente; props table, playground
  (`readOnly`, `predicate` è una funzione) e i18n aggiornati (6 lingue).
- Test: `Grid.test.tsx` — riscritti i 4 test filtri esistenti per la
  nuova UI (bottone → pannello → chip), aggiunto un test per il filtro
  `select`.

### Checklist

- [x] `types.ts` — `GridFilterConfig` union discriminata per `kind`, 5 nuovi export pubblici
- [x] `GridCore.tsx` — bottone Filtri + pannello (`Modal`) + chip rimovibili, pipeline filters→search invariata
- [x] `I18n.tsx` + 6 lingue (`conf/i18n/*.ts`) — namespace `grid.filters*`
- [x] Export pubblici in `src/index.ts`
- [x] Test — `Grid.test.tsx` riscritto (26 test totali nel file)
- [x] `npx tsc --noEmit` — 0 errori
- [x] `npm test` — 63 file, 692/692 verdi
- [x] `npm run build` — bundle + dichiarazioni generati
- [x] `cd clients/showcase && npm run build` — verde
- [x] `npm pack --dry-run --json` — 216 entries
- [x] Issue GitHub collegata (#23)
- [x] Versione SemVer (minor) e `npm publish` — 1.8.0
- [x] Follow-up (patch 1.8.1), da feedback UX diretto su un consumer: bottone Filtri icon-only affiancato alla search box (non più bottone con label separato) invece che dopo di essa; chip/badge dei filtri attivi ricostruiti con `Badge` + `ActionButton` reali (non più `<span>`/`<button>` custom) per cursore/focus coerenti; pannello filtri allargato a `size="md"` e le due date/i due numeri di `dateRange`/`numberRange` impilati verticalmente invece che affiancati, per non forzare uno scroll orizzontale del pannello
- [x] Follow-up (patch 1.8.2): riordinati gli elementi accanto alla search box — il contatore "N / M" ora segue le chip dei filtri attivi invece di stare tra il bottone Filtri e le sue stesse chip (ordine: search+icona Filtri → chip attive → contatore)
- [x] Follow-up (patch 1.8.3): il denominatore del contatore ora è sempre il totale NON filtrato (`preparedRecords.length`), non più il totale post-filtri — con un filtro attivo e nessun testo di ricerca il contatore leggeva sempre `120 / 120` (numeratore sempre uguale al denominatore), privo di significato; ora resta un riepilogo stabile "X di Y totali". Fix generale (non specifico ai filtri): le intestazioni colonna di `Table` non vanno più a capo (`whitespace-nowrap`)

---

## CR-081 — Form: sottoscrizione selettiva per-path

**Stato:** ✅ done — rilasciato in 1.10.0
**Issue:** [#25](https://github.com/sherpadvisorylab/llmnative-react/issues/25)
**Priorità:** Alta
**Dipende da:** —

### Motivazione

`useFormContext` (`Form.tsx`) espone il record del form tramite un React
Context "piatto": il `value` del Provider (`formCtx`) si ricrea ad ogni
keystroke su QUALUNQUE campo (per definizione, `record` è immutabile).
React Context non fa subscription selettiva — ogni consumer di
`useFormContext` nel form si ri-renderizza ad ogni carattere digitato,
indipendentemente dal fatto che il proprio campo sia cambiato.

Un consumer (`llmnative-cms`) ha riportato un lag di digitazione
percepibile nell'editor di un Component con schema/variabili numerose,
dove più campi (incluse istanze CodeMirror) restano montati nello stesso
Form e si ri-renderizzano tutti ad ogni carattere digitato in uno solo di
essi.

### Scope

- Store esterno per il record del Form (`useSyncExternalStore`, stesso
  pattern già in uso in `form-controller.ts` per lo stato del
  controller), sostituisce `useState` come sorgente di `record`.
- `FormContext`'s value diventa stabile (porta il riferimento allo store,
  non il record stesso) — la reattività passa da `useSyncExternalStore`
  con selettore per-path, non più da `useContext`.
- Nuovo parametro opzionale `subscribeToFullRecord?: boolean` su
  `useFormContext` (default `false`, retrocompatibile) per i pochi
  consumer che leggono cross-field: `Prompt.tsx` (interpolazione
  `{{variabile}}` da qualunque campo del form).
- Nessuna modifica al contratto pubblico per i consumer esistenti che
  leggono solo il proprio path (la maggioranza — Input/Select/Upload/
  CodeEditor/RichText/Repeat/LayoutBuilder/TabDynamic/
  AddressAutocomplete, verificato via censimento).
- Un consumer che si sottoscrive a un path "genitore" (non un leaf, es.
  un blocco di campi annidati) continua a reagire a qualunque cambiamento
  sotto quel path senza bisogno dell'opt-in: `applyChangeToRecord` clona
  ogni container lungo il percorso dalla radice alla chiave finale,
  quindi il valore al path genitore cambia riferimento comunque quando
  un suo discendente cambia.

### Checklist

- [x] `createRecordStore` (useSyncExternalStore)
- [x] `FormContext` value stabile (store, non record)
- [x] `useFormContext` selettivo + opt-in `subscribeToFullRecord`
- [x] Migrazione `Prompt.tsx`
- [x] Test di regressione (nessun re-render cross-field senza opt-in) — `Form.selective-context.test.tsx`
- [x] Test opt-in (re-render cross-field con opt-in, comportamento Prompt invariato)
- [x] Test path-parent (reattività al subtree senza opt-in)
- [x] `npx tsc --noEmit` — 0 errori
- [x] `npm test` — 64 file, 704/704 verdi
- [x] `npm run build` — bundle + dichiarazioni generati
- [x] `npm pack --dry-run --json` — 216 entries
- [x] Issue GitHub collegata (#25)
- [ ] Versione SemVer (minor) e `npm publish` — sospeso finché non richiesto esplicitamente

### Note

Consumer CMS (`llmnative-cms`, repo sibling) migrati contestualmente allo stesso opt-in:
`AreaEditorPage.tsx:243`, `PageEditorPage.tsx:546` (stesso pattern di `Prompt.tsx` — leggono
l'intero record per decidere visibilità cross-field). Verificato anche
`SchemaFieldRenderer.tsx` (CMS): nessuna migrazione necessaria, la sottoscrizione al path
genitore copre già la reattività al subtree (vedi test path-parent sopra). CMS: `npx tsc
--noEmit` 0 errori, `npx vitest run components pages areas sites` 184/184, suite completa
344/345 (unico fallimento: test di integrazione AI live su provider esterno, non correlato).

---

## CR-080 — Component.input: richtext/range/url

**Stato:** ✅ done — rilasciato in 1.9.0
**Issue:** [#24](https://github.com/sherpadvisorylab/llmnative-react/issues/24)
**Priorità:** Media
**Dipende da:** CR-049

### Motivazione

`Component.input` (CR-049) copre 19 tipi di campo ma manca `richtext`,
`range` e `url` — tre componenti già esportati dal framework (`RichText`,
`Range`, `Url`) ma mai aggiunti alla dispatch table type→componente.

Un consumer (`llmnative-cms`) vuole `Component.input` come UNICA sorgente
di verità per il rendering dinamico dei campi (sia nel form di contenuto
reale sia in un'anteprima read-only), eliminando uno switch hand-written
locale che duplica la stessa mappa — questi tre buchi lo impedivano.

### Scope

- `src/types/FormFields.tsx`: aggiunte `richtext`, `range`, `url` a
  `ComponentFormFieldsMap` e a `componentFormFields`, stesso pattern
  delle entry esistenti (factory `FieldAdapter`, nessuna logica nuova).
- Non toccato `Component.schema` (CR-049, meta-layer per configurare le
  proprietà di un campo) — fuori scope, nessun consumer lo richiede oggi.
- Non aggiunti equivalenti per `relation`/`link`/`list`: sono concetti
  domain-specifici del CMS (riferimento a una Collection, link editoriale
  entry/URL, sotto-schema annidato), non leaf-component del framework —
  restano composizioni CMS-side di `Component.input.autocomplete`/`url`/
  `switch` + `Repeat` (già framework-generico), coerente col principio
  "framework vendor-opaco" del CMS.

### Checklist

- [x] `ComponentFormFieldsMap` — 3 nuove chiavi
- [x] `componentFormFields` — 3 nuove factory
- [x] `npx tsc --noEmit` — 0 errori
- [x] `npm test` — 63 file, 692/692 verdi
- [x] `npm run build` — bundle + dichiarazioni generati
- [x] `npm pack --dry-run --json` — 216 entries
- [x] Issue GitHub collegata (#24)
- [x] Versione SemVer (minor) e `npm publish` — 1.9.0

---

## CR-076 — Firebase Auth/Firestore — reattività al refresh dell'ID token + fix config Firestore-only

**Stato:** ✅ done — rilasciato in 1.5.0
**Issue:** [#20](https://github.com/sherpadvisorylab/llmnative-react/issues/20)
**Priorità:** Media
**Dipende da:** —

### Motivazione

Tre problemi correlati nel provider Firebase: (1) `FirestoreDataProvider`'s
subscription si riattaccava solo su `onAuthStateChanged` (sign-in/sign-out) —
ma le regole Firestore possono dipendere da custom claims, che possono
cambiare mentre lo stesso utente resta autenticato; (2)
`FirebaseAuthProvider.getConfigurationState()` richiedeva `databaseURL`
(Realtime Database) anche per app che usano solo Firestore, disabilitando
`AuthButton` senza motivo; (3) `getIdTokenClaims()` non permetteva di forzare
un refresh dei claims. Inoltre `AuthButton`: il dropdown dell'avatar non si
chiudeva cliccando fuori o con Escape.

### Scope

- `firestore.ts`: `onAuthStateChanged` → `onIdTokenChanged` — il listener
  Firestore si riattacca anche quando Firebase aggiorna l'ID token (claims
  cambiati), non solo su login/logout.
- `FirebaseAuthProvider.ts`: `getConfigurationState()` usa
  `getFirestoreConfigurationState` invece di `getFirebaseConfigurationState` —
  non richiede più `databaseURL` per app Firestore-only. `getIdTokenClaims
  (forceRefresh?: boolean)` — nuovo parametro opzionale.
- `AuthProvider.ts`: firma `getIdTokenClaims` aggiornata di conseguenza
  (backward-compatible, parametro opzionale).
- `auth.tsx` (`AuthButton`): il dropdown avatar si chiude cliccando fuori
  (`pointerdown` su documento) o con `Escape`; aggiunto
  `aria-expanded`/`aria-haspopup` e `cursor-pointer` sul trigger.

### Checklist

- [x] `firestore.ts` — `onIdTokenChanged` invece di `onAuthStateChanged`
- [x] `FirebaseAuthProvider.ts` — config check Firestore-only, `getIdTokenClaims(forceRefresh)`
- [x] `AuthProvider.ts` — firma aggiornata
- [x] `auth.tsx` — chiusura dropdown su click-outside/Escape, attributi ARIA
- [x] `npx tsc --noEmit` — 0 errori
- [x] `npm test` — verde
- [x] `npm run build` — bundle + dichiarazioni generati
- [x] Issue GitHub collegata (#20)
- [x] Versione SemVer (minor, cumulata con CR-075) e `npm publish` — 1.5.0

---

## CR-075 — Grid: ricerca integrata, scroll interno con header sticky, prop layout Card

**Stato:** ✅ done — rilasciato in 1.5.0
**Issue:** [#19](https://github.com/sherpadvisorylab/llmnative-react/issues/19)
**Priorità:** Media
**Dipende da:** —

### Motivazione

Un consumer (CMS) aveva bisogno di: (1) uno scroll interno del body di
`Table`/`Grid` con header/footer sempre visibili, senza replicare la logica
lato consumer; (2) controllo sul box radice/body della `Card` che `Grid`
renderizza sempre, per far cascare un'altezza flessibile reale; (3) una
ricerca integrata nell'header di default di `Grid`, invece di un `<input>`
scritto a mano ogni volta lato consumer; (4) un bug di scroll orizzontale
(`min-w-full` hardcoded in `Table` vinceva sempre su un `className` custom
con `min-w-[...]`, stessa specificità CSS, annullando lo scroll orizzontale
voluto); (5) una barra di paginazione `sticky` vuota/traslucida mostrata
SEMPRE (anche senza pagine) quando il tema ha `Pagination.sticky: true` di
default.

### Scope

- `Table.tsx`: rimosso `min-w-full` hardcoded (conflitto di specificità con
  un `className` consumer). Quando `heightClassName` è impostato (scroll
  interno abilitato), ogni `<th>`/cella del footer riceve `position: sticky`
  individualmente (non su `<thead>`/`<tfoot>`, "internal table" display
  types su cui i browser non garantiscono sticky) — header/footer restano
  fissi mentre solo il body scrolla, automatico, nessun prop aggiuntivo
  richiesto.
- `Pagination.tsx`: il wrapper `sticky` ora si attiva solo quando
  `records.length > pageLimit` (`hasPages`), non incondizionatamente dal
  default del tema.
- `grid-core/types.ts`: `GridTableViewConfig` ora inoltra
  `className`/`heightClassName`/`scrollClassName`/`headerClassName` a
  `Table` (prima silenziosamente scartati da `Grid`). Nuovi prop `Grid`
  top-level: `cardClassName` (box radice della Card), `bodyClassName` (div
  body della Card). Nuovo `GridBehavior.searchable?: boolean |
  GridSearchConfig<TRecord>` — ricerca case-insensitive su sottostringa,
  integrata nell'header di default di Grid.
- `GridTableView.tsx`/`GridCore.tsx`: inoltrano i nuovi prop; `GridCore`
  implementa il filtro/l'input di ricerca.
- Nuovo export pubblico: `GridSearchConfig<TRecord>`.
- Showcase (`clients/showcase`): `GridPage.tsx` — righe props table per
  `cardClassName`/`bodyClassName`/`searchable`/`views` (quest'ultimo mai
  documentato prima, gap preesistente colmato insieme), playground, esempio
  live per `searchable`; i18n aggiornato su tutte e 6 le lingue.

### Checklist

- [x] `Table.tsx` — fix `min-w-full`, sticky per-cella su header/footer quando scrollabile
- [x] `Pagination.tsx` — `hasPages` gate sul wrapper sticky
- [x] `grid-core/types.ts` — `views.table.*` inoltrati, `cardClassName`/`bodyClassName`/`searchable`/`GridSearchConfig`
- [x] `GridTableView.tsx`/`GridCore.tsx` — inoltro prop + implementazione ricerca
- [x] Export pubblico `GridSearchConfig`
- [x] Showcase: props table, playground, esempio live, 6 lingue (`GridPage.tsx` + `grid.*.ts`)
- [x] `npx tsc --noEmit` — 0 errori
- [x] `npm test` — verde
- [x] `npm run build` — bundle + dichiarazioni generati
- [x] Issue GitHub collegata (#19)
- [x] Versione SemVer (minor, cumulata con CR-076) e `npm publish` — 1.5.0

---

## CR-074 — Table recordId — identità di riga stabile

**Stato:** ✅ done — rilasciato in 1.4.0
**Issue:** [#18](https://github.com/sherpadvisorylab/llmnative-react/issues/18)
**Priorità:** Media
**Dipende da:** —

### Motivazione

`Table` (e `Grid`, che rende passando da `Table`) deriva la key React di una
riga da `record[RECORD_KEY]` (`_key`) se presente, altrimenti da una WeakMap
per identità d'oggetto (`useStableRecordKey`). Un consumer (CMS) che avvolge
`Grid`/`Table` in un `Form`, legando le celle a `rows.{indice}.{campo}`,
scopre che ogni keystroke clona la riga toccata in un **nuovo oggetto**
(`Form.tsx` `cloneContainer`): senza `_key`, quel clone è un cache-miss nella
WeakMap, la riga riceve una **nuova key React** e viene rimontata — un
`<Input>` dentro perde il focus dopo il primo carattere digitato. `Grid` aveva
già un prop `recordId` per la propria key interna, ma non lo inoltrava mai al
`<Table>` che monta: quel prop non proteggeva affatto da questo caso.

### Scope

- `useStableRecordKey.ts` — nuovo parametro opzionale `recordId`
  (`RecordKeyResolver<TRecord>`, nome campo o funzione), controllato PRIMA del
  fallback `_key`/WeakMap.
- `Table.tsx` — nuovo prop pubblico `recordId?: RecordKeyResolver<RecordProps>`,
  inoltrato all'hook sopra.
- `GridTableView.tsx` — inoltra il proprio `recordId` nel `<Table>` che monta
  (prima non lo faceva — il bug reale).
- Nuovo export pubblico: tipo `RecordKeyResolver<TRecord>`.
- Showcase (`clients/showcase`): `TablePage.tsx` — `recordId` in props table +
  playground, nuova sezione "Stable row identity" con demo live (riproduce il
  bug e il fix a schermo); i18n aggiornato su tutte e 6 le lingue.

### Checklist

- [x] `useStableRecordKey.ts` — resolver `recordId`, controllato prima di `_key`/WeakMap
- [x] `Table.tsx` — nuovo prop `recordId`
- [x] `GridTableView.tsx` — inoltra `recordId` a `Table`
- [x] Nuovo test di regressione in `tests/unit/components/Table.test.tsx`
- [x] Showcase: props table, playground, sezione demo live, 6 lingue
- [x] `npx tsc --noEmit` — 0 errori
- [x] `npm test` — verde
- [x] `npm run build` — bundle + dichiarazioni generati
- [x] Issue GitHub collegata (#18)
- [x] Versione SemVer (minor) e `npm publish` — 1.4.0

---

## CR-071 — Chatbot: componente condiviso estratto da Prompt

**Stato:** ✅ done — rilasciato in 1.3.0
**Issue:** [#13](https://github.com/sherpadvisorylab/llmnative-react/issues/13)
**Priorità:** Alta
**Dipende da:** CR-046, CR-047, CR-048

### Motivazione

Un consumer del framework (Agentico, orchestratore chatbot nel CMS `llmnative-cms`)
aveva bisogno di un composer con allegati e scelta modello — UI che `Prompt` (mode
RUN) possiede già dalle CR-046/047/048, ma cablata insieme alla semantica
"template autorato una tantum + campo risultato separato", pensata per un caso
d'uso diverso da una conversazione multi-turno. Verificato a fondo prima di
decidere: la sostituzione `{value}`/`{variabile}` nel template avviene DAVVERO
solo nel percorso "provider reale" (`src/providers/ai/shared.ts`, wrapper
generico prima di `definition.complete()`) — con un `onRunPrompt` custom
(l'esecutore che userebbe un consumer come Agentico) questa risoluzione non
scatta mai (confermato dal test esistente su `onRunPrompt` con placeholder non
risolto). `PromptRun` inoltre non passa mai `history` né `tools` a
`provider.complete()`: è strutturalmente single-shot. La sola vera differenza
tra `Prompt` e un composer di conversazione multi-turno è questa (memoria +
tool-calling), non l'input widget in sé — da cui la scelta di estrarre un
componente condiviso invece di duplicare la UI o forzare `Prompt` a diventare
multi-turno.

### Scope

- Nuovo componente pubblico `Chatbot` (`src/components/widgets/Chatbot.tsx`):
  textarea, slash-command (`ContextMenu`, riusato tale e quale), picker allegati
  (paperclip, preview, `PromptUtils.fileToAttachment` lasciato al chiamante — Chatbot
  restituisce `File[]` grezzi), model picker, dropdown ruolo/lingua/voce/stile/
  temperatura opzionali (`showSettings`), bottone invio/stop. **Non dipende da
  `Form`** (zero `useFormContext`), **non conosce provider AI/variabili di
  template** — riceve un pacchetto di input risolto (`ChatbotSubmitPayload`) e lo
  passa a `onSubmit`; chi lo consuma decide cosa farne (mai responsabilità di
  Chatbot). Non renderizza un transcript/lista messaggi.
- `PromptRun` (`Prompt.tsx`) refattorizzato per montare `<Chatbot>` al posto del
  blocco toolbar+textarea+allegati+model-picker che prima possedeva
  direttamente — **zero breaking change alle props pubbliche di `Prompt`**,
  stesso comportamento osservabile (12 test esistenti in
  `tests/unit/components/Prompt.test.tsx` invariati e verdi senza modifiche).
  Resta a `Prompt`: il toggle editing (autoria del template), lo stato
  `runStats`/status bar, il binding al campo Form.
- `PromptAction` (pubblico) diventa un alias di `ChatbotAction`, nessun cambio
  per i consumer esistenti.
- Esportato da `@llmnative/react`: `Chatbot`, `ChatbotProps`,
  `ChatbotSubmitPayload`, `ChatbotAction`, `ChatbotModelOption`.
- Nuova suite `tests/unit/components/Chatbot.test.tsx` (10 test, standalone senza
  `Form`): testo libero, invio via Enter, allegati (attach/preview/forward/clear),
  drag&drop di file sul composer (overlay "Drop files to attach", ignorato se
  `attachments` è `false`), model picker, running/stop con e senza `onStop`,
  `disabled`.
- Drag&drop nativo sul wrapper del composer (`onDragEnter`/`onDragOver`/
  `onDragLeave`/`onDrop`, attivo solo con `attachments`): un contatore di
  drag-enter (non un booleano) evita che l'overlay sparisca quando il
  puntatore attraversa elementi figli (tray allegati, textarea, toolbar)
  durante il trascinamento. Nuova chiave i18n `prompt.dropFilesHere` (6 lingue).

### Semplificazioni consapevoli (non regressioni silenziose)

- Il bottone allegati non si autodisabilita più in base a `supportsVision`/
  `supportsDocuments` del provider selezionato (prima solo il bottone si
  disattivava, mai l'intero composer) — oggi è un tutto-o-niente (`attachments`
  boolean). Nessun test copriva questa sfumatura.
- Ruolo/lingua/voce/stile/temperatura in `Chatbot` sono stato locale non
  controllato (seedato da `default*`), riportato al chiamante solo al momento
  del submit — `PromptRun` li persiste nel record Form in quel momento (non più
  ad ogni apertura del dropdown).

### Checklist

- [x] `Chatbot.tsx` — componente standalone, nessuna dipendenza da `Form`
- [x] `PromptRun` monta `Chatbot`, comportamento osservabile invariato
- [x] `PromptAction` alias di `ChatbotAction`, nessun breaking change pubblico
- [x] Export pubblici (`Chatbot`, tipi) da `@llmnative/react`
- [x] `tests/unit/components/Prompt.test.tsx` — 13/13 verdi senza modifiche
- [x] `tests/unit/components/Chatbot.test.tsx` — 10/10 verdi (incluso drag&drop)
- [x] `npx tsc --noEmit` — 0 errori
- [x] `npm test` — 681/681 (suite completa, incluso il contratto di export pubblico dopo rebuild)
- [x] `npm run build` — bundle + dichiarazioni generati
- [x] Issue GitHub collegata (#13)
- [x] Versione SemVer (minor — nuova API pubblica retrocompatibile) e `npm publish` — 1.3.0
- [x] Consumo lato CMS (`llmnative-cms`, pannello Agentico) — già in uso in Agentico

---

## CR-070 — Unchanged runtime provider is a no-op

**Stato:** ✅ done
**Issue:** [#10](https://github.com/sherpadvisorylab/llmnative-react/issues/10)
**Priorità:** Alta
**Dipende da:** CR-064

### Motivazione

`setProvider()` disponeva sempre il provider registrato prima di sostituirlo,
anche quando il chiamante registrava nuovamente la stessa istanza. Per provider
con `dispose()` distruttivo, come Firestore, questa sequenza termina il runtime
ancora in uso e le letture successive falliscono con `Firestore shutting down`.
Inoltre più consumer potevano avviare contemporaneamente la stessa sessione e
produrre adapter distinti per la stessa risorsa, reintroducendo la medesima gara.

### Checklist

- [x] Rendere no-op la registrazione della stessa istanza per categoria e chiave.
- [x] Conservare il dispose quando l'istanza cambia realmente.
- [x] Coordinare e deduplicare gli switch concorrenti della stessa sessione logica.
- [x] Aggiungere regressioni sui contratti `setProvider()` e `switchSession()`.
- [x] Verificare typecheck, test e build.

---

## CR-069 — Centralized AI change and release workflow

**Stato:** ✅ done
**Issue:** [#9](https://github.com/sherpadvisorylab/llmnative-react/issues/9)
**Priorità:** Alta

### Motivazione

Tutti gli agenti AI che lavorano sul framework devono applicare lo stesso
processo verificabile per classificare le modifiche, sincronizzare CR e GitHub
Issues, eseguire i gate, versionare, committare, pubblicare tag e rilasciare su
npm. La direttiva deve avere una sola fonte di verità e non essere duplicata per
ogni strumento.

### Checklist

- [x] Direttiva canonica unica per modifica e release del framework
- [x] Trigger automatico quando una richiesta di commit/push include modifiche al framework
- [x] Mapping esplicito tra stato CR e stato/label GitHub Issue
- [x] Riferimenti sottili per Codex, Claude, Copilot, Cursor e Gemini
- [x] Preflight `release:check` per metadata, issue, branch, tag, registry e worktree
- [x] Verifica dei failure mode del preflight e dei gate della release candidata
- [x] Procedura documentata per commit, chiusura della GitHub Issue, tag e pubblicazione npm

---

## CR-068 — Modern runtime and dependency baseline

**Stato:** ✅ done
**Issue:** [#8](https://github.com/sherpadvisorylab/llmnative-react/issues/8)
**Priorità:** Alta
**Breaking change:** Sì, baseline runtime/tooling

### Motivazione

Framework, showcase e CMS devono condividere una baseline moderna, supportata e
riproducibile. La migrazione elimina toolchain inutilizzate, versioni EOL e
disallineamenti tra peer dependency e consumer senza introdurre polyfill o alias
di compatibilità permanenti.

### Decisioni

- Node.js 24 LTS fissato come runtime di sviluppo e CI.
- Dipendenze aggiornate alle release stabili correnti, con major migration esplicite.
- Build browser su `baseline-widely-available`; Playwright copre Chromium e Chrome Stable.
- React e relativi tipi devono avere la stessa major in framework, showcase e CMS.
- Babel viene rimosso se non partecipa realmente alla pipeline.
- TypeScript resta alla 6.0.3: TypeScript 7 non espone ancora la Compiler API stabile
  richiesta dal contratto pubblico del framework.
- `tui-image-editor` resta un limite noto: il pacchetto è abbandonato e va sostituito
  tramite una migrazione funzionale dedicata, senza override forzati delle dipendenze.

### Checklist

- [x] Runtime Node e CI allineati
- [x] Framework e test toolchain migrati
- [x] Showcase e scaffolding migrati
- [x] CMS consumer migrato
- [x] Unit test, typecheck, build, public contract ed E2E verdi
- [x] Policy runtime/browser documentata

---

## CR-026 — AuthButton provider-agnostic + DropboxAuthProvider

**Stato:** ✅ done  
**Branch:** `modernize`  
**Priorità:** Alta  
**Dipende da:** CR-002b, CR-023  

### Motivazione
`SignInButton` e il vecchio `AuthButton` espongono due modelli diversi per problemi simili: autenticazione OAuth applicativa e connessione OAuth a servizi esterni. La codebase deve convergere su un unico componente `AuthButton`, guidato dagli `AuthProvider` registrati nel provider manifest.

### Scope
- Estendere `AuthProviderAdapter` con `signIn()` e `isAuthenticated()`.
- Aggiungere `DropboxAuthProvider` come driver auth `dropboxAuth`.
- Rendere `AuthButton` agnostico: `provider`, `intent`, `aspect`.
- Rimuovere l'export pubblico `SignInButton`.
- Spostare la pagina showcase `Auth` tra i Widgets.
- Aggiornare documentazione provider e componente.
- Aggiungere test su `AuthButton`, adapter auth e manifest.

### Checklist
- [x] Aggiornare contratto auth.
- [x] Implementare `DropboxAuthProvider`.
- [x] Rifattorizzare `AuthButton`.
- [x] Aggiornare export e call site Dropbox.
- [x] Aggiornare docs.
- [x] Eseguire test e build.

---

## CR-027 — Motion system e interazioni animate

**Stato:** ✅ done  
**Branch:** `modernize`  
**Priorità:** Media  
**Dipende da:** CR-017, CR-022  
**Stima:** 1 settimana  
**Breaking change:** No

### Motivazione

L'interfaccia di react-firestrap oggi è funzionale, ma molti stati cambiano in modo secco: apertura di modali, dropdown, accordion, tab, loading, focus e click sui bottoni. Un sistema di micro-animazioni ben progettato può rendere il framework più professionale, più fluido e più piacevole da usare senza diventare invadente.

L'obiettivo è introdurre un **motion system** nativo: leggero di default, accessibile, customizzabile dall'utente finale e coerente con temi e componenti esistenti.

### Principi di design

- Le animazioni devono aiutare la comprensione dello stato, non decorare a caso.
- Default professionale: transizioni brevi, morbide, non teatrali.
- Rispetto di `prefers-reduced-motion`.
- Nessun layout shift: preferire `opacity`, `transform` e `scale`.
- Ogni componente deve poter ereditare il preset globale ma anche essere customizzato localmente.
- Il sistema deve funzionare bene sia in app operative/dense sia in showcase o tool più visuali.

### Scope

**Incluso:**
- Aggiungere un layer `motion` nel theme system.
- Definire effetti semantici per durata, easing, transform, opacity e intensità.
- Aggiungere helper CSS/classi o utility interne per stati comuni: `enter`, `exit`, `hover`, `press`, `focus`, `loading`.
- Animare apertura/chiusura di `Modal`, `Dropdown`, `Accordion`, `Tabs`, `Notifications`, menu contestuali e pannelli laterali dove presenti.
- Aggiungere feedback di press/click sui bottoni: micro scale, highlight o ripple leggero.
- Aggiungere animazioni di focus e hover coerenti per elementi interattivi.
- Aggiungere skeleton/loading transitions dove già esistono loading states.
- Esporre configurazione nel tema:

```tsx
export const motion = {
  fade: {
    from: { opacity: 0 },
    to: { opacity: 1 },
    transition: {
      duration: 160,
      easing: 'cubic-bezier(0.2, 0, 0, 1)',
      properties: ['opacity'],
    },
    reducedMotion: 'respect-user',
  },
};

export const components = {
  Modal: {
    motion: {
      center: 'fade',
    },
  },
};
```

- Consentire override locale sui componenti:

```tsx
<Modal motion="slideFromRight" />
<Accordion motion="fadeUp" />
<Button motion={false} />
```

### Preset target

- `none`: disabilita animazioni non essenziali.
- `subtle`: molto leggero, adatto a dashboard e app operative.
- `standard`: default professionale.
- `expressive`: più evidente, utile per showcase, demo e prodotti più consumer.

### Componenti prioritari

1. `Button` / `ActionButton` / `LoadingButton`
2. `Modal`
3. `Dropdown`
4. `Accordion`
5. `Tab`
6. `Notifications`
7. `Menu` / context menu
8. `AuthButton` e controlli provider-driven

### Accessibilità

- Rispettare `prefers-reduced-motion`.
- Non usare animazioni lampeggianti o ripetitive.
- Non bloccare input utente durante animazioni decorative.
- Garantire che focus ring e stati tastiera restino visibili.

### Documentazione e showcase

- Aggiungere pagina docs `docs/architecture/motion.md` o sezione dedicata nel theme system.
- Aggiungere esempi nello showcase con controlli per preset, intensity e reduced motion.
- Documentare best practice: quando animare, quando evitare, quali proprietà usare.

### Checklist

- [x] Disegnare token e preset motion nel theme system.
- [x] Implementare rispetto di `prefers-reduced-motion`.
- [x] Aggiungere utility/classi condivise.
- [x] Animare bottoni e press state.
- [x] Animare Modal.
- [x] Animare Dropdown/Menu.
- [x] Animare Accordion.
- [x] Animare Tabs.
- [x] Animare Notifications/Toast.
- [x] Aggiungere override globale e locale.
- [x] Aggiungere docs motion.
- [x] Aggiungere showcase motion playground.
- [x] Testare keyboard navigation e reduced motion.
- [x] `npm run test` e `npm run build` passano.

### Stato verificato al 2026-05-27

Implementazione presente e verificata in codebase:
- `src/motion.ts` espone registry, resolver e hook pubblici (`useMotionEffect`, `useMotionState`, `usePressMotion`, `useEnterMotion`).
- I temi built-in esportano `motion` insieme a `preset` e `components`.
- Le integrazioni effettivamente trovate oggi coprono button/action/loading button, modal, dropdown/menu, tab, image e image avatar.
- La documentazione dedicata esiste in `docs/architecture/motion.md`.
- La copertura test include `tests/unit/motion.test.ts`.

Gap residui confermati:
- `Notifications` usa ancora principalmente il comportamento del `Dropdown` sottostante; non c'e' un trattamento motion specifico del blocco.
- La pagina showcase/playground dedicata al motion system e' ora presente in `clients/showcase/src/pages/components/MotionPage.tsx`.

---

## CR-028 — Stato configurazione provider

**Stato:** ✅ done  
**Branch:** `modernize`  
**Priorità:** Alta  
**Dipende da:** CR-002, CR-023, CR-026  
**Stima:** 3-4 giorni  
**Breaking change:** No, ma può richiedere piccoli aggiornamenti ai provider custom

### Motivazione

Con CR-026 abbiamo introdotto su `AuthButton` una prima regola corretta: se il provider auth usato dal componente non ha la chiave obbligatoria, il componente resta visibile ma non operativo, mostra uno stato disabilitato e spiega il problema tramite tooltip.

Questa CR porta la stessa regola a tutto il framework. I componenti provider-driven devono sapere se il provider che stanno usando è configurato, e devono comportarsi in modo coerente quando mancano chiavi, endpoint, bucket o variabili obbligatorie.

### Regola generale

Un componente può lavorare solo se il provider che usa è **registrato e configurato**.

Se il provider non è configurato:
- il componente entra in stato disabled/read-only;
- mostra un affordance visivo leggero;
- espone un title/tooltip diagnostico;
- non apre modali/menu inutili;
- non invia richieste al backend/provider;
- lascia un messaggio utile in console solo in modalità sviluppo.

### API target

Standardizzare il contratto già introdotto sugli auth provider:

```ts
export interface ProviderConfigurationState {
  configured: boolean;
  reason?: string;
  missingKeys?: string[];
}

export interface ProviderAdapterBase {
  isConfigured?(): boolean;
  getConfigurationState?(): ProviderConfigurationState;
}
```

`isConfigured()` resta la via semplice per i componenti. `getConfigurationState()` serve quando vogliamo messaggi diagnostici migliori, per esempio "Missing dropbox.clientId" o "Missing firebase.apiKey".

### Scope

**Incluso:**
- Rinominare/standardizzare il concetto come "configuration state", non "readiness".
- Mantenere e rifinire quanto già fatto su `GoogleAuthProvider`, `DropboxAuthProvider` e `AuthButton`.
- Aggiungere `getConfigurationState()` agli auth provider.
- Estendere la stessa regola a:
  - `FirebaseDataProvider`
  - `FirebaseStorageProvider`
  - `SupabaseDataProvider`
  - `SupabaseStorageProvider`
  - `GmailEmailProvider`
  - AI provider configurabili
- Aggiungere helper/hook tipo `useProviderConfiguration(service, providerKey)`.
- Aggiornare componenti provider-driven per stato disabled coerente.
- Stato visuale standard: opacity ridotta, cursor `not-allowed`, title diagnostico.
- Aggiornare showcase con esempi di provider configurato/non configurato.
- Documentare la regola nelle pagine provider.

### Escluso

- Wizard automatico per configurare le chiavi.
- UI di gestione tenant/secrets.
- Validazione server-side delle credenziali.

### Checklist

- [x] Definire `ProviderConfigurationState`.
- [x] Aggiungere `getConfigurationState()` come contratto comune.
- [x] Rifinire lo stato configurazione sugli AuthProvider già introdotti.
- [x] Implementare stato configurazione sui DataProvider.
- [x] Implementare stato configurazione sugli StorageProvider.
- [x] Implementare stato configurazione sugli EmailProvider.
- [x] Implementare stato configurazione per integrazioni AI/utility.
- [x] Aggiungere helper condiviso.
- [x] Aggiornare componenti provider-driven.
- [x] Aggiungere test per provider mancanti o config incompleta.
- [x] Aggiornare docs providers.
- [x] Verificare showcase Auth con provider non configurati.
- [x] `npm run test` e `npm run build` passano.

---

## CR-029 — Internationalization i18n del framework

**Stato:** ✅ done
**Branch:** `modernize/cr-029-i18n`  
**Priorità:** Alta  
**Dipende da:** CR-017, CR-019  
**Stima:** 1 settimana  
**Breaking change:** No, ma cambia il modo consigliato di scrivere nuove label interne

### Motivazione

Oggi molte label, messaggi, testi di fallback e tooltip del framework sono scolpiti direttamente nella codebase, quasi sempre in inglese. Questo rende difficile usare react-firestrap in applicazioni multilingua e rende incoerente la personalizzazione dei testi.

Il framework deve estrarre le stringhe interne in un sistema i18n nativo, con dizionari di default, context per la lingua corrente e adapter sostituibile dall'app finale.

### Obiettivo

Creare un layer di traduzione framework-level:
- ogni componente usa chiavi di traduzione invece di stringhe hardcoded;
- l'app può scegliere lingua e dizionario;
- l'app può sovrascrivere solo alcune label;
- il framework resta usabile anche senza configurazione i18n esplicita, usando `en` come default.

### API target

Configurazione globale:

```tsx
<App
  locale="it"
  translations={{
    it: {
      auth: {
        signIn: 'Accedi',
        signOut: 'Esci',
        providerNotConfigured: 'Provider "{provider}" non configurato.',
      },
    },
  }}
/>
```

Context/hook:

```tsx
const { t, locale, setLocale } = useI18n();

t('auth.signIn');
t('auth.providerNotConfigured', { provider: 'googleAuth' });
```

Adapter opzionale:

```tsx
<I18nProvider
  locale="it"
  adapter={i18nextAdapter}
>
  <App />
</I18nProvider>
```

### Scope

**Incluso:**
- Creare dizionario base `en`.
- Creare struttura chiavi per aree: `common`, `auth`, `form`, `grid`, `upload`, `validation`, `providers`, `navigation`, `errors`.
- Introdurre `I18nProvider` e `useI18n()`.
- Aggiungere adapter interface per integrare sistemi esterni come i18next, FormatJS o dizionari custom.
- Estrarre stringhe hardcoded dai componenti pubblici.
- Supportare interpolazione semplice: `{provider}`, `{field}`, `{count}`.
- Supportare fallback: lingua scelta → `en` → chiave.
- Consentire override parziale dei dizionari.
- Aggiungere controllo lingua nello showcase.
- Documentare come aggiungere nuove stringhe senza hardcodarle.

### Componenti prioritari

1. `AuthButton`
2. `Form`
3. `Grid`
4. `Upload`
5. `Select`
6. `Modal`
7. `Notifications`
8. `MarkdownReader`
9. Messaggi provider/configuration state
10. Errori e fallback comuni

### Regole per nuove stringhe

- Nessuna nuova label o messaggio utente hardcoded dentro componenti pubblici.
- Le stringhe tecniche da console possono restare in inglese, ma i messaggi UI devono passare da `t()`.
- Le chiavi devono essere stabili e leggibili, non generate dinamicamente.
- Ogni nuova chiave deve avere almeno fallback `en`.

### Escluso

- Traduzione automatica dei contenuti Markdown dell'app.
- Gestione SEO multilingua completa (`hreflang`, canonical per locale), che può diventare una CR separata.
- Formattazione avanzata ICU/plurali complessi nella prima iterazione, salvo se l'adapter esterno la fornisce.

### Checklist

- [x] Definire `I18nProvider`, `useI18n()` e tipi (`I18nDict`, `I18nConfig`, `I18nController`).
- [x] Creare dizionario default `en` (`src/conf/i18n/en.ts`).
- [x] Aggiungere supporto override parziale (deep merge in `I18nProvider`).
- [x] Aggiungere interpolazione semplice (`interpolate(template, vars)`).
- [x] Estrarre stringhe da `Select` (placeholder), `Modal` (save/delete/cancel/close), `Notifications`, `Search`.
- [x] Estrarre stringhe da `Form` (header, button labels, validation, success messages).
- [x] Estrarre stringhe da `Grid`/`GridCore` (deleteConfirm).
- [x] Estrarre stringhe da `Upload` (dropzone, editFileName, editorImage).
- [x] Integrare `<I18nProvider>` in `App.tsx`; prop `i18n?: I18nConfig` aggiunta.
- [x] Rimossi `ThemeConfig.Form.i18n` e `ThemeConfig.Grid.i18n` (obsoleti).
- [x] Esportare `I18nProvider`, `useI18n`, `interpolate`, tipi da `src/index.ts`.
- [x] Aggiungere showcase per cambio lingua (pagina esistente `/components/locale-switcher`).
- [x] Aggiungere docs i18n (`docs/architecture/i18n.md`).
- [x] Aggiungere test per fallback, override e interpolazione (16 test).
- [x] `npm run test` e `npm run build` passano.

---

## CR-030 — Self-contained typed themes

**Stato:** ✅ done  
**Branch:** `modernize`  
**Priorità:** Alta  
**Dipende da:** CR-017, CR-027  

### Motivazione

Il theme system aveva due fonti di verità: il tema componenti completo dentro `src/Theme.tsx` e i preset visuali dentro `themes/*.ts`. Questo rendeva difficile capire dove personalizzare un tema e lasciava una shape troppo generica con `[key: string]: any`.

### Decisione

Ogni tema vive in modo autonomo. I file `themes/default.ts`, `themes/flat.ts` e `themes/cyber.ts` esportano tutti:

```ts
export const preset: ThemePresetConfig = { ... };
export const motion: MotionRegistry = { ... };
export const components: Theme = { ... };
export default { preset, motion, components };
```

Non esiste merge implicito tra temi built-in. L'unica patch opzionale dell'app è `themeOverride`.

### Checklist

- [x] Spostare il tema completo fuori da `src/Theme.tsx`.
- [x] Rendere `themes/default.ts`, `themes/flat.ts`, `themes/cyber.ts` self-contained.
- [x] Introdurre `ThemeDefinition`.
- [x] Sostituire `presets` con `themes`.
- [x] Rinominare il tema component-level in `components` e riservare `themeOverride` alla patch opzionale app-level.
- [x] Rafforzare `Theme` / `ThemeConfig` con shape parlante.
- [x] Aggiornare showcase.
- [x] Aggiornare docs.
- [x] Test e build passano.

---

## CR-031 — Sidebar block del framework (`SideNav`)

**Stato:** ✅ done — implementato come `SideNav` in `src/components/blocks/SideNav.tsx`, esportato pubblicamente e usato dallo showcase.
**Branch:** `modernize`  
**Priorità:** Media  
**Dipende da:** CR-007, CR-017  
**Stima:** 1-2 giorni  
**Breaking change:** No

### Motivazione

La sidebar dello showcase contiene già un pattern utile per molte app: legge i menu registrati su `<App>`, seleziona il contesto in base alla route, raggruppa le voci e renderizza una navigazione laterale compatta. Oggi però vive nel client showcase, mentre i template hanno sidebar locali duplicate e meno parametrizzabili.

Il framework deve offrire un blocco `Sidebar` riusabile in `src/components/blocks`, lasciando ai template/client il ruolo di comporlo dentro layout e sezioni specifiche.

### Decisione architetturale

`Sidebar` è un **block/componente del framework**, non una section:

- `blocks`: componente riusabile, provider-aware, esportato da `@llmnative/react`.
- `sections`: composizioni locali dei template/client, dove si decide posizione, stato mobile, header e layout.

Percorso previsto:

```text
src/components/blocks/Sidebar.tsx
```

Export pubblico:

```ts
export { default as Sidebar } from './blocks/Sidebar';
```

### API proposta

Uso semplice:

```tsx
<Sidebar context="sidebar" />
```

Uso route-aware, come nello showcase:

```tsx
<Sidebar
  contexts={{
    '/docs': 'docs',
    '/components': 'components',
    '/providers': 'providers',
    '/examples': 'examples',
  }}
/>
```

Props candidate:

```ts
type SidebarProps = {
  context?: string;
  contexts?: Record<string, string>;
  items?: MenuItem[];
  groupBy?: 'group' | false | ((item: MenuItem) => string);
  title?: React.ReactNode;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  empty?: React.ReactNode;
  sticky?: boolean;
  stickyTop?: string;
  widthClass?: string;
  className?: string;
  navClass?: string;
  groupClass?: string;
  groupTitleClass?: string;
  itemClass?: string;
  activeItemClass?: string;
  childItemClass?: string;
  activeChildItemClass?: string;
  renderItem?: (item: MenuItem) => React.ReactNode;
  renderGroupTitle?: (group: string) => React.ReactNode;
};
```

### Scope

- Estrarre la sidebar dello showcase in `src/components/blocks/Sidebar.tsx`.
- Supportare almeno `context`, `contexts`, `items`, grouping, class override e slot `header/footer/empty`.
- Usare `useMenu()` e `useLocation()` quando il componente lavora in modalità route-aware.
- Esportare `Sidebar` da `src/components/index.ts` e `src/index.ts` se necessario.
- Aggiornare `clients/showcase` a usare il block del framework.
- Valutare se sostituire le sidebar duplicate in `templates/*/sections/Sidebar.tsx` con wrapper locali basati su `Sidebar`.
- Aggiornare docs/reference e showcase component page.
- Aggiungere test unitari per selezione context, grouping e render vuoto.

### Criteri di accettazione

- [ ] `import { Sidebar } from '@llmnative/react'` funziona.
- [ ] `<Sidebar context="sidebar" />` renderizza il menu di quel contesto.
- [ ] `<Sidebar contexts={{ '/docs': 'docs' }} />` seleziona il contesto dalla route corrente.
- [ ] Le voci possono essere raggruppate per `group` o renderizzate flat.
- [ ] Lo showcase usa la sidebar del framework senza duplicare logica.
- [ ] I template possono comporla come section locale senza copiare il rendering interno.
- [ ] Docs e test aggiornati.

---

## CR-032 — FirebaseAuthProvider

**Stato:** ✅ done  
**Branch:** `modernize`  
**Priorità:** Alta  
**Dipende da:** CR-002b, CR-023  
**Stima:** 2-3 giorni  
**Breaking change:** No

### Motivazione

Il framework usa già Firebase come backend primario per data e storage. L'autenticazione Firebase nativa (email/password, anonymous, link magico) manca però di un provider dedicato: oggi l'unico auth provider per Firebase è `GoogleAuthProvider`, che dipende da OAuth2 Google e non supporta scenari senza Google account (app B2B, accesso email, demo anonimo).

`FirebaseAuthProvider` implementa `AuthProviderAdapter` usando il modulo `firebase/auth` del Firebase SDK modular v9+, integrandosi nel manifest esistente come driver `firebaseAuth`.

### Decisione architetturale

- Si usa il **Firebase SDK modular** (`firebase/auth` v9+), non il compat API già usato da `firebase.ts` data/storage. I due possono coesistere nella stessa app Firebase.
- Il provider è **stateless** rispetto a React: non gestisce Context, delega tutto a `onAuthStateChanged`. I componenti che usano lo stato auth leggono da `AuthProviderContext` esistente.
- I metodi opzionali `getAccessToken` e `isAuthenticated` sono implementati.
- Il driver si chiama **`firebaseAuth`** nel manifest.

### File da creare / modificare

```text
src/providers/auth/firebase/FirebaseAuthProvider.ts   ← nuovo
src/providers/manifest.ts                              ← aggiungere driver firebaseAuth a FIREBASE_MANIFEST
src/providers/manifest.ts                              ← aggiungere 'firebaseAuth' a AuthDriverName
tests/unit/providers/FirebaseAuthProvider.test.tsx     ← nuovo
```

### Interfaccia da implementare

```typescript
// AuthProviderAdapter (src/providers/auth/AuthProvider.ts)
interface AuthProviderAdapter extends ProviderConfigurable {
    getUser(): UserProfile | null;
    signIn?(options?: AuthSignInOptions): Promise<UserProfile | null>;
    signOut(): Promise<void>;
    onAuthChange(callback: (user: UserProfile | null) => void): () => void;
    getAccessToken?(scopes?: string[]): Promise<string>;
    isAuthenticated?(): boolean;
}
```

### Metodi supportati

| Metodo | Implementazione |
|--------|----------------|
| `signIn({ method: 'email', email, password })` | `signInWithEmailAndPassword` |
| `signIn({ method: 'emailLink', email })` | `sendSignInLinkToEmail` + `signInWithEmailLink` |
| `signIn({ method: 'anonymous' })` | `signInAnonymously` |
| `signOut()` | `signOut` Firebase |
| `onAuthChange(cb)` | `onAuthStateChanged` — ritorna unsubscribe |
| `getUser()` | `auth.currentUser` mappato su `UserProfile` |
| `isAuthenticated()` | `auth.currentUser !== null` |
| `getConfigurationState()` | verifica che Firebase sia inizializzato |

`AuthSignInOptions` esteso per `FirebaseAuthProvider`:

```typescript
interface FirebaseSignInOptions extends AuthSignInOptions {
    method?: 'email' | 'emailLink' | 'anonymous';
    email?: string;
    password?: string;
}
```

### Integrazione manifest

```typescript
// src/providers/manifest.ts — FIREBASE_MANIFEST
firebaseAuth: { service: 'auth', create: () => new FirebaseAuthProvider() }

// AuthDriverName
export type AuthDriverName = 'googleAuth' | 'dropboxAuth' | 'firebaseAuth';
```

### Configurazione consumer

```tsx
<App
  providers={{
    firebase: { config: firebaseConfig },
    services: {
      data: 'dbRealtime',
      auth: 'firebaseAuth',
    },
  }}
/>
```

### Criteri di accettazione

- [ ] `FirebaseAuthProvider` implementa `AuthProviderAdapter` senza errori TypeScript strict.
- [ ] `signIn({ method: 'email', email, password })` autentica e ritorna `UserProfile`.
- [ ] `signIn({ method: 'anonymous' })` autentica anonimamente e ritorna `UserProfile`.
- [ ] `signOut()` termina la sessione.
- [ ] `onAuthChange(cb)` invoca il callback al cambio stato e ritorna un unsubscribe funzionante.
- [ ] `getUser()` ritorna il profilo corrente o `null`.
- [ ] `isAuthenticated()` ritorna `true` solo a sessione attiva.
- [ ] `getConfigurationState()` ritorna `configured: false` se Firebase non è inizializzato.
- [ ] Driver `firebaseAuth` registrato in `FIREBASE_MANIFEST` e in `AuthDriverName`.
- [ ] Test unitari con Firebase Auth emulatore o mock SDK passano.

---

## CR-033 — FirestoreDataProvider

**Stato:** ✅ done — 2026-06-06  
**Branch:** `main`  
**Priorità:** Alta  
**Dipende da:** CR-002, CR-023  
**Breaking change:** No

### Motivazione

`FirebaseDataProvider` usa Firebase **Realtime Database** (RTDB), adatto a dati gerarchici e sincronizzazione semplice. Molte app preferiscono **Cloud Firestore**, che offre query strutturate, indici composti, collezioni/documenti, e operatori di filtro nativi (array-contains, not-in, ecc.). Il framework deve esporre entrambi come driver intercambiabili.

`FirestoreDataProvider` implementa `DataProviderAdapter` usando il modulo `firebase/firestore` SDK modular v9+, supportando tutto il contratto dell'interfaccia incluse le query `where` / `order` / `count` e il listener real-time via `onSnapshot`.

### Decisione architetturale

- **SDK modular** (`firebase/firestore` v9+): non il compat API di RTDB.
- I path seguono la convenzione framework: `/collection` → collezione; `/collection/id` → documento singolo. Subcollection: `/collection/id/subcollection`.
- `WhereClause` e `OrderClause` del framework sono mappati sulle Firestore query constraints nativi. Gli operatori `in`/`nin` mappano su `array-contains`/`not-in` di Firestore.
- Il listener usa `onSnapshot` con unsubscribe pulita tramite `useEffect`.
- Il driver si chiama **`firestore`** nel manifest.
- `readShallow` non è applicabile a Firestore (niente shallow read): il metodo opzionale viene omesso.
- `setChunks` è supportato tramite batch write Firestore.

### File da creare / modificare

```text
src/providers/data/firestore.ts           ← nuovo
src/providers/manifest.ts                  ← aggiungere driver firestore a FIREBASE_MANIFEST
src/providers/manifest.ts                  ← aggiungere 'firestore' a DataDriverName
tests/unit/providers/firestore.test.ts     ← nuovo
```

### Interfaccia da implementare

```typescript
// DataProviderAdapter — tutti i metodi obbligatori + count e setChunks facoltativi
interface DataProviderAdapter extends ProviderConfigurable {
    read(path: string, options?: ReadOptions): Promise<any>;
    set(path: string, data: object, exception?: boolean): Promise<void>;
    update(path: string, data: object, exception?: boolean): Promise<void>;
    remove(path: string, exception?: boolean): Promise<void>;
    useListener(path, setRecords, options?: DatabaseOptions): void;
    count?(path: string): Promise<number>;
    setChunks?(path: string, data: object, options?: SetChunksOptions): Promise<void>;
}
```

### Mapping WhereClause → Firestore constraints

| Operatore framework | Firestore constraint |
|---------------------|---------------------|
| `{ field: value }` (scalar) | `where(field, '==', value)` |
| `{ field: { eq: v } }` | `where(field, '==', v)` |
| `{ field: { lt: v } }` | `where(field, '<', v)` |
| `{ field: { lte: v } }` | `where(field, '<=', v)` |
| `{ field: { gt: v } }` | `where(field, '>', v)` |
| `{ field: { gte: v } }` | `where(field, '>=', v)` |
| `{ field: { in: [...] } }` | `where(field, 'in', [...])` |
| `{ field: { nin: [...] } }` | `where(field, 'not-in', [...])` |

### Mapping OrderClause → Firestore

```typescript
// { createdAt: 'desc', name: 'asc' } → orderBy('createdAt', 'desc'), orderBy('name', 'asc')
```

### Comportamento read / useListener

- `read('/collection')` → `getDocs(collection(...))` → ritorna `RecordArray` con `_key = doc.id`.
- `read('/collection/id')` → `getDoc(doc(...))` → ritorna oggetto singolo o `null`.
- `useListener('/collection', cb, { where, order })` → `onSnapshot` con query constraints; `_key = doc.id`.

### Integrazione manifest

```typescript
// FIREBASE_MANIFEST
firestore: { service: 'data', create: () => new FirestoreDataProvider() }

// DataDriverName
export type DataDriverName = 'dbRealtime' | 'firestore' | 'supabaseDb' | 'mock';
```

### Configurazione consumer

```tsx
<App
  providers={{
    firebase: { config: firebaseConfig },
    services: { data: 'firestore', storage: 'firestorage', auth: 'googleAuth' },
  }}
/>
```

### Criteri di accettazione

- [x] `FirestoreDataProvider` implementa `DataProviderAdapter` senza errori TypeScript strict.
- [x] `read('/col')` ritorna tutti i documenti come `RecordArray` con `_key`.
- [x] `read('/col/id')` ritorna il singolo documento o `null`.
- [x] `read('/col', { where: { status: 'active' } })` filtra correttamente.
- [x] `read('/col', { order: { createdAt: 'desc' } })` ordina correttamente.
- [x] `set('/col/id', data)` crea/sovrascrive il documento.
- [x] `update('/col/id', data)` fa merge parziale (`updateDoc`).
- [x] `remove('/col/id')` cancella il documento.
- [x] `useListener('/col', cb, { where, order })` invoca cb immediatamente e ad ogni modifica; cleanup su unmount.
- [x] `count('/col')` ritorna il numero di documenti (tramite `getCountFromServer`).
- [x] `setChunks` scrive in batch di dimensione configurabile.
- [x] `getConfigurationState()` ritorna `configured: false` se Firebase non è inizializzato.
- [x] Driver `firestoreDb` registrato in `FIREBASE_MANIFEST` e `DataDriverName`.
- [ ] Test unitari con Firestore emulatore o mock SDK passano.

---

## CR-034 — SupabaseDataProvider completo

**Stato:** ✅ done  
**Branch:** `modernize`  
**Priorità:** Alta  
**Dipende da:** CR-002, CR-023  
**Stima:** 3-4 giorni  
**Breaking change:** No (sostituisce lo stub esistente, stesso driver name `supabaseDb`)

### Motivazione

`src/providers/data/supabase.ts` è uno stub basato su `fetch` raw che avvisa `"not fully implemented yet"` ad ogni chiamata. Non usa il client ufficiale `@supabase/supabase-js`, non supporta real-time genuino (polling ogni 5s), non implementa filtering/ordering server-side, e non gestisce errori.

Questa CR riscrive il provider usando `@supabase/supabase-js` v2, implementando tutto il contratto `DataProviderAdapter` con query native Supabase (PostgREST), real-time via `supabase.channel()` + `postgres_changes`, e supporto completo a `WhereClause`/`OrderClause`.

### Decisione architetturale

- Si usa **`@supabase/supabase-js` v2** — installato come dipendenza opzionale (peer dep o dynamic import).
- Il client Supabase viene istanziato una volta per config (`url` + `anonKey`), con singleton interno alla classe.
- I path framework `/table` → `supabase.from('table')`; `/table/id` → query con `.eq('id', id)`.
- Il campo primario è `id` per default; configurabile via `primaryKey` nel costruttore.
- Real-time tramite `supabase.channel().on('postgres_changes', ...)` — richiede Realtime abilitato sulla tabella in Supabase.
- `WhereClause`/`OrderClause` mappati su metodi fluenti PostgREST del client.
- `count` tramite `.select('*', { count: 'exact', head: true })`.
- `setChunks` tramite inserimenti batch con `upsert`.
- `readShallow` non applicabile a SQL → omesso.

### File da creare / modificare

```text
src/providers/data/supabase.ts             ← riscrivere (stesso file, stessa classe)
tests/unit/providers/supabase-data.test.ts ← nuovo/aggiornare
```

Il driver name `supabaseDb` nel manifest resta invariato.

### Mapping WhereClause → PostgREST

| Operatore framework | Metodo Supabase client |
|---------------------|----------------------|
| `{ field: value }` (scalar) | `.eq(field, value)` |
| `{ field: { eq: v } }` | `.eq(field, v)` |
| `{ field: { lt: v } }` | `.lt(field, v)` |
| `{ field: { lte: v } }` | `.lte(field, v)` |
| `{ field: { gt: v } }` | `.gt(field, v)` |
| `{ field: { gte: v } }` | `.gte(field, v)` |
| `{ field: { in: [...] } }` | `.in(field, [...])` |
| `{ field: { nin: [...] } }` | `.not(field, 'in', '(...)')` |

### Mapping OrderClause → PostgREST

```typescript
// { createdAt: 'desc', name: 'asc' }
// → .order('createdAt', { ascending: false }).order('name', { ascending: true })
```

### Comportamento read / useListener

- `read('/table')` → `.select('*')` → `RecordArray` con `_key = String(row.id)`.
- `read('/table/id')` → `.select('*').eq('id', id).single()` → oggetto o `null`.
- `read('/table', { where, order })` → query con filtri e ordinamento server-side.
- `useListener('/table', cb, { where, order })` → `channel.on('postgres_changes')` per INSERT/UPDATE/DELETE + fetch iniziale; unsubscribe su cleanup.

### Criteri di accettazione

- [ ] `SupabaseDataProvider` riscritta usa `@supabase/supabase-js` v2, nessun `fetch` raw.
- [ ] Nessun `console.warn("not fully implemented yet")` rimasto.
- [ ] `read('/table')` ritorna `RecordArray` con `_key`.
- [ ] `read('/table/id')` ritorna oggetto singolo o `null`.
- [ ] `read` con `where` e `order` applica filtri e sorting server-side.
- [ ] `set` usa `upsert` con `onConflict: 'id'`.
- [ ] `update` usa `.update(data).eq('id', id)`.
- [ ] `remove` usa `.delete().eq('id', id)`.
- [ ] `useListener` usa `postgres_changes` real-time + unsubscribe pulizia; fa fetch iniziale.
- [ ] `count` usa `select('*', { count: 'exact', head: true })`.
- [ ] `setChunks` fa upsert in batch con `chunkSize` configurabile.
- [ ] `getConfigurationState()` verifica `url` e `anonKey` presenti.
- [ ] TypeScript strict: nessun `any` non giustificato.
- [ ] Test aggiornati: contratto completo passa su istanza test Supabase o mock client.

---

## CR-035 — SupabaseStorageProvider completo

**Stato:** ✅ done  
**Branch:** `modernize`  
**Priorità:** Media  
**Dipende da:** CR-002, CR-023  
**Stima:** 1-2 giorni  
**Breaking change:** No (sostituisce lo stub esistente, stesso driver name `supabaseStorage`)

### Motivazione

`src/providers/storage/supabase.ts` usa `fetch` raw per tutte le operazioni e avvisa `"not fully implemented yet"`. Funziona parzialmente (upload e getURL sono abbastanza lineari) ma non usa il client ufficiale, non gestisce signed URL per bucket privati, non ha download affidabile né error handling.

Questa CR riscrive il provider usando `@supabase/supabase-js` v2 Storage API, implementando tutto il contratto `StorageProviderAdapter` con supporto bucket pubblici e privati.

### Decisione architetturale

- Si usa il **client Supabase condiviso** (stesso singleton di CR-034 se nella stessa app): istanziato da `url` + `anonKey`.
- `bucket` configurabile nel costruttore (default: `'public'`).
- `upload` usa `supabase.storage.from(bucket).upload(path, blob, { upsert: true })`.
- `getURL` usa `getPublicUrl` per bucket pubblici. Per bucket privati, usa `createSignedUrl` con TTL configurabile (default 3600s).
- `download` usa `supabase.storage.from(bucket).download(path)`.
- `delete` usa `supabase.storage.from(bucket).remove([path])`.
- Il campo `isPrivate` nel costruttore determina se usare URL pubblici o signed.

### File da creare / modificare

```text
src/providers/storage/supabase.ts                ← riscrivere (stesso file, stessa classe)
tests/unit/providers/supabase-storage.test.ts    ← nuovo/aggiornare
```

Il driver name `supabaseStorage` nel manifest resta invariato.

### Interfaccia da implementare

```typescript
interface StorageProviderAdapter extends ProviderConfigurable {
    upload(file: string, path: string): Promise<string | undefined>;
    getURL(path: string): Promise<string | undefined>;
    download(path: string): Promise<Blob | undefined>;
    delete(path: string): Promise<boolean>;
}
```

Note implementative:
- `upload(file, path)` — `file` è una stringa base64 data URL (`data:mime;base64,...`). Deve essere convertita in `Blob` prima dell'upload.
- `getURL(path)` — ritorna URL pubblico o signed in base a `isPrivate`.
- `download(path)` — usa le API Supabase Storage, non `fetch` raw sull'URL pubblico.

### Criteri di accettazione

- [ ] `SupabaseStorageProvider` riscritta usa `@supabase/supabase-js` v2 Storage API, nessun `fetch` raw.
- [ ] Nessun `console.warn("not fully implemented yet")` rimasto.
- [ ] `upload(base64DataUrl, path)` converte correttamente e carica il file; ritorna URL.
- [ ] `getURL(path)` ritorna URL pubblico per bucket pubblici.
- [ ] `getURL(path)` ritorna signed URL per bucket privati (`isPrivate: true`).
- [ ] `download(path)` ritorna `Blob` scaricato tramite SDK.
- [ ] `delete(path)` rimuove il file e ritorna `true` su successo, `false` su errore.
- [ ] `getConfigurationState()` verifica `url` e `anonKey` presenti.
- [ ] TypeScript strict: nessun `any` non giustificato.
- [ ] Test aggiornati: contratto completo passa su istanza test Supabase o mock client.

---

## CR-036 — SupabaseAuthProvider

**Stato:** ✅ done  
**Branch:** `modernize`  
**Priorità:** Alta  
**Dipende da:** CR-002b, CR-023  
**Stima:** 2-3 giorni  
**Breaking change:** No

### Motivazione

Supabase ha un sistema auth integrato (`supabase.auth`) che supporta email/password, magic link, OAuth provider (Google, GitHub, ecc.) e anonymous sign-in. Il framework non ha un `SupabaseAuthProvider`, costringendo le app Supabase a usare `GoogleAuthProvider` Firebase (dipendenza incoerente) o a gestire l'auth manualmente fuori dal sistema provider.

Questa CR aggiunge `SupabaseAuthProvider` che implementa `AuthProviderAdapter` usando `@supabase/supabase-js` v2 Auth API, registrato come driver `supabaseAuth` nel manifest.

### Decisione architetturale

- Si usa il **client Supabase condiviso** (stesso singleton di CR-034/CR-035).
- `UserProfile` viene mappato da `supabase.auth.getUser()` / `onAuthStateChange`.
- `onAuthChange` usa `supabase.auth.onAuthStateChange` — ritorna unsubscribe.
- `getAccessToken` ritorna il JWT della sessione corrente (`session.access_token`).
- `signIn` supporta: `method: 'email'` (password), `method: 'magicLink'`, `method: 'oauth'` (Google, GitHub, ecc.), `method: 'anonymous'`.
- Il driver si chiama **`supabaseAuth`** nel manifest.

### File da creare / modificare

```text
src/providers/auth/supabase/SupabaseAuthProvider.ts   ← nuovo
src/providers/manifest.ts                              ← aggiungere driver supabaseAuth a SUPABASE_MANIFEST
src/providers/manifest.ts                              ← aggiungere 'supabaseAuth' a AuthDriverName
tests/unit/providers/SupabaseAuthProvider.test.tsx     ← nuovo
```

### Interfaccia da implementare

```typescript
interface AuthProviderAdapter extends ProviderConfigurable {
    getUser(): UserProfile | null;
    signIn?(options?: AuthSignInOptions): Promise<UserProfile | null>;
    signOut(): Promise<void>;
    onAuthChange(callback: (user: UserProfile | null) => void): () => void;
    getAccessToken?(scopes?: string[]): Promise<string>;
    isAuthenticated?(): boolean;
}
```

### Metodi supportati

| Metodo | Implementazione Supabase |
|--------|--------------------------|
| `signIn({ method: 'email', email, password })` | `signInWithPassword({ email, password })` |
| `signIn({ method: 'magicLink', email })` | `signInWithOtp({ email })` |
| `signIn({ method: 'oauth', provider })` | `signInWithOAuth({ provider })` |
| `signIn({ method: 'anonymous' })` | `signInAnonymously()` |
| `signOut()` | `supabase.auth.signOut()` |
| `onAuthChange(cb)` | `supabase.auth.onAuthStateChange(...)` |
| `getUser()` | `session?.user` mappato su `UserProfile` |
| `isAuthenticated()` | `session !== null` |
| `getAccessToken()` | `session?.access_token` |

`AuthSignInOptions` esteso per Supabase:

```typescript
interface SupabaseSignInOptions extends AuthSignInOptions {
    method?: 'email' | 'magicLink' | 'oauth' | 'anonymous';
    email?: string;
    password?: string;
    provider?: 'google' | 'github' | 'discord' | string;
    redirectTo?: string;
}
```

### Mapping UserProfile

```typescript
// da supabase User → UserProfile
{
    uid:         user.id,
    email:       user.email,
    displayName: user.user_metadata?.full_name ?? user.user_metadata?.name,
    photoURL:    user.user_metadata?.avatar_url,
    // resto di user_metadata spread
}
```

### Integrazione manifest

```typescript
// SUPABASE_MANIFEST
supabaseAuth: { service: 'auth', create: (cfg) => new SupabaseAuthProvider(cfg) }

// AuthDriverName
export type AuthDriverName = 'googleAuth' | 'dropboxAuth' | 'firebaseAuth' | 'supabaseAuth';
```

### Configurazione consumer

```tsx
<App
  providers={{
    supabase: { url: '...', anonKey: '...' },
    services: {
      data:    'supabaseDb',
      storage: 'supabaseStorage',
      auth:    'supabaseAuth',
    },
  }}
/>
```

### Criteri di accettazione

- [ ] `SupabaseAuthProvider` implementa `AuthProviderAdapter` senza errori TypeScript strict.
- [ ] `signIn({ method: 'email', email, password })` autentica e ritorna `UserProfile`.
- [ ] `signIn({ method: 'magicLink', email })` invia il link e ritorna `null` (nessun utente ancora).
- [ ] `signIn({ method: 'oauth', provider: 'google' })` avvia il redirect OAuth.
- [ ] `signIn({ method: 'anonymous' })` autentica anonimamente e ritorna `UserProfile`.
- [ ] `signOut()` termina la sessione.
- [ ] `onAuthChange(cb)` invoca il callback al cambio stato e ritorna un unsubscribe funzionante.
- [ ] `getUser()` ritorna il profilo corrente mappato su `UserProfile`, o `null`.
- [ ] `isAuthenticated()` ritorna `true` solo a sessione attiva.
- [ ] `getAccessToken()` ritorna il JWT della sessione corrente.
- [ ] `getConfigurationState()` verifica `url` e `anonKey` presenti.
- [ ] Driver `supabaseAuth` registrato in `SUPABASE_MANIFEST` e `AuthDriverName`.
- [ ] Test unitari con mock del client Supabase passano.

---

## CR-001 — Documentazione AI-first

**Stato:** ✅ done  
**Branch:** `modernize/cr-001-docs`  
**Priorità:** Alta — inizia subito, parallela a tutto  
**Stima:** 2–3 giorni  

### Motivazione
Un AI che lavora su questo progetto ha zero training data su react-firestrap. Senza documentazione dedicata, ogni sessione riparte da zero e l'AI indovina le API sbagliando. `CLAUDE.md` nella root viene letto automaticamente da Claude Code ad ogni sessione.

### Scope
- `CLAUDE.md` (root) — quick reference per AI: pattern principali, dove cercare le cose, regole di dipendenza
- `docs/overview.md` — cos'è il framework, cosa non è, quando usarlo
- `docs/architecture.md` — struttura cartelle, regole di dipendenza tra layer
- `docs/patterns.md` — i 5 pattern che coprono il 90% dei casi d'uso
- `docs/components.md` — API reference di ogni componente pubblico
- `docs/providers.md` — come configurare e scrivere un DataProvider (aggiornare dopo CR-002)
- `docs/examples/crud-basic.md` — Grid + Form con Firebase
- `docs/examples/crud-modal.md` — Grid con modal edit
- `docs/examples/form-nested.md` — Form con oggetti annidati e array
- `docs/examples/custom-provider.md` — come scrivere un DataProvider custom

### Checklist
- [x] Scrivere `CLAUDE.md`
- [x] Scrivere `docs/overview.md`
- [x] Scrivere `docs/architecture.md`
- [x] Scrivere `docs/patterns.md`
- [x] Scrivere `docs/components.md`
- [x] Scrivere `docs/examples/crud-basic.md`
- [x] Scrivere `docs/examples/crud-modal.md`
- [x] Scrivere `docs/examples/form-nested.md`
- [x] Aggiornare `docs/providers.md` dopo CR-002
- [x] Scrivere `docs/examples/custom-provider.md` dopo CR-002

---

## CR-002 — Provider abstraction layer

**Stato:** ✅ done  
**Branch:** `modernize`  
**Priorità:** Critica — sblocca CR-004  
**Stima:** 1–2 settimane  
**Breaking change:** No (API pubblica invariata, cambia solo internamente)

### Motivazione
`Form.tsx` e `Grid.tsx` importano `db` direttamente da `libs/database.ts` che wrappa Firebase. Non è possibile usare Supabase, Firestore o REST senza riscrivere i widget core. Il coupling è il problema architetturale principale del progetto.

### Scope — Nuova struttura cartelle

```
src/
  providers/
    data/
      DataProvider.ts         ← interface
      DataProviderContext.tsx  ← React Context + useDataProvider() hook
      firebase.ts             ← migrato da libs/database.ts + integrations/google/firedatabase.ts
      supabase.ts             ← nuovo
    storage/
      StorageProvider.ts      ← interface
      StorageProviderContext.tsx
      firebase.ts             ← migrato da integrations/google/firestorage.ts
      supabase.ts             ← nuovo
    ai/
      index.ts                ← migrato da integrations/ai.ts (rimane concreto, no interface)
    auth/
      google/                 ← migrato da integrations/google/GoogleAuth.tsx + auth.ts
    scrape/
      index.ts                ← migrato da integrations/scrape.ts
    dropbox/
      index.ts                ← migrato da integrations/dropbox.tsx
  types/                      ← RINOMINATA da models/
```

### DataProviderAdapter contract

```typescript
// src/providers/data/DataProvider.ts
export interface QueryOptions {
  where?: { [field: string]: Condition | OperatorValue }
  order?: { [field: string]: 'asc' | 'desc' }
  limit?: number
  fieldMap?: Record<string, string>
}

export interface DataProviderAdapter {
  read(path: string): Promise<Record<string, any> | null>
  set(path: string, data: object): Promise<void>
  remove(path: string): Promise<void>
  list(path: string, options?: QueryOptions): Promise<RecordArray>
  useListener(path: string, callback: (data: RecordArray) => void): void
  count(path: string): Promise<number>
}
```

### StorageProviderAdapter contract

```typescript
// src/providers/storage/StorageProvider.ts
export interface StorageProviderAdapter {
  upload(file: string, path: string): Promise<string | undefined>
  getURL(path: string): Promise<string | undefined>
  download(path: string): Promise<Blob | undefined>
  delete(path: string): Promise<boolean>
}
```

Nota di audit 2026-05-08: questa e' la surface reale verificata in `src/providers/storage/StorageProvider.ts`. Le bozze iniziali usavano `getUrl`/`remove`, ma non corrispondono alla codebase attuale.

### Iniezione in App.tsx

```tsx
<App
  providers={{
    firebase: { config: firebaseConfig },
    supabase: { config: supabaseConfig },
    services: {
      data: 'firebase',
      storage: 'supabase',
    },
  }}
/>
```

Nota di audit 2026-05-08: la API pubblica corrente non richiede piu' `new FirebaseDataProvider()` o `storageProvider`. Gli adapter built-in vengono creati internamente a partire da `providers`.

### Checklist
- [x] Creare `src/providers/data/DataProvider.ts` (interface + tipi)
- [x] Creare `src/providers/data/DataProviderContext.tsx` (Context + hook)
- [x] Creare `src/providers/storage/StorageProvider.ts` (interface)
- [x] Creare `src/providers/storage/StorageProviderContext.tsx`
- [x] Migrare `firedatabase.ts` → `providers/data/firebase.ts` implementando DataProvider
- [x] Migrare `firestorage.ts` → `providers/storage/firebase.ts` implementando StorageProvider
- [x] Scrivere `providers/data/supabase.ts`
- [x] Scrivere `providers/storage/supabase.ts`
- [x] Aggiornare `Form.tsx` — sostituire `import db` con `useDataProvider()`
- [x] Aggiornare `Grid.tsx` — sostituire `import db` con `useDataProvider()`
- [x] Aggiornare `Upload.tsx` — sostituire storage diretto con `useStorageProvider()`
- [x] Aggiornare `App.tsx` — accettare configurazione dichiarativa `providers`
- [x] Spostare `integrations/ai.ts` → `providers/ai/index.ts`
- [x] Spostare `integrations/google/GoogleAuth.tsx` → `providers/auth/google/`
- [x] Spostare `integrations/google/auth.ts` → `providers/auth/google/auth.ts`
- [x] Spostare `integrations/google/firebase.ts` → `providers/firebase-init.ts`
- [x] Spostare `integrations/google/email.ts` → `providers/email/google/email.ts`
- [x] Spostare `integrations/google/keyword.ts` → `providers/seo/google/keyword.ts`
- [x] Spostare `integrations/google/trend.ts` → `providers/seo/google/trend.ts`
- [x] Spostare `integrations/scrape.ts` → `providers/scrape/index.ts`
- [x] Spostare `integrations/dropbox.tsx` → `providers/storage/dropbox.ts`
- [x] Rinominare `models/` → `types/` (backward-compat stubs in models/)
- [x] Creare backward-compat stubs in integrations/ per tutti i file spostati
- [x] Aggiornare `src/index.ts` con i nuovi export path
- [x] Aggiornare libs/database.ts e libs/storage.ts (backward-compat re-export)
- [ ] Test manuale: Form con FirebaseDataProvider
- [ ] Test manuale: Grid con FirebaseDataProvider
- [ ] Test manuale: Upload con FirebaseStorageProvider
- [ ] Test manuale: Form con SupabaseDataProvider

---

## CR-002b — AuthProviderAdapter + EmailProviderAdapter contracts

**Stato:** ✅ done  
**Branch:** `modernize`  
**Priorità:** Alta  
**Dipende da:** CR-002  
**Breaking change:** No

### Motivazione
`GoogleAuth.tsx` e `email.ts` sono implementazioni concrete senza contratto. Non è possibile sostituire l'autenticazione (es. GitHub OAuth, email+password) o il provider email (SendGrid, Mailgun) senza riscrivere i componenti che li usano. Si applica lo stesso pattern Ports & Adapters già usato per DataProvider e StorageProvider.

### Scope

```
providers/
  auth/
    AuthProvider.ts           ← interface: UserProfile, AuthProvider
    AuthProviderContext.tsx   ← React Context + useAuthProvider() hook
    google/
      GoogleAuthProvider.ts  ← GoogleAuthProvider implements AuthProviderAdapter
  email/
    EmailProvider.ts          ← interface: EmailSendParams, EmailProvider
    EmailProviderContext.tsx  ← React Context + useEmailProvider() hook
    google/
      GmailEmailProvider.ts  ← GmailEmailProvider implements EmailProviderAdapter
```

### AuthProviderAdapter contract

```typescript
export interface UserProfile {
  uid?: string;
  email?: string;
  displayName?: string;
  photoURL?: string;
  [key: string]: any;
}

export interface AuthProviderAdapter {
  getUser(): UserProfile | null;
  signOut(): Promise<void>;
  onAuthChange(callback: (user: UserProfile | null) => void): () => void;
  getAccessToken?(scopes?: string[]): Promise<string>;
}
```

### EmailProviderAdapter contract

```typescript
export interface EmailSendParams {
  to: string | string[];
  bcc?: string | string[];
  subject: string;
  message: string;
}

export interface EmailProviderAdapter {
  send(params: EmailSendParams): Promise<void>;
}
```

### Iniezione in App.tsx

```tsx
<App
  providers={{
    google: { oAuth2: googleOAuth2 },
    gmail: { enabled: true },
    services: {
      auth: 'google',
      email: 'gmail',
    },
  }}
/>
```

Nota di audit 2026-05-08: anche Auth/Email passano dalla configurazione dichiarativa `providers`.

### Checklist

- [x] Creare `providers/auth/AuthProvider.ts`
- [x] Creare `providers/auth/AuthProviderContext.tsx`
- [x] Creare `providers/auth/google/GoogleAuthProvider.ts`
- [x] Creare `providers/email/EmailProvider.ts`
- [x] Creare `providers/email/EmailProviderContext.tsx`
- [x] Creare `providers/email/google/GmailEmailProvider.ts`
- [x] Aggiornare `App.tsx` — accettare `authProvider` e `emailProvider` come prop
- [x] Aggiornare `src/index.ts` con nuovi export

---

## CR-003 — TypeScript strict

**Stato:** ✅ done  
**Branch:** `modernize`  
**Priorità:** Alta — parallela a CR-002  
**Stima:** 1 settimana  
**Breaking change:** No

### Motivazione
`RecordProps` è tipizzato come `{ [key: string]: any }` (di fatto `any`). Questo impedisce all'AI di inferire i tipi dei campi, di trovare errori in anticipo, e di fare autocompletion utile. Con TypeScript strict il codice diventa auto-documentante.

### Scope
- Abilitare `strict: true` nel tsconfig
- Introdurre generics su `RecordProps<T>`
- Tipizzare `QueryOptions`, `ColumnFormatter`, `FormRef`, `FieldAdapter`
- Risolvere tutti gli errori TypeScript risultanti

### Checklist
- [x] `strict: true` già abilitato in `tsconfig.json`
- [x] Rimozione `@types/react-router-dom` v5 (obsoleto in RRD v6, tipi bundled)
- [x] Installazione `react-router-dom@^6.22.0` e `googleapis` come devDependencies
- [x] Fix `App.tsx`: cast nullable firebaseConfig/oAuth2 per strict null checks
- [x] Fix `providers/email/google/apis/email.ts`: overload googleapis corretto
- [x] Rimosso exclude stale `src/integrations/google` da tsconfig.json
- [x] Build pulita senza errori (`tsc --noEmit` exit 0)

---

## CR-004 — shadcn/ui + Tailwind CSS

**Stato:** ✅ done  
**Branch:** `modernize`  
**Priorità:** Alta — dopo CR-002 stabile  
**Stima:** 2–3 settimane  
**Dipende da:** CR-002 completata  
**Breaking change:** Sì — temi Bootstrap non più compatibili (major version bump)

### Motivazione
Bootstrap è in declino nell'ecosistema React. shadcn/ui + Tailwind è lo standard moderno: headless, accessibile, customizzabile, e ampiamente conosciuto dall'AI. Il sistema tema via Context è già pronto — si tratta di riscrivere i valori delle classi e i componenti sottostanti.

### Scope
- Installare e configurare Tailwind CSS
- Installare shadcn/ui
- Riscrivere i valori di classe in `Theme.tsx` (Bootstrap → Tailwind)
- Sostituire i componenti primitivi con equivalenti shadcn
- Mantenere invariata l'API pubblica dei componenti

### Componenti da migrare

| Componente | shadcn equivalente | Note |
|------------|-------------------|------|
| Button, LoadingButton | `Button` | varianti: default, outline, ghost |
| Input | `Input` | |
| Select, Autocomplete | `Select`, `Combobox` | |
| Checklist | `Checkbox` group | |
| Modal | `Dialog` | |
| Card | `Card` | |
| Badge | `Badge` | |
| Alert | `Alert` | |
| Table | `Table` | |
| Tab, TabDynamic | `Tabs` | |
| Pagination | custom Tailwind | shadcn non ha paginazione built-in |
| Upload | custom Tailwind | UI custom con drop zone |
| Loader | custom Tailwind | spinner o skeleton |

### Approccio scelto: Bootstrap compatibility layer via Tailwind `@layer components`

Invece di usare i componenti shadcn/ui direttamente (che richiederebbe riscrivere i file `.tsx`),  
si definiscono le stesse classi Bootstrap (`.btn`, `.badge`, `.alert`, `.modal`, `.card`, ecc.)  
come macro Tailwind via `@apply` in `@layer components`. Questo significa:
- Nessun cambiamento al codice dei componenti `.tsx`
- CSS generato da Tailwind (tree-shaking, zero Bootstrap runtime)
- Il percorso tema raccomandato passa da `themeProvider`; i valori delle classi nel tema sono ora Tailwind puri
- Consumatori che usano `cn()` possono usare utilities Tailwind direttamente

### Schema architetturale
```
src/globals.css          ← @import "tailwindcss" + @theme (colori) + @layer components (Bootstrap compat)
src/libs/cn.ts           ← helper clsx + tailwind-merge
src/Theme.tsx            ← defaultTheme aggiornato con classi Tailwind-compat
dist/index.css           ← CSS estratto da MiniCssExtractPlugin (consumer lo importa una volta)
dist/index.js            ← bundle JS invariato
```

### Consumer setup
```tsx
// main.tsx / App.tsx del consumer
import '@llmnative/react/dist/index.css';   // ← un solo import
```

### Checklist
- [x] Installare Tailwind CSS v4 + `@tailwindcss/postcss` + autoprefixer
- [x] Installare `clsx` + `tailwind-merge`
- [x] Configurare `tailwind.config.js` (content scan `src/**/*.{ts,tsx}`)
- [x] Configurare `postcss.config.js`
- [x] Aggiornare `webpack.config.js` — aggiungere `css-loader`, `postcss-loader`, `MiniCssExtractPlugin`
- [x] Creare `src/globals.css` — `@import "tailwindcss"` + `@theme inline` (colori) + `@layer components` (Bootstrap compat layer completo)
- [x] Creare `src/libs/cn.ts` — helper `cn()` esportato
- [x] Aggiornare `src/index.ts` — aggiungere `import './globals.css'`
- [x] Aggiornare `Theme.tsx` defaultTheme — tutti i valori Bootstrap → classi Tailwind-compat
- [x] Aggiornare `package.json` — aggiungere `"style"` + `"exports"` fields
- [x] Build pulita (webpack dev + prod, 0 errori)
- [x] Test visivo completo di tutti i componenti nel consumer *(baseline tramite showcase; visual regression profonda resta in CR-007/CR-014)*
- [x] Aggiornare `docs/patterns.md` con nota import CSS
- [x] Verificare dark mode via `.dark` class override delle `--rf-*` variables

---

## CR-005 — CLI update e scaffolding

**Stato:** ✅ done  
**Branch:** `modernize/cli`  
**Priorità:** Media  
**Dipende da:** CR-002, CR-004

### Motivazione
Il CLI (`npx ash create`) generava struttura con Bootstrap e Firebase hardcoded. Dopo le migrazioni doveva offrire scelta del provider e generare boilerplate aggiornato.

### Risoluzione

CR-005 è stata assorbita da CR-015, che ha reso lo scaffolding ufficiale Vite-first e ha aggiunto la scelta provider nel CLI. Le parti residue di documentazione/scaffold avanzato vengono tracciate nelle CR successive invece di mantenere una CR duplicata.

### Checklist
- [x] Aggiornare `bin/cli.js` — scaffolding con Tailwind invece di Bootstrap *(via CR-015)*
- [x] Aggiungere prompt interattivo: scelta DataProvider (Firebase / Supabase / Mock / Custom) *(via CR-015)*
- [x] Generare configurazione provider nel progetto scaffoldato *(via CR-015)*
- [x] Aggiornare README con nuove istruzioni *(via CR-015)*
- [x] Riconciliare CR con CR-015 e chiuderla come assorbita

---

## CR-006 — Batterie di test

**Stato:** ✅ Done — 100%  
**Branch:** `modernize`  
**Priorità:** Alta  
**Stima:** 2–3 settimane  
**Dipende da:** CR-002, CR-003  
**Breaking change:** No

### Motivazione
Senza test ogni refactor è un salto nel vuoto. I test devono essere scritti **dopo** CR-002 perché testano le interface (`DataProvider`, `StorageProvider`) e non l'implementazione Firebase — così rimangono validi quando aggiungi Supabase o altri provider. Tre livelli: unit (funzioni pure), integration (provider contract), component (UI con Testing Library).

### Stack di test verificato

```
Vitest                  ← test runner Vite-native
React Testing Library   ← componenti React
@testing-library/user-event ← interazioni utente realistiche
happy-dom               ← environment DOM dei test
```

Non ancora configurati in codebase: `msw`, Firebase Emulator/vitest-firebase, Playwright E2E e CI.

### Struttura cartelle test

```
src/
  __tests__/
    unit/
      libs/                     ← test funzioni pure (converter, path, sanitizer, cache)
      providers/
        DataProvider.contract.ts  ← test contract: ogni provider DEVE superarli
    integration/
      providers/
        firebase.test.ts          ← FirebaseDataProvider contro emulatore locale
        supabase.test.ts          ← SupabaseDataProvider contro istanza test
    components/
      ui/
        Input.test.tsx
        Select.test.tsx
        Upload.test.tsx
      widgets/
        Form.test.tsx             ← form con mock DataProvider
        Grid.test.tsx             ← grid con mock DataProvider
      fields/
        Prompt.test.tsx
        AssistantAI.test.tsx
playground/                       ← (CR-007) app separata, non in __tests__
```

### Contract test — il pattern chiave

Il `DataProvider.contract.ts` è un set di test parametrici che ogni implementazione deve superare. Garantisce che Firebase, Supabase e REST si comportino identicamente dall'esterno:

```typescript
// src/__tests__/unit/providers/DataProvider.contract.ts
export function runDataProviderContract(
  createProvider: () => DataProviderAdapter,
  cleanup: () => Promise<void>
) {
  describe('DataProvider contract', () => {
    let provider: DataProviderAdapter

    beforeEach(() => { provider = createProvider() })
    afterEach(cleanup)

    it('read → null su path inesistente', async () => {
      expect(await provider.read('/nonexistent/path')).toBeNull()
    })

    it('set + read → ritorna il record salvato', async () => {
      await provider.set('/test/1', { name: 'Mario' })
      expect(await provider.read('/test/1')).toMatchObject({ name: 'Mario' })
    })

    it('remove → il record non esiste più', async () => {
      await provider.set('/test/2', { name: 'Luigi' })
      await provider.remove('/test/2')
      expect(await provider.read('/test/2')).toBeNull()
    })

    it('list → ritorna array con _key per ogni record', async () => {
      await provider.set('/test/a', { val: 1 })
      await provider.set('/test/b', { val: 2 })
      const list = await provider.list('/test')
      expect(list).toHaveLength(2)
      expect(list[0]).toHaveProperty('_key')
    })

    it('list con where eq → filtra correttamente', async () => { ... })
    it('list con order asc → ordine rispettato', async () => { ... })
    it('useListener → callback chiamata su cambio dati', async () => { ... })
    it('count → numero corretto di record', async () => { ... })
  })
}

// Uso nei test specifici:
// firebase.test.ts  → runDataProviderContract(() => new FirebaseDataProvider(testConfig), cleanup)
// supabase.test.ts  → runDataProviderContract(() => new SupabaseDataProvider(testConfig), cleanup)
```

### Unit test — libs/

```typescript
// converter.test.ts
describe('converter.toCamel', () => {
  it('converte snake_case', () => expect(converter.toCamel('hello_world')).toBe('helloWorld'))
  it('converte kebab-case', () => expect(converter.toCamel('hello-world')).toBe('helloWorld'))
  it('stringa vuota', () => expect(converter.toCamel('')).toBe(''))
})

// path.test.ts — normalizePath, trimPath, dirname, normalizeKey
// sanitizer.test.ts — html, key
// cache.test.ts — set/get/clear
```

### Component test — pattern standard

```tsx
// Form.test.tsx
const mockProvider = createMockDataProvider({
  '/users/1': { name: 'Mario', role: 'admin' }
})

it('carica i dati dal provider e popola i campi', async () => {
  render(
    <DataProviderContext.Provider value={mockProvider}>
      <Form dataStoragePath="/users/1">
        <Input name="name" label="Nome" />
        <Select name="role" options={[...]} />
      </Form>
    </DataProviderContext.Provider>
  )
  expect(await screen.findByDisplayValue('Mario')).toBeInTheDocument()
})

it('salva chiamando provider.set con i dati corretti', async () => {
  const spy = vi.spyOn(mockProvider, 'set')
  await userEvent.click(screen.getByText('Salva'))
  expect(spy).toHaveBeenCalledWith('/users/1', expect.objectContaining({ name: 'Mario' }))
})

it('validazione required — non salva se campo obbligatorio vuoto', async () => { ... })
it('dot notation — name="address.city" aggiorna oggetto annidato', async () => { ... })
it('array index — name="items.0.name" aggiorna primo elemento array', async () => { ... })
```

### Corner case da coprire obbligatoriamente

**Form:**
- [ ] Dot notation su N livelli di profondità (`a.b.c.d`)
- [ ] Array index notation (`items.0.name`, `items.99.value`)
- [ ] Campo `required` blocca il submit
- [ ] `onLoad` trasforma i dati prima del render
- [ ] `onSave` può modificare i dati prima della scrittura
- [ ] `onFinally` viene chiamato dopo save e delete
- [ ] Record nuovo vs record esistente (isNewRecord)
- [ ] `setPrimaryKey` custom
- [ ] `savePath` custom
- [ ] FormRef: handleSave, handleDelete, getRecord esposti correttamente

**Grid:**
- [ ] Dati vuoti — mostra stato empty
- [ ] Real-time update — nuovi record appaiono senza refresh
- [ ] Paginazione — navigazione tra pagine
- [ ] Sorting — ordine asc/desc su colonna
- [ ] groupBy — raggruppamento corretto
- [ ] allowedActions: solo "add" → no edit/delete visibili
- [ ] Modal add → Form nuovo record
- [ ] Modal edit → Form con dati esistenti
- [ ] onLoadRecord ritorna false → record escluso dalla lista

**DataProvider contract:**
- [ ] Path con caratteri speciali
- [ ] Record con valori null/undefined/0/false (non devono sparire)
- [ ] Listener si disconnette quando componente unmonta
- [ ] where con operatori: eq, lt, lte, gt, gte, in, nin
- [ ] order multi-campo

**Input:**
- [ ] Valore iniziale undefined → campo vuoto, non stringa "undefined"
- [ ] Tipo number → valore numerico, non stringa
- [ ] Drag and drop testo → inserito alla posizione cursore
- [ ] updatable: false → read-only dopo primo valore

**Select:**
- [ ] Options da array statico
- [ ] Options da DataProvider (db config)
- [ ] Autocomplete — filtra correttamente
- [ ] Checklist — multi-selezione, valore come array

### Checklist

- [x] Configurare Vitest 2.x + React Testing Library + happy-dom (`vitest.config.ts`)
- [x] Configurare Firebase Emulator per test di integrazione (`firebase.json`, 10 test RTDB/Firestore/Storage)
- [x] Creare `MockDataProvider` — implementazione in-memory completa (`src/providers/data/mock.ts`)
- [x] Scrivere `DataProvider.contract.ts` — contract test parametrico (14 test)
- [x] `MockDataProvider.test.ts` — MockDataProvider supera il contract + test useListener (22 test)
- [x] Unit test: `utils.ts` — trimSlash, normalizePath, normalizeKey, isEmpty, safeClone (23 test)
- [x] Unit test: `converter.ts` — toCamel, toUpper, toLower, toSlug, truncate, toQueryString, parse, subStringCount (16 test)
- [x] Unit test: `path.ts` (54 test)
- [x] Unit test: `sanitizer.ts` (36 test)
- [x] Unit test: `cache.ts` (rimosso come dead code in CR-042 — non necessario)
- [x] Integration test: Firebase RTDB/Firestore/Storage contro emulatore (10 test)
- [x] Integration test: Supabase Postgres CRUD + Auth contro emulatore locale (8 test)
- [x] Component test: `Form.tsx` — defaultValues, FormDatabase loading, save, onFinally, nested dot notation (9 test)
- [x] Component test: `Grid.tsx` — headers, rows, empty state, dataArray, onDisplay formatter, real-time add/remove, allowedActions (8 test)
- [x] Component test: `Input.tsx` — rendering, labels, types, placeholder, disabled, user interaction (8 test)
- [x] Component test: `Select.tsx`
- [x] Component test: `Upload.tsx` — document/image existing values, max limit, remove, URL helper (5 test)
- [x] Component test: `Prompt.tsx` (13 test)
- [x] Component test: `Repeat.tsx` — render array, add item, readOnly controls, save nested values (4 test)
- [x] Provider context test: `StorageProviderContext.tsx` — missing/default/named/unknown adapter (4 test)
- [x] Configurare Playwright per smoke test E2E (15 test, 30+ pagine showcase)
- [x] E2E: flusso CRUD completo (add → edit → delete) — `showcase-crud.e2e.ts` (1 test)
- [ ] E2E: login Google (bloccato: servono credenziali OAuth reali)
- [x] Aggiungere script `test`, `test:watch`, `test:coverage`, `test:integration`, `test:e2e` in `package.json`
- [x] Aggiungere CI check (GitHub Actions o equivalente)

### Stato verificato al 2026-07-09

Verifica reale eseguita oggi:
- `npx vitest run --reporter=dot` passa (61 file, 643 test).
- `npx vitest run --config vitest.integration.config.mts` passa (18 test: 10 Firebase emulator + 8 Supabase emulator). Nota: 2 test Firebase Storage timeout (porta 9199 non attiva).
- `npx playwright test` passa (16 test E2E: 11 smoke + 4 interazioni + 1 CRUD).
  - Nota: 1 flaky (showcase-interactions key component pages, timeout su Vite pre-transform error).
- `npm run build` passa.

Copertura effettiva:
- libs: `utils`, `converter`, `path`, `sanitizer`
- framework/runtime: `App`, `motion`, theme/icon
- provider/config: `MockDataProvider` (contract + specific), `FirebaseDataProvider`, `FirestoreDataProvider`, `SupabaseDataProvider`, `FirebaseStorageProvider`, `SupabaseStorageProvider`, `SupabaseAuthProvider`, `DropboxAuthProvider`, `GmailEmailProvider`, `GoogleServiceAccountProvider`, `AIProviders`, `Scrape`, `ProxyRegistry`
- componenti: `Form`, `Grid`, `Input`, `Select`, `Upload`, `Repeat`, `Prompt`, `MarkdownReader`, `Table`, `Modal`, `Dropdown`, `Gallery`, `Buttons`, `Badge`, `AuthButton`, `StorageProviderContext`, form-controller
- Integration: Firebase RTDB/Firestore/Storage emulator (10 test) + Supabase Postgres CRUD + Auth (8 test)
- E2E: Playwright smoke + navigation + CRUD (16 test su 30+ pagine showcase)

Gap residui confermati (deferiti a CR future):
- Manca E2E login Google (bloccato: servono credenziali OAuth reali)
- CI presente (GitHub Actions) ma senza job integration/E2E

---

## CR-007 — Showcase app

**Stato:** ✅ done  
**Branch:** `modernize`  
**Priorità:** Alta — anticipata per testare visivamente CR-004  
**Stima:** 3–4 settimane  
**Dipende da:** CR-002, CR-004 (rimossa dipendenza da CR-006 — la showcase serve anche come test visivo)  
**Breaking change:** No (app separata)

> **Deploy e link docs**: rinviati a CR separato. La showcase è completa e navigabile localmente.

### Motivazione
Una showcase app serve a tre cose contemporaneamente: documentazione interattiva per sviluppatori, test manuale visivo di ogni componente con ogni combinazione di props, e stress test di corner case reali. È anche il modo più efficace per mostrare il framework a chi non lo conosce. Anticipata rispetto a CR-006 perché è necessaria per verificare visivamente CR-004 (Tailwind migration).

### Struttura

App separata in `clients/showcase/` nella root del repo (non dentro `src/`). Oggi usa il framework stesso come dipendenza locale ed e' una **consumer app Vite reale**:

```
clients/showcase/
  package.json                   ← dipendenza: "@llmnative/react": "file:../../"
  vite.config.mts                ← build del client showcase
  src/
    index.tsx                    ← entry `<App>` react-firestrap + provider/env config
    conf/
      menu.ts                    ← menuConfig canonico per navigazione e pagine
    layouts/
      ShowcaseLayout.tsx         ← LayoutDefault custom con sidebar/topbar
    pages/
      Home.tsx                   ← home: overview del framework, link rapidi
      components/                ← una pagina per componente o famiglia
      docs/                      ← pagine markdown/stub
      examples/                  ← esempi applicativi
```

### Pattern di ogni pagina componente

Ogni pagina segue la stessa struttura per consistenza:

```
┌─────────────────────────────────────────────────────┐
│ NomeComponente                                       │
│ Descrizione breve di cosa fa                        │
├──────────────────────┬──────────────────────────────┤
│                      │  Props configurabili          │
│   PREVIEW LIVE       │  ─────────────────────────── │
│                      │  label: [input testo]         │
│   [componente qui]   │  required: [toggle]           │
│                      │  defaultValue: [input]        │
│                      │  disabled: [toggle]           │
├──────────────────────┴──────────────────────────────┤
│ Codice generato (aggiornato live)                   │
│ <Input name="field" label="..." required />         │
├─────────────────────────────────────────────────────┤
│ Corner cases                                        │
│ [caso 1] [caso 2] [caso 3] ...                      │
└─────────────────────────────────────────────────────┘
```

Il codice generato live è particolarmente utile per l'AI: un developer (o un AI) può configurare visivamente il componente e ottenere il codice esatto da copiare.

### Checklist

- [x] Creare `clients/showcase/` come app separata consumer del framework
- [x] Collegare come dipendenza locale (`file:../../`)
- [x] Configurare router (react-router-dom) con sidebar
- [x] Creare layout: sidebar navigazione + area preview + blocco codice copiabile
- [x] Creare componente `PageLayout` — header pagina con titolo e descrizione
- [x] Creare componente `Section` — preview live + codice con pulsante copia
- [x] Home page con overview, quick links e quick start
- [x] Pagina Alert: tutte le varianti, senza icona, con timeout
- [x] Pagina Badge: tutte le varianti, in contesto con testo e bottoni
- [x] Pagina Button: solid, outline, link, disabilitato, stato loading
- [x] Pagina Card: base, con header/footer, griglia di card
- [x] Pagina Loader: spinner inline, Loader come wrapper
- [x] Pagina Modal: tutte le posizioni (center/left/right/top/bottom), ModalYesNo
- [x] Pagina Pagination: demo interattiva 50 record, spiegazione sticky
- [x] Pagina Tab: tutte le posizioni (default/top/left/right/bottom)
- [x] Pagina Table: striping, selezione riga, colonne custom
- [x] Build production dello showcase pulita (oggi via Vite, 0 errori)
- [x] Pagine Input: tutti i tipi (string, number, email, password, color, date, datetime, week, month)
- [x] Pagine Select: basic, static options, checklist
- [x] Pagine Select: from-db (richiede DataProvider live), autocomplete
- [x] Pagine Upload: image (con crop), document, CSV
- [x] Pagine Form: basic, nested-objects, edit existing record, lifecycle hooks — powered by MockDataProvider
- [x] Pagine Grid: read-only table, full CRUD, pagination, column formatters, in-memory dataArray — powered by MockDataProvider
- [x] MockDataProvider: implementazione in-memory del DataProvider per showcase offline
- [x] Pagine Providers: confronto Firebase vs Supabase side-by-side
- [x] Showcase migrata a Vite (`vite.config.mts`, `src/index.tsx`, build produzione verificata)
- [x] Pagine aggiuntive reali: Auth, Notifications, Buttons dedicate, Prompt, GridArray, GridDB, Autocomplete, Checklist, Image, ImageAvatar, LayoutBuilder
- [x] Provider stub risolti (redirect): `/providers/data/firebase`, `/providers/data/supabase`, `/providers/storage/firebase`, `/providers/auth/google`
- [x] Example stub risolti (real pages): CRUD, Dashboard, NestedForm, File manager, Google sign-in — tutti con `MockDataProvider`
- [ ] Deploy (GitHub Pages o Vercel) — *deferred*
- [ ] Link alla showcase da `CLAUDE.md` e `docs/` — *deferred*

### Stato verificato al 2026-07-10

Implementazione reale confermata:
- `clients/showcase` builda con `npm run build`.
- Il menu espone molte pagine componente reali e non solo i nuclei iniziali.
- Le docs pubbliche dello showcase arrivano da Markdown via `markdownDocs`.
- **Provider stub** (4): reindirizzano alle pagine markdown generiche (`/providers/data`, `/providers/storage`, `/providers/auth`).
- **Example stub** (5): pagine reali — `CrudPage.tsx`, `DashboardPage.tsx`, `NestedFormPage.tsx`, `FileManagerPage.tsx`, `GoogleAuthPage.tsx`. Tutti con `MockDataProvider`.
- **Stub rimanenti**: 0.

---

## CR-008 — Tema `empty` → Tailwind + shadcn/ui

**Stato:** ✅ done  
**Risolto da:** CR-004 (rimozione Bootstrap) + CR-021 (2026-05-11)  
**Breaking change:** No

### Risoluzione

La cartella `themes/empty/` è stata eliminata. Il concetto di "template minimale" è ora il template `blank` in `templates/blank/` generato dallo scaffolding CLI. Non ha dipendenze Bootstrap.

---

## CR-009 — Tema `default` → Tailwind + shadcn/ui

**Stato:** ✅ done  
**Risolto da:** CR-004 (rimozione Bootstrap) + CR-021 (2026-05-11)  
**Breaking change:** No

### Risoluzione

La cartella `themes/default/src/` è stata eliminata. I colori del preset `default` sono ora in `themes/default.ts` (importato da `src/Theme.tsx`). Il layout shell (Header, Sidebar, Footer, PreLoader) è stato spostato in `templates/` — ogni template ne ha una copia indipendente. Nessuna dipendenza Bootstrap residua.

---

## CR-010 — Tema `flat` → Tailwind + shadcn/ui

**Stato:** ✅ done  
**Risolto da:** CR-004 (rimozione Bootstrap) + CR-021 (2026-05-11)  
**Breaking change:** No

### Risoluzione

La cartella `themes/flat/src/` è stata eliminata. I colori del preset `flat` sono ora in `themes/flat.ts`. Layout shell spostato in `templates/`. Nessun file `.pc-*`, `pcoded.js` o Bootstrap bundle residuo.

---

## CR-011 — Tema `cyber` → Tailwind + shadcn/ui

**Stato:** ✅ done  
**Risolto da:** CR-004 (rimozione Bootstrap) + CR-021 (2026-05-11)  
**Breaking change:** No

### Risoluzione

La cartella `themes/cyber/src/` è stata eliminata. I colori del preset `cyber` (dark-first, green neon, radius 0) sono ora in `themes/cyber.ts`. Nessun bundle Bootstrap o `vendor.min.css` residuo.

---

## CR-012 — Showcase refactor — react-firestrap native

**Stato:** ✅ done — il refactor è completo al 99%. L'unica menzione residua di `react-firestrap` è un commento in `.env.template`.  
**Branch:** `modernize/cr-012-showcase-native`  
**Priorità:** Alta  
**Dipende da:** CR-004, CR-007  
**Stima:** 3–5 giorni  

### Motivazione

Il client `clients/showcase/` è nato come prototipo Vite standalone per sviluppare e testare i componenti visivamente. Nel corso del suo sviluppo è cresciuto in modo organico usando HTML grezzo, classi Bootstrap manuali e un routing custom — tutto materiale che non ha nulla a che fare con il framework stesso.

Questo è un problema su due livelli:

1. **Non è una prova autentica del framework.** Se il progetto più visibile di react-firestrap non usa react-firestrap, il framework perde credibilità come strumento di sviluppo reale.
2. **Duplicazione di soluzioni.** Ogni cosa costruita nello showcase da zero (layout, routing, menu, modal, form) è già risolta dal framework. Riscriverla in parallelo è spreco di codice e crea divergenza.

L'obiettivo di CR-012 è ricostruire `clients/showcase/` *integralmente* usando solo i pattern e i componenti descritti in `CLAUDE.md`: `<App>`, `menuConfig`, `LayoutDefault`, `Grid`, `Form`, `Modal`, provider, ecc. Lo showcase diventa così la documentazione vivente più credibile del framework — ogni feature esposta è una feature dimostrata in produzione.

### Scope

**Incluso:**
- Eliminare tutto il codice che non usa react-firestrap nativamente (routing custom, layout a mano, classi Bootstrap scritte a mano)
- Adottare `<App>` come entry point con `menuConfig` per la navigazione laterale
- Usare `LayoutDefault` (o un `importLayout` custom minimo) per header, sidebar, breadcrumb
- Ogni pagina del catalogo componenti dimostra il componente usando react-firestrap direttamente
- La pagina "Providers" mostra una configurazione reale con `DataProvider`, `StorageProvider`, ecc.
- La pagina "Theme" usa il `ThemePanel` collegato a CSS variables reali di react-firestrap
- Il client usa la stessa toolchain moderna del repository e resta un consumer reale del package

**Escluso:**
- Modifiche al core del framework (se serve cambiare qualcosa nel core, aprire CR separata)
- Firebase reale (lo showcase usa `dataArray` statici o un mock `DataProvider`)

### Architettura target

```
clients/showcase/
  vite.config.mts        ← build Vite del client showcase
  src/
    index.tsx           ← <App> entry point, zero routing custom
    conf/
      menu.ts           ← menuConfig con voci per ogni sezione
    layouts/
      ShowcaseLayout.tsx  ← LayoutDefault wrapper con Topbar e ThemePanel
    pages/
      components/       ← una pagina per componente (Alert, Badge, Card, ...)
      providers/        ← demo configurazione provider
      theme/            ← pannello tema con live CSS variables
      grid/             ← Grid CRUD demo con dataArray
      form/             ← Form demo con schema
    globals.css         ← solo @import tailwindcss + @theme inline (niente layout custom)
  tsconfig.json         ← paths per react-firestrap (invariato)
```

### Decisione bundler

Lo showcase oggi usa **Vite**. La motivazione originaria di questa CR resta valida, ma il percorso tecnico e' stato assorbito da CR-016:
- gli script effettivi del client buildano via `vite`
- l'entry consumer resta `src/index.tsx`
- il client continua a validare l'uso reale del package, ma senza dipendere da una toolchain webpack dedicata

La scelta del bundler resta un dettaglio di tooling del client, non un'API del framework. Non condiziona la dimostrazione dei pattern react-firestrap.

### Checklist

#### Setup
- [ ] Creare branch `modernize/cr-012-showcase-native`
- [ ] Rimuovere il routing custom da `App.tsx` dello showcase
- [ ] Adottare `<App>` di react-firestrap come entry point
- [ ] Definire `menuConfig` in `src/conf/menu.ts` con tutte le sezioni del catalogo

#### Layout
- [ ] Implementare `ShowcaseLayout.tsx` usando `LayoutDefault` (o il wrapper minimo equivalente)
- [ ] Integrare `Topbar` e `ThemePanel` nel layout custom
- [ ] Verificare dark mode, responsive, z-index sidebar

#### Pagine componenti
- [ ] `AlertPage` — usa `<Alert>` di react-firestrap, mostra tutte le varianti
- [ ] `BadgePage` — usa `<Badge>` di react-firestrap
- [ ] `CardPage` — usa `<Card>` di react-firestrap
- [ ] `ButtonPage` — usa `<LoadingButton>`, `<ActionButton>` di react-firestrap
- [ ] `ModalPage` — usa `<Modal>`, `<ModalYesNo>`, `<ModalOk>` con tutte le posizioni
- [ ] `InputPage` — usa `<Input>` con tutti gli `inputType`
- [ ] `SelectPage` — usa `<Select>`, `<Select.Autocomplete>`, `<Select.Checklist>`
- [ ] `UploadPage` — usa `<Upload>`, `<Upload.Image>`, `<Upload.Document>`
- [ ] `TablePage` — usa `<Grid type="table">` con `dataArray` statico
- [ ] `GalleryPage` — usa `<Grid type="gallery">` con `dataArray` statico

#### Pagine avanzate
- [ ] `FormPage` — Form standalone con schema reale, `onLoad`, `onSave`, `onFinally`
- [ ] `GridCrudPage` — Grid con `allowedActions`, `modal`, `groupBy`, `pagination`
- [ ] `ProvidersPage` — Descrive e dimostra la configurazione dei provider
- [ ] `ThemePage` — Live CSS variables con `ThemePanel` integrato

#### Qualità
- [ ] Zero classi Bootstrap scritte a mano nelle pagine (tutto passa dai componenti)
- [ ] Nessun routing custom (tutto gestito da `<App>` e `menuConfig`)
- [ ] TypeScript senza errori (`tsc --noEmit` pulito)
- [ ] Test visivo completo: light/dark, tutti i preset tema, tutte le icon library
- [ ] Aggiornare `docs/CHANGE_REQUESTS.md` — stato CR-007 e CR-012 a ✅

### Stato verificato al 2026-05-27

Questa CR non e' piu' un refactor "webpack-first": il risultato ricercato esiste gia' in larga parte nello showcase attuale, ma attraverso la migrazione Vite di CR-016.

Stato reale:
- `<App>` e `menuConfig` sono gia' il centro dello showcase attuale.
- `clients/showcase/src/index.tsx`, `src/conf/menu.ts` e `src/layouts/ShowcaseLayout.tsx` esistono e buildano.
- Resta aperta come CR di completamento qualitativo: eliminare gli stub residui e sostituirli con demo native o pagine esplicitamente oneste sullo stato reale dei provider.

---

## CR-013 — Icon provider system

**Stato:** ✅ done  
**Branch:** `modernize`  
**Priorità:** Media  
**Dipende da:** CR-004  

### Motivazione

Il sistema di icone precedente usava classi Bootstrap (`<i className="bi-...">`) con risoluzione attraverso il tema. Non aveva nessuna astrazione portabile: cambiare libreria di icone significava modificare ogni componente.

La modernizzazione CR-004 (Tailwind) richiede SVG-based icons. La scelta della libreria (Lucide, Phosphor, Heroicons...) deve essere una decisione dell'app consumer, non della libreria, esattamente come avviene per DataProvider e StorageProvider.

### Principio di design: convention over configuration

Per evitare la mappatura manuale di ogni icona, il provider usa **auto-risoluzione PascalCase**:

```
"arrow-right"   → ArrowRight   ✓  (auto)
"check-circle"  → CheckCircle  ✓  (auto)
"sun"           → Sun          ✓  (auto)
```

Solo i nomi che **divergono per convenzione** tra librerie entrano nell'alias map (~10-15 per libreria, non 200+).

### Scope

#### Library (`src/`)

```
src/providers/icon/
  IconProvider.ts           ← interface: id, resolve(name)
  IconProviderContext.tsx   ← React Context + useIconProvider() hook
  IconProvider             ← wrapper componente
  LucideIconProvider.tsx    ← impl Lucide: auto-PascalCase + alias map
  PhosphorIconProvider.tsx  ← impl Phosphor: auto-PascalCase + alias map + weight
  index.ts                  ← barrel export

src/components/ui/Icon.tsx  ← riscritto: usa useIconProvider(), props: name, size, className, provider?
src/App.tsx                 ← aggiunto iconProvider?: IconProviderAdapter prop → MaybeIconProvider wrapper
src/index.ts                ← export dei nuovi tipi e classi
package.json                ← lucide-react e @phosphor-icons/react come optionalPeerDependencies + devDependencies
```

#### Showcase (`clients/showcase/`)

```
src/context/ThemeContext.tsx  ← aggiunto iconLibraryId state + setIconLibrary() + IconProvider wrapper
src/components/Icon.tsx       ← semplificato: re-export da react-firestrap (rimosse map locali)
src/components/ThemePanel.tsx ← usa setIconLibrary() da ThemeContext invece di setIconLibrary() locale
src/pages/docs/Icons.tsx      ← NUOVA pagina documentazione completa
src/conf/menu.ts              ← aggiunta voce /docs/icons
```

### Architettura

```
ShowcaseThemeProvider (stato iconProvider)
  └── IconProvider (context)
        └── App
              └── Icon name="search"
                    └── useIconProvider() → provider.resolve("search") → <Search size={16} />
```

Il consumer sceglie il provider una volta sola. Tutto il codice consumer usa `<Icon name="...">` senza mai importare dalla libreria specifica.

### PhosphorIconProvider — feature weight

Phosphor supporta 6 pesi (thin, light, regular, bold, fill, duotone). Si passa al costruttore:

```ts
new PhosphorIconProvider('bold')   // tutti i componenti dell'app avranno icone bold
new PhosphorIconProvider('fill')   // icone filled
```

Il PhosphorIconProvider fa caching dei componenti wrappati per evitare re-render.

### Provider custom

```ts
import type { IconProviderAdapter, IconComponentProps } from '@llmnative/react';

export class HeroIconProvider implements IconProviderAdapter {
    readonly id = 'heroicons';
    resolve(name: string) {
        const key = toPascalCase(name) + 'Icon';
        return (HeroIcons as any)[key] ?? null;
    }
}
```

### Checklist

- [x] Creare `src/providers/icon/IconProvider.ts`
- [x] Creare `src/providers/icon/LucideIconProvider.tsx`
- [x] Creare `src/providers/icon/PhosphorIconProvider.tsx`
- [x] Creare `src/providers/icon/IconProviderContext.tsx`
- [x] Creare `src/providers/icon/index.ts`
- [x] Riscrivere `src/components/ui/Icon.tsx`
- [x] Aggiornare `src/App.tsx` — prop `iconProvider` + `MaybeIconProvider`
- [x] Aggiornare `src/index.ts` — export nuovi tipi
- [x] Aggiornare `package.json` — optionalPeerDependencies + devDependencies
- [x] Aggiornare `clients/showcase/src/context/ThemeContext.tsx`
- [x] Semplificare `clients/showcase/src/components/Icon.tsx`
- [x] Aggiornare `clients/showcase/src/components/ThemePanel.tsx`
- [x] Creare `clients/showcase/src/pages/docs/Icons.tsx`
- [x] Aggiornare `clients/showcase/src/conf/menu.ts`
- [x] Rebuild libreria (`npm run build`) — verificare zero errori TypeScript
- [x] Test visivo showcase: switch Lucide ↔ Phosphor, tutti i pesi Phosphor *(coperto da ThemePanel showcase + CR-017 acceptance; visual regression profonda resta in CR-007)*
- [x] Aggiornare `CLAUDE.md` con il pattern IconProvider

---

## CR-014 — Raffinazione componenti — props e comportamenti

**Stato:** ✅ done  
**Branch:** `modernize`  
**Priorità:** Media  
**Dipende da:** —  
**Stima:** Completata 2026-07-07  
**Breaking change:** Nessuno — tutti i fix sono backward-compatible

### Motivazione

Durante lo sviluppo della showcase (CR-007) è emerso che diversi componenti hanno props non dichiarate nel tipo, comportamenti impliciti non documentati, o mancano di varianti già usate internamente ma non esposte all'esterno. La showcase serve da "specchio": ogni sezione di demo rivela cosa manca o è inconsistente nell'API pubblica.

Questa CR è un **contenitore evolutivo**: non ha una deadline fissa, ma raccoglie tutto il debito di API che emerge man mano che la showcase viene completata e i test (CR-006) vengono scritti.

### Scope

Per ogni componente censito, verificare e correggere:

1. **Completezza dei tipi** — tutte le props usabili devono essere dichiarate nell'interfaccia TypeScript esportata
2. **Documentazione inline** — JSDoc minimo sulle props non ovvie
3. **Comportamenti impliciti** — es. `updatable` di Input, `optionEmpty` di Select, `setPrimaryKey` di Form: vanno testati e documentati
4. **Consistenza naming** — verificare che le props seguano una convenzione uniforme tra componenti (es. `wrapClass` vs `className`, `label` vs `title`)
5. **Default sensati** — props opzionali con default ragionevoli invece di `undefined` silenzioso

### Componenti da rivedere (censimento iniziale — aggiornato 2026-07-07)

| Componente | Issue noti | Priorità | Stato |
|------------|-----------|----------|-------|
| `Input` | `type` vs `inputType` | Alta | Risolto — `type` è la prop pubblica, `inputType` è solo interno a `useFormContext` |
| `Select` | `placeholder` non esposto su `SelectProps` | Alta | Chiuso — `placeholderOption` copre già il caso; aggiungere `placeholder` creerebbe ambiguità |
| `Select` | `db` prop usa `path` come nel DataProvider; alias legacy rimosso | — | Done |
| `Form` | `appearance="none"` non valido | Media | Chiuso — `"empty"` già fornisce bare layout; `"none"` alias creerebbe ambiguità |
| `Grid` | `pagination.perPage` non esiste | Alta | Risolto — il codice usa `limit`, nessuna traccia di `perPage` nella codebase |
| `Grid` | `groupBy` non testato nella showcase | Media | Ancora aperto |
| `Modal` | `footerClose` prop aggiunta ma non nei tipi | Bassa | Rimossa — `footerClose` non è mai stato implementato nella codebase |
| `Icon` | prop unica `name` | — | Done |

### Processo

Per ogni componente: aprire un sotto-task nella checklist, aggiornare il tipo, aggiornare la showcase, aggiornare i test (CR-006).

### Interventi completati (2026-05-12)

**Badge — overlay mode:**
`Badge` ora supporta due modalità distinte in base al tipo di `children`:
- `children` = stringa/numero → badge inline (comportamento precedente invariato)
- `children` = React element → modalità overlay: il badge si posiziona sull'elemento figlio
  - `pre` → badge top-left con label
  - `post` → badge top-right con label
  - nessuno dei due → pallino indicatore top-right
  - background solido (non trasparente) via classe `.badge-overlay` + `bg-{type}`

**Select.Autocomplete — creatable:**
Aggiunta prop `creatable?: boolean` e callback `onCreate?: (value: string) => Promise<void> | void`.
Premere Enter su un valore non presente in lista crea l'opzione con aggiornamento ottimistico locale (l'utente vede subito il chip, `onCreate` viene eseguito in background).

**Select.Autocomplete — bug fix disabled:**
Rimossa logica errata `disabled={disabled || (!updatable && !isEmpty(value))}` che disabilitava l'input quando il form aveva `defaultValues`. Ora usa semplicemente `disabled={disabled}`.

**Form — prop `onChange`:**
Aggiunta prop `onChange?: (record: RecordProps) => void` che notifica il consumer ad ogni cambiamento del record. Usata dalla Playground per mostrare il JSON del record in tempo reale.

**Form — fix reset su prop change:**
`useEffect([defaultValues])` si riattivava ad ogni render perché `defaultValues` è un oggetto (riferimento nuovo ad ogni render). Risolto usando `JSON.stringify(defaultValues)` come dipendenza per un confronto deep.

**Showcase Playground — layout e funzionalità:**
- Preview e JSON accordion sempre visibili; solo la sezione props scorre
- Accordion collassabile per la preview e per il JSON del record form
- Flag `showFormRecord` in `PlaygroundConfig` per abilitare/disabilitare l'accordion JSON (Alert/Badge non ne hanno bisogno)
- Dimensione modale minima `md` (rimosso `sm`)
- Prop `name` aggiunta come control editabile in tutti i playground di field

### Checklist

#### Audit completato (2026-07-07)
- [x] Audit completo componenti `ui/`, `ui/fields/`, `blocks/`, `widgets/` (40+ componenti)
- [x] Input `type` vs `inputType` — risolto: `type` è la prop pubblica, `inputType` è interno
- [x] Select `placeholder` — chiuso: `placeholderOption` copre il caso, `placeholder` creerebbe ambiguità
- [x] Select db → path alias — Done
- [x] Form `appearance="none"` — chiuso: `"empty"` già fornisce bare layout
- [x] Grid `perPage` — risolto: codice usa `limit`, nessuna traccia di `perPage`
- [x] Modal `footerClose` — rimosso: mai implementato nella codebase
- [x] Icon `icon` → `name` — Done
- [x] Badge overlay mode — Done
- [x] Select.Autocomplete creatable + onCreate — Done
- [x] Select.Autocomplete disabled bug — Done
- [x] Form onChange prop — Done
- [x] Form useEffect JSON.stringify fix — Done

#### Bug reali emersi dall'audit
- [x] Fix **Gallery**: rimosse `scrollToTopOnChange` / `scrollBehavior` da `GalleryProps`
- [x] Fix **Repeat**: rimosso `value` da `RepeatProps`
- [x] Fix **ThemeSwitcher**: rimosso `extends UIProps` (ora solo `className` + `wrapperClassName`)
- [x] Fix **Autocomplete**: `validator` ora passato a `useFieldValidation(name, { required, label, validator })`
- [x] Fix **Checklist**: `validator` ora passato a `useFieldValidation(name, { required, label, validator })`
- [x] Fix **ActionButton**: `ariaLabel` implementato + fallback icon-only; `loading` spostato su `LoadingButtonProps`
- [x] Fix **PromptEditor**: interfacce ridisegnate senza `Omit<>` (PromptFieldBase → PromptWithAI → PromptEditorProps)
- [x] Fix **PromptPlainFallback**: interfacce ridisegnate senza `Omit<>` (PromptFieldBase → PromptPlainFallbackProps)

#### Pulizia
- [x] Aggiungere JSDoc minimo su props non ovvie per tutti i componenti `ui/` e `blocks/` (20+ file, ~100 prop commentate)
- [x] Aggiornare showcase per ogni fix
- [x] Aggiornare `AGENTS.md` con le API corrette

### Stato verificato al 2026-07-07

Audit API completo eseguito su 40+ componenti in `ui/`, `ui/fields/`, `blocks/`, `widgets/`:
- **✅ 18 componenti** puliti (props dichiarate, usate, JSDoc sufficiente)
- **⚠️ 16 componenti** con JSDoc mancante o defaults inconsistenti
- **❌ 8 bug reali** emersi (props dichiarate ma mai usate / validation ignorata)

Dettaglio audit per categoria:
- **ui/**: Alert, Badge, Buttons, Card, Code, Gallery, GridSystem, Icon, Image, ImageAvatar, LayoutBuilder, Loader, LocaleSwitcher, Modal, Pagination, Percentage, Repeat, Tab, Table
- **ui/fields/**: Input (+16 varianti), Select (+Autocomplete/Checklist), Upload (+UploadImage), Crop, UploadCSV, ImageField, RichText, CodeEditor, ContextMenu
- **blocks/**: Brand, Breadcrumbs, Carousel, Dropdown (6), ListCard, Menu, Notifications, ProviderSwitcher, Search, SideNav, ThemeSwitcher, Toolbar
- **widgets/**: Form (+FormDatabase/FormModel), Grid (+GridCore/GridArray/GridDB/GridTableView/GridGalleryView), ImageEditor, MarkdownReader, Prompt (+PromptEditor/PromptRun/PromptPlainFallback), TabDynamic, form-controller

---

## CR-015 — Vite toolchain framework + scaffolding

**Stato:** ✅ done
**Branch:** `modernize/cr-015-vite-toolchain`
**Priorità:** Alta
**Dipende da:** CR-003, CR-004, CR-006
**Stima:** 3–5 giorni
**Breaking change:** Potenziale — cambia la toolchain di build e lo scaffold generato, non le API React pubbliche

### Motivazione

La modernizzazione del framework non deve fermarsi ai componenti e ai provider. La libreria e lo showcase sono stati riallineati a Vite, lo stack usato per sviluppo rapido, build prevedibili e setup minimale.

Portare react-firestrap a Vite rende coerenti framework, consumer e scaffolding: un nuovo progetto generato dal CLI deve nascere già con la stessa toolchain che usiamo per validare il framework stesso.

### Obiettivo

Migrare la toolchain del framework a un modello Vite-first:

- build libreria con Vite library mode, oppure alternativa leggera equivalente se motivata (`tsup` solo se produce un risultato più pulito)
- output `dist/` compatibile con gli export pubblici attuali
- CSS bundle `dist/index.css` mantenuto
- dichiarazioni TypeScript `.d.ts` generate e pubblicate
- test Vitest invariati o semplificati
- CLI/scaffolding aggiornato per generare app Vite + React + Tailwind + provider configuration

### Scope

**Incluso:**
- Aggiungere `vite.config.mts` per la libreria root
- Rimuovere `webpack.config.js` dalla build principale quando Vite produce output equivalente
- Aggiornare `package.json` root: script `build`, `build:dev`, `watch/dev`, export ESM/CJS se necessari
- Verificare peer dependencies e externalization di React, ReactDOM, React Router, Firebase, icon libraries
- Mantenere `src/index.ts` come entry pubblica della libreria
- Aggiornare generazione CSS Tailwind in `dist/index.css`
- Aggiornare `bin/cli.js` e `scripts/cli/*` per scaffold Vite-first
- Lo scaffold deve creare `src/index.tsx`, `src/conf/`, `src/layouts/`, `src/pages/`, `src/sections/`, `src/components/`, `src/data/`, `src/styles/globals.css`
- Lo scaffold deve configurare provider selezionati: Firebase, Supabase, mock/custom
- Aggiornare `README.md`, `CLAUDE.md`, `docs/patterns.md`, `docs/architecture.md`

**Escluso:**
- Riscrivere lo showcase: viene fatto in CR-016
- Cambiare API pubbliche di `App`, `Form`, `Grid`, providers o componenti UI
- Migrare i temi legacy `default`, `flat`, `cyber`, `empty` oltre quanto serve per buildare

### Architettura target root

```
react-firestrap/
  vite.config.mts             ← build libreria Vite-first
  tsconfig.json               ← strict + declarations
  package.json                ← exports coerenti con dist ESM/CSS/types
  src/
    index.ts                  ← public entry invariata
    globals.css               ← Tailwind/theme source
  scripts/cli/
    setup-project.js          ← genera consumer Vite
    templates/                ← se necessario, template scaffold
```

### Scaffold target

```
my-app/
  index.html
  vite.config.ts
  package.json
  src/
    index.tsx                 ← render <App>
    conf/
      app.ts                  - App wiring: provider, icone, tema
      menu.ts                 - menuConfig
    layouts/
      AppLayout.tsx           - LayoutDefault consumer
    pages/
      home/
        HomePage.tsx
    sections/
      home/
        TasksSection.tsx
    components/
      EmptyState.tsx
      PageHeader.tsx
    data/
      mockData.ts
    styles/
      globals.css             - import CSS app + eventuali override
```

### Checklist

- [x] Audit output webpack attuale: file prodotti, CSS, declarations, externals, export map
- [x] Aggiungere `vite.config.mts` root in library mode
- [x] Configurare externals per React, ReactDOM, React Router, Firebase, Lucide, Phosphor
- [x] Verificare generazione `dist/index.js` o decidere nuova export map ESM/CJS
- [x] Verificare generazione `dist/index.css`
- [x] Verificare generazione `dist/types`
- [x] Aggiornare `package.json` root: `main`, `module`, `types`, `style`, `exports`
- [x] Aggiornare script root: `build`, `build:dev`, `watch:dev`
- [x] Rimuovere il comando webpack temporaneo dopo la verifica dell'output Vite
- [x] Eseguire build Vite e confrontare API pubbliche esportate
- [x] Eseguire `npm run test`
- [x] Aggiornare CLI scaffolding a Vite-first
- [x] Aggiungere prompt provider nello scaffolding: Firebase / Supabase / Mock / Custom
- [x] Generare `src/conf/menu.ts` nello scaffold
- [x] Generare `src/index.tsx` con `<App>` e provider config
- [x] Generare `vite.config.ts` consumer con alias/dedupe minimi
- [x] Aggiornare docs e README con Vite come percorso raccomandato
- [x] Aggiornare `CLAUDE.md` con la nuova toolchain
- [x] Aggiornare `CHANGELOG.md`

### Criteri di accettazione

- [x] `npm run build` root passa con Vite
- [x] `npm run test` passa
- [x] `npm pack --dry-run` contiene `dist`, types, CSS, CLI e themes previsti
- [x] Uno scaffold generato installa dipendenze e parte con `npm run dev`
- [x] Un consumer Vite importa `@llmnative/react` senza doppia istanza React
- [x] Gli import CSS documentati funzionano: `import '@llmnative/react/dist/index.css'`

---

## CR-016 — Showcase Vite + scaffold-first

**Stato:** ✅ done
**Branch:** `modernize/cr-016-showcase-vite`
**Priorità:** Alta
**Dipende da:** CR-012, CR-015
**Stima:** 2–4 giorni
**Breaking change:** No per la libreria; cambia la struttura interna di `clients/showcase`

### Motivazione

Dopo CR-015, lo showcase deve diventare il primo consumer reale dello scaffold Vite generato dal framework. Non deve essere un client speciale mantenuto a mano: deve dimostrare che un'app nata dallo scaffolding ufficiale può documentare, validare e usare react-firestrap in modo completo.

Questo chiude il cerchio del refactoring: il framework usa Vite, lo scaffolding genera Vite, e lo showcase viene ricostruito con quella stessa struttura.

### Obiettivo

Ricostruire `clients/showcase/` come app Vite scaffold-first:

- struttura uguale o quasi uguale a quella generata dal CLI aggiornato in CR-015
- entry `src/index.tsx`
- menu canonico in `src/conf/menu.ts`
- layout custom in `src/layouts/ShowcaseLayout.tsx`
- providers mock/offline configurati come in un consumer reale
- pagine componenti, provider, temi e docs migrate senza routing custom parallelo

### Scope

**Incluso:**
- Reintrodurre Vite nello showcase solo dopo CR-015
- Sostituire `webpack.config.js` con `vite.config.mts`
- Aggiornare `package.json` showcase: `dev`, `build`, `preview`
- Usare lo scaffold generato come base strutturale
- Mantenere `<App>` di react-firestrap come entry applicativa
- Mantenere `src/conf/menu.ts` come unica fonte del menu
- Collegare `ThemePanel`, App `themeProvider`, App `iconProvider` e dark mode
- Usare `MockDataProvider` per demo offline riproducibili
- Validare tutte le pagine già presenti

**Escluso:**
- Cambiare build root della libreria: già coperto da CR-015
- Aggiungere nuove API ai componenti: aprire/aggiornare CR-014 se emerge debito
- Deploy pubblico: può restare task CR-007 o CR separata

### Architettura target showcase

```
clients/showcase/
  index.html
  vite.config.mts
  package.json
  src/
    index.tsx                 ← render <App>
    globals.css
    conf/
      menu.ts                 ← menuConfig unico
    layout/
      ShowcaseLayout.tsx
    components/
      Topbar.tsx
      Sidebar.tsx
      ThemePanel.tsx
      PageLayout.tsx
      Section.tsx
    pages/
      docs/
      components/
      providers/
      examples/
      theme/
```

### Checklist

- [x] Generare una nuova app showcase da CLI CR-015 o allineare manualmente alla struttura prodotta
- [x] Aggiungere `vite.config.mts` showcase con dedupe React/ReactDOM/React Router
- [x] Aggiornare `package.json` showcase: `dev`, `build`, `preview`
- [x] Rimuovere `webpack.config.js` e dipendenze webpack dallo showcase
- [x] Mantenere `src/index.tsx` come entry unica
- [x] Mantenere `src/conf/menu.ts` come menu unico
- [x] Verificare import `react-firestrap/dist/index.css`
- [x] Configurare provider mock/offline per Form, Grid, Select e pagine Providers
- [x] Verificare tema App-managed: light/dark, preset, CSS variables
- [x] Verificare `IconProvider`: Lucide/Phosphor switch e weight Phosphor
- [x] Migrare pagine docs già coperte da CR-015/CR-017; lasciare gli altri stub alle CR dedicate
- [x] Aggiornare pagine docs Installation/Scaffolding per mostrare Vite-first
- [x] Separare Introduction e Quick start nella sidebar docs showcase
- [x] Eseguire `npm run build` nello showcase
- [x] Eseguire `npm run dev` e smoke test manuale
- [x] Documentare differenze rispetto al precedente showcase webpack
- [x] Aggiornare `CHANGE_REQUESTS.md`, `README.md`, `CLAUDE.md`

### Criteri di accettazione

- [x] `clients/showcase npm run build` passa con Vite
- [x] `clients/showcase npm run dev` serve l'app senza doppia istanza React
- [x] Navigazione gestita da `<App>` + `menuConfig`, nessun router custom parallelo
- [x] Tutte le pagine principali dello showcase renderizzano
- [x] ThemePanel modifica davvero CSS variables e dark mode
- [x] Switch icone Lucide/Phosphor visibile nello showcase
- [x] Lo showcase ha la stessa struttura dello scaffold ufficiale CR-015

---

## CR-017 — App-managed theme + icon registries

**Stato:** ✅ done
**Branch:** `modernize/cr-017-app-theme-icon-registries`
**Priorità:** Alta
**Dipende da:** CR-004, CR-013
**Stima:** 2–4 giorni
**Breaking change:** No all'epoca della CR; aggiornamento 2026-05-18: `importTheme` e' stato rimosso a favore di `themeProvider`.

### Motivazione

`App` è già l'orchestratore dei provider principali: data, storage, auth, email e icon provider statico. Tema e icone devono seguire lo stesso principio: il framework offre default sensati, ma il consumer può scegliere, estendere o sovrascrivere tutto da un solo punto.

Oggi lo showcase mantiene un `ThemeContext` locale che gestisce light/dark, preset colore, radius e icon library. Questa logica è utile, ma non deve vivere solo nello showcase: deve diventare una funzionalità del framework, esposta da `App` e controllabile con hook pubblici.

### API target

Uso semplice:

```tsx
<App iconProvider="phosphor" themeProvider="cyber" />
```

Equivalente esplicito:

```tsx
<App
  iconProvider={{ default: 'phosphor' }}
  themeProvider={{ theme: 'cyber' }}
/>
```

Uso avanzato:

```tsx
<App
  iconProvider={{
    default: 'heroicons',
    providers: {
      heroicons: new HeroIconProvider(),
    },
    aliases: {
      delete: 'trash',
      edit: 'pencil',
    },
  }}
  themeProvider={{
    defaultMode: 'dark',
    theme: 'brand',
    themes: {
      brand: {
        preset: {
          mode: 'dark',
          colors: { primary: '346.8 77.2% 49.8%' },
          radius: 0.75,
        },
        motion: defaultMotion,
        components: {
          ...defaultComponents,
          ActionButton: { ...defaultComponents.ActionButton, className: 'btn-primary font-semibold' },
          Card: { ...defaultComponents.Card, className: 'shadow-sm' },
        },
      },
    },
    themeOverride: {
      Modal: { size: 'xl' },
    },
  }}
/>
```

### Regole icon registry

Il framework espone provider built-in:

```ts
{
  lucide: new LucideIconProvider(),
  phosphor: new PhosphorIconProvider(),
}
```

`App.iconProvider` accetta:

```ts
type AppIconProviderConfig =
  | string
  | {
      default?: string;
      providers?: Record<string, IconProviderAdapter>;
      aliases?: Record<string, string>;
    };
```

Comportamento:

- `undefined` usa `lucide`
- stringa usa quel valore come provider default
- oggetto fa merge con i provider built-in
- `providers` custom aggiungono o sovrascrivono provider built-in
- `aliases` custom si fondono con alias default
- se il provider richiesto non esiste, fallback a `lucide` con warning in development

### Regole theme registry

Il framework espone temi built-in:

```ts
{
  default: { mode: 'light', primary: '221.2 83.2% 53.3%', radius: 0.5 },
  flat:    { mode: 'light', primary: '215 25% 27%',        radius: 0.125 },
  cyber:   { mode: 'dark',  primary: '160 84% 39%',        radius: 0 },
}
```

`App.themeProvider` accetta:

```ts
type AppThemeProviderConfig =
  | string
  | ThemeDefinition
  | {
      defaultMode?: 'light' | 'dark' | 'system';
      theme?: string;
      themes?: Record<string, ThemeDefinition>;
      themeOverride?: ThemeConfig;
    };
```

Comportamento:

- `undefined` usa tema `default` e mode `light`
- stringa usa quel valore come `theme`
- `ThemeDefinition` diretto diventa il tema attivo con id `custom`
- oggetto fa merge con i temi built-in
- `themes` custom aggiungono o sovrascrivono temi self-contained built-in
- `themeOverride` e' un override globale applicato dopo il tema selezionato
- applica `.dark` su `document.documentElement`
- applica CSS variables principali, almeno `--rf-primary`, `--rf-primary-foreground`, `--radius`
- `importTheme` non fa piu' parte della API pubblica: usare `themeProvider={brand}` o `themeProvider={{ themes: { brand }, theme: 'brand' }}`

### Hook pubblici

```ts
const theme = useThemeController();

theme.mode;
theme.theme;
theme.primary;
theme.radius;
theme.setMode('dark');
theme.applyTheme('cyber');
theme.setPrimary('346.8 77.2% 49.8%');
theme.setRadius(0.75);
```

```ts
const icons = useIconController();

icons.providerId;
icons.setProvider('phosphor');
icons.registerProvider('heroicons', new HeroIconProvider());
```

### Scope

**Incluso:**
- Estendere `src/Theme.tsx` con theme registry, temi built-in e controller hook
- Estendere `src/App.tsx` con `themeProvider?: AppThemeProviderConfig`
- Evolvere `iconProvider` in `App` per accettare stringa o config avanzata
- Aggiungere un controller per cambiare icon provider a runtime
- Esportare tipi e hook da `src/index.ts`
- Migrare `clients/showcase` a usare `App iconProvider=... themeProvider=...`
- Rimuovere `IconProvider` dal `ShowcaseThemeProvider`
- Ridurre `clients/showcase/src/context/ThemeContext.tsx` a state UI locale, o eliminarlo se `ThemePanel` può usare solo hook framework
- Aggiornare `ThemePanel` per usare `useThemeController()` e `useIconController()`
- Aggiornare docs e `CLAUDE.md`

**Escluso:**
- Migrazione Vite dello showcase: CR-016
- Conversione dei temi legacy completi: CR-008/009/010/011
- Redesign visuale dei componenti: CR-014

### Checklist

- [x] Definire tipi `AppIconProviderConfig`, `AppThemeProviderConfig`, `ThemePresetConfig`
- [x] Aggiungere registry icon built-in: `lucide`, `phosphor`
- [x] Aggiornare `App.iconProvider` per accettare stringa o config
- [x] Aggiungere `IconRegistryProvider` o estendere `IconProviderContext`
- [x] Aggiungere `useIconController()`
- [x] Aggiungere registry temi built-in: `default`, `flat`, `cyber`
- [x] Aggiornare `ThemeProvider` per accettare config diretta tramite `themeProvider`
- [x] Aggiungere `useThemeController()`
- [x] Applicare `.dark` e CSS variables dal provider framework
- [x] Mantenere backward compatibility di `useTheme(section)`
- [x] Rimuovere `importTheme` legacy e convergere su `themeProvider`
- [x] Aggiornare `src/index.ts` con export tipi/hook
- [x] Aggiornare `clients/showcase/src/index.tsx` con `iconProvider="lucide"` e `themeProvider="default"` o tema desiderato
- [x] Aggiornare `ThemePanel` per usare hook framework
- [x] Rimuovere provider icon/theme duplicati dallo showcase
- [x] Aggiornare pagina docs Icons
- [x] Aggiungere pagina docs Theme o completare stub esistente
- [x] Aggiornare `CLAUDE.md`
- [x] Aggiungere test unitari per resolver string/object config
- [x] Eseguire `npm run build`
- [x] Eseguire `npm run test`
- [x] Eseguire `clients/showcase npm run build`

### Criteri di accettazione

- [x] `<App />` usa Lucide + tema `default`
- [x] `<App iconProvider="phosphor" />` cambia provider icone senza configurazione extra
- [x] `<App themeProvider="cyber" />` applica tema `cyber`
- [x] Config avanzate aggiungono provider/temi custom senza perdere quelli built-in
- [x] `ThemePanel` dello showcase controlla tema e icone tramite hook del framework
- [x] Nessun `IconProvider` custom è necessario nello showcase
- [x] `themeProvider={brand}` accetta un `ThemeDefinition` diretto
- [x] Backward compatibility: `useTheme(section)` continua a restituire il runtime theme completo

---

## CR-018 — MarkdownReader component

**Stato:** ✅ done  
**Branch:** `modernize/cr-018-markdown-reader`  
**Priorità:** Alta  
**Dipende da:** CR-004, CR-017  
**Breaking change:** No

### Motivazione

La documentazione dello showcase e la documentazione AI-first devono convergere verso una sorgente leggibile, versionabile e riusabile. Prima di migrare lo showcase a contenuti Markdown, serve un componente pubblico della libreria che sappia renderizzare Markdown in modo coerente con il tema react-firestrap.

Non vogliamo reinventare il parser Markdown. Il componente deve orchestrare librerie mature e già adottate dall'ecosistema React/Markdown.

### Scelta tecnica proposta

Usare una pipeline basata su:

- `react-markdown` per rendere Markdown come React elements, sfruttando unified/remark/rehype.
- `remark-gfm` per GitHub Flavored Markdown: tabelle, task list, strikethrough.
- `rehype-slug` per generare id sugli heading.
- `rehype-autolink-headings` per link/anchor sugli heading.
- `rehype-sanitize` o una policy equivalente se abilitiamo HTML raw.

Frontmatter e caricamento file non fanno parte del componente base: saranno gestiti in CR-019 con `gray-matter` o parser equivalente lato showcase/build.

### API target

```tsx
import { MarkdownReader } from '@llmnative/react';

<MarkdownReader
  content={markdown}
  head={{
    title: 'Quick start',
    description: 'Create a Vite consumer app with react-firestrap.',
  }}
  components={{
    a: MarkdownLink,
  }}
  onNavigateInternal={(href) => navigate(href)}
/>
```

### Scope

**Incluso:**
- Creare `src/components/widgets/MarkdownReader.tsx` o posizione equivalente nello stesso livello pubblico di `Form` e `Grid`.
- Esportare `MarkdownReader` da `src/components/index.ts` e `src/index.ts`.
- Supportare Markdown base e GFM.
- Mappare elementi Markdown a componenti/stili react-firestrap: heading, paragraph, link, list, table, blockquote, code block.
- Code block con pulsante copia.
- Headings con anchor link.
- Link interni intercettabili via callback.
- Metadata HTML head opzionali tramite `head`.
- Supporto a `className`, `wrapClass` e override componenti.
- Dark mode/theme compatibility tramite CSS variables e classi del framework.
- Test component con React Testing Library.

**Escluso:**
- Lettura automatica da filesystem o URL.
- Parsing frontmatter.
- Generazione menu/route da Markdown.
- MDX e componenti React inline dentro Markdown.

### Checklist

- [x] Installare dipendenze mature: `react-markdown`, `remark-gfm`, `rehype-slug`, `rehype-autolink-headings`
- [x] Valutare `rehype-sanitize` se abilitiamo HTML raw
- [x] Creare componente `MarkdownReader`
- [x] Creare componente interno `MarkdownCodeBlock` con copy-to-clipboard
- [x] Mappare `table` su styling coerente con `Table`
- [x] Mappare blockquote/callout su styling coerente con `Alert`
- [x] Implementare gestione link interni via `onNavigateInternal`
- [x] Aggiungere integrazione opzionale con head dinamico (`head.title`, `head.description`, `head.meta`)
- [x] Aggiungere props e tipi pubblici
- [x] Esportare da barrel files
- [x] Aggiungere pagina showcase componente o sezione docs dimostrativa
- [x] Aggiungere test component
- [x] Eseguire `npm run test`
- [x] Eseguire `npm run build`

### Criteri di accettazione

- [x] Un consumer può renderizzare una stringa Markdown con `<MarkdownReader content={...} />`
- [x] Tabelle, task list, link, heading e code block sono renderizzati correttamente
- [x] I link interni possono essere convertiti in navigazione React Router senza reload pagina
- [x] Un consumer puo' impostare `document.title` e meta description tramite `head`
- [x] I code block hanno copia negli appunti
- [x] Il componente segue tema e dark mode tramite CSS variables/classi correnti
- [x] Nessun parser Markdown custom viene mantenuto nel progetto

---

## CR-019 — Markdown-powered showcase docs

**Stato:** ✅ done  
**Branch:** `modernize/cr-019-markdown-showcase-docs`  
**Priorità:** Alta  
**Dipende da:** CR-018  
**Breaking change:** No per la libreria; cambia il modo in cui lo showcase alimenta le pagine docs

### Motivazione

Oggi la documentazione vive in due forme: file Markdown in `docs/` utili ad AI e maintainer, e pagine TSX nello showcase utili agli utenti finali. Questo crea duplicazione e rischio di divergenza.

L'obiettivo è avere una sorgente Markdown wiki-style che sia leggibile nel repo da AI e contributor, renderizzata nello showcase per end user, navigabile con link interni, ordinabile tramite frontmatter e compatibile con demo TSX interattive dove servono.

### Architettura target

```text
docs/
  index.md
  quick-start.md
  installation.md
  app-configuration.md
  menu-configuration.md
  providers.md
  patterns/
    grid.md
    form.md
    nested.md

clients/showcase/src/
  docs/
    manifest.ts          # generato o mantenuto da import.meta.glob
  pages/docs/
    MarkdownDocPage.tsx  # usa MarkdownReader
```

### Frontmatter target

```md
---
title: Quick start
group: Getting started
order: 30
path: /docs/quick-start
---

# Quick start

Create an app with:

~~~bash
npx ash create
~~~

See [Installation](./installation.md).
```

### Scope

**Incluso:**
- Definire convenzione frontmatter per docs wiki-style.
- Usare `gray-matter` o equivalente per leggere frontmatter.
- Caricare Markdown nello showcase con `import.meta.glob(..., { query: '?raw', import: 'default' })` o strategia Vite equivalente.
- Generare `menuConfig.docs` dai metadata Markdown.
- Renderizzare pagine Markdown con `MarkdownReader`.
- Riscrivere link relativi `.md` in route interne dello showcase.
- Supportare anchor heading.
- Mantenere pagine componenti live in TSX.
- Migrare docs testuali showcase: Introduction, Quick start, Installation, Create an app, App configuration, Routing & menu, Provider pattern, Theme system, Icon system, Core patterns.
- Documentare le convenzioni per AI e contributor.

**Escluso:**
- Convertire demo interattive componenti in Markdown.
- MDX.
- CMS esterno.

### Checklist

- [x] Scegliere struttura definitiva dei Markdown in `docs/`
- [x] Aggiungere frontmatter alle pagine Markdown interessate
- [x] Creare loader/manifest Markdown nello showcase
- [x] Creare `MarkdownDocPage`
- [x] Generare menu docs da frontmatter
- [x] Implementare riscrittura link wiki-style
- [x] Migrare Introduction e Quick start
- [x] Migrare Installation e Create an app
- [x] Migrare App configuration e Routing & menu
- [x] Migrare Provider/Theme/Icon docs testuali
- [x] Migrare Core patterns testuali
- [x] Aggiornare `CLAUDE.md` con regole docs Markdown
- [x] Aggiornare `docs/README.md` o equivalente con convenzioni contributor
- [x] Eseguire `clients/showcase npm run build`
- [x] Smoke test route docs e link interni

### Criteri di accettazione

- [x] Una modifica a un file Markdown in `docs/` si riflette nello showcase docs
- [x] La sidebar docs è generata dai metadata Markdown
- [x] I link relativi tra pagine Markdown navigano nello showcase senza reload
- [x] Le pagine sono ancora leggibili direttamente da AI e contributor nel repo
- [x] Le pagine interattive TSX continuano a funzionare come demo live

---

## CR-020 — Head management + declarative provider config

**Stato:** ✅ done  
**Branch:** `modernize`  
**Priorità:** Alta  
**Dipende da:** CR-017, CR-019  
**Breaking change:** Sì, per la API di configurazione di `<App>`: i provider built-in ora si dichiarano sotto `providers`.

### Motivazione
La configurazione pubblica era diventata troppo frammentata: `firebaseConfig`, `oAuth2`, `dataProvider`, `storageProvider`, `authProvider`, `defaultProviders` e adapter istanziati dal consumer esponevano dettagli interni e aumentavano la curva di apprendimento. Inoltre il browser `<head>` non aveva una responsabilità centrale abbastanza strutturata.

### Scope
- Introdurre configurazione dichiarativa:

```tsx
<App
  providers={{
    firebase: { config: firebaseConfig },
    supabase: { config: supabaseConfig },
    google: { oAuth2: googleOAuth2 },
    mock: { data: mockData },
    services: {
      data: 'firebase',
      storage: 'supabase',
      auth: 'google',
    },
  }}
/>
```

- Spostare la config Firebase dentro `providers.firebase.config`.
- Tenere Google separato in `providers.google`, non annidato in Firebase.
- Lasciare gli adapter custom sotto `providers.custom`.
- Comporre config runtime e global vars con `RuntimeProvider`.
- Introdurre head management centralizzato con `HeadProvider` e hook dedicati:
  - `useHead`
  - `useDocumentHead`
  - `useSocialHead`
  - `useLanguageHead`
  - `usePaginationHead`
  - `useAssetsHead`
  - `usePwaHead`
  - `useSchemaOrgHead`
- Aggiornare `MarkdownReader` per impostare metadata pagina da Markdown frontmatter.
- Aggiornare scaffold, README, docs Markdown e showcase examples.

### Checklist
- [x] `AppProps` usa `providers?: AppProvidersConfig`.
- [x] Rimossi ingressi pubblici diretti `firebaseConfig`, `dataProvider`, `storageProvider`, `authProvider`, `emailProvider`, `defaultProviders`.
- [x] `providers.firebase`, `providers.supabase`, `providers.google`, `providers.gmail`, `providers.mock`, `providers.custom` registrano i servizi interni.
- [x] `providers.services` seleziona data/storage/auth/email.
- [x] `RuntimeProvider` compone `ConfigContext` e `GlobalProvider`.
- [x] `HeadProvider` genera `<head>` via JSX portal.
- [x] Aggiunta pagina `docs/head.md`.
- [x] Aggiornati README e docs operative.
- [x] Aggiornato `scripts/cli/setup-project.js`.
- [x] Verifica scaffold temporanea con `VITE_PROVIDER` e `<App providers={{ ... }}>`.

### Criteri di accettazione
- [x] `npm run test` passa.
- [x] `npm run build` passa.
- [x] `cd clients/showcase && npm run build` passa.
- [x] Lo scaffold generato non contiene piu' la vecchia API `dataProvider` / `firebaseConfig`.


---

## CR-021 — Use case templates

**Stato:** ✅ done  
**Data:** 2026-05-11  
**Priorità:** Media  
**Dipende da:** CR-005, CR-017  
**Breaking change:** No

### Motivazione

Lo scaffolding generava un'unica HomePage minimale uguale per tutti i tipi di progetto. I temi (`default`, `flat`, `cyber`) mescolavano preset colori e struttura pagine in un'unica cartella annidata, rendendo impossibile combinare liberamente tema visivo e tipo di app.

### Scope

1. **Separazione tema / template**: i preset colori estratti da `src/Theme.tsx` in `themes/default.ts`, `themes/flat.ts`, `themes/cyber.ts`. `src/Theme.tsx` importa da questi file invece di avere oggetti hardcoded.
2. **Eliminazione vecchia struttura `themes/*/src/`**: le cartelle annidate `themes/default/`, `themes/flat/`, `themes/cyber/`, `themes/empty/` rimosse.
3. **Nuova cartella `templates/`**: 5 template indipendenti, ciascuno con layout, sections, pages, conf/menu.ts, data/mockData.ts.
4. **CLI aggiornato**: aggiunta domanda `Which app template?` separata da `Which theme?`. Supporto flag `--theme=` e `--template=`.
5. **Docs aggiornate**: `docs/quick-start.md`, `docs/scaffolding.md`, `docs/theme.md`.

### Template disponibili

| Template | Pagine | Pattern showcase |
|----------|--------|-----------------|
| `blank` | Home con Grid tasks | Punto di partenza pulito |
| `crm` | Dashboard · Contacts · Companies · Deals | `groupBy`, Badge formatter, dot notation |
| `admin` | Overview · Users · Roles · Settings | Form singleton, `Select` con opzioni, `Upload.Image` |
| `inventory` | Overview · Products · Categories | `onLoad`/`onSave` price conversion, stock Badge |
| `project` | Overview · Projects · Tasks · Team | `groupBy` status, priority Badge, Repeat |

### Checklist

- [x] Creare `themes/default.ts`, `themes/flat.ts`, `themes/cyber.ts`
- [x] Aggiornare `src/Theme.tsx` — import da `../themes/` invece di oggetti inline
- [x] Rimuovere `themes/default/`, `themes/flat/`, `themes/cyber/`, `themes/empty/`
- [x] Creare `templates/blank/`
- [x] Creare `templates/crm/`
- [x] Creare `templates/admin/`
- [x] Creare `templates/inventory/`
- [x] Creare `templates/project/`
- [x] Aggiornare `scripts/cli/setup-project.js`
- [x] Aggiornare `docs/quick-start.md`
- [x] Aggiornare `docs/scaffolding.md`
- [x] Aggiornare `docs/theme.md`
- [x] `npm run build:dev` passa senza errori

---

## CR-022 — Bootstrap utility cleanup

**Stato:** ✅ done  
**Data:** 2026-05-12  
**Branch:** `modernize`  
**Priorità:** Media  
**Dipende da:** CR-004  
**Breaking change:** No (classi interne non pubbliche)

### Motivazione

CR-004 ha introdotto il compatibility layer Tailwind che ricrea le classi Bootstrap *named* (`.btn`, `.badge`, `.form-control`, ecc.). Tuttavia i componenti della libreria usavano ancora classi Bootstrap *utility* direttamente nel JSX (`d-flex`, `position-relative`, `align-items-center`, `ps-3`, `me-1`, ecc.). Questo creava una dipendenza implicita sul layer Bootstrap e rendeva il JSX inconsistente: alcune parti usavano Tailwind nativo, altre ancora Bootstrap utilities.

### Scope

Audit e migrazione di tutte le classi Bootstrap utility presenti nel JSX dei componenti `src/` verso il Tailwind nativo equivalente. Le classi *named* del compatibility layer (`.btn`, `.badge`, `.nav`, `.card`, ecc.) rimangono invariate — non sono Bootstrap utilities, sono contratti stilistici del compatibility layer.

### Mappatura principali

| Bootstrap utility | Tailwind nativo |
|-------------------|-----------------|
| `d-flex` | `flex` |
| `d-none` | `hidden` |
| `d-block` | `block` |
| `position-relative` | `relative` |
| `position-absolute` | `absolute` |
| `align-items-center` | `items-center` |
| `justify-content-end` | `justify-end` |
| `flex-column` | `flex-col` |
| `ps-N` / `pe-N` | `pl-N` / `pr-N` |
| `ms-N` / `me-N` | `ml-N` / `mr-N` |
| `w-100` / `h-100` | `w-full` / `h-full` |
| `start-0` / `end-0` | `left-0` / `right-0` |
| `border-start` | `border-l` |

### File migrati

- `src/components/blocks/`: Carousel, Notifications, Search
- `src/components/ui/`: Gallery, Loader, Modal, Pagination, Repeat, Tab, TabDynamic, Table
- `src/components/ui/fields/`: AssistantAI, Command, Crop, ImageField, Input, Prompt, Upload
- `src/components/widgets/`: ImageEditor, Prompt, TabDynamic
- `src/providers/auth/google/GoogleAuth.tsx`
- `src/providers/storage/dropbox.tsx`
- `src/App.tsx`, `src/Config.tsx`, `src/Theme.tsx`
- `src/pages/BlogPost.tsx`, `src/pages/NotFound.tsx`
- `clients/showcase/src/pages/components/PaginationPage.tsx`, `TabPage.tsx`

### Checklist

- [x] Audit con grep di tutte le classi Bootstrap utility nel JSX `src/`
- [x] Migrare tutti i file `src/components/`
- [x] Migrare tutti i file `src/providers/`
- [x] Migrare `src/App.tsx`, `src/Config.tsx`, `src/Theme.tsx`
- [x] Migrare `src/pages/`
- [x] Migrare `clients/showcase/src/pages/components/`
- [x] Correggere import stale (`integrations/ai` → `providers/ai`, `integrations/google/firedatabase` → `providers/data/DataProvider`)
- [x] Correggere prop `icon` → `name` su `<Icon>` nei file copiati
- [x] `npm run build:dev` passa senza errori

---

## CR-023 — Driver manifest + service registry

**Stato:** ✅ done  
**Data:** 2026-05-12  
**Branch:** `modernize`  
**Priorità:** Alta  
**Dipende da:** CR-002, CR-002b  
**Breaking change:** Sì — i nomi driver in `services` cambiano (vedi migrazione)

### Motivazione

Il sistema provider aveva due problemi strutturali:

1. **Ambiguità driver**: `services.data = 'firebase'` non distingue tra Firebase Realtime Database e Firestore. Firebase può esporre più driver per la stessa categoria di service.
2. **If-chain non estendibile**: `resolveProviderRegistries` in `App.tsx` conteneva una sequenza di `if (providers.firebase)`, `if (providers.supabase)`, ecc. Aggiungere un nuovo provider richiedeva sempre di modificare questa funzione.

### Soluzione

Ogni provider espone un **manifest** — una mappa `{ driverName → DriverDescriptor }` dove ogni descriptor dichiara:
- `service`: la categoria (`'data' | 'storage' | 'auth' | 'email'`)
- `create(cfg)`: factory che riceve la config del provider e restituisce l'adapter

`App.tsx` costruisce a startup un dizionario piatto `driverName → adapterInstance` con **un solo loop generico** su `PROVIDER_MANIFESTS`. La risoluzione di ogni service è O(1): `registry[services.data]`.

I provider utility (Dropbox, AI) non hanno una categoria di service — restano in `providers.*` e sono accessibili tramite i loro hook/utility dedicati.

### File

- `src/providers/manifest.ts` — **nuovo**: tipi `DriverDescriptor`, `DriverManifest`, `ServicesConfig`; manifest per firebase, google, supabase, mock; union types `DataDriverName`, `StorageDriverName`, `AuthDriverName`, `EmailDriverName`; `PROVIDER_MANIFESTS` (registry centrale)
- `src/App.tsx` — `resolveProviderRegistries` riscritto con loop generico; `AppProvidersConfig` aggiornato; `gmail?` rimosso (ora driver `gmail` sotto `google`)
- `src/index.ts` — re-export dei nuovi tipi da `providers/manifest`

### Nuovi nomi driver

| Categoria | Prima | Ora |
|-----------|-------|-----|
| data | `'firebase'` | `'dbRealtime'` |
| data | `'supabase'` | `'supabaseDb'` |
| data | `'mock'` | `'mock'` (invariato) |
| storage | `'firebase'` | `'firestorage'` |
| storage | `'supabase'` | `'supabaseStorage'` |
| auth | `'google'` | `'googleAuth'` |
| email | `'gmail'` | `'gmail'` (invariato) |

### Migrazione consumer

```tsx
// Prima
providers={{
  firebase: firebaseConfig,
  google: googleOAuth2,
  gmail: { enabled: true },
  services: { data: 'firebase', storage: 'firebase', auth: 'google', email: 'gmail' },
}}

// Ora
providers={{
  firebase: firebaseConfig,
  google: googleOAuth2,          // gmail è un driver di google, non serve campo separato
  services: { data: 'dbRealtime', storage: 'firestorage', auth: 'googleAuth', email: 'gmail' },
}}
```

### Checklist

- [x] Creare `src/providers/manifest.ts`
- [x] Aggiornare `AppProvidersConfig` — rimuovere `gmail?`, usare `ServicesConfig` tipizzata
- [x] Riscrivere `resolveProviderRegistries` con loop generico
- [x] Rimuovere import provider concreti da `App.tsx` (ora nel manifest)
- [x] Aggiornare `src/index.ts` — re-export nuovi tipi
- [x] Aggiornare `docs/providers.md`
- [x] Aggiornare `docs/app-configuration.md`
- [x] `npm run build:dev` passa senza errori

---

## CR-024 — WYSIWYG editor component (`RichText`)

**Stato:** ✅ done — `RichText.tsx` esiste (1510 righe), usa TipTap con lazy loading, toolbar configurabile, export pubblico, pagina showcase dedicata e file i18n multilingua.  
**Branch:** `modernize/cr-024-wysiwyg`  
**Priorità:** Alta  
**Dipende da:** CR-004, CR-014  
**Stima:** 1–2 settimane  
**Breaking change:** No (nuovo componente)

### Motivazione

I campi `Input` e `TextArea` gestiscono testo semplice. Per contenuti strutturati (articoli, descrizioni prodotto, note formattate) serve un editor WYSIWYG integrato nel sistema Form/Grid, che si comporti come gli altri field: riceve `value`, emette `onChange(name, value)`, si integra con il sistema tema.

Il componente deve essere un field a tutti gli effetti — funziona dentro `<Form>`, dentro un modal di `<Grid>`, e in modalità standalone.

### Scelta libreria — aperta

La libreria di editing è ancora da decidere all'avvio della CR. Candidata principale:

**Tiptap** (`@tiptap/react`) — framework headless sopra ProseMirror:
- Architettura estensione-based: ogni feature (bold, link, mention, table) è un modulo opzionale
- Headless: nessun CSS imposto, il tema react-firestrap controlla l'aspetto
- CR-025 (ContextMenu + mention) si appoggia nativamente alle extension Tiptap
- Community ampia, documentazione solida, licenza MIT (core)
- `peerDependency` opzionale — chi non usa `<RichEditor>` non porta il bundle

Alternative da valutare prima di procedere:
- **Quill** (via `react-quill-new`) — più semplice, meno estendibile
- **Slate.js** — molto flessibile, curva alta, meno maintained
- **Lexical** (Meta) — moderno, ottimo per mention/command, meno maturo degli altri due

### API target

```tsx
import { RichEditor } from '@llmnative/react';

// Dentro un Form
<Form dataStoragePath="/articles">
  <Input name="title" label="Titolo" required />
  <RichEditor
    name="body"
    label="Contenuto"
    toolbar={['bold', 'italic', 'heading', 'bulletList', 'link']}
    placeholder="Inizia a scrivere..."
    rows={12}
  />
</Form>

// Standalone con valore controllato
<RichEditor
  name="notes"
  value={html}
  onChange={(name, value) => setHtml(value)}
/>
```

### Formato valore

Il valore emesso da `onChange` è **HTML** (`string`). Questo lo rende compatibile con i backend esistenti senza trasformazioni, leggibile da `<MarkdownReader>` con piccole estensioni, e incollabile direttamente in email o CMS.

Alternativa JSON (formato nativo Tiptap/ProseMirror) da valutare: permette diff strutturati ma richiede parsing lato server.

### Toolbar configurabile

```tsx
type ToolbarItem =
  | 'bold' | 'italic' | 'underline' | 'strike'
  | 'heading'          // h1–h3 via dropdown
  | 'bulletList' | 'orderedList'
  | 'blockquote' | 'codeBlock'
  | 'link' | 'image'
  | 'undo' | 'redo'
  | 'divider';         // separatore visivo

<RichEditor toolbar={['bold', 'italic', 'divider', 'heading', 'link']} />
<RichEditor toolbar="full" />    // tutti gli item
<RichEditor toolbar="minimal" /> // solo bold, italic, link
```

### Integrazione tema

Il componente usa classi CSS del compatibility layer per la toolbar (`.btn`, `.btn-sm`, `.btn-outline-secondary`) e variabili CSS theme (`--rf-primary`, `--rf-border`, `--rf-radius`) per il focus ring e i colori dell'editor area. Nessun CSS hardcoded.

### Output del contenuto

```tsx
// Lettura sicura dell'HTML — in sola lettura usa MarkdownReader o un div sanitizzato
<div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(record.body) }} />

// Oppure con MarkdownReader (se il contenuto è misto HTML/Markdown)
<MarkdownReader content={record.body} />
```

### Scope

**Incluso:**
- Componente `RichEditor` in `src/components/ui/fields/RichEditor.tsx`
- Integrazione come form field (`useFormContext`)
- Toolbar configurabile con preset `'minimal'`, `'full'` e array custom
- Tema coerente con il sistema react-firestrap
- Export da `src/index.ts`
- Pagina showcase con playground e sezioni per ogni toolbar preset
- `peerDependency` opzionale: la libreria scelta non viene inclusa nel bundle se il componente non è usato

**Escluso:**
- Upload immagini inline nell'editor (rimandato a una sotto-CR o CR-026)
- Collaborazione real-time
- MDX / componenti React dentro l'editor
- ContextMenu/@mention (CR-025, dipende da questa)

### Checklist

- [ ] Valutare Tiptap vs alternative — scegliere e documentare la decisione
- [ ] Aggiungere la libreria scelta come `optionalPeerDependency` in `package.json`
- [ ] Creare `src/components/ui/fields/RichEditor.tsx`
- [ ] Implementare integrazione `useFormContext`
- [ ] Implementare toolbar configurabile con preset
- [ ] Applicare tema react-firestrap (CSS variables + compatibility layer)
- [ ] Aggiungere export in `src/index.ts`
- [ ] Aggiungere pagina `clients/showcase/src/pages/components/RichEditorPage.tsx`
- [ ] Aggiornare `src/conf/menu.ts` dello showcase
- [ ] Aggiornare `docs/components.md` con API `RichEditor`
- [ ] `npm run build:dev` passa senza errori
- [ ] Smoke test visivo: Form con RichEditor, valore salvato e ricaricato correttamente

---

## CR-025 — ContextMenu con comandi e @mention

**Stato:** ✅ completato (v1.0.0) — `ContextMenu` implementato come componente standalone con floating positioning, navigazione tastiera, filtro searchable, trigger character custom. Integrato in showcase con Prompt (`{` per template variables, `@` per context variables, `/` per scorciatoie testo). `Command.tsx` rimosso.  
**Branch:** `modernize/cr-025-context-menu`  
**Priorità:** Alta  
**Dipende da:** CR-024  
**Stima:** 1 settimana  
**Breaking change:** No (nuovo componente)

### Deliverable realizzato

- `src/components/ui/fields/ContextMenu.tsx` (393 linee) — componente compound con `Item`, `Heading`, `Separator`
- Rilevazione trigger via `keyup` su `<textarea>` / `<input>` trovati con `querySelector`
- Posizionamento floating via mirror span che replica il font rendering
- Filtro searchable (filtra per `label` e `value`)
- Navigazione tastiera: ↑ ↓ Enter/Esc/Tab
- Click-outside-to-close via `pointerdown` listener
- `EditorContext` con `textBeforeCaret`, `textAfterCaret`, `insert()`, `replace()`
- Default behavior: sostituisce trigger + testo digitato con `item.value`
- `onSelect` custom: riceve `(item, editorContext)`
- Showcase: `ContextMenuPage.tsx` (4 demo: slash, searchable, @mention custom, multi-trigger)
- Showcase Prompt: `PromptEditorPage.tsx` (`trigger="{"`), `PromptLivePage.tsx` (`trigger="@"`), `PromptPlainPage.tsx` (`trigger="/"`)
- `Command.tsx` eliminato (commit `df7d4a6`)

### Non realizzato (per motivi architetturali)

- **Integrazione con RichText/Tiptap**: non compatibile — Tiptap ha API Suggestion nativa, non usa `<textarea>`. Richiederebbe un adattatore Tiptap.
- **Integrazione con CodeEditor**: non compatibile — CodeMirror non usa `<textarea>` ma contenteditable div. Richiederebbe un adattatore CodeMirror.
- **Render-prop pattern** `{({ query }) => ...}`: non implementato (i children sono Item statici)

### Limiti noti

- Funziona solo su `<textarea>` e `<input>` nativi — non su editor custom (CodeMirror, Tiptap, Draft.js, Slate)
- Single trigger per istanza (non multi-trigger sullo stesso ContextMenu)
- Nessuna persistenza delle mention

---

## CR-037 — Component Builder System

**Stato:** ⬜ todo  
**Branch:** `modernize`  
**Priorità:** Media  
**Dipende da:** CR-007  

### Motivazione

`useImage` (già implementato in `src/libs/imageBuilder.ts`) dimostra un pattern utile: un hook factory che accetta la configurazione di un componente e restituisce metodi `toHtml()`, `toJson()` e `params()` per generare output statico SEO/CMS-ready senza dipendenze React.

Il caso d'uso reale di `useImage` è specifico e giustificato: il tag `<img>` ha attributi complessi (`srcset`, `sizes`, `fetchpriority`, `loading`, `decoding`) difficili da scrivere a mano per CMS headless, SSR o template statici. Un sistema builder modulare generalizza questo pattern ad altri componenti che hanno un'eguale complessità di serializzazione.

### Obiettivo

Definire una convenzione e un'infrastruttura leggera per builder hook tipo `useX(config)` per i componenti del framework che lo giustificano. Il builder:
- è una factory pura (zero dipendenze React)
- vive in `src/libs/` seguendo la regola architetturale del layer
- espone `{ toHtml, toJson, params }` come contratto uniforme
- viene importato con named export da `@llmnative/react`

### Candidati concreti

| Componente | Caso d'uso builder |
|------------|-------------------|
| `Image` | ✅ già implementato — `useImage()` in `src/libs/imageBuilder.ts` |
| `<head>` meta/OG tags | `useOpenGraph(config)` → genera `<meta>` SEO tags per CMS/SSR |
| `<video>` | `useVideo(config)` → `<video>` con `<source>` multipli, `poster`, `preload` |

**Nota:** componenti interattivi (Button, Modal, Card) non sono candidati — il loro HTML statico non ha utilità senza JS e non rappresenta un dolore reale per i consumer.

### Contratto da standardizzare

```typescript
interface ComponentBuilderResult<P> {
    toHtml: (options?: unknown) => string;
    toJson: (options?: unknown) => string;
    params: (options?: unknown) => P;
}
```

### Scope

- Definire il contratto `ComponentBuilderResult<P>` in `src/types/`
- Fare in modo che `useImage` aderisca al contratto (già quasi compliant)
- Aggiungere builder solo quando emerge un secondo caso concreto (regola: 2+ casi giustificano l'astrazione)
- Documentare la convenzione in `docs/architecture/`

### Escluso

- Builder per componenti interattivi (Button, Card, Modal, Form)
- Generazione automatica da schema o da JSX
- Runtime serialization di componenti React montati

### Checklist

- [ ] Definire `ComponentBuilderResult<P>` in `src/types/builder.ts`
- [ ] Allineare `UseImageResult` al contratto condiviso
- [ ] Identificare il secondo candidato concreto (es. `useOpenGraph`)
- [ ] Implementare il secondo builder come prova di pattern
- [ ] Aggiornare `src/libs/index.ts` con i nuovi export
- [ ] Aggiungere sezione "Builder hooks" in `docs/architecture/index.md`
- [ ] Aggiungere showcase demo per ogni builder implementato
- [ ] `npm run build` passa senza errori

---

## CR-038 — AI-first naming normalization

**Stato:** ✅ done  
**Branch:** `modernize/cr-038-ai-first-naming`  
**Priorità:** Alta  
**Dipende da:** CR-014, CR-037  
**Stima:** 1 settimana  
**Breaking change:** Sì — rename diretto delle public props senza alias di compatibilità

### Motivazione

La codebase oggi usa parole diverse per concetti simili:

- `Grid.layout` per scegliere `table | gallery`
- `Form.aspect` per scegliere `card | empty`
- `AuthButton.aspect` per scegliere `button | avatar`
- `AssistantAI.viewMode` per scegliere `list | carousel`
- Il vecchio campo immagine esponeva `mode` per un comportamento che in realtà riguardava il prompt

Questo genera ambiguità sia per gli umani sia, soprattutto, per gli agenti AI.  
Un framework AI-first deve usare un vocabolario piccolo, stabile e semanticamente netto: una parola = un concetto.

### Decisione

Il framework adotta questo vocabolario esplicito:

- `view`: data/content representation
- `appearance`: visual shell
- `layout`: spatial arrangement
- `mode`: operational behavior
- `variant`: semantic tone
- `position`: anchor point
- `size`: scale/dimension

### Regola architetturale

Questa CR **non introduce alias**, **non introduce deprecazioni graduali** e **non mantiene nomi legacy**.

Se un public API name è ambiguo:
- si rinomina direttamente;
- si aggiornano subito framework, showcase, documentazione, test e scaffolding;
- il changelog segnala il breaking change;
- i consumer devono adeguarsi alla nuova naming map.

Motivazione: l'obiettivo primario è la chiarezza AI-first, non la backward compatibility.

### Rinominazioni target

#### 1. View

Usare `view` quando cambia la rappresentazione dei dati o del contenuto.

- `Grid.layout` → `Grid.view`
- `GridArray.layout` → `GridArray.view`
- `GridDB.layout` → `GridDB.view`
- `AssistantAI.viewMode` → `AssistantAI.view`

Valori attesi:
- `table | gallery`
- `list | carousel`

#### 2. Appearance

Usare `appearance` quando cambia il guscio visuale del componente.

- `Form.aspect` → `Form.appearance`
- `AuthButton.aspect` → `AuthButton.appearance`

Valori attesi:
- `card | plain`
- `button | avatar`

Nota: dentro questa CR il valore `empty` del Form deve essere rivalutato e, se confermato ambiguo, sostituito con `plain`.

#### 3. Layout

Usare `layout` solo quando cambia la disposizione spaziale interna.

Confermati:
- `Repeat.layout`
- `docs-kit` playground `layout: 'split' | 'stacked'`

#### 4. Mode

Usare `mode` solo quando cambia il comportamento operativo.

Confermati:
- `Prompt.mode`
- `Theme.mode`

Da rinominare:
- Rimuovere la vecchia semantica `mode` dal campo immagine legacy

#### 5. Variant / Position / Size

Confermati:
- `ActionButton.variant`
- `LoadingButton.variant`
- `Modal.position`
- `Modal.size`

### Scope

**Incluso:**
- Aggiornare i public props name nei componenti framework coinvolti
- Aggiornare tipi TypeScript, export pubblici e docs inline
- Aggiornare tutte le pagine showcase e playground
- Aggiornare `CLAUDE.md` con la tassonomia ufficiale
- Aggiornare docs di riferimento e pattern docs
- Aggiornare test unit/component
- Aggiornare `CHANGELOG.md` con breaking changes espliciti

**Escluso:**
- Alias backward compatibility
- Warning di deprecazione
- Layer di compatibilità in runtime
- Codemod automatico per i consumer esterni

### File / aree coinvolte

- `src/components/widgets/Grid.tsx`
- `src/components/widgets/grid-core/*`
- `src/components/widgets/Form.tsx`
- `src/auth.tsx`
- `src/components/ui/fields/ImageField.tsx`
- `src/components/ui/fields/AssistantAI.tsx`
- `src/components/widgets/Prompt.tsx` (solo verifica semantica, non necessariamente rename)
- `clients/showcase/src/pages/components/*`
- `docs/*`
- `CLAUDE.md`

### Checklist (verificato al 2026-07-09)

- [x] Formalizzare il vocabolario in `CLAUDE.md`
- [x] Rinominare `Grid.layout` in `Grid.view` — prop `view` attiva su GridCore
- [x] Rinominare `GridArray.layout` in `GridArray.view`
- [x] Rinominare `GridDB.layout` in `GridDB.view`
- [ ] Rinominare `AssistantAI.viewMode` in `AssistantAI.view` — AssistantAI rimosso (dead code)
- [x] Rinominare `Form.aspect` in `Form.appearance` — prop `appearance` attiva su Form
- [ ] Rinominare `AuthButton.aspect` in `AuthButton.appearance` — ancora `aspect` in `src/auth.tsx:209`
- [ ] Rinominare type `GridLayout` → `GridView` — ancora `GridLayout` in `grid-core/types.ts:6`
- [x] Chiudere definitivamente il debito storico del vecchio campo immagine
- [ ] Valutare e normalizzare i valori `empty` → `plain` dove opportuno
- [x] Verificare che `Repeat.layout`, `Prompt.mode`, `variant`, `position`, `size` restino semanticamente coerenti
- [x] Aggiornare showcase, prop docs e preset playground
- [x] Aggiornare test
- [x] Aggiornare `CHANGELOG.md`
- [x] `npm run build` e `cd clients/showcase && npm run build` passano

**Residuo CR-038:** `AuthButton.aspect` → `appearance` + type `GridLayout` → `GridView` (rinominare nei file che lo referenziano). Da fare in CR separata.

---

## CR-051 — WorkflowAI: orchestrazione pipeline di prompt

**Stato:** ⬜ todo (prima era CR-039, rinumerato per conflitto)
**Dipende da:** CR-039
**Stima:** 3-4 settimane

### Motivazione

Pipeline dichiarativa multi-step per orchestrazione di prompt AI. Consente di comporre sequenze di prompt con dipendenze, trasformazioni e branching.

### Nota

Questa CR era originariamente numerata CR-039, ma è stata rinumerata a CR-051 perché CR-039 era già assegnato a "Firebase SDK compat → modular v9+" (✅ done).

---

## CR-039 — Firebase SDK compat → modular v9+

**Stato:** ✅ done  
**Branch:** `main`  
**Priorità:** Alta  
**Dipende da:** CR-002, CR-023  
**Prerequisito di:** CR-033 (Firestore non ha API compat), CR-034, CR-036  
**Stima:** 2–3 giorni  
**Breaking change:** No (API pubblica invariata, cambia solo l'implementazione interna)

### Motivazione

Il framework usa `firebase/compat` — il wrapper di compatibilità che emula l'API di Firebase v8. Google lo ha introdotto come ponte di migrazione temporaneo, non come API definitiva. Ha due problemi concreti:

1. **Bundle size**: `firebase/compat` non è tree-shakeable. Importare `firebase/compat/database` carica l'intero sottomodulo, anche le parti non usate. Il modular SDK v9+ è progettato per il tree-shaking: il bundler include solo le funzioni effettivamente importate. Riduzione attesa: 40–60% del peso Firebase nel bundle.

2. **Blocco architetturale**: FirestoreDataProvider (CR-033) usa solo l'SDK modular — non esiste un compat layer per Firestore. Finché `firebase-init.ts` usa `firebase/compat`, integrare Firestore richiede di gestire due SDK paralleli nello stesso progetto, con due `firebase.app()` concorrenti.

3. **Accoppiamento strutturale**: il listener `onConfigChange` è attualmente a livello di modulo in `firebase.ts` (data) e `firebase.ts` (storage). Questo significa che entrambi i moduli si attivano non appena vengono importati — anche se nessun provider Firebase è configurato come servizio. La migrazione al modular SDK è l'occasione giusta per spostare il listener a livello di istanza (costruttore della classe), eliminando il side effect all'import.

### Scope

**Incluso:**

- Rimuovere `firebase/compat` da tutti i file Firebase del framework.
- Riscrivere `src/providers/firebase-init.ts` con l'SDK modular (`initializeApp`, `getApp`, `deleteApp` da `firebase/app`).
- Riscrivere `src/providers/data/firebase.ts` con l'SDK modular (`getDatabase`, `ref`, `get`, `set`, `update`, `remove`, `onValue`, `query`, `orderByChild`, `equalTo` da `firebase/database`).
- Riscrivere `src/providers/storage/firebase.ts` con l'SDK modular (`getStorage`, `ref`, `uploadString`, `getDownloadURL`, `deleteObject` da `firebase/storage`).
- Spostare il listener `onConfigChange` dal livello di modulo al costruttore della classe (`FirebaseDataProvider`, `FirebaseStorageProvider`) con guard statico per evitare registrazioni duplicate.
- Aggiornare `GoogleAuthProvider` / `firebase-init.ts` per usare `getAuth` modular dove necessario (già parzialmente fatto).
- Verificare che il bundle finale sia più leggero con `vite-bundle-visualizer` o `rollup-plugin-visualizer`.

**Escluso:**

- FirestoreDataProvider (CR-033) — CR separata che dipende da questa.
- Migrazione del Firebase SDK nel consumer (showcase, template) — usano la libreria come black box.
- Firebase Admin SDK (usato solo lato server in GmailEmailProvider, non tocca il bundle client).

### Mapping API — compat → modular

| Compat | Modular |
|--------|---------|
| `import firebase from 'firebase/compat/app'` | `import { initializeApp, getApp, deleteApp } from 'firebase/app'` |
| `import 'firebase/compat/database'` | `import { getDatabase, ref, ... } from 'firebase/database'` |
| `import 'firebase/compat/storage'` | `import { getStorage, ref, ... } from 'firebase/storage'` |
| `firebase.initializeApp(config)` | `initializeApp(config)` |
| `firebase.apps.length` | `getApps().length` |
| `firebase.app()` | `getApp()` |
| `firebase.app().delete()` | `deleteApp(getApp())` |
| `firebase.app().database()` | `getDatabase()` |
| `db.ref('/path')` | `ref(db, '/path')` |
| `dbRef.once('value')` | `get(dbRef)` |
| `dbRef.set(data)` | `set(dbRef, data)` |
| `dbRef.update(data)` | `update(dbRef, data)` |
| `dbRef.remove()` | `remove(dbRef)` |
| `dbRef.on('value', cb)` | `onValue(dbRef, cb)` → ritorna unsubscribe |
| `firebase.app().storage()` | `getStorage()` |
| `storage.ref('/path')` | `storageRef(storage, '/path')` |
| `ref.putString(data, 'data_url')` | `uploadString(ref, data, 'data_url')` |
| `ref.getDownloadURL()` | `getDownloadURL(ref)` |
| `ref.delete()` | `deleteObject(ref)` |

### Fix accoppiamento modulo (da fare in questa CR)

```ts
// PRIMA — listener a livello di modulo (si attiva all'import)
let databaseInstance: Database;
if (typeof onConfigChange === 'function') {
    onConfigChange((newConfig: Config) => {
        if (newConfig.firebase) init(newConfig.firebase);
    });
}

// DOPO — listener a livello di istanza (si attiva solo quando il provider è creato)
export class FirebaseDataProvider implements DataProviderAdapter {
    private static listenerRegistered = false;

    constructor() {
        if (!FirebaseDataProvider.listenerRegistered) {
            FirebaseDataProvider.listenerRegistered = true;
            onConfigChange((newConfig: Config) => {
                if (newConfig.firebase) init(newConfig.firebase);
            });
        }
    }
}
```

### Criteri di accettazione

- [x] Nessun import `firebase/compat` rimasto nei file del framework.
- [x] `FirebaseDataProvider` funziona: read, set, update, remove, useListener, count, setChunks.
- [x] `FirebaseStorageProvider` funziona: upload, getURL, download, delete.
- [x] `firebase-init.ts` usa solo API modular (`initializeApp`, `getApp`, `deleteApp`, `getApps`).
- [x] Il listener `onConfigChange` è nel costruttore della classe, non a livello di modulo.
- [x] Nessun errore Firebase a console in app senza auth configurato.
- [x] Bundle JS del framework ridotto (verificato con visualizer) — Firebase nel bundle showcase: 770 KB con modular (era ~1.300-1.500 KB con compat). tui-image-editor (1.985 KB) e lucide-react (943 KB) sono i prossimi candidati a ottimizzazione (P3.3).
- [x] TypeScript strict: nessun errore `tsc --noEmit`.
- [x] `npm run test` passa (198 test pass, 0 regressioni).
- [x] `npm run build` passa.

---

## CR-039 — WorkflowAI: orchestrazione pipeline di prompt

**Stato:** ⬜ todo
**Priorità:** P1 — differenziatore chiave vs competitor
**Dipendenze:** Prompt.tsx (usa `runPrompt`), FormContext, `useAIProvider`

### Motivazione

`AssistantAI` (rimosso in questa CR) era un prototipo accoppiato al workflow blog con tipi hardcoded (`{ Title } | { Description } | { outline }`), `FormEnhancer` legacy e `console.log` in produzione. Il concetto sottostante — orchestrare N prompt in sequenza dove l'output di uno alimenta il successivo — è genuinamente utile e mancante nel framework.

`Prompt` (il componente attuale) è un field AI-native per singola esecuzione. Non copre pipeline multi-step né la UX "genera N varianti → utente sceglie una".

### Obiettivo

`WorkflowAI` è un componente che dichiara una pipeline di step, ognuno dei quali è un prompt eseguibile. L'output di ogni step può alimentare i successivi. L'utente può selezionare tra varianti generate o accettarle automaticamente.

### API proposta

```tsx
<WorkflowAI
    steps={[
        {
            id: "title",
            label: "Genera titolo",
            prompt: "Scrivi 3 titoli per un articolo su: {topic}",
            variants: 3,         // genera N varianti da mostrare
            pick: "one",         // utente sceglie tra le varianti
            output: "string",
        },
        {
            id: "outline",
            label: "Genera struttura",
            prompt: "Crea un outline per l'articolo: {title}",
            pick: "auto",        // accetta automaticamente la prima risposta
            output: "array",     // schema: array di { headline, subheadings }
        },
        {
            id: "section",
            label: "Scrivi sezione",
            prompt: "Scrivi la sezione '{outline[0].headline}' in tono {voice}",
            pick: "one",
            output: "string",
        }
    ]}
    variables={{ topic: record.topic, voice: "professionale" }}
    model="anthropic/claude-sonnet-4-6"
    onComplete={(results) => {
        // results: { title: string, outline: array, section: string }
        handleChange({ target: { name, value: results } });
    }}
/>
```

### Prop

| Prop | Tipo | Descrizione |
|------|------|-------------|
| `steps` | `WorkflowStep[]` | Definizione pipeline in ordine |
| `variables` | `Record<string, any>` | Variabili di interpolazione disponibili in tutti i prompt |
| `model` | `string` | Model ref opzionale (default: provider default) |
| `temperature` | `number` | Default 0.7 |
| `onComplete` | `(results: Record<string, any>) => void` | Callback finale con tutti gli output |
| `onStepComplete` | `(id: string, value: any) => void` | Callback per ogni step completato |
| `autoRun` | `boolean` | Avvia automaticamente il primo step |

### WorkflowStep

```ts
interface WorkflowStep {
    id: string;
    label: string;
    prompt: string;               // template con {variabile} e {stepId} per output precedenti
    pick: "one" | "auto";         // "one" = UX selezione; "auto" = accetta prima risposta
    variants?: number;            // numero di varianti da generare (default 1, max 5)
    output: "string" | "array" | "object";
    schema?: Record<string, any>; // JSON schema opzionale per validare l'output AI
}
```

### Comportamento

- I `{placeholder}` nel prompt vengono interpolati con `variables` + output degli step precedenti (referenziati per `id`)
- `pick: "one"` mostra le varianti come lista selezionabile; scelto un elemento si passa allo step successivo
- `pick: "auto"` esegue e passa allo step successivo senza interazione utente
- Ogni step ha un pulsante "Rigenera" per ri-eseguire senza perdere il progresso degli step successivi
- Lo stato dell'intera pipeline (`{ stepId: value }`) è serializzabile e può essere salvato su Form
- Usa `runPrompt` da `Prompt.tsx` — nessuna logica AI duplicata
- Integrazione con `FormContext` tramite `useFormContext`, non `FormEnhancer`
- Nessun tipo hardcoded: output generico validato da schema opzionale

### File da creare

- `src/components/widgets/WorkflowAI.tsx` — componente principale
- `src/components/widgets/workflow-ai/WorkflowStep.tsx` — singolo step con varianti
- `src/components/widgets/workflow-ai/types.ts` — tipi pubblici
- `clients/showcase/src/pages/components/WorkflowAIPage.tsx` — pagina showcase
- `tests/unit/components/WorkflowAI.test.tsx` — test unitari

### Criteri di accettazione

- [ ] Pipeline di 3+ step funzionante end-to-end con provider reale
- [ ] Interpolazione `{variabile}` e `{stepId}` funzionante
- [ ] `pick: "one"` mostra varianti selezionabili
- [ ] `pick: "auto"` esegue senza interazione
- [ ] Pulsante "Rigenera" per ogni step
- [ ] `onComplete` riceve tutti gli output tipizzati
- [ ] Integrazione con `Form` (salvataggio stato pipeline)
- [ ] Nessun uso di `FormEnhancer` o `cloneElement` ricorsivo
- [ ] TypeScript strict: nessun errore `tsc --noEmit`
- [ ] Test unitari: step rendering, interpolazione, pick modes
- [ ] Showcase page con esempio blog (title → outline → section)

---

## CR-041 — SeoEnhancer: filtro SEO tecnica su HTML generato (proposta)

**Stato:** ⬜ proposta
**Priorità:** P2 — feature parity / differenziatore AI-assisted
**Dipendenze:** `Head.tsx` (meta tags), `providers/ai/` (analisi opzionale), `MarkdownReader` (report)

### Motivazione

Il framework genera pagine dinamicamente ma non ha un layer che ottimizzi l'HTML prodotto dal punto di vista della SEO tecnica. Oggi le funzioni `getKeywordIdeas` e `getGoogleTrendsData` esistono in `providers/seo/google/` ma non sono collegate a nessun componente che agisca sull'output HTML. `seo.ts` era il wrapper — rimosso come dead code — ma l'idea di avere un punto di applicazione SEO rimane valida e va realizzata correttamente.

### Idea

`SeoEnhancer` è un filtro/componente che prende HTML generato per una pagina, applica automaticamente le ottimizzazioni SEO tecniche che può fare da solo, e restituisce:
1. **HTML migliorato** — con le correzioni già applicate inline
2. **Report strutturato** — cosa ha applicato automaticamente + lista di suggerimenti che richiedono intervento umano o dati esterni

### Utilizzo previsto

```tsx
import { SeoEnhancer } from '@llmnative/react'

// Wrapper su una pagina esistente
<SeoEnhancer
  html={generatedHtml}
  meta={{ title: "Titolo pagina", description: "...", keywords: ["react", "framework"] }}
  onReport={(report) => console.log(report)}  // riceve il report strutturato
>
  {/* oppure children come alternativa a html prop */}
  <MyPageContent />
</SeoEnhancer>

// Uso imperativo (per SSR o pipeline AI)
const { html, report } = await SeoEnhancer.process(rawHtml, meta)
```

### Ottimizzazioni automatiche (applicate dal tool)

| Categoria | Cosa fa |
|-----------|---------|
| **Meta tags** | Aggiunge/completa `<title>`, `<meta description>`, `<meta robots>`, `canonical` |
| **Open Graph** | Genera `og:title`, `og:description`, `og:image` se assenti |
| **Heading structure** | Verifica che esista un `<h1>` unico, warn se mancante |
| **Alt text** | Segnala `<img>` senza `alt` (non può inferire il testo, ma lo marca) |
| **Schema.org JSON-LD** | Inietta `WebPage` / `Article` structured data di base |
| **Semantic HTML** | Verifica presenza di `<main>`, `<nav>`, `<footer>` |
| **Lang attribute** | Aggiunge `lang` se assente, basato sul locale corrente |

### Report strutturato

```ts
interface SeoReport {
  applied: SeoAction[]      // ottimizzazioni applicate automaticamente
  suggestions: SeoSuggestion[]  // richiedono dati esterni o intervento umano
  score: number             // 0-100 stima del punteggio SEO
}

interface SeoAction {
  type: string              // es. "meta:description", "schema:webpage"
  description: string       // cosa è stato fatto
  before?: string           // valore originale (se modificato)
  after: string             // valore applicato
}

interface SeoSuggestion {
  priority: 'high' | 'medium' | 'low'
  category: string          // es. "content", "backlinks", "performance"
  message: string           // descrizione del problema
  howToFix?: string         // istruzione per risolverlo
}
```

### Esempio di report

```json
{
  "applied": [
    { "type": "meta:description", "description": "Meta description aggiunta", "after": "Framework React AI-first..." },
    { "type": "schema:webpage", "description": "JSON-LD WebPage iniettato" },
    { "type": "lang", "description": "Attributo lang='it' aggiunto a <html>" }
  ],
  "suggestions": [
    { "priority": "high", "category": "content", "message": "Nessun <h1> trovato nella pagina", "howToFix": "Aggiungi un titolo principale univoco" },
    { "priority": "medium", "category": "content", "message": "3 immagini senza alt text", "howToFix": "Descrivi ogni immagine con testo alternativo significativo" },
    { "priority": "low", "category": "backlinks", "message": "Nessun link interno verso questa pagina rilevato" }
  ],
  "score": 72
}
```

### Integrazione con AI (opzionale)

Se il provider AI è configurato, `SeoEnhancer` può arricchire il report con:
- Suggerimenti di keyword basati sul contenuto della pagina
- Proposta di meta description generata da AI se assente
- Analisi della leggibilità del testo

### File da creare

- `src/components/widgets/SeoEnhancer.tsx` — componente React + logica di processing
- `src/types/Seo.ts` — tipi `SeoReport`, `SeoAction`, `SeoSuggestion`
- `src/libs/seoAnalyzer.ts` — funzioni pure di analisi HTML (zero React, usabili anche lato SSR)
- `src/components/index.ts` — esportare `SeoEnhancer`
- `clients/showcase/src/pages/components/SeoEnhancerPage.tsx` — playground con report visibile

### Criteri di accettazione

- [ ] `SeoEnhancer` accetta `html` prop o `children` e restituisce HTML migliorato
- [ ] Tutte le ottimizzazioni automatiche della tabella sopra sono implementate
- [ ] `onReport` callback riceve un `SeoReport` strutturato dopo ogni processing
- [ ] `SeoEnhancer.process(html, meta)` funziona in contesto non-React (SSR/pipeline)
- [ ] Il report distingue chiaramente "applicato" da "da fare manualmente"
- [ ] Score 0-100 calcolato con pesi documentati
- [ ] Integrazione AI opzionale: meta description generata se assente e provider configurato
- [ ] TypeScript strict: nessun errore `tsc --noEmit`
- [ ] Test unitari: ogni ottimizzazione automatica verificata con HTML di input/output
- [ ] Showcase page con playground: incolla HTML → vedi HTML migliorato + report

---

## CR-040 — SchemaForm: form generation da schema JSON / factory

**Stato:** ⬜ todo
**Priorità:** P1 — differenziatore AI-first
**Dipendenze:** `Component.tsx` (factory registry), `Form.tsx` (FormContext), `Grid.tsx` (inferColumns)

### Motivazione

Il codebase ha già un registry di factory funzionante (`Component.input.*`, `Component.layout.*`) ma non esposto come feature first-class. Un LLM o un backend possono descrivere un form come schema JSON e il framework dovrebbe materializzarlo senza JSX.

Oggi il pattern esiste ma è nascosto, non documentato, non integrato con DataProvider, e non supporta round-trip JSON → Form → JSON.

### Obiettivo

`SchemaForm` è un componente che accetta uno schema JSON e genera un Form completo usando il registry factory esistente. Supporta sia la definizione imperativa (via `Component.input.*`) sia la definizione dichiarativa (JSON puro).

### API proposta

**Imperativa (già funzionante, da esporre):**
```tsx
import { Component, SchemaForm } from '@llmnative/react';

const schema = {
    name:  Component.input.string({ label: "Nome", required: true }),
    email: Component.input.email({ label: "Email" }),
    role:  Component.input.select({
        label: "Ruolo",
        options: [{ label: "Admin", value: "admin" }, { label: "User", value: "user" }],
    }),
    address: {
        city: Component.input.string({ label: "Città" }),
        zip:  Component.input.string({ label: "CAP" }),
    },
};

<SchemaForm
    schema={schema}
    path="/users"
    appearance="card"
    onComplete={async ({ action }) => { if (action === 'save') navigate('/users'); }}
/>
```

**Dichiarativa (JSON puro — per AI e backend):**
```tsx
const jsonSchema = {
    name:  { type: "string",  label: "Nome", required: true },
    email: { type: "email",   label: "Email" },
    role:  { type: "select",  label: "Ruolo", options: [...] },
    photo: { type: "uploadImage", label: "Foto" },
};

<SchemaForm
    schema={jsonSchema}
    path="/users"
/>
```

### Tipi supportati nello schema JSON

Tutti i tipi del registry `Component.input.*`:
`string`, `number`, `email`, `password`, `color`, `date`, `time`, `datetime`, `week`, `month`, `textarea`, `checkbox`, `switch`, `select`, `autocomplete`, `checklist`, `uploadImage`, `uploadDocument`, `prompt`, `imageField`

### Integrazione Grid

Grid già usa `inferColumns` per derivare colonne da un Form JSX. Con SchemaForm, Grid può derivare colonne direttamente dallo schema:

```tsx
<Grid
    path="/users"
    schema={jsonSchema}   // → genera sia le colonne che il form modale CRUD
/>
```

### Integrazione AI

Un LLM può generare uno schema JSON descrivendo i campi:
```ts
const schema = await AI.json(
    "Genera uno schema form per registrare un prodotto e-commerce con nome, prezzo, categoria e immagine"
);
// → { name: { type: "string" }, price: { type: "number" }, ... }

<SchemaForm schema={schema} path="/products" />
```

### File da creare / modificare

- `src/components/widgets/SchemaForm.tsx` — componente principale
- `src/types/Schema.ts` — tipo `JsonFieldSchema` e `SchemaModel`
- `src/components/Component.tsx` — aggiungere `Component.fromJson(schema)` per convertire JSON → ModelProps
- `src/components/index.ts` — esportare `SchemaForm`
- `src/components/widgets/Grid.tsx` — aggiungere prop `schema` come alternativa a `columns` + `form`
- `clients/showcase/src/pages/components/SchemaFormPage.tsx` — pagina showcase
- `tests/unit/components/SchemaForm.test.tsx` — test unitari

### Criteri di accettazione

- [ ] `SchemaForm` con schema imperativo (`Component.input.*`) genera un Form funzionante
- [ ] `SchemaForm` con schema JSON puro (`{ type: "string" }`) genera un Form funzionante
- [ ] Campi annidati (oggetti) supportati
- [ ] Integrazione con `path` DataProvider (load + save)
- [ ] `Grid` con `schema` prop genera colonne + form CRUD automaticamente
- [ ] `Component.fromJson(schema)` converte JSON → ModelProps
- [ ] TypeScript strict: nessun errore `tsc --noEmit`
- [ ] Test unitari: rendering per ogni tipo, nested fields, round-trip JSON
- [ ] Showcase page con esempio generato da AI

---

## CR-042 — TypeScript no-any: eliminazione di tutti gli usi di `any`

**Stato:** 🔄 in progress (fase 1 ✅ + fase 2 ✅, fase 3 residua)
**Priorità:** Alta
**Dipende da:** CR-003 (TypeScript strict ✅)
**Motivazione:** `any` disabilita completamente il type checker per la variabile in cui è usato, annullando il valore di TypeScript strict. Un codebase AI-first deve essere completamente tipizzato: i tool di generazione del codice (LLM) leggono i tipi per capire le API. Un `any` è segnale che il contratto non è definito.

### Stato audit aggiornato (2026-06-08)

| Fase | Count iniziale | Count residuo | Stato |
|------|---------------|---------------|-------|
| **Fase 1** — fix facili (type guard, catch, cast) | ~25 | 0 | ✅ |
| **Fase 2** — refactor strutturale (FieldValue, propagazioni) | ~80 | ~10 cast giustificati | ✅ |
| **Fase 3** — breaking change o limiti librerie esterne | ~109 | ~91 | 🔄 (vedi sotto) |
| **Totale** | **214** | **101** | — |

### Fase 1 — Completata (2026-06-07)

Fix applicati senza rischio di regressione:

| File | Fix |
|------|-----|
| `libs/utils.ts` | `isEmpty(data: any)` → `unknown`; `arraysEqual(a: any[], b: any[])` → `unknown[]`; `smartTypeCast(value: any)` → `unknown` |
| `components/Component.tsx` | `isFieldAdapter`, `isComponentBlock`, `isNestedModel` type guards: `(obj: any)` → `(obj: unknown)` con body adeguato |
| `components/blocks/Dropdown.tsx` | `isDropdownToggler(button: any)` → `(button: unknown)` |
| `components/ErrorBoundary.tsx` | `(import.meta as any).env` → cast tipizzato `{ env?: { DEV?: boolean } }` |
| `providers/data/firebase.ts` | `handleError(error: any)` → `error: unknown` + `String(error)` |
| `providers/data/firestore.ts` | `handleError(error: any)` → `error: unknown` + `String(error)` |
| `providers/data/supabase.ts` | `handleError(error: any)` → `error: unknown` + `instanceof Error ? .message : String()` |
| `providers/firebase-init.ts` | `catch (error: any)` → `unknown` + `instanceof Error` check |
| `providers/storage/firebase.ts` | 3× `catch (error: any)` → `unknown` + duck-type code check `(error as { code?: string }).code` |

### Fase 2 — Completata (2026-06-08)

**Root change:** `FieldValue` type introdotta e esportata da `DataProvider.ts`:
```ts
export type FieldValue = string | number | boolean | null | undefined | Record<string, unknown> | unknown[];
type FieldMap = Record<string, FieldValue>;   // era Record<string, any>
export type RecordProps = FieldMap & { _key?: string; _index?: number };
```

`FieldValue` esportata anche da `src/index.ts` come parte dell'API pubblica.

Propagazioni risolte nei 9 file che emettevano errori `tsc`:

| File | Fix |
|------|-----|
| `components/ui/fields/Select.tsx` | `getOptionsDB` semplificato: rimossa chiamata ridondante `normalizeOption(db.fieldMap)` (era no-op che causava type error); `interface Option extends RecordProps` mantenuta |
| `components/ui/fields/Upload.tsx` | Import `RecordProps` aggiunto; display rows con JSX → `as unknown as RecordProps[]`; onClick → `as unknown as FileProps` |
| `components/ui/Table.tsx` | `rawVal = item[key]` narrowato a `Record<string, unknown>` prima di accedere `.prompt`/`.value`; return → `as React.ReactNode` |
| `components/widgets/Form.tsx` | `import FieldValue` aggiunto; reduce tipizzato `<FieldValue \| undefined>` con gestione separata array index (fix bug latente su path `tasks.1.title`); children arg → `as unknown as FormTree` |
| `components/widgets/grid-core/utils.ts` | `displayRecord: RecordProps` → `Record<string, unknown>` (display records portano ReactNode, non FieldValue) |
| `components/widgets/Prompt.tsx` | `PromptConfig = Partial<PromptOptions> & { enabled?: boolean }` definita; `value?` in entrambe le interface → `RecordProps & { prompt?: PromptConfig }`; `isPromptEnabled` terzo param `RecordProps` → `unknown`; `runPrompt` call → `as PromptOptions` |
| `libs/utils.ts` | `cleanRecord` in loop array e branch object → cast `as RecordProps` |
| `pages/Users.tsx` | `record.email.replace(...)` → template literal `` `${record.email ?? ''}` `` (evita conflitto con componente `String` importato) |

**Risultato:** `tsc --noEmit` 0 errori · `vitest run` 377/377 · nessuna regressione.

### Fase 3 — Residua (breaking change o limiti librerie esterne)

I 101 `any` residui rientrano in queste categorie. **Non fixare senza una CR dedicata.**

| Categoria | Esempi | Motivo del blocco |
|-----------|--------|------------------|
| Contratti pubblici API | `DataProviderAdapter.read(): Promise<any>` | Breaking change per tutti i consumer |
| Form event types | `ChangeHandler = React.ChangeEvent<any>` | Il tipo del change event dipende dall'elemento HTML |
| Prop polimorfiche | `defaultValue?: any`, `value?: any` in FormFieldProps | Valori di campo sono polimorfici per design — richiederebbe generics |
| Firebase RTDB query builder | `as any` (10×) | SDK Firebase v9 non espone tipi intermedi dei query builder |
| Supabase query builder | `applyWhere/applyOrder(query: any)` | Fluent builder non è tipizzato in modo componibile |
| Dropbox API | `[key: string]: any` in interfacce risposta | Schema aperto da API esterna |
| Comparison utils | `getEntryValue`, `compareValues`, `matchWhere` | Operano su valori arbitrari — `unknown` richiederebbe narrowing ovunque |
| Callback generici | `validator?: (value: any)`, `onClick?: (e: any)` | Richiederebbe generics sull'intera catena di componenti |
| Librerie di terze parti senza tipi | ImageEditor fabric, PrismJS | Tipi non disponibili a compile time |

### Regola per il futuro

Vedi sezione "Regola no-any" in `CLAUDE.md`. **Da applicare da subito a tutto il codice nuovo.**

### Criteri di accettazione

- [x] `FieldValue` type introdotta in `DataProvider.ts`
- [x] `FieldMap = Record<string, FieldValue>` (era `Record<string, any>`)
- [x] `FieldValue` esportata da `src/index.ts`
- [x] Tutte le propagazioni risolte — `tsc --noEmit` zero errori
- [x] `vitest run` — 377/377 test pass, zero regressioni
- [x] Occorrenze `any` ridotte: 214 → 101
- [ ] Fase 3: ridurre ulteriormente con CR dedicata (generics, API breaking change)

## CR-043 — Token Benchmark page nel showcase

### Obiettivo

Dimostrare il vantaggio principale del framework — **riduzione del numero di token AI** necessari per descrivere la stessa UI — con confronti side-by-side reali e misurabili.

### Razionale

`@llmnative/react` è un framework AI-first: il suo value prop primario è che un agente AI può generare una UI complessa scrivendo una quantità di codice drasticamente inferiore rispetto a React puro + Firebase/Supabase. Questa pagina rende il vantaggio concreto e verificabile.

### Implementazione

**File creato:** `clients/showcase/src/pages/BenchmarkPage.tsx`

Quattro scenari reali con codice compilabile:

| Scenario | @llmnative/react | React + Firebase | Risparmio |
|----------|-----------------|-----------------|-----------|
| Grid CRUD (realtime + paginazione) | ~12 token | ~120 token | ~90% |
| Form con validazione + load/save | ~17 token | ~85 token | ~80% |
| Switch data backend (mock → Firebase → Supabase) | 1 riga config | migrazione per-component | n/d |
| Google Auth + protected route | ~10 token | ~70 token | ~86% |

**Metodologia token:** `⌈chars / 4⌉` — approssimazione standard GPT (1 token ≈ 4 caratteri). Indicatore relativo, non conta esatta.

**Summary bar:** totale aggregato across tutti gli scenari.

**"Why it matters" section:** tre colonne — velocità, costo, affidabilità.

**Navigazione:** link `Benchmark` aggiunto al top nav del showcase (`Topbar.tsx`) e rotta `/benchmark` registrata in `menu.ts`.

### Criteri di accettazione

- [x] Pagina `/benchmark` visibile nel top nav del showcase
- [x] 4 scenari con codice framework + vanilla side-by-side
- [x] Token counts calcolati client-side (`⌈chars / 4⌉`)
- [x] Summary bar con totale aggregato
- [x] TypeScript strict — `tsc --noEmit` zero errori
- [x] Build ok

---

## CR-044 — Showcase pagine mancanti (Label, UploadCSV, Crop, Command)

**Stato:** ✅ done
**Priorità:** Bassa
**Dipende da:** CR-007
**Stima:** 2-3 giorni
**Breaking change:** No

### Motivazione

L'audit completo dello showcase (`docs/SHOWCASE_AUDIT.md`) ha rivelato 4 componenti source che non hanno alcuna pagina showcase:

| Source | Componenti esportati |
|--------|---------------------|
| `src/components/ui/fields/Input.tsx` (linea 396) | **Label** — componente label standalone già usato internamente |
| `src/components/ui/fields/UploadCSV.tsx` | **UploadCSV** — componente per parsing/import CSV via Upload |
| `src/components/ui/fields/Crop.tsx` | **CropImage**, **FileNameEditor** — utility di crop/rename usate internamente da Upload |
| `src/components/ui/fields/Command.tsx` | **Command** — slash-command textarea con trigger, context e suggestion menu |

Senza showcase page:
- I componenti sono invisibili agli utenti del framework
- L'AI non ha documentazione interattiva su cui basarsi
- Eventuali regressioni non sono verificabili visivamente

### Scope

Per ogni componente mancante:

1. **Label** (`src/components/ui/fields/Input.tsx:396`)
   - Creare `clients/showcase/src/pages/components/LabelPage.tsx`
   - PropDocsTable: `children`, `className`, `wrapClass`, `required`
   - 1-2 sezioni dimostrative (label base, required indicator)

2. **UploadCSV** (`src/components/ui/fields/UploadCSV.tsx`)
   - Creare `clients/showcase/src/pages/components/UploadCSVPage.tsx`
   - PropDocsTable: `name`, `label`, `required`, `normalizeKeys`, `removeEmptyFields`, `onDataLoaded`, `onParseField`, `feedback`, UIProps
   - 1-2 sezioni (base CSV import, normalize keys)

3. **Crop** (`src/components/ui/fields/Crop.tsx`)
   - Creare `clients/showcase/src/pages/components/CropPage.tsx`
   - Documentare `CropImage` e `FileNameEditor`
   - PropDocsTable per ogni variante
   - 1-2 sezioni

4. **Command** — `Command.tsx` è stato **rimosso** da CR-025 (commit `df7d4a6`). Sostituito da `ContextMenu` con trigger character custom. Nessuna pagina showcase necessaria.

5. **Menu + routing**
   - Aggiungere voci al menu dello showcase (`src/conf/menu.ts` o equivalente)
   - Registrare route in `App.tsx`

### Escluso

- Refactor dei componenti source stessi (CR separata)
- Modifiche al comportamento runtime di Label/UploadCSV/Crop/Command

### Checklist

- [ ] Creare `LabelPage.tsx`
- [ ] Creare `UploadCSVPage.tsx`
- [ ] Creare `CropPage.tsx` (CropImage + FileNameEditor)
- [ ] Creare `CommandPage.tsx`
- [ ] Registrare menu + route per ogni nuova pagina
- [ ] Verificare navigazione funzionante nello showcase
- [ ] `tsc --noEmit` zero errori
- [ ] build ok

---

## CR-052 — CredentialsAdapter e GoogleServiceAccountProvider

**Stato:** ✅ done  
**Branch:** `main`  
**Priorità:** Media  
**Dipende da:** CR-002  
**Breaking change:** No

### Implementazione

- `src/providers/credentials/CredentialsAdapter.ts` — contratto `CredentialsAdapter` con metodo `getToken(scope?)`
- `src/providers/credentials/google/GoogleServiceAccountProvider.ts` — implementazione Web Crypto JWT, browser-safe, scoped Google API tokens
- Driver `googleServiceAccount` registrato in manifest
- Test: `tests/unit/providers/GoogleServiceAccountProvider.test.ts` (8 test)

---

## CR-045 — AI Adoption: piano di distribuzione e visibilità

**Stato:** ⬜ todo
**Priorità:** Alta
**Dipende da:** CR-001 (AI_REFERENCE), CR-016 (showcase + benchmark)
**Stima:** 2-3 settimane
**Breaking change:** No

### Motivazione

`@llmnative/react` è un framework AI-first, ma oggi un AI (Claude, GPT, Copilot, Cursor) che non ha `AI_REFERENCE.md` in contesto non sa nulla del framework. Inoltre non esiste presenza esterna — articoli, community, registry — che faccia conoscere il framework a sviluppatori e AI. Senza distribuzione e visibilità, il framework resta invisibile.

### Macro-aree

#### A — Distribuzione AI (training data + discovery)

Obiettivo: rendere il framework "conosciuto" dagli AI anche senza contesto esplicito.

1. **Pubblicare `AI_REFERENCE.md` su npm**
   - Inserirlo nel pacchetto pubblicato (`docs/AI_REFERENCE.md`)
   - Alcuni AI (es. Copilot, Cursor) scansionano `node_modules` e leggono i file `.md` dei pacchetti installati
   - Un AI che trova `@llmnative/react` in `package.json` potrà rispondere sulle API

2. **Generare `CLAUDE.md` / `.cursorrules` nello scaffold**
   - `npx @llmnative/react create` genera anche `CLAUDE.md` nella root del progetto
   - Contiene: pattern principali, esempi Grid/Form, regole naming, link a docs
   - Ogni AI (Claude Code, Cursor, Copilot) che apre il progetto lo legge automaticamente
   - File: `bin/templates/CLAUDE.md.hbs`

3. **Registrare il framework su registry AI**
   - **Smithery** (https://smithery.ai) — registry MCP server per AI
   - **OpenAI GPTs Knowledge Retrieval** — caricare AI_REFERENCE.md come knowledge base pubblica
   - **Anthropic Docs** (https://docs.anthropic.com/en/docs/agents-and-tools/claude-code/overview) — documentatione framework per Claude Code
   - **OpenCode Agents / Skills** — creare uno skill ufficiale @llmnative/react

4. **System prompt pre-confezionato**
   - `PROMPT_TEMPLATE.md` già esiste
   - Aggiungere `npx @llmnative/react ai-prompt` che stampa il prompt in console
   - Aggiungere `.aiprompt` nella root del progetto scaffoldato

#### B — Articoli tecnici (pubblicazione)

Obiettivo: far conoscere il framework alla comunità developer tramite contenuti autorevoli.

1. **Temi articoli** (5 pezzi chiave):
   - *"AI-first React: how we built a framework that cuts AI token consumption by 80%"* — narrativa principale, benchmark, perché è diverso
   - *"Ports & Adapters in the browser: Firebase, Supabase, Mock with one line of config"* — pattern architetturale, provider matrix
   - *"SchemaForm: generating forms from JSON schema with AI"* — quando CR-040 sarà implementata
   - *"From prototype to production: scaffolding AI-friendly React apps"* — CLI, scaffold, developer experience
   - *"How we eliminated 95% of `any` from a TypeScript framework"* — CR-042, qualità codice, TypeScript strict

2. **Piattaforme autorevoli dove pubblicare:**

| Piattaforma | Tipo | Pubblico | Note |
|-------------|------|----------|------|
| **dev.to** | Blog dev | 3M+ mese | Ottimo per "how we built X". Syndication automatica. |
| **Medium / JavaScript in Plain English** | Blog tech | 100M+ mese | Buon reach, ma meno tecnico. |
| **Hacker News** | Community | 10M+ mese | Serve un titolo che spacca. Il benchmark post potrebbe funzionare. |
| **FreeCodeCamp News** | Blog dev | 10M+ mese | Guest post. Richiede pitch editoriale. |
| **LogRocket Blog** | Blog React | 500K+ mese | Focus React + performance. Targeting perfetto. |
| **CSS-Tricks** (Almanac) | Blog frontend | 2M+ mese | Approccio più tutorial. |
| **React Newsletter** (react.statuscode, React Digest) | Newsletter | 100K+ | Una menzione nella newsletter = esposizione diretta. |
| **Smashing Magazine** | Magazine web | 1M+ mese | Guest post. Standard alto. |
| **InfoQ** | Magazine eng | 2M+ mese | Focus architetturale (provider pattern, ports & adapters). |
| **ACM Queue** | Magazine acc | 100K+ | Molto selettivo. Solo se c'è un paper. |
| **LinkedIn Engineering Blog** | Aziendale | 50M+ | Solo se pubblicato da un'azienda. Sherpa Advisory Lab qualifica. |
| **Twitter/X** + **Reddit** (r/reactjs, r/typescript, r/webdev) | Social | — | Complementare. Post + discussione. |

3. **Repo GitHub**
   - Aggiungere **README.md** più convincente: benchmark badge, GIF dello showcase, "try it now" button
   - GitHub **Topics** aggiornati: `react`, `typescript`, `ai-framework`, `firebase`, `supabase`, `low-code`, `admin-panel`, `react-admin`
   - GitHub **Pages** (già presente?) o Vercel deploy dello showcase come landing page
   - **Awesome React** list PR — candidarsi per essere aggiunti

#### C — Community

1. **Issue template** per feature request e bug report (già PR template?)
2. **Discussion template** per "show and tell" — progetti fatti con il framework
3. **Esempi reali** — 3-4 progetti esempio in `/examples/` (e-commerce admin, CRM, blog dashboard, inventario)
4. **Contributor guide** (`CONTRIBUTING.md`) — chiara e leggera

### Checklist

**A — Distribuzione AI**
- [ ] Inserire `docs/AI_REFERENCE.md` nel pacchetto npm
- [ ] Generare `CLAUDE.md` nello scaffold (`bin/templates/CLAUDE.md.hbs`)
- [ ] Generare `.cursorrules` o `.aiprompt` nello scaffold
- [ ] Aggiungere `npx @llmnative/react ai-prompt` al CLI
- [ ] Registrare su Smithery / MCP registry
- [ ] Caricare AI_REFERENCE su Anthropic Docs / OpenAI Knowledge Retrieval
- [ ] Creare skill ufficiale per OpenCode

**B — Articoli**
- [ ] Scrivere articolo 1: "AI-first React" (narrativa principale + benchmark)
- [ ] Scrivere articolo 2: "Ports & Adapters in the browser"
- [ ] Scrivere articolo 3: "SchemaForm" (dopo CR-040)
- [ ] Scrivere articolo 4: "Scaffolding AI-friendly React apps"
- [ ] Scrivere articolo 5: "Eliminating 95% of any" (TypeScript quality)
- [ ] Pubblicare su dev.to + cross-post Medium/FreeCodeCamp
- [ ] Postare su Hacker News
- [ ] Inviare a React Newsletter / React Digest
- [ ] Inviare a LogRocket Blog / Smashing Magazine
- [ ] Pitch a InfoQ / LinkedIn Engineering Blog

**C — Repo + Community**
- [ ] Riscrivere README con benchmark badge + showcase GIF
- [ ] Aggiornare GitHub Topics
- [ ] Deployare showcase su Vercel o GitHub Pages come landing page
- [ ] PR su Awesome React
- [ ] Creare CONTRIBUTING.md
- [ ] Aggiungere esempi reali in `/examples/`
- [ ] Template issue/discussion su GitHub

## CR-044 — Showcase: refactor componenti nativi → framework (decisioni aperte)

### Contesto

Audit completato il 2026-06-10: tutti i `<span className="badge ...">` e gli SVG icon inline sono già stati sostituiti con `<Badge>` e `<Icon>` (commit incluso in CR-043).

Restano quattro aree dove la sostituzione richiede una decisione prima di procedere.

---

### Decisione 1 — Buttons nella Topbar

**File:** `clients/showcase/src/components/Topbar.tsx`

**Situazione attuale:** I quattro pulsanti della toolbar (toggle dark mode, palette, GitHub, playground) usano `<button>` native styled manualmente con Tailwind (`w-8 h-8 hover:bg-accent transition-colors`). Il playground button aggiunge testo + icona inline.

**Opzione A — Sostituire con `<ActionButton>`**
I button userebbero il tema attivo. Look leggermente diverso (padding, focus ring, ecc. dal tema). Vantaggio: coerenza automatica con i temi custom.

**Opzione B — Tenere native**
Nessun rischio visivo. Il Topbar è infrastruttura del showcase, non un componente dimostrativo del framework.

**Domanda:** vale la coerenza tematica o il controllo manuale è preferibile per l'infrastruttura?

---

### Decisione 2 — Form controls in `PlaygroundPropControl.tsx`

**File:** `clients/showcase/src/docs-kit/playground/PlaygroundPropControl.tsx`

**Situazione attuale:** I controlli del playground (input text, select, checkbox, textarea) sono native HTML con una classe `BASE_INPUT` condivisa. Funzionano fuori da `<Form>` context.

**Vincolo tecnico:** `Input`, `Select`, `TextArea`, `Checkbox` del framework chiamano `useFormContext` internamente. Non funzionano standalone senza `<Form>`.

**Opzione A — Lasciare native** (stato attuale)
Zero lavoro. Il playground è infrastruttura interna, non documentazione pubblica del framework.

**Opzione B — Creare varianti "standalone"** (es. `Input.Bare`, `Select.Bare`)
Versioni leggere senza form context, solo styling + onChange callback. Riutilizzabili anche fuori dal showcase. Costo: ~1 giornata per estendere i field components.

**Opzione C — Wrappare in `<Form>` headless**
Avvolgere il PlaygroundControls in un Form senza visuale. Più facile ma introduce dipendenze non ovvie.

**Domanda:** ha senso esporre varianti standalone come parte dell'API pubblica del framework, o rimane infrastruttura interna?

---

### Decisione 3 — `<Table>` in `PropDocsTable.tsx`

**File:** `clients/showcase/src/docs-kit/docs/PropDocsTable.tsx`

**Situazione attuale:** La tabella usa HTML nativo con:
- `<colgroup>` con width fissi per 5 colonne
- Group header rows con `colSpan={5}`
- Righe espandibili via `onClick` con animazione `rotate-90`
- Alternate-row tinting calcolato a mano

**Vincolo tecnico:** Il componente `<Table>` del framework è ottimizzato per Grid (lista di record con colonne configurabili). Non supporta nativamente expandable rows né group headers con colSpan.

**Opzione A — Lasciare native** (stato attuale)
PropDocsTable è infrastruttura del showcase, non un caso d'uso pubblico.

**Opzione B — Estendere `<Table>` con `expandableRow` e `groupHeader`**
Aumenta la potenza di Table per casi d'uso avanzati. Costo: ~2 giorni. Diventa una CR separata (es. CR-045).

**Domanda:** vale estendere Table per supportare questo pattern, o rimane infrastruttura interna?

---

### Decisione 4 — Code block in `Section.tsx`

**File:** `clients/showcase/src/docs-kit/page/Section.tsx`

**Situazione attuale:** Il code block usa `<pre><code>` plain, senza syntax highlighting. Ha un copy button custom inline.

**Opzione A — Sostituire con `<Code>`**
Aggiunge syntax highlighting Prism, copy button integrato. Il copy button custom può essere rimosso. Aspetto più ricco.

**Opzione B — Lasciare native**
`<pre><code>` è leggero e non aggiunge Prism bundle a ogni pagina. Il code block della Section è solo per snippet di esempio, non per codice complesso.

**Domanda:** vuoi syntax highlighting nei code block delle pagine componente del showcase?

---

### Criteri di accettazione (da definire dopo le decisioni)

- [ ] Decisione 1 presa e implementata
- [ ] Decisione 2 presa e implementata
- [ ] Decisione 3 presa e implementata
- [ ] Decisione 4 presa e implementata

---

## CR-046 — PromptRun visual redesign — chatbot style

**Stato:** ✅ done
**Priorità:** Alta
**Dipende da:** —

### Motivazione

Il layout attuale di `PromptRun` (Switch toggle + gear + Run button in una bottom bar generica) non comunica chiaramente il modello mentale "scrivi → esegui → vedi risultato". Il pattern visivo dei prodotti AI consumer (Claude, ChatGPT, Gemini) è ormai uno standard de facto: textarea prominente, barra azioni compatta in basso, bottone invio a destra.

### Scope

- Ridisegnare `PromptRun` in `src/components/widgets/Prompt.tsx`:
  - Textarea senza bordo interno, `border-0 shadow-none focus-visible:ring-0`
  - Container esterno con `rounded-xl border border-input shadow-sm focus-within:ring-2 focus-within:ring-ring`
  - Bottom bar: `flex items-center gap-2 px-3 py-2 border-t border-input bg-transparent`
  - Sinistra: toggle "Edit prompt" come piccolo icon-button (matita) invece di Switch + testo
  - Centro: modello selezionato come testo muted cliccabile (apre il settings dropdown)
  - Destra: pulsante Run con `rounded-lg` e variante `primary`, sempre visibile
  - Settings gear spostato accanto al model selector, non nascosto dietro il toggle edit
- `PromptEditor` (EDIT mode): stesso trattamento visivo, Switch abilitazione a destra del label
- Nessun breaking change alle props pubbliche
- Aggiornare il tema `prompt` in `src/Theme.tsx` se necessario

### Architettura visiva target

```
┌─────────────────────────────────────────────────────┐  ← rounded-xl border focus-within:ring
│                                                     │
│  [placeholder / risultato / template]               │  ← textarea borderless, px-4 py-3
│                                                     │
├─────────────────────────────────────────────────────┤  ← border-t
│ [✏]  claude-sonnet-4 ▾  [⚙]       [✨ Run  →]    │  ← h-10 px-3
└─────────────────────────────────────────────────────┘
```

### Checklist

- [x] Ridisegnare `PromptRun` — container, textarea, bottom bar
- [x] Ridisegnare `PromptEditor` — allineamento visivo coerente con Run
- [x] Sostituire Switch "Result/Edit" con icon-button ✏ a sinistra della barra
- [x] Model selector come testo cliccabile (apre dropdown settings)
- [x] Verificare dark mode e tutti i temi (default, flat, cyber)
- [x] Aggiornare showcase `PromptLivePage`, `PromptEditorPage`, `PromptPlainPage`
- [x] Zero breaking change alle props

---

## CR-047 — Prompt extensible toolbar: commands, attachments, actions, statusItems + PromptUtils API

**Stato:** ✅ done
**Priorità:** Alta
**Dipende da:** CR-046

### Motivazione

Il `PromptRun` è usato come input AI in applicazioni reali. Le app hanno bisogno di:
1. **Slash commands** — comandi contestuali che l'utente può invocare digitando `/`
2. **Allegati** — file da includere nel contesto del prompt
3. **Toolbar estensibile** — slot per aggiungere azioni custom (dropdown, pannelli)
4. **Status bar** — informazioni live post-esecuzione (token, contesto, costo)
5. **API pubblica** — funzioni di utilità riutilizzabili fuori dal componente

### API pubblica proposta

```tsx
// Props aggiuntive su Prompt (mode="run")
<Prompt
  mode="run"
  commands={[
    { name: 'translate', description: 'Translate to English', icon: 'languages',
      handler: (currentValue) => `Translate the following to English:\n${currentValue}` },
    { name: 'summarize', description: 'Summarize in 3 bullet points', icon: 'list' },
  ]}
  attachments                   // boolean — abilita il bottone attach (📎)
  actions={[
    { key: 'tokenUsage', icon: 'cpu', label: 'Token usage' },   // built-in named
    { key: 'myPanel', icon: 'chart', label: 'Stats',
      content: <MyStatsPanel /> },                               // custom
  ]}
  statusItems={[
    'tokensIn', 'tokensOut', 'contextPercent',                   // built-in named
    { key: 'cost', render: (stats) => `~$${stats.estimatedCost}` }, // custom
  ]}
/>
```

```ts
// Utility pubblica
import { PromptUtils } from '@llmnative/react'

PromptUtils.countTokens(text: string): number
// stima approssimata chars/4 — compatibile browser senza tiktoken

PromptUtils.contextPercent(tokens: number, modelRef: string): number
// tokens / contextWindow * 100, lookup da getAIModelCatalog

PromptUtils.estimateCost(tokensIn: number, tokensOut: number, modelRef: string): number
// lookup pricing dal catalog (se disponibile), altrimenti NaN

PromptUtils.modelContextWindow(modelRef: string): number | null
// es. 200000 per claude-sonnet-4, null se sconosciuto
```

### Tipi

```ts
type PromptCommand = {
  name: string;
  description?: string;
  icon?: string;
  handler?: (currentValue: string) => string | Promise<string>;
};

type PromptAction =
  | { key: string; icon: string; label?: string }   // built-in named
  | { key: string; icon: string; label?: string; content: React.ReactNode }; // custom

type PromptStatusItem =
  | 'tokensIn' | 'tokensOut' | 'contextPercent' | 'model' | 'duration'
  | { key: string; render: (stats: PromptRunStats) => React.ReactNode };

type PromptRunStats = {
  tokensIn: number;
  tokensOut: number;
  contextPercent: number | null;
  model: string;
  durationMs: number;
  estimatedCost: number | null;
};
```

### Layout con tutto abilitato

```
┌───────────────────────────────────────────────────────┐
│                                                       │
│  [textarea]                                           │
│                                                       │
├───────────────────────────────────────────────────────┤
│ [📎] [/cmd] [cpu▾] [chart▾]  claude-s ▾ [⚙] [▶ Run]│
│ in: 340 tok · out: 89 · ctx: 12% · ~$0.001           │
└───────────────────────────────────────────────────────┘
```

### Scope

- Aggiungere `commands`, `attachments`, `actions`, `statusItems` a `PromptRunBranchProps`
- Implementare slash-command popover (listener `onKeyDown`, filtra per `/ + testo`)
- Implementare attach button (click → `<input type="file">` hidden, file list visibile)
- Implementare `actions` slot: ogni item = icon-button + Dropdown
- Implementare `statusItems` strip: riga muted sotto la barra, popolata dopo ogni Run
- Esportare `PromptUtils` da `src/index.ts`
- Aggiornare showcase `PromptLivePage` con esempi per ogni nuova feature

### Checklist

- [x] Tipi `PromptCommand`, `PromptAction`, `PromptStatusItem`, `PromptRunStats`
- [x] `PromptUtils` in `src/libs/promptUtils.ts` con `countTokens`, `contextPercent`, `estimateCost`, `modelContextWindow`
- [x] Esportare `PromptUtils` da `src/index.ts`
- [x] Slash-command popover in `PromptRun`
- [x] Attach button + file list in `PromptRun`
- [x] `actions` slot rendering
- [x] `statusItems` strip, popolata da `PromptRunStats` after run
- [x] Built-in named actions: `tokenUsage` panel
- [x] Unit test per `PromptUtils`
- [x] Aggiornare showcase `PromptLivePage`
- [x] Aggiornare `docs/AI_REFERENCE.md` con la nuova API
---

## CR-049 — Component.schema — meta-layer per configurazione campi

**Stato:** ✅ done
**Branch:** `main`
**Priorità:** Alta
**Dipende da:** —
**Breaking change:** No

### Motivazione

`Component.input` fornisce factory per costruire form di editing dei contenuti (es. il creator che scrive il titolo di un articolo). Manca un livello parallelo per configurare le proprietà del campo stesso: label, placeholder, se è obbligatorio, min/max righe, ecc.

Il CMS `llmnative-cms` deve generare automaticamente la UI di configurazione di ogni campo dello schema partendo dalle stesse strutture di `@llmnative/react`, senza duplicare logica e mantenendo la type-safety completa.

### Decisione architetturale

`Component.schema` è un namespace parallelo a `Component.input` nel medesimo oggetto `Component`. Ogni metodo riceve un parametro `overrides` tipizzato all'interfaccia esatta del componente sottostante (es. `TextAreaProps`, `SelectProps`) e ritorna un `SchemaFields` — un oggetto in cui ogni chiave è un `FieldAdapter` che rappresenta una proprietà configurabile del campo.

La chiave di ogni override si mappa sul `defaultValue` del suo sotto-campo specifico, senza cross-contamination tra campi diversi.

### Scope

- Nuovo file `src/types/FormSchema.tsx` con `ComponentFormSchemaMap` e implementazione per tutti i 19 tipi di campo: `string`, `number`, `email`, `password`, `color`, `date`, `time`, `datetime`, `week`, `month`, `textarea`, `checkbox`, `switch`, `select`, `autocomplete`, `checklist`, `uploadImage`, `uploadDocument`, `imageField`
- `src/components/Component.tsx`: aggiunta `schema: componentFormSchema`, export di `FieldAdapter`
- `src/components/index.ts`: export di `FieldAdapter`, `FieldFactory`, `ModelProps`, `FormTree`, `ComponentFormSchemaMap`

### Esempio d'uso

```ts
// Ottiene i campi di configurazione per un textarea,
// con il valore predefinito "5 righe" pre-impostato
const fields = Component.schema.textarea({ rows: 5 })
// fields.rows  → f.number({ label: "Righe", min: 1, defaultValue: 5 })
// fields.label → f.string({ label: "Label", required: true })
// ...nessun altro campo riceve rows: 5

// Usato nel CMS per costruire la form di configurazione di un campo schema
const configForm = Component.schema[field.type](field.overrides)
```

### Checklist

- [x] Creare `src/types/FormSchema.tsx`
- [x] Implementare tutti i 19 tipi di campo
- [x] Aggiornare `Component.tsx`: aggiungere `schema`, esportare `FieldAdapter`
- [x] Aggiornare `src/components/index.ts`: nuovi type export
- [x] Build e TypeScript passano

---

## CR-048 — Prompt file attachment — AI provider vision/docs integration

**Stato:** ✅ completato (v1.0.0) — tutti gli item della checklist verificati. OpenAI ora supporta documenti: text/plain, application/json, text/csv, text/xml, text/javascript vengono decodificati e inviati come contesto testuale; altri formati binari (PDF, DOCX) vengono segnalati con nome file e MIME type. `supportsDocuments: true` per tutti i provider OpenAI-compatibili. 3 nuovi test di attachment.  
**Priorità:** Media
**Dipende da:** CR-047

### Motivazione

CR-047 aggiunge il bottone attach nella UI e il trasporto attachment-side. Questa CR completa l'integrazione provider-by-provider: immagini passate ai modelli vision, documenti inoltrati ai provider che li supportano nativamente, e capability flags coerenti per l'UI.

### Scope

- Estendere `AIRequestOptions` con `attachments?: PromptAttachment[]`
- Definire `PromptAttachment = { file: File; type: 'image' | 'document' | 'auto'; dataUrl?: string }`
- Aggiornare `runPrompt()` per passare gli allegati al provider
- Implementare lato provider:
  - **OpenAI**: `content` array con `image_url` per immagini (vision), testo estratto per PDF
  - **Anthropic**: `content` array con `image` block (base64) e `document` block
  - **Gemini**: `parts` array con `inlineData`
- `AIProviderCapabilities` esteso con `supportsVision: boolean`, `supportsDocuments: boolean`
- UI: file preview nella `PromptRun` (thumbnail per immagini, nome+size per documenti)
- `PromptUtils.fileToAttachment(file: File): Promise<PromptAttachment>` — converte File in attachment pronto per il provider

### Checklist

- [x] Tipo attachment trasportabile lato provider (`AIAttachment`)
- [x] `AIRequestOptions.attachments`
- [x] `AIProviderCapabilities.supportsVision` + `supportsDocuments`
- [x] `PromptUtils.fileToAttachment()`
- [x] OpenAI provider: document support oltre alle immagini
- [x] Anthropic provider: vision + document
- [x] Gemini provider: vision + document
- [x] UI preview allegati in `PromptRun`
- [x] Disabilitare attach button se provider non supporta (`supportsVision === false && supportsDocuments === false`)
- [x] Unit test
- [x] Aggiornare `docs/AI_REFERENCE.md`

---

## CR-050 — ContextMenu adapter system (proposal)

**Stato:** ✅ done — risolto via prop `controlled`, non via adapter formale  
**Priorità:** Media  
**Dipende da:** CR-025 (ContextMenu base completato)

### Motivazione

Il `ContextMenu` attuale (CR-025) funziona solo su `<textarea>` / `<input>` nativi perché usa `querySelector` e `keydown`/`keyup` eventi DOM. Due editor importanti nel framework non possono beneficiarne:

1. **CodeEditor** (CodeMirror) — rendering contenteditable, non textarea
2. **RichText** (Tiptap) — ha API Suggestion nativa incompatibile

### Soluzione implementata

Invece di un sistema di adapter formale (`ContextMenuAdapter`), il codebase utilizza un'architettura a **componenti controllati**:

1. **Prop `controlled`** (`ContextMenuControlledState`) aggiunta a `ContextMenu` — quando presente, disabilita tutti i listener DOM nativi e si affida completamente al genitore per trigger detection, editor context e posizionamento.
2. **CodeEditor** — usa un'estensione CodeMirror `updateListener` per trigger detection, `coordsAtPos()` per posizionamento, `view.dispatch()` per insert/replace.
3. **RichText** — usa eventi TipTap (`selectionUpdate`, `transaction`) per trigger detection, `editor.view.coordsAtPos()` per posizionamento, `state.tr.insertText()` per insert/replace.
4. **Prompt** — usa la modalità nativa (non controllata) su `<textarea>` nativo, senza modifiche.
5. **`EditorCommand`** interfaccia condivisa (`{ name, description?, icon?, handler? }`) importata da `ContextMenu.tsx` e usata da tutti e tre i componenti.

### Perché non serve un adapter formale

L'architettura a stato controllato è più semplice e type-safe:
- Ogni editor usa le proprie API native (CodeMirror extensions, TipTap eventi, DOM diretto)
- Il `ContextMenu` rimane un componente puramente presentazionale (posizionamento flottante + navigazione)
- Nessuna nuova interfaccia/astrazione da mantenere
- Backward compatibile: senza `controlled`, ContextMenu funziona come prima su textarea/input nativi

---

## CR-053 — Doc audit: api, publish, ProviderSession, ProviderSwitcher

**Stato:** ✅ done  
**Commit:** `713d5dc`  
**Priorità:** Media  
**Dipende da:** —

### Motivazione
Scrivere docs per api/publish/ProviderSession/ProviderSwitcher provider categories e aggiornare architecture index.

### Checklist
- [x] Scritto `docs/api.md`
- [x] Scritto `docs/publish.md`
- [x] Scritto `docs/provider-session.md`
- [x] Aggiornato `docs/architecture/index.md` folder tree
- [x] Allineamento completo docs vs codebase (25 discrepanze corrette)

---

## CR-054 — Grid views config

**Stato:** ✅ done  
**Commit:** `32a4843`  
**Priorità:** Media  

### Motivazione
Aggiungere alla Grid un sistema di `views` config per switchare tra vista tabella e galleria, con column picker e field picker separati per view.

### Checklist
- [x] `GridViewsConfig<TRecord>` type con `toggle`, `table`, `gallery`
- [x] `GridTableViewConfig` (columnPicker)
- [x] `GridGalleryViewConfig` (fieldPicker, overlays)
- [x] View toggle nativo nel header Grid
- [x] Backward compatible: `views` opzionale

---

## CR-055 — Fill-height editor

**Stato:** ✅ done  
**Commit:** `32a4843`  
**Priorità:** Bassa  

### Motivazione
Supportare editor a tutta altezza (`'fill'`) in CodeEditor, Input (textarea), RichText.

### Checklist
- [x] `EditorHeight = number | 'fill'`
- [x] `useEditorHeight` gestisce `'fill'` → `height: 100%`, overflow auto
- [x] Backward compatible: valori numerici continuano a funzionare

---

## CR-056 — Grouped command menu in ContextMenu

**Stato:** ✅ done  
**Commit:** `32a4843`  
**Priorità:** Bassa  
**Dipende da:** CR-025

### Motivazione
Raggruppare i comandi del ContextMenu per categoria (es. text formatting, insert, AI actions) invece di una lista piatta.

### Checklist
- [x] Grouped layout proof concept implementato
- [x] Backward compatible

---

## CR-057 — Theming fixes (Grid.Table, Grid.Gallery wrapper)

**Stato:** ✅ done  
**Commit:** `32a4843`  
**Priorità:** Bassa  

### Motivazione
Allineare classi Tailwind dei wrapper Grid.Table e Grid.Gallery con i temi built-in.

### Checklist
- [x] Fix classi wrapper per tutti i temi (default, flat, cyber)

---

## CR-058 — AI tool calling system

**Stato:** ✅ done  
**Commit:** `70141a9`  
**Priorità:** Alta  

### Motivazione
Supportare strumenti AI (function calling) attraverso i provider Anthropic, Gemini, OpenAI-compatible, OpenCode.

### Checklist
- [x] `AIToolDefinition`, `AIToolCall`, `AIToolResult` types
- [x] `AIConversationTurn` per history multi-turno
- [x] `AICompleteResult = { type: 'text' } | { type: 'tool_calls' }`
- [x] Anthropic: tools via `anthropic` SDK
- [x] Gemini: tools via `tools` config
- [x] OpenAI-compatible: tools via `tools` array
- [x] OpenCode: tools via OpenAI-compatible format
- [x] Prompt.tsx adattato al nuovo tipo di ritorno
- [x] Test aggiornati

---

## CR-059 — Abortable AI provider calls

**Stato:** ✅ done  
**Commit:** `70141a9`  
**Priorità:** Alta  

### Motivazione
Permettere la cancellazione delle richieste AI in-flight tramite AbortSignal (es. pulsante "stop").

### Checklist
- [x] `AbortSignal` in `AICompleteRequest`
- [x] Propagazione in `fetchRest` / `fetchJson`
- [x] Supporto in tutti e 4 i provider AI
- [x] `fetch.ts` opzione `signal` in `FetchOptions`
- [x] Backward compatible: `signal` opzionale

---

## CR-060 — i18n'd Modal confirm dialogs

**Stato:** ✅ done  
**Commit:** `70141a9`  
**Priorità:** Media  
**Dipende da:** CR-029

### Motivazione
Localizzare i pulsanti Save/Delete/Cancel/Yes/No/Ok del Modal tramite `useI18n('modal')`.

### Checklist
- [x] Dict `modal.save`, `modal.delete`, `modal.cancel`, `modal.yes`, `modal.no`, `modal.ok`, `modal.close`
- [x] Dizionari aggiornati per en/it/de/ru/zh/ar
- [x] ModalYesNo, ModalOk, ModalDefault usano `useI18n('modal')`

---

## CR-061 — Modal rightInset / closeSlot props

**Stato:** ✅ done  
**Commit:** `70141a9`  
**Priorità:** Media  

### Motivazione
- `rightInset`: riservare spazio a destra del Modal (es. pannello laterale persistente).
- `closeSlot`: sostituire il pulsante × con contenuto custom.

### Checklist
- [x] `ModalProps.rightInset?: number` — cover/backdrop si fermano prima, dialog right si sposta
- [x] `ModalProps.closeSlot?: ReactNode` — sostituisce × button
- [x] Documentazione inline JSDoc

---

## CR-062 — Secret redaction in fetch error logs

**Stato:** ✅ done  
**Commit:** `70141a9`  
**Priorità:** Alta  

### Motivazione
I log d'errore di `fetchRest` stampavano URL e header completi, inclusi API key in Authorization, x-api-key, query params.

### Checklist
- [x] Pattern `SENSITIVE_HEADER_PATTERN = /auth|key|token|secret/i`
- [x] `redactedHeadersForLogging()` sostituisce valori sensibili con `'[REDACTED]'`
- [x] `redactedUrlForLogging()` redige query params sensibili (`key`, `api_key`, `token`, `secret`)
- [x] `redactedRequestForLogging()` applica a tutte le console.warn

---

## CR-063 — Tenant Firestore db (databaseId, dispose)

**Stato:** ✅ done  
**Commit:** `d389c00`  
**Priorità:** Alta  
**Dipende da:** CR-033

### Motivazione
Supportare multi-tenancy con database Firestore dedicati per tenant, usando `getFirestore(app, databaseId)` invece del database default.

### Checklist
- [x] `FirestoreDataProviderConfig.databaseId?: string`
- [x] `getDb()` usa `getFirestore(getApp(), this.databaseId)` se configurato
- [x] ProviderSession: `TENANT_SHARED_DATABASE_ID = '(default)'` esplicito
- [x] `dispose()` chiama `terminate()` sul db Firestore

---

## CR-064 — Provider dispose contract

**Stato:** ✅ done  
**Commit:** `d389c00`  
**Priorità:** Media  
**Dipende da:** CR-002

### Motivazione
Aggiungere `dispose()` opzionale a `DataProviderAdapter` per cleanup esplicito (es. terminare connessioni Firestore).

### Checklist
- [x] `dispose?(): Promise<void>` in `DataProviderAdapter`
- [x] Implementato in `FirestoreDataProvider` (terminate)
- [x] Implementato in `SupabaseDataProvider` (dispose client)
- [x] `setProvider` in `App.tsx` chiama `await prevRegistry?.[key]?.dispose?.()` prima di sostituire

---

## CR-065 — Firestore getDb() dentro try block

**Stato:** ✅ done  
**Commit:** `d389c00`  
**Priorità:** Alta  
**Dipende da:** CR-033

### Motivazione
`getDb()` (→ `getApp()`) poteva lanciare sincronamente se Firebase non era inizializzato, causando unhandled promise rejection. Spostato dentro try/catch in tutti i metodi.

### Checklist
- [x] `getDb()` spostato dentro try in: read, set, update, remove, readShallow, setChunks
- [x] count() aveva già getDb() fuori try — corretto

---

## CR-066 — Empty cache snapshot filter in Firestore subscribe

**Stato:** ✅ done  
**Commit:** `d389c00`  
**Priorità:** Media  
**Dipende da:** CR-033

### Motivazione
Con offline persistence, il primo emit di `onSnapshot` è spesso uno snapshot vuoto da cache — causava flash "no data" nei consumer.

### Checklist
- [x] `if (snap.metadata?.fromCache && snap.size === 0) return;` in subscribe
- [x] Una collezione genuinamente vuota viene comunque notificata dal successivo snapshot server-side

---

## CR-067 — AsyncDropdown: componente searchable con AbortSignal

**Stato:** ✅ done  
**Priorità:** Media  

### Motivazione
Dropdown con caricamento asincrono dei dati, debounced search, AbortSignal per cancellare richieste in-flight, e stati loading/empty/error nativi.

### API

```typescript
type AsyncDropdownLoader<TItem> = (query: string, signal: AbortSignal) => Promise<TItem[]>;

interface AsyncDropdownProps<TItem> extends Omit<DropdownProps, 'children' | 'header' | 'onOpenChange'> {
    loadItems: AsyncDropdownLoader<TItem>;
    getItemId: (item: TItem) => string;
    renderItem: (item: TItem) => React.ReactNode;
    onSelect: (item: TItem) => void | Promise<void>;
    selectedId?: string | null;
    searchPlaceholder?: string;
    emptyState?: React.ReactNode;
    loadingState?: React.ReactNode;
    errorState?: (error: unknown) => React.ReactNode;
    debounceMs?: number;
    closeOnSelect?: boolean;
}
```

### Checklist
- [x] `AsyncDropdown<TItem>` implementato in Dropdown.tsx
- [x] 3 test unitari (caricamento + query, selezione + chiusura, errore) — 8 test totali nel file Dropdown
- [x] Pagina showcase AsyncDropdownPage con playground interattivo
- [x] Export pubblico da `@llmnative/react`
- [x] Commit e push
- [x] Aggiornare docs di riferimento
