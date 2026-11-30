---
title: "M04 · Source Control and CI/CD"
module: M04
domain: D2
status: done
aliases:
  - M04
  - Source Control and CI/CD
  - Source Control and CI-CD
tags:
  - mb500/module
  - mb500/d2
  - d365fo/source-control
  - d365fo/azure-devops
  - d365fo/cicd
skills:
  - Create, check out, review, and check in code
  - Maintain project artifacts
  - Compare code and resolve version conflicts
skills_retired:
  - Branch and merge code
  - Choose a version control system
  - Implement continuous integration and continuous delivery (CI/CD)
outline: 2026-12-18
retrieved: 2026-10-16
updated: 2026-11-30
---

# M04 · Source Control and CI/CD

> Code on one machine is a rumour. Version control turns it into a record, the pipeline turns the record into a package, and the branch decides when the truth is allowed into production.

> [!abstract] Skills measured — D2 · Apply developer tools (**10–15%** from 18 Dec 2026) · *Manage source code and artifacts by using Microsoft Azure DevOps **and GitHub** version control* — rated **Major** in the 18 Dec 2026 change log.
> - Create, check out, review, and check in code
> - Maintain project artifacts
> - Compare code and resolve version conflicts
>
> **GitHub** is new in the objective title → [[#1.10 GitHub — the same three jobs on GitHub (new · 18 Dec 2026)|§1.10]].
>
> ← [[MB-500 M03 Visual Studio Tooling|M03]] · [[MB-500 Master Index]] · Next → [[MB-500 M05 Forms Menus and Labels|M05]]

> [!note] What changed on 18 Dec 2026
> - **Added:** GitHub alongside Azure DevOps → new §1.10, §3.6, traps and §5.4 questions G01–G07.
> - **Dropped as named skills:** *Branch and merge code*, *Choose a version control system*, *Implement CI/CD*. §1.6, §1.8 and §1.9 stay as background: you can't resolve a merge conflict without branches, and package deployment between environments is still tested under **D1** (M02).
> - **Study weight:** put your time into **check in / review**, **project artifacts** and **compare / resolve** — in TFVC, Git and on GitHub.
> - **Domain weight:** D2 rises from 5–10% to **10–15%**.

> [!warning] Two defaults that disagree — as of 16 Oct 2026
> - **Finance and operations docs and training:** TFVC is "the **default option** for finance and operations apps"; Git is "also supported for X++ development".
> - **Azure DevOps:** **Git** is the default for new projects; TFVC is "feature complete"; the organization/project setting **Disable creation of TFVC repositories** is **on by default** for new projects (2024) and Microsoft says it will eventually be impossible to turn off.
> - **Consequences you'll be tested on:** YAML pipelines need **Git** — TFVC builds use **Classic** pipelines only. LCS still **checks for a TFVC repo** when it deploys a *build environment*. The UDE docs and the PPAC build tutorials use **Git**.
> - The training module therefore says: *confirm which version control system your project uses before you start.* So should you, in every scenario question.

---

## 1. Architecture & Concepts

### 1.1 The whole pipeline on one page

```mermaid
flowchart LR
  subgraph DEV["Developer box (classic VM or UDE)"]
    VS["Visual Studio<br/>Team Explorer"] --> WS["Workspace / clone<br/>Metadata · Projects"]
  end
  WS -- "check in / push" --> REPO[("Azure Repos<br/>TFVC $/…/Trunk/Main<br/>or Git")]
  REPO -- "CI trigger · schedule · gated" --> BUILD["Build pipeline<br/>NuGet restore → MSBuild (xppc)<br/>→ model version → package"]
  BUILD --> ART[["Artifacts<br/>LCS deployable package<br/>+ PP unified package"]]
  ART -- "LCS Asset Upload/Deploy" --> SBX["LCS sandbox (Tier 2+)"]
  ART -- "PowerPlatformDeployPackage" --> USE["Unified env (UDE / USE)"]
  SBX -- "release candidate → LCS UI only" --> PROD[("Production")]
  USE -- "pipeline + approvals" --> PROD
```

Read it as three contracts:

1. **Source → build:** what's in the repo must be enough to compile — element XML, **descriptors**, one **`.rnrproj` per package**, NuGet config files.
2. **Build → artifact:** a hosted agent compiles and packages; it can't sync a database or run SysTest.
3. **Artifact → environment:** LCS-managed environments take packages through the Asset library (production by hand); PPAC-managed environments take **unified packages** through Power Platform tasks (production can be automated, with approvals).

### 1.2 Wiring Visual Studio to Azure DevOps (TFVC)

**Plug-in first:** *Tools › Options › Source Control › Plug-in Selection* → **Current source control plug-in = Visual Studio Team Foundation Server**. If you sign in to the dev box as an administrator, run Visual Studio **as administrator**.

**Connect:** *View › Team Explorer* → **Manage Connections** (green plug) → **Connect to Team Project** → **Servers** → organization URL (`dev.azure.com/<org>`, older orgs `<org>.visualstudio.com`) → sign in → tick the project → **Connect**.

**Map the workspace** (*Advanced Configuration › Advanced*):

| Server folder | Classic dev box (local AOS) | UDE |
|---|---|---|
| `$/<Project>/Trunk/Main/Metadata` | `K:\AOSService\PackagesLocalDirectory` (drive varies: C:, I:, K:) | Your **Folder for your own custom metadata** (Configure Metadata) |
| `$/<Project>/Trunk/Main/Projects` | Your Visual Studio **Projects** folder (default `C:\Users\<user>\source\repos`) | Same |

- The training also says: change the workspace from **Private** to **Public** and remove all existing mappings first.
- In the docs' walkthrough you select **Map**, then **No** on the next dialog — map first, then get latest deliberately from Source Control Explorer.

> [!warning] Doc variance — Private or Public workspace?
> The F&O training unit says switch to **Public**. Azure DevOps guidance: **Private** for a single developer; **Public** lets several people share one computer (e.g. resolving a large conflict set together); **Public (limited)** lets others use the workspace, but only the owner can check in. A Microsoft knowledge check rejects "Public workspace (limited)" and "Server location" as the right setup steps, and accepts **mapping Metadata to PackagesLocalDirectory**. On the exam, the *mapping* is the point.

**Local vs server workspaces** (Azure DevOps):

| | Local workspace | Server workspace |
|---|---|---|
| Offline work | ✓ (cached base copies) | Limited — Visual Studio can *Go Offline*, then *Go Online* turns your edits into pending changes |
| Files read-only until checked out | No | **Yes** |
| Check-out locks enforced | No | Yes — unless teammates on the same files use local workspaces |
| Others see your pending changes | No | Yes |
| Scale | Best under **100,000** items | Millions of files |
| Edits made outside VS | Detected automatically | Must check out first |

**Folder structure.** The documented layout is `$/<Project>/Trunk/Main/Metadata` (XML by package and model) and `$/<Project>/Trunk/Main/Projects` (Visual Studio projects). The LCS **code upgrade** service needs a **TFVC** repo with exactly `/<project>/Trunk/Main/Metadata` and `/Trunk/Main/Projects` (case-sensitive) — create it before you run the service; it then creates the `Releases\<version>` branch itself. New Azure DevOps projects default to Git, so add a TFVC repo first: *Project settings › Repositories › New repository › Type: TFVC*.

### 1.3 The daily loop — get, edit, check in

```mermaid
sequenceDiagram
  participant Dev as Developer
  participant WS as Workspace
  participant Srv as Azure Repos (TFVC)
  Dev->>Srv: Get Latest Version (Source Control Explorer)
  Note over Dev,WS: New models arrived? Dynamics 365 › Model Management › Refresh models
  Dev->>WS: Edit element (auto check-out)
  Dev->>WS: Build + test locally
  Dev->>Srv: Get Latest again → resolve conflicts
  Dev->>Srv: Check In (comment, work item, notes, policies)
  Srv-->>Dev: Changeset N (or gated build first)
```

- **Get Latest Version:** *View › Other Windows › Source Control Explorer* → right-click the object or folder (or **Metadata**) › **Get Latest Version**. *Advanced* gets a specific changeset or label. Always get latest from your branch **before** checking in.
- **Get Specific Version** (*Advanced › Get Specific Version*): by Changeset, Date, Label, Latest or Workspace version. *Overwrite writable files that are not checked out* = `tf get /overwrite`; *Overwrite all files even if the local version matches* = `tf get /force` — the fix when files were deleted locally in a **server** workspace.
- **Check-out** is automatic when you edit from Solution Explorer or Source Control Explorer. Manual **Check Out for Edit** offers lock types *Unchanged* and *Check In* (others can check out but not check in). Locks are unavailable with **multiple check-out** off — or in a **local** workspace.
- **Pending Changes** (Team Explorer, *Ctrl+0, P*): drag items between **Included** and **Excluded Changes**. In local workspaces, files added outside VS appear under **Excluded › Detected** → **Promote**. `.tfignore` excludes patterns.
- **Check In:** comment → **Related Work Items** (*Add Work Item by ID*; **Associate** or **Resolve**) → **Check In**. It's **atomic** — all files or none — except that a failed work-item link still leaves a changeset.
- **Blocks on check-in:**
  - **Conflicts** — resolve before you can check in.
  - **Check-in policy** (e.g. "must associate a work item") — fix it, or **Override Warnings** with a reason.
  - **Gated check-in** — the system **shelves** your changes and builds them; they commit only if the build passes. *Bypass validation build* needs the **Override check-in validation by build** permission. *Preserve my pending changes locally* + **Reconcile Workspace** afterwards.
- **Undo:** right-click › *Source control › Undo Pending Changes*; Pending Changes › *Actions › Undo All*.

**The same loop in Git** (Visual Studio's *Git Changes* window replaces Pending Changes):

| TFVC | Git |
|---|---|
| Get Latest Version | **Fetch / Pull** (or *Sync*) |
| Check out | Nothing — files are always editable |
| Pending Changes › Check In | **Stage → Commit** locally, then **Push** |
| Shelve / Suspend | **Stash**, or commit to a topic branch |
| Request Review | **Pull request** |
| Gated check-in / check-in policy | **Branch policy** (build validation, reviewers) |
| Label | **Tag** |
| Rollback | **Revert** (a new commit) |
| `.tfignore` | `.gitignore` |
| Resolve Conflicts (Take Source / Keep Local / Merge) | Visual Studio merge editor: accept the *incoming* or the *current* change per conflict (or both), then commit |

**Shelvesets and Suspend:**

- **Shelve** (Pending Changes › *Shelve*): stores changes on the server without committing. *Preserve pending changes locally* is on by default. *Evaluate policies and notes before shelving* runs policies first. Reshelving **replaces** the shelveset — shelvesets aren't versioned, and a deleted one can't be recovered.
- **Unshelve** (*Actions › Find Shelvesets*, `*` lists everyone's): options *Preserve shelveset on server* and *Restore work items and check-in notes*.
- **Suspend / Resume** (**My Work** page) shelves *and* restores your context: open windows, breakpoints.

### 1.4 Code review

**TFVC — the Team Explorer flow** (the training unit's version):

1. Author: **Team Explorer › My Work** → changes under **In Progress Work** → **Request Review** → reviewers, subject, description → **Submit Request**. The request rides on a **shelveset**; optionally **Suspend** to start something else.
2. Reviewer: open the request → **Accept** → read diffs in the **Difference** window → **Add comment** (*Ctrl+Shift+K*) on lines or files → **Send Comments**. No comments? **Close Review** and indicate the changes passed, so the author knows to check in.
3. Author: **Suspended Work › Resume** (changes unshelve, windows restore) → open the review → tick off each comment → optionally request another review → **Close Review › Complete** (or **Abandon** if you won't finish) → check in.

- My Work and Code Review need **VS 2022 Community or above** (VS 2019: Professional or above).
- A *Code Review Request* work item can be created only for code in **TFVC**; its context is a **shelveset** or a **changeset**.

**Git — pull requests.** Code review *is* the PR. Protect the target branch with **branch policies**: a **minimum number of reviewers**, linked work items, comment resolution and **build validation**. Merge back with **squash merge** to keep history clean.

**What reviewers look for** — the training's checklist, all of it best-practice material (→ [[MB-500 M08 X++ Language Core|M08]]):

- Specific, actionable comments tied to Microsoft's **best practice rules**.
- Avoid long transactions; check error conditions early; one successful return point.
- Braces on every block; don't modify by-value parameters.
- **Field lists**, `firstonly`, `exists join` where they apply; avoid nested `while select` loops.
- Linked user story/bug/task, meaningful check-in comment, passing **build validation**, conflicts resolved.

### 1.5 Project artifacts — what lives in the repo

```text
$/KarooMinerals/Trunk/Main
├─ Metadata
│  └─ KarooExtensions                 ← package folder
│     ├─ Descriptor
│     │  └─ KarooExtensions.xml       ← checked in SEPARATELY (Add Items to Folder)
│     └─ KarooExtensions              ← model folder
│        ├─ AxClass\KMOreAssayService.xml
│        ├─ AxTableExtension\CustTable.KarooExtensions.xml
│        └─ AxLabelFile\…             ← label files are source too
└─ Projects
   ├─ KarooMinerals.sln               ← optional: fixes build order, can include C#
   ├─ KarooExtensions\KarooExtensions.rnrproj   ← one X++ project per PACKAGE (may be empty)
   ├─ nuget.config                    ← hosted builds: feed location
   └─ packages.config                 ← hosted builds: compiler + reference versions
```

- **One project = one model.** A solution can hold several projects for several models. You choose the model when you create the project, and the training warns it's hard to change once elements are in it.
- **Project folders don't relocate XML** — elements always live in the model store. *Dynamics 365 › Options › Projects › Organize projects by element type* foldering is cosmetic.
- **Add the solution to source control:** right-click the solution › **Add Solution to Source Control** › *Team Foundation Version Control* › location **Projects**.
- **Descriptors are separate:** the first time you check in a model's elements, also add `<Package>\Descriptor\<Model>.xml` via **Source Control Explorer › Metadata › Add Items to Folder**. Two models in the solution → two descriptors.
- **Builds need:** one `.rnrproj` per **package** (created or saved with the VS tools), descriptor folders, and the NuGet config files.
- **Don't edit XML by hand** and don't change elements outside a project — they may not compile until a full build.
- **`.axpp`** (Project › Export Project) is a hand-off format, not a substitute for source control.

**Third-party code** — two shapes:

| ISV delivers… | Put in source control | Build behaviour |
|---|---|---|
| **Source models** | Under `Metadata` like your own | Compiled by your build |
| **Runtime (binary) packages** | Install the deployable package on a **dev** VM, then check in the runtime package folders — **excluding `XppMetadata` and `Descriptor`** | Packaged with your build output (add them explicitly to *Create Deployable Package*) |

**Never install a deployable package directly on the build VM.** ISV **licence files** go into source control (or are generated) and are added with the **Add Licenses to Deployable Package** task.

> [!note] UDE — artifacts live in more than one folder
> Configure Metadata defines one **custom metadata** folder (map it to `Metadata`) and **reference** folders (the extracted `PackagesLocalDirectory` plus ISV module folders). Version ISV modules too, and add their parent folder as a reference folder. Microsoft warns that **switching Git branches** can leave the custom metadata inconsistent with what's deployed and corrupt a shared UDE. A safe habit (ours, not Microsoft's wording): commit or stash, switch, then redeploy before you debug.

### 1.6 Branching and merging

> [!info] No longer a named D2 skill (18 Dec 2026) — background. Merging still matters because conflicts (§1.7) come from merges.

**Why X++ branches differently** (Microsoft's *Branching overview*): ERP is business-critical; every code update needs regression testing of **all critical business processes**, so testing cycles are **long**; and teams cluster on the same modules, so **merge conflicts are frequent**.

**Minimum branching criteria** — any strategy must give you:

1. Isolation of **untested / in-development** code (protect teammates from each other).
2. Isolation of in-development code from **test-eligible** code.
3. Isolation of **in-test** code from **production** code.
4. Support for **relatively long functional testing cycles**.

**Branch policy guidance, whatever the strategy:**

- **Lock the production branch**; change it **only by merges**.
- Move code into the matching branch **before** functional testing starts.
- Git: require a **minimum number of reviewers** on PRs. TFVC: use **gated check-ins**.

```mermaid
gitGraph
  commit id: "Main baseline"
  branch Test
  branch Dev
  checkout Dev
  commit id: "KM-101 assay"
  commit id: "KM-102 grade"
  checkout Test
  merge Dev id: "promote → test"
  checkout Dev
  commit id: "KM-103 UAT fix"
  checkout Test
  merge Dev id: "promote fix"
  checkout main
  merge Test id: "promote → prod (Release)"
```

| | TFVC (F&O docs) | Git (F&O docs) |
|---|---|---|
| Shape | Trunk-based **+ developer isolation + release isolation** | **Trunk-based** or **GitFlow** |
| Flow | Dev branch → **promote** to Test branch → **promote** to production-ready branch | Short-lived topic branch per work item → PR with build/test validation → **squash and merge** |
| Gate | Gated check-in on the protected branches | Branch policies (reviewers, build validation) |
| Naming in the wild | `Trunk/Dev`, `Trunk/Main` (Tier 2+ test), `Trunk/Release` (or `Release XX`) — from the implementation guide | `main`, `release/*`, `feature/*` |

The training unit's version: a **development** branch (shared, or one per developer in large teams), a **test** branch for user testing, and a **production** branch for what's deployed. Production rule: a package must deploy successfully to **at least one sandbox in the same project** before it can go to production.

The implementation guide adds: **don't check in directly to test or release branches**, and **don't mark packages built from dev or test branches as release candidates**. One build definition **per branch and per trigger**.

Its version-control checklist also says: run the **Customization Analysis Report** (`xppbp.exe … -car=<file>.xlsx`) and clear BP errors/warnings before check-in; keep **one feature per changeset** and merge each feature in its own changeset; **don't merge untested features** into the release branch; and **don't develop on build environments**.

> [!warning] Doc variance — "promotion" branching
> The F&O *Branching overview* and training describe *promoting* code dev → test → production. The Azure DevOps TFVC branching guide says the **Code Promotion** strategy "is **no longer recommended**", preferring Main-only, development isolation, feature isolation and release isolation. For MB-500, answer with the **F&O** guidance (dev / test / production isolation, locked production branch); know that Azure DevOps frames it as dev isolation + release isolation.

**TFVC mechanics** (Source Control Explorer › right-click › *Branching and Merging*):

| Action | What to know |
|---|---|
| **Convert to Branch** | Needs **Manage branch** permission; the folder must already exist **on the server**; branches **can't be nested**; *Convert to Folder* reverses it |
| **Branch** | *Branch from Version*: Latest, Changeset, Date, Label, Workspace Version. Creates the branch **immediately** (no pending change) and **can't be undone**. A **label** may do instead of a branch |
| **Merge** (*Source Control Merge Wizard*) | *All changes up to a specific version* (recommended) or *Selected changesets*. Creates **pending changes** you then check in. Folders can be merged, but **branch to branch** is the recommended practice |
| **Baseless merge** | Between branches with **no parent–child relationship** — **command line only**: `tf merge /baseless`. Resolve every conflict manually; afterwards a merge relationship exists. Can't delete files in the target |
| **Track Changeset › Visualize** | See where a changeset has travelled; drag one branch onto another to merge |

**Code upgrade service (LCS)** — creates a `Releases\<version>` branch from `Trunk\Main` (name suffixed with the upgrade date/time) and checks the upgraded code in there; you **merge back** to `Trunk\Main` with *Branching and merging › Merge*. Estimation-only runs create no branch.

### 1.7 Compare and resolve

**Compare** — every comparison opens the same **Diff** window (red = deleted, green = added, *F8* next difference; *Side-by-side*, *Inline*, *Left/Right file only*):

| Command | Compares |
|---|---|
| **Compare with Workspace Version** (Pending Changes; *Shift+double-click*) | Your edits vs the version you checked out |
| **Compare with Latest Version** | Your file vs the **server's** newest — the F&O tutorial does this on `FMRental.xml` |
| **View History** › select two › **Compare** | Any two historical versions |
| *Compare…* dialog | Any source vs target path/version (Changeset, Date, Label, Latest, Workspace) |
| Application Explorer › **Compare** | An element vs another version of its XML ([[MB-500 M03 Visual Studio Tooling\|M03]]) |

**Annotate** (*Source Control › Annotate*) shows changeset, author and date per line — the "who wrote this and when" tool. **View History** lists changesets on a file or branch. **Labels** snapshot a set of file versions — handy, but labels are **mutable and have no history**, so a release branch is safer for anything you must reproduce.

**Resolve conflicts.** Conflicts arise on **get**, **check-in**, **unshelve**, **merge** and **rollback**. Visual Studio first tries to **auto-resolve** — results go to the **Output** log — then lists what's left in **Resolve Conflicts** (*Pending Changes › Actions › Resolve conflicts*):

| Option (training wording) | Effect |
|---|---|
| **Take Source** | Keep the server version; **discard your local changes** |
| **Keep Local** | Keep your version; **discard the server's changes** |
| **Merge using Merge Tool** (*Merge Changes in Merge Tool*) | Three panes: yours, theirs, and the **Result**; choose per change; *Accept Merge* |

- **You can't check in while unresolved conflicts remain.**
- "Path filter applied" means only the last operation's conflicts are shown — **Get All Conflicts** for the rest.
- Turn off auto-resolve: *Tools › Options › Source Control › Visual Studio Team Foundation Server* › clear *Attempt to automatically resolve conflicts when they are generated*.
- Suspect an auto-merge ate your change? Microsoft's own knowledge check: **look in the Output window** for which files were auto-merged.

**Roll back** — a changeset is permanent; a rollback creates a **new pending change** that reverses it, which you check in. *View History* › right-click a changeset › **Rollback Entire Changeset** (or Changeset Details › Rollback; Source Control Explorer › Rollback: single changeset, range, or *to a specific version*). Requires **Contributors** membership. Git's equivalent is **revert**.

> [!note] What Visual Studio can't do
> Microsoft's knowledge check: you **can't create a new Azure DevOps project** from Visual Studio (do it in the web portal). Some TFVC operations are command-line only: **baseless merge**, deleting another user's workspace, undoing another user's check-out, defining label scope, `destroy`.

> [!warning] Doc variance — "command line only"
> *What is TFVC?* also lists **rollback** and **removing another user's lock** as `tf`-only. The rollback page and the F&O training show **Rollback Entire Changeset** in Visual Studio, and the lock page allows *Advanced › Unlock* with the **UnlockOther** permission. For the exam: **rollback is possible in Visual Studio**.

### 1.8 Choosing a version control system

> [!info] No longer a named D2 skill (18 Dec 2026) — background. The Git column is still the foundation for §1.10 (GitHub).

| Capability | **TFVC** | **Git** |
|---|---|---|
| Model | Centralized; history on the server | Distributed; full history locally |
| Branches | Path-based server folders; sibling merges need **baseless** | Lightweight, local, cheap |
| Locks & permissions | File locks; **file-level** permissions | No locks; repo/branch permissions |
| Quality gates | CI builds, **gated check-in**, **check-in policies** | **Branch policies** (PR reviewers, build validation) |
| Code review | Team Explorer *Request Review* (shelveset) | **Pull requests** |
| Undo | Roll back changesets | Revert commits |
| Snapshots | Labels | Tags |
| Park work | Shelve / Suspend | Branch / stash |
| Pipelines | **Classic only** (no YAML) | **YAML** and Classic |
| Clients | Visual Studio (+ `tf.exe`) | VS, VS Code, CLI, anything |
| Future | **Feature complete**; creation disabled by default in new projects | Microsoft's default; all new investment |

**X++-specific limitations of Git** (*X++ in Git*):

1. The **Dynamics 365 Finance and Operations Tools** build tasks ship only as an **Azure DevOps extension** — host the Git repo in **Azure DevOps** for full CI/CD.
2. Mapping a Git working tree to **PackagesLocalDirectory** needs extra configuration (as TFVC mapping does); Microsoft points to a devblogs post for one way to do it. (On a UDE this pain largely disappears: your custom metadata folder is separate from system metadata.)
3. **LCS checks for a TFVC repo when deploying build environments** — if you use build VMs, initialize a TFVC repo and link it in LCS even if you never use it.
4. Branching strategies differ — Git teams usually go trunk-based or GitFlow/GitHub Flow.

> [!tip] A defensible decision rule for scenario questions
> - Existing LCS-centric team with build VMs, gated check-ins and Team Explorer code reviews → **TFVC** remains the documented F&O default.
> - New Azure DevOps organization (TFVC creation disabled), **YAML** pipelines, UDE/PPAC delivery, PR-based reviews → **Git** in **Azure Repos**.
> - Either way: **Azure Repos** ("we recommend and support Azure Repos for use with finance and operations apps").

**Linking LCS to Azure DevOps** (*Project settings › Azure DevOps › Setup Azure DevOps*): enter the organization URL in the **legacy format** `https://<account>.visualstudio.com` and a **personal access token** → pick the project → map LCS/BPM items to work item types → Save. The link powers **BPM sync** (one-way, LCS → Azure DevOps), **build environment** deployment (*Advanced settings › Azure DevOps*: agent name, agent pool, branch — default `Main`) and the **code upgrade** service. An expired PAT means: create a new one, update LCS.

### 1.9 CI/CD — build, package, release

> [!info] No longer a named D2 skill (18 Dec 2026) — background. Package deployment between environments is still a D1 skill (M02).

M02 covered the unified-package mechanics ([[MB-500 M02 ALM and Environment Management#2.4 Deploy a unified package with the Power Platform CLI|M02 §2.4]], H09). Here's the full CI/CD model the exam expects.

#### Two ways to build

| | **Microsoft-hosted (or any Windows) agent + NuGet** | **Legacy build VM** (LCS *DevTest › Build and Test* topology) |
|---|---|---|
| What it can do | **Compile and package only** | Compile, package, **DB sync**, **deploy reports**, **run SysTest** |
| What it can't do | **No DB sync, no SysTest unit tests, nothing that needs the AOS** | Scale; it's a VM you patch |
| Source | Git (**YAML**) or TFVC (**Classic**) | TFVC; LCS checks for a TFVC repo |
| References | NuGet packages from the **LCS Shared asset library**, pushed to an **Azure Artifacts** feed | The VM's own `PackagesLocalDirectory` |
| Version rule | Build references aligned with the target environment version | Build VM on the **same or lower** version than the targets; apply binary updates to dev/build **after** sandbox and production ([[MB-500 M02 ALM and Environment Management\|M02 §1.5]]) |
| Default pipeline | Template `xpp-classic-ci.json` (GitHub *Dynamics365-Xpp-Samples-Tools*) or YAML | Created by LCS: Prepare → Set Model Versions → Build → Deploy Report → **Database Sync** → Generate Packages → Publish → Test Setup / **Execute Tests** / Test End; daily **5 PM**, branch **Main** |

**NuGet packages** (LCS Shared asset library, type *NuGet package*):

| Package ID | Contents | Version scheme |
|---|---|---|
| `Microsoft.Dynamics.AX.Platform.CompilerPackage` | `xppc.exe` + build tools | `7.0.xxxx.xx` |
| `Microsoft.Dynamics.AX.Platform.DevALM.BuildXpp` | Platform references | `7.0.xxxx.xx` |
| `Microsoft.Dynamics.AX.Application1.DevALM.BuildXpp` | Application module, part 1 | `10.0.xxxx.xx` |
| `Microsoft.Dynamics.AX.Application2.DevALM.BuildXpp` | Application module, part 2 (split for Azure DevOps size limits) | `10.0.xxxx.xx` |
| `Microsoft.Dynamics.AX.ApplicationSuite.DevALM.BuildXpp` | Application Suite references (since 10.0.18) | `10.0.xxxx.xx` |

Five for a full build. The combined "application build reference" package isn't needed. A 401 on restore means the build service needs **Reader** on the feed. UDE users can also get them from Visual Studio: *Tools › Connect to Dataverse*; enable *Download Dynamics 365 FnO NuGets for CI/CD* under *Tools › Options › Power Platform Tools › General*; then run **Tools › Download Dynamics365 FnO NuGets for CI/CD**.

> [!warning] Doc variance — NuGet versions vs the environment
> *Build automation that uses Microsoft-hosted agents* says the NuGet versions must be **later than or equal to** the environment's. The newer PPAC nightly-build tutorial says **equal to or lower than** the target environment — consistent with LCS's rule that dev/build must be **≤ target**. Safe answer: **match** the target environment's version, and never build on a newer version than the environment you deploy to.

**The hosted build, task by task** (classic template order):

1. **NuGet install** — custom command: `install … packages.config -ConfigFile nuget.config -ExcludeVersion -OutputDirectory …` (`-ExcludeVersion` keeps folder paths stable). Use **`NuGetCommand@2`**. `NuGetInstaller@0` was deprecated in 2024, **retired on 15 Oct 2026** (runs with an error, no updates) and will be **removed on 15 Mar 2027**, when pipelines that still use it fail.
2. **Update Model Version** — stamps descriptors with the build number. Inputs: *X++ Source Location*, *Descriptor Search Pattern*, **Lowest Layer to Update** (so ISV descriptors aren't restamped), *Version number in format #.#.#.#*. The default build number isn't in that format: set `name: $(Date:yy.MM.dd)$(Rev:.r)`. On a **legacy build VM** the equivalent is the PowerShell **Set Model Versions** step (between *Prepare for build* and *Build the solution*): it stamps only models in layers **above ISP** by default; add `-UpdateLayersAbove 7` to include ISV/ISP layers, and list models to skip in the **`ModelVersionExclusions`** variable. Versions show in LCS (*Installed updates*) and in the client (*About › Loaded Packages and their Models*).
3. **Visual Studio build** (MSBuild) with `/p:BuildTasksDirectory`, `/p:MetadataDirectory`, `/p:FrameworkDirectory`, `/p:ReferenceFolder` (all `…\ref\net40` + Metadata + `$(Build.BinariesDirectory)`), `/p:ReferencePath`, `/p:OutputDirectory`, `/p:CompilerMetadata`.
4. **NuGet tool installer `3.3.0`** — packaging breaks on 3.4+ semantic versioning.
5. **Create Deployable Package** (`XppCreatePackage`) — **v1 and lower obsolete**; **v3** adds *Create Power Platform Unified Package* (plus the LCS package by default). *Search pattern for binaries* `*`, exclude tests with `!*Tests`, add ISV binary folders explicitly; resolved folder names must be unique. Out of disk? delete `$(Build.SourcesDirectory)` before packaging.
6. **Add Licenses to Deployable Package** — v1 adds *Package Type* (LCS or Power Platform Unified, which also needs *Model Name*, one task per model).
7. **Publish build artifacts.**

**TFVC builds (Classic) — the options that show up in questions:**

- **Workspace mappings:** *Map* only what the build needs and **Cloak** the rest, or the agent downloads the whole project.
- **CI trigger:** *Enable continuous integration*; **Batch changes** queues one build for everything checked in while a build was running; **path filters** should match the mappings.
- **Gated check-in:** the build runs on a shelveset; CI builds **don't** run afterwards unless you tick *Run CI triggers for committed changes* (otherwise `***NO_CI***` is added to the changeset). "The shelveset … could not be found for check-in" → turn off *Limit job authorization scope to current project for non-release pipelines*.

**Quality gates in the pipeline:**

- **Best-practice checks** — `xppbp.exe` is "intended mainly for nightly build scenarios"; BP warnings also come out of the compile.
- **Unit tests** — on a build VM, the *Execute Tests* step discovers test modules containing **"Test"**; filter with **`TestFilter`** (`TestCategory=Nightly`, `Priority=1`); exclude test packages from the package with **`PackagingExclusions`**. On unified environments, the **Execute Unit Tests in Unified Environment** task runs tests already **deployed** to a UDE (the build step identifies them); the run fails if any test fails. Task **v1** takes its connection from **Power Platform Set Connection Variables** instead of a service connection, and username/password connections **with MFA aren't supported** (the task hangs).
- **RSAT** — Regression Suite Automation Tool extension, on a **self-hosted Windows agent** on the RSAT machine running as a **local admin** (→ [[MB-500 M12 Unit Testing|M12]]).

#### Two ways to release

| | **LCS-managed environments** | **PPAC-managed (unified) environments** |
|---|---|---|
| Tasks | **Dynamics Lifecycle Services Asset Upload** → **Asset Deployment** (also *Asset Download*) | **Power Platform Tool Installer** → **Power Platform WhoAmI** → **Power Platform Deploy Package** (`PowerPlatformDeployPackage@2`) |
| Pipeline type | **Releases** pipelines ("available only in Releases pipelines") | Classic release (the UDE CI/CD doc) **or** YAML multi-stage with **Environments**, approvals, delays (the PPAC tutorial) |
| Auth | LCS service connection: **username + password**, **no MFA** on that account (LCS has no service-to-service auth); an Entra app registration (public client, *Dynamics Lifecycle services* API permission, *Allow public client flows*); runner needs **Environment manager** in the LCS project | **Service principal**, ideally **workload identity federation**; app registered as an **application user** with **System Administrator** in each environment |
| Package | LCS **software deployable package** | **Unified package** (.zip) |
| Production | **Can't be automated** — release candidate, then the LCS UI | **Can be automated** — e.g. 1 approver + manual validation |
| Version notes | Upload/Download ≤ v1 obsolete; Deployment ≤ v3 obsolete; **v4+** for self-service | Build Tools 2.0 = PAC CLI; don't mix v0/v2 tasks; deploys run > 1 h → self-hosted agent or long timeouts |

> [!warning] Doc variance — where the LCS tasks run
> The Upload and Deployment task pages say they're "available only in **Releases** pipelines" — and, a paragraph later, "add the task to the build of your YML or Classic pipeline". Answer with **Releases** pipelines.

**Asset Deployment details:** inputs *LCS Project ID* (end of the dashboard URL), *Environment ID* (GUID on Environment Details), *File Asset ID* (usually `$(<name>.FileAssetId)` from the Upload task), *Name for the update* (shown in environment history), *Wait for Completion* (off by default — on risks pipeline timeouts). It can't deploy SDPs to **build** environments.

**The LCS servicing rules still apply** (→ [[MB-500 M02 ALM and Environment Management|M02]]): packages must be **Validated** in the Asset library; production requires a successful apply to **a sandbox in the same project**; LCS can't apply AOT packages to build environments.

**Best-practice ALM** (implementation guide): one all-in-one package; **don't create deployable packages from Visual Studio** — let the build do it; keep build machines on a service update **≤ production**; clean old packages from the Asset library.

### 1.10 GitHub — the same three jobs on GitHub (new · 18 Dec 2026)

> [!important] Objective now: *Manage source code and artifacts by using Microsoft Azure DevOps **and GitHub** version control*
> GitHub *is* Git, so the Git column of §1.8 applies. What's new is GitHub as the **host**, and doing the three named jobs — check in/review, project artifacts, compare/resolve — there.

**Where GitHub fits in an F&O setup**
- **GitHub repo, Azure Pipelines build.** The *Dynamics 365 Finance and Operations Tools* build tasks are an **Azure DevOps-only extension**, and *X++ in Git* recommends Azure DevOps for full CI/CD. Azure DevOps Services integrates with **GitHub.com and GitHub Enterprise Server** repositories, so the code can live on GitHub while **Azure Pipelines** builds it.
- **Git in Azure Repos** is what the F&O docs, UDE and PPAC tutorials assume. Both are Git; the Visual Studio experience is the same.
- **LCS build VMs** still check for a **TFVC** repo in the linked Azure DevOps project. Hosting your code on GitHub doesn't remove that.
- **GitHub Actions for Power Platform** include `deploy-package` (Windows runners only; service principal via `app-id`, `client-secret`, `tenant-id`). The F&O docs don't document building X++ in GitHub Actions — for "build X++ with the Microsoft tasks", answer **Azure Pipelines**.

**Check out, check in, review — the Git way in Visual Studio 2022**

| TFVC | Git in VS 2022 (GitHub or Azure Repos) |
|---|---|
| Get Latest | **Fetch** / **Pull** (Git Changes window) |
| Check out (pend an edit) | **Nothing** — edit the file; Git sees the change in the working tree |
| Check in | **Commit** (local) **then Push** (to GitHub). Committed isn't shared until it's pushed |
| Shelve / Suspend | **Stash**, or commit to a work branch and push it |
| Request Review (shelveset) | **Pull request** — opened from Visual Studio or github.com; reviewers comment on the **Files changed** tab and approve |
| Gated check-in / check-in policy | **Branch protection** (rules or rulesets): required reviews, required **status checks** (e.g. an Azure Pipelines build) |
| Roll back a changeset | **Revert** a commit |
| Label | **Tag** |

Sign in to Visual Studio with your **GitHub account** (or add it under the account settings) to clone, push and open pull requests.

**Maintain project artifacts in a Git repo**
- Same content as TFVC (§1.5, §3.5): element XML under `Metadata\<Package>\<Model>\Ax…`, the **descriptor** `Metadata\<Package>\Descriptor\<Model>.xml`, one `.rnrproj` per package, and the NuGet config files.
- **The descriptor trap changes shape.** In TFVC you add it through Source Control Explorer because it isn't in the VS project. In Git, if the repo covers the package folder, the descriptor shows as an **untracked** change in Git Changes — you still have to **stage and commit** it.
- **Commit what you author, ignore what the build makes.** *X++ in Git* doesn't prescribe a `.gitignore`; the usual rule keeps out `bin/`, `XppMetadata/`, compiled label `Resources/*.dll`, `BuildProjectResult.*` and `*.delete` leftovers. (Your `Challanges/KarooMining` folder has every one of these.)
- Classic dev box: mapping a Git working tree to **PackagesLocalDirectory** needs extra set-up (Microsoft points to a devblogs post). UDE: put the repo over your **custom metadata** folder.

**Compare and resolve in Git**
- **Compare:** Git Changes › right-click a file › **Compare with Unmodified**; **View History** to compare commits; on GitHub, the pull request's **Files changed** tab.
- **Conflicts** come from **pull, merge, rebase, cherry-pick** and **stash pop**. Visual Studio lists them under **Unmerged Changes**; open the **Merge Editor** — *Incoming* (theirs) and *Current* (yours) above, *Result* below — choose per conflict (or **Take Incoming / Take Current** for the whole file), then **Accept Merge** and commit.
- GitHub can resolve simple text conflicts in the pull request's web editor. Element XML merges like text, so **build after every resolve**.

---

## 2. X++ Implementation — commands, configuration and pipelines

The domain is tooling, not X++, so this section is the command line and YAML you should be able to read cold.

### 2.1 TFVC from the command line (`tf.exe`)

```console
REM Daily loop
tf get $/KarooMinerals/Trunk/Dev /recursive
tf checkin /comment:"KM-101 assay service" /noprompt
tf shelve "KM-101-wip" /replace
tf unshelve "KM-101-wip"

REM What hasn't been merged from Dev to Test yet?
tf merge /candidate $/KarooMinerals/Trunk/Dev $/KarooMinerals/Trunk/Test /recursive

REM Merge one changeset only (cherry-pick)
tf merge $/KarooMinerals/Trunk/Dev $/KarooMinerals/Trunk/Test /recursive /version:C1200~C1200

REM Siblings with no parent–child relationship: baseless (command line only)
tf merge /baseless $/KarooMinerals/Trunk/HotfixA $/KarooMinerals/Trunk/Test /recursive

REM Reverse a bad changeset — creates pending changes you then check in
tf rollback /changeset:1234 /recursive

REM Put a file back to how it was in changeset 1200 (negates everything since)
tf rollback /toversion:C1200 $/KarooMinerals/Trunk/Test/Metadata/KarooExtensions/KarooExtensions/AxClass/KMOreAssayService.xml

REM Rolling back a merge? /keepmergehistory stops future merges from re-applying it
tf rollback /changeset:1314 /keepmergehistory
```

Other `tf merge` switches worth recognising: `/discard` records a merge without applying it; `/force` ignores merge history; `/noimplicitbaseless` stops TFVC baseless-merging same-named items implicitly.

### 2.2 The two NuGet files every hosted build needs

```xml
<!-- Projects\nuget.config — where to restore from -->
<?xml version="1.0" encoding="utf-8"?>
<configuration>
  <packageSources>
    <clear />
    <add key="KarooFinOps" value="https://pkgs.dev.azure.com/<org>/<project>/_packaging/<feed>/nuget/v3/index.json" />
  </packageSources>
</configuration>
```

```xml
<!-- Projects\packages.config — what to restore: match the TARGET environment's versions -->
<?xml version="1.0" encoding="utf-8"?>
<packages>
  <package id="Microsoft.Dynamics.AX.Platform.CompilerPackage"            version="7.0.xxxx.xx"  targetFramework="net40" />
  <package id="Microsoft.Dynamics.AX.Platform.DevALM.BuildXpp"            version="7.0.xxxx.xx"  targetFramework="net40" />
  <package id="Microsoft.Dynamics.AX.Application1.DevALM.BuildXpp"        version="10.0.xxxx.xx" targetFramework="net40" />
  <package id="Microsoft.Dynamics.AX.Application2.DevALM.BuildXpp"        version="10.0.xxxx.xx" targetFramework="net40" />
  <package id="Microsoft.Dynamics.AX.ApplicationSuite.DevALM.BuildXpp"    version="10.0.xxxx.xx" targetFramework="net40" />
</packages>
```

Each quality update: download the new NuGets from the LCS Shared asset library → push to the feed → bump `packages.config` → bump the pipeline's `PlatformVersion` / `ApplicationVersion` variables. A mismatch fails `XppCreatePackage`.

### 2.3 A Git YAML build with model versioning — the shape

```yaml
# Build number in #.#.#.# form so "Update Model Version" can stamp descriptors
name: $(Date:yy.MM.dd)$(Rev:.r)

trigger:
  branches:
    include: [ main ]             # CI on main; feature branches get PR build validation via branch policy

pool:
  vmImage: windows-latest

variables:
  NuGetConfigPath: '$(Build.SourcesDirectory)/Projects'
  NuGetInstallDir: '$(Build.SourcesDirectory)/NuGets'
  MetadataPath:    '$(Build.SourcesDirectory)/Metadata'
  CompilerPackage: '$(NuGetInstallDir)/Microsoft.Dynamics.AX.Platform.CompilerPackage'
  PlatformVersion:    '7.0.xxxx.xx'     # keep in step with packages.config
  ApplicationVersion: '10.0.xxxx.xx'

steps:
  - task: NuGetCommand@2                     # not NuGetInstaller@0 (retired 15 Oct 2026)
    inputs:
      command: custom
      arguments: >
        install "$(NuGetConfigPath)/packages.config"
        -ConfigFile "$(NuGetConfigPath)/nuget.config"
        -OutputDirectory "$(NuGetInstallDir)" -ExcludeVersion -Noninteractive

  # "Update Model Version" (Dynamics 365 Finance and Operations Tools extension)
  #   X++ Source Location: $(MetadataPath) · Descriptor Search Pattern: **/Descriptor/*.xml
  #   Lowest Layer to Update: usr (your models' layer) — ISV/VAR descriptors keep their versions
  #   Version number: $(Build.BuildNumber)

  - task: VSBuild@1
    inputs:
      solution: '$(Build.SourcesDirectory)/Projects/KarooMinerals.sln'
      vsVersion: '17.0'
      msbuildArgs: >
        /p:BuildTasksDirectory="$(CompilerPackage)/DevAlm"
        /p:MetadataDirectory="$(MetadataPath)"
        /p:FrameworkDirectory="$(CompilerPackage)"
        /p:ReferenceFolder="$(NuGetInstallDir)/Microsoft.Dynamics.AX.Platform.DevALM.BuildXpp/ref/net40;$(NuGetInstallDir)/Microsoft.Dynamics.AX.Application1.DevALM.BuildXpp/ref/net40;$(NuGetInstallDir)/Microsoft.Dynamics.AX.Application2.DevALM.BuildXpp/ref/net40;$(NuGetInstallDir)/Microsoft.Dynamics.AX.ApplicationSuite.DevALM.BuildXpp/ref/net40;$(MetadataPath);$(Build.BinariesDirectory)"
        /p:ReferencePath="$(CompilerPackage)"
        /p:OutputDirectory="$(Build.BinariesDirectory)"
        /p:CompilerMetadata="$(Build.BinariesDirectory)"

  - task: NuGetToolInstaller@1
    inputs:
      versionSpec: '3.3.0'                   # 3.4+ semantic versioning breaks packaging

  - task: XppCreatePackage@3                 # v3: LCS package + optional Power Platform unified package
    inputs:
      XppToolsPath: '$(CompilerPackage)'
      DeployablePackagePath: '$(Build.ArtifactStagingDirectory)/AXDeployableRuntime.zip'
      CreateCloudPackage: true
      CloudPackagePlatVersion: '$(PlatformVersion)'
      CloudPackageAppVersion: '$(ApplicationVersion)'
      CloudPackageOutputLocation: '$(Build.ArtifactStagingDirectory)/UnifiedPackage'

  # "Add Licenses to Deployable Package" here if you ship ISV licences (v1: choose LCS or Unified, one task per model)

  - task: ArchiveFiles@2                     # the deploy task wants a .zip, not the unzipped package folder
    inputs:
      rootFolderOrFile: '$(Build.ArtifactStagingDirectory)/UnifiedPackage'
      includeRootFolder: false
      archiveType: 'zip'
      archiveFile: '$(Build.ArtifactStagingDirectory)/UnifiedPackage.zip'

  - task: PublishBuildArtifacts@1            # consumed by the PPAC release in §2.4
    inputs:
      PathtoPublish: '$(Build.ArtifactStagingDirectory)/UnifiedPackage.zip'
      ArtifactName: 'UnifiedPackage'

  - task: PublishBuildArtifacts@1            # consumed by an LCS release (§2.5)
    inputs:
      PathtoPublish: '$(Build.ArtifactStagingDirectory)/AXDeployableRuntime.zip'
      ArtifactName: 'LCSPackage'
```

What's **not** here and can't be on a hosted agent: database sync, SysTest execution, report deployment. Those need the runtime — a build VM, or a UDE with the *Execute Unit Tests in Unified Environment* task.

### 2.4 Releasing a unified package with approvals (PPAC)

```yaml
trigger: none
resources:
  pipelines:
    - pipeline: NightlyBuild
      source: 'karoo-nightly-build'
      trigger: true

stages:
  - stage: DeployToTest
    jobs:
      - deployment: DeployTest
        environment: 'Test'                        # no approvals
        pool: { vmImage: windows-latest }          # Windows required; self-hosted recommended
        timeoutInMinutes: 180                      # F&O deployments often exceed 60 min
        strategy:
          runOnce:
            deploy:
              steps:
                - download: NightlyBuild
                  artifact: 'UnifiedPackage'
                - task: PowerPlatformToolInstaller@2
                - task: PowerPlatformWhoAmI@2
                  inputs: { authenticationType: 'PowerPlatformSPN', PowerPlatformSPN: 'PowerPlatform-Test' }
                - task: PowerPlatformDeployPackage@2
                  inputs:
                    authenticationType: 'PowerPlatformSPN'
                    PowerPlatformSPN: 'PowerPlatform-Test'     # workload identity federation, no secret
                    PackageFile: '$(Pipeline.Workspace)/NightlyBuild/UnifiedPackage/UnifiedPackage.zip'
                    Environment: 'https://kmtest.crm4.dynamics.com'

  - stage: DeployToProduction
    dependsOn: DeployToTest
    jobs:
      - deployment: DeployProd
        environment: 'Production'                  # approval check lives on the Azure DevOps environment
        pool: { vmImage: windows-latest }
        timeoutInMinutes: 180
        strategy:
          runOnce:
            deploy:
              steps:
                - download: NightlyBuild
                  artifact: 'UnifiedPackage'
                - task: PowerPlatformToolInstaller@2
                - task: PowerPlatformDeployPackage@2
                  inputs:
                    authenticationType: 'PowerPlatformSPN'
                    PowerPlatformSPN: 'PowerPlatform-Prod'
                    PackageFile: '$(Pipeline.Workspace)/NightlyBuild/UnifiedPackage/UnifiedPackage.zip'
                    Environment: 'https://kmprod.crm4.dynamics.com'
```

Microsoft's tutorial adds a pre-production stage gated by a 24-hour `Delay@1` and an approver, and a `ManualValidation@1` hold for a Saturday window before production. Each service connection needs a **federated credential** (issuer `https://vstoken.dev.azure.com/<orgId>`, subject `sc://<Org>/<Project>/<Connection>`) and the app must be an **application user with System Administrator** in each environment.

> [!warning] Doc variance — the deploy task's name
> The tutorial's prose says `PowerPlatformPackageDeploy@2`; its YAML and the Build Tools reference use **`PowerPlatformDeployPackage@2`**. The YAML name is the one that runs.

### 2.5 LCS release — the classic way

```text
Release pipeline (Classic "Releases")
 ├─ Artifact: build "drop" (AXDeployableRuntime.zip)
 └─ Stage: UAT
     ├─ Dynamics Lifecycle Services Asset Upload        (v2+)   → output variable  Upload.FileAssetId
     └─ Dynamics Lifecycle Services Asset Deployment    (v4+)
          LCS Connection ........ user + password (no MFA), app ID of an Entra public-client registration
          LCS Project ID ........ end of the project dashboard URL
          Environment ID ........ GUID from Environment Details
          File Asset ID ......... $(Upload.FileAssetId)
          Name for the update ... "KM 26.10.16.1"
          Wait for Completion ... off (on = timeout risk)
Production: mark the UAT update as release candidate → LCS UI. The task can't deploy SDPs to production.
```

---

## 3. Comparison Tables

### 3.1 Shelve vs check in vs gated check-in vs pull request

| | Shelve | Check in | Gated check-in | Pull request (Git) |
|---|---|---|---|---|
| Lands on the branch? | No — server-side parking | Yes, immediately | Only if the validation build passes | Only after policies pass and someone completes it |
| History | Not versioned; reshelve **replaces** | Changeset | Changeset (after build) | Merge/squash commit |
| Used for | Handing off, code review, backup | Normal commits | Protecting shared branches | Review + protection in Git |

### 3.2 Conflict resolution choices

| Choice | Keeps | Loses | Typical use |
|---|---|---|---|
| **Take Source** | Server version | Your local edits | Your change was throwaway, or already made upstream |
| **Keep Local** | Your version | Server edits to that file | You're certain theirs is obsolete (rare) |
| **Merge (Merge Tool)** | Chosen hunks from both | Nothing you don't choose | The normal case |
| **AutoMerge** | Non-overlapping changes | — | Done for you; check **Output** |

### 3.3 Hosted agent vs build VM vs Visual Studio

| Capability | Hosted agent + NuGet | Build VM | Visual Studio *Create Deployment Package* |
|---|---|---|---|
| Compile X++ | ✓ | ✓ | ✓ |
| Create deployable package | ✓ (LCS + unified with v3) | ✓ | ✓ — but **don't** use it for real releases |
| DB sync | ✗ | ✓ | n/a |
| Run SysTest | ✗ (use UDE task) | ✓ (`TestFilter`) | Test Explorer locally |
| Deploy SSRS reports | ✗ | ✓ | n/a |
| Needs LCS TFVC check | No | **Yes** | No |
| YAML | With Git | Classic | n/a |

### 3.4 LCS release vs PPAC release

| | LCS tasks | Power Platform Build Tools |
|---|---|---|
| Package | Software deployable package | Unified package (.zip) |
| Auth | User/password, **no MFA**, Entra app ID | Service principal (WIF recommended) |
| Role | **Environment manager** in the LCS project | Application user + **System Administrator** |
| Production | **Manual** (LCS UI) | Automatable with approvals |
| Pipeline | Releases (Classic) | Classic release or YAML deployment jobs |

### 3.5 Which file, where?

| Artifact | Repo location | Note |
|---|---|---|
| Element XML | `Metadata\<Package>\<Model>\Ax…\` | Never hand-edit |
| Model descriptor | `Metadata\<Package>\Descriptor\<Model>.xml` | Add separately |
| X++ project | `Projects\<…>.rnrproj` | One per **package** for builds |
| Solution | `Projects\<…>.sln` | Optional; fixes build order |
| `nuget.config` / `packages.config` | e.g. `Projects\` | Path is a pipeline variable |
| ISV runtime package | `Metadata\<ISVPackage>\` | Exclude `XppMetadata`, `Descriptor` |
| ISV licence | Repo or generated | **Add Licenses** task |

### 3.6 Same job, three systems (18 Dec 2026)

| Job | TFVC (Azure Repos) | Git in Azure Repos | Git on GitHub |
|---|---|---|---|
| Start editing | Check out (pend edit) | Just edit | Just edit |
| Share work | Check in → changeset | Commit + push | Commit + push |
| Ask for review | Request Review (shelveset) | Pull request | Pull request |
| Protect the main branch | Gated check-in, check-in policies | Branch policies | Branch protection rules / rulesets |
| Compare | Compare with Workspace/Latest Version | Compare with Unmodified, history | Same in VS; **Files changed** on github.com |
| Resolve conflicts | Resolve Conflicts › Merge Tool | Merge Editor | Merge Editor, or the PR web editor |
| Build X++ with Microsoft tasks | Classic pipeline | YAML or Classic | **Azure Pipelines** reading the GitHub repo |

---

## 4. Exam Traps

> [!danger] Map Metadata to PackagesLocalDirectory
> On a classic dev box, `Trunk/Main/Metadata` maps to **PackagesLocalDirectory** on the AOS drive; `Projects` maps to the VS projects folder. On a UDE, Metadata maps to your **custom metadata** folder.

> [!danger] The descriptor isn't in your project
> First check-in of a model? Add `Descriptor\<Model>.xml` through **Source Control Explorer › Add Items to Folder** — or the build breaks on another machine.

> [!danger] Get Latest brought new models?
> **Dynamics 365 › Model Management › Refresh models.**

> [!danger] TFVC = Classic pipelines
> YAML pipelines need **Git**. TFVC builds use **Classic** — and both "disable creation of classic pipelines" settings must be off.

> [!danger] Default VCS depends on whose docs you read
> F&O: **TFVC** default, Git supported. Azure DevOps: **Git** default, TFVC creation disabled by default. LCS build environments still need a **TFVC** repo.

> [!danger] Hosted agents compile and package — nothing else
> No **DB sync**, no **SysTest**, nothing needing the AOS.

> [!danger] NuGet 3.3.0 and five packages
> Packaging needs NuGet **≤ 3.3.0**. A full build needs **five** reference packages (Compiler, Platform, Application1, Application2, ApplicationSuite) from the **LCS Shared asset library**.

> [!danger] Production isn't automatable through LCS
> The **Asset Deployment** task can't deploy SDPs to **production** or to **build** environments. PPAC unified releases **can** reach production, with approvals.

> [!danger] LCS service connection: no MFA
> Username and password, MFA **off** for that account, Entra app (public client flows), runner is **Environment manager**.

> [!danger] Conflict choices
> **Take Source** discards your changes; **Keep Local** discards the server's. Auto-resolved files are listed in **Output**. You can't check in with unresolved conflicts.

> [!danger] Baseless merge is command line
> Sibling branches with no relationship: `tf merge /baseless`. Branch creation is immediate and **can't be undone**. Branches can't nest.

> [!danger] Shelvesets aren't versions
> Reshelving **replaces**; deleted shelvesets are gone. Suspend also saves windows and breakpoints.

> [!danger] Lock production
> Production branch changes **only by merge**. Git → minimum reviewers; TFVC → gated check-in. Don't mark dev/test-branch builds as release candidates.

> [!danger] Build VMs move last
> Build references (VM or NuGet) must not be newer than the environments you deploy to.

> [!danger] Not from Visual Studio
> You **can't create an Azure DevOps project** from Visual Studio. And you **shouldn't** create release deployable packages from Visual Studio.

> [!danger] Git has no check-out
> "Check out" in a Git or GitHub scenario means nothing more than editing the file. In TFVC it pends an edit. Read which system the question is in before you answer.

> [!danger] Committed isn't shared
> A Git commit is local. Until you **push**, nobody — and no pipeline — sees it. "The build didn't pick up my change" after a commit → you didn't push.

> [!danger] Building X++ from GitHub
> The Dynamics 365 Finance and Operations Tools tasks live in **Azure DevOps** only. Code on GitHub is built by **Azure Pipelines** connected to the GitHub repo, not by a GitHub Actions X++ task.

> [!danger] GitHub doesn't switch off the LCS TFVC check
> LCS build VMs still look for a TFVC repo in the linked Azure DevOps project, wherever your code lives.

---

## 5. Question Bank

> [!info] How to use this bank
> **10 Easy · 10 Medium · 10 Hard** — multiple choice, *choose two/three*, goal series, ordering, activities and mini-projects. Answers are folded; commit first. Every question is original, written from the MS Learn pages cited in this note and Microsoft's published question *formats* — no leaked exam content.
>
> Score: Easy `__/10` · Medium `__/10` · Hard `__/10`

### 5.1 Easy — recall

> [!question] E01 · You're connecting Visual Studio to Azure DevOps (TFVC) on a dev VM that hosts the AOS. Which step is part of the documented setup?
> - A. Set the workspace permissions to **Public workspace (limited)**
> - B. Map the branch's **Projects** folder to `PackagesLocalDirectory`
> - C. Map the branch's **Metadata** folder to `PackagesLocalDirectory` on the AOS drive
> - D. Set the workspace location to **Server**
>
> > [!success]- Answer
> > **C.** Metadata ↔ the model store; Projects ↔ the VS projects folder (so B swaps them). A and D aren't part of the documented setup.

> [!question] E02 · In **Resolve Conflicts**, which option keeps the server's version and **discards your local changes**?
> - A. Keep Local
> - B. Take Source
> - C. AutoMerge
> - D. Merge using Merge Tool
>
> > [!success]- Answer
> > **B.** Keep Local does the opposite. AutoMerge combines non-overlapping edits. The merge tool lets you choose per change.

> [!question] E03 · After **Get Latest Version** on the Metadata folder, a colleague's new model doesn't appear in Application Explorer. What do you run?
> - A. Dynamics 365 › Synchronize database
> - B. Dynamics 365 › Model Management › Refresh models
> - C. Build › Rebuild Solution
> - D. Team Explorer › Sync
>
> > [!success]- Answer
> > **B.** Refresh models makes Visual Studio pick up new models on disk. A changes SQL; C compiles your solution, not the model list; D is a Git command.

> [!question] E04 · Your X++ source is in **TFVC**. Which Azure Pipelines type can build it?
> - A. YAML only
> - B. Classic only
> - C. Either YAML or Classic
> - D. Neither — TFVC builds require an LCS build VM
>
> > [!success]- Answer
> > **B.** TFVC is supported by Classic pipelines only. YAML needs Git. D is false: hosted agents can build TFVC source through a Classic pipeline.

> [!question] E05 · You need to see who last changed each line of `KMOreAssayService.xml`, and in which changeset. Which command do you use?
> - A. Compare with Latest Version
> - B. Annotate
> - C. View History
> - D. Find Shelvesets
>
> > [!success]- Answer
> > **B.** Annotate labels each line with changeset, author and date. C lists changesets for the whole file but not per line. A diffs two versions. D finds parked work.

> [!question] E06 · Which NuGet version must the pipeline use when it creates a deployable package?
> - A. The latest
> - B. 3.3.0 or earlier
> - C. 4.0 or later
> - D. Whatever matches the platform version
>
> > [!success]- Answer
> > **B.** NuGet 3.4+ introduced semantic versioning that the package generation doesn't support.

> [!question] E07 · Which of these **can't** you do from Visual Studio?
> - A. Check in pending changes
> - B. Submit and respond to code review requests
> - C. Roll back a changeset
> - D. Create a new Azure DevOps project
>
> > [!success]- Answer
> > **D.** Projects are created in the Azure DevOps web portal. A, B and C all work from Team Explorer / Source Control Explorer.

> [!question] E08 · Which TFVC feature builds your changes **before** they're committed, and commits them only if the build succeeds?
> - A. Shelving
> - B. Check-in policy
> - C. Gated check-in
> - D. Suspend work
>
> > [!success]- Answer
> > **C.** The system shelves and builds your changes first. A parks changes without building. B checks rules (e.g. a linked work item) without building. D shelves plus saves your VS context.

> [!example] E09 · Activity — First check-in, done properly (≈45 min, Azure DevOps org + dev box)
> 1. In the web portal, create a project with a **TFVC** repository (you may need to turn off *Disable creation of TFVC repositories* first). Create `Trunk/Main/Metadata` and `Trunk/Main/Projects`.
> 2. In Visual Studio: plug-in = **Visual Studio Team Foundation Server**; connect; map Metadata and Projects (classic box or UDE mapping per §1.2).
> 3. Add your M03 solution (`KarooExtensions`) with **Add Solution to Source Control** → location *Projects*.
> 4. Add the **descriptor** via Source Control Explorer › *Add Items to Folder*.
> 5. Check in with a comment and a linked work item. Open the changeset in the portal.
>
> > [!success]- Checkpoints
> > - The changeset contains element XML **and** `Descriptor\KarooExtensions.xml`.
> > - Delete your local workspace, re-map and *Get Latest* on a second box: does the model build there? If not, what's missing?

> [!example] E10 · Activity — Conflict drill (≈30 min)
> Use two workspaces (two boxes, or two users) on the same branch.
> 1. Both edit the same method in `KMOreAssayService`; A checks in first.
> 2. B gets latest → conflict. Resolve once with **Take Source**, once with **Keep Local** (undo between), once with **Merge using Merge Tool**.
> 3. Edit *different* methods in the same file and repeat — what happens?
>
> > [!success]- Checkpoints
> > - Different methods → usually **auto-merged**; the **Output** window lists auto-resolved files.
> > - B can't check in while any conflict is unresolved.
> > - Element XML merges like text — check the result still builds.

### 5.2 Medium — apply

> [!question] MD01 · Your team moves X++ to **Git**. **Which two** statements reflect Microsoft's documented considerations? *(Choose two.)*
> - A. Host the Git repo in **Azure DevOps** to use the Dynamics 365 Finance and Operations Tools build tasks
> - B. Git repos can't hold X++ metadata
> - C. If you use **LCS build environments**, initialize a TFVC repo and link it in LCS anyway
> - D. Git removes the need to map anything to PackagesLocalDirectory on a classic dev box
>
> > [!success]- Answer
> > **A and C.** B is false — Git is supported for X++. D is false — mapping Git to PackagesLocalDirectory needs extra configuration, as TFVC does.

> [!question] MD02 · You moved a build-VM pipeline to a Microsoft-hosted agent. Compilation and packaging now succeed, but the copied **Database Sync** and **Execute Tests** steps fail. Why?
> - A. Hosted agents need NuGet 3.4 for those steps
> - B. Hosted builds cover compilation and packaging only; DB sync and SysTest need the runtime (AOS)
> - C. The steps need the ApplicationSuite NuGet package
> - D. Those steps run only in YAML pipelines
>
> > [!success]- Answer
> > **B.** Run tests on a build VM, or deploy to a UDE and use **Execute Unit Tests in Unified Environment**. A gets the NuGet rule backwards. C and D are invented.

> [!question] MD03 · A new Azure DevOps organization won't let you create a TFVC repository. **Which two** statements are true? *(Choose two.)*
> - A. *Disable creation of TFVC repositories* is on by default for new projects
> - B. TFVC is no longer supported for finance and operations apps
> - C. Existing TFVC repositories are unaffected by that setting
> - D. Git repositories can't coexist with TFVC in one project
>
> > [!success]- Answer
> > **A and C.** B is false — the F&O docs still call TFVC the default option. D is false — they can coexist.

> [!question] MD04 · `HotfixA` and `Test` were both branched from `Main` and have no direct relationship. You must move a hotfix from `HotfixA` to `Test` without going through `Main`. What do you do?
> - A. Use the Source Control Merge Wizard and pick *Selected changesets*
> - B. Run `tf merge /baseless` from the command line, then resolve conflicts and check in
> - C. Convert `HotfixA` to a folder and copy the files
> - D. Shelve the change in `HotfixA` and unshelve it into `Test`
>
> > [!success]- Answer
> > **B.** The wizard only offers branches with a merge relationship. C loses history. D isn't a merge: no merge history is recorded, so the next real merge will conflict again.

> [!question] MD05 · Karoo wants an Azure DevOps **release** that deploys every validated build to UAT **and** production through LCS. What's true?
> - A. Use *Dynamics Lifecycle Services Asset Deployment* for both stages
> - B. Automate UAT with the LCS tasks; production can't be automated with them — promote the release candidate in LCS
> - C. Use a YAML build pipeline with the LCS tasks for both stages
> - D. Deploy the build artifact straight to production with `pac package deploy`
>
> > [!success]- Answer
> > **B.** The task can't deploy software deployable packages to production. D applies to **unified** (PPAC) environments, not LCS-managed ones.

> [!question] MD06 · Your LCS service connection fails in the pipeline, but the same user signs in to LCS interactively. The account has MFA. What do you do?
> - A. Switch the connection to a service principal with a client secret
> - B. Use a dedicated account **without MFA**, with strong, rotated credentials, that has signed in to LCS and opened the project
> - C. Add the account to the Project owner role
> - D. Enable *Allow public client flows* on the user account
>
> > [!success]- Answer
> > **B.** LCS doesn't support service-to-service auth, and a non-interactive pipeline can't satisfy MFA. A isn't supported for LCS. C changes nothing about MFA — the account already works interactively, and the documented minimum is **Environment manager**. D is a setting on the **app registration**, not the user.

> [!question] MD07 · Goal series — answer **Yes/No** for each.
> **Goal:** no code reaches the production branch without passing functional testing.
> - **S1.** Lock the production branch so it changes only through merges of changes that have **passed functional validation** in the test branch, protected by gated check-in.
> - **S2.** Let developers check urgent fixes directly into the release branch.
> - **S3.** Mark packages built from the test branch as release candidates.
>
> > [!success]- Answers
> > - **S1 — Yes.** It matches the branch policy guidance. (Without the "passed validation" condition it wouldn't: the test branch holds code *awaiting* validation.)
> > - **S2 — No.** Never check in directly to test or release branches.
> > - **S3 — No.** Release candidates come from the release/production branch build — never from dev or test branches.

> [!question] MD08 · The **Update Model Version** task fails with a version-format error. The build number looks like `20261016.3`. What fixes it?
> - A. Set **Lowest Layer to Update** to `isv`
> - B. Change the build number format to four dot-separated numbers, e.g. `name: $(Date:yy.MM.dd)$(Rev:.r)`
> - C. Move the task after *Create Deployable Package*
> - D. Edit each descriptor's `VersionMajor` by hand
>
> > [!success]- Answer
> > **B.** The task needs `#.#.#.#`; the default build number isn't in that format. A changes which descriptors are stamped. C is too late — versions belong in the build. D defeats automation.

> [!example] MD09 · Activity — One review, two systems (≈1 h)
> 1. **TFVC:** My Work › **Request Review** on a change to `KMOreAssayService`. As reviewer: Accept, comment with *Ctrl+Shift+K*, **Send Comments**. As author: **Resume**, address and tick off comments, **Close Review › Complete**, check in.
> 2. **Git:** the same change as a branch + **pull request** to `main`, with a branch policy of **1 reviewer** and **build validation**. Complete with **squash merge**.
>
> > [!success]- Checkpoints
> > - The TFVC request rides on a **shelveset**; the reviewer never needs your workspace.
> > - Use the training's review checklist: field lists, `firstonly`, no long transactions, no nested `while select`.
> > - Which system made "build passed" a hard requirement before merge? (Git branch policy; TFVC needs gated check-in.)

> [!example] MD10 · Activity — Build a TFVC branch plan (≈45 min)
> 1. Convert `Trunk/Main` to a branch. Branch `Trunk/Dev` and `Trunk/Test` from it.
> 2. Make two changesets in Dev. Run `tf merge /candidate` to list them, then merge **one** with `/version:Cn~Cn`.
> 3. Use **Track Changeset › Visualize** to see where it went.
> 4. Try to branch inside `Trunk/Dev`. What does TFVC say?
>
> > [!success]- Checkpoints
> > - Branch creation is immediate and **can't be undone** — practise on a throwaway project.
> > - Branches can't be nested.
> > - Merges create **pending changes**; nothing moves until you check in.

### 5.3 Hard — analyse, design, build

> [!question] H01 · **Which three** are prerequisites for building X++ on a Microsoft-hosted agent? *(Choose three.)*
> - A. An X++ project (`.rnrproj`) for each package you build
> - B. Model descriptor files checked in under the metadata folder
> - C. Compiler and reference NuGet packages in a feed the pipeline can read
> - D. A TFVC repository linked in LCS
> - E. A SQL Server instance on the agent for DB sync
>
> > [!success]- Answer
> > **A, B and C.** D applies to **LCS build environments**, not hosted agents. E: hosted builds don't sync databases.

> [!question] H02 · Ordering — put the hosted (classic template) build steps in order. One option is a distractor.
> - Create Deployable Package
> - Visual Studio build (MSBuild with `ReferenceFolder` etc.)
> - Install NuGet packages (`packages.config`)
> - Publish build artifacts
> - NuGet tool installer 3.3.0
> - Update Model Version
> - Database Sync
>
> > [!success]- Answer
> > 1. Install NuGet packages
> > 2. Update Model Version
> > 3. Visual Studio build
> > 4. NuGet tool installer 3.3.0
> > 5. Create Deployable Package
> > 6. Publish build artifacts
> >
> > **Database Sync** is the distractor — it exists only in build-VM pipelines. Add licences between 5 and 6 if needed.

> [!question] H03 · Goal series — answer **Yes/No** for each.
> **Goal:** SysTest unit tests run automatically after every build of a **Git + YAML** pipeline on hosted agents; a failing test fails the run.
> - **S1.** Add the build VM's *Execute Tests* step to the hosted pipeline.
> - **S2.** Deploy the build to a UDE, then run **Execute Unit Tests in Unified Environment**.
> - **S3.** Run `xppbp.exe` against the test modules.
>
> > [!success]- Answers
> > - **S1 — No.** Hosted agents have no AOS; SysTest can't run there.
> > - **S2 — Yes.** The tests must already be deployed to the UDE; the task fails the run if any test fails.
> > - **S3 — No.** That's best-practice checking, not testing.

> [!question] H04 · An ISV ships **binary** (runtime) packages and a licence file. **Which two** handle them correctly in your CI? *(Choose two.)*
> - A. Install the ISV deployable package on a dev VM, then check in its runtime package folders, excluding `XppMetadata` and `Descriptor`
> - B. Install the ISV deployable package directly on the build VM
> - C. Add the ISV package folders explicitly to *Create Deployable Package*, and add the licence with **Add Licenses to Deployable Package**
> - D. Rename the ISV package to include your prefix so the build picks it up
>
> > [!success]- Answer
> > **A and C.** B is explicitly forbidden. D breaks the ISV package and its licence.

> [!question] H05 · After **Get Latest**, Visual Studio auto-resolved several conflicts and a developer's local fix seems to have vanished. **Which two** statements are true? *(Choose two.)*
> - A. Visual Studio records the conflicts it resolved automatically in the **Output** window — check there first
> - B. They can't check in while any conflict remains unresolved
> - C. Rolling back the changesets they just received is the recommended recovery
> - D. **Take Source** would have kept their local changes
>
> > [!success]- Answer
> > **A and B.** Both come straight from the training unit (and A is Microsoft's own knowledge-check answer). C undoes teammates' work on the server. D is backwards: Take Source keeps the **server** version. After finding the file in Output, diff it (*Compare with Latest Version* / *View History › Compare*) to see what was merged.

> [!question] H06 · Ordering — Karoo applies a new quality update. Put the CI changes in order.
> - Update the pipeline variables `PlatformVersion` and `ApplicationVersion`
> - Download the matching NuGet packages from the LCS Shared asset library
> - Update `packages.config` with the new versions
> - Push the packages to the Azure Artifacts feed
> - Run the build and confirm `XppCreatePackage` succeeds
>
> > [!success]- Answer
> > 1. Download the NuGets
> > 2. Push them to the feed
> > 3. Update `packages.config`
> > 4. Update the pipeline variables
> > 5. Build
> >
> > Do it when the **target** environments move — never build against a newer version than you deploy to.

> [!question] H07 · **Which three** statements about releasing a unified package to PPAC environments are true? *(Choose three.)*
> - A. `PowerPlatformDeployPackage@2` needs a **Windows** agent
> - B. Deployments can exceed an hour, so use self-hosted agents or raise `timeoutInMinutes` (≥ 180)
> - C. The service principal must be an **application user with System Administrator** in each target environment
> - D. Production can't be automated; promote it in LCS
> - E. The package input can be the unzipped package folder
>
> > [!success]- Answer
> > **A, B and C.** D is the **LCS** rule. E: Microsoft's tutorial zips the package because the deploy task needs a packaged file, **not an unzipped folder**.

> [!example] H08 · Mini-project — Karoo branching and release strategy (≈2 h, design only)
> **Scenario:** 6 developers, two parallel streams (assay features; a statutory reporting fix), UAT cycles of 2–3 weeks, monthly releases, occasional emergency hotfixes. LCS-managed today; moving to PPAC next year.
> **Deliverable:** branch diagram, policies, build definitions, release flow, and a hotfix path, for **either** TFVC or Git — justify the choice.
>
> > [!success]- Marking rubric
> > - [ ] Meets the **four minimum branching criteria** (dev isolation, test-eligible isolation, in-test vs production, long test cycles)
> > - [ ] Production branch **locked**, changed only by merge; gated check-in (TFVC) or min reviewers + build validation (Git)
> > - [ ] One build definition **per branch and trigger**; release candidates **only** from the release branch
> > - [ ] Hotfix path: branch from release, fix, deploy via sandbox, **merge back** (baseless awareness in TFVC)
> > - [ ] Release: LCS tasks to UAT; production via LCS UI today; PPAC YAML with approvals later
> > - [ ] VCS choice argued with the doc facts: TFVC default in F&O docs vs TFVC creation disabled in new Azure DevOps orgs; YAML needs Git; LCS build VMs need a TFVC repo

> [!example] H09 · Mini-project — Retire the build VM (≈3 h, Azure DevOps)
> **Scenario:** Karoo's LCS build VM pipeline compiles, syncs, runs SysTest (`TestFilter=TestCategory=Nightly`) and excludes test packages with `PackagingExclusions`. Replace it with hosted agents without losing test coverage.
> **Deliverable:** a working hosted pipeline plus a test strategy.
>
> > [!success]- Marking rubric
> > - [ ] Five NuGets in an Artifacts feed; `nuget.config` / `packages.config` checked in; build service has **Reader** on the feed
> > - [ ] `.rnrproj` per package and descriptors in the repo
> > - [ ] Model versioning with a `#.#.#.#` build number and the right **lowest layer**
> > - [ ] Test packages excluded via the package search pattern (`!*Tests`) instead of `PackagingExclusions`
> > - [ ] Tests moved to a UDE stage: deploy, then **Execute Unit Tests in Unified Environment**, failing the run on red
> > - [ ] Template choice stated: **Classic** if the source stays in TFVC, **YAML** if Git
> > - [ ] Disk-space fix noted (delete sources before packaging); NuGet tool pinned to **3.3.0**

> [!example] H10 · Mini-project — ADR: TFVC to Git for X++ (≈1–2 h, design only)
> **Deliverable:** an Architecture Decision Record (context, options, decision, consequences) plus a cut-over runbook.
>
> > [!success]- Marking rubric
> > - [ ] Context cites both positions with dates: F&O "TFVC default" vs Azure DevOps "Git default; TFVC feature complete; creation disabled by default (2024)"
> > - [ ] The four *X++ in Git* considerations addressed (Azure DevOps host for the FinOps tools; PackagesLocalDirectory mapping; LCS build-environment TFVC check; branching model change)
> > - [ ] Reviews move from Team Explorer requests to **pull requests** with branch policies
> > - [ ] Pipelines move from Classic to **YAML**
> > - [ ] UDE consequences: custom metadata folder as the repo root for X++; warning about branch switching on a shared UDE
> > - [ ] History migration approach and freeze window; binaries replaced by NuGet references

### 5.4 New for 18 Dec 2026 — GitHub

> [!question] G01 · Easy · In Visual Studio 2022 with a GitHub repo, what makes your change visible to the team?
> - A. Check in
> - B. Commit
> - C. Commit, then push
> - D. Shelve
>
> > [!success]- Answer
> > **C.** A commit is local; a push sends it to GitHub. A and D are TFVC verbs.

> [!question] G02 · Easy · Which GitHub feature replaces a TFVC **gated check-in** on the main branch?
> - A. Tags
> - B. Branch protection with required status checks
> - C. Stash
> - D. Forks
>
> > [!success]- Answer
> > **B.** Branch protection (rules or rulesets) can require a passing build and approving reviews before anything lands.

> [!question] G03 · Medium · Karoo keeps X++ in a GitHub repo and wants nightly builds with the Microsoft X++ build tasks. What do you use?
> - A. A GitHub Actions workflow with the Dynamics 365 Finance and Operations Tools tasks
> - B. An Azure Pipelines pipeline in Azure DevOps connected to the GitHub repo
> - C. Visual Studio *Create Deployment Package* on a developer box, scheduled
> - D. An LCS build VM reading the GitHub repo
>
> > [!success]- Answer
> > **B.** The tasks are an Azure DevOps-only extension, and Azure DevOps integrates with GitHub repos. A: no such GitHub Action. C: not for real releases. D: LCS build VMs work with Azure DevOps (and check for TFVC).

> [!question] G04 · Medium · Yes or No?
> | Statement | Yes | No |
> |---|---|---|
> | In Git you must check out a file before you edit it. | ☐ | ☐ |
> | A new model's descriptor appears as an untracked file in Git Changes if the repo covers the package folder. | ☐ | ☐ |
> | `bin/` and `XppMetadata/` belong in the repo. | ☐ | ☐ |
> | Hosting code on GitHub removes LCS's TFVC check for build VMs. | ☐ | ☐ |
>
> > [!success]- Answer
> > **No · Yes · No · No.** Git needs no check-out; the descriptor shows as untracked and must be staged; build output stays out; LCS still checks for TFVC.

> [!question] G05 · Medium · You pull from GitHub and Visual Studio lists `KMHaulTruck.xml` under **Unmerged Changes**. What's next?
> - A. Delete your local copy and pull again
> - B. Open the Merge Editor, choose per conflict, **Accept Merge**, commit, then build
> - C. Check in with *Override check-in policy*
> - D. Shelve the file
>
> > [!success]- Answer
> > **B.** Resolve in the Merge Editor, commit the merge, and build — element XML merges like text, so prove the result compiles. C and D are TFVC.

> [!question] G06 · Hard · Goal series. A reviewer must approve every change to `main` on GitHub, and nothing may merge unless the Azure Pipelines build passes.
> **Solution:** Protect `main` with a rule that requires a pull request with one approving review and requires the build's status check to pass. Does this meet the goal?
> - A. Yes
> - B. No
>
> > [!success]- Answer
> > **A. Yes.** That's GitHub's equivalent of a branch policy with a required reviewer and build validation. *Variant:* "Turn on gated check-in for `main`" → **No** — gated check-in is TFVC only.

> [!example] G07 · Hard · Activity — Karoo on GitHub (≈45 min)
> Put `KarooMining` into a new private GitHub repo from Visual Studio 2022.
> **Done when:** the repo holds the descriptor, `AxEdt`, `AxEnum`, `AxTable` and label files; it holds **no** `bin/`, `XppMetadata/`, `Resources/*.dll` or `*.delete` files; you've changed a label on a branch and on `main`, merged, and resolved the conflict in the Merge Editor; and a pull request with one review comment exists.
>
> > [!success]- Self-check
> > - [ ] `.gitignore` written **before** the first commit
> > - [ ] Descriptor staged and committed
> > - [ ] Conflict resolved by choosing hunks, not by deleting a side
> > - [ ] You can say which verb in each step would differ in TFVC

---

## 6. Links

- **Index:** [[MB-500 Master Index]] · **Previous:** [[MB-500 M03 Visual Studio Tooling|M03]] · **Next:** [[MB-500 M05 Forms Menus and Labels|M05 · Forms, Menus and Labels]]
- **Hubs:** [[Deployable Packages]]
- **Back links:** [[MB-500 M02 ALM and Environment Management|M02]] (LCS servicing rules, unified packages, `pac package deploy`)
- **Forward links:** [[MB-500 M08 X++ Language Core|M08]] (best-practice rules reviewers enforce) · [[MB-500 M12 Unit Testing|M12]] (SysTest, RSAT, Test Explorer)

**Added 30 Nov 2026 (18 Dec 2026 outline):** [MB-500 study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/mb-500) · [X++ in Git](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/git-intro) · [Azure DevOps (unit) — GitHub integration](https://learn.microsoft.com/training/modules/get-started-source-control-finance-operations/azure-devops) · [GitHub Actions for Power Platform — available actions](https://learn.microsoft.com/power-platform/alm/devops-github-available-actions) · [X++ and Git: a basic setup (devblogs)](https://devblogs.microsoft.com/ise/xpp-and-git/)

**Sources (MS Learn, retrieved 16 Oct 2026):**
[Study guide for Exam MB-500](https://learn.microsoft.com/credentials/certifications/resources/study-guides/mb-500) ·
[Manage source code by using version control (training)](https://learn.microsoft.com/training/modules/manage-source-code-version-control-finance-operations/) ·
[Introduction](https://learn.microsoft.com/training/modules/manage-source-code-version-control-finance-operations/01-introduction) ·
[Configure Visual Studio to connect to Azure DevOps](https://learn.microsoft.com/training/modules/manage-source-code-version-control-finance-operations/02-configure-vs) ·
[Working in Visual Studio](https://learn.microsoft.com/training/modules/manage-source-code-version-control-finance-operations/03-visual-studio) ·
[Manage and perform code reviews](https://learn.microsoft.com/training/modules/manage-source-code-version-control-finance-operations/04-code-review) ·
[Module assessment](https://learn.microsoft.com/training/modules/manage-source-code-version-control-finance-operations/05-check) ·
[Get started with source control (training)](https://learn.microsoft.com/training/modules/get-started-source-control-finance-operations/) ·
[Version control, metadata search, and navigation](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/version-control-metadata-navigation) ·
[X++ in Git](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/git-intro) ·
[Branching overview](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/branching) ·
[Finance and operations project type](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/projects) ·
[Build automation that uses Microsoft-hosted agents](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/hosted-build-automation) ·
[Update the hosted pipeline for new NuGet packages](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/pipeline-nuget-split) ·
[X++ model versioning in Azure Pipelines](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/pipeline-model-version) ·
[Create deployable packages in Azure Pipelines](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/pipeline-create-deployable-package) ·
[Add license files to a deployable package](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/pipeline-add-license-package) ·
[Create an LCS connection in Azure Pipelines](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/pipeline-lcs-connection) ·
[Update LCS connection authentication to MSAL](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/pipeline-lcs-connection-update) ·
[Upload assets by using Azure Pipelines](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/pipeline-asset-upload) ·
[Deploy assets by using Azure Pipelines](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/pipeline-deploy-asset) ·
[Deploy and use a continuous build and test automation environment](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/perf-test/continuous-build-test-automation) ·
[Update model versions in the automated build](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/version-models-build) ·
[Exclude test packages from build output](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/exclude-test-packages) ·
[SysTest filtering](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/perf-test/systest-filtering) ·
[Manage third-party models and runtime packages](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/manage-runtime-packages) ·
[Development and continuous delivery FAQ](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/continuous-delivery-faq) ·
[Write best practice rules](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/author-best-practice-rules) ·
[Integrate RSAT with Azure Pipelines](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/perf-test/rsat/rsat-devops-extension) ·
[Synchronize BPM libraries with Azure DevOps](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/lifecycle-services/synchronize-bpm-vsts) ·
[Code upgrade service](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/migration-upgrade/analyze-code-upgrade) ·
[Best practices for ALM (implementation guide)](https://learn.microsoft.com/dynamics365/guidance/implementation-guide/application-lifecycle-management-product) ·
[UDE: Continuous integration and deployment](https://learn.microsoft.com/power-platform/developer/unified-experience/finance-operations-pipelines) ·
[UDE: Execute unit tests in Azure Pipelines](https://learn.microsoft.com/power-platform/developer/unified-experience/finance-operations-pipeline-test) ·
[UDE: Inner-loop workflow](https://learn.microsoft.com/power-platform/developer/unified-experience/finance-operations-innerloop) ·
[Tutorial: nightly build pipeline](https://learn.microsoft.com/power-platform/admin/unified-experience/tutorial-build-pipeline-azure-devops) ·
[Tutorial: release pipeline](https://learn.microsoft.com/power-platform/admin/unified-experience/tutorial-release-pipeline-azure-devops) ·
[Power Platform Build Tools tasks](https://learn.microsoft.com/power-platform/alm/devops-build-tool-tasks) ·
[Azure DevOps: choosing Git or TFVC](https://learn.microsoft.com/azure/devops/repos/tfvc/comparison-git-tfvc) ·
[Azure DevOps: TFVC branching strategies](https://learn.microsoft.com/azure/devops/repos/tfvc/branching-strategies-with-tfvc) ·
[Azure DevOps: workspaces](https://learn.microsoft.com/azure/devops/repos/tfvc/create-work-workspaces) ·
[Azure DevOps: local vs server workspaces](https://learn.microsoft.com/azure/devops/repos/tfvc/decide-between-using-local-server-workspace) ·
[Azure DevOps: check in your work](https://learn.microsoft.com/azure/devops/repos/tfvc/check-your-work-team-codebase) ·
[Azure DevOps: gated check-in](https://learn.microsoft.com/azure/devops/repos/tfvc/check-folder-controlled-by-gated-check-build-process) ·
[Azure DevOps: shelvesets](https://learn.microsoft.com/azure/devops/repos/tfvc/suspend-your-work-manage-your-shelvesets) ·
[Azure DevOps: TFVC code review](https://learn.microsoft.com/azure/devops/repos/tfvc/get-code-reviewed-vs) ·
[Azure DevOps: branch folders and files](https://learn.microsoft.com/azure/devops/repos/tfvc/branch-folders-files) ·
[Azure DevOps: merge folders and files](https://learn.microsoft.com/azure/devops/repos/tfvc/merge-folders-files) ·
[Azure DevOps: merge command](https://learn.microsoft.com/azure/devops/repos/tfvc/merge-command) ·
[Azure DevOps: resolve conflicts](https://learn.microsoft.com/azure/devops/repos/tfvc/resolve-team-foundation-version-control-conflicts) ·
[Azure DevOps: compare files](https://learn.microsoft.com/azure/devops/repos/tfvc/compare-files) ·
[Azure DevOps: annotate](https://learn.microsoft.com/azure/devops/repos/tfvc/view-file-changes-using-annotate) ·
[Azure DevOps: roll back changesets](https://learn.microsoft.com/azure/devops/repos/tfvc/roll-back-changesets) ·
[Azure DevOps: build TFVC repositories](https://learn.microsoft.com/azure/devops/pipelines/repos/tfvc) ·
[Azure DevOps: no TFVC in new projects (2024 roadmap)](https://learn.microsoft.com/azure/devops/release-notes/roadmap/2024/no-tfvc-in-new-projects)
