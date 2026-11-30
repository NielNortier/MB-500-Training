---
title: MB-500 Dev Refresher Challenges
aliases: [Dev Refresher, Karoo Haul Challenges]
tags: [mb500, mb500/lab, mb500/d2, mb500/d3]
model: KarooExtensions
prefix: KM
status: in-progress
created: 2026-10-16
---

# MB-500 · Dev Refresher Challenges

> *Small stones first; the haul road is built one load at a time.*

> [!abstract] What this is
> Five easy-to-medium hands-on challenges to get the developer muscles moving again: data types, tables, forms, table logic and extensions. Each one builds on the last, so the finished set is a small working slice of Karoo.
> Build everything in your **`KarooExtensions`** model with the **`KM`** prefix.

← [[MB-500 Master Index]] · Related: [[MB-500 M03 Visual Studio Tooling]]

> [!info] The scenario
> Karoo Minerals runs a fleet of haul trucks across its pits. Each load of ore that leaves a pit is logged against a truck, a pit and a grade.

## Progress

- [ ] Challenge 1 · Data types
- [ ] Challenge 2 · Tables
- [ ] Challenge 3 · Forms and navigation
- [ ] Challenge 4 · Table logic in X++
- [ ] Challenge 5 · Extend the standard

---

## Challenge 1 · Data types (Easy)

*Create the vocabulary before the furniture.*

- [x] **Base enum `KMOreGrade`:** Waste, Low, Medium, High. Make it **extensible** and give every value a label.
- [x] **Base enum `KMMinePit`:** Doornrivier, Swartkop, Vaalbank.
- [x] **EDT `KMTruckId`:** a string that extends a sensible standard EDT, size 20, with a label and help text.
- [x] **EDT `KMLoadTonnes`:** a real with 2 decimals, a label and help text.
- [x] **EDT `KMLoadId`:** a string for the load's identifier, size 20.
- [x] Put every user-facing text in a **label file** (for example `KMLabels`). No hard-coded strings.

> [!check] Done when
> The model builds clean and all the labels resolve in the designer.

---

## Challenge 2 · Tables (Easy–Medium)

- [x] **`KMHaulTruck`** (Table group: Main): TruckId, Description, CapacityTonnes, Active (NoYes).
- [x] **`KMOreLoad`** (Table group: Transaction): LoadId, TruckId, LoadDate, Pit, Grade, Tonnes.
- [x] Every field uses your EDTs or enums. No bare primitives.
- [x] Each table has a unique index on its ID, set as the **primary index** and **replacement key**, and marked as an **alternate key**.
- [x] Field groups **AutoLookup**, **AutoReport** and **Overview** are filled in.
- [x] A **relation** from `KMOreLoad.TruckId` to `KMHaulTruck`, plus the reference table or EDT relation on `KMTruckId` so lookups work.
- [x] A **delete action** on `KMHaulTruck` so a truck can't be deleted while it has loads.

> [!question] One-line answer
> Which delete action type did you choose, and why?

> [!check] Done when
> The database sync succeeds, and the table browser shows a truck lookup on `KMOreLoad.TruckId`.

---

## Challenge 3 · Forms and navigation (Medium)

- [ ] **Form `KMHaulTruck`** using the **Simple List** pattern, with zero pattern errors.
- [ ] **Form `KMOreLoad`** using **Simple List and Details**. The grid shows LoadId, LoadDate and Truck; the details pane shows everything else in a sensible grouping.
- [ ] **Display menu items** for both forms, with labels.
- [ ] A way to reach them: either a new `KMMining` menu, or a **menu extension** on a standard module menu.
- [ ] *Bonus:* a menu item button on the truck form that opens the loads form filtered to the selected truck.

> [!check] Done when
> You can open both forms from the navigation pane on your dev box and create a truck and a load.

---

## Challenge 4 · Table logic in X++ (Medium)

- [ ] On `KMHaulTruck`, static `find(_truckId, _forUpdate = false)` and `exist(_truckId)` methods, following the standard pattern (including `selectForUpdate`).
- [ ] On `KMOreLoad`, `initValue()` sets LoadDate to today. Use the **session date**, not the system clock.
- [ ] On `KMOreLoad`, `validateField()`: Tonnes must be greater than 0.
- [ ] On `KMOreLoad`, `validateWrite()`: Tonnes may not exceed the truck's CapacityTonnes, and the truck must be Active. Show a labelled `checkFailed` message for each.
- [ ] A **display method** `truckDescription()` on `KMOreLoad`, shown on the loads form.

> [!check] Done when
> Saving a 0 t load, a load over capacity, or a load on an inactive truck each fails with your own message.

---

## Challenge 5 · Extend the standard (Medium)

*Karoo wants every warehouse linked to the pit it serves.*

- [ ] Add a field `KMMinePit` to **`InventLocation`** with a **table extension**.
- [ ] Show it on the **`InventLocation`** form with a **form extension**, in a sensible group on the General tab.
- [ ] Use **Chain of Command** on `InventLocation.validateWrite()`: when the warehouse type is Default, the pit is mandatory.

> [!question] Two-line answer
> 1. Why didn't you use an overlay?
> 2. Name one thing an EDT extension **can't** change.

> [!check] Done when
> The field appears on the Warehouses form and the CoC rule fires.

---

## Handing in

> [!tip] What to send for marking
> - **X++ code:** paste it here under each challenge, or drop the class or table XML into this folder.
> - **Metadata:** property lists or screenshots of EDTs, indexes, relations and form patterns.
> - **Written answers:** your one-liners for Challenges 2 and 5.

### Marking

Each challenge is scored out of 10. Correctness counts most, then best practice (labels, naming, pattern compliance), then exam relevance. Feedback will flag anything that would cost marks on the real exam.

| Challenge | Score | Notes |
|---|---|---|
| 1 · Data types | 6/10 | No help text on any EDT; KMLoadTonnes has no label; MKMinePit prefix typo; en-ZA KMlbl09 has a leading space; labels "TruckId"/"LoadId" should read "Truck ID"/"Load ID". Enums, label file and Num choice are solid. |
| 2 · Tables | /10 | |
| 3 · Forms and navigation | /10 | |
| 4 · Table logic in X++ | /10 | |
| 5 · Extend the standard | /10 | |
| **Total** | **/50** | |

## My solutions

### Challenge 1

### Challenge 2

### Challenge 3

### Challenge 4

### Challenge 5
