---
# Still to add (YAML comments, never rendered):
# - coverImage: swap the generated OG card for a real photo
# - Evals: what they measure and what you've learned so far
# - Amsterdam: one short story or takeaway
# - Barreiro: how it went, whether you'd do it again
# - What's next: the one or two things you'll finish
title: '2026 in review'
excerpt: 'Agent-ready UI libraries, a new home for my labs, and finally meeting the React crowd in person.'
coverImage: '/posts/2026-in-review/opengraph-image'
date: '2026-12-30T08:00:00.000Z'
author:
  name: Ivica Batinić
  picture: '/assets/blog/authors/isbatak.jpg'
ogImage:
  url: '/posts/2026-in-review/opengraph-image'
---

For as long as I've worked on component libraries, their user was another developer. In 2026 I started designing for a second user: the agent.

That idea runs through most of what I worked on this year.

## Making UI libraries agent-ready

### Zag.js

I help maintain [Zag.js](https://github.com/chakra-ui/zag), so that's where I started. I opened [a PR](https://github.com/chakra-ui/zag/pull/3659) that brings WebMCP agent tools into Zag core. The idea was inspired by the work on Vercel's [UI SDK](https://ui-sdk.dev). The PR was merged into the v2 branch in December, and you can try the tools in the [@zag-js/agent](https://www.npmjs.com/package/@zag-js/agent) prerelease. The [v2 docs](https://v2.zagjs.com/agents/agent-tools) show how to set them up. Big thanks to [Segun Adebayo](https://github.com/segunadebayo) for working on it with me and getting it merged.

An agent gets a reference to a component and acts on it directly, batching several changes into one call. It saves tokens: in our benchmark, filling in a settings screen took 2 tool calls instead of 18 with browser tools, and 6% of the tokens. What excites me most is what it does for users: they say what they want, and the agent controls the UI for them, as you can see in the demo below.

**Benchmark**

<div class="table-scroll" role="region" aria-label="Benchmark" tabindex="0">
<table>
<thead>
<tr><th scope="col">Tools</th><th scope="col">Closed panels</th><th scope="col">Tool calls</th><th scope="col">Text read</th><th scope="col">Time</th><th scope="col">Tokens</th><th scope="col">Cost</th></tr>
</thead>
<tbody>
<tr><td>Browser tools</td><td>In the page</td><td>18</td><td>38.4k</td><td>32 s</td><td>267.9k</td><td>$0.122</td></tr>
<tr><td>Agent tools</td><td>In the page</td><td>2</td><td>1.2k</td><td>12 s</td><td>16.4k</td><td>$0.014</td></tr>
<tr><td>Browser tools</td><td>Unmounted</td><td>18</td><td>38.5k</td><td>33 s</td><td>268.0k</td><td>$0.123</td></tr>
<tr><td>Agent tools</td><td>Unmounted</td><td>2</td><td>1.2k</td><td>12 s</td><td>16.3k</td><td>$0.014</td></tr>
</tbody>
</table>
</div>

I also turned this work into a talk, ["WebMCP: Hands for the brain in the jar"](/assets/blog/2026-in-review/webmcp-zag-agent.pdf), and presented it at a small meetup in Zagreb.

Here's a demo of the agent tools in action. I ask the agent to fulfil an order and leave a note, and it does both through the components on the page:

<video controls muted playsinline preload="none" width="1480" height="908" style="width: 100%; height: auto" poster="/assets/blog/2026-in-review/zagjs-agent-demo-poster.jpg" src="/assets/blog/2026-in-review/zagjs-agent-demo.mp4" aria-label="Demo: an AI agent fulfils an order and adds a note using the Zag agent tools"></video>

### Evals for a design system

At TradeLocker I own the design system, and this year I started working on evals for it.

## labs.isbatak.dev

My experiments finally have a proper home: [labs.isbatak.dev](https://labs.isbatak.dev). Two things there I'm happy to show:

- **Ark Kit** is a new take on the Ark UI API, built around `createParts` and published as [`@isbatak/ark-kit`](https://www.npmjs.com/package/@isbatak/ark-kit). The main idea is letting you compose your own custom elements from small, low-level pieces.
- **[Caliper](https://labs.isbatak.dev/tools/caliper)** is a library I made to help me build examples and animated videos. It draws dimension lines, hatching and outlines over a live component.

<video controls muted playsinline preload="none" width="1480" height="832" style="width: 100%; height: auto" poster="/assets/blog/2026-in-review/caliper-demo-poster.jpg" src="/assets/blog/2026-in-review/caliper-demo.mp4" aria-label="Demo: Caliper measures the padding of a button with an icon, comparing equal and optical spacing"></video>

## Side projects

**[Django Webcomponents](https://django-webcomponents.vercel.app)** is a server-rendered component library built on Zag.js and Panda CSS. The behaviour comes from the same state machines I use in React, without needing React.

![The Django Webcomponents home page](/assets/blog/2026-in-review/django-webcomponents.png)

**[irispoljan.com](https://irispoljan.com)** is an artist's website that I moved off Wix to a custom build with TinaCMS, hosted on Vercel.

![The irispoljan.com home page](/assets/blog/2026-in-review/irispoljan.jpg)

**Ripify** is a native iPhone app for streaming my own ripped CDs from Google Drive. I decided to go all Swift instead of React Native. It's still in progress.

## Meeting people

In Amsterdam I went to a React conference and met people whose work I've followed online: [TkDodo](https://x.com/TkDodo), [Tim Neutkens](https://x.com/timneutkens), [Mark Erikson](https://x.com/acemarke), [Wes Bos](https://x.com/wesbos) and [Scott Tolinski](https://x.com/stolinski). I also got to talk with the MUI / Base UI team, who work on many of the same problems we do in Zag and Ark.

<photo-cards>
<img src="/assets/blog/2026-in-review/amsterdam-tkdodo.jpg" alt="With TkDodo at the conference in Amsterdam">
<img src="/assets/blog/2026-in-review/amsterdam-scott-tolinski-wes-bos.JPG" alt="With Scott Tolinski and Wes Bos at the conference in Amsterdam">
</photo-cards>

I also worked remotely from abroad for the first time, from Barreiro, just across the river from Lisbon.

<div class="photo-gallery">
<img class="wide" src="/assets/blog/2026-in-review/barreiro.jpg" alt="View over a tiled roof and shade sails to fields and trees in Barreiro" width="1600" height="900" loading="lazy">
<img src="/assets/blog/2026-in-review/lisbon-1.jpg" alt="Selfie by the yellow Lisboa sign in Lisbon" width="1600" height="1200" loading="lazy">
<img src="/assets/blog/2026-in-review/lisbon-2.jpg" alt="Yellow tram 28 in front of Lisbon Cathedral" width="1200" height="1600" loading="lazy">
<img src="/assets/blog/2026-in-review/lisbon-3.jpg" alt="Ink drawing of me working on a laptop" width="1200" height="1600" loading="lazy">
</div>

## Concerts

It was a good year for live music too.

**Linkin Park, Hamburg, 3 June.** They played the Volksparkstadion. The day before, we were riding scooters around the city and found their logo painted on the pavement.

<photo-cards>
<img src="/assets/blog/2026-in-review/Hamburg-linkin-park-1.jpg" alt="Posing with scooters next to a pink Linkin Park logo on a Hamburg pavement">
<img src="/assets/blog/2026-in-review/Hamburg-linkin-park-2.jpg" alt="With friends at the Linkin Park concert in Hamburg">
</photo-cards>

**INmusic, Zagreb, 23 June.** The second day of the festival, at Jarun lake.

![Selfie by the big INmusic letters in Zagreb](/assets/blog/2026-in-review/Zagreb-Inmusic.jpg)

**System of a Down, Milan, 6 July.** They played I-Days. We got there early with VIP passes, had burgers in front of the stage, and stayed for the show.

<div class="photo-gallery-tall">
<img src="/assets/blog/2026-in-review/Milano-system-of-a-down-4.jpg" alt="System of a Down on stage in Milan in front of bright orange and blue screens" width="1080" height="1920" loading="lazy">
<img src="/assets/blog/2026-in-review/Milano-system-of-a-down-1.jpg" alt="Showing our System of a Down VIP passes" width="1600" height="1200" loading="lazy">
<img src="/assets/blog/2026-in-review/Milano-system-of-a-down-2.jpg" alt="Eating burgers in front of the stage" width="1600" height="1200" loading="lazy">
<img src="/assets/blog/2026-in-review/Milano-system-of-a-down-3.jpg" alt="Selfie in the crowd during the show" width="1600" height="1200" loading="lazy">
</div>

## What's next

I started a lot this year. In 2027 I want to finish more of it.

If you're working on agents and UI components too, I'd love to compare notes.

Happy New Year!
