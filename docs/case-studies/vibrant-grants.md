# Vibrant Grants

An end-to-end grant workflow for community-driven non-profit leaders

> **Visual**: a carousel of `.webm` videos (located in `demos/`) showing off key parts of the workflow. A caption should be displayed alongside each video in the carousel. In order of appearance, the videos and their **captions** are:
> 
> - `search.webm`: Find the perfect grant opportunity
> - `collaboration.webm`: Team up with other like-minded organizations
> - `sources.webm`: Draw from curated and familiar data sources
> - `conversation.webm`: Convert simple conversations into usable impact data
> - `analysis.webm`: Understand relevant data and use it to strengthen grant applications
> - `tracking.webm`: Stay on top of every grant from start to finish

- Team:
	- [Daniel "Ludo" DeAnda](https://www.linkedin.com/in/danielchristiandeanda/): Lead Engineer
	- [Soyon Kim](https://www.linkedin.com/in/soyon-kim/): Co-Lead Researcher and Designer
	- [Anissa Patel](https://www.linkedin.com/in/anissa-patel/): Project Manager and Data Engineer
	- [Priyal Shrivastava](https://www.linkedin.com/in/priyalshri/): Co-Lead Researcher and AI Strategist
	- [Cameron Thompson](https://www.linkedin.com/in/cameron-jaede-thompson/): Co-Lead Designer
- Client: [New Sun Rising](https://www.newsunrising.org)
- Timeline: 2026-01 to 2026-07
- Outcome: Endorsed for full implementation and integration by Executive Director [Scott Wolovich](https://www.linkedin.com/in/scott-wolovich-91141033b/)

> **Visuals** (for each person in "Team" above): `team/*.png`
> **Captions**: (None)

## The Client

Meet **New Sun Rising (NSR), a non-profit incubator** serving Greater Pittsburgh. Think of it as a [Y Combinator](https://www.ycombinator.com) for public benefit initiatives.

> **Visual**: `photos/new-sun-rising-team.jpg`
> **Caption**: (None)

NSR delivers on its mission of inspiring community-driven development in three key ways:

> **Visual**: the following breakdown of NSR's services into categories:
> 
> - Capacity Building: Growing from an idea to a fully developed organization
> - Accessible Funding: Raising the capital necessary to deliver impact
> - Data and Advocacy: Helping orgs leverage data to communicate their impact and value
> 
> **Caption**: (None)

## The Opportunity

NSR and its clients were **struggling to secure grant funding**. Its digital service ecosystem had the potential to help with that, but it had grown into a fragmented and unwieldy set of tools that were each built to address a specific, emergent need. We were challenged to tackle this problem.

> **Visual**: `diagrams/data-flow-model-simplified.png`
> **Caption**: Modeling how data flowed through NSR revealed a disorganized and unnecessarily complex status quo.

## Our Strategy

**This design challenge involved many different stakeholders**. We took care to ensure that our work would benefit them all by routinely seeking input from each one throughout the project.

> **Visual**: Illustrate the following stakeholder groups (given in order from largest to smallest) as labeled circles placed one inside the next: "Community members," "All non-profits," "Client non-profits," and "NSR." Each inner circle should sit low in the one immediately surrounding it so that the outer rings are widest at the top (to accommodate their text labels, except for that of the innermost circle, which should be centered inside it instead). The fills should be shades of yellow that get darker from the outermost circle to the innermost one. Every circle except the outermost should have a thin dark-yellow outline. The "Client non-profits" outline (and only that outline) should be dashed (because the set of client non-profits changes over time).
> **Caption**: (None)

> **Design Note**: the subsections that follow should be rendered as an accordion.

### Participatory System Mapping

Purpose: Discover how NSR's many services **fit together**

> **Visuals** and corresponding **captions**:
> 
> - `photos/system-mapping-figurines.jpg`: We made a custom set of figurines and pre-labeled some based on our initial research.
> - `photos/system-mapping-in-progress.jpg`: NSR staff helped us make a model out of our miniatures in an on-site workshop.

### Field Work and Semi-Structured Interviews

Purpose: Appreciate the **experiences, processes, and pain points** of non-profit leaders

> **Visual**: a carousel of photographs (located in `photos/`) showing off the impact that several NSR client non-profits have on their communities. A caption should be displayed alongside each image in the carousel. In order of appearance, the photos and their **captions** are:
> 
> - `photos/client-non-profits-001.png`: [Art in the Garden](https://www.newsunrising.org/project/art-in-the-garden/)
> - `photos/client-non-profits-002.jpg`: [Millvale Food + Energy Hub](https://www.newsunrising.org/project/millvale-food-and-energy-hub/)
> - `photos/client-non-profits-003.jpg`: [Millvale Food + Energy Hub](https://www.newsunrising.org/project/millvale-food-and-energy-hub/)
> - `photos/client-non-profits-004.jpg`: [Building Bridges Day](https://www.newsunrising.org/project/building-bridges-day/)
> - `photos/client-non-profits-005.jpg`: [Arts Excursions Unlimited](https://www.newsunrising.org/project/arts-excursions-unlimited/)

### Card Sorting and Usability Testing

Purpose: Assess how non-profit leaders intuit the **organization and structure** of NSR's digital services

> **Visuals** and corresponding **captions**:
> 
> - `diagrams/dendrogram-mini.png`: This diagram (known as a "[dendrogram](https://en.wikipedia.org/wiki/Dendrogram)") shows how often [card sorting](https://www.nngroup.com/articles/card-sorting-definition/) participants grouped the concepts and content we gave them. Consensus decreases from left to right, so the leftmost merges represent the most common groupings. Expanding this image shows `diagrams/dendrogram-full.png` instead, which labels every concept.
> - `diagrams/usability-testing.png`: We were particularly interested in NSR's Vibrancy Index because our initial research suggested that it was underutilized. Our testing revealed that few people knew when, why, or even how to use it.

### Additional Research Activities

- [Directed storytelling](https://www.youtube.com/watch?v=x8OJd4tpMoM)
- [MoSCoW analysis](https://en.wikipedia.org/wiki/MoSCoW_method)
- [Mixed-methods survey](https://www.nngroup.com/articles/mixed-methods-research/)
- [Speed dating](https://www.designreference.xyz/ux-methods/ideation/speed-dating)
- [Co-design](https://ixdf.org/literature/topics/codesign)
- [Concept testing](https://maze.co/guides/concept-testing/)

## What We Learned

### Non-profit leaders are community-oriented, not business-minded or data-driven.

They excel at qualitative thinking and delivering impact, but struggle with the admin work that keeps their orgs up and running. In their eyes, that extra work gets in the way of doing good.

> **Visual**: the left half of `diagrams/community-oriented.svg` and the right half of `diagrams/data-driven.svg`, rendered side-by-side as a single image.
> **Captions**: COMMUNITY-ORIENTED (for the left half); DATA-DRIVEN (for the right half)

### Finding relevant grant opportunities can be overwhelming and time-consuming.

The world of grants has no central database and no standardization. Plus, many listings are lengthy and exhausting to read. Helping non-profit leaders locate relevant grants would save them a lot of valuable time and energy.

> **Visual**: Illustrate the sheer length of many grant opportunities using the following real-world example: https://files.simpler.grants.gov/opportunities/bd1b6f4b-400a-451b-9af9-14b572457e6f/attachments/74d8d55a-fa3d-4df4-98f4-83f258c2dbcc/PAR-24-251_Animal_and_Veterinary_Innovation_Centers_Full_Notice_of_Funding_Opportunity_Announcement.pdf. Treat each page as an image and fan them out like the playing cards in this image: https://media.istockphoto.com/id/2162952555/vector/royal-flush-hearts-playing-cards-hand-vector.jpg?s=612x612&w=0&k=20&c=V15-Hy_gCUpNs0RwdaT995X2u_SLaaX3UYG65girtbQ= (where the top card corresponds to the first page and appears on the left side of the fan instead of the right side).
> **Caption**: An early, 16-page(!) outline of a single grant opportunity published on 2026-05-04 ([source](https://simpler.grants.gov/opportunity/bd1b6f4b-400a-451b-9af9-14b572457e6f)).

### Non-profits avoid experimenting with new tools to manage risk.

When both time and money are hard to come by and existing tools are "good enough," searching for the perfect solution just isn't worth it. To overcome this obstacle, tools targeting non-profit leaders must be able to deliver significant value with minimal setup.

> **Visual**: Illustrate the process of a non-profit leader deciding that a new, specialized tool isn't worth looking into and that an old, general-purpose one is "good enough" using a pair of receipts as a metaphor. The core conceit is that the receipts use hours of a non-profit leader's time as the currency instead of money, revealing the extra, hidden "cost" of switching. The first receipt, which represents a "free trial" for the new, specialized tool, should contain the following:
> 
> **SHINY NEW TOOL**
> 
> - Read comparison articles: 0.75 hrs
> - Compare pricing options: 0.25 hrs
> - Watch tutorial videos: 1.00 hrs
> - Import and organize data: 1.50 hrs
> - Migrate workflows: 2.00 hrs
> - Re-train volunteers: 2.00 hrs
> 
> **AMOUNT DUE: 7.50 hrs**
> 
> The second receipt, which represents the existing tool, should contain the following:
> 
> **OLD RELIABLE**
> 
> - Just pull it up: 0.00 hrs
> 
> **AMOUNT DUE: 0.00 hrs**
> 
> Both receipts should be designed, formatted, and rendered such that their appearances (abstractly) align with that of actual receipts. They should appear side by side on wide viewports and stacked vertically on narrow ones.
> 
> **Caption**: (None)

## Our Solution

**Vibrant Grants** empowers non-profit leaders at every step of the grant lifecycle, from finding and applying for grants to reporting on their outcomes.

### Find Relevant Grants

#### Multi-Modal Ingestion

Despite how unstructured the grant ecosystem often is, Vibrant Grants can **source grant opportunities automatically** thanks to a novel ingestion mechanism that leverages both a deterministic web scraper and an asynchronous, AI-powered data extraction workload.

> **Visual**: `diagrams/ingestion-mechanism.png`
> **Caption**: (None)

#### Holistic Relevance Assessments

Vibrant Grants **ranks search results by relevance** using a specially designed formula that accounts for 13 heuristic factors and features 21 fine-tunable hyperparameters.

> **Visual**: `search.webm`
> **Caption**: (None)

### Weave Data into Applications

#### Leverage Existing Sources

Vibrant Grants **intelligently surfaces relevant data** from NSR's existing digital services and any additional sources that users supply to it.

> **Visual**: `sources.webm`
> **Caption**: (None)

#### Generate Step-by-Step Guidance

Vibrant Grants leverages AI to **help qualitative thinkers like non-profit leaders understand quantitative data**, contextualize it, and apply it to prove their potential as grantees.

> **Visual**: `analysis.webm`
> **Caption**: (None)

#### Leave the Writing to the Experts

Non-profit leaders are deeply committed to their communities, which makes them exceptional storytellers. Generating grant applications for them would mean **trading their powerful prose for relatively forgettable writing and much higher operating costs**, so we deliberately chose not to.

> **Visual**: `no-writing.webm`
> **Caption**: (None)

### Prove Impact in Reports

#### Conversational Data Gathering

As qualitative thinkers, non-profit leaders may not always recognize when or what quantitative data might be useful. Vibrant Grants helps by **converting that analytical question into an AI-driven conversational interaction** that better aligns with how non-profit leaders actually think.

> **Visual**: `conversation.webm`
> **Caption**: (None)

## Our Impact

NSR and its clients **overwhelmingly endorsed** Vibrant Grants as useful, usable, and a powerful time saver.

> **Visual**: Callouts with quotes from NSR staff and acceptance testing participants:
> 
> - "\[The interface is\] not too much for my brain and not overwhelming."
> - "The plain\[-\]language \[analysis\] is great! This is where we see a lot of people struggle."
> - "This is all amazing! Who would’ve thought grants could be exciting\[?\]"
> - "This is awesome! I can already see the increase in grant apps going out!"
> 
> **Caption**: (None)

NSR staff also praised our design work as setting a new standard for their organization and have since made plans to **fully integrate Vibrant Grants into their digital service ecosystem**.

> **Visual**: Featured callout with the following quote from Scott, attributed to him as "Executive Director, New Sun Rising" (with NSR's logo): "The UI \[of Vibrant Grants\] can help us set more modern, more accessible, cleaner ways for the information to be presented on \[NSR's Vibrancy Portal\]."
> **Caption**: (None)

> **Visual**: Callout with the following copy: NSR had already **secured partial funding** less than two weeks after our initial presentation of the near-final concept.
> **Caption**: (None)

Thanks to Vibrant Grants, NSR and its clients will soon be able to spend significantly less time on grant work and submit stronger, data-rich applications. Instead of being slowed and drained by a never-ending struggle for funding, **non-profit leaders can focus on doing what they do best: actually supporting and improving their communities.**

## Behind the Scenes

- [Final Report](https://drive.google.com/file/d/1UVxNzxAdl2T6pmu-kuVHQAmY5hBDONXi/view?usp=sharing) (Document)
- [Final Presentation (Slides)](https://drive.google.com/file/d/17HemijgzuVmfemjm05bS7ZpfgORYylsc/view?usp=sharing) (Slides)
- [Final Presentation (Livestream)](https://drive.google.com/file/d/1vZlGnbEX9vZ7NJV_YbQAhxvJE7f0dshX/view?usp=sharing) (Video)
- [Final Prototype](https://capstone-project-eight-pied.vercel.app) (Prototype)
- [Source Code](https://github.com/LudoLogical/capstone-project) (Source Code)
- [Relevance Formula Docs](https://github.com/LudoLogical/capstone-project/blob/main/docs/RELEVANCE.md) (Document)
