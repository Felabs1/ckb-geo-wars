# CKB Geo-Wars: System Architecture & Game Design

> **⚠️ This document is out of date.** It describes an earlier design —
> Spore DOBs, JoyID, and a vanilla-JS Canvas frontend — none of which matches
> the code. The game today is a React client, the **Fikey** wallet, Fiber
> payment channels for play, and a single settled board cell on CKB.
>
> See `README.md` for what is actually built, and
> `.claude/plans/` for the hardening plan that supersedes this file.

## 1. High-Level Overview

CKB Geo-Wars is a decentralized, geo-political simulation and yield-farming game built on the Nervos CKB blockchain. It utilizes the UTXO model for state management, Spore DOBs for true digital ownership, and JoyID for frictionless onboarding. The game operates as a "Tri-Party Flywheel," structurally aligning the economic incentives of the players, the protocol, and the network layer.

---

## 2. System Architecture (The Stack)

The application is decoupled into three distinct layers to ensure security, high throughput, and a seamless Web2-like user experience.

- **Layer 1 (State & Security): Nervos CKB (Rust)**
  The foundational ledger. Smart contracts written in Rust enforce the rules of conquest, validate payment outputs, and prevent state manipulation.
- **Layer 2 (Routing & Micro-transactions): Fiber Network**
  Handles the high-frequency state changes and micro-transactions (like Imperial Tribute distributions) off-chain to prevent L1 bloat and ensure instant execution.
- **Identity Layer: JoyID**
  Provides WebAuthn-based wallet creation. Removes the need for seed phrases, allowing players to onboard in seconds.
- **Asset Layer: Spore DOBs (Digital Objects)**
  Conquered territories are minted as on-chain digital assets. Data is stored directly within the CKB cell, ensuring zero reliance on external centralized servers.
- **Client Interface: HTML5 / amCharts**
  A lightweight, vanilla JavaScript and Canvas-based frontend that visualizes the L1 state in real-time.

---

## 3. The Core Economic Engine (Game Theory)

The game economy relies on mathematically enforced smart contracts. Profit is not generated from thin air; it is extracted via mandatory transaction routing.

### The Mandatory Markup

To conquer a territory, the buyer must pay the current price multiplied by a hardcoded premium. This ensures the previous owner always exits at a profit.

> P_new = P_current \* 1.20

### The Imperial Tribute (Passive Yield)

Nations whose citizens collectively hold the highest "Empire Value" become Global Hotspots. Citizens of Top 3 Hotspots earn a protocol-level tax on every global conflict.

> Tribute = P_paid \* 0.02

### Economic Strategies

- **The Mercenary (Active):** Exploits the markup. Buys cheap land in highly contested war zones, relying on bots or rival players to over-conquer the tile and trigger the 20% profit liquidation.
- **The Imperialist (Passive):** Focuses on consolidation. Buys expensive, stable land to push their Home Nation into the Top 3 Hotspots, farming the global 2% transaction volume.
- **The Kingmaker (Sabotage):** Uses capital to selectively attack rival Superpowers. By inflating the cost of a rival's low-value tiles, the Kingmaker drains their liquidity and knocks them off the Hotspot leaderboard.

---

## 4. The User Journey

The player experience moves from low-friction entry to high-stakes strategic planning.

1.  **The Pledge (Identity)**
    The user connects JoyID and selects a "Home Nation." This transforms them from a solo player into an economic representative of a global faction.
2.  **First Blood (Investment)**
    The user scans the map and purchases their first "Unclaimed" tile for the base price. The tile visually updates with their nation's flag pin and colors.
3.  **The Liquidation (Validation)**
    A rival faction attacks the user's tile. The user loses the territory but receives an instant on-chain deposit equal to their initial investment plus 20%.
4.  **The Hotspot Race (Endgame)**
    The user reinvests profits into building a massive geographical block. Their Home Nation breaches the Top 3. The user begins receiving a continuous stream of micro-transactions (Tribute) from every war occurring globally.

---

## 5. Development Topology & Component Ownership

To execute this architecture effectively, component ownership should be isolated to maintain development velocity:

- **Core Systems & Rust Contracts:** Felix Awere
- **Full-Stack & Architectural Integration:** Peter
- **Project Coordination & Technical Alignment:** Ted

---

## 6. UTXO State Transition Flow

Unlike account-based models (EVM), Geo-Wars utilizes CKB's Cell model. A conquest is a consumption of an old state and the generation of a new one.

**Input Cell (Previous State):**

- Owner: `0xAlice`
- Price: `100 CKB`

**Transaction Logic (Smart Contract Validation):**

- Verify Input signature.
- Enforce `100 * 1.20 = 120` payment logic.
- Route `120 CKB`: `100` (Principal) + `20` (Profit) to `0xAlice`.

**Output Cell (New State):**

- Owner: `0xBob`
- Price: `120 CKB`
