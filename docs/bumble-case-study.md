# Bumble Rendezvous and Meet-Cute

Consent-first location swapping that brings the joy of serendipity back to dating

> **Visual**: a carousel of `.webm` videos (located in `demos/`) showing off key moments in both features. A caption should be displayed alongside each video in the carousel. In order of appearance, the videos and their **captions** are:
> 
> - `sender-premium-rendezvous.webm`: Ask a match to meet up right from your chat
> - `receiver-rendezvous.webm`: Agree to see each other on a map for 30 minutes
> - `sender-premium-meet-cute.webm`: Swipe right on someone nearby and ask to meet up
> - `receiver-meet-cute.webm`: See who wants to meet you IRL, even without Premium

- Role: Sole UX Designer
- Platforms: Mobile and Watch
- Timeline: 2026-01 to 2026-03 (5 weeks)

> **Callout**
> **Header**: Disclaimer
> **Body**: **This is a concept project. It is not affiliated with or endorsed by Bumble Inc.** The opportunity, specifications, and analytics referenced below were fabricated by faculty of Carnegie Mellon University's Human-Computer Interaction Institute to simulate real-world practice.

> **Callout**
> **Header**: AI Usage Statement
> **Body**: The people pictured in this project do not exist; their photos were generated using Google's Nano Banana. Everything else in this project is my own, original work and was created without the use of artificial intelligence.

## The Opportunity

Bumble's Customer Acquisition Team wanted to convert more free users into paying subscribers by **using their precise location data to notify them of nearby matches**.

> **Visual**: Illustrate the idea of "who's nearby" in a flat, abstract style (no real map imagery). Title the illustration "WHO'S NEARBY." A circle labeled "You" sits at the center of a faint, dashed ring labeled "0.5 km." Seven small gray avatar circles are scattered inside the ring, each with no labels or connections, suggesting a crowd of possibilities without a clear next step.
> **Caption**: (None)

Location-aware notifications could definitely make meeting up feel more effortless and spontaneous, but I saw an opportunity to make this idea even better by **focusing on the matches with whom users would actually be open to meeting in person**. That simple change would both make the alerts more relevant and help protect the trust that Bumble has built in the safety of its platform.

> **Callout**
> **Header**: Guiding Question
> **Body**: How might we help people who actually like each other meet up IRL without revealing their exact locations to anyone else?

## My Approach

> **Design Note**: the subsections that follow should be rendered as an accordion.

### Reframe the Challenge

**Align** the business goal and user needs

> **Visual**: Three speech-bubble callouts, each containing a short quote from a hypothetical dating app user. Each quote illustrates one of the three reasons matches hesitate to meet in person (the effort of arranging a time and place, the travel time involved, and the fear of being catfished). Label each bubble with a small tag naming its reason, in this order:
> 
> - **Planning**: "Finding a time and place that works for both of us is always harder than it should be."
> - **Travel**: "If my match lives across town, even a simple coffee date means a two-hour commitment. That's a lot to ask for someone I've never met."
> - **Trust**: "Part of me is always worried that the guy I've matched with will turn out to be some creep with a VPN."
> 
> **Caption**: My reframing focused on what keeps matches from meeting in person. (These quotes are illustrative, not from actual research participants.)

### Establish Design Principles

Decide how to approach **difficult trade-offs** ahead of time

