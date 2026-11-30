---
title: "M02 · ALM and Environment Management"
module: M02
domain: D1
status: done
aliases:
  - M02
  - ALM and Environment Management
tags:
  - mb500/module
  - mb500/d1
  - d365fo/alm
  - d365fo/lcs
  - d365fo/ppac
skills:
  - Manage environments by using Lifecycle Services tools and components
  - Perform activities that require asset libraries
  - Manage package deployments between environments
  - Manage UDE developer environments in Power Platform admin center
  - Manage environments by using the Implementation Portal
skills_retired:
  - Research and resolve issues by using Issue Search
outline: 2026-12-18
retrieved: 2026-09-28
updated: 2026-11-30
---

# M02 · ALM and Environment Management

> Two control planes, one runtime. LCS is the old harbour, PPAC the new one, and the exam still asks you to navigate both.

> [!abstract] Skills measured — D1 · Plan the architecture and solution design (**10–15%** from 18 Dec 2026). Objective: *Implement application lifecycle management (ALM)* — rated **Minor** in the 18 Dec 2026 change log (it was **Major** in Jan 2026).
> - Manage environments by using Lifecycle Services tools and components
> - Perform activities that require asset libraries
> - Manage package deployments between environments
> - Manage UDE developer environments in Power Platform admin center
> - Manage environments by using the Implementation Portal
>
> ← [[MB-500 M01 Architecture and Ecosystem|M01]] · [[MB-500 Master Index]] · Next → [[MB-500 M03 Visual Studio Tooling|M03]]

> [!note] What changed on 18 Dec 2026
> - **Dropped:** *Research and resolve issues by using Issue Search*. §1.3 stays as background — the deployment troubleshooting docs still tell you to check Issue Search for a fix — but it's now **low priority**.
> - The other five bullets are unchanged apart from wording. The objective title no longer says "and Lifecycle Services".
> - **Domain weight:** D1 rises from 5–10% to **10–15%**, so this module now carries more marks than before.

> [!warning] The ground under this module is moving — as of 28 Sep 2026
> - **16 Feb 2026:** new LCS implementation projects are **frozen** for new Finance, SCM and Project Operations customers — they start in the **Power Platform admin center (PPAC)**. Unaffected: existing LCS customers, Commerce, AX 2012 upgrade projects, **on-premises**, and tenant-to-tenant migrations.
> - **Sep 2026:** self-service **LCS → PPAC environment migration** reached public preview. It's **one-way**, per environment, and Microsoft recommends *sandboxes only* during preview.
> - **Jan 2026:** Task recordings can only be created, edited or used in **sandbox and production** — no longer on cloud-hosted environments.
>
> The exam's ALM objective lists LCS (asset library, package deployment) **and** PPAC/UDE side by side. Learn both, and learn where they meet.

---

## 1. Architecture & Concepts

### 1.1 Two control planes over one runtime

```mermaid
flowchart LR
  subgraph LCS["Lifecycle Services — project-centric"]
    P[LCS project] --> AL[Asset library]
    P --> ENV[Environment details<br/>Maintain · History · Monitoring]
    AL -- "AOT / binary / merged packages" --> ENV
    ENV -- "sandbox image → Release candidate" --> PROD[(Production)]
  end
  subgraph PPAC["Power Platform admin center — environment-centric"]
    E[Environment = Dataverse + F&O app] --> OPS[Copy · Backup · Restore · Admin mode]
    PKG[Unified package<br/>X++ modules + Dataverse solutions] -- "pac package deploy / pipeline" --> E
  end
  LCS -. "one-way migration (preview)" .-> PPAC
```

Microsoft's own process comparison:

| Concern                  | Lifecycle Services                                                                                                           | Power Platform admin center                                                                                                                                  |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Environment creation     | One environment = one F&O app, deployed per project                                                                          | Template-based; Dataverse is the baseline; many apps per environment                                                                                         |
| Customization deployment | Software deployable package → Asset library → sandbox → **snapshot promoted to production** (production only via the LCS UI) | **Unified package** (X++ modules + Dataverse solutions) built by PAC CLI or Azure DevOps, installed to **any** target; full automation via service principal |
| User management          | Project users manage LCS data and lifecycle; F&O users are added inside the environment                                      | Service and environment admins add/remove users directly in PPAC                                                                                             |
| Health monitoring        | Per-environment monitoring (compute load, slow forms, deadlocks), **≥15-min delay**                                          | **Application Insights**, near real time                                                                                                                     |
| Support                  | Tickets created per LCS project                                                                                              | Tickets for any environment in the tenant you manage                                                                                                         |
| Capacity                 | Environment **slots** (purchased)                                                                                            | **Capacity**-based (storage + Power Platform requests); ≥1 GB Operations and Dataverse capacity to provision                                                 |

