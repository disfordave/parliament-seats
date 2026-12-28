# 🏛️ Parliament Seats

![Parliament Seats Mockup](docs/images/parliament-seats-mockup.jpg)

[![CI](https://github.com/disfordave/parliament-seats/actions/workflows/ci.yml/badge.svg)](https://github.com/disfordave/parliament-seats/actions/workflows/ci.yml)
[![Deploy to Pages](https://github.com/disfordave/parliament-seats/actions/workflows/deploy.yml/badge.svg)](https://github.com/disfordave/parliament-seats/actions/workflows/deploy.yml)
![Licence](https://img.shields.io/badge/Licence-AGPL--3.0--or--later-blue)

🌐 **Live Demo:** [https://parl.hsw.is](https://parl.hsw.is)

Parliament Seats is an interactive **coalition simulator and parliamentary seat visualiser** inspired by election-night graphics used in television broadcasts.

Many election visualisations show seat distributions for a single election. Parliament Seats generalises that idea into a reusable tool where users can explore **different parliamentary systems, party configurations, and coalition scenarios** across many parliaments.

The application allows users to experiment with political party configurations and instantly see how seat distributions translate into potential governing coalitions.

---

# Why this project exists

Election broadcasts often include beautiful interactive graphics showing how seats are distributed in a parliament and which coalitions might form a government.

However, these tools are usually tied to **a specific election and dataset**.

Parliament Seats was created to make that experience reusable:

- explore different parliamentary systems
- test hypothetical election outcomes
- experiment with coalition combinations
- visualise how seat distributions affect governing majorities

---

# Features

## Coalition simulation

Select political parties and instantly see whether they reach a governing majority.

Seat totals and majority thresholds update in real time as parties are selected.

---

## Tie-breaker logic

Supports parliamentary systems where a **tie-breaking vote** may determine the outcome (e.g. the US Senate model).

Tie-breaking is treated as a **vote outcome rule**, not as an additional seat.

---

## Vacant seats

Seats can be empty for a while, such as after a resignation or a death. Majorities can still be counted from **every seat a parliament has**, so they stay the same however many seats are vacant:

| Parliament     | Seats | Absolute majority |
| -------------- | ----- | ----------------- |
| European Union | 720   | 361               |
| Turkey         | 600   | 301               |
| France         | 577   | 289               |
| Canada         | 343   | 172               |

Vacant seats have black and grey stripes. They are at the right end of the half circle and the bar, and last in the party list, where they cannot be selected for a coalition.

In edit mode, the total and the vacant seats can be changed for any parliament, including custom ones. In JSON files, the total is `total_seats`. Without it, the total is the sum of the parties' seats, and no seats are vacant.

---

## Sample parliaments

Includes sample parliamentary structures such as:

- European Union
- Germany (Bundestag)
- Austria (Nationalrat)
- Netherlands (Tweede Kamer)
- Belgium (Kamer / Chambre)
- United Kingdom (House of Commons)
- South Africa (National Assembly)
- Australia (Senate and House)
- Canada (House of Commons / Chambre des communes)
- France (Assemblée nationale)
- Malta (House of Representatives)
- New Zealand (House of Representatives)
- Quebec (Assemblée nationale)
- Spain (Congreso de los Diputados)
- Turkey (Türkiye Büyük Millet Meclisi)
- United States (Senate)

Users can also create custom parliament configurations.

---

## Political spectrum visualisation

Parties can be sorted and displayed according to their **political positioning** (left → centre → right), allowing users to visualise ideological balance within coalitions.

---

## Interactive seat visualisation

Seat distributions are displayed using:

- horizontal bar charts for seat counts
- pie charts for seat distribution
- majority threshold indicators

Hovering over (or tapping) the half circle shows each party's short name and seat count.

Visualisations update instantly when party data changes.

---

## Seats from votes

In edit mode, each party can be given a vote count or a vote share, and the seats are calculated from them with the **D'Hondt**, **Sainte-Laguë**, or **largest remainder** (Hare) method.

Set the total number of seats next to the title. A total below the seats already filled applies once the seats are recalculated.

An **electoral threshold** is optional: parties below that percentage of the votes get no seats, and their seats go to the parties that pass it. As in Germany, the threshold counts all votes, so a party with 4.98% misses a 5% threshold even when the parties that won no seats are not listed. Vote shares are out of 100, and for vote counts the total votes can be set to include the parties that are not listed. Parties can be marked **exempt from the threshold**, like national minority parties such as the SSW in Germany.

---

## Scenario import / export

Parliament configurations can be saved and shared using **JSON import/export**, either as a `.json` file or as text copied to the clipboard.

This allows users to:

- store custom scenarios
- recreate hypothetical elections
- share configurations with others
- paste a shared configuration straight from a message

Scenarios can also be shared as a **link**. The data is compressed into the part of the URL after `#`, so it never reaches the server.

---

## Images and embedding

The current coalition can be downloaded or copied as a **PNG image** in square (1:1), portrait (4:5, the tallest Instagram feed post), vertical (9:16, for stories and reels), or wide (16:9) format. Images are drawn in the browser.

**Copy embed code** gives an `<iframe>` for showing the chart on another website. Readers can select parties in it, start over with **Select all** or **Deselect all**, go back to the embedded coalition with **Reset**, and open it in the full app. The included script resizes the iframe to fit; sites that strip scripts show it at a fixed height.

Embeds can also be built by hand:

- `?embed` shows only the chart
- `?embed&parliament=Germany` shows a sample parliament (`?country=` also works)
- `&theme=dark` or `&theme=auto` changes the default light theme

---

## Multilingual interface

The application currently supports:

- English
- German (Deutsch)
- French (Français)
- Dutch (Nederlands)
- Turkish (Türkçe)
- Spanish (Español)

Each language has its own page, such as `/de/` or `/es/`, with English at the root. These pages carry their own title, description, social cards and `hreflang` links, so search engines can list each language, and the build adds them all to `sitemap.xml`. The page and social card text for each language lives in the `seo` section of its file in `src/i18n/`.

The root page uses the language chosen before, or else the browser's language. The `?lang=` URL parameter also changes the language. Share links and embeds point at the root page, so they open in the reader's language unless the shared data includes one.

---

## Responsive design

Parliament Seats works across desktop, tablet, and mobile devices.

The visualisation layout adapts automatically to different screen sizes.

---

# Getting started

## Prerequisites

- Node.js 20+
- npm or yarn

---

## Installation

Clone the repository:

```bash
git clone https://github.com/disfordave/parliament-seats.git
cd parliament-seats
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open:

```
http://localhost:5173
```

---

# Available scripts

| Command           | Description               |
| ----------------- | ------------------------- |
| `npm run dev`     | Start development server  |
| `npm run build`   | Build for production      |
| `npm run preview` | Preview production build  |
| `npm run lint`    | Run ESLint                |
| `npm run format`  | Format code with Prettier |
| `npm run test`    | Run tests using Vitest    |

---

# Built with

- **React** — UI framework
- **TypeScript** — static typing
- **Vite** — development server and build tool
- **Zustand** — state management
- **Tailwind CSS** — styling
- **Nivo** — data visualisation
- **Motion** — UI animations
- **Vitest** — unit testing

---

# How it works

1. Select a sample parliament or create a custom one
2. Add or modify political parties and seat counts
3. Adjust ideological positions or party metadata
4. Select parties to form potential coalitions
5. Instantly see whether a governing majority is reached

---

# Contributing

Contributions are welcome.

Possible areas for improvement include:

- additional parliamentary systems
- updating existing parliaments
- visualisation improvements
- accessibility enhancements
- additional language support

To contribute:

```bash
git checkout -b feature/your-feature-name
git commit -m "Add feature"
git push origin feature/your-feature-name
```

Then open a pull request.

## Adding a sample parliament

Samples live in [`src/data/parliaments.ts`](src/data/parliaments.ts). Please follow these rules so the list stays consistent.

**What to add**

- **Real parliaments that exist today.** No fictional, proposed or abolished ones.
- **The current composition.** Use the seat numbers in force now, and set `updateDate` to the date they are from.
- **The incoming composition, after an election.** Until the newly elected members take their seats, a chamber can have two samples: the outgoing composition and the incoming one, as in `Spain (2023-2026)` and `Spain (2026-)`.
- **A historical composition**, such as a landmark election, only when it adds something the current one can't. Explain why in the pull request.
- **A source.** Link where the seat numbers come from in the pull request. (Optional, but strongly encouraged.)

**Naming**

- **The place's name only, without the country it is part of.**
  - ✅ `London`, `Wallonia`, `Quebec`, `Germany`
  - ❌ `London, UK`, `Wallonia, Belgium`, `Quebec, Canada`, `Germany, Europe`
- **A short chamber name for an upper house, or when adding more than one chamber** of the same parliament, as in `United States (Senate)`, or `Australia (House)` and `Australia (Senate)`. A lower or only chamber on its own needs no chamber name, as in `Germany`.
- **Years for any composition other than the current one**, showing the term it sits: the year it took its seats, then a hyphen, then the year it was replaced. They go in the same brackets, after any chamber name, as in `Australia (House, 2022-2025)`. Use a plain hyphen (`-`) with no spaces, so the name is easy to type in a link. The current composition has no years, unless the chamber also has an incoming one.
  - Outgoing: a closed range that ends the year the newly elected members take their seats, as in `Spain (2023-2026)` for the Congreso elected in July 2023, which sits until the one elected in November 2026 takes over.
  - Incoming: an open range, from the year it takes its seats, as in `Spain (2026-)`.
  - Historical: a closed range, as in `Germany (2021-2025)`.
- **`name` is in English**, and links use it (`?parliament=Germany`), so avoid renaming a sample once it is published. Elections are the exception, with two renames:
  - When an incoming composition is added, the current one gets its closed range, as in `Spain` becoming `Spain (2023-2026)`.
  - When the new members take their seats, the incoming sample keeps its name, open range included. At the next election, close its range, as in `Spain (2026-2030)`.
  - The outgoing composition stays only if it is worth keeping as a historical one. A link to a name that no longer exists opens the default sample.
- **`localizedNames` gives the name in every other language.** Translate the place and the chamber, and keep everything else in the brackets as in English, as in `Spanien (2023-2026)`. TypeScript reports any language that is missing.
- **No flags or emoji.**

**Seats**

- **`total_seats` when some seats are vacant**: the number of seats the chamber has by law, as in `577` for France or `343` for Canada. Leave it out when every seat is filled, or when majorities are counted from the filled seats only.
- **A seat is only vacant when nobody holds it.** Members who were elected but do not sit, such as those of Sinn Féin in the United Kingdom, do not leave a vacant seat.

**Parties**

- **An `id` that starts with a short code for the sample**, like `us-democratic` or `au-senate-liberal`. Each `id` must be unique within its sample. A party keeps the same `id` in every composition of a chamber, as `us-democratic` does in both US Senate samples.
- **A `position`** from -100 (left) to 100 (right).
- **Members who sit with a party, such as independents who caucus with it, can be counted with that party.** Say so in `name`, as in `Democratic Party (including independents)`.

**Checklist**

1. Add the entry to [`src/data/parliaments.ts`](src/data/parliaments.ts). Copying an existing one is the easiest start.
2. Run `npm run build` and `npm run test`.

Optional, but strongly encouraged:

- Add it to the [Sample parliaments](#sample-parliaments) list above, with the chamber's own name, as in `Germany (Bundestag)`. A chamber with more than one composition is listed once, without years.
- Add it to `seo.parliaments` in [`src/i18n/`](src/i18n/), in the same style. Add it to every language file or to none, since a test checks that the lists are the same length.

---

# Licence

This project is licensed under the **GNU Affero General Public License v3.0 or later (AGPL-3.0-or-later)**.

You are free to use and modify the project, but if you deploy it as a service, you must also share your modifications under the same licence.

See the [LICENSE](LICENSE) file for details.
