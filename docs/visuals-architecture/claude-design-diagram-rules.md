# Diagram rules: case-study visuals architecture diagrams

This file sets out the conventions and practices built up over four rounds of UML-style architecture diagrams of the portfolio site's case-study visuals: v1 (status quo), v2 (initial rework), v3 (target) and v4 (implemented). Apply them by default to any future diagram in this series, or in this style. Where a new architecture brief conflicts with this file, follow the brief, and note the conflict.

Contents:

1. Sources and precedence
2. The artifact, pages and artboards
3. Panel contents
4. Notation
5. What gets pulled from the diagram
6. Edge routing and simplification rules
7. The layout optimizer (simulated annealing)
8. Styling and clean-up rules
9. Sizing and page alignment
10. Working with hand edits
11. SVG export
12. Checklist for a new version

---

## 1. Sources and precedence

- Each version comes from two markdown files:
  - The **spec** (for example `specification-v4.md`), which describes the code.
  - The **diagram brief** (for example `architecture-v4.md`), which lists the nodes, members, notes and edges, and the contents of Panels B and C.
- **The spec takes precedence over the brief** wherever they disagree.
- Transcribe member lines, notes and footers **verbatim** from the brief, including lowercase starts such as "the `sizes` of…" and "fills by `--playback-progress`…". Don't paraphrase.
  - Exception: text that this file says to drop (section 5).
- Backticked spans render in monospace, both in prose and in labels.
- After building, check the diagram against the brief's completeness checklist, if it has one.

## 2. The artifact, pages and artboards

- **Where everything lives:** one Design-canvas artifact ("Case Study Visuals Architecture Diagrams").
  - Each version gets **its own canvas page**, named "<Name> (vN)": "Status Quo Architecture (v1)", "Initial Rework (v2)", "Target Architecture (v3)" and "Implemented Architecture (v4)".
  - Never change an earlier version's page while building a new one.
- **One `.dc.html` file per artboard.** The file prefix is per version: none for v1, `T_` for v2, `V3_` and `V4_` after that.
- **Artboards per page:**

  | Artboard | Board title | Export name |
  |---|---|---|
  | Notation key | "Notation key" | `000-legend.svg` |
  | Panel A | "A · Structure" | `001-structure.svg` |
  | Panel B | "B · Instances" | `002-instances.svg` |
  | Panel C | "C · Figure dispatch and rules" (title follows the brief) | `003-dispatch.svg` |
  | Panel D, only when the brief has one (v1 and v2 had annotations or a resolution map) | "D · …" | `004-annotations.svg` |
  | "Not visuals (deliberately omitted)" | the same | `999-omitted.svg` |
  | "Removed from v1", v2 only | the same | `999-removed.svg` |

- **`canvas.json`:**
  - Holds `boards` (`{x, y, w, h, title, page}`), `order` and `pages` (`[{id, name}]`).
  - Add the new boards and the page. **Never** touch another page's boards; the user moves them by hand.
- **Each artboard file contains:**
  - An `<x-dc>` root.
  - A `<helmet>` with the Inter and JetBrains Mono font links and a `<style>` block.
  - A support script.
  - A DCLogic script whose `data-props` holds `"$preview": {"width": W, "height": H}`. Keep `$preview`, the root div's size and the board's `w`/`h` in sync whenever you resize.
- **Helmet style, on every artboard:** `html,body{margin:0;overflow:hidden}`. This prevents stray scroll bars on the canvas.

## 3. Panel contents

- **Notation key:**
  - Node stereotypes and families, with their colour swatches.
  - Member syntax and footers.
  - Every edge kind, each with a sample line and a meaning.
  - The header icons (section 4.3) and tags (`«from Figure»`, client, private).
  - Ghosts.
  - Panel B's chips.
- **Panel A, Structure:**
  - Every type, component, hook and constant, grouped into frames by source file.
  - All edges.
  - This is the panel the optimizer and the routing rules apply to.
- **Panel B, Instances:**
  - One lane per case-study route, showing every visual instance in page order, under section headings.
  - Each instance is a card: its kind (coloured by family), what it shows, then chips for caption source, element (figure or div), widths and flags.
  - Group and multi-visual cards use "each:" and "group:" chip prefixes.