Terminology map (LCS → PPAC) — see the watch list in [[MB-500 Master Index#Watch list — revision signals|Master Index]]: *deployable package → unified package · database refresh → environment copy · maintenance mode → admin mode · asset library → n/a · Project Owner → Power Platform administrator (Entra)*.

### 1.2 Lifecycle Services anatomy

**Organization roles** — tenant-level:

| Role | What it means |
|---|---|
| Admin | Anyone with the Entra **tenant administrator** role becomes an admin on sign-in. Can promote contributors, add *themselves* as project owner to any tenant project, and create further implementation projects |
| Contributor | Other users of the tenant. Can create projects — including the first implementation project, if they sign in first after licence purchase |
| Delegated admin | Same as admin, but from a partner tenant with an established relationship |

**Project roles** — per project, by invitation:

| Role | Scope |
|---|---|
| **Project owner** | All tools; can add users in any role; can **delete the project** |
| **Environment manager** | All tools **and** can manage cloud-hosted environments |
| **Project team member** | All tools, but **can't** manage cloud-hosted environments |
| Project team member (prospect) | Limited access; no VOICE/Entra account ("prospect" shown as organization) |
| **Operations user** | Only: Asset library, System diagnostics, Issue search, Cloud-powered support, Updates, Cloud-hosted environments |

Project owners and environment managers also see the **SQL and machine credentials for all nonproduction environments**.

**Environment families managed from LCS:**

| Family | Where it runs | Access | Notes |
|---|---|---|---|
| **Cloud-hosted (Tier 1)** — DEMO, DEVTEST (*Build and test* / *Development*) | **Your** Azure subscription, via an **Azure connector** (the subscription needs *Dynamics Deployment Services* as contributor) | Full RDP / admin | 4–6 h to deploy. Start/stop **in LCS** — stopping in Azure leaves LCS showing *Deployed*. *Deallocate* before delete. Power Platform integration must be chosen **at deployment**. *Build and test* + a configured Azure DevOps project → LCS creates a build pipeline |
| **Tier 2+ sandbox** (self-service) | Microsoft's SaaS subscription | **No RDP**; SQL via **JIT** | Maintain › Apply updates, **Move database**, **Restart services** (IIS, Batch, LCS Diagnostic service, DIXF, Reporting server) |
| **Production** | Microsoft's SaaS subscription | Browser, service endpoints, LCS | Receives **promoted sandbox images** |
| Downloadable **VHD** | Your hardware | Local | Updates by command line (AXUpdateInstaller), not LCS |

> [!note] A build VM's blind spot
> On a **build** environment, LCS can apply only **binary updates and data upgrade packages** — never an application (AOT) deployable package.

**LCS features deprecated in August 2022** (One Dynamics One Platform) — useful as distractors: Service requests (→ self-service deployments), Configuration and data manager, Process data packages (→ DIXF), Environment upgrade (→ One Version), System diagnostics, BPM Visio management, RDFE Azure connectors, Hotfix requests, SharePoint integration, work items stored in LCS storage.

### 1.3 Issue Search — reading Microsoft's bug ledger

> [!info] Not in the 18 Dec 2026 outline — low priority. Skim it; don't drill it.

Open the **Issue search** tile inside a project. It searches KB articles, hotfixes, workarounds, reported issues and **regulatory features**.

- **Query forms:**
  - keywords;
  - a **KB number**;
  - an **AOT path** with `$` — `$\ObjectType\Object` or `$\ObjectType\Object#Method` (e.g. `$\Classes\Tax#Save`);
  - the Boolean operators `AND` / `OR`.
- **Filters and sorting:** filter by status and application version; sort by relevance (default), date or version.

| Status | Colour | What you get |
|---|---|---|
| **Resolved** | Green | KB number, description, hotfix, affected objects; **Download hotfix**, **View changes** (green = added, red = deleted) |
| **Open** | Red | Bug number, title, version, description |
| **Workarounds** | Brown | Issue plus **mitigation** |
| Postponed | Gray | Evaluated, not fixed now; workaround if one exists |
| By design | Gray | Explanation of the design |
| Not reproducible | Gray | Evaluated; no fix at this time |
| Won't be fixed | Gray | Evaluated; won't be fixed |

For **regulatory features**: *Resolved* (green) offers the hotfix, KB, white papers, certifications and registrations; *Open* (red) shows the **planned release date**.

> [!important] Two rules that turn Issue Search into an exam question
> 1. **View changes is for reading, never pasting.** Manually inserting the shown code into a higher layer creates an *unsupported customized object* — you now own it.
> 2. **Since version 8.1 there are no granular X++ hotfixes.** Application and platform ship together as cumulative **binary updates**. Issue Search tells you *which* quality or service update contains the fix; you then take that update.

### 1.4 Asset library — the project's hold

```mermaid
flowchart LR
  G["Shared asset library<br/>(Global = Microsoft, Organization, Me)"] -- "Import → Published" --> PL[Project asset library]
  G -- "Copy → Draft (editable)" --> PL
  PL -- "Save to my library → scope Me" --> G
  UP[Your upload] -- "scope Me" --> PL
```

| Scope | Who sees it |
|---|---|
| **Me** | Only the uploader (every new upload starts here) |
| **Project** | An asset imported from Global into a project |
| **Organization** | Promoted by the tenant admin to share across the tenant |
| **Global** | Microsoft-only uploads, visible to everyone |

**Statuses:** *Draft* (editable) vs *Published* (at Organization or Global scope, edits done). **Versions** exist only in the **Shared** library — the project library doesn't support versioning the same asset. Prospect projects have no Asset library at all.

**Asset types you'll meet:** Software deployable package · Data package · GER configuration · Retail SDK · **Database backup** (import/export for Tier 2–5 sandboxes) · BPM artifact · Model.

**Activities that *require* the asset library:**

1. Applying any package — packages must **pass validation** first (basic format, platform version checks, package type). Upload shows *Not Validated* until then.
2. Saving Microsoft's cumulative binary update from the environment's update tile (**Save package**).
3. **Merging** a binary package and an AOT package into one.
4. **Database export and import** (`.bacpac` under *Database backups*).
5. Importing ISV or Microsoft shared assets (e.g. the Commerce *Environment Reprovisioning Tool*).
6. Hosted builds — the X++ compiler/reference **NuGet packages** come from the LCS **Shared asset library** → your Azure Artifacts feed. → [[MB-500 M04 Source Control and CI-CD|M04]]

### 1.5 Package deployment between environments

**Package types:**

| Type | Built by | Contains |
|---|---|---|
| **AOT deployable package** | You (dev or build environment) | Your application metadata compiled from source — no source code ([[MB-500 M01 Architecture and Ecosystem\|M01]]) |
| **Application & Platform binary update** | Microsoft | DLLs, binaries, metadata for app + platform (cumulative since 8.1) |
| Platform update package | Microsoft | Platform only — **doesn't apply to 8.1+** |
| Commerce deployable package | You | Combined Commerce code |
| **Merged package** | You, in the Asset library | **One of each type** (e.g. binary + AOT). Not binary + Commerce |

**Mechanics:** a deployable package carries **AXUpdateInstaller**, which generates a **runbook** — ordered, partly manual steps — for the target topology. LCS runs it for cloud environments. On a VHD or multibox dev/test VM you run it yourself from the command line over RDP.

**Three prerequisites Microsoft states outright:**

1. The package must be **valid** in the Asset library.
2. It must be applied successfully to **at least one sandbox in the same project** before production.
3. **Merge** multiple packages. One package costs about **5 hours** of downtime on an average environment; merging binary + AOT halves the total.

Plus the ordering rule:

> [!danger] Binary updates go to dev/build **last**
> Apply the Microsoft binary update to sandbox and production **before** your dev/build VM. If the build VM's platform becomes *newer* than the target, every AOT package produced there is **blocked** from applying. The dev/build version must be **≤** the target.

#### The self-service, image-based promotion flow

```mermaid
sequenceDiagram
  participant Dev as Build pipeline
  participant AL as Asset library
  participant SBX as Tier 2 sandbox
  participant PRD as Production
  Dev->>AL: Upload AOT package (all custom + ISV in ONE package)
  AL->>AL: Validation
  AL->>SBX: Maintain › Apply updates (+ unique Update name)
  Note over SBX: Queued → Servicing → Post-servicing → Deployed<br/>Image = Microsoft binary + your AOT package
  SBX->>SBX: History › Environment changes › Sign off<br/>› Mark as release candidate
  PRD->>SBX: Maintain › Update environment → pick sandbox → pick RC update
  Note over PRD: Set Downtime start → Schedule (no lead time)<br/>Validations block downgrades · auto-rollback on failure
```

The flow follows from how the image is built:

- **Overwrite semantics.** An update *applies whatever is in the package and overwrites whatever is already present*. So you **must** ship **one** deployable package with all customizations and ISV solutions. If the model list differs from what's installed, LCS **warns** you.
- **Promotion is of the whole runtime.** Production receives the sandbox **image** — Microsoft binary **plus** your AOT package — as one unit. You **can't** promote the binary and the AOT package independently. This replaced the older *mark the package as Release candidate → Schedule* flow because package order could regress functionality.
- **Post-servicing** is an online phase that creates and modifies indexes. Users can work, but performance on the affected changes can be degraded, and new service requests can't be triggered during it.
- **Microsoft's automatic binary updates:**
  - a sandbox gets one when it falls behind the supported GA version;
  - production gets one **a week after** a successful sandbox update;
  - both combine the newer binary with your *latest* AOT package already in that environment.
- **Rollback** is automatic on failed servicing. Very large databases may sit in a failed state first while the system tries to avoid rollback.

#### Uninstalling a module

1. Create **`ModuleToRemove.txt`** with one module name per line.
2. Place it in **`package\AOSService\Scripts`** inside a valid deployable package.
3. Upload it, let it validate, then apply.

Prerequisites:

- Remove references *to* the module from other models, then build and deploy those models.
- Strip the module itself down to **a single empty class that references only Application Platform**.
- You **can't** remove a Microsoft module.
- You **can't** list a module that is *also inside* the package being installed.
- Always verify on a sandbox first.

The shortcut — shipping a package that simply omits the module — works in a sandbox (with a warning), but **blocks promotion of that image to production**.

#### One Version service updates — the tide you plan around

- **Cadence:** four service updates a year (**February, April, July, October**). You must take at least **two**, and you can **pause one consecutive** update (reduced from three on 19 Feb 2024).
- **Where you configure it:** *Project settings › Update settings*:
  - production update cadence;
  - time zone: ET, HKT or GMT;
  - day and slot;
  - the default sandbox.

  LCS then generates a **6-month update calendar**. From 10.0.39 you choose between two auto-update windows **four weeks apart**.
- **Order:** updates hit the **default sandbox first**, then production (and additional sandboxes) — for auto-updates of environments that are too far behind, production follows **7 days** after the Tier-2 sandbox.
- **Pause and cancel rules:** pause up to **4 hours** before downtime; cancel a pause up to **7 days** before. Pausing the default sandbox also pauses production and additional sandboxes. Additional sandboxes can't be paused on their own.
- **Notices:** an email **5 days** before, plus an LCS banner.
- **Scope:** cloud only — pausing doesn't apply on-premises.

### 1.6 Data ALM — moving databases, not code

| Source → Target | Operation | API |
|---|---|---|
| Production → Sandbox | **Refresh database** | Yes |
| Sandbox → Sandbox | Refresh database | Yes |
| **Sandbox → Production** | Refresh database (*golden configuration promotion*) | No |
| Sandbox → DevTest | **Export** (`.bacpac` to the Asset library) | Yes |
| DevTest → Sandbox | **Import** (`.bacpac` from the Asset library) | No |
| Production → DevTest | **Only in PPAC** (copy to a unified environment) | Power Platform API |
| Sandbox point-in-time → Sandbox | PITR | No |
| Production point-in-time → Sandbox / Production | PITR | No |

**What a refresh does to the target:**

- **Deletes** the original database. The target stays online until the copy lands, then goes offline without warning. Plan for **up to 24 h**.
- Copies only the **application** and **Financial Reporting** databases.
- Resets data:
  - all batch jobs → **Withhold**;
  - encrypted fields **cleared**;
  - **blob files not copied** (attachments, custom Office templates).
- Removes integration wiring:
  - maintenance mode disabled;
  - **dual-write configuration removed**;
  - **entity change tracking disabled**;
  - **business and data event endpoints removed**;
  - environment-specific records (batch server config, sessions, printers) purged.
- Prod → sandbox (and sandbox → sandbox) also **disables all users except Admin** and clears emails, the SMTP relay and Print Management settings. Sandbox → prod drops batch history, and users are copied **as configured in the sandbox** — so prepare them there first.
- Every refresh **resets the PITR chain**.

**Refresh preconditions:**

- same **tenant**;
- same **Azure geography** (unless Spartan-managed);
- source allocated capacity **<** target maximum;
- target Financial Reporting version **≥** source;
- target application version **≥** production (upgrade or redeploy first).

A failed refresh **auto-rolls back** via Azure SQL PITR. A classic cause: a sandbox-only unique index that production data violates.

**Export specifics:**

- Only from a **sandbox**, never production.
- **50 GB** bacpac limit — use cleanup routines, truncate `*staging` tables.
- Excludes `DatabaseLog`, batch history, attachments and more.
- Unlike other movements, export **can be cancelled**.
- Import to Tier 1 **manually** with `SqlPackage`, into a *new* database name.

**Golden configuration** — curate settings in a dev DB → prep script → `SqlPackage` export → Asset library → **Import database** into UAT → migrate master data with entities → **Refresh database UAT → production** at cutover. Cloud collation must be **`SQL_Latin1_General_CP1_CI_AS`**. Dev application version must **equal** the target; dev platform must be **≤** target.

**PPAC copy (unified environments):**

| Option | Effect |
|---|---|
| **Everything** | App data (Dataverse + F&O), users, customizations, schemas |
| **Customizations and schemas only** | No application data |
| **Transactionless copy** | *Everything*, then truncates F&O **transaction** tables — big storage saving (Everything only) |
| **Skip audit data** | Default; faster |

| Source → Target | Supported? |
|---|---|
| LCS sandbox or **production** → UDE | Yes |
| LCS sandbox → unified sandbox | Yes |
| **LCS cloud-hosted → any unified** | **No** |
| UDE → unified sandbox / production | **No** |
| Unified sandbox → unified production | **No** |
| Unified production → unified sandbox / UDE | Yes |
| Unified sandbox → UDE | Yes |

If the target's F&O app is still **linked to LCS**, a PPAC copy moves **only Dataverse data**.

### 1.7 UDE — the Unified Developer Environment in PPAC

**The split:** the **development tier** is your machine — Visual Studio, metadata, X++ source, the compiler. The **execution tier** is the cloud: business data, X++ runtime. *X++ only executes in the cloud*, so every change must be **deployed** before it runs or debugs.

```mermaid
flowchart LR
  VS["Visual Studio 2022<br/>+ Power Platform Tools<br/>+ FinOps VSIX"] -- "compile locally" --> BIN[Local package]
  BIN -- "Deploy (5 ways)" --> UDE[(UDE runtime<br/>Dataverse + F&O)]
  VS -- "F5 / Launch debugger" --> UDE
  UDE -- "Package Manager App<br/>Operation History · logs" --> VS
```

**Provisioning:**

- **Licence** that maps to a template: Finance → `D365_FinOps_Finance`, SCM → `D365_FinOps_SCM`, Project Operations **or** *Operations Application Partner Sandbox* → `D365_FinOps_ProjOps`. Alternatively the **Power Platform Administrator** or **Dynamics 365 Administrator** Entra role, which needs no full licence but has a **12-hour cache** after assignment.
- **≥ 1 GB** of both Operations and Dataverse capacity.
- A **developer-focused** sandbox is created with **PowerShell** and `DevToolsEnabled=true` — the PPAC UI **can't** create one today. Use **Windows PowerShell**, not PowerShell 7. The name must be globally unique and under 20 characters.
- Environment type is **permanent**: a UDE can't become a **USE** (unified sandbox environment), or vice versa. A **Trial** environment won't offer the metadata download.
- You can't provision a *specific* version. Align versions by **copying** from the environment you need to match. UDE is GA from **10.0.39**.

**Tooling setup:**

- Visual Studio 2022 (.NET desktop + Modeling SDK), **Power Platform Tools** extension, ≥ **16 GB** free.
- *Tools › Connect to Dataverse* / *Download Dynamics 365 FinOps assets* pulls into `%LOCALAPPDATA%\Microsoft\Dynamics365\<ApplicationVersion>`:
  - `PackagesLocalDirectory.zip`
  - `Microsoft.Dynamics.FinOps.ToolsVS2022.vsix`
  - `DYNAMICSXREFDB.bak`
  - `TraceParser.msi`
- **Configure Metadata** (auto by default):
  - *folder for your own custom metadata*;
  - *reference metadata folders* — the extracted system metadata **and ISV modules**;
  - cross-reference DB on `(localdb)\.` or SQL Server.
- The dev account needs **System Administrator** in the environment.

**Five ways to deploy:**

| Route | Scope | DB sync |
|---|---|---|
| *Dynamics 365 › Deploy › Deploy models…* | Full model(s) | Optional |
| *Build models* with **Deploy to connected online environment** | Full model(s) after full build | Per the *Synchronize database* option |
| Incremental build with **Deploy changes to online environment** = true | Changes since last successful deployment | Honours the project's *Synchronize database* setting |
| Right-click project › **Deploy model for project** | Changes since last deployment | **No** |
| *Dynamics 365 › Synchronize database…* | Nothing new deployed | Syncs all models |

**Debugging:**

- Load symbols for your packages **plus** Application Platform and Foundation.
- **F5** opens the browser on the runnable-class URL. Swap `mi=` in the URL to open a form.
- **Launch debugger** attaches to the running AOS.
- End the session with **Detach All**, never **Stop**. *Stop restarts the runtime.*
- Monitor with **Application Insights**.

**When things break:**

- Logs are linked in the Visual Studio *FinOps Cloud Runtime* output pane.
- In Dataverse, open **Finance and Operation Package Manager App › Operation History** and download `operationlogs.zip`.
- Microsoft Support needs the **correlation ID**, the machine name and a timestamp.
- **Admin mode** allows a *code-only* package deployment, skipping DB sync, as a recovery path.

**Packaging for the new world:**

- **Unified package format.** Pipeline task `XppCreatePackage@3` can emit **both** the LCS package and a **Power Platform unified package**.
- **Deploying it.** Deploy with `pac package deploy`; Dataverse solutions can ride in the same package.
- **Licences.** ISV licences go in a `__License` folder beside `bin`, followed by a **full DB sync**.
- **Converting legacy packages.** `ModelUtil.exe -convertToUnifiedPackage` converts a legacy LCS package.
- **Build tooling.** Hosted packaging needs **NuGet ≤ 3.3.0** (semantic versioning broke 3.4+).
- **Unit tests.** They must be **deployed** before they run in the cloud, and need **Application Foundation + Test Essentials**. → [[MB-500 M12 Unit Testing|M12]]

### 1.8 The Implementation portal — Success by Design, in a browser

- **What it holds:** projects (create or join with the **onboarding wizard**), project users and **admins**, the **project profile** (products and features → tailored **implementation guidance**), **reviews**, **telemetry insights**, **data consent**, and Center of Excellence users.
- **Fields you can't edit there:**
  - **LCS ID**, **Tenant ID** and **LCS Go-live date** are linked in the back end.
  - To change the go-live date, update the **Deploy** methodology milestone in LCS; it syncs **within a day**.
- **Review arc:**
  - **Solution Blueprint Review** — the start, treated as mandatory;
  - **Implementation Reviews** — topic deep-dives;
  - **Go-live Readiness Review** — mandatory; *every F&O implementation must complete it before the production environment can be deployed*. The initial report takes up to 3 business days.
- **Review status flow:** Planned → Discover → In-review → Mitigation → **Complete**. At Complete, Microsoft **switches on the production slot in LCS**. FastTrack raises risks as **Messages**.
- **Telemetry insights:** results arrive **~24 h** after setup, ranked by **impact**, with category and scope, and up to 30 days of exportable data. F&O rule examples:
  - *Detection of slow forms*
  - *Frequency of real-time integrations*
  - *General journal performance check*
  - *Custom batch jobs not implementing retries*
  - *Evaluate size of EventCUD table*

---

## 2. Code, scripts and commands

### 2.1 The UDE "hello runtime" — compile locally, run in the cloud

```xpp
internal final class MyRunnableClass
{
    public static void main(Args _args)
    {
        Info('Hello World from the Server Side');
    }
}
```

The model references only Application Platform and Application Foundation. Deploy it with *Deploy Models to Online Environment*, set a breakpoint on `Info`, and press **F5**. Then retarget the browser URL to a form:

```text
https://<environment>?prt=initial&debug=vs&activityid=<unchanged>&cmp=DAT&mi=SysUserSetup
```

### 2.2 Provision a developer-focused UDE (Windows PowerShell)

```powershell
Install-Module -Name Microsoft.PowerApps.Administration.PowerShell
Add-PowerAppsAccount -Endpoint prod

$jsonObject = @"
{
  "PostProvisioningPackages":
  [
    {
      "applicationUniqueName": "msdyn_FinanceAndOperationsProvisioningAppAnchor",
      "parameters": "DevToolsEnabled=true|DemoDataEnabled=true"
    }
  ]
}
"@ | ConvertFrom-Json

New-AdminPowerAppEnvironment -DisplayName "MyUniqueNameHere" -EnvironmentSku Sandbox `
    -Templates "D365_FinOps_Finance" -TemplateMetadata $jsonObject `
    -LocationName "Canada" -ProvisionDatabase
```

`DevToolsEnabled=true` is what makes it a **developer** environment. If you get `MacroRegionRequired`, switch to the *Provision New Environment* REST API and set `macroRegion`. Remove the environment with `Remove-AdminPowerAppEnvironment -EnvironmentName <Guid>`.

### 2.3 Copy an LCS environment into a UDE — transactionless

```powershell
$copyToRequest = [pscustomobject]@{
    SourceEnvironmentId = $SourceEnvironmentID
    TargetEnvironmentName = "Copied from source"
    CopyType = "FullCopy"                                   # "MinimalCopy" = customizations and schemas only
    SkipAuditData = $true
    ExecuteAdvancedCopyForFinanceAndOperations = $true      # transactionless; FullCopy only
}
Copy-PowerAppEnvironment -EnvironmentName $TargetEnvironmentID -CopyToRequestDefinition $copyToRequest
```

### 2.4 Deploy a unified package with the Power Platform CLI

```bash
pac auth create            # authenticate (interactive or service principal)
pac org select             # choose the target environment
pac package deploy --package .\MyUnifiedPackage.zip
```

```bash
pac tool xpp install --app-version 10.0.2588.0   # X++ compiler + PackagesLocalDirectory for the active environment
```

Pipeline order from Microsoft's nightly-build tutorial:

1. `NuGetCommand@2` (restore)
2. `VSBuild@1` (compile)
3. `NuGetToolInstaller@1` (NuGet **3.3.0**)
4. `XppCreatePackage@3` (LCS + unified package)
5. *(optional PowerShell: add Dataverse solutions)*
6. `ArchiveFiles@2` — `PowerPlatformPackageDeploy` needs a **.zip**
7. `PublishBuildArtifacts@1`

### 2.5 Uninstall a module — the package layout

```text
MyRemovalPackage.zip
└─ AOSService
   └─ Scripts
      └─ ModuleToRemove.txt      ← one module name per line, e.g.
                                    ContosoLegacyISV
                                    ContosoOldReports
```

### 2.6 Golden configuration and Tier 1 restore — SqlPackage

```console
REM export a prepared dev database to bacpac
SqlPackage.exe /a:export /ssn:localhost /sdn:AxDB_CopyForExport /tf:D:\Exportedbacpac\golden.bacpac /p:CommandTimeout=1200 /p:VerifyFullTextDocumentTypesSupported=false /SourceTrustServerCertificate:True

REM import a sandbox bacpac into a Tier 1 VM (target DB must NOT already exist)
SqlPackage.exe /a:import /sf:D:\Exportedbacpac\uat.bacpac /tsn:localhost /tdn:AxDB_fromUAT /p:CommandTimeout=1200
```

Before exporting from dev, the prep script:

- sets `SysGlobalConfiguration` `BACKENDDB = 'SQLAZURE'` and `TEMPTABLEINAXDB = 1`;
- drops Windows users and the tempDB-referencing procedures;
- purges `SysServerConfig`, sessions, printers and batch server tables.

---

## 3. Comparison Tables

### 3.1 Where each environment kind lives, and what you can do to it

| | Cloud-hosted (Tier 1) | Tier 2+ sandbox | Production | UDE | USE |
|---|---|---|---|---|---|
| Portal | LCS | LCS (or PPAC after migration) | LCS (or PPAC) | **PPAC** | **PPAC** |
| Hosted in | **Your** Azure subscription | Microsoft SaaS | Microsoft SaaS | Microsoft (Dataverse-hosted) | Microsoft (Dataverse-hosted) |
| RDP / SQL | Full / full | None / **JIT** | None / none | None (code runs in cloud) | None |
| Code arrives by | Apply updates or VS build | Apply updates (image) | **Promoted image** (Update environment) | VS deploy · `pac package deploy` | Unified package |
| Data arrives by | `SqlPackage` import of an exported bacpac | Refresh · Import · PITR | Refresh from sandbox · PITR | PPAC **copy** | PPAC copy (not from UDE) |
| Future | Being displaced; no PP integration; no Task recorder | Migratable to PPAC (preview) | Migrate **last** | Replacement for CHE | Unified sandbox |

### 3.2 LCS database movement vs PPAC copy

| | LCS Move database | PPAC Copy |
|---|---|---|
| Unit | F&O application + Financial Reporting DB | Whole environment: Dataverse **+** F&O |
| Flavours | Refresh · Export · Import · PITR | Everything · Customizations and schemas only · Transactionless · Skip audit |
| Dev targets | Export → bacpac → manual Tier 1 import | Direct copy into a UDE |
| Automation | Database Movement API (refresh, export) | Power Platform API / PowerShell (`Copy-PowerAppEnvironment`) |
| Watch-outs | Users disabled, batches withheld, endpoints and dual-write removed, blobs not copied | LCS-linked target copies Dataverse only; direction restrictions (UDE → USE ✗) |

### 3.3 Update paths compared

| | Legacy Microsoft-managed | Self-service (LCS) | PPAC / unified |
|---|---|---|---|
| Sandbox | Apply updates | Apply updates + **Update name** → image | `pac package deploy` / pipeline |
| Production | Asset library → **Release candidate** → Schedule | Sandbox history → **Mark as release candidate** → *Update environment* | `pac package deploy` to production (service principal automation) |
| Promotes | The package | The **whole image** (binary + AOT) | The unified package (X++ + Dataverse solutions) |

### 3.4 Where do I go to…?

| Task | Tool |
|---|---|
| Find whether a bug is fixed, and in which update | **Issue Search** (LCS) |
| Store a bacpac, a package, a GER configuration | **Asset library** (LCS) |
| Promote to production (LCS world) | Sandbox **History** → release candidate → production **Update environment** |
| Pause a service update | LCS **Project settings › Update settings** |
| Create a dev environment in 2026 | **PPAC** — UDE via PowerShell |
| Track go-live readiness, telemetry insights | **Implementation portal** |
| Change the go-live date shown in the portal | **LCS** Deploy milestone (syncs within a day) |

---

## 4. Exam Traps

> [!danger] "Release candidate" moved
> In self-service environments you mark an **update in the sandbox's environment history** as release candidate, then run **Update environment** on production. The *Asset library → Release candidate → Schedule* flow belongs to the older Microsoft-managed model.

> [!danger] One package, all modules
> Self-service updates **overwrite** what's installed. An AOT package missing an ISV model effectively uninstalls it — and **blocks promotion** to production. Ship one combined package; remove modules only with `ModuleToRemove.txt`.

> [!danger] Binary to dev/build last
> A build VM on a newer platform than UAT/production produces packages that can't be applied there.

> [!danger] Build VMs can't take AOT packages from LCS
> LCS only applies binary updates and data upgrade packages to a build environment.

> [!danger] Refresh side effects are exam gold
> After *production → sandbox*: users disabled except Admin, batch jobs **Withhold**, attachments not copied, SMTP and emails cleared, **dual-write unlinked**, **business-event endpoints removed**, **entity change tracking off**.

> [!danger] You can't export production
> Exports come from **sandboxes**. Production → dev data only flows through **PPAC copy** to a unified environment, or via a sandbox first.

> [!danger] Tenancy and geography
> A database refresh can't cross tenants (not even `.onmicrosoft.com` ones) and requires the same Azure geography unless Spartan-managed. A PPAC copy needs source and target in the same region.

> [!danger] Issue Search's "View changes" *(retired skill — low priority)*
> Reference only. Pasting it in creates an unsupported customization.

> [!danger] Pause means *one*
> Maximum **one** consecutive service update, four releases a year, minimum two taken. You can pause up to 4 h before downtime and cancel a pause up to 7 days before.

> [!danger] UDE facts that look like trivia but aren't
> - The PPAC UI can't create a **developer** sandbox — PowerShell with `DevToolsEnabled=true`.
> - UDE ↔ USE conversion is impossible.
> - Trial environments won't give you metadata.
> - **Detach All**, not Stop.
> - Unit tests must be **deployed** before they run.

> [!danger] The LCS freeze has exceptions
> New F&O, SCM and Project Operations customers can't create LCS projects since 16 Feb 2026 — but **on-premises**, **Commerce**, **AX 2012 upgrade** and tenant-to-tenant migration projects still can.

> [!danger] Migration is a one-way door
> LCS → PPAC migration is per environment and irreversible. The LCS slot isn't returned. Cloud-hosted dev environments and Commerce environments are *not* supported during preview.

> [!danger] Implementation portal fields
> Go-live date, LCS ID and Tenant ID are **read-only** there. The go-live date is changed in the LCS **Deploy** milestone.

> [!danger] Operations user ≠ environment manager
> *Operations user* sees only Asset library, System diagnostics, Issue search, Cloud-powered support, Updates and Cloud-hosted environments. **Environment manager** can *manage* cloud-hosted environments. Only **Project owner** can delete the project.

---

## 5. Question Bank

> [!info] How to use this bank
> **10 Easy · 10 Medium · 10 Hard** — multiple choice, *choose two/three*, goal series, ordering, activities and mini-projects. Answers are folded; commit first. Sourced from the docs cited in this note and MS Learn knowledge-check formats.
>
> Score: Easy `__/10` · Medium `__/10` · Hard `__/10`

### 5.1 Easy — recall

> [!question] E01 · Which LCS project role can manage cloud-hosted environments but **can't** delete the project?
> - A. Project owner
> - B. Environment manager
> - C. Project team member
> - D. Operations user
>
> > [!success]- Answer
> > **B.** Project owner can also delete the project. A team member has all tools *except* managing cloud-hosted environments. An Operations user sees a fixed subset of tools.

> [!question] E02 · In Issue Search, which query finds issues touching the `Save` method of the `Tax` class? *(retired skill — low priority)*
> - A. `Classes.Tax.Save`
> - B. `$\Classes\Tax#Save`
> - C. `type:class name:Tax code:"Save"`
> - D. `KB:Tax#Save`
>
> > [!success]- Answer
> > **B.** Issue Search uses `$\ObjectType\Object#Method`. Option C is Visual Studio *Metadata search* syntax ([[MB-500 M01 Architecture and Ecosystem|M01]] E09) — a deliberate crossover distractor.

> [!question] E03 · An Issue Search result is shown in **brown**. What does it offer? *(retired skill — low priority)*
> - A. A downloadable hotfix
> - B. A workaround (mitigation)
> - C. A planned release date
> - D. A "by design" explanation
>
> > [!success]- Answer
> > **B.** Green = resolved (hotfix), red = open (for regulatory features, a planned date), brown = workaround, gray = postponed / by design / not reproducible / won't fix.

> [!question] E04 · You upload a file to the Asset library. Who can see it initially?
> - A. Everyone in the project
> - B. Everyone in the tenant
> - C. Only you — scope **Me**
> - D. All LCS users — scope Global
>
> > [!success]- Answer
> > **C.** Uploads start at **Me**. Organization scope requires a tenant admin to promote it. Global is Microsoft-only.

> [!question] E05 · Which Asset library type holds `.bacpac` files for Tier 2–5 import and export?
> - A. Data package
> - B. Model
> - C. Database backup
> - D. Software deployable package
>
> > [!success]- Answer
> > **C.**

> [!question] E06 · How many consecutive One Version service updates can you pause?
> - A. None
> - B. One
> - C. Two
> - D. Three
>
> > [!success]- Answer
> > **B.** One — reduced from three on 19 Feb 2024. There are four releases a year (Feb, Apr, Jul, Oct), and you must take at least two.

> [!question] E07 · After refreshing production into a sandbox, what status do all batch jobs have?
> - A. Waiting
> - B. Withhold
> - C. Ended
> - D. Canceled
>
> > [!success]- Answer
> > **B.** You re-enable the ones you want by setting them to *Waiting*.

> [!question] E08 · Where do you provision a Unified Developer Environment?
> - A. LCS › Cloud-hosted environments
> - B. The Power Platform admin center (template + PowerShell)
> - C. The Implementation portal
> - D. Azure portal › Virtual machines
>
> > [!success]- Answer
> > **B.** UDEs are Dataverse-hosted F&O environments with `DevToolsEnabled=true`.

> [!example] E09 · Activity — Issue Search hunt (≈15 min, any LCS project) *(retired skill — low priority)*
> Run and record the status colour and version for:
> 1. A **KB number** from a recent quality update
> 2. An **AOT-path** query against a class you've extended in real life (e.g. `$\Classes\SalesFormLetter`)
> 3. A **keyword** query using `AND`
> 4. A **regulatory feature** for South Africa
>
> > [!success]- Checkpoints
> > - For any *Resolved* hit, open **View changes** but **don't** copy it. Note which *service or quality update* contains the fix — since 8.1 that's how you get it.
> > - For a regulatory *Open* result, record the **planned release date**.
> > - Filter by your application version and sort by date descending.

> [!example] E10 · Activity — Asset library tour (≈15 min)
> 1. **Import** an asset from the Shared asset library into your project library. Note its status.
> 2. **Copy** the same asset. Note its status.
> 3. Upload a small test file. Note its scope.
> 4. Open the *Software deployable package* tab and read the **validation** state of your latest package.
>
> > [!success]- Checkpoints
> > - Import → **Published** (not editable).
> > - Copy → **Draft** (editable).
> > - Upload → scope **Me**.
> > - A package is *Not Validated* until LCS validates it (format, platform version, package type) and can't be applied before then.
> > - *Save to my library* pushes an edited asset back to the Shared library at scope Me.

### 5.2 Medium — apply

> [!question] MD01 · Your team applied the latest Microsoft binary update to the **build VM** first. Since then, AOT packages from that build fail to apply to UAT. Why?
> - A. UAT needs a merged package
> - B. The build VM's platform is now newer than the target; dev/build must be ≤ the target version
> - C. The package lacks `ModuleToRemove.txt`
> - D. UAT is paused for service updates
>
> > [!success]- Answer
> > **B.** Apply binaries to sandbox and production first, and to dev/build **last**.

> [!question] MD02 · You must apply a Microsoft binary update **and** your AOT package to UAT with minimum downtime. What do you do?
> - A. Apply them back-to-back in one maintenance window
> - B. **Merge** them in the Asset library into one package and apply it once
> - C. Apply the AOT package only; binaries arrive automatically
> - D. Use a service request
>
> > [!success]- Answer
> > **B.** One package ≈ 5 h downtime; a merged package (one of each type) halves the total. Service requests are deprecated.

> [!question] MD03 · In a **self-service** project, which sequence promotes a validated change to production?
> - A. Asset library › select package › Release candidate › production Apply updates
> - B. Sandbox *History › Environment changes* › select update › **Mark as release candidate** → production *Maintain › Update environment* › choose sandbox and update › Downtime start › **Schedule**
> - C. Production › Move database › Refresh from sandbox
> - D. Submit a *Sandbox to Production* service request
>
> > [!success]- Answer
> > **B.** A is the legacy Microsoft-managed flow. C moves data, not code. D is deprecated and only applied to Microsoft-managed environments.

> [!question] MD04 · The customer dropped an ISV solution. What's the supported way to remove it from sandbox **and** production?
> - A. Build a new AOT package without the ISV module and apply it to both
> - B. Put `ModuleToRemove.txt` (with the module name) in `package\AOSService\Scripts` of a valid package, after removing references to it
> - C. Delete the module folder in `PackagesLocalDirectory` on the AOS
> - D. Raise a support ticket
>
> > [!success]- Answer
> > **B.** Option A works in a sandbox with a warning, but **blocks promotion** of that image to production.

> [!question] MD05 · Golden configuration promotion — which statement is **false**?
> - A. The dev database must use `SQL_Latin1_General_CP1_CI_AS` collation
> - B. Document attachments in blob storage are copied from UAT to production during the final refresh
> - C. The dev environment's application version must equal the target's; its platform must be ≤ the target's
> - D. Every refresh resets the point-in-time-restore chain
>
> > [!success]- Answer
> > **B** is false. Blob-stored attachments and custom Office templates **aren't** copied; import them into production directly if go-live needs them.

> [!question] MD06 · After a production → UAT refresh, an Azure-hosted consumer stops receiving `SalesInvoicePosted` events, and dual-write in UAT shows nothing. **Which two** refresh behaviours explain it? *(Choose two.)*
> - A. Business-event and data-event endpoints are removed
> - B. The UAT database is left read-only
> - C. The dual-write configuration is removed; the link must be re-established
> - D. Business events are unsupported in sandboxes
>
> > [!success]- Answer
> > **A and C.** Entity change tracking is also disabled, which is worth remembering for Synapse and DMF. → [[MB-500 M01 Architecture and Ecosystem|M01]] business events

> [!question] MD07 · In a UDE you want to push just the changes since your last deployment and **skip** database sync to save time. Which route?
> - A. *Deploy › Deploy models…* with sync unticked
> - B. Right-click the project › **Deploy model for project**
> - C. *Synchronize database…*
> - D. A full *Build models* with deploy enabled
>
> > [!success]- Answer
> > **B.** It deploys the delta and never syncs. A deploys *full* models. C deploys nothing. D is a full build.

> [!question] MD08 · Every time you stop debugging in your UDE, the next F5 is painfully slow. What's wrong?
> - A. Symbols aren't cached
> - B. You're using **Stop Debugging**, which restarts the runtime — use **Detach All**
> - C. The environment is in admin mode
> - D. Cross-reference DB is on LocalDB
>
> > [!success]- Answer
> > **B.**

> [!example] MD09 · Activity — Stand up a UDE end to end (≈2–3 h, needs licence or PP admin role, ≥1 GB capacity)
> 1. Provision with the §2.2 script (`DevToolsEnabled=true`) from **Windows PowerShell**.
> 2. Visual Studio 2022 → *Tools › Connect to Dataverse* → let auto-setup download and configure metadata.
> 3. Create model `MyTestModel` (new package; references Application Platform + Foundation). Add the runnable class from §2.1.
> 4. Deploy with *Deploy Models to Online Environment*. Set a breakpoint, press **F5**, then retarget the URL to `mi=SysUserSetup`.
> 5. Break something on purpose (e.g. a table with a bad index), deploy with sync, and retrieve `operationlogs.zip` from the **Package Manager App**.
>
> > [!success]- Checkpoints
> > - The metadata download lands in `%LOCALAPPDATA%\Microsoft\Dynamics365\<version>` (four files).
> > - Can't see *Configure Metadata*? Open *Infolog* and retry.
> > - Detach with **Detach All**.
> > - Your support bundle: correlation ID (output pane) + machine name + timestamp.

> [!example] MD10 · Activity — Bring realistic data to your dev box, two ways (≈1 h of work plus runtime)
> - **Path A (LCS):** UAT *Move database › Export* → bacpac in *Database backups* → download → `SqlPackage /a:import` into a **new** DB name on a Tier 1 VM → point the AOS at it.
> - **Path B (PPAC):** Copy an LCS sandbox (or production) into your UDE with **Everything + Transactionless**.
> - Compare them: time taken, data present, what got scrubbed.
>
> > [!success]- Checkpoints
> > - Path A caps at **50 GB** (truncate `*staging` tables, run cleanup routines). The export can be **cancelled**. It excludes `DatabaseLog`, batch history and attachments.
> > - Path B truncates F&O transaction tables. If the target is still **LCS-linked**, only Dataverse data arrives.
> > - LCS **cloud-hosted → unified** isn't supported, so Path B can't start from a CHE.

### 5.3 Hard — analyse, design, build

> [!question] H01 · **Which three** statements about self-service production updates are true? *(Choose three.)*
> - A. Production receives the sandbox image — Microsoft binary **and** customer AOT package together
> - B. You can promote just the Microsoft binary and leave the AOT package behind
> - C. No lead time is required when scheduling
> - D. An update with a **lower** application version than production is rejected
> - E. A failed update leaves production failed until Microsoft intervenes
> - F. A service request is required
>
> > [!success]- Answer
> > **A, C and D.**
> > - B: they can't be separated.
> > - E: rollback is automatic (very large DBs may pause in a failed state first).
> > - F: service requests are deprecated.

> [!question] H02 · Goal series — answer **Yes/No** for each.
> **Goal:** a developer environment containing production's configuration and master data, to reproduce a setup bug, using minimal storage.
> - **S1.** Export the production database from LCS to the Asset library, then import it into a Tier 1 VM.
> - **S2.** In PPAC, copy the LCS **production** environment into a UDE with **Everything + Transactionless**.
> - **S3.** In PPAC, copy an LCS **cloud-hosted** environment that holds a recent production restore into a UDE.
>
> > [!success]- Answers
> > - **S1 — No.** Export is sandbox-only.
> > - **S2 — Yes.** LCS production → UDE is supported, and transactionless trims transaction tables.
> > - **S3 — No.** LCS cloud-hosted → any unified environment isn't supported.

> [!question] H03 · Ordering — put the golden-configuration journey in order.
> - Upload the bacpac to *Database backups*
> - Refresh database: UAT → production
> - Run the prep script (`SQLAZURE`, drop Windows users, purge server/batch config)
> - Back up the dev DB and restore it as `AxDB_CopyForExport`
> - Migrate master data with data entities in UAT
> - `SqlPackage /a:export` to bacpac
> - **Import database** into UAT
> - Sign off; reconfigure batch groups, SMTP, Entity store; set chosen batch jobs to *Waiting*; enable users
>
> > [!success]- Answer
> > 1. Back up and restore as copy
> > 2. Prep script
> > 3. `SqlPackage` export
> > 4. Upload to Asset library
> > 5. Import into UAT
> > 6. Master data migration
> > 7. Refresh UAT → production
> > 8. Sign off and reconfigure
> >
> > Rehearse cutover **more than once** to learn the real timings.

> [!question] H04 · `ModuleToRemove.txt` fails validation for `ContosoISV`. Your own model `ContosoExt` still references it, and `ContosoISV` is also inside the package you're installing. What must you do? *(Choose all that apply.)*
> - A. Remove the reference from `ContosoExt`, then build and deploy `ContosoExt`
> - B. Strip `ContosoISV`'s own references: leave a single empty class and a reference to Application Platform only
> - C. Exclude `ContosoISV` from the deployable package that carries `ModuleToRemove.txt`
> - D. Add `ApplicationSuite` to `ModuleToRemove.txt` as well
>
> > [!success]- Answer
> > **A, B and C.** You can never remove a Microsoft module (D). Verify in a sandbox before production.

> [!question] H05 · A partner wants to "convert our UDE into the UAT sandbox" and "copy the UDE's data into it". **Which two** statements are correct? *(Choose two.)*
> - A. UDE ↔ USE conversion isn't possible; provision a USE
> - B. PPAC can copy UDE → USE
> - C. Code reaches the USE through a unified package (`pac package deploy` / pipeline)
> - D. The UDE can be switched to Sandbox type in PPAC settings
>
> > [!success]- Answer
> > **A and C.** UDE → USE copy isn't supported (B). Get data from production or another sandbox instead.

> [!question] H06 · A *production → UAT* refresh is refused or fails. **Which four** are valid causes? *(Choose four.)*
> - A. The UAT admin account belongs to a different tenant
> - B. The environments are in different Azure geographies (not Spartan-managed)
> - C. Production runs a newer application version than UAT
> - D. UAT carries a custom **unique index** that production data violates
> - E. UAT has *more* database capacity than production
> - F. Production is on the default service-update window
>
> > [!success]- Answer
> > **A, B, C and D.** For E, the requirement is the reverse: the *source* allocated capacity must be **below** the target's maximum, so more capacity on UAT is fine. For D, the refresh auto-rolls back via PITR — remove the customization first.

> [!question] H07 · Your go-live readiness review sits in **Mitigation** and the production slot isn't deployable. The PM also wants the portal's go-live date moved. What's true? *(Choose two.)*
> - A. FastTrack is waiting for you to confirm critical risks are addressed; at **Complete**, Microsoft switches on the production slot in LCS
> - B. Edit the go-live date on the portal's Summary tab
> - C. Change the go-live date in the LCS **Deploy** methodology milestone; it syncs within a day
> - D. You can deploy production in parallel while the review is in Mitigation
>
> > [!success]- Answer
> > **A and C.**

> [!example] H08 · Mini-project — LCS → PPAC migration runbook (≈2 h, design only)
> **Scenario:** an existing customer has one production, two Tier 2 sandboxes and four cloud-hosted dev VMs in LCS. No Commerce. Today is 28 Sep 2026.
> **Deliverable:** a runbook covering sequence, prerequisites, downtime, ALM cutover, validation and a no-rollback risk statement.
>
> > [!success]- Marking rubric
> > - [ ] **Dev first:** replace CHEs with **UDEs** — CHE migration isn't supported
> > - [ ] **Pipelines ready:** Azure Pipelines producing **unified packages** plus `pac package deploy`, running in parallel with LCS
> > - [ ] **Prerequisites per environment:** status *Deployed*; linked to a Power Platform environment; storage capacity deficit resolved; the initiator is **admin of the linked PP environment**
> > - [ ] **Downtime:** ~**15 min per AOS** instance, with extra buffer
> > - [ ] **Order:** least-critical sandbox → validate (sign-in, ops, code deploy, integrations, add-ins, a **PPAC copy**) → other sandbox → **production last**, not during preview
> > - [ ] **One-way:** LCS becomes **read-only** for migrated environments; the **slot isn't returned**; capacity model applies afterwards
> > - [ ] **ALM cutover:** after migrating a sandbox, LCS promotion no longer manages it — switch release flow at the same moment
> > - [ ] Dual-write **not** required to migrate

> [!example] H09 · Mini-project — dual-format build and release pipeline (≈3–4 h, Azure DevOps)
> **Build:** NuGet restore (compiler + references from the LCS Shared asset library → Azure Artifacts), `VSBuild`, `NuGetToolInstaller` pinned to **3.3.0**, `XppCreatePackage@3` emitting **both** LCS and unified packages, ISV licence task, optional Dataverse solutions, `ArchiveFiles`, publish.
> **Release:** deploy the unified package to a UDE or USE with the Power Platform Build Tools; keep the LCS package for LCS-managed sandboxes.
>
> > [!success]- Checkpoints
> > - `packages.config` versions must match the `PlatformVersion` / `ApplicationVersion` pipeline variables. Bump both on every quality update.
> > - Model **descriptor files must be checked in** under the metadata folder.
> > - Error *"fnomoduledefinition.json file not found"* → the licence task isn't pointing at the unified package folder.
> > - Duplicate-module errors → only **one version per module** in a package.
> > - `PowerPlatformPackageDeploy` needs a **.zip**, not a folder.

> [!example] H10 · Mini-project — a six-month One Version release calendar (≈1–2 h)
> **Scenario:** month-end close runs in the last 3 business days of each month. The customer releases custom code fortnightly. Next service update in October.
> **Deliverable:** a calendar plus a policy note for update settings, the default sandbox, regression testing, pause use, and how custom releases interleave with service updates.
>
> > [!success]- Marking rubric
> > - [ ] Update settings: production cadence (time zone ET/HKT/GMT, day, slot); a **default sandbox** chosen; the 6-month **update calendar** exported
> > - [ ] Two auto-update windows **four weeks apart** (10.0.39+) — pick the one clear of month-end
> > - [ ] Regression on UAT inside the sandbox-first window (RSAT → [[MB-500 M12 Unit Testing|M12]])
> > - [ ] Pause policy: **one** consecutive update max; pause ≥ **4 h** before downtime; cancel ≥ **7 days** before; default-sandbox pause cascades
> > - [ ] Custom releases: each image = binary + AOT, so re-validate custom code **on the new binary** before promoting
> > - [ ] Build agents move to the new binary **after** sandbox and production
> > - [ ] The 5-day notification email is a trigger in the calendar, not a surprise

---

## 6. Links

- **Index:** [[MB-500 Master Index]] · **Previous:** [[MB-500 M01 Architecture and Ecosystem|M01]] · **Next:** [[MB-500 M03 Visual Studio Tooling|M03 · Visual Studio Tooling]]
- **Hubs:** [[Deployable Packages]] · [[Data Entities]] · [[Business Events]]
- **Forward links:** [[MB-500 M04 Source Control and CI-CD|M04]] (pipelines, branching) · [[MB-500 M12 Unit Testing|M12]] (SysTest, RSAT, Task recorder) · [[MB-500 M22 Performance Diagnostics and Tuning|M22]] (monitoring, Trace Parser)

**Sources (MS Learn, retrieved 28 Sep 2026):**
[Perform support tasks](https://learn.microsoft.com/training/modules/manage-lifecycle-services-finance-operations/02-support) ·
[Provision and manage environments](https://learn.microsoft.com/training/modules/manage-lifecycle-services-finance-operations/03-environments) ·
[Manage asset libraries](https://learn.microsoft.com/training/modules/manage-lifecycle-services-finance-operations/04-asset-library) ·
[Asset library in LCS](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/lifecycle-services/asset-library) ·
[Issue search in LCS](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/lifecycle-services/issue-search-lcs) ·
[Configure LCS security](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/lifecycle-services/configure-lcs-security) ·
[Apply updates to cloud environments](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/deployment/apply-deployable-package-system) ·
[Update an environment (self-service)](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/deployment/updateenvironment-newinfrastructure) ·
[Uninstall a package](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/deployment/uninstall-deployable-package) ·
[Database movement operations](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/database/dbmovement-operations) ·
[Refresh database](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/database/database-refresh) ·
[Export a database](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/database/export-database) ·
[Golden configuration promotion](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/database/dbmovement-scenario-goldenconfig) ·
[Pause service updates](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/lifecycle-services/pause-service-updates) ·
[Configure service updates](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/lifecycle-services/configure-service-updates) ·
[One Version FAQ](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/get-started/one-version) ·
[One Version overview](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/lifecycle-services/oneversion-overview) ·
[Removed or deprecated platform features](https://learn.microsoft.com/dynamics365/fin-ops-core/fin-ops/get-started/removed-deprecated-features-platform-updates) ·
[LCS project creation freeze](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/lifecycle-services/lcs-project-creation-freeze) ·
[Migrate LCS environments to PPAC (preview)](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/lifecycle-services/migrate-lifecycle-services-environments-power-platform-admin-center) ·
[BPM in LCS](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/lifecycle-services/bpm-overview) ·
[Administration for partners and SIs](https://learn.microsoft.com/power-platform/admin/unified-experience/partners-systems-implementers) ·
[Provision with an ERP-based template](https://learn.microsoft.com/power-platform/admin/unified-experience/tutorial-deploy-new-environment-with-erp-template) ·
[Copy an LCS environment to a unified environment](https://learn.microsoft.com/power-platform/admin/unified-experience/tutorial-copy-lifecycle-services-environment-unified-environment) ·
[Install and configure development tools](https://learn.microsoft.com/power-platform/developer/unified-experience/finance-operations-install-config-tools) ·
[Write, deploy, and debug X++ code](https://learn.microsoft.com/power-platform/developer/unified-experience/finance-operations-debug) ·
[UDE FAQ](https://learn.microsoft.com/power-platform/developer/unified-experience/finance-operations-faq) ·
[Inner-loop workflow](https://learn.microsoft.com/power-platform/developer/unified-experience/finance-operations-innerloop) ·
[Continuous integration and deployment (UDE)](https://learn.microsoft.com/power-platform/developer/unified-experience/finance-operations-pipelines) ·
[Nightly build pipeline tutorial](https://learn.microsoft.com/power-platform/admin/unified-experience/tutorial-build-pipeline-azure-devops) ·
[pac tool reference](https://learn.microsoft.com/power-platform/developer/cli/reference/tool) ·
[Implementation Portal overview](https://learn.microsoft.com/dynamics365/guidance/implementation-portal/overview) ·
[Manage projects](https://learn.microsoft.com/dynamics365/guidance/implementation-portal/manage-projects) ·
[Conduct project reviews](https://learn.microsoft.com/dynamics365/guidance/implementation-portal/conduct-project-reviews) ·
[Telemetry insights](https://learn.microsoft.com/dynamics365/guidance/implementation-portal/telemetry-insights) ·
[Success by Design](https://learn.microsoft.com/dynamics365/guidance/implementation-guide/success-by-design)
