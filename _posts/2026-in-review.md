---
# Still to add (YAML comments, never rendered):
# - coverImage: swap the generated OG card for a real photo
# - Evals: what you've learned so far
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

For as long as I've worked on component libraries, their user was another person. In 2026 I started designing for a second user: the agent.

That idea runs through most of what I worked on this year.

## Making UI libraries agent-ready

### Zag.js

I help maintain [Zag.js](https://github.com/chakra-ui/zag), so that's where I started. I opened [a PR](https://github.com/chakra-ui/zag/pull/3659) that brings WebMCP agent tools into Zag core. The idea was inspired by the work on Vercel's [UI SDK](https://ui-sdk.dev). The PR was merged into the v2 branch in December, and you can try the tools in the [@zag-js/agent](https://www.npmjs.com/package/@zag-js/agent) prerelease. The [v2 docs](https://v2.zagjs.com/agents/agent-tools) show how to set them up. Big thanks to [Segun Adebayo](https://github.com/segunadebayo) for working on it with me and getting it merged.

So how does it work? Picture an agent filling in a settings screen the way it does today, with browser tools. It reads the page, clicks something, reads the page again to see what changed, and clicks the next thing. With agent tools it skips most of that. It gets a reference to each component, talks to it directly, and can send several changes in one call.

In our benchmark, that settings screen went from 18 tool calls to 2, using about 6% of the tokens. But the part that excites me most is what it means for the person in front of the screen: they say what they want, and the agent works the UI for them.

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

<video controls muted playsinline preload="none" width="1480" height="908" style="width: 100%; height: auto" poster="/assets/blog/2026-in-review/zagjs-agent-demo-poster.webp" src="/assets/blog/2026-in-review/zagjs-agent-demo.mp4" aria-label="Demo: an AI agent fulfils an order and adds a note using the Zag agent tools"></video>

### Evals for a design system

At TradeLocker I own the design system, and this year I started working on evals for it. We want better AI output with our design system, and we need a way to track the improvement.

In each run, Claude gets a set of tasks, like building a position table or an account switcher menu, and tries each one five times. Every attempt goes through a list of checks, for example whether it used the best-fit components. In the run below, 94% of the checks on the UI tasks passed, but only 43 of 90 attempts passed every check. The report puts the most common failures on top, so we know what to fix first.

<photo-carousel>
<img src="/assets/blog/2026-in-review/evals-report.webp" alt="Eval report: 43 of 90 UI attempts were perfect, with the most common failures listed first">
<img src="/assets/blog/2026-in-review/evals-tasks.webp" alt="Results per task: five attempts at each task, with the weakest tasks on top">
</photo-carousel>

## labs.isbatak.dev

My experiments finally have a proper home: [labs.isbatak.dev](https://labs.isbatak.dev). Three things there I'm happy to show:

- **Ark Kit** is a new take on the Ark UI API, built around `createParts` and published as [`@isbatak/ark-kit`](https://www.npmjs.com/package/@isbatak/ark-kit). The main idea is letting you compose your own custom elements from small, low-level pieces.

<div class="photo-gallery-pair" data-photo-group>
<img src="/assets/blog/2026-in-review/ark-kit-create-parts.webp" alt="createParts turns the Zag.js checkbox into a Checkbox component with your own choice of elements" width="1920" height="1786" loading="lazy">
<img src="/assets/blog/2026-in-review/ark-kit-define-primitive.webp" alt="definePrimitive does the same for a custom machine, here the one behind Caliper" width="1920" height="1350" loading="lazy">
</div>

- **[Caliper](https://labs.isbatak.dev/tools/caliper)** is a library I made to help me build examples and animated videos. It draws dimension lines, hatching and outlines over a live component.

<video controls muted playsinline preload="none" width="1920" height="1080" style="width: 100%; height: auto" poster="/assets/blog/2026-in-review/caliper-demo-poster.webp" src="/assets/blog/2026-in-review/caliper-demo.mp4" aria-label="Demo: Caliper measures the spacing around icons in buttons and keyboard shortcuts, comparing equal and optical alignment"></video>

- **[Sourcery](https://labs.isbatak.dev/tools/sourcery)** is a dev tool I built for when AI writes a pile of React code and I don't know where the source is. Hold a hotkey, click anything on the page, and the line of JSX that rendered it opens in your editor. I also [wrote about it on LinkedIn](https://www.linkedin.com/posts/ivicabatinic_i-built-myself-a-tool-that-helps-me-when-activity-7518392073134391296-r9Vr).

## Side projects

**[Django Webcomponents](https://django-webcomponents.vercel.app)** is a server-rendered component library built on Zag.js and Panda CSS. The behaviour comes from the same state machines I use in React, without needing React.

<photo-carousel>
<img src="/assets/blog/2026-in-review/django-01-multipart-components.webp" alt="Multipart components: every part of a component is its own custom element">
<img src="/assets/blog/2026-in-review/django-02-panda-recipes.webp" alt="Panda recipes: style each part once, with variants">
<img src="/assets/blog/2026-in-review/django-03-django-templating.webp" alt="Django templating: Django renders the markup, no JavaScript needed">
<img src="/assets/blog/2026-in-review/django-04-panda-css.webp" alt="Panda CSS: write one-off styles inline in a template">
<img src="/assets/blog/2026-in-review/django-05-player-transcript.webp" alt="Player and transcript: two components linked by the player id">
<img src="/assets/blog/2026-in-review/django-06-design-tokens.webp" alt="Design tokens: primitives and semantic tokens for light and dark">
<img src="/assets/blog/2026-in-review/django-07-figma-code.webp" alt="Figma and code: the design system synced into Figma">
</photo-carousel>

**[irispoljan.com](https://irispoljan.com)** is the website of my girlfriend Iris, who is an artist. I moved it off Wix to a custom build with TinaCMS, hosted on Vercel.

![The irispoljan.com home page](/assets/blog/2026-in-review/irispoljan.webp)

**Ripify** is a native iPhone app for streaming my own ripped CDs from Google Drive. I decided to go all Swift instead of React Native. It's still in progress, but I shared [an early look on LinkedIn](https://www.linkedin.com/posts/ivicabatinic_claude-mi-je-slozio-privatni-spotify-like-activity-7514291262686932993-Ia7j) (in Croatian): Claude put it together in a few hours of prompting.

## Meeting people

In Amsterdam I went to a React conference with my work buddies and met people whose work I've followed online: [TkDodo](https://x.com/TkDodo), [Tim Neutkens](https://x.com/timneutkens), [Mark Erikson](https://x.com/acemarke), [Wes Bos](https://x.com/wesbos) and [Scott Tolinski](https://x.com/stolinski). I also got to talk with the MUI / Base UI team, who work on many of the same problems we do in Zag and Ark.

<photo-cards>
<img src="/assets/blog/2026-in-review/amsterdam-tkdodo.webp" alt="With TkDodo at the conference in Amsterdam">
<img src="/assets/blog/2026-in-review/amsterdam-scott-tolinski-wes-bos.webp" alt="With Scott Tolinski and Wes Bos at the conference in Amsterdam">
</photo-cards>

## Concerts and travels

**Japan, April.** I visited Japan for three weeks and really enjoyed getting to know a new culture.

<div class="photo-gallery">
<img src="/assets/blog/2026-in-review/japan-shinjuku.webp" alt="Neon signs and crowds in Shinjuku, Tokyo, at night" width="1600" height="1200" loading="lazy">
<img src="/assets/blog/2026-in-review/japan-fushimi-inari.webp" alt="Standing under the orange torii gates at Fushimi Inari in Kyoto" width="1200" height="1600" loading="lazy">
<img src="/assets/blog/2026-in-review/japan-kyoto.webp" alt="Selfie with coffee on a Kyoto street with the Yasaka pagoda behind us" width="1200" height="1600" loading="lazy">
<img src="/assets/blog/2026-in-review/japan-nara.webp" alt="Deer grazing on a hillside in Nara" width="1600" height="1200" loading="lazy">
<img src="/assets/blog/2026-in-review/japan-osaka-castle.webp" alt="Osaka Castle" width="1200" height="1600" loading="lazy">
<img src="/assets/blog/2026-in-review/japan-sumo.webp" alt="Sumo wrestlers in the ring at a show in Tokyo" width="1200" height="1600" loading="lazy">
</div>

I also worked remotely from abroad for the first time, from Barreiro, just across the river from Lisbon.

<div class="photo-gallery">
<img class="wide" src="/assets/blog/2026-in-review/barreiro.webp" alt="View over a tiled roof and shade sails to fields and trees in Barreiro" width="1600" height="900" loading="lazy">
<img src="/assets/blog/2026-in-review/lisbon-1.webp" alt="Selfie by the yellow Lisboa sign in Lisbon" width="1600" height="1200" loading="lazy">
<img src="/assets/blog/2026-in-review/lisbon-2.webp" alt="Yellow tram 28 in front of Lisbon Cathedral" width="1200" height="1600" loading="lazy">
<img src="/assets/blog/2026-in-review/lisbon-3.webp" alt="Ink drawing of me working on a laptop" width="1200" height="1600" loading="lazy">
</div>

It was a good year for live music too.

**Linkin Park, Hamburg, 3 June.** They played the Volksparkstadion. The day before, we were riding scooters around the city and found their logo painted on the pavement.

<photo-cards>
<img src="/assets/blog/2026-in-review/Hamburg-linkin-park-1.webp" alt="Posing with scooters next to a pink Linkin Park logo on a Hamburg pavement">
<img src="/assets/blog/2026-in-review/Hamburg-linkin-park-2.webp" alt="With friends at the Linkin Park concert in Hamburg">
</photo-cards>

**INmusic, Zagreb, 23 June.** The festival has been running in my hometown since 2006, but this was my first time there, and I was amazed by how professional it was. It's in a beautiful spot on Jarun lake, in the shade of the trees. The organization was really good, no lines for food and drinks, and you can just pay by card, with no stupid rip-off top-up bracelets. The bands were good too, like Gorillaz and Jack White. A really great experience.

![Selfie by the big INmusic letters in Zagreb](/assets/blog/2026-in-review/Zagreb-Inmusic.webp)

**System of a Down, Milan, 6 July.** This was the best concert I've ever been to. They played I-Days, and we had VIP passes, so we got there early and sat on the grass eating burgers right in front of the empty stage. By sunset the same spot was packed, with hands and phones in the air everywhere. Then the screens lit up, Serj was singing right there in front of us, and the whole crowd went crazy in a mosh pit. I'd do it all again tomorrow.

<div class="photo-gallery-tall">
<img src="/assets/blog/2026-in-review/Milano-system-of-a-down-4.webp" alt="System of a Down on stage in Milan in front of bright orange and blue screens" width="1080" height="1920" loading="lazy">
<img src="/assets/blog/2026-in-review/Milano-system-of-a-down-1.webp" alt="Showing our System of a Down VIP passes" width="1600" height="1200" loading="lazy">
<img src="/assets/blog/2026-in-review/Milano-system-of-a-down-2.webp" alt="Eating burgers in front of the stage" width="1600" height="1200" loading="lazy">
<img src="/assets/blog/2026-in-review/Milano-system-of-a-down-3.webp" alt="Selfie in the crowd during the show" width="1600" height="1200" loading="lazy">
</div>

## What's next

I started a lot this year. In 2027 I want to finish more of it.

If you're working on agents and UI components too, I'd love to compare notes.

Happy New Year!