- **Panel C, Dispatch and rules:**
  - The dispatch diamond (`switch (kind)` inside `FigureFrame`), with a column of branches. Each branch shows its body, family colour and use counts.
  - The caption-resolution table, with its notes.
  - Carousel captions.
  - Width presets, drawn as proportional bars.
  - The framing table.
  - The feature-layout diagrams.
  - A numbered list of rules that hold throughout.
- **"Not visuals"**: a small box listing what is deliberately left out of scope.

## 4. Notation

### 4.1 Nodes (Panel A)

- **Header:** the `«stereotype»` line (`type`, `component`, `function`, `hook`, `constant`, `modal`), then the name in monospace. Private (non-exported) names are prefixed with `−`.
- **Members:** one per line, in monospace. Text after `⟂` in a member line renders as a grey note.
- **Union compartments:** a discriminated union is drawn as tinted sub-compartment header rows, such as `«branch» kind: "picture"` or `window` / `phone or watch`. The rows are tinted with the family colour of the code that handles them.
- **Footers:** prose under a rule. A leading `→ …` gives what the node returns or renders.
- **Chips under the name:** aliases, such as `Visual = FigureProps`.
- **Tags:**
  - "client": a `"use client"` component or file. The frame title gets a `"use client"` tag too.
  - `«from Figure»`: a member that `Figure` supplies rather than the author.
- **Family colours** (header fill):

  | Family | Colour |
  |---|---|
  | Shell / dispatch | `#D6E6FA` |
  | Asset bodies | `#FAEDB4` |
  | Text bodies | `#E6D9F7` |
  | Modal | `#F6D7E6` |
  | Route illustrations | `#D8EFCF` |
  | Assets / content | `#FCDDC2` |
  | Shared infrastructure | `#E9ECF0` |

- **Frames:** one per source file. The title is the path, plus "package" and any "use client" tag; illustration frames also carry a one-line note.
  - Frame padding is 48px on the sides and bottom; the title band is 80px.
  - Nodes sit on a 16px grid.
- **Ghost nodes:** dashed and grey. Used for things outside the diagram's scope that edges still point at, such as `children`, `Subsection` and the `src/hooks/` hooks, which sit in a dashed ghost frame.

### 4.2 Edges

| Kind | Line | Head | Meaning |
|---|---|---|---|
| renders | solid, 1.5px, dark | filled | A renders B. The label gives multiplicity and conditions: `×n`, `×2`, `[if …]`, `[unless …]`. |
| dispatches | solid, 3px, dark | filled | `FigureFrame`'s `switch (kind)` → each body. The edges share one trunk. |
| opens | dashed `6 4`, 1.5px | filled | A opens a modal (`Lightbox`, `ScrubbingPlayer`). |
| calls | solid, 1px | open | A calls a function or hook. |
| derives | solid, 1.5px | hollow triangle | A type derived from another. Labelled with the operation (`Omit<…>`, `DistributiveOmit<…>`, `Extract<…>`, `Exclude<…>`, `&`). Lands on the **branch row** it produces. |
| typed by | dotted `1.5 3.5`, 1.25px | open | A member is typed by another type. Used only where it isn't obvious (section 5.1). |
| styles with | dotted `1 3`, 1px, light grey | none | A constant styles a component or another constant. |
| CSS var | dashed `5 3`, coloured | open | Sets a CSS custom property, labelled with its name (`--playback-progress`). |
| imports | dashed `5 3`, 1px, grey | open | `content.tsx` imports a name from `illustrations.tsx`. Labelled with the name. Comes with a note: "Imports flow only from `illustrations.tsx` to `content.tsx`, never back." |

- Edges attach to a specific **member row** (source row and target row) whenever the brief names one. Labels sit on a straight segment of at least 24px.
- **Arrowhead marker ids** are unique per edge, so that SVG export doesn't merge them.

### 4.3 Icons that replace edges

| Icon | Meaning | Replaces |
|---|---|---|
| Next.js image icon, in the node header | "renders `next/image` `Image`" | the `Image` edge and ghost |
| Expand icon (Lucide `maximize-2` in a small white box), in the node header | "renders `FloatingExpandButton` `[if expandable]`" | that edge |

