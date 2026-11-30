---
title: MB-500 Master Index
aliases:
  - MB-500
  - MB-500 Syllabus
tags:
  - mb500
  - mb500/index
  - d365fo
  - certification
exam: MB-500
exam_title: "Microsoft Dynamics 365: Finance and Operations Apps Developer"
credential: "Microsoft Certified: Dynamics 365: Finance and Operations Apps Developer Associate"
skills_measured_as_of: 2026-12-18
previous_outline: 2026-01-30
retrieved: 2026-11-30
pass_score: 700
renewal: "12 months, free online assessment"
source: https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/mb-500
---

# MB-500 Master Index

> The map before the territory: seven domains, twenty-two modules, one line at 700.

> [!info] Source and currency
> Pulled live from the MS Learn study guide: **Skills measured as of 18 December 2026**. Retrieved 30 Nov 2026. The guide shows two versions — which one you get depends on the date you sit the exam; any sitting from 18 Dec 2026 uses this one.
> **D1 and D2 are rebased** on the new outline (30 Nov 2026). **D3–D7 still list the 30 Jan 2026 bullets** and will be rebased as each module is built — see the warning above D3.
> The English exam updates first; localized versions follow about eight weeks later. Questions target GA features, but commonly used Preview features can appear.

## Domain weightings

| #   | Domain                                      | Weight | Midpoint | Study share* | Modules | 18 Dec 2026 change log                                      |
| --- | ------------------------------------------- | ------ | -------- | ------------ | ------- | ----------------------------------------------------------- |
| D1  | Plan the architecture and solution design   | 10–15% | 12.5     | 12.8%        | M01–M02 | % **increased** · major components **Major** (AI tools added) |
| D2  | Apply developer tools                       | 10–15% | 12.5     | 12.8%        | M03–M04 | % **increased** · source control **Major** (GitHub added)   |
| D3  | Design and develop AOT elements             | 10–15% | 12.5     | 12.8%        | M05–M07 | % **decreased** · UI elements **Major** · classes **removed** |
| D4  | Develop and test code                       | 20–25% | 22.5     | 23.1%        | M08–M12 | % unchanged · X++, OO code, frameworks **Major**            |
| D5  | Implement reporting                         | 5–10%  | 7.5      | 7.7%         | M13–M15 | % **decreased** · reports **Major** · workspaces **removed** |
| D6  | Integrate and manage data solutions         | 15–20% | 17.5     | 17.9%        | M16–M19 | % unchanged · Minor                                         |
| D7  | Implement security and optimize performance | 10–15% | 12.5     | 12.8%        | M20–M22 | % unchanged · fundamentals **Major**                        |

\*Study share = domain midpoint ÷ 97.5 (sum of midpoints), rounded. **D4 + D6 carry 35–45% of the exam** and are still where the hours go; every other domain is 5–15%. Weights before 18 Dec 2026: D1 5–10, D2 5–10, D3 15–20, D4 20–25, D5 10–15, D6 15–20, D7 10–15.

---

## Syllabus → modules

Each checkbox is a verbatim skills-measured bullet. Tick it when the module note is built and you can defend it without notes.

### D1 · Plan the architecture and solution design (10–15%)
#mb500/d1

