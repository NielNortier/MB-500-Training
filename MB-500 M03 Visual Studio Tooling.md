---
title: "M03 · Visual Studio Tooling"
module: M03
domain: D2
status: done
aliases:
  - M03
  - Visual Studio Tooling
tags:
  - mb500/module
  - mb500/d2
  - d365fo/visual-studio
  - d365fo/models
  - d365fo/debugging
skills:
  - Create and manage extension models
  - Manage metadata by using Application Explorer
  - Synchronize and troubleshoot data dictionary changes with the application database
  - Create elements by using element designers
  - Perform debugging activities
outline: 2026-12-18
retrieved: 2026-10-16
updated: 2026-11-30
---

# M03 · Visual Studio Tooling

> Every element is an XML file waiting to be believed. The model gives it a home, the build gives it a body, the sync gives it a table, and the debugger lets you watch it breathe.

> [!abstract] Skills measured — D2 · Apply developer tools (**10–15%** from 18 Dec 2026) · *Customize finance and operations apps by using Visual Studio*. Change log (18 Dec 2026): group **Minor**, domain weight **increased**.
> - Create and manage extension models
> - Manage metadata by using Application Explorer
> - Synchronize **and troubleshoot** data dictionary changes with the application database → [[#Troubleshooting a failed sync — the drill (18 Dec 2026)|troubleshooting drill]]
> - Create elements by using element designers
> - Perform debugging activities
>
> ← [[MB-500 M02 ALM and Environment Management|M02]] · [[MB-500 Master Index]] · Next → [[MB-500 M04 Source Control and CI-CD|M04]]

> [!note] What changed on 18 Dec 2026
> - The sync skill now reads *Synchronize **and troubleshoot** data dictionary changes*. §1.6 already covered the failure messages; it now ends with a **troubleshooting drill**, and §5.4 adds questions T01–T05.
> - Everything else in this module is unchanged. **Domain weight:** D2 rises from 5–10% to **10–15%**.

> [!warning] Two workbenches, one exam — as of 16 Oct 2026
> - **Classic** cloud-hosted or VHD dev box: local AOS on IIS, metadata in `K:\AOSService\PackagesLocalDirectory`, a **Dynamics 365** menu, RDP from LCS.
> - **Unified developer environment (UDE)**: Visual Studio 2022 on *your* machine, metadata in local folders, **X++ runs only in the cloud**, menu at **Extensions › Dynamics 365**. GA since **10.0.39**.
> - Most MS Learn *training* text still describes the classic box; the product docs describe both. Learn the shared core (models, designers, sync, breakpoints), then the UDE deltas. [[MB-500 M02 ALM and Environment Management#1.7 UDE — the Unified Developer Environment in PPAC|M02 §1.7]] covers UDE provisioning and deploy routes; this note goes deeper on the tooling itself.
> - Context: LCS project creation frozen for new customers since **16 Feb 2026**; Power Platform integration for cloud-hosted dev environments is deprecated; Task recorder no longer runs on cloud-hosted environments since **Jan 2026**.

---

## 1. Architecture & Concepts

### 1.1 The inner loop — from XML to a running breakpoint

```mermaid
flowchart LR
  M["Model<br/>(descriptor XML)"] --> P["VS project (.rnrproj)<br/>one project = one model"]
  P --> E["Elements = XML files<br/>in the model store"]
  E --> B["Build"]
  B --> S["DB sync<br/>(tables, views, entity views + staging)"]
  S --> R["Runtime<br/>local AOS · or cloud UDE after deploy"]
  R --> D["Debugger<br/>F5 · Attach · Launch debugger"]
  D -. "fix" .-> E
```

**The rule the loop teaches:** code isn't *available* when you save it, and certainly not when you check it in. It's available **when you build it** — and on a UDE, only after you **deploy** it. Schema changes need a **sync** on top of that. (MS Learn's own knowledge check asks exactly this.)

**What a build actually does, in order** ([Build operations](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/build-operations)):

| # | Stage | Why you care |
|---|---|---|
| 1 | Metadata validation | Broken references fail here, before X++ compiles |
| 2 | X++ validation | Compiler errors |
| 3 | Best-practice checks | `BP…` warnings and errors in the Error List |
| 4 | Report RDL generation | SSRS designs → RDL |
| 5 | Compile to IL / .NET assemblies | One assembly per **package** |
| 6 | Label assemblies and resources | Labels "can't be used unless you build them" |
| 7 | **Database synchronization** | Last, and only if you asked for it |

- **Build** (project) compiles new and changed elements — and also rebuilds any out-of-date **.NET module** in the same assembly (package), even for elements that aren't in your project. A package's assembly is made of several .NET modules.
- **Rebuild** compiles everything in the project. **Clean** removes previous outputs.
- **Delete an element from a project → rebuild** (or full-build the model) before the deletion takes effect.
- **Build models** (*Dynamics 365 › Build models*) builds whole packages; tick **Build referenced packages** to build dependencies first.
- **Where results land:** the **Output** pane (pick the source in *Show output from*); the **Error List** for errors and best-practice warnings (double-click jumps to the code; selected rows can be *added to a project*); the **Task List** for `// TODO` comments.

### 1.2 Models, packages and layers

```mermaid
flowchart TB
  subgraph Pkg1["Package: ApplicationSuite (Microsoft, sealed)"]
    AS[Model: Application Suite]
  end
  subgraph Pkg2["Package: ApplicationFoundation"]
    AF[Model: Application Foundation]
  end
  subgraph Pkg3["Package: ApplicationPlatform"]
    AP[Model: Application Platform]
  end
  subgraph Pkg4["Package: KarooExtensions (yours)"]
    KM[Model: KarooExtensions<br/>layer usr · own package]
  end
  KM -- "references" --> AS
  AS --> AF --> AP
```

- **Model** — a design-time group of elements (metadata + source). It **always belongs to a package**.
- **Package** — the **deployment and compilation unit**: one or more models, compiled to one assembly. Packages are bundled into a [[Deployable Packages|deployable package]] to reach runtime environments.
- **Model split, bottom up:** **Application Platform** (the AOS can start on it alone; it depends on nothing) → **Application Foundation** (Dimensions, GAB, number sequences, workflow, DIXF, security, Best Practices) → **Application Suite**. Each compiles to its own assembly that depends only on assemblies below it. **Platform packages** = Application Platform, Application Foundation and **Test Essentials**.
- **Dependency direction:** higher models can use lower ones, never the reverse. When lower code must call higher code, the documented pattern is a **delegate** (→ [[MB-500 M10 Chain of Command and Events|M10]]).

#### Extension model vs overlayering

| | Extension model | Overlayering model |
|---|---|---|
| Wizard choice | **Create new package** | A model that's part of an **existing** package |
| Assembly | Its own | Shares the host package's assembly |
| Changes Microsoft code? | No — adds extensions, event handlers, CoC | Yes — a copy of the element in a higher layer |
| Status | The only supported way to customize Microsoft code | Microsoft models **hard-sealed since 8.0** (Apr 2018); supported only to upgrade legacy code |
| Servicing cost | Low — survives One Version updates | High — merges on every update |

> [!important] The two exam sentences about layers
> - "In the Create model wizard, select **usr** for the layer… patch… by using the **usp** layer. If there are multiple versions of the same object in different layers, the **top layer takes precedence**."
> - Overlayering needs the overlaying model in the **same package** and a **higher layer**. An extension model lives in its own package, so layer barely matters to it.

**Layers** (`UtilEntryLevel`): sys 0 · syp 1 · gls 2 · glp 3 · fpk 4 · fpp 5 · sln 6 · slp 7 · **isv 8** · isp 9 · **var 10** · vap 11 · **cus 12** · cup 13 · **usr 14** · usp 15. The descriptor stores the **integer**, e.g. `<Layer>14</Layer>`.

> [!warning] Doc variance — which layer?
> *Models and packages* says **usr**; the Fleet Management tutorial uses **isv**; `pac package init` defaults to **ISV** and uses a different list (USR, CUS, VAR, SL1–3, BUS, HFX, GLS, DIS, ISV). For an **extension model in its own package**, the layer has no overlayering consequence. On the exam, "create an extension model" ⇒ **Create new package**, not a layer choice.

#### The Create model wizard

Path: **Dynamics 365 › Model Management › Create model** (UDE: **Extensions › Dynamics 365 › Model management › Create model…**).

1. **Model parameters** — Model name, Model publisher, **Layer**, Model description, Model display name.
2. **Package** — **Create new package** (extension model) *or* a model that is part of an existing package (legacy overlayering only).
3. **Select referenced models** — tick what you'll extend or use: Application Platform + Application Foundation at minimum; **Application Suite** for most business elements.
4. **Summary** — optional **Create new project** and **Make this my default model for new projects** → **Finish**.

**Afterwards:**

- **Update model parameters** (*Model Management › Update model parameters*): pick the model by name, change its parameters, then its **dependencies** (referenced models) → Finish. Changes take effect **only after you restart Visual Studio**. This is also where you add the reference you need before you can **Create extension** of an element from another model.
- **View package dependencies** (*Model Management*) draws a **DGML** graph. For one model: Application Explorer › **Model view** › right-click the model › *View package dependencies › View outgoing references*.
- **Refresh models** (*Model Management*) after **Get Latest** brings in new models (→ [[MB-500 M04 Source Control and CI-CD|M04]]).

#### The model descriptor — the file that *is* the model

- Path: `<PackagesLocalDirectory>\<Package>\Descriptor\<Model>.xml`.
- Root `AxModelInfo`; child elements **must be in alphabetical order**: `AppliedUpdates`, `Customization`, `Description`, `DisplayName`, `Id`, `InternalsVisibleTo`, `Layer`, `Locked`, `ModelModule` (the package), `ModelReferences`, `ModuleReferences` (referenced **packages**), `Name`, `Publisher`, `SolutionId`, `VersionBuild/Major/Minor/Revision`.
- `<Customization>` — **Allow** (or omitted) · **AllowAndWarn** (soft-lock: overlayering warns) · **DoNotAllow** (hard-lock: overlayering is a compile error, and the package can hold **only one model**). There's no tooling for it: you edit the XML.
- `<InternalsVisibleTo>` — set on the package **being tested**, naming the test packages allowed to see `internal` members (→ [[MB-500 M12 Unit Testing|M12]]).
- `<SolutionId>` — Partner Center product ID that links an ISV model to ISV Studio (customer 10.0.16+).
- The descriptor must be **checked in to source control separately** — adding a project's elements doesn't add it (→ [[MB-500 M04 Source Control and CI-CD|M04]]).

#### Moving models around

| Need | Tool | Notes |
|---|---|---|
| Ship a model as a file | `ModelUtil.exe -export` → **`.axmodel`** | Descriptor + metadata + source + referenced .NET assemblies. Typically uploaded to the LCS Asset library. |
| Install a model file | `ModelUtil.exe -import` | If the model already exists: **`-delete` first**, then `-import`. Conflicts after import → *Dynamics 365 › AddIns › Create Project from Conflicts*. |
| Legacy overlayer replace | `ModelUtil.exe -replace` | Legacy only. |
| LCS package → unified package | `ModelUtil.exe -convertToUnifiedPackage` | UDE; fails if the package holds more than one version of a model. |
| Share a project's elements | **Project › Export Project** → **`.axpp`**; *Dynamics 365 › Import Project* | Elements return to the **model they were exported from** (created if missing); **Overwrite Elements** option. |
| Remove a model from a dev box | Close VS → stop **AOS web service** and **Batch Management service** → delete the package folder (or, in a multi-model package, the model folder **and** its `Descriptor\<Model>.xml`, then build the package) → restart services → **full DB sync** | Removing from Tier 2+ is a deployment concern: `ModuleToRemove.txt` (→ [[MB-500 M02 ALM and Environment Management\|M02 §1.5]]). |

`ModelUtil.exe` lives in `<PackagesLocalDirectory>\bin`.

#### Naming — the guideline the exam leans on

- New **elements**: a solution-specific **prefix** (`KMOreGrade`).
- **Extension elements**: the prefix or model name as an **infix** — `CustTable.KarooExtensions`, `HCMWorker.WHSExtension`. The tools default to the **model name**. **Never** just `CustTable.Extension`.
- **Extension classes**: type + infix + `_Extension` — `CustTableKM_Extension`. For forms, form data sources and form controls, *consider* adding the element type too, e.g. `CustTableFormKM_Extension`. **Never** just `CustTable_Extension`.
- **Fields, field groups, indexes and relations added by extension**: start with the prefix — `KMOreGrade`.
- Methods and variables in extension classes: unique and readable (`approveWorkForLocalWarehouse`) or prefixed (`kmApproveWork`) — avoid generic names like `Process`, `Lookup`, `Group`.
- A class that adds **extension methods** (display/edit, CoC) must have the **`_Extension`** suffix; plain event-handler classes can be named anything.

### 1.3 What an extension can change — the short list

The full treatment lives in [[MB-500 M05 Forms Menus and Labels|M05]]–[[MB-500 M07 Classes and AOT Extensions|M07]]; this is the designer-level view.

| Element         | Extension can…                                                                                                                                                                                                                                       | Extension can't…                                                             |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| **Table**       | Add fields, field groups, indexes, mappings, relations; add fields to existing groups; change a field's **label**; change Created/Modified By/DateTime properties; swap a field's EDT for one **derived from** the current EDT; display/edit methods | Change existing indexes or delete base fields                                |
| **Form**        | Add, hide, enable/disable controls; change control text/label; change caption/help; add data sources and form parts                                                                                                                                  | **Reorder** base controls ("planned for a future release")                   |
| **EDT**         | **Label, Help text, Form help, Country region codes, String size, Decimals** (`NoOfDecimals`). String size only if the EDT doesn't extend another EDT, and only to a value **≥** the original                                                        | Change what it extends, relations, array elements — derive a new EDT instead |
| **Enum**        | Add values — only if **IsExtensible = Yes**                                                                                                                                                                                                          | Renumber or reorder                                                          |
| **Query**       | Add ranges, embedded data sources, fields                                                                                                                                                                                                            | —                                                                            |
| **Menu**        | Add menu items, submenus, menu/tile references; hide via **Visible = No**                                                                                                                                                                            | —                                                                            |
| **Role / duty** | Add duties and privileges                                                                                                                                                                                                                            | —                                                                            |

**Label extensions** — to change or translate Microsoft labels, create a label file named `<LabelFileId>_Extension` (e.g. `FLM_Extension`; if taken, `FLM_Extension2`…). It can override label text and add languages (right-click › *Add new languages*).

**Extensible enums** — `IsExtensible = True` **and** `UseEnumValue = No`.

- Extension values get integers at **sync time** and **differ between environments**; the first baseline value stays 0.
- **Compile errors:** `<`, `>`, `..` comparisons, modeled integer ranges in queries/views, integer-based ranges in code.
- Hard limit **250** values; above ~100, redesign instead.
- Extend with right-click › **Create extension** (or *…in new project*).

**Events in designers:** every designer has an **Events** node — right-click › **Copy event handler method** pastes a correctly-attributed handler stub; **Find event handlers** lists subscribers. Handlers are multicast, **unordered**, and run inside the base method's transaction (→ [[MB-500 M10 Chain of Command and Events|M10]]).

### 1.4 Application Explorer and metadata search

**Application Explorer** (*View › Application Explorer*) is the **model store** as a tree. Unlike the AX 2012 AOT, **you don't edit here** — you add to a project and edit there.

| View             | Groups by                                  | Use it to…                                                                                               |
| ---------------- | ------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| **Classic view** | Element type (AOT › Data Model › Tables …) | Find by type, the "old AOT" mental model                                                                 |
| **Model view**   | Model, then element type                   | See what a model contains; run *View package dependencies*; act on the copy that belongs to *that* model |

Switch: right-click the **AOT** root › **Model view** / **Classic view**.

Beyond the familiar Data Types, Data Model, Code and User Interface nodes, the tree also holds **References** (.NET assemblies), **Resources**, **Configuration** (license codes, configuration keys), **Security**, **Analytics** and **Label files**. A freshly created element missing from the tree? **Refresh**.

> [!important] Create extension needs a reference
> You can only extend an element if **your project's model references the element's model**. No reference → add it in *Update model parameters* (then restart Visual Studio).

**Right-click on an element:**

| Action | What happens |
|---|---|
| **Add to project** / *Add to new project* | Puts the **base** element in the project — for viewing, or editing if your project is in its model |
| **Create extension** / *Create extension in new project* | The **preferred** way to change a Microsoft element |
| **Customize** | Overlayering — same package, higher layer. Fails on sealed models |
| **Duplicate in project** | Copies the element under a new name — a fork, not an extension |
| **Open designer** · **View code** | Opens the element's designer or its X++ — you *can* edit from here, but do it in a project in the element's model; Microsoft elements are sealed |
| **Find references** · **View references** | Uses the cross-reference database (built by the *Build cross reference data* option) |
| **Compare** | Against another version of the XML, e.g. from source control |
| **Refresh** | Re-reads the element's metadata — use it when a new element doesn't show |
| **View hierarchy** (tables) | Table inheritance tree |

**Filtering the tree:** type a term › **Filter**. The drop-down offers **Filter By Type / Model / Name / Modified Date / Extension Point**. Clear with **X**.

- **Add search results to project** (right-click the AOT root after a filter) works **only when every result is in one model** — so include `model:"…"` in the filter.

**Metadata search** (*Dynamics 365 › Metadata Search*) streams results as you type; double-click to open; multi-select › add to a project. **Navigate To** is **Ctrl+,**.

Syntax: `filter:value[,value…] [filter:value …]` — spaces separate filters (**AND**); quote values with spaces. Commas mean different things per filter: in `name:` they're **OR**; in `type:` the logic is (root OR root…) **AND** (sub OR sub…), so `type:table,method` means *a method on a table*; in `property:` they're **AND** (`property:allowedit=no,heightmode=column` needs both).

| Filter | Meaning | Example |
|---|---|---|
| *(none)* / `name:` | Element or node name (default) | `CustTable` |
| `type:` | Root type and/or subtype — (root OR …) AND (sub OR …) | `type:table,method name:insert` |
| `model:` | Restrict to a model | `model:"Application Suite"` |
| `property:` | Property = value; empty value finds blanks | `type:formbuttoncontrol property:text=` |
| `code:` | Text inside X++ code | `code:"element.lock()" type:form` |

> [!note] Two cousins you must not confuse
> **Metadata search** speaks `type:table,method name:insert`. **LCS Issue Search** speaks `$\Classes\Tax#Save` ([[MB-500 M02 ALM and Environment Management|M02 §1.3]]). Exams put one in the other's place.

**Cross-references.** *Find References* and *View references* read the cross-reference database, kept current by the **Build cross reference data** option in **Build models**. On a UDE it ships as **`DYNAMICSXREFDB.bak`**, restored into `(localdb)\.` or a local SQL Server named under *Cross reference database server* in **Configure Metadata**.

### 1.5 Element designers

Every element type has a designer: a node tree on the left, the **Properties** window on the right.

- **Open:** Application Explorer › **Open designer**; Solution Explorer › **Open**; code editor › right-click › **Open Designer**.
- **New element:** project › **Add › New Item › Dynamics 365 Items** › category (Data Types, Data Model, User Interface, Code, Labels And Resources, …) › name › **Add**. It lands in **the project's model**. Project folders don't move the XML — elements always live in the model store.
- **Properties** can be arranged **Alphabetical, Categorized, Changed, Frequency**.
- **Node editing:** right-click a node collection › **New › \<type\>** (e.g. *Fields › New › String*); rename, duplicate, delete, move up/down.
- **Projects:** the model is chosen when you create the project and is hard to change once elements are in it; *Dynamics 365 › Options › Projects › Organize projects by element type* groups added elements into type folders.
- **Search box in the designer:** `e:` shows only **extension** nodes, `c:` only **customization** nodes (`e:Email`).
- **Go to:** right-click a node › *Go to element (e.g. *Go to Base Enum FMFuelType*) opens the referenced element's designer.
- **Drag an EDT onto Fields** to create a field bound to it.
- **Extension designers** show base nodes in *italics* (read-only) and your additions in **bold**; the extension's XML holds **only the delta**.

**Form designer and patterns** (→ [[MB-500 M05 Forms Menus and Labels|M05]] for the full form story):

- The training describes three panes for forms — the **Form designer**, the normal **element designer** (node tree) and the **Pattern designer** — and calls the extend action **Extend** (the docs say *Create extension*).

- A new form shows **Pattern: \<unselected\>** on its Design node. Right-click **Design › Apply Pattern** — e.g. *Details Master*, *Simple List*, *Simple List and Details*, *Dialog*, *Operational Workspace*.
- The pattern dictates required containers; the **Pattern** tab (Patterns Information panel) shows what's still missing. Pattern errors land in the **Error List** on save/build.
- Containers that need a **sub-pattern** show **\<unspecified\>** — search "unspecified" in the designer, then right-click › *Apply pattern*.
- **Remove pattern** keeps the property values the pattern set; properties a pattern controls are **hidden** while it's applied; **Ctrl+Z** undoes apply/remove.
- **Add-ins › Form Statistics** — target: Pattern = Unspecified **0**, Pattern = Custom **0**, coverage **100%**.

> [!tip] Pattern picks that show up in questions
> *Simple List* — fewer than 10 fields per record. *Simple List & Details* — List Grid for 2–3 list fields, Tabular Grid for more. *Drop Dialog* — fewer than 5 fields. *Section Stacked Chart* — up to 2 charts. *Workspace* (old) — "Do not use"; use **Operational Workspace**. *Task Single/Double* — migration only.

**Labels** in a designer: properties take `@File:LabelId` references. Create label files via *Add › New Item › Labels and Resources › Label File* (one file per language); build before use. Full treatment in [[MB-500 M05 Forms Menus and Labels|M05]].

### 1.6 Synchronizing the data dictionary

Sync makes SQL match metadata: **tables** and their **extensions**, **indexes**, **views**, and **data entities** (SQL **views** plus **staging tables** — so you must sync when you build entities).

**When you must sync:** after adding or changing tables, fields, indexes, views, entities, enums used in tables, or configuration keys; after restoring a database onto a dev box (a **full** sync is mandatory after a `.bacpac` import). An out-of-sync database shows up as **SQL errors** in the client. Code-only changes need a build (and on UDE a deploy), not a sync.

**Entry points on a classic dev box:**

| Entry point | Scope | Notes |
|---|---|---|
| Project property **Synchronize database on build** = True | The project's model, every build | Turn **off** while you're churning many tables, back **on** before you test |
| Right-click project › **Synchronize \<project\> with database** | The project | Fast, targeted |
| **Dynamics 365 › Synchronize database** › **Synchronize** | Everything | Long. Needs fully compiled Platform, Foundation and Suite first |
| **Build models › Options › Synchronize Database** | After the full build | Runs after compilation |

> [!warning] Doc variance — the build-dialog sync option
> The training unit calls it **"Synchronize Database on Build"** on the Build Models dialog; the *Build operations* doc calls it **"Synchronize Database"**; *"Synchronize database on build"* is the **project property**. Answer by the concept: sync after a successful build.

**Sync failures you should recognise** — most come from `DBSync.err` when a package deployment fails at step *GlobalUpdate script for service model: AOSService*; the last row comes from a Visual Studio sync on a dev box after a database restore (event ID 140 in the application log):

| Message fragment | Meaning → fix |
|---|---|
| `Create Unique Index` failed | Existing data violates your new **unique index** → fix the data, rerun |
| `Converting Field` | A field type change the engine can't convert in place |
| `There's already an object named` | `SqlDictionary` and SQL are out of step |
| `exceeds the maximum length of 1,700 bytes for nonclustered indexes` | Your index is too wide → redesign it |
| `syncengine.exe exited with code -1` after a DB restore | Source DB's platform is **newer** than the target's kernel → upgrade the target |

Also know:
- Syncing **before the assemblies finish compiling** can report success when it **failed**.
- A table extension whose metadata is **missing** from an environment can cause the sync to **drop columns and tables** — keep binaries and databases in step.
- `AXUpdateInstaller.exe devinstall` installs an AOT package on a dev box **without** a sync — run it from Visual Studio afterwards.
- Breaking data-model changes (shrinking a string, lowering real precision, changing constraints/indexes) may stop consumers from syncing at all (→ [[MB-500 M10 Chain of Command and Events|M10]] on breaking changes).

**Configuration keys and maintenance mode.** Config keys can only be changed in **maintenance mode** (*System administration › Setup › Licensing › License configuration* is read-only otherwise). On a **cloud-hosted** box: set `CONFIGURATIONMODE` = 1 in `SQLSYSTEMVARIABLES`, restart IIS (World Wide Web Publishing Service), change keys, set the value back to 0 and restart IIS again, then run a **full DB sync from Visual Studio** (Tier 1 only — Tier 2+ syncs automatically when it leaves maintenance mode). On a **UDE**: turn on **Administration mode** in PPAC — "the same effect as maintenance mode". A disabled config key on an entity's backing table makes the system swap in a **temporary table**.

**On a UDE** (detail in [[MB-500 M02 ALM and Environment Management#1.7 UDE — the Unified Developer Environment in PPAC|M02 §1.7]]):
- **Deploy model for project** (right-click the project) **never syncs**.
- The project setting **Deploy changes to online environment** makes every build/rebuild deploy just the changes since the last successful deployment, and honours the project's sync setting.
- *Deploy models…* and *Build models › Deploy to connected online environment* sync **only if you tick it**.
- *Dynamics 365 › Synchronize database…* syncs **all modules** without deploying.
- In **Administration mode**, a deploy is **code-only** and **skips sync** — the recovery path when a bad sync locked you out.
- ISV licences (`__License` folder beside `bin`) need a **full DB sync** before they bite.
- Logs: *FinOps Cloud Runtime* output pane, or **Finance and Operation Package Manager App › Operation History › `operationlogs.zip`**.

#### Troubleshooting a failed sync — the drill (18 Dec 2026)

The new wording asks you to **troubleshoot**, not just press Synchronize. Work it in four steps.

**1 · Recognise the symptom**

| Where you are | What a sync failure looks like |
|---|---|
| Client, after a build | **SQL errors** on forms that touch your table — the database is out of step with metadata. A successful sync usually fixes it. |
| Classic dev box, Visual Studio | Sync errors in the **Output** pane / **Error List**; after a DB restore, `syncengine.exe exited with code -1` (event ID 140) |
| UDE | Errors in the **FinOps Cloud Runtime** output pane; details in the Package Manager app's **Operation History › `operationlogs.zip`** |
| LCS package deployment | Step **"GlobalUpdate script for service model: AOSService"** fails |

**2 · Find the log**
- Package deployment: download the logs, open the failed step's folder (runbook steps are under **ExecuteRunbook**), then read **`DBSync.err`** first and **`DBSync.log`** for detail.
- Check that the **build finished** before the sync ran — a sync started before the assemblies compiled can report success when it failed.

**3 · Match the message to a fix**

| Message fragment | Cause | Fix |
|---|---|---|
| `Create Unique Index` | Existing rows break your new unique index | Clean the duplicates, rerun |
| `Converting Field` | A type/size change the engine can't convert in place | Follow the message; often a staged change (new field, copy data, drop old) |
| `failed because one or more objects access this column` | An index on the column blocks the change | If the index is in metadata, it's a SyncEngine issue; if it isn't, drop the stray index in SQL and rerun |
| `exceeds the maximum length of 1,700 bytes for nonclustered indexes` | Index too wide | Redesign the index, rerun |
| `There's already an object named` / `Column names in each table must be unique` | `SqlDictionary` and SQL out of step | Not a code fix — investigate the environment; Microsoft support if it persists |
| `Timeout expired … connection from the pool` | Transient | Rerun the step |
| `Custom action sync failed` | Your application code in a sync-time action | Read the call stack, fix the code |

**4 · Recover**
- LCS: **Rerun step** for transient errors. If your customization is the cause, **cancel** the deployment and retry with a **new package**. Check Issue Search for a known fix.
- UDE: if a bad sync locks you out, switch the environment to **Administration mode** — a deploy then runs **code-only, no sync** — fix and redeploy.
- Dev box: rebuild the model, then sync the **project**; reach for a **full** sync only after a DB restore, config-key change or when the project sync can't see the problem.

### 1.7 Debugging

#### Classic dev box — F5

1. Set a breakpoint: **F9** or click the margin (red dot).
2. Set the **startup project** (right-click › *Set as StartUp Project*) and a **startup object**: project **Properties › Startup Object type** (**Form**, **Class**, **Output menu item**) + **Startup Object**, or right-click an element › **Set as Startup Object**. A startup class needs `public static void main(Args _args)`.

   > [!warning] Doc variance — startup object types
   > The *project type* page lists **Form / Class / Output menu item**; the *debug X++* page says "any form, any class that has the main method, or any menu item". If a question lists the property values, use the first.
3. **F5** (Debug › Start Debugging) opens the browser on the object. **Ctrl+F5** runs *without* the debugger — breakpoints won't hit. The project's **Company** and **Partition** properties choose where it runs.
4. Step with **F10** (over) / **F11** (into), continue with **F5**. *Debug › Delete All Breakpoints* and the **Breakpoints** window manage them.
5. **Stop Debugging** leaves the browser open so the next session starts faster; closing the browser also ends the session.

#### What the debugger shows that's F&O-specific

| Window / feature | What it gives you |
|---|---|
| **Autos** | Current **company**, **partition**, **transaction level** (ttslevel) and **user ID** |
| **Infolog** (*View › Infolog*) | `info()`/`warning()`/`error()` output inside Visual Studio |
| **Locals** | Table buffers. Fields **outside a `select` field list show as `null`** — a debugging artifact; the real value is the type's default (step over to see it). If the table is **cached**, all fields are fetched anyway. A foreign-key field lets you peek into the related record (AutoIdentification group). |
| **Immediate window** | **Not implemented for X++** — expressions must be written in **C#** |
| `print` statement | Writes to the VS **Output** window (testing convenience; use `info()` in real code) |
| `ToString()` on your classes | Makes Locals readable — but never change state in it |

**Breakpoint features** (standard VS, fully supported for X++):

- **Condition** — an expression, e.g. `i > 5`; break only when true. A breakpoint can carry several conditions.
- **Hit count** — break on the Nth hit (e.g. 100th loop iteration).
- **Action** — print a message (or run a macro) instead of breaking: a **tracepoint**; output goes to the **Output** window.

**Symbols.** *Load symbols only for items in the solution* is **on by default** for speed. With it on, **F11 into Application Suite won't step in** — clear it to debug Microsoft code. (Visual Studio Enterprise users: consider disabling IntelliTrace.)

> [!warning] Doc variance — where the symbol option lives
> *Dynamics 365 › Options › Debugging* (migration doc) vs *Tools › Options › Microsoft Dynamics 365 Finance › Debugging* (Fleet tutorial) vs "options from the **Extensions** menu, debugging tab" (UDE tutorial). Same checkbox; learn its **name** and **default**.

#### Attach instead of launch

- The AOS runs in **w3wp.exe**. When you start Visual Studio **as administrator**, **IISExpress.exe** starts and hosts F&O — attach to **IISExpress.exe** then (Microsoft's virtual-entity FAQ). Use *Debug › Attach to Process* (Ctrl+Alt+P).
- On VMs **without admin access**, *Dynamics 365 › Restart IIS Express* is the restart lever; clear **Enable Protected Mode** for the Internet and Restricted sites zones or debugging fails.
- **Batch:** run the class in-process first if you can. To debug the batch server, attach to the **batch service process**; "you might need to restart the batch service… before the batch service appears as an option to attach." Isolate your box in its **own batch group** so your jobs run there.

> [!note] Not on Learn, but every practitioner knows it
> On a classic box the batch service process is `Batch.exe` (*Microsoft Dynamics 365 Unified Operations: Batch Management Service*). Learn only says "the batch service". Expect the exam to say "attach to the batch service process" if it goes there at all.

#### Production problems — you can't debug Tier 2+

- **No RDP** to Tier 2+ sandboxes or production. Diagnose with **Trace Parser** (client **? › Trace**, needs the **System tracing user** role; uploaded traces deleted after **7 days**) and telemetry (→ [[MB-500 M22 Performance Diagnostics and Tuning|M22]]).
- **Debug a copy of production:** refresh UAT from production; request **JIT SQL access** (LCS *Maintain › Enable access*, IP firewall entry for **8 hours**); point a dev box's `web.config` (`DataAccess.Database`, `DbServer`, `SqlUser`, `SqlPwd`) at the UAT database; **IISRESET**.
  - **Never run DB sync from Visual Studio** against that database.
  - Match the code exactly (hotfix/support branch), same datacenter, revert before running storage-based batch jobs.

#### UDE — the debugger crosses the network

- **F5** on a runnable class opens a class-runner URL; **refreshing the browser re-hits the breakpoint** without restarting the debugger. Change `mi=` in the URL to open a form.
- **Dynamics 365 › Launch debugger** attaches to the cloud AOS; then drive any scenario from the browser.
- Load symbols for your packages **plus Application Platform and Application Foundation**.
- End with **Detach All**. **Stop Debugging restarts the runtime.**
- A UDE has **exactly one AOS** and never scales — "because… the Visual Studio debugger… must attach to a specific AOS process." (Unified sandbox and production environments in PPAC: min 2, max 80 AOS.)
- Unit tests must be **deployed** before they run, with **Application Foundation + Test Essentials** referenced.

---

## 2. X++ Implementation — code, commands and configuration

### 2.1 A model descriptor, annotated

```xml
<?xml version="1.0" encoding="utf-8"?>
<!-- PackagesLocalDirectory\KarooExtensions\Descriptor\KarooExtensions.xml (trimmed) -->
<AxModelInfo xmlns:i="http://www.w3.org/2001/XMLSchema-instance">
  <AppliedUpdates xmlns:d2p1="http://schemas.microsoft.com/2003/10/Serialization/Arrays" />
  <Customization>DoNotAllow</Customization>          <!-- hard-lock: nobody may overlayer this model -->
  <Description>Karoo Minerals extensions</Description>
  <DisplayName>Karoo Minerals Extensions</DisplayName>
  <Id>895972466</Id>
  <InternalsVisibleTo xmlns:d2p1="http://schemas.microsoft.com/2003/10/Serialization/Arrays">
    <d2p1:string>KarooExtensionsTests</d2p1:string> <!-- test package may see 'internal' members -->
  </InternalsVisibleTo>
  <Layer>14</Layer>                                  <!-- usr -->
  <Locked>false</Locked>
  <ModelModule>KarooExtensions</ModelModule>         <!-- the package -->
  <ModuleReferences xmlns:d2p1="http://schemas.microsoft.com/2003/10/Serialization/Arrays">
    <d2p1:string>ApplicationFoundation</d2p1:string>
    <d2p1:string>ApplicationPlatform</d2p1:string>
    <d2p1:string>ApplicationSuite</d2p1:string>
  </ModuleReferences>
  <Name>KarooExtensions</Name>
  <Publisher>Karoo Minerals</Publisher>
  <VersionBuild>0</VersionBuild>
  <VersionMajor>1</VersionMajor>
  <VersionMinor>0</VersionMinor>
  <VersionRevision>0</VersionRevision>
</AxModelInfo>
```

Read it like an examiner: **alphabetical** element order; `ModelModule` = package; `ModuleReferences` = **packages** referenced; `Layer` is an integer; `Customization` has exactly three meaningful values (*Allow*, *AllowAndWarn*, *DoNotAllow*) — "Disallow" is a distractor. The version numbers are what a pipeline's **Update Model Version** task stamps (→ [[MB-500 M04 Source Control and CI-CD|M04]]).

### 2.2 Refactoring legacy overlayering — the temporary unlock

```xml
<!-- C:\AOSService\PackagesLocalDirectory\Currency\Descriptor\Currency.xml — dev/demo box only -->
<Customization>AllowAndWarn</Customization>
```

This relaxes a Microsoft model so you can **see** your legacy overlayering as warnings while you move it into extensions. It **can't be deployed** to a Standard Acceptance Test (or higher) sandbox or production. Revert it when you're done.

Deprecating your own API while you refactor:

```xpp
public class KMOreAssayService
{
    [SysObsolete('Use KMOreAssayService::assayV2().', false)]   // false = warning, true = compile error
    public static real assay(KMSampleId _sampleId)
    {
        return KMOreAssayService::assayV2(_sampleId);
    }

    public static real assayV2(KMSampleId _sampleId)
    {
        // …
        return 0;
    }
}
```

Metadata elements and table/view/entity fields have an **IsObsolete** property — it produces compile **warnings** only (no error stage, unlike `SysObsolete(…, true)`). Metadata can't be marked `internal`.

### 2.3 Naming in code — extension classes the guideline way

```xpp
// Table extension class: type + infix + _Extension
[ExtensionOf(tableStr(CustTable))]
final class CustTableKM_Extension
{
    // CoC wrappers and new methods → M07 / M10
}

// Form extension class: add the element type for forms
[ExtensionOf(formStr(CustTable))]
final class CustTableFormKM_Extension
{
}

// Event handlers can live in any class name — but keep the prefix
internal final class KMCustTableEventHandler
{
    [DataEventHandler(tableStr(CustTable), DataEventType::Inserted)]
    public static void CustTable_onInserted(Common sender, DataEventArgs e)
    {
        CustTable custTable = sender as CustTable;
        // …
    }
}
```

The handler signature is essentially what **Events › Copy event handler method** puts on your clipboard in the table designer — paste it into your handler class and fill in the body.

### 2.4 Extensible enums — what compiles and what doesn't

```xpp
// KMOreGrade: IsExtensible = Yes, UseEnumValue = No
// Values: Low, Medium, High — a partner extension adds Premium

KMOreGrade grade = KMOreGrade::High;

// ✗ Compile error on an extensible enum: integer ordering means nothing across environments
if (grade > KMOreGrade::Medium) { }

// ✓ Learn's pattern: put enum-dependent logic in small methods that Chain of Command can wrap,
//   and avoid non-extensible default blocks
public class KMOreGradePricing
{
    public real surchargePct(KMOreGrade _grade)
    {
        switch (_grade)
        {
            case KMOreGrade::Low:    return 0;
            case KMOreGrade::Medium: return 2.5;
            case KMOreGrade::High:   return 5;
        }
        return 0;
    }
}

// In the partner's model, which adds KMOreGrade::Premium
[ExtensionOf(classStr(KMOreGradePricing))]
final class KMOreGradePricingPartner_Extension
{
    public real surchargePct(KMOreGrade _grade)
    {
        if (_grade == KMOreGrade::Premium)
        {
            return 7.5;
        }
        return next surchargePct(_grade);
    }
}
```

More from *Write extensible enums*: for `construct` methods that switch on the enum, prefer **SysExtension**; for long switch/if chains, a **class hierarchy**; for query ranges, the **`in`** keyword with an **extensible container**. Status enums with a fixed progression (Draft → Approved → Completed) shouldn't be made extensible at all.

`KMOreGrade::Premium` exists only once the extension is deployed — the snippet shows the *pattern*, not a compilable pair of models.

### 2.5 The debugging drill class

```xpp
internal final class KMDebugDrill
{
    public static void main(Args _args)
    {
        CustTrans custTrans;      // check CacheLookup first: a cached table ignores the field list
        int       i;

        select firstonly AccountNum, AmountCur from custTrans;
        // Breakpoint ↓ — Locals shows AccountNum and AmountCur; other non-system fields show null
        info(strFmt('%1 · %2', custTrans.AccountNum, custTrans.AmountCur));

        for (i = 0; i < 10; i++)
        {
            print i;              // Breakpoint ↓ — Condition: i > 5  · or Hit count >= 7 (the 7th hit is i = 6)
        }
    }
}
```

Set the class as **Startup Object**, press **F5**, then check **Autos** (company, partition, ttslevel, user) and **View › Infolog**. Turn the loop breakpoint into a **tracepoint** (*Action › log* `i = {i}`) and read it in **Output**.

### 2.6 Commands you should be able to read cold

```console
REM Model files — ModelUtil.exe lives in <PackagesLocalDirectory>\bin
ModelUtil.exe -export -metadatastorepath=K:\AOSService\PackagesLocalDirectory -modelname="KarooExtensions" -outputpath=C:\Temp
ModelUtil.exe -delete -metadatastorepath=K:\AOSService\PackagesLocalDirectory -modelname="KarooExtensions"
ModelUtil.exe -import -metadatastorepath=K:\AOSService\PackagesLocalDirectory -file=C:\Temp\KarooExtensions.axmodel
```

```sql
-- Classic dev box: enter maintenance mode to change configuration keys, then restart IIS
UPDATE SQLSYSTEMVARIABLES SET VALUE = 1 WHERE PARM = 'CONFIGURATIONMODE';
-- … change keys in System administration › Setup › Licensing › License configuration
-- … set VALUE = 0 and restart IIS again, then run a full DB sync from Visual Studio (Tier 1)
```

```text
UDE: open a form on the debugged runtime by editing the class-runner URL
https://<environment>?prt=initial&debug=vs&activityid=<unchanged>&cmp=DAT&mi=SysUserSetup
```

### 2.7 Metadata search cookbook

```text
type:table,method name:insert                                   table methods whose name contains "insert"
type:table,method name:insert code:"crosscompany" model:"Application Suite"
type:form property:formtemplate=listpage                         list-page forms
model:"Application Suite" type:formdesign property:style=simplelistdetail
type:form,formgridcontrol property:allowedit=no,heightmode=column
code:"element.lock()" type:form                                  forms that call element.lock()
type:formbuttoncontrol property:text=                            buttons with an EMPTY Text property
model:"KarooExtensions" type:Table name:KM                       your tables, ready for "Add search results to project"
```

`type:table,formDesign property:"WorkflowDataSource=TrvExpTable"` returns **nothing**: form designs live under forms, not tables. Type filters must describe a real parent → child path.

---

## 3. Comparison Tables

### 3.1 Classic dev box vs UDE — the tooling deltas

| Concern | Classic cloud-hosted / VHD | UDE |
|---|---|---|
| Visual Studio | On the VM; from **10.0.41 (PU65, Sep 2024)** only **VS 2022** is shipped and supported | **VS 2022** on your machine + Power Platform Tools + FinOps `.vsix` |
| Menu | **Dynamics 365** | **Extensions › Dynamics 365** |
| System metadata | `K:\AOSService\PackagesLocalDirectory` | Extracted to `%LOCALAPPDATA%\Microsoft\Dynamics365\<version>` |
| Your metadata | Same folder as system metadata | **Folder for your own custom metadata** (Configure Metadata) |
| Where X++ runs | Local AOS (IIS / IIS Express) | **Cloud only, after deploy** |
| Sync | Project property, project sync, *Synchronize database*, Build models option | Deploy dialogs (opt-in), *Synchronize database…*; **Deploy model for project never syncs** |
| Maintenance mode | SQL `CONFIGURATIONMODE` (or `Deployment.Setup.exe` on VHD) | PPAC **Administration mode** |
| Debug start | **F5** with startup object | **F5** (class runner) or **Launch debugger** |
| Debug end | Stop Debugging / close browser | **Detach All** (Stop restarts the runtime) |
| Symbols | *Load symbols only for items in the solution* | Your packages + **Platform + Foundation** |
| Logs | `DBSync.err` / `.log`, event logs | Output pane *FinOps Cloud Runtime*, `operationlogs.zip` |
| AOS | 1 VM | **Exactly 1 AOS**, never scales |

### 3.2 Build verbs

| Verb | Scope | When |
|---|---|---|
| **Build** (project) | New/changed elements (+ out-of-date .NET modules in the same package) | The inner loop |
| **Rebuild** (project) | All elements in the project | After deleting an element; when in doubt |
| **Clean** | Removes previous outputs | Corrupt or stale output |
| **Build models** | Whole packages (+ referenced, if ticked) | Full builds; options for sync, reports, BP, pre-compiled forms, cross-reference |
| **Create Deployment Package** (*Dynamics 365 › Deploy*) | Selected packages → zip | Dev only — real packages come from the **build pipeline** (→ [[MB-500 M04 Source Control and CI-CD\|M04]]) |

### 3.3 Three ways to find things

| Tool | Searches | Best for | Gotcha |
|---|---|---|---|
| **Application Explorer** filter | The model store tree, by type/model/name/date/extension point | Browsing; adding results to a project | "Add search results to project" needs **one model** |
| **Metadata search** | Names, types, **properties**, **code** | "Which forms call `element.lock()`?" | Comma logic differs per filter (`type:` root AND sub; `property:` AND) |
| **Find references** | Cross-reference DB | Impact analysis | Stale unless built with *Build cross reference data* |

### 3.4 Changing an existing element — four buttons, four consequences

| Button | Result | Upgrade-safe? | When it's right |
|---|---|---|---|
| **Create extension** | `Element.YourModel` holding only your delta | ✓ | Almost always |
| **Customize** | Overlayer copy in a higher layer of the same package | ✗ (blocked on sealed models) | Legacy upgrade work only |
| **Duplicate in project** | A new element, a copy | ✓ but you own the fork | You need a *different* element, not a changed one |
| **Add to project** | Reference to the base element | n/a | Reading, or editing your own model's elements |

### 3.5 Debugging instruments

| Instrument | Breaks? | Output | Best for |
|---|---|---|---|
| Breakpoint | Yes | — | Stop and inspect |
| **Condition** | Only when true | — | "Only when balance < 0" |
| **Hit count** | On the Nth hit | — | Bugs at iteration 1,000 |
| **Action (tracepoint)** | No | **Output** window | Logging without stopping |
| **Autos** | — | Company, partition, ttslevel, user | "Why is this running in the wrong company?" |
| **Infolog** window | — | `info()` output | Following status messages |
| **Immediate** | — | **C# only** | Quick evaluation — not X++ |
| **Trace Parser** | — | Captured trace | Tier 2+ and performance (→ [[MB-500 M22 Performance Diagnostics and Tuning\|M22]]) |

---

## 4. Exam Traps

> [!danger] Extension model = new package
> "Create an extension model" means **Create new package** in the wizard. Choosing an existing package is the overlayering path, supported only to upgrade legacy code.

> [!danger] Code is available when you **build**
> Not when you save, not when you shelve, not when you check in. On a UDE, add **deploy**. Schema changes need **sync** on top.

> [!danger] New fields don't appear? Sync.
> You extended a table, built, and the fields aren't there: **database synchronization** — not debugging, not code analysis, not a deployable package.

> [!danger] Update model parameters needs a restart
> Changes in *Update model parameters* take effect **only after Visual Studio restarts**. It's also the fix when **Create extension** isn't possible: your model must **reference** the element's model.

> [!danger] Descriptor values
> `<Customization>` is **Allow / AllowAndWarn / DoNotAllow**. There's no UI for it. A hard-locked package can hold only **one** model. The `AllowAndWarn` refactoring unlock on a Microsoft model can't go to Tier 2+.

> [!danger] Extension naming
> `CustTable.Extension` and `CustTable_Extension` are both **wrong**. Use the model name or prefix as an infix: `CustTable.KarooExtensions`, `CustTableKM_Extension`. Added fields start with the prefix.

> [!danger] EDT extensions are tiny
> Only **Label, Help text, Form help, Country region codes, String size, Decimals** — and String size only when the EDT doesn't extend another EDT, never smaller than before. A table field's EDT can be swapped only for one **derived from** the current EDT.

> [!danger] Extensible enums
> `IsExtensible = Yes` + `UseEnumValue = No`. No `<`, `>` or ranges — compile **errors**. Extension values differ per environment. Max **250** values.

> [!danger] Application Explorer isn't the AX 2012 AOT
> You don't edit in it. "Add search results to project" requires results from **one model**.

> [!danger] Metadata search vs Issue Search
> `type:table,method name:insert` belongs to **Metadata search**. `$\Classes\X#method` belongs to **LCS Issue Search**.

> [!danger] Ctrl+F5 doesn't debug
> **F5** starts the debugger; **Ctrl+F5** runs without it. Startup object types: **Form, Class (with `main`), Output menu item** in the project properties table.

> [!danger] The Immediate window speaks C#
> It isn't implemented for X++. And unselected fields showing **null** in Locals are a debugger artifact, not a bug — unless the table is cached, in which case every field is fetched.

> [!danger] F11 won't enter Microsoft code by default
> *Load symbols only for items in the solution* is **on** by default. Clear it to step into Application Suite.

> [!danger] UDE debugging
> **Detach All**, never Stop (Stop **restarts the runtime**). **Deploy model for project** never syncs. Admin-mode deploys are **code-only**. One AOS, always.

> [!danger] No debugger on Tier 2+
> No RDP to sandboxes or production. Use **Trace Parser** and telemetry, or debug a **copy** of production through JIT access — and **never sync** against that database.

---

## 5. Question Bank

> [!info] How to use this bank
> **10 Easy · 10 Medium · 10 Hard** — multiple choice, *choose two/three*, goal series, ordering, activities and mini-projects. Answers are folded; commit first. Every question is original, written from the MS Learn pages cited in this note and Microsoft's published question *formats* — no leaked exam content.
>
> Score: Easy `__/10` · Medium `__/10` · Hard `__/10`

### 5.1 Easy — recall

> [!question] E01 · You run the **Create model** wizard to build an extension model for Karoo Minerals. Which option do you select on the package step?
> - A. Select an existing package: **ApplicationSuite**
> - B. **Create new package**
> - C. Select an existing package: **ApplicationPlatform**
> - D. Leave the package blank so the build picks one
>
> > [!success]- Answer
> > **B.** An extension model gets its own package and assembly. A and C put the model *inside* a Microsoft package — the legacy overlayering route, which sealed Microsoft models reject. D isn't an option: every model belongs to a package.

> [!question] E02 · When does your X++ change become available in your local (classic) finance and operations environment?
> - A. When you save the file
> - B. When you shelve your changes
> - C. When you check in to source control
> - D. When you build it
>
> > [!success]- Answer
> > **D.** Saving writes XML; shelving and check-in move it to the server. Only the **build** produces the assemblies the AOS runs. On a UDE you also **deploy**.

> [!question] E03 · You added two fields to a table extension and built successfully, but the fields aren't in the table. What should you do?
> - A. Debug the table's `insert()` method
> - B. Synchronize the database
> - C. Run Best Practice checks on the solution
> - D. Create a deployable package
>
> > [!success]- Answer
> > **B.** The build compiled the metadata; **sync** creates the columns. A and C don't touch the schema. D is how code reaches *other* environments.

> [!question] E04 · Which `<Customization>` value in a model descriptor makes overlayering of that model a **compile error**?
> - A. `Disallow`
> - B. `AllowAndWarn`
> - C. `DoNotAllow`
> - D. `<Locked>true</Locked>`
>
> > [!success]- Answer
> > **C.** `AllowAndWarn` is the soft lock (warnings). `Disallow` isn't a valid value. `Locked` is a different element and isn't the overlayering switch.

> [!question] E05 · Which project property makes every build of the project synchronize the database?
> - A. Build Pre-Compiled Forms
> - B. Synchronize database on build
> - C. Deploy changes to online environment
> - D. Startup Object type
>
> > [!success]- Answer
> > **B.** A is a *Build models* option. C is a **UDE** project setting that deploys incremental changes — it follows the sync setting but isn't it. D chooses what F5 opens.

> [!question] E06 · You pause at a breakpoint and want to evaluate an expression in the **Immediate** window. What language must you use?
> - A. X++
> - B. C#
> - C. T-SQL
> - D. The Immediate window is disabled for finance and operations
>
> > [!success]- Answer
> > **B.** The Immediate window isn't implemented for the X++ stack, but it still works if you write the snippet in C#. D overstates it.

> [!question] E07 · Which **two** values does the **Autos** window show that are specific to finance and operations apps? *(Choose two.)*
> - A. The current company
> - B. The current transaction level (ttslevel)
> - C. The SQL session ID
> - D. The batch group of the current session
>
> > [!success]- Answer
> > **A and B.** Autos also shows the **partition** and the **current user ID**. C and D aren't listed by the debugger.

> [!question] E08 · Which name for an extension of the `CustTable` table follows Microsoft's naming guidelines for a model named `KarooExtensions`?
> - A. `CustTable.Extension`
> - B. `CustTable_Extension`
> - C. `CustTable.KarooExtensions`
> - D. `KMCustTable`
>
> > [!success]- Answer
> > **C.** The infix is the model name or prefix; the tools default to the model name. A and B are explicitly called out as names **not** to use. D is how you'd name a **new** table, not an extension.

> [!example] E09 · Activity — Your first extension model, end to end (≈45 min, classic dev box or UDE)
> 1. *Model Management › Create model*: `KarooExtensions`, publisher *Karoo Minerals*, layer **usr**, **Create new package**, reference Application Platform, Application Foundation and Application Suite, tick **Create new project** and **Make this my default model**.
> 2. Open `Descriptor\KarooExtensions.xml` and confirm the `Layer`, `ModelModule` and `ModuleReferences` values.
> 3. Add the `KMDebugDrill` class from §2.5. Make it the **Startup Object**. Press **F5**.
> 4. Change the project's **Company** property, run again, and watch **Autos** change.
>
> > [!success]- Checkpoints
> > - `<Layer>14</Layer>` for usr; `ModelModule` = `KarooExtensions`.
> > - Ctrl+F5 runs without hitting breakpoints — prove it once.
> > - On a UDE: deploy first (*Deploy models…*), and finish with **Detach All**.

> [!example] E10 · Activity — Application Explorer scavenger hunt (≈30 min)
> Using only Application Explorer and Metadata search, find:
> 1. The model that owns `CustTable` (switch to **Model view**).
> 2. Every table method named like `insert` in Application Suite whose code contains `crosscompany`.
> 3. Every form button whose **Text** property is empty.
> 4. All references to `CustTable.CreditMax` — then draw them with **View references**.
> 5. The package dependency graph of your model (DGML).
>
> > [!success]- Checkpoints
> > - 2: `type:table,method name:insert code:"crosscompany" model:"Application Suite"`
> > - 3: `type:formbuttoncontrol property:text=`
> > - 4: needs a cross-reference database built with *Build cross reference data*.
> > - 5: Model view › right-click the model › *View package dependencies*.

### 5.2 Medium — apply

> [!question] MD01 · You're designing `KMOreGrade` so partners can add values later. **Which two** statements are true? *(Choose two.)*
> - A. Set **IsExtensible = Yes** and **UseEnumValue = No**
> - B. Extension values get the same integer in every environment
> - C. Code such as `if (grade > KMOreGrade::Medium)` raises a compile error
> - D. An extensible enum can hold up to 1,000 values
>
> > [!success]- Answer
> > **A and C.** B is false: extension values are assigned at sync time and differ between environments — that's *why* comparisons are banned. D: the hard limit is **250**.

> [!question] MD02 · You add Application Suite as a reference through **Update model parameters**. The wizard finishes, but the compiler still can't resolve `CustTable`. What's the most likely fix?
> - A. Run a full database sync
> - B. Restart Visual Studio
> - C. Rebuild the Application Suite package
> - D. Re-run the Create model wizard with the same name
>
> > [!success]- Answer
> > **B.** Parameter changes take effect only after Visual Studio restarts. A affects the schema, not references. C is unnecessary — the reference metadata already exists. D would fail or duplicate the model.

> [!question] MD03 · While debugging, **F11** on a call to `SalesFormLetter::construct()` steps *over* it instead of into it. What do you change?
> - A. Run Visual Studio as administrator
> - B. Clear **Load symbols only for items in the solution**
> - C. Set `SalesFormLetter` as the startup object
> - D. Switch the project to **Rebuild** mode
>
> > [!success]- Answer
> > **B.** By default only your solution's symbols load, for speed, so Microsoft code isn't steppable. A changes the hosting process (IIS Express), not symbols. C and D don't load PDBs.

> [!question] MD04 · In **Locals**, a `CustTrans` buffer shows `Voucher` as **null**, yet the record definitely has a voucher. Your code selected `AccountNum, AmountCur`. What explains it?
> - A. The table is cached, so the debugger can't read the field
> - B. `Voucher` wasn't in the field list; the debugger renders unselected fields as null, and the runtime value is the type's default
> - C. Record-level security hides the field from the debugger
> - D. The breakpoint fired before the `select` statement executed
>
> > [!success]- Answer
> > **B.** A is backwards: a cached table fetches **all** fields. C isn't how XDS surfaces. D would show the whole buffer empty, not just one field.

> [!question] MD05 · Which Metadata search query returns **forms that call `element.lock()`**?
> - A. `$\Forms\*#element.lock`
> - B. `code:"element.lock()" type:form`
> - C. `type:form name:"element.lock()"`
> - D. `property:code=element.lock() type:form`
>
> > [!success]- Answer
> > **B.** `code:` searches X++ text. A is Issue Search syntax. C matches element *names*. D treats code as a property.

> [!question] MD06 · You filter Application Explorer for `type:Table name:KM` and choose **Add search results to project**, but it fails. Some results come from `KarooExtensions`, others from `KarooReporting`. What do you do?
> - A. Create one project per result
> - B. Add `model:"KarooExtensions"` to the filter and repeat
> - C. Switch Application Explorer to Classic view
> - D. Run *Build cross reference data* first
>
> > [!success]- Answer
> > **B.** A project belongs to **one model**, so results must come from one model. A works but is absurd. C and D don't change the rule.

> [!question] MD07 · On a UDE you add a field to a table extension and use **Deploy model for project**. The form shows a SQL error about an invalid column. **Which two** actions fix it? *(Choose two.)*
> - A. Run *Dynamics 365 › Synchronize database…*
> - B. Redeploy with *Deploy models…* and tick the database sync option
> - C. Press F5 again — the debugger syncs on start
> - D. Put the environment into Administration mode and redeploy
>
> > [!success]- Answer
> > **A and B.** *Deploy model for project* **never** syncs. C is false. D does the opposite: admin-mode deploys are **code-only** and skip sync.

> [!question] MD08 · A UAT deployment fails at *GlobalUpdate script for service model: AOSService*. `DBSync.err` contains `Table Sync Failed … Create Unique Index` on `KMSampleTable`. **Which two** steps resolve it? *(Choose two.)*
> - A. Remove the duplicate rows in `KMSampleTable` that violate the new unique index
> - B. Select **Resume** (or rerun the step) on the deployment
> - C. Increase the database DTU tier
> - D. Delete `SqlDictionary` rows for the table
>
> > [!success]- Answer
> > **A and B.** Fix the data, then resume. C doesn't fix a uniqueness violation. D corrupts the dictionary — that's a different error (`There's already an object named…`) and never a fix you apply by hand.

> [!example] MD09 · Activity — Pattern clinic (≈45 min)
> 1. Create form `KMSampleListPage` on a new table `KMSampleTable` (5 fields).
> 2. Apply **Simple List and Details**. Read the Pattern tab and build the required containers.
> 3. Search the designer for "unspecified" and give every container a sub-pattern (e.g. **Fields and Field Groups**).
> 4. Run **Add-ins › Form Statistics** until Unspecified = 0, Custom = 0, coverage = 100%.
> 5. Remove the pattern, then **Ctrl+Z**. What came back?
>
> > [!success]- Checkpoints
> > - The variant depends on how many fields you show in the **navigation list**, not on the table's field count: 2–3 list fields → **List Grid** (the preferred default); more → **Tabular Grid**. (A 5-field record would also fit plain *Simple List* — fewer than 10 fields.)
> > - Fields and Field Groups: **SizeToContent**, one level of group depth, no static text or images.
> > - Remove pattern keeps property values; Ctrl+Z restores the pattern.

> [!example] MD10 · Activity — Breakpoint gym (≈30 min)
> On `KMDebugDrill`:
> 1. Break only when `i > 5` (**Condition**). Then remove it and achieve the same with **Hit count**.
> 2. Convert it to a **tracepoint** that logs `i` without stopping; find the output.
> 3. Add `CustTable::find(custTrans.AccountNum);` to the class and press **F11** on it — once with *Load symbols only for items in the solution* on, once with it cleared.
> 4. Classic box only: start VS as administrator and attach to **IISExpress.exe** instead of pressing F5.
>
> > [!success]- Checkpoints
> > - The loop starts at 0, so the 7th hit is `i = 6`: hit count **≥ 7** ≡ condition `i > 5`. Off-by-one is the whole lesson.
> > - With the option on, F11 steps over `find()`; cleared, it enters Application Suite.
> > - Tracepoint output → **Output** window, not Infolog.
> > - Visual Studio *not* run as admin → attach to **w3wp.exe**. (On Microsoft-managed VMs without admin access you use IIS Express instead: *Dynamics 365 › Restart IIS Express*.)

### 5.3 Hard — analyse, design, build

> [!question] H01 · Goal series — answer **Yes/No** for each.
> **Goal:** every field based on the EDT `KMSampleId` (a root string EDT — it extends no other EDT — in a partner's sealed model) must show a new label and store 30 characters instead of 20, without overlayering.
> - **S1.** Create an extension of `KMSampleId` and set **Label** and **String size**.
> - **S2.** Create table extensions for each table that uses the EDT and set **StringSize** on each field.
> - **S3.** **Duplicate in project** the EDT as `KMSampleIdV2` with the new size and label.
>
> > [!success]- Answers
> > - **S1 — Yes.** Label and String size can both be changed by an EDT extension; String size works here because the EDT extends no other EDT and the new size is larger.
> > - **S2 — No.** A table extension can relabel a field or swap its EDT for a *derived* one; it can't set field size directly. It also misses fields you don't know about.
> > - **S3 — No.** A duplicate is a new element; nothing that uses `KMSampleId` changes.

> [!question] H02 · **Which three** statements about model descriptor files are true? *(Choose three.)*
> - A. Child elements of `AxModelInfo` must be in alphabetical order
> - B. `ModuleReferences` lists the **packages** the model references
> - C. Visual Studio's *Update model parameters* dialog can set `<Customization>DoNotAllow</Customization>`
> - D. A package whose model is hard-locked can contain only one model
> - E. Adding a project's elements to source control also adds the descriptor
>
> > [!success]- Answer
> > **A, B and D.** C: there's no tooling for the customization lock — you edit the XML. E: the descriptor is checked in **separately** (Source Control Explorer › *Add Items to Folder*).

> [!question] H03 · Ordering — remove the model `KarooLegacy` from a **multi-model** package `KarooBundle` on a classic dev box.
> - Build the `KarooBundle` package
> - Delete `…\KarooBundle\Descriptor\KarooLegacy.xml`
> - Stop the AOS web service and the Batch Management service
> - Close Visual Studio
> - Run a full database sync
> - Delete the `…\KarooBundle\KarooLegacy` model folder
> - Restart the services
>
> > [!success]- Answer
> > 1. Close Visual Studio
> > 2. Stop the AOS web service and Batch Management service
> > 3. Delete the model folder
> > 4. Delete the descriptor
> > 5. Restart the services
> > 6. Build the package
> > 7. Full DB sync
> >
> > For a model in its **own** package you delete the package folder instead and skip the package build. For Tier 2+, removal is `ModuleToRemove.txt` ([[MB-500 M02 ALM and Environment Management|M02]]).

> [!question] H04 · On a **cloud-hosted** dev box you must enable a configuration key that hides a table behind a feature. **Which two** steps are required? *(Choose two.)*
> - A. Set `CONFIGURATIONMODE` to 1 in `SQLSYSTEMVARIABLES` and restart IIS, then change the key
> - B. Turn on Administration mode in the Power Platform admin center
> - C. Run a full database synchronization from Visual Studio after the key change (once you've left maintenance mode)
> - D. Rebuild Application Suite
>
> > [!success]- Answer
> > **A and C.** B is the **UDE** equivalent, not available for an LCS cloud-hosted box. D isn't needed — the key changes data, not metadata. If a key disables an entity's backing table, the system substitutes a temporary table.

> [!question] H05 · A posting bug occurs only with production data. **Which three** actions belong to Microsoft's documented approach? *(Choose three.)*
> - A. Refresh a sandbox (UAT) from production, then request just-in-time SQL access to it
> - B. Point a dev box's `web.config` `DataAccess.*` keys at the UAT database and run IISRESET
> - C. RDP into production and attach Visual Studio to w3wp.exe
> - D. Avoid running DB sync from Visual Studio against the UAT database
> - E. Run storage-based batch jobs freely; the storage account follows the database
>
> > [!success]- Answer
> > **A, B and D.** C: there's **no RDP** to production. E is false: the storage account isn't redirected, so storage-based jobs fail — revert first. Also match code exactly (support branch) and stay in the same datacenter.

> [!question] H06 · **Which two** statements about debugging on a UDE are true? *(Choose two.)*
> - A. **Stop Debugging** restarts the runtime, so you end sessions with **Detach All**
> - B. You can scale the UDE to two AOS instances to debug load-balanced scenarios
> - C. After F5 on a runnable class, refreshing the browser hits the breakpoint again without restarting the debugger
> - D. Breakpoints in undeployed code are hit as long as the project is built
>
> > [!success]- Answer
> > **A and C.** B: a UDE has **exactly one AOS** because the debugger attaches to one process. D: X++ runs only in the cloud — **deploy** first.

> [!question] H07 · Goal series — answer **Yes/No** for each.
> **Goal:** after importing a UAT `.bacpac` into a new database on a Tier 1 box and repointing the AOS, the client throws SQL errors. Make it usable.
> - **S1.** Run **Dynamics 365 › Synchronize database** from Visual Studio.
> - **S2.** Run *Build models* without the sync option.
> - **S3.** Restart IIS only.
>
> > [!success]- Answers
> > - **S1 — Yes.** A full sync is mandatory after a bacpac import.
> > - **S2 — No.** It compiles; it doesn't reconcile the schema.
> > - **S3 — No.** It clears caches, not schema drift. If the sync itself fails with `syncengine.exe exited with code -1`, the source platform is newer than yours — upgrade the box.

> [!example] H08 · Mini-project — Karoo model blueprint (≈2 h, design + build)
> **Scenario:** Karoo Minerals needs: ore-grade fields on `InventTable` and `CustTable`; a new assay service; an SSRS report; unit tests that call `internal` assay helpers; and a promise to its auditors that nobody else will overlayer their code.
> **Deliverable:** model/package map, descriptor XML for each package, naming table, and a working build.
>
> > [!success]- Marking rubric
> > - [ ] Extension models in **new packages**; references justified (Platform, Foundation, Suite)
> > - [ ] A separate **test package** referencing **Test Essentials**; production package has `InternalsVisibleTo` naming it
> > - [ ] `<Customization>DoNotAllow</Customization>` on Karoo's packages — and the consequence: **one model per package**
> > - [ ] Names: prefix `KM` on new elements; `InventTable.KarooExtensions`, `CustTableKM_Extension`; added fields prefixed
> > - [ ] Extensible enum for ore grade (`IsExtensible`, `UseEnumValue = No`) and no ordinal comparisons in code
> > - [ ] Descriptors checked in **separately**; test package excluded from deployable packages (→ [[MB-500 M04 Source Control and CI-CD|M04]])
> > - [ ] Dependency graph (DGML) attached and acyclic; lower code calls higher code only via **delegates**

> [!example] H09 · Mini-project — "Debug anything" field guide (≈2 h)
> **Deliverable:** a one-page runbook with the exact steps for five cases:
> 1. A form's `init()` on a classic box
> 2. A batch job's `run()`
> 3. A Dataverse **virtual entity** update arriving in F&O
> 4. Any form on a UDE
> 5. A production-only defect
>
> > [!success]- Marking rubric
> > - [ ] 1: startup object = the form (Startup Object type **Form**), F5, breakpoint in `init()`
> > - [ ] 2: run in-process first; else attach to the **batch service process** (restart it if it doesn't list); own **batch group**
> > - [ ] 3: VS as admin → attach **IISExpress.exe** (else **w3wp.exe**); breakpoint in **`CDSVirtualEntityController`**
> > - [ ] 4: deploy → **Launch debugger** (or F5 + edit `mi=`), symbols for Platform + Foundation, **Detach All**
> > - [ ] 5: no RDP → **Trace Parser** (System tracing user) / telemetry; or the JIT + `web.config` UAT-copy method, **no sync**
> > - [ ] Symbol option, Autos and Infolog used deliberately

> [!example] H10 · Mini-project — Sync-failure clinic (≈1–2 h)
> **Scenario:** five sync failures. Items 1–3 come from `DBSync.err` in failed deployments; item 4 from a Visual Studio sync after a bacpac restore; item 5 produced no error at all:
> 1. `Create Unique Index` on `KMSampleTable`
> 2. `exceeds the maximum length of 1,700 bytes for nonclustered indexes`
> 3. `There's already an object named 'KMASSAYVIEW'`
> 4. `syncengine.exe exited with code -1` right after a DB restore
> 5. Columns vanished from `CustTable` after a restore — no error at all
>
> **Deliverable:** cause, fix and prevention for each.
>
> > [!success]- Marking rubric
> > - [ ] 1: duplicate data → clean it, **Resume**; prevention: dedupe script/data check before deploying the index
> > - [ ] 2: index too wide → narrow it (fewer/shorter key fields, included columns where appropriate); review in code review
> > - [ ] 3: `SqlDictionary` and SQL out of step → support case / environment repair, not hand-editing
> > - [ ] 4: source platform **newer** than target kernel (event ID 140) → upgrade the target platform, or apply Microsoft's documented workaround: reset `SYSTABVERSION` in `SQLSYSTEMVARIABLES`
> > - [ ] 5: table-extension **metadata missing** from the target → sync dropped columns; always build + sync (dev) or deploy (Tier 2+) after restoring across binary versions
> > - [ ] General: sync only after compile completes; read `DBSync.log` and use **Resume/Rerun step**

### 5.4 New for 18 Dec 2026 — troubleshooting the sync

> [!question] T01 · Easy · After you add a field and build, the form throws SQL errors when it opens. What's the first thing to do?
> - A. Restart IIS
> - B. Synchronize the database
> - C. Rebuild the whole application
> - D. Delete the table extension and recreate it
>
> > [!success]- Answer
> > **B.** An out-of-sync database shows up as SQL errors in the client, and a successful sync usually resolves it.

> [!question] T02 · Medium · A package deployment fails at **GlobalUpdate script for service model: AOSService**. Which **two** files do you read first, in which order?
> - A. `DBSync.err`, then `DBSync.log`
> - B. `DBSync.log`, then `AXUpdateInstaller.log`
> - C. The Windows Security log, then `DBSync.err`
> - D. `operationlogs.zip`, then `DBSync.log`
>
> > [!success]- Answer
> > **A.** That step failing points at DB sync or report deployment. `DBSync.err` lists the errors; `DBSync.log` has the detail. `operationlogs.zip` is the UDE route, not LCS.

> [!question] T03 · Medium · `DBSync.err` shows `Table Sync Failed for Table KMOreLoad … Create Unique Index`. What happened, and what do you do?
> - A. The index is wider than 1,700 bytes — redesign it
> - B. Existing rows violate the new unique index — fix the data, then rerun
> - C. SqlDictionary is corrupt — open a support ticket
> - D. The connection pool timed out — rerun
>
> > [!success]- Answer
> > **B.** Classic case after adding `AllowDuplicates = No` on an index (Challenge 2's `LoadIdIdx`, for example) to a table that already has duplicate IDs.

> [!question] T04 · Hard · Goal series. On your UDE, a deploy with sync fails and now the environment won't start, so you can't redeploy a fix.
> **Solution:** Turn on **Administration mode** in PPAC, deploy the corrected model, then turn Administration mode off. Does this meet the goal?
> - A. Yes
> - B. No
>
> > [!success]- Answer
> > **A. Yes.** In Administration mode a deploy is code-only and skips the sync — that's the documented recovery route. *Variant:* "Right-click the project › Deploy model for project and tick sync" → **No** — *Deploy model for project* never syncs, and a sync is what broke it.

> [!question] T05 · Hard · Ordering. A sync error stops your LCS deployment and the cause is **your** new unique index on data that isn't unique. Put the recovery in order.
> 1. Read `DBSync.err` in the failed step's logs
> 2. Cancel the deployment
> 3. Fix the data, or change the index, in your model
> 4. Build a new deployable package and deploy it
> 5. Download the deployment logs
>
> > [!success]- Answer
> > **5 → 1 → 2 → 3 → 4.** When your customization causes the failure, the docs say to cancel and retry with a new package rather than rerunning the same step.

---

## 6. Links

- **Index:** [[MB-500 Master Index]] · **Previous:** [[MB-500 M02 ALM and Environment Management|M02]] · **Next:** [[MB-500 M04 Source Control and CI-CD|M04 · Source Control and CI/CD]]
- **Hubs:** [[Deployable Packages]] · [[Data Entities]] · [[Chain of Command]]
- **Forward links:** [[MB-500 M05 Forms Menus and Labels|M05]] (forms, patterns, labels) · [[MB-500 M06 Data Model and Entities|M06]] (tables, EDTs, entities) · [[MB-500 M07 Classes and AOT Extensions|M07]] (extension classes) · [[MB-500 M10 Chain of Command and Events|M10]] (CoC, delegates, breaking changes) · [[MB-500 M12 Unit Testing|M12]] (Test Essentials, `InternalsVisibleTo`) · [[MB-500 M22 Performance Diagnostics and Tuning|M22]] (Trace Parser)

**Added 30 Nov 2026 (18 Dec 2026 outline):** [MB-500 study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/mb-500) · [Troubleshoot package application issues — Typical database synchronization issues](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/deployment/deployable-package-troubleshooting) · [Synchronize data changes with the database (unit)](https://learn.microsoft.com/training/modules/customize-visual-studio-finance-operations/5-synchronize)

**Sources (MS Learn, retrieved 16 Oct 2026):**
[Study guide for Exam MB-500](https://learn.microsoft.com/credentials/certifications/resources/study-guides/mb-500) ·
[Start developing by using Visual Studio (training)](https://learn.microsoft.com/training/modules/customize-visual-studio-finance-operations/) ·
[Create and build projects](https://learn.microsoft.com/training/modules/customize-visual-studio-finance-operations/2-projects) ·
[Manage metadata by using the Application Explorer](https://learn.microsoft.com/training/modules/customize-visual-studio-finance-operations/3-metadata) ·
[Synchronize data changes with the database](https://learn.microsoft.com/training/modules/customize-visual-studio-finance-operations/5-synchronize) ·
[Create new elements](https://learn.microsoft.com/training/modules/customize-visual-studio-finance-operations/6-element-design) ·
[Module assessment](https://learn.microsoft.com/training/modules/customize-visual-studio-finance-operations/8-check) ·
[Set up and work in the developer environment (training)](https://learn.microsoft.com/training/modules/finance-operations-developer-environment/) ·
[Models and packages (training)](https://learn.microsoft.com/training/modules/finance-operations-developer-environment/models-packages) ·
[Design and create models (training)](https://learn.microsoft.com/training/modules/finance-operations-developer-environment/design-create-models) ·
[Access and configure Visual Studio (training)](https://learn.microsoft.com/training/modules/finance-operations-developer-environment/access-configure-visual-studio) ·
[Development tools in Visual Studio](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/development-tools-overview) ·
[Models and packages](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/models) ·
[Model split](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/model-split) ·
[Export and import models](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/models-export-import) ·
[Turn off model customization and deprecate functionality](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/lock-models) ·
[Relax model restrictions to refactor overlayering](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/extensibility/refactoring-over-layering) ·
[Customize through extension and overlayering](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/extensibility/customization-overlayering-extensions) ·
[Customize model elements through extension](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/extensibility/customize-model-elements-extensions) ·
[Naming guidelines for extensions](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/extensibility/naming-guidelines-extensions) ·
[Extensibility changes in version 8.0](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/extensibility/changes-80) ·
[Modify EDTs through extension](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/extensibility/modify-edt) ·
[Write extensible enums](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/extensibility/extensible-enums) ·
[Add values to enums through extension](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/extensibility/add-enum-value) ·
[Finance and operations project type in Visual Studio](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/projects) ·
[Application Explorer](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/application-explorer) ·
[Metadata search in Visual Studio](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/metadata-search-visual-studio) ·
[Commands for determining how elements are used](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/element-usage) ·
[Element designers](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/element-designers) ·
[Form styles and patterns](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/user-interface/form-styles-patterns) ·
[Form patterns for migrated forms](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/user-interface/select-form-pattern) ·
[Build operations](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/build-operations) ·
[Build and debug projects](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/build-debug-project) ·
[Debug X++ code by using the debugger](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/debug-xpp) ·
[Debug a copy of the production database](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/database/dbmovement-scenario-debugdiag) ·
[Export a copy of the UAT database](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/database/dbmovement-scenario-exportuat) ·
[Troubleshoot package application issues](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/deployment/deployable-package-troubleshooting) ·
[Install deployable packages from the command line](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/deployment/install-deployable-package) ·
[Maintenance mode](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/sysadmin/maintenance-mode) ·
[VMs that don't allow admin access FAQ](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/sysadmin/vms-no-admin-access) ·
[Virtual entities FAQ](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/power-platform/faq) ·
[Prepare to migrate code](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/migration-upgrade/prepare-migration) ·
[Breaking changes](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/extensibility/breaking-changes) ·
[UDE: Install and configure development tools](https://learn.microsoft.com/power-platform/developer/unified-experience/finance-operations-install-config-tools) ·
[UDE: Write, deploy, and debug X++ code](https://learn.microsoft.com/power-platform/developer/unified-experience/finance-operations-debug) ·
[UDE: Inner-loop workflow](https://learn.microsoft.com/power-platform/developer/unified-experience/finance-operations-innerloop) ·
[UDE: Administration mode](https://learn.microsoft.com/power-platform/developer/unified-experience/finance-operations-deploy-admin-mode) ·
[UDE FAQ](https://learn.microsoft.com/power-platform/developer/unified-experience/finance-operations-faq) ·
[Elastic compute](https://learn.microsoft.com/power-platform/admin/unified-experience/elastic-compute)