The key explains both icons. A node can carry both (for example `CarouselBody`).

## 5. What gets pulled from the diagram

### 5.1 "Obvious" typed-by edges are removed

- **What counts as obvious:** a typed-by edge is obvious when the type's name already appears in the destination member line (`picture: Picture`, `tone?: Tone`, `visuals?: Visual[]`).
  - ALL_CAPS constants count as well: `PICTURES` and `VIDEOS` already name `Picture` and `Video`.
- **Removed so far:**
  - The content trunk from the asset types into `content.tsx`.
  - `Width` → branches; `Tone` → `tone`.
  - `Visual` → `Feature` (`import type`).
  - `Heading` and `LucideIcon` typed-by edges.
- **Kept, because the name doesn't appear in the member line:**
  - `Device` → `Video` (`D`).
  - `Picture`'s two self-loops (`expanded`, `compact`). These are drawn by the panel code directly, not as entries in `EDGES`.
- **Labels:** the user also judged the "children" labels and similar name-echo labels obvious. Leave them off.

### 5.2 Unconnected ghosts are removed

- Delete any ghost node that has no remaining edge once obvious edges are gone. So far that covers `Heading`, `LucideIcon` and `ClientLogo` (since v3), and `Paragraph` in v3.
- A ghost comes back if a real edge reaches it again. In v4, `CalloutBody` renders `Paragraph` `[kind = "mark"]`.
- Always keep:
  - the `children` ghost (custom branch → illustration frames)
  - the `Subsection` ghost
  - the `src/hooks/` ghost frame

### 5.3 Edges replaced by icons

- `Image` and `FloatingExpandButton` edges become header icons (section 4.3).
- `FloatingExpandButton` stays as a node in `controls.tsx`, because `FLOATING_BUTTON_CLASS_NAMES` styles it.

### 5.4 Duplicate and stacked lines

- Segments that overlap perfectly, because they share a source or a target, are **merged** into one line. Stacked duplicate lines rasterize as noise.
- When several edges of the same kind share a trunk, the label is shown once per bundle. Examples: `Omit<sizes>` once for `PictureBody`'s two derives, and one dispatch trunk.
- Two edges between the same pair can be collapsed into one with a combined label when the brief allows it. In v4, `CarouselBody` → `DeviceFrame` covers both the interactive frame and the static invisible copy.

### 5.5 Not carried forward between versions

- **Status markers** (green for resolved or kept, red full fill for partly resolved), **was-badges**, **O# tags** and the **sketch tag** were v2/v3 review devices. Drop them once a version is implemented (v4).
- **Panel D** and **"Removed from v1"** exist only when the brief asks for them.

### 5.6 Out of scope ("Not visuals")

Things the brief marks as not visuals, such as UI images like `ClientLogo`, go in the "Not visuals (deliberately omitted)" box, not in Panel A.

## 6. Edge routing and simplification rules

### 6.1 Goals (judged over the whole panel, not edge by edge)

1. **Fewer corners** in edge lines.
2. **Fewer crossings.**
3. **Shorter edges** overall.
4. **Less whitespace:** compact frames, and a compact panel bounding box.

### 6.2 Allowed

- Reordering nodes **within** their frame.
- Moving whole frames.
- Moving a node **out of** its frame only for a big payoff. In practice, only free nodes (content nodes, ghosts) move freely. Example: in v4 the content nodes sit next to the illustration frames, because imports are now their only edges.
- Shared trunks for edges with the same kind and source or target.
- Aligning a node's centre with the node it connects to, so the edge is straight.

### 6.3 Never

- Change an edge's source, target, kind, label or attachment row.
- Overlap nodes, or let a node or a free note overlap a frame it doesn't belong to.
- Route an edge **through** a node. Nodes are blocked with a 12px margin. A free note, such as the imports note, is blocked the same way.
- Draw stacked duplicate segments (section 5.4).

### 6.4 The router