> **Visual**: the following four design principles, rendered as cards in a 2 × 2 grid. Each card shows the principle's name in bold, followed by its decision rule. Render each rule's trade-off clause (the part beginning with "even if" or "but") in a lighter color so the cost of every principle is visible at a glance.
> 
> - **Safety first.** Maximize user safety by default, even if doing so reduces the number of nearby matches that show up for subscribers.
> - **Empower users.** Ensure users always have control over others' access to their location, even if it increases feature and/or flow complexity.
> - **Profit without inequity.** Deliver a higher-value experience to paying subscribers, but not in a way that affords them more privacy than non-paying users.
> - **Responsible promotion.** Do not solicit precise location data collection from users who have declined to enable it before, even if doing so means a smaller data set for internal analysis.
> 
> **Caption**: "These are really well done." - [Meg Neumann](https://hcii.cmu.edu/people/meg-neumann), Assistant Teaching Professor, Human-Computer Interaction Institute, Carnegie Mellon University

### Consider Every Outcome

Design the **entire user experience**, not just the happy path

> **Visual**: a carousel of diagrams (located in `user-flows/`) depicting the six user flows that comprise Rendezvous and Meet-Cute. A single, static caption should be displayed below the carousel. In order of appearance, the diagrams are:
> 
> - `onboarding-and-settings.png`
> - `sending-a-rendezvous-request.png`
> - `responding-to-a-rendezvous-request.png`
> - `sending-a-meet-cute-request.png`
> - `responding-to-a-meet-cute-request.png`
> - `swapping-locations.png`
> 
> **Caption**: What if someone cancels or declines? What if only one user has Premium? What if two matches want to meet up with the same user at the same time?

### Replicate Bumble's Design System

**Make everything feel native** to an app that millions of people already know

> **Visual**: `components-lockup.png`
> **Caption**: Copying Bumble's look and feel accurately meant hand-crafting more than 30 components from scratch.

### Other Design Activities

- Data analytics
- Micro-interaction design
- Motion design
- Interactive prototyping

## Key Insights

### Location sharing features should build on mutual interest.

Bumble's user retention data suggests that **previous proximity features fell short in part because they cast a wide net** when disclosing users' precise locations instead of focusing on matches who share a mutual interest in meeting IRL.

> **Visual**: A simple two-line chart. X-axis: "Month 1" through "Month 6." Y-axis: "Retention rate (%)," from 0 to 20. Plot the following monthly averages (computed across all cities and user groups in `assignments-and-materials/000-prior-analytics.xlsx`):
> 
> - Proximity Alert: 18.8, 16.1, 13.8, 10.9, 8.6, 6.4
> - Map Integration: 18.7, 16.1, 13.9, 11.4, 8.7, 6.0
> 
> Label each line directly at its right end instead of using a legend, and annotate the right edge of the chart with "Both features removed."
> 
> **Caption**: According to data provided at the start of the project, the user retention rates for two earlier proximity features fell by about two-thirds in just six months.

### Meeting up is the next rung on a ladder users already climb.

Matches interact in ways that reflect increasing levels of trust. Texting comes first, then voice calls, then video calls. **Meeting in person is the natural next step**, so the entry point for IRL encounters should live right next to the entry points for virtual ones.

> **Visual**: Illustrate the top bar of a Bumble chat (a back arrow, the match name "Jasmine," and then the phone call, video call, and Rendezvous icons, using the Material Symbols `call`, `videocam`, and `emergency_share`). Beneath it, draw an ascending staircase of three steps, each aligned under one of the three icons and labeled from lowest to highest: "Hear them," "See them," and "Meet them." Highlight the top step in Bumble yellow and keep the other two neutral.
> **Caption**: Each way to connect with a match is a little more intimate than the one that precedes it.

### Swiping sacrifices the magic of a chance encounter.

Dating apps make it easy to find potential partners, but turning a match into a meeting can take a lot of time and effort. Learning that a match is nearby can simulate the spontaneity of randomly running into a love interest.

> **Visual**: Illustrate two horizontal timelines, one above the other, drawn as connected dots with short labels beneath each dot.
> 
> - **Top timeline**, labeled "A TYPICAL FIRST DATE" and drawn in neutral gray: "Match" → "Days of texting" → "Pick a place" → "Find a time" → "Travel" → "Meet"
> - **Bottom timeline**, labeled "WITH A HELPFUL NUDGE" and drawn in Bumble yellow: "Nearby" → "Swap locations" → "Meet"
> 
> Left-align both timelines and space their dots evenly so that the bottom timeline is visibly much shorter.
> **Caption**: (None)

## My Solution

**Bumble Rendezvous** and **Bumble Meet-Cute** allow Premium and Premium+ subscribers to ask current matches (Rendezvous) and nearby potential matches (Meet-Cute) to **swap precise locations for 30 minutes**. Nobody sees anything unless both people agree, and either person can stop the swap at any time.

> **Visual**: Illustrate the two features as a pair of side-by-side cards with matching rows, each topped with the Material Symbol `emergency_share` and the feature's name.
> 
> | | Rendezvous | Meet-Cute |
> | --- | --- | --- |
> | **With** | A current match | Someone nearby you haven't matched with yet |
> | **Ask from** | Your chat, beside call and video call | Your swipe stack, beside Compliment and SuperSwipe |
> | **They see** | Your name, with Accept and Decline buttons | An anonymous invitation to open the app and view your profile |
> | **It's like** | The next step after a video call | A swipe right with extra steps |
> 
> **Caption**: (None)

### Ask to Swap Locations

#### Rendezvous: Meet Up With Current Matches

The new Rendezvous button **only appears when a match is nearby, exactly when it's actionable**. Requests appear in the conversations themselves because asking to meet up happens there already.

> **Visual**: `demos/sender-premium-rendezvous.webm`
> **Caption**: (None)

#### Meet-Cute: Meet Up With Potential Matches

The new Meet-Cute button looks and works like the ones for Compliments and SuperSwipes, so it **builds on a design pattern that users already recognize**. Plus, its confirmation modal clarifies that requesting a Meet-Cute also means swiping right to ensure that users understand exactly what's going on.

> **Visual**: `demos/sender-premium-meet-cute.webm`
> **Caption**: (None)

### Answer in a Heartbeat

#### Rendezvous: Requests You Can't Miss

Receiving a Rendezvous request means that someone is ready to meet you right now, which is both time-sensitive and exciting. That's why active requests are shown in multiple places throughout the app and appear in Bumble's secondary blue so that they **immediately grab users' attention**.

> **Visual**: `notifications/received-rendezvous-request.png`
> **Caption**: (None)

> **Visual**: `demos/receiver-rendezvous.webm`
> **Caption**: (None)

#### Meet-Cute: Requests That Skip the Paywall

Normally, only Premium users can see who has liked them, but Meet-Cutes don't work unless you can see who sent them. Letting every Meet-Cute through the paywall circumvents this issue without reducing the value of Premium because it makes the ability to send Meet-Cutes even more powerful.

> **Visual**: `notifications/received-meet-cute-request.png`
> **Caption**: (None)

> **Visual**: `demos/receiver-meet-cute.webm`
> **Caption**: (None)

### Stay on Top of Every Swap

#### Persistent Notifications

Precise location data is intimate, so its visibility should always be visible. Persistent notifications **keep active swaps in view** and empower either person to stop a swap at any time.

> **Visual**: `notifications/swap-active.png` and `notifications/swap-ended-early.png`, rendered one on top of the other.
> **Captions**: DURING A SWAP (for the first image); IF A SWAP ENDS EARLY (for the second image)

#### Swap Statuses

Whether a match is nearby, a Rendezvous request is pending, or a Meet-Cute is underway, **every stage of a location swap has its own consistent color and wording** that are easy to grasp at a glance. Chat histories also log how each request turned out, a useful touch inspired by the alerts that Snapchat displays when someone screenshots a snap.

> **Visual**: Illustrate the lifecycle of a location swap as a left-to-right state diagram built from the five states of the watch's Chat List Item component. Represent each state as a rounded pill containing its icon and a short label, colored as in the final designs:
> 
> - **None** (white, no icon): "Not nearby"
> - **Nearby** (Bumble yellow, location pin icon): "Ask to rendezvous"
> - **Requested** (neutral gray, outlined `emergency_share` icon): "Cancel rendezvous request"
> - **Received** (Bumble blue, `emergency_share` icon): "Wants to rendezvous!"
> - **Active** (Bumble green, `emergency_share` icon): "Swapping locations · 30:00"
> 
> Stack **Requested** directly above **Received** in a single column, joined by a bracket labeled "Pending (what each person sees)." Connect the states with arrows: **None** ⇄ **Nearby** (labeled "Match comes nearby" / "Match leaves"); **Nearby** → Pending ("Request sent"); Pending → **Active** ("Accepted"); Pending → **Nearby** (curving below the diagram, labeled "Cancelled, declined, or expired"); and **Active** → **Nearby** (curving above the diagram, labeled "30 minutes pass, or either person stops early"). Under the "Cancelled, declined, or expired" arrow, show two example log lines in small, centered gray text, exactly as they appear in the chat: "You asked to swap locations" and "You cancelled a location swap request."
> **Caption**: (None)

### Meet Up From Your Wrist

#### Ask and Answer

Location swaps are time-sensitive and likely to be sought while out and about, so you can **send, cancel, and respond to Rendezvous requests in the new Bumble smartwatch app**. Meet-Cute requests remain exclusive to phones, though, since discovering someone new deserves a larger screen.

> **Visual**: a carousel of `.webm` videos (located in `demos/`) showing off the Rendezvous user flows on watch. A caption should be displayed alongside each video in the carousel. In order of appearance, the videos and their **captions** are:
> 
> - `watch-sender-rendezvous.webm`: Sending a Rendezvous request
> - `watch-receiver-rendezvous.webm`: Responding to a Rendezvous request

#### Close the Distance

Maps make it easy to get to the right venue, but can't help with finding the right person in a crowd. The new Bumble smartwatch app **guides you directly to your match so you don't have to navigate the last few hundred feet while fussing with your phone.**.

> **Visual**: `notifications/almost-there-check-watch.png`
> **Caption**: (None)

> **Visual**: `demos/watch-receiver-help-me-find.webm`
> **Caption**: (None)

### Responsible Service Design

#### Paywall Proposals, Not Participation

Only subscribers can send requests, but **anyone can receive and respond to one**. That makes Premium more valuable without making it more privileged, since access to other users' precise locations is gated not by a paywall, but by mutual consent.

> **Visual**: A two-column capability table with the column headers "Free" and "Premium & Premium+." Use a check mark for "yes" and a dash for "no." Highlight the final row in Bumble yellow, since it is the only one that differs.
> 
> | | Free | Premium & Premium+ |
> | --- | --- | --- |
> | Choose whether to share precise location | ✓ | ✓ |
> | Choose whether others know you're nearby | ✓ | ✓ |
> | Get notified when a match is nearby | ✓ | ✓ |
> | See who sent you a Meet-Cute | ✓ | ✓ |
> | Accept or decline requests | ✓ | ✓ |
> | Stop a swap early | ✓ | ✓ |
> | Send Rendezvous and Meet-Cute requests | – | ✓ |
> 
> **Caption**: (None)

#### Upsell in Context

Free users are invited to upgrade **at the exact moments in which the power to initiate a Rendezvous or Meet-Cute would be the most compelling**: when one of their matches is nearby and when they tap to ask for a swap. Being on the receiving end is also an effective sales pitch since every request a free user gets shows off what asking could do for them.

> **Visual**: `notifications/nearby-upsell.png`
> **Caption**: (None)

> **Visual**: `demos/sender-free.webm`
> **Caption**: (None)

## Reception

Rendezvous and Meet-Cute were praised for both the **depth of thinking** behind them and the **craftsmanship** with which they were implemented.

> **Visual**: Callouts with the following quotes from [Meg Neumann](https://hcii.cmu.edu/people/meg-neumann), Assistant Teaching Professor, Human-Computer Interaction Institute, Carnegie Mellon University:
> 
> - "This project demonstrates a high-quality, highly consistent body of work with unusually deep end-to-end systems thinking."
> - "\[The designs\] show a mature ability to reason about how a feature impacts the full product ecosystem, not just individual screens."
> - "No other student, for example, is telling me the differences in different types of notifications in Android's system, in terms of how long they persist."
> - "\[The project\] overall was extremely well thought-through and beautifully executed."
> - "You should feel very proud of what you've produced here."
> 
> **Caption**: (None)

Rendezvous and Meet-Cute recreate the thrill of chance encounters with someone special. Making those moments safe meant designing for every way they could unfold so that the rare person with unpleasant intentions can't spoil the magic for everyone else. **The result is a delightful little nudge that helps future couples convert "we should meet up sometime" into "I'm on my way."**