- [[MB-500 M01 Architecture and Ecosystem|M01 · Architecture and Ecosystem]] — *Plan for the major components of finance and operations apps* · **Major**
  - [x] Differentiate between the cloud and on-premises versions of finance and operations apps
  - [ ] **New:** Differentiate AI development tools used to extend finance and operations apps → M01 §1.6, questions N01–N09
  - ~~Extend the functionality of finance and operations apps into the Microsoft ecosystem~~ — retired 18 Dec 2026; still tested through D6
  - Anchors: [Explore the ecosystem and main components](https://learn.microsoft.com/training/modules/explore-ecosystem-main-components-finance-operations/) · [Explore the technical architecture](https://learn.microsoft.com/training/modules/explore-technical-architecture-finance-operations/) · [Extend Copilot capabilities](https://learn.microsoft.com/training/modules/explore-ecosystem-main-components-finance-operations/extend-copilot) · [AI tools with F&O business logic](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/copilot/copilot-ai-plugins) · [Client plugins](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/copilot/copilot-client-plugins) · [ERP MCP server](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/copilot/copilot-mcp)
- [[MB-500 M02 ALM and Environment Management|M02 · ALM and Environment Management]] — *Implement application lifecycle management (ALM)* · Minor
  - [x] Manage environments by using Lifecycle Services tools and components
  - [x] Perform activities that require asset libraries
  - [x] Manage package deployments between environments
  - [x] Manage UDE developer environments in Power Platform admin center
  - [x] Manage environments by using the Implementation Portal
  - ~~Research and resolve issues by using Issue Search~~ — retired 18 Dec 2026
  - Anchors: [Manage implementations by using LCS](https://learn.microsoft.com/training/modules/manage-lifecycle-services-finance-operations/) · [Implement ALM](https://learn.microsoft.com/training/modules/application-lifecycle-finance-operations/) · [UDE overview](https://learn.microsoft.com/power-platform/developer/unified-experience/finance-operations-dev-overview) · [Implementation Portal projects](https://learn.microsoft.com/dynamics365/guidance/implementation-portal/manage-projects)

### D2 · Apply developer tools (10–15%)
#mb500/d2

- [[MB-500 M03 Visual Studio Tooling|M03 · Visual Studio Tooling]] — *Customize finance and operations apps by using Visual Studio* · Minor
  - [ ] Create and manage extension models
  - [ ] Manage metadata by using Application Explorer
  - [ ] Synchronize **and troubleshoot** data dictionary changes with the application database → M03 §1.6 drill, questions T01–T05
  - [ ] Create elements by using element designers
  - [ ] Perform debugging activities
  - Anchors: [Start developing by using Visual Studio](https://learn.microsoft.com/training/modules/customize-visual-studio-finance-operations/) · [Set up the developer environment](https://learn.microsoft.com/training/modules/finance-operations-developer-environment/) · [Typical database synchronization issues](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/deployment/deployable-package-troubleshooting)
- [[MB-500 M04 Source Control and CI-CD|M04 · Source Control and CI/CD]] — *Manage source code and artifacts by using Microsoft Azure DevOps **and GitHub** version control* · **Major**
  - [ ] Create, check out, review, and check in code
  - [ ] Maintain project artifacts
  - [ ] Compare code and resolve version conflicts
  - GitHub coverage → M04 §1.10, questions G01–G07
  - ~~Branch and merge code~~ · ~~Choose a version control system~~ · ~~Implement CI/CD~~ — retired 18 Dec 2026; kept in M04 as background
  - Anchors: [Manage source code by using version control](https://learn.microsoft.com/training/modules/manage-source-code-version-control-finance-operations/) · [Get started with source control](https://learn.microsoft.com/training/modules/get-started-source-control-finance-operations/) · [X++ in Git](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/git-intro)

> [!warning] D3–D7 below still show the 30 Jan 2026 bullets
> They'll be rebased as each module is built. The big moves in the 18 Dec 2026 outline:
> - **D3 (10–15%, down):** *Create classes and extend AOT elements* is removed — classes, event handlers and attributes move into D4. *Create and extend UI elements* (Major) adds **custom controls and style sheets** and **operational workspaces**.
> - **D4 (20–25%):** X++ code adds **transaction scope with exception handling** and **assess extensibility and apply design patterns**; OO code takes in classes, CoC, event handlers and delegates; frameworks add the **batch framework** and take QueryBuilder; there's a **Perform testing** group.
> - **D5 (5–10%, down):** the workspaces objective is removed; reports list tool choice, **SSRS** and **Excel** (Power BI and Electronic reporting aren't listed).
> - **D6 (15–20%):** Electronic reporting integrations and business events aren't listed.
> - **D7 (10–15%):** variable scope and concurrency drop from the fundamentals; batch drops from the optimize list.

### D3 · Design and develop AOT elements (15–20%)
#mb500/d3

- [[MB-500 M05 Forms Menus and Labels|M05 · Forms, Menus and Labels]]
  - [ ] Create and extend forms
  - [ ] Create and extend menus and menu items
  - [ ] Create and use label files
  - Anchors: [Build forms and optimize form performance](https://learn.microsoft.com/training/modules/build-forms-optimize-finance-operations/) · [Extend elements](https://learn.microsoft.com/training/modules/extend-elements-finance-operations/)
- [[MB-500 M06 Data Model and Entities|M06 · Data Model and Entities]]
  - [ ] Create and extend tables
  - [ ] Create and extend views, queries, and maps
  - [ ] Create and extend data entities
  - Anchors: [Build EDTs and enums](https://learn.microsoft.com/training/modules/build-edt-enums-finance-operations/) · [Build data models](https://learn.microsoft.com/training/modules/build-tables-finance-operations/) · [Develop an entity](https://learn.microsoft.com/training/modules/integration-concepts-finance-operations/2-entity)
- [[MB-500 M07 Classes and AOT Extensions|M07 · Classes and AOT Extensions]]
  - [ ] Create and extend classes
  - [ ] Add event handler methods to a class
  - [ ] Add attributes or modifiers to a class
  - Anchors: [Create classes](https://learn.microsoft.com/training/modules/create-classes-finance-operations/) · [Work with class extensions](https://learn.microsoft.com/training/modules/class-extensions-finance-operations/)

### D4 · Develop and test code (20–25%)
#mb500/d4

- [[MB-500 M08 X++ Language Core|M08 · X++ Language Core]]
  - [ ] Implement common structured programming constructs of X++
  - [ ] Create, read, update, and delete (CRUD) data
  - [ ] Implement global functions in X++
  - [ ] Resolve best practice warnings
  - Anchors: [Get started with X++](https://learn.microsoft.com/training/modules/get-started-xpp-finance-operations/)
- [[MB-500 M09 Object-Oriented X++ and Query Objects|M09 · Object-Oriented X++ and Query Objects]]
  - [ ] Implement variable scoping
  - [ ] Implement inheritance and abstraction concept
  - [ ] Implement query objects and the QueryBuilder class
  - [ ] Implement attribute classes
  - Anchors: [Develop object-oriented code](https://learn.microsoft.com/training/modules/develop-object-oriented-code-finance-operations/) · [Query objects and QueryBuilder](https://learn.microsoft.com/training/modules/build-reports-finance-operations/query-objects-query-builder)
- [[MB-500 M10 Chain of Command and Events|M10 · Chain of Command and Events]]
  - [ ] Implement Chain of Command (CoC)
  - [ ] Assess the extensibility of code and avoid breaking changes
  - [ ] Implement event handler classes and delegates
  - Anchors: [Work with class extensions](https://learn.microsoft.com/training/modules/class-extensions-finance-operations/) · [Pre- and post-event handlers](https://learn.microsoft.com/training/modules/explore-extensions-framework-finance-operations/pre-event-post-event-handlers) · [Implement delegates](https://learn.microsoft.com/training/modules/extend-elements-finance-operations/delegates)
- [[MB-500 M11 Application Frameworks|M11 · Application Frameworks — SysOperation, Workflow, SysExtension]]
  - [ ] Implement the SysOperation framework
  - [ ] Implement the workflow framework
  - [ ] Implement the SysExtensionSerializer framework
  - Anchors: [Explore the extension framework](https://learn.microsoft.com/training/modules/explore-extensions-framework-finance-operations/) · [Implement the workflow framework](https://learn.microsoft.com/training/modules/explore-extensions-framework-finance-operations/workflow-framework)
- [[MB-500 M12 Unit Testing|M12 · Unit Testing — SysTest and Task Recorder]]
  - [ ] Create unit tests by using the SysTest framework and Task recorder
  - [ ] Run unit tests in Test Explorer
  - Anchors: [Explore the test framework and tools](https://learn.microsoft.com/training/modules/explore-test-framework-tools-finance-operations/)

### D5 · Implement reporting (10–15%)
#mb500/d5

- [[MB-500 M13 Reporting Architecture and Datastores|M13 · Reporting Architecture and Datastores]]
  - [ ] Create and modify report data sources and supporting classes
  - [ ] Implement reporting security requirements
  - [ ] Differentiate among reporting datastores
  - Anchors: [Explore reporting tools](https://learn.microsoft.com/training/modules/explore-reporting-tools-finance-operations/)
- [[MB-500 M14 Report Development|M14 · Report Development — SSRS, Power BI, Excel, ER]]
  - [ ] Determine when to use a specific reporting tool or platform
  - [ ] Create, modify, and deploy reports in finance and operations apps by using SSRS
  - [ ] Create and modify finance and operations apps reports by using Power BI
  - [ ] Create and modify finance and operations apps reports by using Microsoft Excel
  - [ ] Create and modify finance and operations apps reports by using Electronic reporting
  - Anchors: [Build reports](https://learn.microsoft.com/training/modules/build-reports-finance-operations/)
- [[MB-500 M15 Workspaces and KPIs|M15 · Workspaces and KPIs]]
  - [ ] Design and implement key performance indicators (KPIs)
  - [ ] Create drill-through workspace elements
  - [ ] Implement Power BI visualizations
  - Anchors: [Build workspaces](https://learn.microsoft.com/training/modules/build-workspaces-finance-operations/)

### D6 · Integrate and manage data solutions (15–20%)
#mb500/d6

- [[MB-500 M16 Integration Patterns|M16 · Integration Patterns]]
  - [ ] Contrast data integration patterns
  - [ ] Select an appropriate data integration API
  - [ ] Differentiate between synchronous and asynchronous patterns
  - Anchors: [Explore data integration concepts](https://learn.microsoft.com/training/modules/integration-patterns-finance-operations/)
- [[MB-500 M17 Services and APIs|M17 · Services and APIs]]
  - [ ] Consume external web services by using RESTful APIs and Simple Object Access Protocol (SOAP)
  - [ ] Implement Electronic reporting integrations
  - [ ] Implement custom services
  - [ ] Implement Batch OData API
  - Anchors: [Work with synchronous integrations](https://learn.microsoft.com/training/modules/integration-concepts-finance-operations/) · [Custom services and the Batch OData API](https://learn.microsoft.com/training/modules/integration-concepts-finance-operations/custom-service-batch-odata-api)
- [[MB-500 M18 Data Management Framework|M18 · Data Management Framework]]
  - [ ] Import and export data using entities between finance and operations apps and other systems
  - [ ] Import and export data using composite and aggregate data entities
  - [ ] Monitor the status and availability of entities
  - [ ] Enable change tracking for entities
  - [ ] Set up a data project, including entity sequencing and recurring data jobs
  - [ ] Generate and modify field mapping between source, staging, and target
  - Anchors: [Work with data management](https://learn.microsoft.com/training/modules/work-data-management-finance-operations/) · [DMF package API](https://learn.microsoft.com/training/modules/data-package-api-finance-operations/) · [Asynchronous integrations](https://learn.microsoft.com/training/modules/data-integrations-finance-operations/)
- [[MB-500 M19 Power Platform M365 and Azure|M19 · Power Platform, Microsoft 365 and Azure]]
  - [ ] Integrate Microsoft Dataverse with finance and operations apps by using dual-write
  - [ ] Integrate Microsoft Dataverse with finance and operations apps by using virtual entities
  - [ ] Integrate Power Platform with finance and operations apps
  - [ ] Integrate finance and operations apps with Microsoft Excel by using OData
  - [ ] Implement business events
  - [ ] Implement Azure Key Vault
  - Anchors: [Set up dual-write](https://learn.microsoft.com/training/modules/set-up-dual-write-finance-operations/) · [Set up virtual entities](https://learn.microsoft.com/training/modules/set-up-virtual-entities-finance-operations/) · [Consume business events](https://learn.microsoft.com/training/modules/business-events-finance-operations/) · [Key Vault client](https://learn.microsoft.com/dynamics365/finance/localizations/global/setting-up-azure-key-vault-client)

### D7 · Implement security and optimize performance (10–15%)
#mb500/d7

- [[MB-500 M20 Security Model and XDS|M20 · Security Model and XDS]]
  - [ ] Create and extend duties and roles
  - [ ] Create privileges and add permissions
  - [ ] Enforce security policies
  - [ ] Implement Extensible Data Security (XDS) policies
  - Anchors: [Implement role-based security](https://learn.microsoft.com/training/modules/role-security-finance-operations/) · [XDS policies](https://learn.microsoft.com/training/modules/plan-implement-security-finance-operations/5-2-extensible-data-security-policy)
- [[MB-500 M21 Performance Fundamentals|M21 · Performance Fundamentals]]
  - [ ] Apply caching mechanisms for tables and forms
  - [ ] Implement global cache and singleton
  - [ ] Create and modify temporary tables for optimization purposes
  - [ ] Assess when to use set-based queries or row-based queries
  - [ ] Modify queries to optimize performance
  - [ ] Modify variable scope to optimize performance
  - [ ] Analyze and optimize concurrency
  - Anchors: [Apply basic performance optimization](https://learn.microsoft.com/training/modules/apply-basic-performance-optimization-finance-operations/) · [Global cache and singleton](https://learn.microsoft.com/training/modules/create-classes-finance-operations/global-cache-singleton)
- [[MB-500 M22 Performance Diagnostics and Tuning|M22 · Performance Diagnostics and Tuning]]
  - [ ] Capture traces, and analyze traces by using Trace Parser
  - [ ] Optimize performance for data entities, data source queries, batch processes, and reports
  - [ ] Implement Async and Sandbox frameworks
  - [ ] Create and modify indexes for tables and views
  - Anchors: [Performance and monitoring tools](https://learn.microsoft.com/training/modules/performance-monitoring-finance-operations/) · [SysOperationSandbox framework](https://learn.microsoft.com/training/modules/explore-extensions-framework-finance-operations/sysoperationsandbox-framework) · [Real async (Preview)](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/real-async)

---

## Cross-domain concept hubs

The syllabus is cut by domain; the platform is not. These nodes stitch the graph together — module notes will link back to them.

| Concept hub                   | Modules                           | Why it crosses boundaries                                                                 |
| ----------------------------- | --------------------------------- | ----------------------------------------------------------------------------------------- |
| [[Data Entities]]             | M06 · M16 · M17 · M18 · M19 · M22 | Built in D3, consumed across D6, tuned in D7 — the most connected node on the exam        |
| [[Query Object Model]]        | M09 · M14 · M21                   | Measured in D4, but MS Learn teaches QueryBuilder inside the reports module               |
| [[SysOperation Framework]]    | M11 · M14 · M22                   | Batch jobs, SSRS controllers/contracts, and the Sandbox/async variants share its lineage  |
| [[Chain of Command]]          | M07 · M10                         | AOT-side `[ExtensionOf]` classes (D3) vs. wrapping rules and breaking changes (D4)        |
| [[Global Cache and Singleton]] | M21 · M07                        | Measured in D7, taught in the *Create classes* module                                     |
| [[Table and Form Caching]]    | M05 · M21                         | Form data source settings and table `CacheLookup` are one topic split across two domains  |
| [[Security Privileges]]       | M05 · M13 · M20                   | Menu items are the entry points privileges secure; reports inherit the same model         |
| [[OData]]                     | M16 · M17 · M19                   | Pattern choice, Batch OData API, and the Excel add-in all ride the same endpoint          |
| [[Business Events]]           | M16 · M19                         | An async pattern (D6 evaluate) and an implementation task (D6 integrate)                  |
| [[Electronic Reporting]]      | M14 · M17                         | Tested as a reporting tool *and* as an integration channel                                |
| [[Set-based Operations]]      | M08 · M21                         | CRUD syntax in D4; `skipDataMethods` and fallback-to-row-by-row traps in D7                |
| [[Deployable Packages]]       | M02 · M04                         | Build output of CI/CD (D2), deployment unit in LCS/PPAC (D1)                              |

---

## Watch list — revision signals

> [!warning] Two lifecycles, one exam
> The ALM objective (Major in Jan 2026, Minor from 18 Dec 2026) spans both worlds: LCS (asset library, deployable packages) *and* PPAC/UDE. Microsoft's own terminology map:
>
> | Lifecycle Services          | Power Platform admin center          |
> | --------------------------- | ------------------------------------ |
> | Software deployable package | Unified package                      |
> | Database refresh            | Environment copy                     |
> | Maintenance mode            | Admin mode                           |
> | Asset library               | Not applicable                       |
> | Project Owner role          | Power Platform administrator (Entra) |

> [!caution] Thin-coverage objectives — expect docs, not training units
> These skills-measured bullets have little or no dedicated MS Learn *training* coverage. Module builds will pull from product docs and API references instead:
> - **SysExtensionSerializer framework** (M11) — no training unit surfaced
> - **Batch OData API** (M17) — a single unit inside the synchronous-integrations module
> - **Implementation portal** (M02) — FastTrack guidance docs only
> - **Azure Key Vault** (M19) — lives under Finance localization docs
> - **Async framework** (M22) — the *Real async* doc is marked **Preview**; the exam may still test it if it's commonly used
> - **AI development tools** (M01, new 18 Dec 2026) — one training unit plus product docs; AI tools, client plugins and the ERP MCP server are mostly **Preview**
> - **GitHub** (M04, new 18 Dec 2026) — no F&O-specific GitHub article; *X++ in Git* points builds to Azure DevOps

---

## Module note contract (Step 2)

> [!tip]- Every module note follows this skeleton
> **Frontmatter:** `module: M0X` · `domain: DX` · `status: todo | building | done` · `tags: [mb500/module, mb500/dX]`
> 1. **Architecture & Concepts** — execution flow, runtime behaviour, what the kernel does
> 2. **X++ Implementation** — compilable, exam-accurate code blocks
> 3. **Comparison Tables** — overlapping frameworks side by side
> 4. **Exam Traps** — confusables, deprecated APIs, wording tricks
> 5. **Question Bank** — 10 Easy · 10 Medium · 10 Hard: multiple choice, choose-two/three, goal series, ordering, hands-on activities, mini-projects; answers folded
> 6. **Links** — back to [[MB-500 Master Index]] and the concept hubs above

## Progress

```dataview
TABLE domain AS "Domain", status AS "Status"
FROM #mb500/module
SORT module ASC
```

*Needs the Dataview plugin; the checkboxes above work without it.*

## Mock exams

Timed, exam-format practice per domain: case study, standard items and a locked problem–solution series. Each has an interactive simulator and a paper copy with a folded answer key.

| Domain | Note | Simulator | Format |
|---|---|---|---|
| D1 · Plan the architecture and solution design | [[MB-500 D1 Mock Exam]] | [Open](https://claude.ai/artifact/DEQB5xjS9RtyhjVXqffZeL) | 30 items · 52 pts · 60 min |
| D2 · Apply developer tools | [[MB-500 D2 Mock Exam]] | [Open](https://claude.ai/artifact/GkK2b5nHfYHr8QdSEzskQ9) | 30 items · 59 pts · 60 min · pause button |

> [!note] Both mocks follow the 30 Jan 2026 outline
> Items on retired skills are flagged in each note's score table. The new skills — AI development tools, sync troubleshooting and GitHub — are covered by the §5.4 sets in M01, M03 and M04. The two simulators haven't been changed.

## Step 3 — simulation lab

- [[MB-500 L01 Code and Debug Simulations|L01 · Code and Debug Simulations]] — unlocks after M22: broken X++, bottlenecked architecture, you rewrite.

---

**Sources:** [MB-500 study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/mb-500) · [Certification page](https://learn.microsoft.com/en-us/credentials/certifications/d365-finance-and-operations-apps-developer-associate/) · [PPAC terminology for LCS users](https://learn.microsoft.com/power-platform/admin/unified-experience/partners-systems-implementers)