- **Method:** orthogonal A* on a 16px grid, with grid lines at 8 + 16k.
- **Step costs:**

  | Step | Cost |
  |---|---|
  | Base, per cell | 1 |
  | Bend | `BEND` (10 in later versions; 5 by default) |
  | Running along a cell occupied by **another** bundle | +40 |
  | Running along a cell occupied by the **same** bundle | −0.6 (encourages trunks) |
  | Crossing a perpendicular line | +1.5 |
  | Entering a foreign frame | +4 (`FRPEN`) |

- **Routing order:** dispatch and derives, then renders and opens, then calls, then CSS var and imports, then typed by, then styles with.
- **Labels:** placed on a straight segment of at least 24px, trying several fractions and offsets before falling back.

## 7. The layout optimizer (simulated annealing)

Scripts: `opt3.py`/`opt4.py` (annealing), `pack3.py`/`pack4.py` (greedy compaction), `chkvalid*.py` (validity).

1. **Start from a structured layout, not a random one.**
   - Column by column, following the data flow: types → sections → `figures.tsx` → bodies (pictures, videos, carousels, cards; branch order matches `FigureProps`) → dialogs / devices / atoms → controls / playback / hooks.
   - Large-scale moves (which frame goes where) matter far more than annealing. A good hand start beat a poor start by about 30% on the score.
   - In v4 a script (`mklayout4.py`) stacked frames and nodes from column specs, with 48px node gaps, 80px between frames and 96–160px between columns.
   - When re-optimizing a page the user has edited, extract their node positions from the saved HTML by matching node names, and start from those.
2. **Validity, checked before every evaluation:**
   - No node overlaps another node, counting a margin, and the extra room on the right of `Picture` for its self-loops.
   - No frame overlaps another frame.
   - No free node overlaps a frame.
3. **Score** (lower is better):

   ```
   10·corners + 4·crossings + length/100 + 1000·routing_failures + 3·frame_crossings
   + frame_area/FAW + bbox_area/BBW + LW·(distinct left edges + 0.5·distinct top edges per frame)
   ```

   Typical settings: `BEND=10 FAW=10000 BBW=40000 LW=6`. Every evaluation runs the full panel build with `NOHTML=1`, which routes every edge and prints `METRICS`.
4. **Mutations:**

   | Move | Share |
   |---|---|
   | Align a node's centre with a connected node's centre, on one axis | 15% |
   | Snap a node's left edge to a frame-mate's | 10% |
   | Swap two nodes within a frame | 20% |
   | Nudge a node ±16–96px | 35% |
   | Shift a whole frame ±32–160px | 20% |

   `MODE=snap` instead only aligns frame-mates (left, right or top edges), with small nudges.
5. **Schedule:**
   - Temperature `T = T0·(1 − it/ITERS) + 0.5`. Use `T0` around 1–3 for refinement and up to 25 for exploration.
   - Accept by the Metropolis rule against the best score.
   - Evaluate 2 candidates per step (2 CPU cores), and write the best positions to disk whenever the best improves.
   - Each evaluation takes about 1.2 s on the full v4 panel, so 800 iterations take about 15–20 minutes.
6. **Pitfall:** never run two optimizer processes at once with the same temporary filenames (`/tmp/pos_<tag>.json`). They overwrite each other's candidates, and the "best" file stops matching its score.
   - Use a single process, or make the tags unique per process.
   - Always re-evaluate the output file on its own before trusting it.
7. **Pack:** afterwards, `pack*.py` greedily shifts each frame or node left or up, in 16px steps, whenever that's valid and doesn't worsen the score. Run it on its own (no parallel run).
8. **Re-check** with `chkvalid`, render, and look at the PNG before publishing.
9. **Typical results:**
   - v3: corners 98 → 87, crossings 155 → 144.
   - v4: 120 corners, 206 crossings.
   - The user then does a hand pass, which is expected and welcome.

## 8. Styling and clean-up rules

- **Line caps:**
  - Line ends that aren't arrowheads use **butt caps**, not round ones; round caps jut past the line ends.
  - Where two segments meet at a corner, **extend each by half the stroke width**, so the corner is solid (`caps.py`).
  - Arrowhead markers keep their own shape.
