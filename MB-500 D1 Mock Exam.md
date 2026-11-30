---
title: "MB-500 · Domain 1 Mock Exam"
aliases:
  - D1 Mock Exam
tags:
  - mb500
  - mb500/mock
  - mb500/d1
domain: D1
items: 30
points: 52
duration_minutes: 60
interactive: https://claude.ai/artifact/DEQB5xjS9RtyhjVXqffZeL
created: 2026-10-14
outline: 2026-01-30
updated: 2026-11-30
---

# MB-500 · Domain 1 Mock Exam

> One hour, one scenario, three sections. Sit it like the real thing: clock running, no notes, Microsoft Learn only if a question truly needs it.

> [!info] Take it interactively
> **[Open the timed exam simulator](https://claude.ai/artifact/DEQB5xjS9RtyhjVXqffZeL)** — countdown clock, flag for review, review screens, locked problem–solution series, and a score report by skill area with a full answer review.
> This note holds the same 30 items on paper, with the answer key folded at the end.
>
> ← [[MB-500 Master Index]] · Study notes: [[MB-500 M01 Architecture and Ecosystem|M01]] · [[MB-500 M02 ALM and Environment Management|M02]]

> [!warning] Written for the 30 Jan 2026 outline — read with the 18 Dec 2026 changes
> - **Retired skills:** *Extend functionality into the Microsoft ecosystem* (Q2, Q11–Q14) and *Issue Search* (Q7, Q16). Still worth answering — the ecosystem items feed D6 — but leave them out of your D1 score.
> - **New skill not in this mock:** *Differentiate AI development tools* → [[MB-500 M01 Architecture and Ecosystem#5.4 New for 18 Dec 2026 — AI development tools|M01 §5.4]] (N01–N09).
> - On the new outline this mock is worth **43 points**; the 70% practice line is **30**.

**Format:**

- 30 items · 52 points · 60 minutes.
- Sections in order: **1** Case study (7) → **2** Questions (17) → **3** Problem–solution series (6).
- One point per correct selection on multi-part items. No penalty for guessing.

**Exam rules simulated:**

- You can't return to a section after you leave it.
- Series answers lock as soon as you move on.
- The real MB-500 is 100 minutes with 40–60 questions and a scaled score of 1–1,000 (700 passes).

---

## Section 1 · Case study

> This section has **7 questions** about one scenario, Fabrikam Mining. You can switch between the scenario tabs and the questions as often as you like, flag questions, and review your answers before you leave the section. **After you end this section, you can't return to it.**

### Case study · Fabrikam Mining

#### Overview

Fabrikam Mining is a mid-sized mining group headquartered in Johannesburg, South Africa. It runs three mines in South Africa and one mine, **Kopjes**, in a neighbouring jurisdiction referred to here as **Sector 4**.

Fabrikam is replacing Dynamics AX 2012 R3 with Dynamics 365 Finance and Dynamics 365 Supply Chain Management. Contoso Consulting is the implementation partner. The project is eligible for FastTrack.

#### Existing environment

- Dynamics AX 2012 R3 runs on-premises in a Johannesburg datacenter.
- A pilot of finance and operations apps ran in 2025. Its Lifecycle Services (LCS) implementation project is still in use, with a Tier 2 sandbox (UAT) and a production slot.
- Four developers work on Tier 1 cloud-hosted VMs in the same LCS project. One cloud-hosted VM is the build agent.
- Fabrikam has an Azure subscription in the same Microsoft Entra tenant, used for other workloads. The IT manager wants to "run Finance on our own Azure VMs to keep control".
- Dynamics 365 Customer Service is live in its own Dataverse environment on the same tenant.
- An ISV solution named **FabFleet** is installed in every finance and operations environment. Its licence wasn't renewed.
- An Azure Event Grid test harness receives business events from UAT.

#### Requirements

**Business requirements**


- **B1** Field supervisors must approve purchase requisitions in a Power Apps canvas app. Requisition data must not be copied out of finance and operations apps.
- **B2** Customer and account master data must be shared with Dynamics 365 Customer Service in near-real time. Both applications run business logic against their own local copy of the data.
- **B3** The board wants Copilot capabilities and analytical workspaces.
- **B4** Ledger data for the Kopjes mine must be stored inside Sector 4. Sector 4 has no Azure region.


**Technical requirements**


- **T1** New developer environments must follow Microsoft's current direction. Developers write X++ on their own computers and debug it against a cloud runtime.
- **T2** Every production release must contain all custom and ISV models. Partial deployments aren't allowed.
- **T3** Testers need production configuration and master data in a developer environment, using as little storage as possible.
- **T4** The go-live date must be visible to FastTrack in the Dynamics 365 Implementation Portal.
- **T5** FabFleet must be removed from every environment, including production.

#### Problem statements

- **P1** After last week's refresh of UAT from production, the Event Grid test harness stopped receiving events, and testers couldn't sign in.
- **P2** A developer applied the latest Microsoft binary update to the build VM before UAT. Since then, AOT packages produced on the build VM fail to apply to UAT.
- **P3** A developer found the fix for a vendor-invoice tax issue by selecting **View changes** in Issue Search, and plans to paste that code into Fabrikam's extension model.

---

### Question 1 · Choose one

You need to recommend a deployment option for the Kopjes mine that meets requirement B4. What should you recommend?

- A. A cloud deployment in the nearest Azure region, protected with customer-managed keys
- B. Finance + Operations (on-premises) running on virtual machines in Fabrikam's Azure subscription
- C. Finance + Operations (on-premises) in a datacenter inside Sector 4, accepting that Copilot and analytical workspaces aren't available for that deployment
- D. A cloud deployment with its Tier 2 sandbox hosted inside Sector 4

### Question 2 · Hot area

You need to recommend an integration technology for requirements B1 and B2. What should you recommend for each requirement?

*NOTE: Each correct selection is worth one point.*

**Answer area**

- **B1 — requisition approvals in Power Apps:** ☐ Dual-write · ☐ Virtual entities · ☐ Business events · ☐ A recurring Data management export
- **B2 — customer and account data with Customer Service:** ☐ Dual-write · ☐ Virtual entities · ☐ Business events · ☐ A recurring Data management export

### Question 3 · Choose two

You need to explain problem P1 to the test lead. Which two effects of the database refresh explain the symptoms? Each correct answer presents part of the solution.

*NOTE: Each correct selection is worth one point.*

- A. Business events aren't supported in Tier 2 sandbox environments.
- B. Service endpoints for business events and data events are removed from the target environment.
- C. Event Grid endpoints must be registered again after every service update.
- D. All users except the Admin user are set to Disabled.
- E. The refreshed database stays read-only until someone signs off the operation.

### Question 4 · Choose one

You need to resolve problem P2 and prevent it from happening again. What should you do?

- A. Merge the binary update and the AOT package in the Asset library, and apply the merged package to the build VM.
- B. Rebuild the AOT package with Build Pre-Compiled Forms selected.
- C. Apply the AOT package to UAT from the command line by using AXUpdateInstaller.
- D. Bring UAT and production to the new binary version first, and update the build VM only after the targets are on the same or a later version.

### Question 5 · Choose one

You need to meet requirement T5. Which approach should you use?

- A. Remove all references to FabFleet from Fabrikam's models, then apply a package that excludes FabFleet and lists FabFleet in a ModuleToRemove.txt file in AOSService\Scripts.
- B. Build an AOT deployable package that omits FabFleet, apply it to UAT, and promote the UAT update to production.
- C. Delete the FabFleet folder from PackagesLocalDirectory in each environment.
- D. Submit a service request to the Dynamics Service Engineering team.

### Question 6 · Yes / No

For each of the following statements, select Yes if the statement is true. Otherwise, select No.

*NOTE: Each correct selection is worth one point.*

| Statement | Yes | No |
|---|:-:|:-:|
| To meet T1, the developers should deploy new DEVTEST cloud-hosted environments from LCS. | ☐ | ☐ |
| To meet T3, you can copy the LCS production environment into a Unified Developer Environment by using a transactionless copy. | ☐ | ☐ |
| To meet T4, Contoso Consulting should edit the go-live date on the project's Summary tab in the Implementation Portal. | ☐ | ☐ |

### Question 7 · Choose one

What should the developer do about problem P3?

- A. Paste the code into an extension class in Fabrikam's model, because extensions are supported.
- B. Select Download hotfix in Issue Search and apply the hotfix directly to production.
- C. Find the quality or service update that contains the fix, and apply it through the normal sandbox-then-production process.
- D. Overlayer the Application Suite method with the code from View changes.

---

## Section 2 · Questions

> This section has **17 questions**. You can flag questions for review and return to any question in this section until you end it. **After you end this section, you can't return to it.**

### Question 8 · Choose one

An on-premises environment no longer reports its status in Lifecycle Services, and an Apply updates request stays queued. Which component should you check first?

- A. The AOS on an AOSNodeType node
- B. SQL Server Reporting Services on a ReportServerType node
- C. The Finance + Operations application group in AD FS
- D. The LCS local agent on an OrchestratorType node

### Question 9 · Yes / No

You're comparing cloud and on-premises deployments for a customer. For each of the following statements, select Yes if the statement is true. Otherwise, select No.

*NOTE: Each correct selection is worth one point.*

| Statement | Yes | No |
|---|:-:|:-:|
| On-premises environments support business events only if internet connectivity is available or custom endpoints are implemented inside the intranet. | ☐ | ☐ |
| On-premises users can author Power BI reports by connecting Power BI Desktop to the OData endpoint. | ☐ | ☐ |
| Trace Parser is available for on-premises environments. | ☐ | ☐ |
| In on-premises environments, PerfTimer shows both client and server results. | ☐ | ☐ |

### Question 10 · Choose one

Users of a Finance + Operations (on-premises) environment can't sign in through the Excel add-in. What should you configure?

- A. Enable Windows Integrated Authentication for intranet connections in AD FS.
- B. Enable Cross-Origin Resource Sharing (CORS) headers in AD FS for the Office add-in origin.
- C. Register the add-in as an application in Microsoft Entra ID.
- D. Switch the environment's application sign-in from AD FS to Microsoft Entra ID.

### Question 11 · Choose two

From LCS, you set up the Power Platform integration for a sandbox and select the **Dynamics 365 standard** template. Which two capabilities are available without installing anything else? Each correct answer presents a complete solution.

*NOTE: Each correct selection is worth one point.*

- A. Virtual entities for finance and operations apps
- B. Dual-write application maps for customers and vendors
- C. Finance and operations business events in Dataverse
- D. Project Operations solutions

### Question 12 · Choose one

A Power Automate flow must run every time a vendor record is created, updated, or deleted in finance and operations apps. The Power Platform integration is enabled. Which trigger should you use?

- A. Fin & Ops connector — When a Business Event occurs
- B. Dataverse connector — When an action is performed
- C. Dataverse connector — When a row is added, modified, or deleted, on the vendor virtual table
- D. A Recurrence trigger that runs an OData query every five minutes

### Question 13 · Choose one

A BI team reads the CSV files that Export to Azure Data Lake produces. They want a fully managed replacement that doesn't copy data outside the Dataverse governance boundary. What should you recommend?

- A. Link to Microsoft Fabric
- B. Bring your own database (BYOD)
- C. Azure Synapse Link for Dataverse with a firewall-restricted storage account
- D. Data management recurring export jobs

### Question 14 · Choose one

Makers who work in a Dataverse environment on a partner's Microsoft Entra tenant need to read and write finance and operations data in the customer's tenant, without copying it. What should you do?

- A. Enable virtual entities between the two tenants.
- B. Enable dual-write between the two tenants.
- C. Add the partner's tenant to the OData endpoint's CORS list.
- D. Link the finance and operations environment to a Dataverse environment in the customer's tenant, and use virtual entities there.

### Question 15 · Hot area

You're configuring security for an LCS project. Each user must get the least-privileged role that meets their requirement. Which role should you assign to each user?

*NOTE: Each correct selection is worth one point.*

**Answer area**

- **Ayanda must deploy, start and stop cloud-hosted environments, but must not be able to delete the project:** ☐ Project owner · ☐ Environment manager · ☐ Project team member · ☐ Operations user
- **Ben needs only the Asset library, Issue search, Updates and cloud-powered support:** ☐ Project owner · ☐ Environment manager · ☐ Project team member · ☐ Operations user
- **Chloé must invite users in any role and be able to delete the project:** ☐ Project owner · ☐ Environment manager · ☐ Project team member · ☐ Operations user

### Question 16 · Choose one

You suspect a known issue in the `run` method of the `PurchFormLetter` class. Which Issue Search query targets that method?

- A. `PurchFormLetter.run()`
- B. `$\Classes\PurchFormLetter#run`
- C. `type:class,method name:PurchFormLetter`
- D. `KB:PurchFormLetter#run`

### Question 17 · Choose two

You need an editable version of a published asset from the Shared asset library. Later, you want your edited version to be available to other projects in your tenant. Which two actions should you perform? Each correct answer presents part of the solution.

*NOTE: Each correct selection is worth one point.*

- A. In the project Asset library, select Import, and then edit the imported asset.
- B. In the project Asset library, select the asset and select Copy.
- C. Upload a new version of the asset in the project Asset library.
- D. Select Save to my library, and then have a tenant admin promote the asset to the Organization scope.

### Question 18 · Hot area

You need to give a developer the current UAT database on their Tier 1 cloud-hosted VM. Complete the process by selecting the correct option for each step.

*NOTE: Each correct selection is worth one point.*

**Answer area**

- **On the UAT environment page, use:** ☐ Maintain › Move database › Export database · ☐ Maintain › Apply updates · ☐ History › Environment changes · ☐ Monitoring › Activity
- **The .bacpac file is stored in:** ☐ Asset library › Database backups · ☐ Asset library › Data packages · ☐ The Shared asset library · ☐ UAT's Azure blob storage
- **On the VM, restore it by using:** ☐ SqlPackage.exe /a:import into a new database name · ☐ LCS › Move database › Import database · ☐ SqlPackage.exe /a:import over the existing AxDB · ☐ The Data management workspace

### Question 19 · Build list

A sandbox and the production environment were deployed through self-service deployment. You need to deploy a validated customization to production. Which four actions should you perform in sequence? To answer, move the appropriate actions from the list of actions to the answer area and arrange them in the correct order.

**Actions**

- On the sandbox, open History › Environment changes and mark the update as a release candidate.
- Upload the combined AOT deployable package to the project Asset library and wait for validation.
- In the Asset library, mark the package as a release candidate.
- On production, select Maintain › Update environment, select the sandbox and the update, set the downtime start, and select Schedule.
- Submit a Sandbox to Production service request.
- On the sandbox, select Maintain › Apply updates, enter a unique update name, and apply the package.
- On production, select Maintain › Apply updates and select the AOT package.

**Answer area**

1. ____
2. ____
3. ____
4. ____

### Question 20 · Choose one

To reduce downtime, you want to merge packages in the Asset library before applying them to a sandbox. Which combination can you merge?

- A. A Microsoft binary update package and an AOT deployable package
- B. A Microsoft binary update package and a Commerce deployable package
- C. Two AOT deployable packages from different build pipelines
- D. A platform update package and an application and platform binary update package

### Question 21 · Choose two

Which two statements about applying packages are true? Each correct answer presents a complete solution.

*NOTE: Each correct selection is worth one point.*

- A. LCS can apply an application (AOT) deployable package to a build environment.
- B. LCS can apply binary updates and data upgrade packages to a build environment.
- C. For its AOT packages to apply, a dev or build environment must be on the same or a lower version than the target environment.
- D. A package uploaded to the Asset library can be applied immediately, before validation finishes.

### Question 22 · Choose one

A customer paused the most recent service update for UAT and production. They now want to pause the next service update too. What happens?

- A. They can pause it, because up to three consecutive updates can be paused.
- B. They can't pause it. Microsoft applies the update to the default sandbox first, and then to production and the other sandboxes.
- C. They can pause it if they pause production only.
- D. They can pause it by pausing each additional sandbox independently.

### Question 23 · Hot area

You're working with a Unified Developer Environment (UDE). Select the correct option for each task.

*NOTE: Each correct selection is worth one point.*

**Answer area**

- **Create the developer-focused environment by using:** ☐ The New environment pane in the Power Platform admin center · ☐ Windows PowerShell: New-AdminPowerAppEnvironment with DevToolsEnabled=true · ☐ LCS › Cloud-hosted environments › Add · ☐ PowerShell 7: Copy-PowerAppEnvironment
- **Deploy only the changes since the last deployment, without database synchronization, by using:** ☐ Deploy › Deploy models… · ☐ Right-click the project › Deploy model for project · ☐ Dynamics 365 › Synchronize database… · ☐ Build models with Deploy to connected online environment
- **End a debugging session without restarting the runtime by using:** ☐ Stop Debugging · ☐ Detach All · ☐ Restart from the Power Platform admin center · ☐ Close the browser tab

### Question 24 · Yes / No

For each of the following statements about the Dynamics 365 Implementation Portal, select Yes if the statement is true. Otherwise, select No.

*NOTE: Each correct selection is worth one point.*

| Statement | Yes | No |
|---|:-:|:-:|
| A finance and operations implementation must complete the go-live readiness review before the production environment can be deployed. | ☐ | ☐ |
| Telemetry insights results appear as soon as telemetry is set up. | ☐ | ☐ |
| Project admins can add users to a project and remove them. | ☐ | ☐ |
| A project admin can edit the LCS ID shown on the project's Summary tab. | ☐ | ☐ |

---

## Section 3 · Problem–solution series

> This section has **two series of 3 questions**. Each question in a series presents the same scenario with a unique solution that might meet the stated goal. Some series might have more than one correct solution, and others might have none. **After you answer a question in this section, you can't return to it.** These questions don't appear on a review screen.

### Question 25 · Problem–solution

> *Series A.* You're a developer on Fabrikam's team. You need a developer environment where you write X++ in Visual Studio on your own computer and debug it against a cloud runtime. The environment must follow Microsoft's current direction for new developer environments.

**Solution:** In LCS, you deploy a DEVTEST › Development cloud-hosted environment into Fabrikam's Azure subscription.

Does this meet the goal?

- A. Yes
- B. No

### Question 26 · Problem–solution

> *Series A.* You're a developer on Fabrikam's team. You need a developer environment where you write X++ in Visual Studio on your own computer and debug it against a cloud runtime. The environment must follow Microsoft's current direction for new developer environments.

**Solution:** From Windows PowerShell, you run New-AdminPowerAppEnvironment with the D365_FinOps_Finance template and DevToolsEnabled=true. You then connect Visual Studio 2022 to the environment by using the Power Platform Tools extension.

Does this meet the goal?

- A. Yes
- B. No

### Question 27 · Problem–solution

> *Series A.* You're a developer on Fabrikam's team. You need a developer environment where you write X++ in Visual Studio on your own computer and debug it against a cloud runtime. The environment must follow Microsoft's current direction for new developer environments.

**Solution:** In the Power Platform admin center, you create a sandbox environment, add a Dataverse data store, enable Dynamics 365 apps, and choose the Finance template.

Does this meet the goal?

- A. Yes
- B. No

### Question 28 · Problem–solution

> *Series B.* Developers who work on Tier 1 cloud-hosted VMs need a copy of current production data in their own database to reproduce a defect.

**Solution:** You refresh UAT from production, export the UAT database to the Asset library, and import the .bacpac file into a new database on each VM by using SqlPackage.

Does this meet the goal?

- A. Yes
- B. No

### Question 29 · Problem–solution

> *Series B.* Developers who work on Tier 1 cloud-hosted VMs need a copy of current production data in their own database to reproduce a defect.

**Solution:** On the production environment, you select Maintain › Move database › Export database, and then import the .bacpac file on each VM.

Does this meet the goal?

- A. Yes
- B. No

### Question 30 · Problem–solution

> *Series B.* Developers who work on Tier 1 cloud-hosted VMs need a copy of current production data in their own database to reproduce a defect.

**Solution:** In the Power Platform admin center, you copy the LCS production environment to the cloud-hosted VMs by using the Everything option.

Does this meet the goal?

- A. Yes
- B. No

---

## Answer key

> [!warning] Sit the exam first
> Each answer is folded. Score yourself, then use the table at the end to see which skill areas need another pass.

> [!success]- Question 1 · Choose one · 1 pt · Differentiate between the cloud and on-premises versions
> **Answer:** **C.** Finance + Operations (on-premises) in a datacenter inside Sector 4, accepting that Copilot and analytical workspaces aren't available for that deployment
>
> > Sector 4 has no Azure region, so no cloud option keeps ledger data in-country. On-premises is **not supported on any public cloud, including Azure**, so the IT manager's idea of using Fabrikam's own Azure VMs fails. The supported hosts are a customer datacenter, Azure Stack HCI or Azure Stack Hub. On-premises loses cloud-only features such as Copilot and analytical workspaces, so B3 can't be met for that deployment. Also check the regulator against the fact that LCS keeps project data in US datacenters.
>
> Study note: M01 §1.4 · [Deployment options](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/deployment/choose-deployment-type) · [Comparison of cloud and on-premises features](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/get-started/cloud-prem-comparison) · [On-premises deployment overview](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/deployment/on-premises-overview)

> [!success]- Question 2 · Hot area · 2 pts · Extend functionality into the Microsoft ecosystem
> **Answer:** B1 — requisition approvals in Power Apps: **Virtual entities**<br>B2 — customer and account data with Customer Service: **Dual-write**
>
> > **B1:** virtual entities give Power Platform full CRUD over finance and operations data without copying it. **B2:** dual-write is for overlapping master data, such as Customer/Account, where both apps run logic against their own local copy. It synchronizes both ways in near-real time.
>
> Study note: M01 §1.5 · §3.3 · [Power Platform integration with finance and operations apps](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/power-platform/overview)

> [!success]- Question 3 · Choose two · 2 pts · Manage environments by using Lifecycle Services
> **Answer:** **B.** Service endpoints for business events and data events are removed from the target environment. · **D.** All users except the Admin user are set to Disabled.
>
> > A refresh removes the business-event and data-event endpoints, so the Event Grid harness goes quiet. It also disables every user except Admin, so the admin can clean or obfuscate data before letting people back in. Other refresh side effects: batch jobs set to Withhold, dual-write configuration removed, entity change tracking disabled, blob attachments not copied.
>
> Study note: M02 §1.6 · [Refresh database](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/database/database-refresh)

> [!success]- Question 4 · Choose one · 1 pt · Manage package deployments between environments
> **Answer:** **D.** Bring UAT and production to the new binary version first, and update the build VM only after the targets are on the same or a later version.
>
> > AOT packages apply only when the dev or build environment's version is **the same as or lower than** the target's. Apply Microsoft binary updates to sandbox and production first, and to dev/build last. LCS can't apply AOT packages to a build environment anyway, and Tier 2 environments have no RDP for command-line installs.
>
> Study note: M02 §1.5 · [Apply updates to cloud environments](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/deployment/apply-deployable-package-system)

> [!success]- Question 5 · Choose one · 1 pt · Manage package deployments between environments
> **Answer:** **A.** Remove all references to FabFleet from Fabrikam's models, then apply a package that excludes FabFleet and lists FabFleet in a ModuleToRemove.txt file in AOSService\Scripts.
>
> > `ModuleToRemove.txt` in `package\AOSService\Scripts` is the supported uninstall path, and its result can be promoted to production. Omitting the module works in a sandbox with a warning, but **blocks promotion** of that image to production. Tier 2+ environments have no file-system access, and service requests are deprecated.
>
> Study note: M02 §1.5 · §2.5 · [Uninstall a package](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/deployment/uninstall-deployable-package) · [Update an environment (self-service)](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/deployment/updateenvironment-newinfrastructure) · [Removed or deprecated platform features](https://learn.microsoft.com/dynamics365/fin-ops-core/fin-ops/get-started/removed-deprecated-features-platform-updates)

> [!success]- Question 6 · Yes / No · 3 pts · Manage UDE developer environments in Power Platform admin center
> **Answer:** 1. **No** · 2. **Yes** · 3. **No**
>
> > **1 No:** Microsoft's direction is the Unified Developer Environment (UDE) in the Power Platform admin center. Power Platform integration for cloud-hosted VMs is deprecated, and they can't be migrated to PPAC. **2 Yes:** copying LCS production into a UDE is supported, and a transactionless copy truncates finance and operations transaction tables to save storage. **3 No:** the go-live date is read-only in the portal. Change it in the LCS *Deploy* methodology milestone, and it syncs within a day.
>
> Study note: M02 §1.6–1.8 · [Unified developer experience for finance and operations apps](https://learn.microsoft.com/power-platform/developer/unified-experience/finance-operations-dev-overview) · [Enable Power Platform integration](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/power-platform/enable-power-platform-integration) · [Copy a Lifecycle Services environment to a unified environment](https://learn.microsoft.com/power-platform/admin/unified-experience/tutorial-copy-lifecycle-services-environment-unified-environment) · [Manage projects in the Implementation Portal](https://learn.microsoft.com/dynamics365/guidance/implementation-portal/manage-projects)

> [!success]- Question 7 · Choose one · 1 pt · Research and resolve issues by using Issue Search
> **Answer:** **C.** Find the quality or service update that contains the fix, and apply it through the normal sandbox-then-production process.
>
> > Code shown by **View changes** is for reference only. Inserting it manually creates unsupported customized objects that the customer then owns. Since version 8.1 there are no granular X++ hotfixes: application and platform fixes ship together in cumulative updates, which go to a sandbox before production.
>
> Study note: M02 §1.3 · [Issue search in Lifecycle Services](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/lifecycle-services/issue-search-lcs) · [Apply updates to cloud environments](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/deployment/apply-deployable-package-system)

> [!success]- Question 8 · Choose one · 1 pt · Differentiate between the cloud and on-premises versions
> **Answer:** **D.** The LCS local agent on an OrchestratorType node
>
> > LCS manages on-premises environments through the **local agent**, installed on an **OrchestratorType** node. Those are the Service Fabric primary nodes that host deployment and servicing logic. If LCS can't reach the agent, status and servicing stall.
>
> Study note: M01 §1.4 · [On-premises deployment overview](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/deployment/on-premises-overview) · [Set up and deploy on-premises environments (10.0.32 and later)](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/deployment/setup-deploy-on-premises-latest)

> [!success]- Question 9 · Yes / No · 4 pts · Differentiate between the cloud and on-premises versions
> **Answer:** 1. **Yes** · 2. **No** · 3. **Yes** · 4. **No**
>
> > From Microsoft's feature comparison: business events on-premises need internet or custom intranet endpoints. *Authoring Power BI reports with OData using Power BI Desktop or Excel Power Query* is cloud-only, even though on-premises integrates with Power BI Desktop in other ways. Trace Parser exists on both. On-premises PerfTimer shows **client results only**.
>
> Study note: M01 §3.2 · [Comparison of cloud and on-premises features](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/get-started/cloud-prem-comparison)

> [!success]- Question 10 · Choose one · 1 pt · Differentiate between the cloud and on-premises versions
> **Answer:** **B.** Enable Cross-Origin Resource Sharing (CORS) headers in AD FS for the Office add-in origin.
>
> > The on-premises setup guide says sign-in through the Office add-ins needs CORS headers enabled in AD FS: `Set-AdfsResponseHeaders -EnableCORS $true` plus `-CORSTrustedOrigins`. The same guide recommends *disabling* Windows Integrated Authentication unless AD FS is configured for mixed environments. On-premises application sign-in uses AD FS, not Entra ID.
>
> Study note: M01 §1.4 · [Set up and deploy on-premises environments (10.0.32 and later)](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/deployment/setup-deploy-on-premises-latest)

> [!success]- Question 11 · Choose two · 2 pts · Extend functionality into the Microsoft ecosystem
> **Answer:** **A.** Virtual entities for finance and operations apps · **C.** Finance and operations business events in Dataverse
>
> > The standard template enables add-ins, virtual entities, business events and the dual-write *platform* components, but no dual-write **application maps**. Those come with *Dynamics 365 standard with Dual-write*. Project Operations solutions need the Project Operations template.
>
> Study note: M01 §1.5 · [Connect finance and operations apps with a new Dataverse instance](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/power-platform/environment-lifecycle-connect-finops-new-dv)

> [!success]- Question 12 · Choose one · 1 pt · Extend functionality into the Microsoft ecosystem
> **Answer:** **C.** Dataverse connector — When a row is added, modified, or deleted, on the vendor virtual table
>
> > Create/update/delete notifications are **data events**, which the Dataverse connector's *When a row is added, modified, or deleted* trigger subscribes to. Business events, raised by business processes, use *When a Business Event occurs* or *When an action is performed*. Polling is the anti-pattern.
>
> Study note: M01 §3.3 · [Business events in Power Automate](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/business-events/business-events-flow)

> [!success]- Question 13 · Choose one · 1 pt · Extend functionality into the Microsoft ecosystem
> **Answer:** **A.** Link to Microsoft Fabric
>
> > Export to Azure Data Lake stops permanently on 30 Nov 2026. **Link to Microsoft Fabric** is the no-copy, fully managed option Microsoft recommends for transitions, and the data stays inside the Dataverse governance boundary. Azure Synapse Link exports to *your* storage account, which is a copy.
>
> Study note: M01 §1.5 · [Transition from legacy data integration services](https://learn.microsoft.com/power-apps/maker/data-platform/azure-synapse-link-transition-from-fno) · [Removed or deprecated platform features](https://learn.microsoft.com/dynamics365/fin-ops-core/fin-ops/get-started/removed-deprecated-features-platform-updates)

> [!success]- Question 14 · Choose one · 1 pt · Extend functionality into the Microsoft ecosystem
> **Answer:** **D.** Link the finance and operations environment to a Dataverse environment in the customer's tenant, and use virtual entities there.
>
> > Virtual entities **aren't supported across tenants**: the Power Platform environment must be on the same Entra tenant as the finance and operations environment, and each side links to exactly one environment. Dual-write copies data, which breaks the no-copy constraint.
>
> Study note: M01 §1.5 · [Configure Dataverse virtual entities](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/power-platform/admin-reference)

> [!success]- Question 15 · Hot area · 3 pts · Manage environments by using Lifecycle Services
> **Answer:** Ayanda must deploy, start and stop cloud-hosted environments, but must not be able to delete the project: **Environment manager**<br>Ben needs only the Asset library, Issue search, Updates and cloud-powered support: **Operations user**<br>Chloé must invite users in any role and be able to delete the project: **Project owner**
>
> > **Environment manager:** all tools, and can manage cloud-hosted environments. **Operations user:** limited to Asset library, System diagnostics, Issue search, Cloud-powered support, Updates and Cloud-hosted environments. **Project owner:** all tools, adds users in any role, deletes the project. A Project team member can't manage cloud-hosted environments.
>
> Study note: M02 §1.2 · [Configure Lifecycle Services security](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/lifecycle-services/configure-lcs-security)

> [!success]- Question 16 · Choose one · 1 pt · Research and resolve issues by using Issue Search
> **Answer:** **B.** `$\Classes\PurchFormLetter#run`
>
> > Issue Search accepts AOT object paths in the form `$\ObjectType\Object#Method`. Option C is Visual Studio *Metadata search* syntax — the wrong tool. Keywords, KB numbers and AND/OR also work in Issue Search.
>
> Study note: M02 §1.3 · [Issue search in Lifecycle Services](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/lifecycle-services/issue-search-lcs)

> [!success]- Question 17 · Choose two · 2 pts · Perform activities that require asset libraries
> **Answer:** **B.** In the project Asset library, select the asset and select Copy. · **D.** Select Save to my library, and then have a tenant admin promote the asset to the Organization scope.
>
> > **Import** creates a *Published* (not editable) asset. **Copy** creates a *Draft* you can edit. **Save to my library** sends the edited asset back to the Shared asset library at scope *Me*, and a tenant admin can promote it to *Organization*. Asset versions exist only in the Shared asset library.
>
> Study note: M02 §1.4 · [Asset library in Lifecycle Services](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/lifecycle-services/asset-library)

> [!success]- Question 18 · Hot area · 3 pts · Perform activities that require asset libraries
> **Answer:** On the UAT environment page, use: **Maintain › Move database › Export database**<br>The .bacpac file is stored in: **Asset library › Database backups**<br>On the VM, restore it by using: **SqlPackage.exe /a:import into a new database name**
>
> > Export runs from a **sandbox** and lands the `.bacpac` under **Database backups** in the project Asset library (50 GB limit). On a Tier 1 VM you import it manually with `SqlPackage` into a **new** database name, keeping the existing AxDB in case you need to revert. LCS *Import database* targets sandboxes, not Tier 1 VMs.
>
> Study note: M02 §1.6 · §2.6 · [Export a database](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/database/export-database) · [Golden configuration promotion](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/database/dbmovement-scenario-goldenconfig) · [Database movement operations](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/database/dbmovement-operations)

> [!success]- Question 19 · Build list · 4 pts · Manage package deployments between environments
> **Answer:** 1. Upload the combined AOT deployable package to the project Asset library and wait for validation.<br>2. On the sandbox, select Maintain › Apply updates, enter a unique update name, and apply the package.<br>3. On the sandbox, open History › Environment changes and mark the update as a release candidate.<br>4. On production, select Maintain › Update environment, select the sandbox and the update, set the downtime start, and select Schedule.
>
> > Self-service updates are **image-based**:
> > 
> > 1. Upload and validate the package.
> > 2. Apply it to the sandbox with an update name.
> > 3. Mark that **update** in the sandbox's environment history as a release candidate.
> > 4. On production, use **Update environment** and schedule.
> > Production receives the whole image, binary plus AOT package. Marking a *package* as release candidate is the older Microsoft-managed flow, and service requests are deprecated.
>
> Study note: M02 §1.5 · [Update an environment (self-service)](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/deployment/updateenvironment-newinfrastructure) · [Removed or deprecated platform features](https://learn.microsoft.com/dynamics365/fin-ops-core/fin-ops/get-started/removed-deprecated-features-platform-updates)

> [!success]- Question 20 · Choose one · 1 pt · Manage package deployments between environments
> **Answer:** **A.** A Microsoft binary update package and an AOT deployable package
>
> > A merged package contains **one package of each type**, for example one binary and one AOT package, which roughly halves downtime. A binary package and a Commerce package can't be merged. Two AOT packages are the same type. Platform update packages don't apply to version 8.1 and later.
>
> Study note: M02 §1.5 · [Apply updates to cloud environments](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/deployment/apply-deployable-package-system)

> [!success]- Question 21 · Choose two · 2 pts · Manage package deployments between environments
> **Answer:** **B.** LCS can apply binary updates and data upgrade packages to a build environment. · **C.** For its AOT packages to apply, a dev or build environment must be on the same or a lower version than the target environment.
>
> > On a build environment, LCS applies only binary updates and data upgrade packages, never an AOT deployable package. A dev/build environment newer than the target blocks its AOT packages. Packages must pass Asset library validation before they appear in Apply updates.
>
> Study note: M02 §1.2 · §1.5 · [Apply updates to cloud environments](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/deployment/apply-deployable-package-system)

> [!success]- Question 22 · Choose one · 1 pt · Manage environments by using Lifecycle Services
> **Answer:** **B.** They can't pause it. Microsoft applies the update to the default sandbox first, and then to production and the other sandboxes.
>
> > Since 19 Feb 2024 you can pause only **one** consecutive service update. Four updates ship each year and at least two must be taken. An environment that falls too far behind is auto-updated: the default Tier 2 sandbox first, then production and the other sandboxes seven days later. Additional sandboxes can't be paused on their own.
>
> Study note: M02 §1.5 · [Pause service updates through Lifecycle Services](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/lifecycle-services/pause-service-updates) · [One Version service updates FAQ](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/get-started/one-version) · [Configure service updates through Lifecycle Services](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/lifecycle-services/configure-service-updates)

> [!success]- Question 23 · Hot area · 3 pts · Manage UDE developer environments in Power Platform admin center
> **Answer:** Create the developer-focused environment by using: **Windows PowerShell: New-AdminPowerAppEnvironment with DevToolsEnabled=true**<br>Deploy only the changes since the last deployment, without database synchronization, by using: **Right-click the project › Deploy model for project**<br>End a debugging session without restarting the runtime by using: **Detach All**
>
> > The admin center UI can't currently create a **developer-focused** environment. Use **Windows PowerShell** (not PowerShell 7) with `DevToolsEnabled=true`. **Deploy model for project** deploys the changes since the last deployment and never synchronizes. **Stop** restarts the runtime, so use **Detach All**.
>
> Study note: M02 §1.7 · §2.2 · [Provision a new environment with an ERP-based template](https://learn.microsoft.com/power-platform/admin/unified-experience/tutorial-deploy-new-environment-with-erp-template) · [Write, deploy, and debug X++ code](https://learn.microsoft.com/power-platform/developer/unified-experience/finance-operations-debug) · [Unified developer experience FAQ](https://learn.microsoft.com/power-platform/developer/unified-experience/finance-operations-faq)

> [!success]- Question 24 · Yes / No · 4 pts · Manage environments by using the Implementation portal
> **Answer:** 1. **Yes** · 2. **No** · 3. **Yes** · 4. **No**
>
> > **1 Yes:** the go-live readiness review is mandatory; at *Complete*, Microsoft switches on the production slot. **2 No:** results start appearing about 24 hours after setup. **3 Yes:** the Admin tab lets project admins add and remove users and admins. **4 No:** LCS ID, Tenant ID and LCS go-live date are linked in the back end and can't be edited in the portal.
>
> Study note: M02 §1.8 · [Conduct project reviews](https://learn.microsoft.com/dynamics365/guidance/implementation-portal/conduct-project-reviews) · [Telemetry insights overview](https://learn.microsoft.com/dynamics365/guidance/implementation-portal/telemetry-insights) · [Manage projects in the Implementation Portal](https://learn.microsoft.com/dynamics365/guidance/implementation-portal/manage-projects)

> [!success]- Question 25 · Problem–solution · 1 pt · Manage UDE developer environments in Power Platform admin center
> **Answer:** **No**
>
> > A cloud-hosted VM runs the whole stack on the VM, rather than X++ on a cloud runtime. Its Power Platform integration is deprecated, and it can't be migrated to the Power Platform admin center. Microsoft's direction for new developer environments is the UDE.
>
> Study note: M02 §1.7 · [Unified developer experience for finance and operations apps](https://learn.microsoft.com/power-platform/developer/unified-experience/finance-operations-dev-overview) · [Enable Power Platform integration](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/power-platform/enable-power-platform-integration) · [Migrate environments from LCS to Power Platform admin center (preview)](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/lifecycle-services/migrate-lifecycle-services-environments-power-platform-admin-center)

> [!success]- Question 26 · Problem–solution · 1 pt · Manage UDE developer environments in Power Platform admin center
> **Answer:** **Yes**
>
> > This is the documented way to provision a developer-focused UDE. Visual Studio with the Power Platform Tools extension downloads the finance and operations tools and metadata, so you compile locally, deploy, and debug against the cloud runtime.
>
> Study note: M02 §1.7 · §2.2 · [Provision a new environment with an ERP-based template](https://learn.microsoft.com/power-platform/admin/unified-experience/tutorial-deploy-new-environment-with-erp-template) · [Write, deploy, and debug X++ code](https://learn.microsoft.com/power-platform/developer/unified-experience/finance-operations-debug)

> [!success]- Question 27 · Problem–solution · 1 pt · Manage UDE developer environments in Power Platform admin center
> **Answer:** **No**
>
> > This creates an environment with finance and operations apps, but not a **developer-focused** one. Microsoft states that you can't currently use the UI to create developer-focused sandboxes; that needs PowerShell with `DevToolsEnabled=true`. A UDE and a unified sandbox can't be converted into each other later.
>
> Study note: M02 §1.7 · [Provision a new environment with an ERP-based template](https://learn.microsoft.com/power-platform/admin/unified-experience/tutorial-deploy-new-environment-with-erp-template) · [Unified developer experience FAQ](https://learn.microsoft.com/power-platform/developer/unified-experience/finance-operations-faq)

> [!success]- Question 28 · Problem–solution · 1 pt · Manage environments by using Lifecycle Services
> **Answer:** **Yes**
>
> > Production → sandbox refresh, sandbox → DevTest export, then a manual `SqlPackage /a:import` into a new database name on the Tier 1 VM. Expect the refresh and export clean-ups (users disabled, batch jobs withheld, attachments not copied) and the 50 GB bacpac limit.
>
> Study note: M02 §1.6 · [Database movement operations](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/database/dbmovement-operations) · [Refresh database](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/database/database-refresh) · [Export a database](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/database/export-database) · [Golden configuration promotion](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/database/dbmovement-scenario-goldenconfig)

> [!success]- Question 29 · Problem–solution · 1 pt · Manage environments by using Lifecycle Services
> **Answer:** **No**
>
> > Export is a sandbox operation; production can't be exported. Data reaches DevTest from a sandbox export, or through a Power Platform admin center copy into a unified environment.
>
> Study note: M02 §1.6 · [Database movement operations](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/database/dbmovement-operations) · [Export a database](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/database/export-database)

> [!success]- Question 30 · Problem–solution · 1 pt · Manage environments by using Lifecycle Services
> **Answer:** **No**
>
> > A Power Platform admin center copy always targets a **unified** environment (UDE or unified sandbox). Cloud-hosted VMs aren't unified environments, and LCS cloud-hosted environments aren't supported in copy operations.
>
> Study note: M02 §1.6 · [Copy a Lifecycle Services environment to a unified environment](https://learn.microsoft.com/power-platform/admin/unified-experience/tutorial-copy-lifecycle-services-environment-unified-environment)

### Score by skill area

| Objective | Skill | Questions | Points | Yours |
|---|---|---|---|---|
| Plan for the major components | Differentiate between the cloud and on-premises versions | 1, 8, 9, 10 | 7 | ___ |
| Plan for the major components | Extend functionality into the Microsoft ecosystem · **retired 18 Dec 2026** | 2, 11, 12, 13, 14 | 7 | ___ |
| Implement ALM | Manage environments by using Lifecycle Services | 3, 15, 22, 28, 29, 30 | 9 | ___ |
| Implement ALM | Research and resolve issues by using Issue Search · **retired 18 Dec 2026** | 7, 16 | 2 | ___ |
| Implement ALM | Perform activities that require asset libraries | 17, 18 | 5 | ___ |
| Implement ALM | Manage package deployments between environments | 4, 5, 19, 20, 21 | 9 | ___ |
| Implement ALM | Manage UDE developer environments in Power Platform admin center | 6, 23, 25, 26, 27 | 8 | ___ |
| Implement ALM | Manage environments by using the Implementation portal | 6, 24 | 5 | ___ |
| Plan for the major components | **New 18 Dec 2026:** Differentiate AI development tools | M01 N01–N09 | — | ___ |
| | **Total** | | **52** | ___ |
| | **Total on the 18 Dec 2026 outline** (live rows only) | | **43** | ___ |

*The 70% practice line is 36 points (30 of the 43 live points). The real exam's 700 is a scaled score, not a percentage.*


---

**Sources:** questions are original, written from the Microsoft Learn pages cited in each answer (retrieved Sep–Oct 2026) and from Microsoft's published exam formats ([Exam duration and exam experience](https://learn.microsoft.com/credentials/support/exam-duration-exam-experience) · [Exam scoring and score reports](https://learn.microsoft.com/en-us/credentials/certifications/exam-scoring-reports) · [MB-500 study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/mb-500)). No leaked exam content was used.
