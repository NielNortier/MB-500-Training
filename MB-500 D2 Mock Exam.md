---
title: "MB-500 · Domain 2 Mock Exam"
aliases:
  - D2 Mock Exam
tags:
  - mb500
  - mb500/mock
  - mb500/d2
domain: D2
items: 30
points: 59
duration_minutes: 60
interactive: https://claude.ai/artifact/GkK2b5nHfYHr8QdSEzskQ9
created: 2026-10-16
outline: 2026-01-30
updated: 2026-11-30
---

# MB-500 · Domain 2 Mock Exam

> Sixty minutes in the workshop: models, designers, the debugger, branches and pipelines. Sit it like the real thing — clock running, no notes, Microsoft Learn only if a question truly needs it.

> [!info] Take it interactively
> **[Open the timed exam simulator](https://claude.ai/artifact/GkK2b5nHfYHr8QdSEzskQ9)** — countdown clock with a **pause** button, flag for review, review screens, locked problem–solution series, and a score report by skill area with a full answer review.
> This note holds the same 30 items on paper, with the answer key folded at the end.
>
> ← [[MB-500 Master Index]] · Study notes: [[MB-500 M03 Visual Studio Tooling|M03]] · [[MB-500 M04 Source Control and CI-CD|M04]] · Previous mock: [[MB-500 D1 Mock Exam|D1]]

> [!warning] Written for the 30 Jan 2026 outline — read with the 18 Dec 2026 changes
> - **Retired skills:** *Branch and merge* (Q3, Q21), *Choose a version control system* (Q4, Q23) and *CI/CD* (Q5, Q24–Q27). Package deployment is still a D1 skill, so the CI/CD items aren't wasted — just leave them out of your D2 score.
> - **New in the outline, not in this mock:** *troubleshoot* the data dictionary sync → [[MB-500 M03 Visual Studio Tooling#5.4 New for 18 Dec 2026 — troubleshooting the sync|M03 §5.4]] (T01–T05); **GitHub** version control → [[MB-500 M04 Source Control and CI-CD#5.4 New for 18 Dec 2026 — GitHub|M04 §5.4]] (G01–G07).
> - On the new outline this mock is worth **43 points**; the 70% practice line is **30**.

**Format:**

- Domain 2 · *Apply developer tools* (5–10% of the exam).
- 30 items · 59 points · 60 minutes.
- Sections in order: **1** Case study (7) → **2** Questions (17) → **3** Problem–solution series (6).
- One point per correct selection on multi-part items. No penalty for guessing.

**Exam rules simulated:**

- You can't return to a section after you leave it.
- Series answers lock as soon as you move on.
- The simulator's **Pause** stops the clock and hides the questions. The real exam has no pause — use it for interruptions, not thinking time.
- The real MB-500 is 100 minutes with 40–60 questions and a scaled score of 1–1,000 (700 passes).

---

## Section 1 · Case study

> This section has **7 questions** about one scenario, Karoo Minerals. You can switch between the scenario tabs and the questions as often as you like, flag questions, and review your answers before you leave the section. **After you end this section, you can't return to it.**

### Case study · Karoo Minerals

#### Overview

Karoo Minerals is a mining group headquartered in Kimberley, South Africa. It runs an iron-ore mine at **Doornrivier**, a manganese mine at **Swartkop** and a processing plant at **Vaalbank**.

Karoo runs Dynamics 365 Finance and Dynamics 365 Supply Chain Management in the cloud. Its environments are managed in Lifecycle Services (LCS). Litware Consulting is the development partner.

#### Existing environment

- The LCS project has a production environment, a Tier 2 UAT sandbox and three Tier 1 cloud-hosted developer VMs.
- An LCS build environment (DevTest › Build and Test) runs a nightly build from the TFVC path $/Karoo/Trunk/Main. Main is the only branch.
- Custom code lives in the model **KarooExtensions**: its own package, layer usr, prefix KM. It extends CustTable and SalesFormLetter, and adds the table KMAssaySample.
- The ISV solution **GeoAssay** is delivered as a binary (runtime) package with a licence file. It's installed in every environment.
- Karoo plans to move its environments to the Power Platform admin center in 2027. Two developers who join in November will work on unified developer environments (UDEs).
- A new analytics team will work in a new Azure DevOps organization that was created this month.

#### Requirements

**Technical requirements**


- **T1** New elements and extensions must follow Microsoft's naming guidelines and use the KM prefix. No partner may overlayer Karoo's code.
- **T2** Code in development must be isolated from code in UAT testing, which takes up to three weeks per release. The production branch must change only through merges.
- **T3** The analytics team's builds must run as YAML pipelines on Microsoft-hosted agents.
- **T4** SysTest unit tests must run automatically after every analytics build, and a failing test must fail the run.
- **T5** Every deployable package must include GeoAssay and its licence.
- **T6** The model versions in every package must be traceable to the build that produced it.

#### Problem statements

- **P1** A developer added the field KMGradePct to the CustTable extension and built the project. The project's Synchronize database on build property is **False**. The **Customers** form now shows the error Invalid column name 'KMGRADEPCT'.
- **P2** A developer set a breakpoint in a Chain of Command wrapper of SalesFormLetter.run(). The breakpoint is hit, but pressing **F11** on next run() steps over the standard code instead of into it.

---

### Question 1 · Hot area

You're reviewing the KarooExtensions extension of the `CustTable` table against requirement T1. What should you use? To answer, select the appropriate options in the answer area.

*NOTE: Each correct selection is worth one point.*

**Answer area**

- **Name of the table extension:** ☐ CustTable.Extension · ☐ CustTable.KarooExtensions · ☐ KMCustTable · ☐ CustTable_KM
- **Name of the class that adds Chain of Command methods to CustTable:** ☐ CustTable_Extension · ☐ KMCustTableHelper · ☐ CustTableKM_Extension · ☐ CustTable.KarooExtensions
- **Setting that stops partners from overlayering KarooExtensions:** ☐ &lt;Customization&gt;DoNotAllow&lt;/Customization&gt; in the model descriptor · ☐ &lt;Locked&gt;true&lt;/Locked&gt; in the model descriptor · ☐ &lt;Customization&gt;AllowAndWarn&lt;/Customization&gt; in the model descriptor · ☐ Layer usp in Update model parameters

### Question 2 · Choose one

You need to resolve problem P1. What should you do?

- A. Rebuild the project with Build Pre-Compiled Forms selected.
- B. Restart IIS Express so that the AOS reloads the assemblies.
- C. Right-click the project and select Synchronize &lt;project name&gt; with database.
- D. Add `KMGradePct` to a field group in the `CustTable` extension.

### Question 3 · Choose two

You need to recommend a branching approach that meets requirement T2. Which two actions should you recommend? Each correct answer presents part of the solution.

*NOTE: Each correct selection is worth one point.*

- A. Use labels on Main to mark each UAT build instead of creating branches.
- B. Create a Dev branch and a Test branch, and promote changes from Dev to Test to Main by merging them.
- C. Lock the Main branch so that it changes only through merges, and protect it with gated check-in.
- D. Let developers check UAT fixes in directly to the Test branch so that testers get them sooner.
- E. Mark packages built from the Test branch as release candidates.

### Question 4 · Choose one

You need to choose a version control system for the analytics team that meets requirement T3. What should you use?

- A. A TFVC repository in Azure Repos, after turning off *Disable creation of TFVC repositories*
- B. A Git repository in Azure Repos
- C. A Git repository in GitHub, built with GitHub Actions
- D. A TFVC repository linked to the LCS project and built on the LCS build environment

### Question 5 · Yes / No

For each of the following statements about the analytics team's pipelines, select Yes if the statement is true. Otherwise, select No.

*NOTE: Each correct selection is worth one point.*

| Statement | Yes | No |
|---|:-:|:-:|
| A Microsoft-hosted agent can execute the SysTest unit tests on the agent itself, right after it compiles the X++ code, without a deployed environment. | ☐ | ☐ |
| To meet T4, the pipeline can deploy the build to a UDE and then run the **Execute Unit Tests in Unified Environment** task. | ☐ | ☐ |
| The hosted build gets the compiler and reference assemblies from NuGet packages that you download from the LCS Shared asset library and publish to an Azure Artifacts feed. | ☐ | ☐ |

### Question 6 · Hot area

You need to meet requirements T5 and T6 in the analytics team's hosted build pipeline. What should you do? To answer, select the appropriate options in the answer area.

*NOTE: Each correct selection is worth one point.*

**Answer area**

- **Include GeoAssay's binaries:** ☐ Install the GeoAssay deployable package on the build agent before every build · ☐ Merge GeoAssay's package with the build output in the LCS Asset library · ☐ Check in GeoAssay's runtime package folders (without XppMetadata and Descriptor) and include them in Create Deployable Package · ☐ Add GeoAssay as a reference in Update model parameters
- **Include the licence:** ☐ Add the Add Licenses to Deployable Package task after the package is created · ☐ Copy the licence file into the KarooExtensions Descriptor folder · ☐ Upload the licence to the Asset library as a separate package · ☐ Import the licence by using ModelUtil.exe -import
- **Meet T6:** ☐ Edit VersionMajor in each descriptor before every check-in · ☐ Run the Update Model Version task with a #.#.#.# build number · ☐ Set the package version in packages.config · ☐ Add a label to the changeset after the build

### Question 7 · Choose one

You need to resolve problem P2. What should you do?

- A. Set `SalesFormLetter` as the project's startup object.
- B. Start Visual Studio as administrator and attach to IISExpress.exe.
- C. Replace the Chain of Command wrapper with a post-event handler.
- D. Clear **Load symbols only for items in the solution** in the debugging options.

---

## Section 2 · Questions

> This section has **17 questions**. You can flag questions for review and return to any question in this section until you end it. **After you end this section, you can't return to it.**

### Question 8 · Choose one

You receive `KarooReporting.axmodel` from Litware. The KarooReporting model already exists on your dev VM, and `ModelUtil.exe -import` fails. What should you do?

- A. Run `ModelUtil.exe -replace` with the new file.
- B. Run `ModelUtil.exe -delete` for KarooReporting, and then run `ModelUtil.exe -import`.
- C. Use **Dynamics 365 › Import Project** and select **Overwrite Elements**.
- D. Copy the .axmodel file into PackagesLocalDirectory, and then run Build models.

### Question 9 · Yes / No

You're working in Application Explorer. For each of the following statements, select Yes if the statement is true. Otherwise, select No.

*NOTE: Each correct selection is worth one point.*

| Statement | Yes | No |
|---|:-:|:-:|
| Model view groups elements by model, and then by element type. | ☐ | ☐ |
| **Add search results to project** works only when all the results belong to one model. | ☐ | ☐ |
| **Customize** on an Application Suite table creates an extension of the table in your model. | ☐ | ☐ |

### Question 10 · Choose one

You need to find every form button control whose **Text** property is empty. Which Metadata search query should you use?

- A. `$\Forms\*#Text`
- B. `type:formbuttoncontrol name:text=`
- C. `type:formbuttoncontrol property:text=`
- D. `code:"Text=''" type:form`

### Question 11 · Choose two

Karoo wants partners to be able to add values to the base enum `KMOreGrade`. Which two statements are true?

*NOTE: Each correct selection is worth one point.*

- A. Set **IsExtensible** to Yes and **UseEnumValue** to No.
- B. Values added by extensions get the same integer value in every environment.
- C. Code such as `if (grade > KMOreGrade::Medium)` compiles with a warning.
- D. Status enums whose values represent a fixed progression shouldn't be made extensible.
- E. An extensible enum supports up to 1,000 values.

### Question 12 · Hot area

You're applying form patterns to three new Karoo forms. Which pattern should you apply to each form?

*NOTE: Each correct selection is worth one point.*

**Answer area**

- **A form that maintains records of an entity with about 20 fields and two child collections; the navigation list shows 3 fields:** ☐ Simple List · ☐ Simple List and Details – List Grid · ☐ Table of Contents · ☐ Wizard
- **A form, opened from an action button, that asks for three values before the action runs:** ☐ Simple List · ☐ Lookup Basic · ☐ Drop Dialog · ☐ Wizard
- **A new workspace for the Vaalbank assay lab:** ☐ Workspace · ☐ Task Double · ☐ List Page · ☐ Operational Workspace

### Question 13 · Choose one

`KMSampleId` is a string extended data type (EDT) in a sealed partner model. It doesn't extend another EDT. Which property can you change by creating an extension of the EDT?

- A. String size
- B. Extends
- C. Table references (relations)
- D. Array elements

### Question 14 · Build list

On a Tier 1 cloud-hosted dev VM, you must turn on a configuration key that a new Karoo feature depends on. Which four actions should you perform in sequence? To answer, move the appropriate actions from the list of actions to the answer area and arrange them in the correct order.

**Actions**

- Turn on the key on the License configuration page.
- Turn on Administration mode in the Power Platform admin center.
- Set CONFIGURATIONMODE back to 0 in SQLSYSTEMVARIABLES and restart the World Wide Web Publishing Service.
- Set CONFIGURATIONMODE to 1 in SQLSYSTEMVARIABLES and restart the World Wide Web Publishing Service.
- Rebuild the Application Suite package.
- Run a full database synchronization from Visual Studio.

**Answer area**

1. ____
2. ____
3. ____
4. ____

### Question 15 · Choose one

A bad schema change left your UDE stuck in Administration mode, and disabling Administration mode fails. You have a package that fixes the change. What should you do?

- A. Wait for Administration mode to time out, and then deploy the fix with database synchronization.
- B. Run **Dynamics 365 › Synchronize database…**, and then disable Administration mode.
- C. Copy the UAT sandbox over the UDE, and then redeploy your models.
- D. Deploy the fixed package while the environment is still in Administration mode, and then retry disabling Administration mode.

### Question 16 · Choose two

Which two statements about debugging X++ in Visual Studio are true?

*NOTE: Each correct selection is worth one point.*

- A. Ctrl+F5 starts the application with the debugger attached.
- B. The Immediate window evaluates expressions written in C#, not X++.
- C. A breakpoint with an Action (a tracepoint) pauses execution and writes the message to the Infolog.
- D. Fields left out of a `select` field list show as null in the Locals window, although their runtime value is the type's default.

### Question 17 · Hot area

A new Karoo developer works on a UDE. Select the correct option for each task.

*NOTE: Each correct selection is worth one point.*

**Answer area**

- **Attach to the cloud runtime, and then drive any scenario from the browser:** ☐ Debug › Attach to Process › w3wp.exe · ☐ Dynamics 365 › Launch debugger · ☐ Dynamics 365 › Restart IIS Express · ☐ Ctrl+F5
- **End the debugging session without restarting the runtime:** ☐ Detach All · ☐ Stop Debugging · ☐ Close the browser · ☐ Restart the environment in the Power Platform admin center
- **Symbols that the UDE tutorial tells you to load:** ☐ Only the items in your solution · ☐ No symbols — UDE debugging uses Trace Parser data · ☐ Your packages plus Application Platform and Application Foundation · ☐ Application Suite only

### Question 18 · Yes / No

For each of the following statements about working with TFVC in Visual Studio, select Yes if the statement is true. Otherwise, select No.

*NOTE: Each correct selection is worth one point.*

| Statement | Yes | No |
|---|:-:|:-:|
| In a server workspace, files that you haven't checked out are read-only. | ☐ | ☐ |
| Gated check-in commits your changes first and builds them afterwards. | ☐ | ☐ |
| Shelving again under the same name keeps the earlier shelveset as a previous version. | ☐ | ☐ |
| On a UDE, you map the branch's Metadata folder to the folder for your own custom metadata that's set in Configure Metadata. | ☐ | ☐ |

### Question 19 · Choose one

A developer submitted a TFVC code review request and suspended the work. The reviewer has sent comments. How does the review end correctly?

- A. The reviewer selects **Close Review › Complete**, which checks the code in.
- B. The reviewer merges the review shelveset into the Main branch.
- C. The developer resumes the suspended work, addresses the comments, selects **Close Review › Complete**, and checks in.
- D. The developer unshelves the review shelveset into Main and deletes the review request.

### Question 20 · Choose three

A team builds X++ on Microsoft-hosted agents. Which three items must be in the repository for the build to succeed? Each correct answer presents part of the solution.

*NOTE: Each correct selection is worth one point.*

- A. An X++ project (.rnrproj) for each package to build
- B. The model descriptor files under the metadata folder
- C. The compiled bin folders of the team's own packages
- D. `nuget.config` and `packages.config`
- E. A copy of PackagesLocalDirectory for Application Suite

### Question 21 · Choose one

The Hotfix and Test branches were both branched from Main and have no direct merge relationship. You must merge a fix from Hotfix to Test without going through Main. What should you do?

- A. Run `tf merge /baseless` from the command line, resolve the conflicts, and check in.
- B. Use the Source Control Merge Wizard and select **Selected changesets**.
- C. Convert Hotfix to a folder, copy the files to Test, and check in.
- D. Shelve the fix in Hotfix and unshelve it in Test.

### Question 22 · Yes / No

You ran **Get Latest Version** and Visual Studio reported conflicts. For each of the following statements, select Yes if the statement is true. Otherwise, select No.

*NOTE: Each correct selection is worth one point.*

| Statement | Yes | No |
|---|:-:|:-:|
| Resolving a conflict by taking the server's version of the file discards your local changes to it. | ☐ | ☐ |
| You can check in while conflicts are still unresolved if you add a check-in note. | ☐ | ☐ |
| Visual Studio lists the conflicts that it resolved automatically in the Output window. | ☐ | ☐ |

### Question 23 · Choose two

Which two statements about choosing between TFVC and Git for X++ are true?

*NOTE: Each correct selection is worth one point.*

- A. TFVC repositories can be built by YAML pipelines.
- B. Lifecycle Services checks for a TFVC repository when it deploys a build environment.
- C. Turning on *Disable creation of TFVC repositories* removes the existing TFVC repositories from the project.
- D. The Dynamics 365 Finance and Operations Tools build tasks are offered only as an Azure DevOps extension.
- E. Git and TFVC repositories can't exist in the same Azure DevOps project.

### Question 24 · Build list

A team builds X++ on Microsoft-hosted agents and ships an ISV licence with every package. Which four actions should you perform in sequence? To answer, move the appropriate actions from the list of actions to the answer area and arrange them in the correct order.

**Actions**

- Run the Visual Studio build with the MSBuild reference arguments.
- Run Database Sync.
- Run Add Licenses to Deployable Package.
- Restore the compiler and reference NuGet packages listed in packages.config.
- Install the latest NuGet version, and then run Create Deployable Package.
- Run Execute Tests.
- Install NuGet 3.3.0, and then run Create Deployable Package.

**Answer area**

1. ____
2. ____
3. ____
4. ____

---

## Section 3 · Problem–solution series

> This section has **two series of 3 questions**. Each question in a series presents the same scenario with a unique solution that might meet the stated goal. Some series might have more than one correct solution, and others might have none. **After you answer a question in this section, you can't return to it.** These questions don't appear on a review screen.

### Question 25 · Problem–solution

> *Series A.* Karoo's nightly build publishes an LCS software deployable package as a build artifact. You need each successful nightly build to be deployed automatically to the LCS-managed UAT sandbox.

**Solution:** You create a release pipeline with the Dynamics Lifecycle Services Asset Upload and Asset Deployment tasks. The LCS service connection authenticates as a Microsoft Entra service principal with a client secret.

Does this meet the goal?

- A. Yes
- B. No

### Question 26 · Problem–solution

> *Series A.* Karoo's nightly build publishes an LCS software deployable package as a build artifact. You need each successful nightly build to be deployed automatically to the LCS-managed UAT sandbox.

**Solution:** You create a release pipeline with a continuous deployment trigger on the nightly build artifact. It runs the Dynamics Lifecycle Services Asset Upload task followed by the Asset Deployment task (version 4). The LCS service connection uses a dedicated account without MFA that has the Environment manager role in the LCS project. File Asset ID uses the upload task's FileAssetId output variable.

Does this meet the goal?

- A. Yes
- B. No

### Question 27 · Problem–solution

> *Series A.* Karoo's nightly build publishes an LCS software deployable package as a build artifact. You need each successful nightly build to be deployed automatically to the LCS-managed UAT sandbox.

**Solution:** You add only the Dynamics Lifecycle Services Asset Deployment task to the build pipeline, right after Create Deployable Package, and set File Asset ID to the path of AXDeployableRuntime.zip.

Does this meet the goal?

- A. Yes
- B. No

### Question 28 · Problem–solution

> *Series B.* Changeset 1450, checked in to Karoo's Test branch yesterday, introduced a defect. You need to reverse the effect of changeset 1450 on the Test branch and keep the branch's history.

**Solution:** In Source Control Explorer, you view the history of the Test branch, select Rollback Entire Changeset on changeset 1450, and check in the resulting pending changes.

Does this meet the goal?

- A. Yes
- B. No

### Question 29 · Problem–solution

> *Series B.* Changeset 1450, checked in to Karoo's Test branch yesterday, introduced a defect. You need to reverse the effect of changeset 1450 on the Test branch and keep the branch's history.

**Solution:** You run tf destroy on the files that changeset 1450 changed.

Does this meet the goal?

- A. Yes
- B. No

### Question 30 · Problem–solution

> *Series B.* Changeset 1450, checked in to Karoo's Test branch yesterday, introduced a defect. You need to reverse the effect of changeset 1450 on the Test branch and keep the branch's history.

**Solution:** From a workspace mapped to the Test branch, you run tf rollback /changeset:1450 /recursive, and then check in the pending changes.

Does this meet the goal?

- A. Yes
- B. No

---

## Answer key

> [!warning] Sit the exam first
> Each answer is folded. Score yourself, then use the table at the end to see which skill areas need another pass.

> [!success]- Question 1 · Hot area · 3 pts · Create and manage extension models
> **Answer:** Name of the table extension: **CustTable.KarooExtensions**<br>Name of the class that adds Chain of Command methods to CustTable: **CustTableKM_Extension**<br>Setting that stops partners from overlayering KarooExtensions: **&lt;Customization&gt;DoNotAllow&lt;/Customization&gt; in the model descriptor**
>
> > **Table extension:** use the model name (or prefix) as an infix — `CustTable.KarooExtensions`. The guidelines say never to name an extension just `CustTable.Extension`, and `KMCustTable` is how you'd name a *new* table. **Extension class:** type + infix + `_Extension`. A class that adds Chain of Command methods must carry the `_Extension` suffix, so `KMCustTableHelper` can't, and plain `CustTable_Extension` is explicitly discouraged. **Lock:** `DoNotAllow` hard-locks the model, so overlayering it is a compile error. *AllowAndWarn* only warns, and `Locked` isn't the overlayering switch.
>
> Study note: M03 §1.2 · §2.1 · [Naming guidelines for extensions](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/extensibility/naming-guidelines-extensions) · [Turn off model customization and deprecate functionality](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/lock-models)

> [!success]- Question 2 · Choose one · 1 pt · Synchronize data dictionary changes with the application database
> **Answer:** **C.** Right-click the project and select Synchronize &lt;project name&gt; with database.
>
> > The build compiled the new field, but with *Synchronize database on build* set to False nobody created the SQL column. An out-of-sync database shows up as SQL errors; synchronizing the project (or running *Dynamics 365 › Synchronize database*) fixes it. Pre-compiled forms, an IIS restart and field groups don't touch the schema.
>
> Study note: M03 §1.6 · [Build operations](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/build-operations) · [Synchronize data changes with the database (training)](https://learn.microsoft.com/training/modules/customize-visual-studio-finance-operations/5-synchronize)

> [!success]- Question 3 · Choose two · 2 pts · Branch and merge code
> **Answer:** **B.** Create a Dev branch and a Test branch, and promote changes from Dev to Test to Main by merging them. · **C.** Lock the Main branch so that it changes only through merges, and protect it with gated check-in.
>
> > Microsoft's minimum branching criteria for X++ are isolating in-development code, isolating it from test-eligible code, isolating in-test code from production code, and supporting long test cycles. A Dev → Test → production promotion flow gives you that. The branch policy guidance says to **lock the production branch** so it changes only by merge, and to protect branches with gated check-in in TFVC. Labels don't isolate anything. The implementation guide says don't check in directly to test or release branches, and don't mark packages from dev or test branches as release candidates.
>
> Study note: M04 §1.6 · [Branching overview](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/branching) · [Best practices for ALM in Dynamics 365 (implementation guide)](https://learn.microsoft.com/dynamics365/guidance/implementation-guide/application-lifecycle-management-product)

> [!success]- Question 4 · Choose one · 1 pt · Choose a version control system
> **Answer:** **B.** A Git repository in Azure Repos
>
> > YAML pipelines need Git: TFVC is supported by **Classic** pipelines only, which rules out both TFVC options. The Dynamics 365 Finance and Operations Tools build tasks are available only as an **Azure DevOps** extension, so GitHub Actions can't run them; Microsoft says to consider Azure DevOps for the Git repo to get full CI/CD — and the team already works in an Azure DevOps organization. An LCS build environment isn't a Microsoft-hosted agent.
>
> Study note: M04 §1.8 · [Build automation that uses Microsoft-hosted agents and Azure Pipelines](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/hosted-build-automation) · [Build TFVC repositories](https://learn.microsoft.com/azure/devops/pipelines/repos/tfvc) · [X++ in Git](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/git-intro)

> [!success]- Question 5 · Yes / No · 3 pts · Implement continuous integration and continuous delivery (CI/CD)
> **Answer:** 1. **No** · 2. **Yes** · 3. **Yes**
>
> > **1 No:** hosted builds cover compilation and packaging only — no SysTest, no database sync, nothing that needs the AOS. **2 Yes:** the task runs tests that are already deployed to a UDE, uses the build output to find them, and fails the run if any test fails. **3 Yes:** the compiler and platform/application reference NuGet packages come from the LCS Shared asset library and are pushed to an Azure Artifacts feed that the pipeline restores from.
>
> Study note: M04 §1.9 · [Build automation that uses Microsoft-hosted agents and Azure Pipelines](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/hosted-build-automation) · [Execute unit tests in Azure Pipelines (UDE)](https://learn.microsoft.com/power-platform/developer/unified-experience/finance-operations-pipeline-test) · [Tutorial: Set up a nightly build pipeline for finance and operations apps](https://learn.microsoft.com/power-platform/admin/unified-experience/tutorial-build-pipeline-azure-devops)

> [!success]- Question 6 · Hot area · 3 pts · Maintain project artifacts
> **Answer:** Include GeoAssay's binaries: **Check in GeoAssay's runtime package folders (without XppMetadata and Descriptor) and include them in Create Deployable Package**<br>Include the licence: **Add the Add Licenses to Deployable Package task after the package is created**<br>Meet T6: **Run the Update Model Version task with a #.#.#.# build number**
>
> > **Binaries:** install the ISV's deployable package on a *dev* VM, then check in its runtime package folders, excluding `XppMetadata` and `Descriptor`. Never install a deployable package directly on the build VM. In a hosted pipeline, checked-in ISV binaries must be added explicitly to *Create Deployable Package*. **Licence:** the *Add Licenses to Deployable Package* task adds licence files to the package after it's created. **Versions:** *Update Model Version* stamps the descriptors with the build number, which must be in `#.#.#.#` form, for example `$(Date:yy.MM.dd)$(Rev:.r)`.
>
> Study note: M04 §1.5 · §1.9 · [Manage third-party models and runtime packages by using source control](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/manage-runtime-packages) · [Create deployable packages in Azure Pipelines](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/pipeline-create-deployable-package) · [Add license files to a deployable package in Azure Pipelines](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/pipeline-add-license-package) · [X++ model versioning in Azure Pipelines](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/pipeline-model-version)

> [!success]- Question 7 · Choose one · 1 pt · Perform debugging activities
> **Answer:** **D.** Clear **Load symbols only for items in the solution** in the debugging options.
>
> > That option is selected by default because it speeds up the debugger, but it means symbols for code outside your solution aren't loaded, so F11 can't step into Application Suite. Clearing it lets you step into Microsoft code. The other options change what starts or which process you attach to, not which symbols load.
>
> Study note: M03 §1.7 · [Prepare to migrate code to finance and operations](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/migration-upgrade/prepare-migration) · [Build and debug projects](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/build-debug-project)

> [!success]- Question 8 · Choose one · 1 pt · Create and manage extension models
> **Answer:** **B.** Run `ModelUtil.exe -delete` for KarooReporting, and then run `ModelUtil.exe -import`.
>
> > If the model already exists, delete it first and then import. `-replace` is a legacy switch for replacing standard models when overlayering. *Import Project* imports `.axpp` project files, not `.axmodel` files. Copying the file installs nothing.
>
> Study note: M03 §1.2 · §2.6 · [Export and import models](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/models-export-import)

> [!success]- Question 9 · Yes / No · 3 pts · Manage metadata by using Application Explorer
> **Answer:** 1. **Yes** · 2. **Yes** · 3. **No**
>
> > **1 Yes:** Classic view groups by element type; Model view lists each model with its elements grouped by type. **2 Yes:** a project belongs to one model, so add a `model:` filter first. **3 No:** *Customize* is overlayering (same package, higher layer) and is blocked on sealed Microsoft models. *Create extension* is the extension command.
>
> Study note: M03 §1.4 · [Application Explorer](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/application-explorer) · [Finance and operations project type in Visual Studio](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/projects)

> [!success]- Question 10 · Choose one · 1 pt · Manage metadata by using Application Explorer
> **Answer:** **C.** `type:formbuttoncontrol property:text=`
>
> > `property:` matches property values, and an empty value finds blank properties — Microsoft uses this exact query as an example. `$\Forms\…#…` is LCS Issue Search syntax. `name:` matches element names. `code:` searches X++ source, not metadata properties.
>
> Study note: M03 §1.4 · §2.7 · [Metadata search in Visual Studio](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/metadata-search-visual-studio) · [Issue search in Lifecycle Services](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/lifecycle-services/issue-search-lcs)

> [!success]- Question 11 · Choose two · 2 pts · Create and manage extension models
> **Answer:** **A.** Set **IsExtensible** to Yes and **UseEnumValue** to No. · **D.** Status enums whose values represent a fixed progression shouldn't be made extensible.
>
> > Those two property values make an enum extensible. Extension values are determined at deployment and **aren't identical across systems**, which is why comparisons such as `>` are compile **errors**, not warnings. Microsoft warns that enums whose values form a logical sequence (Draft, Approved, Completed) can't safely be made extensible. The limit is **250** values.
>
> Study note: M03 §1.3 · §2.4 · [Write extensible enums](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/extensibility/extensible-enums)

> [!success]- Question 12 · Hot area · 3 pts · Create elements by using element designers
> **Answer:** A form that maintains records of an entity with about 20 fields and two child collections; the navigation list shows 3 fields: **Simple List and Details – List Grid**<br>A form, opened from an action button, that asks for three values before the action runs: **Drop Dialog**<br>A new workspace for the Vaalbank assay lab: **Operational Workspace**
>
> > **Simple List and Details – List Grid** is the default for medium-complexity entities, with 2–3 fields in the navigation list (Tabular Grid if you need more). **Drop Dialog** is the default for initiating actions when there are fewer than five fields. **Operational Workspace** is the preferred workspace pattern; the old *Workspace* pattern is marked "Do not use".
>
> Study note: M03 §1.5 · [Form patterns for migrated forms](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/user-interface/select-form-pattern) · [Simple List and Details form pattern](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/user-interface/simple-list-details-form-pattern)

> [!success]- Question 13 · Choose one · 1 pt · Create elements by using element designers
> **Answer:** **A.** String size
>
> > An EDT extension can change **Label, Help text, Form help, Country region codes, String size and Decimals**. String size only when the EDT doesn't extend another EDT, and only to a value equal to or larger than the original. It can't change what the EDT extends, its relations or its array elements — derive a new EDT if you need those.
>
> Study note: M03 §1.3 · [Modify extended data types (EDTs) through extension](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/extensibility/modify-edt) · [Customize through extension and overlayering](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/extensibility/customization-overlayering-extensions)

> [!success]- Question 14 · Build list · 4 pts · Synchronize data dictionary changes with the application database
> **Answer:** 1. Set CONFIGURATIONMODE to 1 in SQLSYSTEMVARIABLES and restart the World Wide Web Publishing Service.<br>2. Turn on the key on the License configuration page.<br>3. Set CONFIGURATIONMODE back to 0 in SQLSYSTEMVARIABLES and restart the World Wide Web Publishing Service.<br>4. Run a full database synchronization from Visual Studio.
>
> > Configuration keys can only be changed in **maintenance mode**; outside it the License configuration page is read-only. On a cloud-hosted VM you enter it with the `CONFIGURATIONMODE` system variable and an IIS restart, change the key, and leave maintenance mode the same way (value 0). On a Tier 1 environment you then run a **full database sync** from Visual Studio so the key change takes effect; Tier 2+ environments sync automatically. Administration mode in the Power Platform admin center is the **UDE** equivalent. A key change doesn't need a rebuild.
>
> Study note: M03 §1.6 · §2.6 · [Maintenance mode](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/sysadmin/maintenance-mode) · [Engineering change management overview — turn configuration keys on or off](https://learn.microsoft.com/dynamics365/supply-chain/engineering-change-management/product-engineering-overview#turn-the-required-configuration-keys-on-or-off)

> [!success]- Question 15 · Choose one · 1 pt · Synchronize data dictionary changes with the application database
> **Answer:** **D.** Deploy the fixed package while the environment is still in Administration mode, and then retry disabling Administration mode.
>
> > A UDE accepts a package deployment in Administration mode. That deployment is **code-only** and skips database synchronization, which is exactly what makes it a recovery path: deploy the fix, then retry disabling Administration mode in the Power Platform admin center.
>
> Study note: M03 §1.6 · [Manage administration mode in a unified developer environment](https://learn.microsoft.com/power-platform/developer/unified-experience/finance-operations-deploy-admin-mode)

> [!success]- Question 16 · Choose two · 2 pts · Perform debugging activities
> **Answer:** **B.** The Immediate window evaluates expressions written in C#, not X++. · **D.** Fields left out of a `select` field list show as null in the Locals window, although their runtime value is the type's default.
>
> > The Immediate window isn't implemented for the X++ stack, but works with C# snippets. Unselected fields render as null — a debugger artifact; the real value is the type's default (and a cached table fetches all fields anyway). Ctrl+F5 runs *without* debugging. A tracepoint logs to the **Output** window instead of breaking.
>
> Study note: M03 §1.7 · §3.5 · [Debug X++ code by using the debugger in Visual Studio](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/debug-xpp) · [Finance and operations project type in Visual Studio](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/projects)

> [!success]- Question 17 · Hot area · 3 pts · Perform debugging activities
> **Answer:** Attach to the cloud runtime, and then drive any scenario from the browser: **Dynamics 365 › Launch debugger**<br>End the debugging session without restarting the runtime: **Detach All**<br>Symbols that the UDE tutorial tells you to load: **Your packages plus Application Platform and Application Foundation**
>
> > X++ runs only in the cloud on a UDE. **Launch debugger** attaches to the running AOS; there's no local w3wp or IIS Express to attach to. **Stop Debugging restarts the runtime**, so end with **Detach All**. Load symbols for your packages plus Application Platform and Application Foundation.
>
> Study note: M03 §1.7 · [Write, deploy, and debug X++ code (UDE)](https://learn.microsoft.com/power-platform/developer/unified-experience/finance-operations-debug) · [Unified developer experience FAQ](https://learn.microsoft.com/power-platform/developer/unified-experience/finance-operations-faq)

> [!success]- Question 18 · Yes / No · 4 pts · Create, check out, review, and check in code
> **Answer:** 1. **Yes** · 2. **No** · 3. **No** · 4. **Yes**
>
> > **1 Yes:** server workspaces keep unchecked-out files read-only; local workspaces don't. **2 No:** gated check-in **shelves** your changes and builds them; they're committed only if the build succeeds. **3 No:** shelvesets aren't versioned — reshelving replaces the original. **4 Yes:** the classic mapping to PackagesLocalDirectory applies to a box that hosts the AOS; on a UDE, metadata is stored locally, so map Metadata to your custom metadata folder.
>
> Study note: M04 §1.2 · §1.3 · [Check out and edit files](https://learn.microsoft.com/azure/devops/repos/tfvc/check-out-edit-files) · [Decide between using a local or a server workspace](https://learn.microsoft.com/azure/devops/repos/tfvc/decide-between-using-local-server-workspace) · [Check in to a folder that is controlled by a gated check-in build](https://learn.microsoft.com/azure/devops/repos/tfvc/check-folder-controlled-by-gated-check-build-process) · [Suspend your work and manage your shelvesets](https://learn.microsoft.com/azure/devops/repos/tfvc/suspend-your-work-manage-your-shelvesets) · [Configure Visual Studio to connect to Azure DevOps (training)](https://learn.microsoft.com/training/modules/manage-source-code-version-control-finance-operations/02-configure-vs)

> [!success]- Question 19 · Choose one · 1 pt · Create, check out, review, and check in code
> **Answer:** **C.** The developer resumes the suspended work, addresses the comments, selects **Close Review › Complete**, and checks in.
>
> > The reviewer accepts, comments and sends comments (or closes the review to say it passed). The **author** resumes the work from *Suspended Work*, addresses each comment, and closes the review with **Complete** (or **Abandon**) before checking in. Closing a review never checks code in, and a shelveset isn't merged into a branch.
>
> Study note: M04 §1.4 · [TFVC code review in Visual Studio](https://learn.microsoft.com/azure/devops/repos/tfvc/get-code-reviewed-vs) · [Manage and perform code reviews (training)](https://learn.microsoft.com/training/modules/manage-source-code-version-control-finance-operations/04-code-review)

> [!success]- Question 20 · Choose three · 3 pts · Maintain project artifacts
> **Answer:** **A.** An X++ project (.rnrproj) for each package to build · **B.** The model descriptor files under the metadata folder · **D.** `nuget.config` and `packages.config`
>
> > The hosted build needs one `.rnrproj` per package (it can be empty), the descriptor files checked in under metadata, and the two NuGet files that tell the pipeline where to restore the compiler and reference packages from, and which versions. Reference binaries come from NuGet, not from a checked-in PackagesLocalDirectory, and your own binaries are the build's *output*.
>
> Study note: M04 §1.5 · §2.2 · [Build automation that uses Microsoft-hosted agents and Azure Pipelines](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/hosted-build-automation) · [Tutorial: Set up a nightly build pipeline for finance and operations apps](https://learn.microsoft.com/power-platform/admin/unified-experience/tutorial-build-pipeline-azure-devops)

> [!success]- Question 21 · Choose one · 1 pt · Branch and merge code
> **Answer:** **A.** Run `tf merge /baseless` from the command line, resolve the conflicts, and check in.
>
> > Merging branches with no parent–child relationship needs a **baseless** merge, which is available only from the command line. Afterwards a merge relationship exists. The wizard offers only related targets; copying files or shelving doesn't record merge history.
>
> Study note: M04 §1.6 · §2.1 · [Merge command (TFVC)](https://learn.microsoft.com/azure/devops/repos/tfvc/merge-command)

> [!success]- Question 22 · Yes / No · 3 pts · Compare code and resolve version conflicts
> **Answer:** 1. **Yes** · 2. **No** · 3. **Yes**
>
> > **1 Yes:** taking the server version (*Take Source* in the training) uses the file from source control and erases your local changes; *Keep Local* does the reverse. **2 No:** you can't check in a changeset until there are no unresolved conflicts. **3 Yes:** Visual Studio tries to auto-resolve conflicts first, and any such resolution appears in the output log.
>
> Study note: M04 §1.7 · [Working in Visual Studio (training)](https://learn.microsoft.com/training/modules/manage-source-code-version-control-finance-operations/03-visual-studio) · [Resolve Team Foundation Version Control conflicts](https://learn.microsoft.com/azure/devops/repos/tfvc/resolve-team-foundation-version-control-conflicts)

> [!success]- Question 23 · Choose two · 2 pts · Choose a version control system
> **Answer:** **B.** Lifecycle Services checks for a TFVC repository when it deploys a build environment. · **D.** The Dynamics 365 Finance and Operations Tools build tasks are offered only as an Azure DevOps extension.
>
> > If you use LCS build environments, you must initialize a TFVC repo and link it in LCS even if your code is in Git. The FinOps build tools ship only as an Azure DevOps extension. TFVC is Classic-pipelines only. The TFVC creation setting doesn't affect existing TFVC repositories, and Git and TFVC repos can coexist in one project.
>
> Study note: M04 §1.8 · [X++ in Git](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/git-intro) · [Build TFVC repositories](https://learn.microsoft.com/azure/devops/pipelines/repos/tfvc) · [Removal of TFVC in new projects (2024 roadmap)](https://learn.microsoft.com/azure/devops/release-notes/roadmap/2024/no-tfvc-in-new-projects) · [Choosing the right version control for your project](https://learn.microsoft.com/azure/devops/repos/tfvc/comparison-git-tfvc)

> [!success]- Question 24 · Build list · 4 pts · Implement continuous integration and continuous delivery (CI/CD)
> **Answer:** 1. Restore the compiler and reference NuGet packages listed in packages.config.<br>2. Run the Visual Studio build with the MSBuild reference arguments.<br>3. Install NuGet 3.3.0, and then run Create Deployable Package.<br>4. Run Add Licenses to Deployable Package.
>
> > Restore the compiler and reference packages; compile with MSBuild pointing at them; install NuGet **3.3.0** (3.4+ semantic versioning breaks package generation) and create the deployable package; then add the licence files to the *existing* package. Database Sync and Execute Tests belong to legacy build-VM pipelines — hosted agents have no AOS.
>
> Study note: M04 §1.9 · §2.3 · [Build automation that uses Microsoft-hosted agents and Azure Pipelines](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/hosted-build-automation) · [Add license files to a deployable package in Azure Pipelines](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/pipeline-add-license-package) · [Tutorial: Set up a nightly build pipeline for finance and operations apps](https://learn.microsoft.com/power-platform/admin/unified-experience/tutorial-build-pipeline-azure-devops)

> [!success]- Question 25 · Problem–solution · 1 pt · Implement continuous integration and continuous delivery (CI/CD)
> **Answer:** **No**
>
> > Lifecycle Services doesn't support service-to-service authentication. The LCS service connection must use a **user name and password** for an account without MFA, together with the application ID of an Entra app registration that allows public client flows.
>
> Study note: M04 §1.9 · §2.5 · [Create a Lifecycle Services connection in Azure Pipelines](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/pipeline-lcs-connection)

> [!success]- Question 26 · Problem–solution · 1 pt · Implement continuous integration and continuous delivery (CI/CD)
> **Answer:** **Yes**
>
> > This is the documented pattern: upload the package to the Asset library, then deploy it by its asset ID to the UAT environment. The tasks run in Releases pipelines, version 4 or later is required for self-service environments, and the pipeline must run as an Environment manager. (It couldn't target production — that can't be automated.)
>
> Study note: M04 §1.9 · §2.5 · [Upload assets by using Azure Pipelines](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/pipeline-asset-upload) · [Deploy assets by using Azure Pipelines](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/pipeline-deploy-asset) · [Create a Lifecycle Services connection in Azure Pipelines](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/pipeline-lcs-connection)

> [!success]- Question 27 · Problem–solution · 1 pt · Implement continuous integration and continuous delivery (CI/CD)
> **Answer:** **No**
>
> > *File Asset ID* is the GUID of a file in the LCS **Asset library** — usually the Asset Upload task's output — not a path on the agent. Without the upload step there's nothing in LCS to deploy. The task is also available only in **Releases** pipelines, not in a build pipeline.
>
> Study note: M04 §1.9 · §2.5 · [Deploy assets by using Azure Pipelines](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/pipeline-deploy-asset) · [Upload assets by using Azure Pipelines](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/pipeline-asset-upload)

> [!success]- Question 28 · Problem–solution · 1 pt · Compare code and resolve version conflicts
> **Answer:** **Yes**
>
> > A changeset is a permanent part of history. A rollback creates **new pending changes** that negate it; once you check them in, the effect is reversed and the history shows both changesets. (Learn's *What is TFVC?* table still lists rollback as command-line only, but the rollback article and the F&amp;O training both show *Rollback Entire Changeset* in Visual Studio.)
>
> Study note: M04 §1.7 · [Roll back changesets](https://learn.microsoft.com/azure/devops/repos/tfvc/roll-back-changesets)

> [!success]- Question 29 · Problem–solution · 1 pt · Compare code and resolve version conflicts
> **Answer:** **No**
>
> > `tf destroy` **permanently deletes** version-controlled files. It doesn't reverse a change, and (without `/keephistory`) it throws away the history you were asked to keep.
>
> Study note: M04 §1.7 · [Destroy command (TFVC)](https://learn.microsoft.com/azure/devops/repos/tfvc/destroy-command-team-foundation-version-control)

> [!success]- Question 30 · Problem–solution · 1 pt · Compare code and resolve version conflicts
> **Answer:** **Yes**
>
> > `tf rollback /changeset:` negates the specified changeset by creating pending changes in your workspace — the command-line equivalent of *Rollback Entire Changeset*. It doesn't remove the changeset from history.
>
> Study note: M04 §1.7 · §2.1 · [Rollback command (TFVC)](https://learn.microsoft.com/azure/devops/repos/tfvc/rollback-command-team-foundation-version-control)

### Score by skill area

| Objective | Skill | Questions | Points | Yours |
|---|---|---|---|---|
| Customize finance and operations apps by using Visual Studio | Create and manage extension models | 1, 8, 11 | 6 | ___ |
| Customize finance and operations apps by using Visual Studio | Manage metadata by using Application Explorer | 9, 10 | 4 | ___ |
| Customize finance and operations apps by using Visual Studio | Synchronize data dictionary changes with the application database | 2, 14, 15 | 6 | ___ |
| Customize finance and operations apps by using Visual Studio | Create elements by using element designers | 12, 13 | 4 | ___ |
| Customize finance and operations apps by using Visual Studio | Perform debugging activities | 7, 16, 17 | 6 | ___ |
| Manage source code and artifacts by using Azure DevOps version control | Create, check out, review, and check in code | 18, 19 | 5 | ___ |
| Manage source code and artifacts by using Azure DevOps version control | Maintain project artifacts | 6, 20 | 6 | ___ |
| Manage source code and artifacts by using Azure DevOps version control | Branch and merge code · **retired 18 Dec 2026** | 3, 21 | 3 | ___ |
| Manage source code and artifacts by using Azure DevOps version control | Compare code and resolve version conflicts | 22, 28, 29, 30 | 6 | ___ |
| Manage source code and artifacts by using Azure DevOps version control | Choose a version control system · **retired 18 Dec 2026** | 4, 23 | 3 | ___ |
| Manage source code and artifacts by using Azure DevOps version control | Implement continuous integration and continuous delivery (CI/CD) · **retired 18 Dec 2026** | 5, 24, 25, 26, 27 | 10 | ___ |
| Customize finance and operations apps by using Visual Studio | **New 18 Dec 2026:** troubleshoot data dictionary sync | M03 T01–T05 | — | ___ |
| Manage source code and artifacts by using Azure DevOps and GitHub version control | **New 18 Dec 2026:** GitHub | M04 G01–G07 | — | ___ |
| | **Total** | | **59** | ___ |
| | **Total on the 18 Dec 2026 outline** (live rows only) | | **43** | ___ |

*The 70% practice line is 41 points (30 of the 43 live points). The real exam's 700 is a scaled score, not a percentage.*


---

**Sources:** questions are original, written from the Microsoft Learn pages cited in each answer (retrieved Oct 2026) and from Microsoft's published exam formats ([Exam duration and exam experience](https://learn.microsoft.com/credentials/support/exam-duration-exam-experience) · [Exam scoring and score reports](https://learn.microsoft.com/en-us/credentials/certifications/exam-scoring-reports) · [MB-500 study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/mb-500)). No leaked exam content was used.