- **One `<svg>` per straight segment,** absolutely positioned, so the user can hand-edit segments in the canvas.
- **Fonts:** Inter for prose and JetBrains Mono for code, at about 12–13px in nodes.
- **Panel title bar:** a dark band across the top, 56px tall, set 64px in from the edges. It carries the panel letter and title, plus a one-line subtitle.
- **Text:**
  - Match the brief's wording and capitalization.
  - Backticks become monospace spans.
  - Don't invent explanatory notes beyond those in the brief or listed here. The imports note is the agreed exception.

## 9. Sizing and page alignment

- **Trim each panel** to a **64px margin** on every side of its content, and shrink the title bar to match.
  - When trimming the left side, shift all top-level elements (except the title bar) left by the excess.
  - Then reduce the width, the title-bar width and `$preview`, and update the board's `w` in `canvas.json`.
  - Measure content bounds in a headless browser; don't estimate them.
- **Size text boxes in Panels B and C by measurement:** render with small heights, read `scrollHeight`, then round up to 16.
- **Remove excess width** from oversized nodes and containers, especially in Panel C.
- **Page alignment:**

  | Artboard | Position |
  |---|---|
  | Panel A | (964, −33) |
  | Notation key | 100px left of Panel A, top-aligned with it (x = −256 for a 1120-wide key) |
  | Panel B | 120px below Panel A, left edge flush with Panel A's |
  | Panel C | 80px right of Panel B, top-aligned with B |
  | "Not visuals" | v1/v2 rule: right edge flush with Panel A's. From v3 on the user moved it under the notation key, right-aligned with it, about 80px below, so follow that (or wherever the user last put it). |

- After any resize, **re-align every panel on the page.**

## 10. Working with hand edits

- The user edits the canvas by hand often: moving nodes, re-routing segments, deleting edges and resizing boards.
- **Always re-read the live files before editing.** That means the artboard HTML and `canvas.json`, taken from the latest saved version. The viewer's "edits"/"dirty" counter rising is a sign that the files have changed.
- **Never overwrite hand edits:**
  - Edit the saved file directly (for example by shifting elements), rather than regenerating it from the scripts.
  - If regeneration is unavoidable, say which hand-routed paths it will redo, and take the user's node positions from the saved file.
- **On a publish conflict (409)**, re-read, redo the change on the live content, and republish.
  - If only `canvas.json` conflicts, publish the artboard alone, then re-read and republish the canvas.
- **Board sizes win:** when the user resizes a board, the canvas `w`/`h` can differ from `$preview`. Export uses the canvas size.
- **When asked to audit** a hand-edited panel for lost meaning, **list the findings; don't fix them.** Then apply only what the user confirms.
- **Recognized intentional simplifications:**
  - Dropping ALL_CAPS typed-by edges.
  - Dropping low-value meanings.
  - Merging stacked lines.

## 11. SVG export

- **Pipeline:**
  1. Extract each artboard's `<x-dc>` body and helmet styles into a static HTML page with **local** Inter and JetBrains Mono (fontsource) files.
  2. Size the page to the **canvas board's** `w`×`h`, with `@page` set to the same size, `print-color-adjust: exact` and `overflow: hidden`.
  3. Print it to PDF in Chrome through Playwright.
  4. Convert the PDF with `pdftocairo -svg`.
  5. Rewrite the SVG root's `width`/`height` to the artboard's px. The `viewBox` stays in pt.
- Text becomes outlines.
- **Verify** by rendering the SVGs back to PNG and comparing them with the canvas.
- **Packaging:** zip the files into a `visuals-vN/` folder inside `visuals-vN.zip`, named as in section 2.

## 12. Checklist for a new version

1. Read the spec and the brief. The spec wins.
2. Write `nodesN.py`: the nodes, verbatim members, notes and footers, and the edges, minus everything section 5 removes.
3. Lay out Panel A with a structured start (section 7.1), then anneal, then pack.
4. Build Panels B and C and the key from the brief. Add new key entries for any new notation (tags, edge kinds, chips), and remove entries for notation that's gone.
5. Post-process every artboard: butt caps and corner extensions, `overflow: hidden` and `$preview` sizes.
6. Re-read `canvas.json`. Add the page "<Name> (vN)" and its boards, aligned per section 9. Publish.
7. Check against the brief's completeness checklist, and render to look at the result.
8. After the user's hand pass: trim, re-align, then export.
