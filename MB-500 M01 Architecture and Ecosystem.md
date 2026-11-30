---
title: "M01 · Architecture and Ecosystem"
module: M01
domain: D1
status: done
aliases:
  - M01
  - Architecture and Ecosystem
tags:
  - mb500/module
  - mb500/d1
  - d365fo/architecture
skills:
  - Differentiate between the cloud and on-premises versions of finance and operations apps
  - Differentiate AI development tools used to extend finance and operations apps
skills_retired:
  - Extend the functionality of finance and operations apps into the Microsoft ecosystem
outline: 2026-12-18
retrieved: 2026-09-28
updated: 2026-11-30
---

# M01 · Architecture and Ecosystem

> Everything in F&O is a file before it is a feature: XML at rest, CIL in flight, a package at the border.

> [!abstract] Skills measured — D1 · Plan the architecture and solution design (**10–15%** from 18 Dec 2026)
> *Plan for the major components of finance and operations apps* — rated **Major** in the 18 Dec 2026 change log.
> - Differentiate between the cloud and on-premises versions of finance and operations apps
> - **NEW:** Differentiate AI development tools used to extend finance and operations apps → [[#1.6 AI development tools — tell them apart (new · 18 Dec 2026)|§1.6]]
>
> ← [[MB-500 Master Index]] · Next → [[MB-500 M02 ALM and Environment Management|M02]]

> [!note] What changed on 18 Dec 2026
> - **Added:** *Differentiate AI development tools* — new §1.6, §2.5, §3.4, traps and §5.4 questions N01–N09.
> - **Dropped as a D1 bullet:** *Extend the functionality of finance and operations apps into the Microsoft ecosystem*. Keep §1.5 anyway: dual-write, virtual entities, Power Platform and Excel/OData are still tested under **D6** (M19), and Copilot rides on the same Power Platform integration.
> - **Domain weight:** D1 rises from 5–10% to **10–15%**.

---

## 1. Architecture & Concepts

### 1.1 The metadata spine: element → model → package → deployable package

```mermaid
flowchart LR
  E[Elements<br/>XML: metadata + X++ source] --> M[Model<br/>group of elements]
  M --> P[AOT package<br/>compilation + deployment unit<br/>→ own assembly]
  P --> D[Deployable package<br/>binaries, metadata, reports<br/>NO source code]
  D --> A[LCS Asset library]
  A --> U[Maintain › Apply updates<br/>sandbox → production]
```

- **Elements** are stored as XML files on disk, one per element, holding both metadata and X++ source (wrapped in `CDATA`). The model store is *a set of folders and XML artifacts organized by model* — not a database. There is **no live AOS connection while you develop**.
- **Model** = a named group of elements (e.g. warehouse management). Every model belongs to a package.
- **AOT package** = *"a deployment and compilation unit of one or more models"*. Choosing **Create new package** in the model wizard means the model *builds into its own assembly* — the recommended home for extension elements.
- The X++ compiler emits **CIL**, the same intermediate language as C#.
- **Deployable package** = one or more AOT packages with *model metadata, binaries, reports, and associated resources*. Uploaded to the LCS **Asset library**, applied through **Maintain › Apply updates**. Always build it on a **build environment** for anything headed to production.
- Before a production update can be scheduled, the package must first be applied to **at least one sandbox in the same project**.

### 1.2 The layered model stack

The application is split into **platform models** and **application-specific models**, with element-level dependencies between them.

| Layer | Model | What lives there | Developer consequence |
|---|---|---|---|
| Platform | **Application Platform** | Runtime and data access (lowest elements, talking to the kernel); workflow and services; client and presentation; SSRS reporting | Referenced by **every** custom model — the reference **cannot be removed** |
| Platform | **Application Foundation** | Organization model (legal entities, operating units, teams), number sequences, global address book, source document framework | Reference it when you touch org structure, number sequences, parties |
| Platform | **Test Essentials** | Test helpers; FormAdaptors (strongly typed wrappers over forms) | Task Recorder XML → generated test code (see [[MB-500 M12 Unit Testing\|M12]]) |
| Application | **Application Suite** | The bulk of Finance, SCM and HR metadata (AR, AP, warehouse…) | Most custom models reference it |
| Application | Ledger, Retail, Case management, Currency, Directory, Contacts… | Individual functional areas | Reference only what you extend |

Inside **Application Platform**, two facts are frequently examined:

- **Services:** a custom service placed in a **service group** is always deployed on **two endpoints — SOAP and JSON**. The platform also provides the **OData** service and the **REST Metadata** service. → [[MB-500 M17 Services and APIs|M17]]
- **SSRS:** two report data-source approaches — **query-based** (simple) and **data provider / RDP** (complex business logic). → [[MB-500 M13 Reporting Architecture and Datastores|M13]]

### 1.3 Server runtime — how a request actually travels

- The **services endpoint** returns *all form and control metadata and data* to the browser client. There is **no RPC** channel; form objects still execute **on the server**, and rendering is optimized for the browser.
- The server and application code are deployed as an **IIS web application**. In the cloud architecture article, these run on Azure IaaS VMs.
- **Identity** in the cloud: **Microsoft Entra ID**. The architecture doc also distinguishes *active clients* (can programmatically act on server responses, no HTTP redirects) from *passive clients* (rely on redirects — a browser).
- **Entry-point security:** a form is read-only when reached through a menu item that grants only *Read*; the **same form** reached through a menu item granting Create/Update/Delete becomes writable. Security is bound to the **entry point**, not the form. → [[Security Privileges]], [[MB-500 M20 Security Model and XDS|M20]]
- **Cloud architecture = three conceptual areas:** Lifecycle Services (multitenant lifecycle service), the F&O environments (topologies: demo, dev/test, HA production), and shared Microsoft services (single sign-in, subscription, billing).

> [!note] Tier 2+ in the self-service world
> Tier 2+ sandboxes and production run in Microsoft's SaaS subscription: **no Remote Desktop**, SQL only through **just-in-time (JIT) access**, and all custom and ISV packages must ship as a **single combined deployable package**. Tier 1 (cloud-hosted) VMs sit in *your* Azure subscription with full RDP. Deeper in [[MB-500 M02 ALM and Environment Management|M02]].

### 1.4 On-premises — Dynamics 365 Finance + Operations (on-premises)

Also called **LBD** (*local business data*). Same application, same Visual Studio tooling, but an entirely different infrastructure spine.

```mermaid
flowchart TB
  subgraph LCS["Lifecycle Services (cloud)"]
    AL[Asset library] --- ENV[Environment page]
  end
  subgraph DC["Customer datacenter — Service Fabric standalone cluster (Windows Server)"]
    ORCH[OrchestratorType<br/>SF primary nodes · deployment and servicing<br/>LCS local agent]
    AOS[AOSNodeType<br/>AOS: client + batch]
    RS[ReportServerType<br/>SSRS]
    MR[MRType<br/>Management Reporter]
    SQL[(SQL Server)]
  end
  ADFS[AD FS<br/>app sign-in] --> AOS
  ENV -- local agent --> ORCH
  ORCH --> AOS & RS & MR
  AOS --> SQL
```

- **Clusters:** Service Fabric **standalone** clusters on Windows Server — one per **sandbox** environment and one per **production** environment.
- **Node types:** `AOSNodeType` (business logic, client and batch), `OrchestratorType` (Service Fabric primary nodes, deployment and servicing logic — where the **LCS local agent** is installed), `ReportServerType` (SSRS), `MRType` (Management Reporter, now Financial Reports Designer). The *Environment Orchestrator* role lets LCS manage the environment.
- **Authentication:** **AD FS** for the application; machines must be **AD DS domain-joined** (native mode); **Entra ID** is still required for LCS sign-in and for configuring the local agent.
- **ALM still runs through LCS:** deploy environments, apply updates (Asset library → Apply updates), Issue Search, support. Customizations can also be selected at deployment time (*Advanced settings › Customize solution assets*).
- **Hosting constraint:** **not supported on any public cloud, including Azure**. Supported on **Azure Stack HCI** and **Azure Stack Hub**.
- **Data residency:** core customer data stays on-premises, but LCS, the Office sign-up portal and Entra ID store onboarding, project and authentication data in **US Azure datacenters**.
- **Customer owns:** infrastructure, HA/DR, sandbox environments, OS patching — and the higher TCO that follows.
- **Development is identical:** the same dev VMs (downloadable VHD, or cloud-hosted in your own Azure subscription through an Azure connector).

> [!warning] Doc variance — SSIS node
> The *On-premises deployment overview* lists an **SSIS** role for DMF/DIXF import/export. The *Plan and prepare* article omits it and says the **AOS** covers *client, batch, and import/export*. If an answer option pairs on-prem DIXF with SSIS, the overview article backs it.

### 1.5 Extending into the Microsoft ecosystem

> [!info] No longer a D1 bullet (18 Dec 2026) — still examined through D6 (dual-write, virtual entities, Power Platform, Excel/OData) and as the foundation for §1.6.

The Power Platform integration is the gateway. Two facts anchor it:

- **Mandatory:** since **1 May 2025**, every F&O environment must have the Power Platform integration enabled. Unlinked environments are auto-linked.
- **Irreversible:** linking an F&O environment to a Dataverse instance **cannot be undone**; disconnecting would lose data. The relationship is **1:1**. Virtual entities also require both environments to be on the **same Entra tenant**.

It unlocks the **shared data layer** plus add-ins, AI (Copilot, Copilot Studio, AI Builder) and **data archival** into Dataverse long-term retention.

```mermaid
flowchart LR
  FO[(F&O database)] -- "virtual entities<br/>no copy · live CRUD" --> DV[(Dataverse)]
  FO <-- "dual-write<br/>near-real-time copy, both ways" --> DV
  FO -- "business events<br/>process happened" --> SUB[Power Automate · Dataverse plugins · Azure endpoints]
  FO -- "data events<br/>record CUD" --> SUB
  DV -- "Synapse Link / Link to Fabric" --> LAKE[Analytics]
```

**Connection templates** (when you add Dataverse from LCS):

| Template | What it installs |
|---|---|
| Dynamics 365 standard | Add-ins, virtual entities, business events, dual-write *platform* — **no dual-write maps** (the usual choice) |
| Dynamics 365 standard with Dual-write | Everything above **plus dual-write application maps** |
| Project Operations | Above + Project Operations solutions (requires that licence) |

**Other ecosystem touchpoints:**

- **Office:** Excel and Word add-ins, supported on-premises too (Office 2016+).
- **Power BI:** PowerBI.com and analytical workspaces are **cloud only**. On-premises gets **Power BI Desktop**.
- **Analytics export:** *Export to Azure Data Lake* retired on 1 Nov 2024 and **permanently stops on 30 Nov 2026**. Its replacements are **Azure Synapse Link for Dataverse** (continuous export to your storage) and **Link to Microsoft Fabric** (no-copy, recommended). To use F&O entities with Synapse Link, the entity needs **row version change tracking** and must be enabled as a virtual entity.
- **Developer environments:** Power Platform integration for **cloud-hosted dev VMs is deprecated**. Use a sandbox or a **UDE**. → [[MB-500 M02 ALM and Environment Management|M02]]

### 1.6 AI development tools — tell them apart (new · 18 Dec 2026)

> [!important] New skill: *Differentiate AI development tools used to extend finance and operations apps*
> The verb is **differentiate**, so expect "which tool fits this need?" questions. Learn each tool by three things: **where it runs**, **what you build it with**, and **what it can touch** (headless logic, the open form, or the whole ERP through a standard protocol). Most of these features are **preview** and almost all need a **UDE** to develop.

```mermaid
flowchart LR
  DEV["Developer in Visual Studio 2022"] -- "writes / explains X++" --> GHC["GitHub Copilot Chat<br/>(design time only)"]
  USER["User in the F&O client"] --> PANE["Copilot pane<br/>SysCopilotChatPanel"]
  PANE --> CS["Copilot Studio<br/>agent: Copilot for finance and operations apps"]
  CS -- "Event activity" --> CP["Client plugin<br/>X++ extends SysCopilotChatAction"]
  CS -- "Dataverse unbound action" --> CAPI["Dataverse custom API<br/>plugin InvokeFnoCustomAPI"]
  CAPI --> AIT["AI tool<br/>X++ implements ICustomAPI"]
  AGENT["Any MCP-capable agent<br/>Copilot Studio · Foundry · others"] --> MCP["Dynamics 365 ERP MCP server<br/>data · form · action tools"]
  MCP -- "api_invoke_action" --> AIT
```

**Copilot in finance and operations apps — the architecture you extend**
- The chat pane is the **`SysCopilotChatPanel`** form. Every prompt goes to **Copilot Studio**, which picks the intent, chooses a tool or plugin, gets the data and writes the answer.
- In-app Copilot is bound to **one** Copilot Studio agent, *Copilot for finance and operations apps*, deployed in the solution **`msdyn_FnoCopilot`**.
- **Generative orchestration** chains tools and plugins for multi-step requests. It's **off by default** for that agent; turn it on per agent. With classic orchestration you need a **topic** (trigger phrases) to call a tool.
- Everything runs under the **user's security**: Copilot can't see or do more than the user can.

**AI tools with finance and operations business logic (headless, X++)** — *preview*
- An **X++ class** holds the logic, a **Dataverse custom API** maps its inputs and outputs, and a **Copilot Studio tool** (Dataverse connector › *Perform an unbound action in selected environment*) puts it in an agent.
- The class **implements `ICustomAPI`** and carries `[CustomAPI(name, description)]`, `[AIPluginOperationAttribute]` and `[DataContract]`. Inputs use `[CustomAPIRequestParameter(…), DataMember('…')]`; outputs use `[CustomAPIResponseProperty(…), DataMember('…')]`; the logic goes in **`run(Args _args)`**.
- The custom API's plugin type is **`Microsoft.Dynamics.Fno.Copilot.Plugins.InvokeFnoCustomAPI`**; its unique name is `<publisher prefix>_<X++ class name>`.
- **Prerequisites:** a **UDE** (the only place you can develop them); the *Copilot for finance and operations* package and the *Finance and Operations Virtual Entity* solution; the feature **(Preview) Custom API Generation**.
- **Security is the on-switch:** an **action menu item** (Object type *Class*) in a **privilege** on a role the user holds. Check *System administration › Setup › **Synchronize Dataverse Custom APIs*** — the class is listed only when the interface, the attribute and the secured menu item are all there.
- New or changed classes need an **extension cache flush** before they can be called (a DB sync does it, or run `SysFlushAOD` through `SysClassRunner`).
- Reach: headless, so the same tool works in in-app Copilot, Microsoft 365 Copilot, custom agents — and through the **ERP MCP server** with no Dataverse set-up at all.

**Client plugins / client actions (in the user's session, X++)** — *preview, 10.0.40+, UDE*
- Class **extends `SysCopilotChatAction`** and overrides **`executeAction(SysCopilotChatActionDefinitionAttribute _actionDefinition, Object _context)`**.
- Class attribute **`[SysCopilotChatActionDefinition(identifierStr(MS.PA.…), name, description, menuItemActionStr(…), MenuItemType::Action)]`** — the identifier **must start with `MS.PA`**. Parameters use `SysCopilotChatActionInputParameter(description, isRequired)` and `SysCopilotChatActionOutputParameter(description)` with `DataMember`.
- Three scopes: **global** (`SysCopilotChatGlobalAction` — any form while the pane is open), **form** (`ExportMetadata(formStr(…), identifierStr(FormName))` plus `Export(…)`, one per form), **runtime** (`SysCopilotChatAction::addToCopilotRuntimeActions(…)` from code; can unregister on form change).
- Copilot Studio calls it with an **Event activity** named after the identifier (value = JSON inputs) and reads the output in a topic with an **Event received** trigger.
- Security: the **menu item's** permissions decide who can invoke it.
- Use it when the action needs the **client**: open a form, fill in values, act on what's on screen.

**Dynamics 365 ERP MCP server (Model Context Protocol)**
- An open-standard endpoint so **any MCP-capable agent platform** can use F&O — not only Copilot Studio.
- Three tool families: **data** tools (CRUD through OData entities, e.g. `data_find_entity_type`, `data_create_entities`), **form** tools (drive pages as a user would, e.g. `form_open_menu_item`, `form_set_control_values`), and **action** tools (`api_find_actions`, `api_invoke_action`) that call your **ICustomAPI** classes.
- The **dynamic** server replaces the **static** one (13 tools on the Dataverse connector framework), which **retired on 1 Oct 2026**.
- Prerequisites: 10.0.47 (or 10.0.46 PQU-2 / 10.0.45 PQU-7); feature *Dynamics 365 ERP Model Context Protocol server* (on by default); your agent platform added to **Allowed MCP clients**; a **Tier 2+ or UDE** environment — **not** a cloud-hosted environment (CHE).
- Security: the signed-in user's roles filter what the agent sees; calls to anything outside them are rejected.
- Limits worth knowing: en-us metadata only; ISO dates and numbers; custom controls and system-admin forms aren't supported; don't add it to the in-app *Copilot for finance and operations* agent.

**GitHub Copilot for X++ (design time)**
- Microsoft's release plan: use the **GitHub Copilot Chat** control in **Visual Studio 2022** to write X++ by describing what you want in natural language; generally available since 2025.
- It's a **developer productivity** tool. Nothing it suggests runs until you build, deploy and own it — it changes nothing in the app by itself.

> [!warning] Doc variance — what an "AI tool" is
> The training unit *Extend Copilot capabilities in finance and operations apps* calls **AI tools** low-code components built in Copilot Studio with "no X++ development required", and makes **client plugins** the X++ route. The product docs describe **AI tools with finance and operations business logic** as **X++ classes** implementing `ICustomAPI`. Both are true: a Copilot Studio tool can wrap many things, and the F&O flavour wraps an X++ class. Answer from the cue — *headless and reusable across agents* → AI tool; *needs the open form or the client* → client plugin.

---

## 2. X++ Implementation

### 2.1 An extension lives in its own package — and its references are the architecture

```xpp
// Package / model: ContosoCore  → "Create new package" → compiles to its own assembly
// Model references: ApplicationPlatform (mandatory), ApplicationFoundation, ApplicationSuite
// CustTable lives in ApplicationSuite — drop that reference and this class no longer compiles.
[ExtensionOf(tableStr(CustTable))]
final class CustTable_ContosoCore_Extension
{
    public boolean validateWrite()
    {
        boolean ret = next validateWrite();

        if (ret && this.CreditMax < 0)
        {
            ret = checkFailed("@ContosoCore:NegativeCreditLimit");
        }

        return ret;
    }
}
```

The point here is architectural, not Chain of Command mechanics (those are [[MB-500 M10 Chain of Command and Events|M10]]): the **package boundary is the compile boundary**, and references flow only *down* the stack.

### 2.2 Ecosystem hook — a business event (condensed from the MS Learn sample)

**Contract** — the payload that leaves F&O:

```xpp
[DataContract]
public final class SalesInvoicePostedBusinessEventContract extends BusinessEventsContract
{
    private CustInvoiceId          invoiceId;
    private LegalEntityDataAreaId  legalEntity;

    public static SalesInvoicePostedBusinessEventContract newFromCustInvoiceJour(CustInvoiceJour _custInvoiceJour)
    {
        var contract = new SalesInvoicePostedBusinessEventContract();
        contract.initialize(_custInvoiceJour);
        return contract;
    }

    protected void initialize(CustInvoiceJour _custInvoiceJour)
    {
        invoiceId   = _custInvoiceJour.InvoiceId;
        legalEntity = _custInvoiceJour.DataAreaId;
    }

    private void new()
    {
    }

    [DataMember('InvoiceId'), BusinessEventsDataMember("@AccountsReceivable:BusinessEventInvoiceId")]
    public CustInvoiceId parmInvoiceId(CustInvoiceId _invoiceId = invoiceId)
    {
        invoiceId = _invoiceId;
        return invoiceId;
    }

    [DataMember('LegalEntity'), BusinessEventsDataMember("@AccountsReceivable:LegalEntity")]
    public LegalEntityDataAreaId parmLegalEntity(LegalEntityDataAreaId _legalEntity = legalEntity)
    {
        legalEntity = _legalEntity;
        return legalEntity;
    }
}
```

**Event** — registered in the business event catalog by its attribute:

```xpp
[BusinessEvents(classStr(SalesInvoicePostedBusinessEventContract),
    'AccountsReceivable:SalesOrderInvoicePostedBusinessEventName',
    'AccountsReceivable:SalesOrderInvoicePostedBusinessEventDescription',
    ModuleAxapta::SalesOrder)]
public class SalesInvoicePostedBusinessEvent extends BusinessEventsBase
{
    private CustInvoiceJour custInvoiceJour;

    private CustInvoiceJour parmCustInvoiceJour(CustInvoiceJour _custInvoiceJour = custInvoiceJour)
    {
        custInvoiceJour = _custInvoiceJour;
        return custInvoiceJour;
    }

    public static SalesInvoicePostedBusinessEvent newFromCustInvoiceJour(CustInvoiceJour _custInvoiceJour)
    {
        SalesInvoicePostedBusinessEvent businessEvent = new SalesInvoicePostedBusinessEvent();
        businessEvent.parmCustInvoiceJour(_custInvoiceJour);
        return businessEvent;
    }

    private void new()
    {
    }

    [Wrappable(false), Replaceable(false)]
    public BusinessEventsContract buildContract()
    {
        return SalesInvoicePostedBusinessEventContract::newFromCustInvoiceJour(custInvoiceJour);
    }
}
```

**Send** — guarded so that no payload is built when nobody has activated the event:

```xpp
if (BusinessEventsConfigurationReader::isBusinessEventEnabled(classStr(SalesInvoicePostedBusinessEvent)))
{
    SalesInvoicePostedBusinessEvent::newFromCustInvoiceJour(custInvoiceJour).send();
}
```

> [!tip] Read the attributes
> `[Wrappable(false), Replaceable(false)]` on `buildContract()` closes the method to CoC wrapping and replacement. To add payload fields, extend the **contract** instead: CoC on `initialize()` plus a new `[DataMember]` parm method. → [[Business Events]], [[MB-500 M19 Power Platform M365 and Azure|M19]]

### 2.3 Exposing an entity to Dataverse and the lake — metadata, not code

```text
Data entity  ContosoVehicleEntity
├─ Is Public ............................ Yes    → OData endpoint + Dataverse virtual-entity catalog
├─ Public Entity Name ................... ContosoVehicle
├─ Public Collection Name ............... ContosoVehicles
└─ Allow Row Version Change Tracking .... Yes    → Synapse Link / Link to Fabric / VE change tracking
```

- The Dataverse catalog shows *all entities where `IsPublic = Yes`* — the same set that OData exposes.
- The generated virtual table is named from the entity's **physical name** (`ContosoVehicleEntity`) and carries the **`mserp_` prefix**. It is *not* named from the OData public name.
- Generated virtual entities land in the API-managed **MicrosoftOperationsERPVE** solution. ISV solutions take a dependency on it.

### 2.4 Navigating the stack — Metadata search (Visual Studio › Dynamics 365 › Metadata search)

```text
type:table name:cust
type:table,method name:validateWrite
model:ContosoCore type:class
code:"next validateWrite"
```

Filters: `name` (the default; comma = multiple), `type` (comma adds a sub-element), `model`, `property`, `code` (snippet in quotes).

### 2.5 AI tool and client plugin — the two class shapes

**AI tool** (headless). From the MS Learn tutorial *Create AI tools with finance and operations business logic*; the model references ApplicationCommon, ApplicationFoundation, ApplicationPlatform, ApplicationSuite, ContactPerson, Currency and Directory.

```xpp
[CustomAPI('Calculate customer balance', 'Calculates the current balance for a customer in the local currency defined for the customer')]
[AIPluginOperationAttribute]
[DataContract]
public final class CustomAPICalculateCustomerBalance implements ICustomAPI
{
    private CustAccount  accountNum;
    private CurrencyCode currencyCode;
    private boolean      customerFound;
    private AmountCur    balance;
    CustTable            custTable;

    [CustomAPIRequestParameter('The customer account number', true),
        DataMember('accountNumber')]
    public CustAccount parmAccountNum(CustAccount _accountNum = accountNum)
    {
        accountNum = _accountNum;
        return accountNum;
    }

    [CustomAPIResponseProperty('The current customer account balance'),
        DataMember('balance')]
    public AmountCur parmBalance(AmountCur _balance = balance)
    {
        balance = _balance;
        return balance;
    }

    // parmCurrencyCode and parmCustomerFound follow the same response-property pattern

    public void run(Args _args)
    {
        changecompany('usmf')   // the tutorial hard-codes the company; make it an input in real code
        {
            custTable = CustTable::find(this.parmAccountNum());
            if (this.parmAccountNum() && custTable)
            {
                this.parmCustomerFound(true);
                this.parmCurrencyCode(custTable.Currency);
                this.parmBalance(custTable.balanceAllCurrency());
            }
        }
    }
}
```

Then: action menu item `CustomAPICalculateCustomerBalance` (Object type *Class*) → privilege entry point (Access level *Create*) → role → build and deploy → Dataverse custom API `<prefix>_CustomAPICalculateCustomerBalance` → Copilot Studio tool.

**Client plugin** (runs in the client). Adapted from *Create client plugins for Copilot in finance and operations apps*.

```xpp
[SysCopilotChatActionDefinition(
    identifierStr(MS.PA.CopilotExample.ClientNavigate),
    'Navigate',
    'Navigates to or opens a defined form in the application client',
    menuItemActionStr(SysCopilotChatCustomNavigateAction), MenuItemType::Action)]
[DataContract]
class CopilotClientNavigate extends SysCopilotChatAction
{
    MenuItemName menuItemName;
    str          navResponse;

    [DataMember('menuItemName'),
        SysCopilotChatActionInputParameter('The name of the menu for the form to launch', true)]
    internal MenuItemName parmMenuItemName(MenuItemName _menuItemName = menuItemName)
    {
        menuItemName = _menuItemName;
        return menuItemName;
    }

    [DataMember('navResponse'),
        SysCopilotChatActionOutputParameter('The response from the navigation')]
    public str parmNavResponse(str _navResponse = navResponse)
    {
        navResponse = _navResponse;
        return navResponse;
    }

    public void executeAction(SysCopilotChatActionDefinitionAttribute _actionDefinition, Object _context)
    {
        super(_actionDefinition, _context);

        if (this.parmMenuItemName())
        {
            MenuFunction::runClient(this.parmMenuItemName(), MenuItemType::Display, false, new Args());
            this.parmNavResponse('You were navigated to the ' + menuItemName + ' form.');
        }
        else
        {
            this.parmNavResponse('No form name was given.');
            throw error(Error::wrongUseOfFunction(funcName()));
        }
    }
}
```

Spot the differences an exam item will lean on: **`implements ICustomAPI` + `run`** vs **`extends SysCopilotChatAction` + `executeAction`**; **`CustomAPIRequestParameter`** vs **`SysCopilotChatActionInputParameter`**; a Dataverse **custom API** vs an **Event activity**.

---

## 3. Comparison Tables

### 3.1 Cloud vs on-premises — the architecture

| Dimension | Cloud | On-premises (LBD) |
|---|---|---|
| Operated by | Microsoft (SaaS) | Customer's (or partner's) datacenter |
| Runtime host | Microsoft-managed Azure (Tier 2+ and prod); Tier 1 in your Azure subscription | **Service Fabric standalone** clusters on Windows Server |
| Allowed infrastructure | Azure (Microsoft-managed) | Not any public cloud (incl. Azure). **Azure Stack HCI / Hub** OK |
| Application sign-in | Microsoft Entra ID | **AD FS** (+ AD DS domain). Entra ID only for LCS and the local agent |
| Database | Azure SQL | SQL Server in the datacenter |
| Lifecycle portal | LCS → moving to PPAC | LCS, through the **local agent** on an OrchestratorType node |
| HA/DR, sandboxes | Included | Customer builds and runs them |
| Updates | Continuous, service-managed | Customer applies through LCS *Apply updates* |
| LCS monitoring and diagnostics | Yes | **No** (cloud only) |
| Telemetry to the cloud | Yes | No |
| Development | Same Visual Studio tools | Same (VHD or cloud-hosted dev VM) |

### 3.2 Feature deltas that make good distractors

| Feature | Cloud | On-prem |
|---|---|---|
| Copilot, generative help, AI agents, summaries | Yes | **No** |
| PowerBI.com integration · analytical workspaces | Yes | **No** — Power BI **Desktop** instead |
| Power BI or Excel Power Query authoring over **OData** | Yes | No |
| ER repositories: LCS, SharePoint, RCS | Yes | No — **local file system** repository only |
| Business events | Yes | Yes — needs internet **or** custom intranet endpoints |
| Trace Parser | Yes | Yes |
| PerfTimer | Yes | Yes — **client results only** |
| Planning Optimization, demand forecasting | Yes | No |
| Task Recorder save/load from the BPM library | Yes | No |
| Export data to your own warehouse (BYOD) · incremental entity export | Yes | Yes |
| SSRS scale-out | Yes | Yes |

### 3.3 The shared data layer — pick the right bridge

| | Virtual entities | Dual-write | Business events | Data events | Synapse Link · Link to Fabric |
|---|---|---|---|---|---|
| Data copied? | **No** | **Yes** (both DBs) | Notification + payload | Notification | Synapse: yes, to your lake · Fabric link: **no-copy** |
| Direction | Dataverse → F&O, live CRUD | **Bidirectional**, near-real-time | F&O → subscriber | F&O → subscriber | Out to analytics |
| Trigger | Query/bind from Power Platform | CUD on a mapped entity | A **business process** completes (X++ `send()`) | **Record** create/update/delete | Continuous |
| Sweet spot | Power Apps on F&O data without replication | Overlapping masters with logic on both sides: **Customer/Account, Company, Product, Sales order** | "Invoice posted → notify" | "Vendor changed → sync" | Warehouse, BI, ML |
| Prerequisite | Entity `IsPublic = Yes`; made *Visible* in the catalog | Maps (template *…with Dual-write*) | Event class + activation in the catalog | Entity surfaced in Dataverse's event catalog | Synapse Link (F&O entities): row version change tracking + visible VE |

### 3.4 AI development tools side by side (new · 18 Dec 2026)

| Tool | What it is | You build it with | Runs | Pick it when the question says… |
|---|---|---|---|---|
| **GitHub Copilot Chat** in VS 2022 | Coding assistant for X++ | Prompts in Visual Studio | Design time, dev box | "help developers write or explain X++ faster" |
| **Copilot in F&O apps** | The in-app chat pane | Microsoft ships it; you extend it | F&O client → Copilot Studio | "users ask inside F&O" |
| **Copilot Studio** | Orchestrator: agents, topics, tools | Low-code | Power Platform | "orchestrate / chain / add a tool / generative orchestration" |
| **AI tool** (F&O business logic) | Headless operation | X++ `implements ICustomAPI` + Dataverse custom API + Copilot Studio tool | F&O runtime, no form context | "reusable across agents", "no UI", "call business logic" |
| **Client plugin** | Action in the user's session | X++ `extends SysCopilotChatAction` | F&O client | "open/fill the form", "use what's on screen" |
| **Dynamics 365 ERP MCP server** | Standard protocol endpoint | Configuration (Feature management + Allowed MCP clients) | F&O environment (Tier 2+ or UDE) | "any agent platform", "standard protocol", "CRUD + forms + actions" |

| | AI tool | Client plugin |
|---|---|---|
| X++ shape | `implements ICustomAPI`, `run(Args)` | `extends SysCopilotChatAction`, `executeAction(…)` |
| Class attributes | `CustomAPI`, `AIPluginOperationAttribute`, `DataContract` | `SysCopilotChatActionDefinition` (`MS.PA…` id), `DataContract` |
| Parameters | `CustomAPIRequestParameter` / `CustomAPIResponseProperty` | `SysCopilotChatActionInputParameter` / `…OutputParameter` |
| Wiring | Dataverse custom API (`InvokeFnoCustomAPI`) or ERP MCP `api_invoke_action` | Copilot Studio **Event activity** + **Event received** topic |
| Context | Headless | Global, form or runtime scope in the client |
| Security | Action menu item in a privilege on the user's role | The menu item's permissions |
| Develop in | UDE only | UDE, 10.0.40+ |

---

## 4. Exam Traps

> [!danger] "On-prem" doesn't mean "Azure IaaS you run yourself"
> Finance + Operations (on-premises) is **not supported on any public cloud, including Azure**. Azure Stack HCI and Azure Stack Hub are the supported exceptions.

> [!danger] On-prem still leans on the cloud
> AD FS signs users in, but **Entra ID is required** for LCS and to configure the **LCS local agent**. LCS drives deployment and servicing. Project data sits in **US Azure datacenters**.

> [!danger] Deployable packages carry no source
> *Application deployable packages don't contain source code* — only metadata, binaries, reports and resources. Source lives in version control.

> [!danger] Two endpoints, not one
> A service class in a **service group** is published on **SOAP and JSON** automatically. OData and REST Metadata are separate platform services.

> [!danger] Security follows the entry point
> Same form, different menu item → different rights. "Why can user X edit this form but user Y only view it?" — look at the **menu item's** permissions.

> [!danger] Virtual entity ≠ dual-write
> Virtual entities **copy nothing**. Dual-write **physically copies** in both directions. If the question stresses *"no data replication"*, the answer is virtual entities. If it stresses *"existing logic on both sides must keep working against local data"*, the answer is dual-write.

> [!danger] Virtual table naming
> Dataverse names the virtual table from the entity's **physical name** with an **`mserp_`** prefix, not from the OData **public** name.

> [!danger] One-way doors
> Power Platform integration is **irreversible**, **mandatory since 1 May 2025**, and **1:1** (one F&O environment ↔ one Dataverse environment). Virtual entities don't work across tenants.

> [!danger] Retired analytics path
> *Export to Azure Data Lake* stops permanently on **30 Nov 2026**. Correct modern answers are **Azure Synapse Link for Dataverse** or **Link to Microsoft Fabric**. Synapse Link over F&O entities needs **row version change tracking**.

> [!danger] Self-service Tier 2+
> No RDP, JIT-only SQL, and **one combined deployable package** for all custom and ISV code. "Deploy just this one module to UAT" isn't possible.

> [!danger] The platform reference is permanent
> Every model references **Application Platform**, and that reference **cannot be removed**.

> [!danger] AI extensions need a UDE
> AI tools and client plugins can be developed **only in a unified developer environment**. A cloud-hosted dev VM is the wrong answer — and the ERP MCP server doesn't support CHE either.

> [!danger] Security switches AI tools on
> No action menu item in a privilege on the user's role → the class never appears on *Synchronize Dataverse Custom APIs* and the agent can't call it. "Enable generative orchestration" doesn't fix a missing privilege.

> [!danger] Headless vs client
> `ICustomAPI` = headless **AI tool**, reusable by any agent. `SysCopilotChatAction` = **client plugin**, needs the user's session and can open forms. A scenario that opens or fills a form is a client plugin.

> [!danger] Two Copilots, two jobs
> **GitHub Copilot** helps the *developer* at design time in Visual Studio. **Copilot in finance and operations apps** helps the *user* at runtime. They don't substitute for each other.

> [!danger] Static MCP server is gone
> The static Dynamics 365 ERP MCP server (13 tools) **retired on 1 Oct 2026**. The answer is the **dynamic** server, with your platform on the **Allowed MCP clients** list.

> [!danger] Classic orchestration needs a topic
> Generative orchestration is **off by default** on the *Copilot for finance and operations apps* agent. Without it, a tool or client action is only called from a **topic**.

---

## 5. Question Bank

> [!info] How to use this bank
> **10 Easy · 10 Medium · 10 Hard.** The mix: multiple choice, *choose two/three*, "does the solution meet the goal?", ordering, hands-on activities and mini-projects. Every answer is folded — **commit to an answer before you open it**.
> The questions are built from the MS Learn knowledge checks for this module's learning paths, the docs cited in this note, and real MB-500 question *formats*. No leaked exam content is used: dumps breach the exam NDA and are frequently wrong.
>
> Score: Easy `__/10` · Medium `__/10` · Hard `__/10`

### 5.1 Easy — recall

> [!question] E01 · Which of the following does a deployable package **not** contain?
> - A. Source code
> - B. Metadata
> - C. Binaries
> - D. Reports
>
> > [!success]- Answer
> > **A.** Application deployable packages carry model metadata, binaries, reports and resources — never source. Source lives in version control, or in an exported `.axmodel` (see MD09).

> [!question] E02 · Every new model automatically references one model, and the reference can't be removed. Which one?
> - A. Application Suite
> - B. Application Foundation
> - C. Application Platform
> - D. Test Essentials
>
> > [!success]- Answer
> > **C.** Application Platform is the lowest model and talks to the kernel. Application Suite is *usually* needed, but it's optional.

> [!question] E03 · Finance + Operations (on-premises) hosts its application roles on…
> - A. Azure App Service
> - B. Service Fabric standalone clusters on Windows Server
> - C. Azure Kubernetes Service
> - D. A single IIS server per environment
>
> > [!success]- Answer
> > **B.** One standalone cluster per sandbox environment and one per production environment.

> [!question] E04 · Which service signs end users into Finance + Operations (on-premises)?
> - A. Microsoft Entra ID
> - B. Active Directory Federation Services (AD FS)
> - C. Microsoft Entra External ID
> - D. SQL Server logins
>
> > [!success]- Answer
> > **B.** AD FS handles application sign-in. Entra ID is still needed, but only for LCS and to configure the local agent.

> [!question] E05 · You add a custom service class to a service group and deploy. Where is the service exposed?
> - A. SOAP endpoint only
> - B. JSON endpoint only
> - C. SOAP and JSON endpoints
> - D. The OData endpoint
>
> > [!success]- Answer
> > **C.** A service group is always deployed on both SOAP and JSON. OData is a separate platform service over data entities.

> [!question] E06 · Which Application Foundation component generates readable, unique identifiers for master and transaction records?
> - A. Global address book
> - B. Number sequence
> - C. Source document framework
> - D. Organization hierarchy
>
> > [!success]- Answer
> > **B.** Number sequences can be scoped per legal entity or operating unit, combined with fiscal calendar periods.

> [!question] E07 · In an on-premises cluster, which Service Fabric node type hosts SSRS?
> - A. AOSNodeType
> - B. MRType
> - C. ReportServerType
> - D. OrchestratorType
>
> > [!success]- Answer
> > **C.** For contrast: MRType = Management Reporter; OrchestratorType = Service Fabric primary nodes, deployment/servicing, and the LCS local agent.

> [!question] E08 · Which capability is available in **cloud** deployments only?
> - A. Trace Parser
> - B. Electronic reporting
> - C. Copilot capabilities
> - D. SSRS scale-out
>
> > [!success]- Answer
> > **C.** Copilot, generative help, summaries and AI agents are cloud-only. The other three exist on both.

> [!example] E09 · Activity — Metadata search (≈10 min, any dev environment)
> In **Metadata search**, write and run a query for each:
> 1. Every **form method** whose code contains `while select`
> 2. Every **table** whose name contains `cust`
> 3. Every **class** in your own model
>
> > [!success]- Expected queries
> > 1. `code:"while select" type:form,method` — the MS Learn knowledge check phrases it as `Code:while type:form,method`
> > 2. `type:table name:cust` — `name` is the default filter, so `type:table cust` also works
> > 3. `model:<YourModel> type:class`
> >
> > Rules to remember: `type` takes a comma-separated sub-element (`form,method`), and `code` snippets go in quotes.

> [!example] E10 · Activity — Read a model descriptor (≈10 min)
> Open `PackagesLocalDirectory\<YourPackage>\Descriptor\<YourModel>.xml` (on cloud-hosted VMs the drive may be `K:`).
> 1. Find the element that lists the model's referenced packages.
> 2. Confirm Application Platform is in the list.
> 3. Note the layer and publisher values.
>
> > [!success]- What you should find
> > The root is `<AxModelInfo>`, and references sit under `<ModuleReferences>` — `ApplicationPlatform` is always there.
> > **Don't hand-edit it.** Change references through *Dynamics 365 › Model Management › Update model parameters*. The one sanctioned hand edit is the temporary overlayering relaxation in H05.

### 5.2 Medium — apply

> [!question] MD01 · A mining group with remote sites and strict sovereignty rules chooses Finance + Operations (on-premises). **Which two** consequences follow? *(Choose two.)*
> - A. They must stand up and operate their own sandbox environments
> - B. Lifecycle Services is no longer used
> - C. PowerBI.com integration and analytical workspaces are unavailable
> - D. Developers need a different X++ toolset
>
> > [!success]- Answer
> > **A and C.**
> > - B is wrong: LCS still deploys and services on-prem through the local agent.
> > - D is wrong: development tooling is identical.

> [!question] MD02 · A user can edit customers when opening the customer form from menu item **X**, but can only view the same form from menu item **Y**. Why?
> - A. The form's `AllowEdit` property is evaluated per user
> - B. Permissions are granted at the entry point; menu item Y grants only Read
> - C. An XDS policy blocks edits from menu item Y
> - D. Form caching differs per menu item
>
> > [!success]- Answer
> > **B.** This is the entry-point security model: the same form becomes writable or read-only depending on the menu item that opened it. → [[MB-500 M20 Security Model and XDS|M20]]

> [!question] MD03 · Makers need a Power App that reads **and writes** F&O vendor data with no replication into Dataverse. Which mechanism, and which entity property must be `Yes`?
> - A. Dual-write · `IsPublic`
> - B. Virtual entities · `IsPublic`
> - C. Virtual entities · `Allow Row Version Change Tracking`
> - D. Business events · `Data Management Enabled`
>
> > [!success]- Answer
> > **B.** Virtual entities provide full CRUD without copying, and the catalog lists entities where `IsPublic = Yes`. Row version change tracking is for Synapse Link and VE change tracking, not for CRUD.

> [!question] MD04 · A service rep updates a customer's billing address in Dynamics 365 Customer Service. F&O must reflect it immediately, and both apps run business logic against their **own local copy** of the customer. What do you implement?
> - A. Virtual entities
> - B. Dual-write
> - C. A business event
> - D. A recurring DMF import
>
> > [!success]- Answer
> > **B.** Near-real-time, bidirectional physical copy for overlapping masters with logic on both sides. This is MS Learn's own dual-write example.

> [!question] MD05 · **Which two** statements are true for Finance + Operations (on-premises)? *(Choose two.)*
> - A. Business events are supported, but need internet connectivity or custom intranet endpoints
> - B. The Fin & Ops (Application) connector in Power Automate can connect to it
> - C. Electronic reporting configurations can be stored in a local file-system repository
> - D. LCS environment monitoring and diagnostics are available
>
> > [!success]- Answer
> > **A and C.**
> > - B: the Application Connector **can't** be used with on-prem instances.
> > - D: LCS monitoring and diagnostics are cloud-only.

> [!question] MD06 · You upload a deployable package to the Asset library and go to schedule it for production. LCS won't let you. What's the most likely cause?
> - A. The build ran without *Build Pre-Compiled Forms*
> - B. The package hasn't been applied successfully to at least one sandbox in the same project
> - C. The package contains source code
> - D. Production requires a model file instead
>
> > [!success]- Answer
> > **B.** Production requires a successful sandbox deployment in the same project first. In the older Microsoft-managed flow you then mark the package **Release candidate** and **Schedule** it.
> > In **self-service** projects you instead mark the sandbox's **update** (History › Environment changes) as release candidate and run *Update environment* on production — see [[MB-500 M02 ALM and Environment Management|M02]] §1.5.

> [!question] MD07 · You're linking Dataverse from LCS. The customer wants virtual entities and business events now and will configure dual-write maps later. Which template — and could they swap to a different Dataverse environment next year?
> - A. Dynamics 365 standard with Dual-write · Yes
> - B. Dynamics 365 standard · No
> - C. Project Operations · No
> - D. Dynamics 365 standard · Yes, by unlinking
>
> > [!success]- Answer
> > **B.** The *standard* template enables add-ins, VE, business events and the dual-write *platform* without maps. The Power Platform connection is **irreversible**.

> [!example] MD08 · Activity — Prove the compile boundary (≈25 min)
> 1. **Create model** `ContosoCore` → *Create new package* → reference only Application Platform and Application Foundation.
> 2. Add the `CustTable_ContosoCore_Extension` class from §2.1.
> 3. **Build models.** Read the error.
> 4. *Update model parameters* → add Application Suite. Rebuild.
>
> **Done when:** the build is green and you can explain step 3 in one sentence.
>
> > [!success]- Checkpoint
> > Step 3 fails because `CustTable` lives in **Application Suite**, which the model doesn't reference. The package is the compile unit (its own assembly), and references only flow *down* the stack.

> [!example] MD09 · Activity — Source vs no source (≈30 min)
> 1. Export your model:
>    `ModelUtil.exe -export -metadatastorepath=<PackagesLocalDirectory> -modelname="ContosoCore" -outputpath=C:\Temp`
>    (`ModelUtil.exe` is in the packages `bin` folder.)
> 2. *Dynamics 365 › Deploy › Create Deployment Package* → select the `ContosoCore` package.
> 3. Unzip both and compare. Where is your extension class's X++?
>
> > [!success]- Checkpoint
> > - **`.axmodel`** = descriptor + metadata + **source code** + referenced .NET assemblies. It's for moving a model between *development* environments (`ModelUtil -import`).
> > - **Deployable package** = binaries, metadata, reports and resources, with **no source**. It's what runtime environments consume through Asset library › Apply updates.

> [!example] MD10 · Activity — Subscribe to a standard business event (≈30 min, sandbox or UDE with Power Platform integration)
> 1. Power Automate → new automated flow → **Dynamics 365 Finance** connector → **When a Business Event occurs**. Set *Instance*, *Category* and *Business event*; leave *Legal entity* blank.
> 2. Add **Parse JSON**. Get the schema from *Business events catalog › Download schema*, then *Generate from sample*.
> 3. **Save.** Then open *System administration › Setup › Business events* and inspect **Endpoints** and **Active events**.
> 4. Trigger the event (e.g., post a sales invoice) and watch the run.
>
> > [!success]- Checkpoints
> > - A blank legal entity means **all** legal entities.
> > - Saving the flow **creates the endpoint and activates the event** — don't configure it by hand. Look for a new endpoint whose name has a GUID appended.
> > - Event missing from the catalog? The catalog is built during full DB sync. Use *Manage › Rebuild business events catalog*.
> > - The schema generator can't tell `integer` from `number` when the sample value is whole. Check money fields.

### 5.3 Hard — analyse, design, build

> [!question] H01 · IT drafts an on-premises proposal. **Which three** statements are true? *(Choose three.)*
> - A. It can run on Azure Stack HCI
> - B. It can run in the customer's own Azure IaaS subscription
> - C. Entra ID is still required, for LCS and to configure the local agent
> - D. The LCS local agent is installed on an AOSNodeType node
> - E. Some onboarding and project data is stored in US Azure datacenters
> - F. Business events aren't supported
>
> > [!success]- Answer
> > **A, C and E.**
> > - B: no public cloud, including Azure.
> > - D: the agent goes on an **OrchestratorType** node.
> > - F: business events are supported, with internet or custom endpoints.

> [!question] H02 · Goal series — answer **Yes/No** for each solution.
> **Goal:** makers build a canvas app that edits F&O project data **without copying it into Dataverse**. Today the only Dataverse environment is in a **different Entra tenant** from F&O.
> - **S1.** Enable dual-write maps for the project entities.
> - **S2.** Set `IsPublic = Yes`, link F&O to the existing Dataverse environment, and mark the entities *Visible*.
> - **S3.** Provision a Dataverse environment in the F&O tenant, link it through Power Platform integration, mark the entities *Visible*, and build on the `mserp_` tables.
>
> > [!success]- Answers
> > - **S1 — No.** Dual-write copies data.
> > - **S2 — No.** Virtual entities aren't supported across tenants.
> > - **S3 — Yes.** Remember too that interactive app users must also exist as users in F&O (or use an S2S application user).

> [!question] H03 · Ordering — arrange these eight steps to move a change from a developer VM to **cloud production**.
> - Mark the package as **Release candidate**
> - **Get latest** and run a local build
> - Apply the package to a sandbox via **Maintain › Apply updates**
> - **Check in** through Team Explorer
> - **Upload** the deployable package to the Asset library
> - The **build pipeline** produces the deployable package
> - **Schedule** the production update and submit
> - **Validate** in the sandbox (UAT)
>
> > [!success]- Answer
> > 1. Get latest + local build
> > 2. Check in
> > 3. Build pipeline produces the package
> > 4. Upload to the Asset library (manually or by a pipeline task)
> > 5. Apply to the sandbox
> > 6. Validate
> > 7. Mark Release candidate
> > 8. Schedule production
> >
> > A failed production application is investigated by Microsoft and **rolled back** to a good state.
> > **Self-service nuance:** steps 7–8 become *mark the sandbox update as release candidate* → production *Maintain › Update environment*. The whole image (binary + AOT) is promoted, not the package — see [[MB-500 M02 ALM and Environment Management|M02]].

> [!question] H04 · An ISV must (1) hand a partner's developers the solution so they can extend and debug it **with source**, and (2) install it into a customer's self-service **Tier 2** sandbox. Which artifacts?
> - A. (1) deployable package · (2) model file
> - B. (1) model file via `ModelUtil -export` · (2) deployable package through the Asset library
> - C. A model file for both
> - D. A deployable package for both
>
> > [!success]- Answer
> > **B.**
> > **The twist for (2):** self-service Tier 2+ environments require **one combined deployable package** holding *all* custom and ISV packages. The ISV's package must be built together with the customer's own models — it can't be deployed as a standalone module.

> [!question] H05 · During an AX 2012 code upgrade, a developer added `<Customization>AllowAndWarn</Customization>` to `Currency\Descriptor\Currency.xml` to get a green build. The lead wants the package in UAT tomorrow. What's correct?
> - A. Deploy it — `AllowAndWarn` is supported in every environment
> - B. It's a temporary relaxation that allows overlayering while you refactor into extensions. A model that uses overlayering can't be deployed: refactor, then revert the descriptor
> - C. Mark the model as Microsoft-published to bypass the check
> - D. Ship it as a model file instead of a deployable package
>
> > [!success]- Answer
> > **B.** The relaxation exists to help you *remove* overlayering (making extensibility requests where needed). Revert it before anything leaves the dev box. → [[MB-500 M03 Visual Studio Tooling|M03]]

> [!question] H06 · You deploy `ContosoVehicleEntity` (`IsPublic = Yes`, *Public Entity Name* `ContosoVehicle`, *Public Collection Name* `ContosoVehicles`). Power Platform integration is on, yet the maker can't find the virtual table. **Which two** statements resolve the confusion? *(Choose two.)*
> - A. The entity must be marked **Visible** in *Available finance and operations entities*
> - B. The virtual table is named from the **physical** name `ContosoVehicleEntity`, with the `mserp_` prefix
> - C. Rename *Public Collection Name* to match Dataverse naming rules
> - D. Enable dual-write for the entity
> - E. Set *Allow Row Version Change Tracking* to Yes
>
> > [!success]- Answer
> > **A and B.** Virtual entities don't exist in Dataverse until you make them visible. The maker is also searching for the wrong (OData public) name.

> [!question] H07 · There are three F&O environments (DEV, UAT, PROD). You need (1) a flow whose business-event trigger can target **any** of those instances, and (2) a flow that reacts to **create/update/delete** on an F&O entity. Which triggers?
> - A. (1) Dataverse *When an action is performed* · (2) F&O *When a Business Event occurs*
> - B. (1) F&O connector *When a Business Event occurs* · (2) Dataverse *When a row is added, modified, or deleted*
> - C. (1) and (2) both through the F&O connector
> - D. (1) Dataverse *When a row is added, modified, or deleted* · (2) Dataverse *When an action is performed*
>
> > [!success]- Answer
> > **B.**
> > - The Dataverse trigger is bound **1:1** to the linked F&O environment. The F&O connector lets you pick any instance on the tenant.
> > - Data events (CUD) come through the Dataverse row trigger.
> > - **Caveat:** the F&O connector can't target on-premises.

> [!example] H08 · Mini-project — *Credit limit changed* business event (≈2–3 h)
> Build a custom business event, end to end:
> 1. **Contract** `ContosoCreditLimitChangedContract`: customer account, old limit, new limit, legal entity. Use `[DataMember]` + `[BusinessEventsDataMember("@label")]`, and labels throughout.
> 2. **Event** class with the `[BusinessEvents(...)]` attribute, `private new()`, a static `newFrom…` constructor, and `[Wrappable(false), Replaceable(false)] buildContract()` — mirror §2.2.
> 3. **Raise it** with CoC on `CustTable.update()`, sending only when `CreditMax` actually changed.
> 4. Build → open the catalog → *Rebuild business events catalog* if needed.
> 5. Subscribe with Power Automate (MD10) and send an email showing old → new.
> 6. **Stretch:** in a *second* model, add a payload field with CoC on the contract's `initialize()` plus a new `[DataMember]` parm.
> 7. **Research:** find in MS Learn what happens to a sent event if the surrounding transaction **aborts**. Write the answer into this note.
>
> **Done when:** the flow fires once per real change (not on unrelated edits), the payload carries old and new values, and there are no best-practice warnings.
>
> > [!success]- Starter for step 3
> > ```xpp
> > [ExtensionOf(tableStr(CustTable))]
> > final class CustTable_ContosoBE_Extension
> > {
> >     public void update()
> >     {
> >         AmountMST oldLimit = this.orig().CreditMax;
> >
> >         next update();
> >
> >         if (oldLimit != this.CreditMax
> >             && BusinessEventsConfigurationReader::isBusinessEventEnabled(classStr(ContosoCreditLimitChangedBusinessEvent)))
> >         {
> >             ContosoCreditLimitChangedBusinessEvent::newFromCustTable(this, oldLimit).send();
> >         }
> >     }
> > }
> > ```
> > Why this shape:
> > - `orig()` captures the value *before* the write.
> > - The enabled-check means no payload is built when nobody subscribes.
> > - Keeping the trigger in your own model makes the whole event removable as one package.

> [!example] H09 · Mini-project — Architecture Decision Record (≈1–2 h, no code)
> **Scenario — *Karoo Minerals* (fictional).** Head office in Johannesburg. Four mine sites with intermittent connectivity. One jurisdiction's regulator requires ledger data to stay in-country, where there's no Azure region. The board wants Copilot, analytical workspaces and three Power Apps over inventory. IT would "prefer to host it ourselves on Azure".
> **Deliverable:** a one-page ADR (Context · Options · Decision · Consequences) choosing cloud, on-prem, or a split by legal entity. Defend it.
>
> > [!success]- Marking rubric — each point cited in this note
> > - [ ] Rejects "on-prem on Azure" outright; names Azure Stack HCI/Hub or a customer datacenter as the only valid on-prem hosts
> > - [ ] Lists what on-prem loses: Copilot and AI agents, PowerBI.com and analytical workspaces, Planning Optimization, LCS monitoring, Power Automate's F&O connector
> > - [ ] Identity: AD FS + domain-joined AD DS for the app; Entra ID still needed for LCS and the local agent
> > - [ ] Flags that LCS project/onboarding data sits in **US** datacenters — test that against the regulator
> > - [ ] Integration: business events need internet or custom intranet endpoints on-prem
> > - [ ] Operations: the customer owns HA/DR, sandboxes and patching → higher TCO
> > - [ ] Names the trade-off explicitly: the AI and analytics wish-list pulls toward cloud; the sovereignty clause pulls toward on-prem

> [!example] H10 · Mini-project — Export to Data Lake exit runbook (≈2 h)
> **Scenario:** 40 F&O tables flow through *Export to Azure Data Lake* into Synapse pipelines and Power BI. It's late September 2026 and the service stops on **30 Nov 2026**.
> **Deliverable:** a runbook covering target choice, prerequisites, parallel run, validation, cutover and rollback.
>
> > [!success]- Marking rubric
> > - [ ] **Target:** *Link to Microsoft Fabric* (no-copy, fully managed; recommended for transitions) **or** *Azure Synapse Link* (when data must keep landing in your own storage — firewall-restricted accounts and managed identity are supported)
> > - [ ] **Continuity:** same data shapes as the legacy services, so downstream pipelines and Power BI can stay as-is
> > - [ ] **Format:** Synapse Link writes Delta/Parquet by default for F&O data; any CSV consumers must adapt
> > - [ ] **Prerequisites:** Power Platform integration (mandatory anyway); for entities, row version change tracking plus virtual entities enabled; tables can be chosen directly; meet the minimum application version/CU
> > - [ ] **Parallel run:** Synapse Link can run alongside Export to Data Lake — reconcile counts before cutover
> > - [ ] **After the stop:** existing exported files stay in place; no new or changed data is exported; **no extensions** are granted
> > - [ ] **Rollback thinking:** the legacy service can't be your fallback after 30 Nov — the parallel-run window *is* the rollback

### 5.4 New for 18 Dec 2026 — AI development tools

> [!question] N01 · Easy · A developer wants help writing and explaining X++ inside Visual Studio 2022. Which tool fits?
> - A. Copilot Studio
> - B. GitHub Copilot Chat
> - C. Dynamics 365 ERP MCP server
> - D. A client plugin
>
> > [!success]- Answer
> > **B.** GitHub Copilot Chat in Visual Studio is the design-time coding assistant. A, C and D extend the *running* app.

> [!question] N02 · Easy · A class `extends SysCopilotChatAction` and overrides `executeAction`. What have you built?
> - A. An AI tool for Copilot Studio
> - B. A client plugin (client action)
> - C. A business event
> - D. A custom service
>
> > [!success]- Answer
> > **B.** Client plugins extend `SysCopilotChatAction`. AI tools implement `ICustomAPI` and put their logic in `run`.

> [!question] N03 · Medium · *(Choose three.)* Your AI tool class doesn't appear on **Synchronize Dataverse Custom APIs**. Which three must be in place?
> - A. The class implements `ICustomAPI`
> - B. The class extends `SysCopilotChatAction`
> - C. The class is decorated with the custom API attribute
> - D. An action menu item for the class is in a privilege on a duty or role
> - E. A display menu item for the class is on a navigation menu
> - F. Generative orchestration is turned on
>
> > [!success]- Answer
> > **A, C and D.** The form lists a class only when it has the interface, the attribute and a secured action menu item. B is the client-plugin base class; E is the wrong menu item type and irrelevant; F is a Copilot Studio setting.

> [!question] N04 · Medium · Karoo's supervisors want to type "open the loads for truck HT-07" in the Copilot pane and land on the loads form, filtered. Which extension type?
> - A. AI tool with F&O business logic
> - B. Client plugin
> - C. Dataverse virtual entity
> - D. Business event
>
> > [!success]- Answer
> > **B.** Opening and filtering a form needs the user's client session — that's a client plugin. An AI tool is headless and can't open a form.

> [!question] N05 · Medium · An agent built in Microsoft Foundry must read vendor records and run Karoo's X++ credit-check logic in F&O, using one standard protocol. What do you set up? *(Choose two.)*
> - A. The Dynamics 365 ERP MCP server, with Foundry added to Allowed MCP clients
> - B. The static Dynamics 365 ERP MCP server
> - C. An X++ class implementing `ICustomAPI`, secured by an action menu item, reached through `api_invoke_action`
> - D. A client plugin with a global action
> - E. A dual-write map for vendors
>
> > [!success]- Answer
> > **A and C.** The dynamic ERP MCP server serves any allowed MCP client; its data tools read entities and its action tools call your ICustomAPI class. B retired on 1 Oct 2026. D needs a user's client session. E copies data to Dataverse and doesn't run X++ logic.

> [!question] N06 · Medium · Yes or No?
> | Statement | Yes | No |
> |---|---|---|
> | AI tools with F&O business logic can be developed on a cloud-hosted dev VM. | ☐ | ☐ |
> | The ERP MCP server lets an agent see only what the signed-in user's roles allow. | ☐ | ☐ |
> | A client plugin identifier must start with `MS.PA`. | ☐ | ☐ |
> | Generative orchestration is on by default for the Copilot for finance and operations apps agent. | ☐ | ☐ |
>
> > [!success]- Answer
> > **No · Yes · Yes · No.** AI tools are UDE-only. MCP follows the user's security. Client action identifiers begin with `MS.PA`. Generative orchestration is off by default and turned on per agent.

> [!question] N07 · Hard · Goal series. You deploy an AI tool class that implements `ICustomAPI` and has the custom API attribute. It isn't listed on *Synchronize Dataverse Custom APIs*.
> **Solution:** You create an action menu item for the class, add it to a new privilege, add the privilege to a role assigned to the user, build and deploy. Does this meet the goal?
> - A. Yes
> - B. No
>
> > [!success]- Answer
> > **A. Yes.** The missing piece was the secured action menu item. If the tool still can't be called after it's listed, flush the extension cache (DB sync or `SysFlushAOD`). *Variant:* "You enable generative orchestration on the agent" → **No** — that's orchestration, not security.

> [!question] N08 · Hard · Build list. Put these steps for the customer-balance AI tool in order.
> 1. Add a tool in Copilot Studio: Dataverse connector › *Perform an unbound action in selected environment*
> 2. In a UDE, create a model referencing ApplicationSuite and the other required packages
> 3. Create the Dataverse custom API with plugin type `InvokeFnoCustomAPI`
> 4. Write the X++ class with `ICustomAPI`, `CustomAPI`, `AIPluginOperationAttribute` and `DataContract`
> 5. Create the action menu item, privilege and role
> 6. Build and deploy to the environment
> 7. Test in *Test your agent*
>
> > [!success]- Answer
> > **2 → 4 → 5 → 6 → 3 → 1 → 7.** Code and security first, deploy, then the Dataverse API that points at the deployed class, then the Copilot Studio tool, then test.

> [!example] N09 · Hard · Mini-project — Karoo haul assistant (≈45 min, no code)
> Karoo wants three things: (a) any agent in the company answers "how many tonnes left Swartkop today?"; (b) a supervisor in F&O says "open this truck's loads" and the form opens; (c) developers build both faster.
> **Deliverable:** half a page choosing one AI development tool per need, with the prerequisite each one needs.
>
> > [!success]- Marking rubric
> > - [ ] (a) **AI tool** — X++ `ICustomAPI` class over `KMOreLoad`, secured by an action menu item; reached through Copilot Studio (custom API) or the **ERP MCP server** (`api_invoke_action`)
> > - [ ] (b) **Client plugin** — `SysCopilotChatAction`, form-scoped to the truck form, identifier `MS.PA…`, called by an Event activity
> > - [ ] (c) **GitHub Copilot Chat** in Visual Studio 2022 — design time only
> > - [ ] Names **UDE** as the development environment for (a) and (b), and 10.0.40+ for (b)
> > - [ ] Names **security** as the gate: menu item → privilege → role
> > - [ ] Notes the preview status and that on-premises gets none of this

---

## 6. Links

- **Index:** [[MB-500 Master Index]] · **Next:** [[MB-500 M02 ALM and Environment Management|M02 · ALM and Environment Management]]
- **Hubs:** [[Deployable Packages]] · [[Data Entities]] · [[Business Events]] · [[OData]] · [[Security Privileges]] · [[Chain of Command]]
- **Forward links:** [[MB-500 M10 Chain of Command and Events|M10]] (CoC rules) · [[MB-500 M13 Reporting Architecture and Datastores|M13]] (RDP vs query) · [[MB-500 M17 Services and APIs|M17]] (service groups) · [[MB-500 M19 Power Platform M365 and Azure|M19]] (dual-write, VE, business events in depth)

**Sources (MS Learn, retrieved 28 Sep 2026):**
[Differentiate cloud and on-premises architecture](https://learn.microsoft.com/training/modules/explore-technical-architecture-finance-operations/1-cloud-on-prem) ·
[Elements, models, and packages](https://learn.microsoft.com/training/modules/explore-technical-architecture-finance-operations/2-elem-model-pack) ·
[Application components and architecture](https://learn.microsoft.com/training/modules/explore-technical-architecture-finance-operations/application-components-architecture) ·
[Metadata management processes](https://learn.microsoft.com/training/modules/explore-technical-architecture-finance-operations/3-metadata-manage) ·
[Application stack and server architecture](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/application-stack-server-architecture) ·
[Comparison of cloud and on-premises features](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/get-started/cloud-prem-comparison) ·
[On-premises deployment overview](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/deployment/on-premises-overview) ·
[Plan and prepare for on-premises deployments](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/deployment/plan-onprem-deployment) ·
[Deployment options](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/deployment/choose-deployment-type) ·
[Create deployable packages of models](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/deployment/create-apply-deployable-package) ·
[Self-service deployment overview](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/deployment/infrastructure-stack) ·
[Power Platform integration overview](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/power-platform/overview) ·
[Enable Power Platform integration](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/power-platform/enable-power-platform-integration) ·
[Virtual entities FAQ](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/power-platform/faq) ·
[Business events developer documentation](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/business-events/business-events-dev-doc) ·
[Removed or deprecated platform features](https://learn.microsoft.com/dynamics365/fin-ops-core/fin-ops/get-started/removed-deprecated-features-platform-updates) ·
[Transition from legacy data integration services](https://learn.microsoft.com/power-apps/maker/data-platform/azure-synapse-link-transition-from-fno) ·
[Export and import models](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/models-export-import) ·
[Models and packages](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/dev-tools/models) ·
[Relax model restrictions to refactor overlayering](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/extensibility/refactoring-over-layering) ·
[Business events in Power Automate](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/business-events/business-events-flow) ·
[Troubleshoot business events](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/business-events/troubleshooting) ·
[Application Connector](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/data-entities/fin-ops-connector) ·
[Source control processes (unit)](https://learn.microsoft.com/training/modules/explore-technical-architecture-finance-operations/4-source-control) ·
**Added 30 Nov 2026 (18 Dec 2026 outline):**
[MB-500 study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/mb-500) ·
[Extend Copilot capabilities (unit)](https://learn.microsoft.com/training/modules/explore-ecosystem-main-components-finance-operations/extend-copilot) ·
[Architecture of Copilot in F&O](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/copilot/copilot-architecture) ·
[Create AI tools with F&O business logic](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/copilot/copilot-ai-plugins) ·
[Tutorial: Create AI tools](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/copilot/tutorial-create-ai-plugins) ·
[Create client plugins](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/copilot/copilot-client-plugins) ·
[Use Model Context Protocol for F&O](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/copilot/copilot-mcp) ·
[Copilot support for F&O development (release plan)](https://learn.microsoft.com/power-platform/release-plan/2025wave1/data-platform/copilot-support-finance-operations-development) ·
Knowledge checks: [technical architecture](https://learn.microsoft.com/training/modules/explore-technical-architecture-finance-operations/7-check), [ecosystem](https://learn.microsoft.com/training/modules/explore-ecosystem-main-components-finance-operations/6-check), [integration concepts](https://learn.microsoft.com/training/modules/explore-finance-operations-apps-integration-concepts/check)
