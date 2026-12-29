// Project/Case Study Content - Acts as a simple CMS
// Add your case studies here

export interface MediaBlock {
  type: 'image' | 'gif' | 'video' | 'embed'
  src: string
  alt?: string
  caption?: string
  aspectRatio?: string // e.g., '16/9', '4/3', '1/1'
  frame?: 'phone' | 'device' | 'spotlight' | 'window' // phone: a portrait screen recording, shown as a phone on the backdrop. device: a still of a device on a transparent background, which needs no window. spotlight: one component cropped out of the app, floated on the backdrop with no window. window: a clip with its own stage, in the window without a browser bar
  crop?: 'browser-window' // The recording has its own window and backdrop baked in: crop to the app (see ClipFrame)
  live?: string // A live copy of what the clip shows: a button under it opens the page in a dialog to use
  pending?: boolean // Not made yet: a labelled slot on the dev server, nothing on the live site. Remove once the file is in.
  brief?: string // For a pending slot: what the clip should show
}

export interface TextBlock {
  type: 'text'
  content: string
}

export interface HeadingBlock {
  type: 'heading'
  level: 2 | 3
  content: string
}

export interface ListBlock {
  type: 'list'
  items: string[]
  ordered?: boolean // Numbered list — for steps where the order matters
}

export interface StatsBlock {
  type: 'stats'
  items: { value: string; label: string; note?: string }[] // Result cards — the number, what it measures, and the goal or baseline
}

export interface ComparisonBlock {
  type: 'comparison'
  // The same job done two ways, side by side. A string for one line, an array for a short list.
  before: string | string[]
  after: string | string[]
  beforeLabel?: string // Defaults to 'Before'
  afterLabel?: string // Defaults to 'Now'
}

export interface TableBlock {
  type: 'table'
  headers: string[]
  rows: string[][] // The first column is the row's name; the rest are read as numbers
  highlight?: number // The row that makes the point, picked out in the accent colour
  caption?: string
}

export interface ComponentBlock {
  type: 'component'
  componentId: string
  props?: Record<string, unknown>
  caption?: string
  pending?: boolean // Dev server only, like a pending media slot
  live?: string // A live copy of what the component shows, opened in a dialog from a button under it
}

export type ContentBlock = MediaBlock | TextBlock | HeadingBlock | ListBlock | StatsBlock | ComparisonBlock | TableBlock | ComponentBlock

import type { ReelScene } from '@/components/replay/ReplayReel'

export interface Project {
  id: string
  title: string
  description: string
  category: string
  year: string
  heroImage?: string
  heroVideo?: string // Plays in place of the hero image, which becomes its poster
  heroSize?: { width: number; height: number } // Natural pixel dimensions of the hero media so layout reserves exact height before decode
  heroFrame?: 'device' | 'grid' | 'reel' // device: the hero image is a device on a transparent background, and stands on the backdrop with no window. grid: the hero sits on the dotted canvas the live demos use, not the colour backdrop. reel: a sizzle reel with its own stage, in the window without a browser bar
  heroUrl?: string // For a hero reel: the address shown in the browser bar around it
  heroReplay?: string // A replay (/replays/... JSON) in place of the hero image, in the window with no browser bar
  heroReel?: ReelScene[] // A sizzle reel of replays in place of the hero picture: sharp, drawn by the page
  tags: string[]
  featured?: boolean // Show in hero with special treatment
  showGitHubActivity?: boolean // Show GitHub activity visualization in card
  externalUrl?: string // Link to external page instead of /projects/[id]
  companyId?: string // Link project to a company experience (e.g. 'enterpriseai', 'seek', 'bestpractice')
  kind?: 'product' // Products I've built — shown in the Products section with a live link
  liveUrl?: string // Live product URL — the product card clicks out to it
  logo?: string // Product logo, shown in the card instead of the animated visual
  status?: 'Live' | 'Waitlist' | 'Beta' | 'In development' | 'Coming soon' // 'Coming soon' cards don't link anywhere, and a case study marked it has no page on the live site
  productVisual?: 'dispatch' | 'thesis' // Which animated card visual to render
  hideDescription?: boolean // The description is for cards and search only; the page shows no subtitle
  content: ContentBlock[]
  chatContext: {
    description: string
    suggestedQuestions: string[]
    followUpQuestions: string[]
  }
}

export const projects: Project[] = [
  // --- Products I've built ---
  {
    id: 'dispatch',
    title: 'Dispatch',
    description: 'Send articles to your Kindle in one click, from your browser or your Mac.',
    category: 'Product',
    year: '2026',
    kind: 'product',
    status: 'Live',
    liveUrl: 'https://www.dispatchmac.com',
    logo: '/products/dispatch.png',
    productVisual: 'dispatch',
    tags: ['Product', 'AI', 'Built solo'],
    content: [
      { type: 'heading', level: 2, content: 'Coming Soon' },
      { type: 'text', content: 'This case study is currently being written. Check back soon.' },
    ],
    chatContext: {
      description: 'Dispatch — a product Gareth designed and built that sends articles to your Kindle in one click, from the browser or a Mac app. It is live at dispatchmac.com. Case study details are still being written.',
      suggestedQuestions: [
        'What is Dispatch?',
        'What problem does Dispatch solve?',
        'How was Dispatch built?',
      ],
      followUpQuestions: [
        'Who is Dispatch for?',
        'What did you learn building it?',
      ],
    },
  },
  {
    id: 'shader-wall',
    title: 'Shader Wall',
    description: 'A macOS app that puts a living shader behind your windows. Try the whole app in your browser.',
    category: 'Product',
    year: '2026',
    kind: 'product',
    status: 'Waitlist',
    liveUrl: 'https://www.shaderwall.com',
    externalUrl: 'https://www.shaderwall.com', // No case study yet — the feed links to the site too
    logo: '/products/shader-wall.png',
    tags: ['Product', 'macOS', 'Built solo'],
    content: [],
    chatContext: {
      description: 'Shader Wall — a macOS app Gareth designed and built that sets an animated shader as an ambient desktop wallpaper. The site at shaderwall.com runs the whole app on a Mac desktop in the browser and has a waitlist.',
      suggestedQuestions: [
        'What is Shader Wall?',
        'How was Shader Wall built?',
        'Where can I try Shader Wall?',
      ],
      followUpQuestions: [
        'Who is Shader Wall for?',
        'What did you learn building it?',
      ],
    },
  },
  {
    id: 'thesis',
    title: 'Thesis',
    description: 'Assumption mapping for product teams. Shared, sentence-level theses where every claim is mappable, testable, and visible during prioritization.',
    category: 'Product',
    year: '2026',
    kind: 'product',
    status: 'Waitlist',
    liveUrl: 'https://thesis-phi-self.vercel.app',
    logo: '/products/thesis.svg',
    productVisual: 'thesis',
    tags: ['Product', 'AI', 'Built solo'],
    content: [
      { type: 'heading', level: 2, content: 'Coming Soon' },
      { type: 'text', content: 'This case study is currently being written. Check back soon.' },
    ],
    chatContext: {
      description: 'Thesis — a product Gareth designed and built for mapping and testing the assumptions behind a product bet. The marketing site at thesis-phi-self.vercel.app is live with a waitlist for early access. Case study details are still being written.',
      suggestedQuestions: [
        'What is Thesis?',
        'What problem does Thesis solve?',
        'How was Thesis built?',
      ],
      followUpQuestions: [
        'Who is Thesis for?',
        'What did you learn building it?',
      ],
    },
  },
  {
    id: 'how-i-work',
    title: 'How I Work',
    description: 'A video demo and essay on my AI-augmented workflow — shipping multiple features in parallel using Conductor, GitHub, SuperWhisper, and Vercel.',
    category: 'Process',
    year: '2026',
    featured: true,
    tags: ['AI', 'Workflow', 'Video', 'Essay'],
    externalUrl: '/how-i-work',
    content: [],
    chatContext: {
      description: 'Video demo and essay about AI-augmented design workflow',
      suggestedQuestions: [
        'How do you use AI agents day-to-day?',
        'What is Conductor?',
        'How long does it take to ship a feature?',
      ],
      followUpQuestions: [
        'How do you handle iteration and refinement?',
        'What role does voice play in your workflow?',
      ]
    }
  },
  {
    id: 'html-not-video',
    title: 'Screen recordings as HTML, not video',
    description: 'The recordings on this site are the real page, recorded as HTML. The same clips both ways: up to 158 times smaller, and sharp at any zoom.',
    category: 'Article',
    year: '2026',
    // The comparison needs the full width, so the essay is its own page
    externalUrl: '/replay-vs-video',
    tags: ['Prototyping', 'Tooling', 'Web', 'Essay'],
    content: [
      { type: 'text', content: 'The recordings on this site aren\'t videos. They\'re the real page, recorded as HTML: its HTML and CSS once, then every change to it, played back by the browser. A video stores every pixel of every frame; the HTML stores only what changes, so it is up to 158 times smaller, and it stays sharp at any zoom because the browser draws the text.' },
      { type: 'component', componentId: 'replay-vs-video' },
    ],
    chatContext: {
      description: 'Essay comparing screen recordings made as HTML (rrweb: the page\'s HTML and CSS plus every DOM change, replayed by the browser) with the same recordings as video. Each video is rendered from its HTML recording frame by frame at 2x and encoded at 60fps with x264 CRF 16, so they are the same take. Sizes: a scrolling letter 9.6 MB as video against 62 KB as HTML (158x), a mostly still RFI clip 1.3 MB against 57 KB (23x), an AI chat clip 1.2 MB against 62 KB (20x), a busy Configurator screen 3.8 MB against 78 KB (50x). HTML stays sharp when zoomed and keeps exact colours; it only works for web UIs (not canvas), records hidden values in the page, and is not a file you can post to social media. Gareth uses it for every recording in his case studies, and edits recordings after the fact: timed captions, camera zooms and highlights. The recorder is an agent skill (html-recording) people can download from the essay (/downloads/html-recording.zip) or install with `npx skills add GChainey/skills --skill html-recording -g`: it drives the page in headless Chromium with a visible cursor, speeds up slow AI answers, cuts loads, crops, checks itself with screenshots, and exports to any website as an <html-recording> tag or as one self-contained HTML file.',
      suggestedQuestions: [
        'Why record as HTML instead of video?',
        'How much smaller is it?',
        'Where does it not work?',
      ],
      followUpQuestions: [
        'How is the video made for the comparison?',
        'Can you edit a recording afterwards?',
        'What tool records it?',
        'How do I record my own?',
      ],
    },
  },
  {
    id: 'agentic-user-testing',
    title: 'Agentic user testing',
    description: 'Removing the friction of setting up user tests, and getting results you can trust when you design in HTML, not Figma.',
    category: 'Article',
    year: '2026',
    featured: true,
    heroImage: '/essays/agentic-user-testing/cover.png',
    heroSize: { width: 2500, height: 1000 },
    tags: ['AI', 'User Testing', 'Research', 'Essay'],
    content: [
      {
        type: 'heading',
        level: 2,
        content: 'TLDR: here\'s how I did it'
      },
      {
        type: 'list',
        items: [
          'use Grokbot\'s VM to sign into Lyssna and create an unmoderated test based off your hosted html prototype',
          'tell your agent to set up your prototypes to have event listening for the task you are testing for on posthog',
          'use posthog to evaluate experiments and evaluate their responses without lifting a finger',
          'compare lyssna transcript/video results to prototype results',
          'design with user testing earlier and faster to help the creative process',
        ]
      },
      {
        type: 'text',
        content: 'Designing for usability in 2026 probably gets an eye-roll. We\'re building faster than ever and slowing that down to get some feedback feels so pre-2026. But testing assumptions is good and if you can increase the speed to insight, it can aid your design and help you make less assumptions and in-turn make better decisions.'
      },
      {
        type: 'text',
        content: 'I would design a workflow, set up an unmoderated test for 5 users, run the test and then watch the results.'
      },
      {
        type: 'text',
        content: 'For example, in one round of testing I tasked people to set up an AI chatbot for their app and 0/5 people were able to complete the task. Interestingly, every tester self-reported they had completed the task but had only completed one step of the setup.'
      },
      {
        type: 'text',
        content: 'In the second round, I set up a clear onward journey, re-ran the test, and 5/5 were able to complete it.'
      },
      {
        type: 'text',
        content: 'The user testing was valuable but the setup was long, boring, and felt really at odds with how design is working in 2026.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'I had three main issues'
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'It\'s slow to construct an experiment on Lyssna. The MCP is read-only and not write. So creating an experiment was taking too much time.',
          'I can\'t trust the results so it takes up too much time for manual review. I\'m designing flows in html prototypes and not Figma and Lyssna is doing a bad job for this. Lyssna lets you set a URL, and record the video and voice. But because you can\'t set the goal, you are relying on self-assessments of completion. Testers think they have completed a task, but have they really?',
          'Missing info. A video is just a bunch of frames, but there\'s interesting information being lost. How long did it take for each tester to get through a flow? Did a particular point have a spike in length of completion? Why?',
        ]
      },
      {
        type: 'text',
        content: 'So I sped this up, and I think this is really just scratching the surface of how user-testing could be incorporated into making products.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'How to set it up'
      },
      {
        type: 'image',
        src: '/essays/agentic-user-testing/setup.jpg',
        alt: 'Flow diagram of headless user testing: the designer and agent write the experiment plan in Notion, the agent adds events to the prototype and dry-runs it, Grokbot builds the test in Lyssna, participants do the task while Lyssna records screen and voice and PostHog records events, then the agent matches the two and writes the report.',
        aspectRatio: '1148/1964'
      },
      {
        type: 'heading',
        level: 3,
        content: 'Once'
      },
      {
        type: 'list',
        items: [
          'Create a PostHog project and turn on session replay',
          'Have your agent add a small tracker to the prototype repo: pages, clicks and task steps',
          'Connect your agent to PostHog so it can read results',
          'Give your agent a browser login to Lyssna',
        ]
      },
      {
        type: 'heading',
        level: 3,
        content: 'Every test'
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Write the plan with your agent in Notion: task wording, expected steps, audience, pass mark (the agent often already knows this, so setup is instant)',
          'The agent adds the task’s events to the prototype and dry-runs it',
          'Publish the prototype at a public link',
          'The agent reads the plan, logs in to Lyssna and builds the test',
          'People take part: Lyssna records screen and voice, PostHog records what they did',
          'The agent matches the two and writes the report',
        ]
      },
      {
        type: 'heading',
        level: 2,
        content: 'What\'s next'
      },
      {
        type: 'text',
        content: 'I believe this is just scratching the surface, and by removing the barriers of user-testing I can imagine a world where:'
      },
      {
        type: 'list',
        items: [
          'usability tests are kicked off as you receive an updated build',
          'In the age where everyone is a builder, have people verify their designs before shipping',
        ]
      },
    ],
    chatContext: {
      description: 'Essay about agentic user testing: using an agent with a browser to build unmoderated tests in Lyssna from a plan in Notion, instrumenting HTML prototypes with PostHog events so task completion is measured instead of self-reported, and having the agent match Lyssna recordings to PostHog data and write the report',
      suggestedQuestions: [
        'Why can\'t you trust self-reported task completion?',
        'What does PostHog add that a Lyssna recording doesn\'t?',
        'How long does it take to set up a test now?',
      ],
      followUpQuestions: [
        'What changed between the 0/5 round and the 5/5 round?',
        'Why test HTML prototypes instead of Figma ones?',
        'How does the agent build the test in Lyssna?',
        'Where does this go next?',
      ]
    }
  },
  {
    id: 'wallbounce-dev-tools',
    title: 'Using AI to Build the Tools That Make the Thing',
    // The game in the page is a copy, built from the Wallbounce repo (conductor-playground) into
    // public/essays/wallbounce-dev-tools/game. Rebuild it there when the game changes:
    // vite build --base=/essays/wallbounce-dev-tools/game/
    description: 'When an AI agent can build a tool in an afternoon, build the tools first. Three I built for a game, what each one told us, and why the same works for an app or a product.',
    category: 'Article',
    year: '2026',
    heroImage: '/essays/wallbounce-dev-tools/cover.jpg',
    heroVideo: '/essays/wallbounce-dev-tools/reel.mp4',
    heroSize: { width: 1600, height: 900 },
    heroFrame: 'grid',
    hideDescription: true,
    tags: ['AI', 'Creative Tools', 'Tooling', 'Prototyping', 'Essay'],
    content: [
      {
        type: 'heading',
        level: 2,
        content: "TLDR"
      },
      {
        type: 'list',
        items: [
          "AI makes a custom tool quick to build, so build the tools that make the thing",
          "For a game, that was three: sliders for the feel, a frame strip to learn the timing, and bots that play it",
          "The same works for anything you make",
        ]
      },
      {
        type: 'text',
        content: 'Wallbounce is a top-down ode to one move from Gears of War. You slide toward a piece of cover, and just before you hit it, you point at another wall and slide to that one instead. Chain a few and you cross a room faster than you could run it. Get the timing wrong and you crunch into the wall and stand there.'
      },
      {
        type: 'text',
        content: "Three things were hard to judge by hand: how it feels, whether you are pressing at the right moment, and whether it is fun once you are good at it. Instead of guessing, or getting good first, I had AI build a tool for each."
      },
      {
        type: 'heading',
        level: 2,
        content: "Sliders: feel it instead of reading it"
      },
      {
        type: 'text',
        content: "Chat isn't always the best way to understand something, and neither is code. \"bounceWindow: 20\" says nothing about how a bounce feels. A slider does. It is an input device for the material itself: drag it while you play and you feel the change."
      },
      {
        type: 'text',
        content: "So every number that shapes the movement became a slider instead of a value in code. There are 58 of them, each with a plain label."
      },
      {
        type: 'component',
        componentId: 'recording-replay',
        props: { src: '/replays/wallbounce/tuning.json', region: { x: 950, y: 0, width: 330, height: 218 } },
        caption: 'Bounce window from 20 to 26, reach from 64 to 80. Each changed value lights up, and copy changes takes only those',
      },
      {
        type: 'list',
        items: [
          "A changed value lights up, so you can see what you have touched",
          "\"Copy changes\" copies only the values you moved, ready to paste back to the agent editing the code",
          "\"Make the bounce more forgiving\" became \"bounce window from 20 to 26\": something to try in ten seconds, then argue about",
        ]
      },
      {
        type: 'component',
        componentId: 'demo-canvas',
        props: {
          src: '/essays/wallbounce-dev-tools/game/index.html',
          title: 'Wallbounce running with its tuning sliders open',
          width: 812,
          height: 460,
          passive: true,
          modes: [{ label: 'Restart', query: 'level=1&dev' }],
        },
        caption: 'This is the game, not a picture of it. Click it, move with WASD and Space, and drag a slider while you do',
      },
      {
        type: 'text',
        content: "It works for anything with a feel: type sizes, padding, colour, timing, the model behind an AI feature. [Shader Wall](https://www.shaderwall.com) does it for shaders: through its MCP, an agent adds sliders to a shader as it writes it."
      },
      {
        type: 'heading',
        level: 2,
        content: "A frame strip: see what your input is doing"
      },
      {
        type: 'text',
        content: "The move is technical. There is one right input and plenty of wrong ones, and going on feel alone you hit the wall over and over without knowing whether you were early, late or aimed wrong."
      },
      {
        type: 'text',
        content: "So I built a tool that shows it. After every slide it draws the attempt back frame by frame, borrowed from UnclePunch's Training Mode for Super Smash Bros. Melee, and says what happened:"
      },
      {
        type: 'component',
        componentId: 'frame-strip',
        caption: 'Three real slides from the game\'s own movement code: two frames late, four frames early, then a bounce on frame four of five',
      },
      {
        type: 'list',
        items: [
          "The verdict says by how much: 2 FRAMES EARLY, 1 FRAME LATE, or BOUNCE · FRAME 4 OF 5",
          "A slow mode runs the game at half speed, so the timing can be learned before it is played at full speed",
          "Together they work like a tutorial: you see what good looks like, then practise until you hit it",
          "It turned into a design tool too: it shows the window is five frames wide, and drag a slider and you watch it become three",
        ]
      },
      {
        type: 'component',
        componentId: 'demo-canvas',
        props: {
          src: '/essays/wallbounce-dev-tools/game/index.html',
          title: 'A scripted player pressing too late, then too early, then on time, with the frame strip judging each',
          width: 960,
          height: 540,
          passive: true,
          modes: [{ label: 'Replay', query: 'examples=timing&dev=0' }],
        },
        caption: 'A scripted player in slow motion: too late, then too early, then on time. The strip at the bottom says by how many frames each time',
      },
      {
        type: 'text',
        content: "Any product where people can get something wrong needs the same: show what they did, what was expected and how close they were, such as which field failed, which rule it broke, or the step where they gave up."
      },
      {
        type: 'heading',
        level: 2,
        content: "Players: see it played well before you can play it"
      },
      {
        type: 'text',
        content: "I'm not very good at Wallbounce yet, but I have a picture of what it should look like played well. Learning the skill first would take weeks. So a tool plays it instead: run every level as different kinds of player, from beginner to perfect, and let me watch."
      },
      {
        type: 'list',
        items: [
          'Steady Hand hunts down every enemy. Plain lines, a quarter-second reaction, aim that drifts',
          'Rusher heads for the goal and fights only what is in the way',
          'Ace clears every level too, on a far better line, with perfect aim and perfect reloads',
          'Speedrunner takes the tool-assisted line exactly and shoots without ever slowing down',
        ]
      },
      {
        type: 'component',
        componentId: 'demo-canvas',
        props: {
          src: '/essays/wallbounce-dev-tools/game/index.html',
          title: 'The running-only and wall-bouncing recordings racing through a level',
          width: 960,
          height: 540,
          passive: true,
          modes: [
            { label: 'Gauntlet', query: 'watch&level=5&dev=0' },
            { label: 'Switchback', query: 'watch&level=1&dev=0' },
            { label: 'Pillar Hall', query: 'watch&level=2&dev=0' },
            { label: 'Baffles', query: 'watch&level=3&dev=0' },
            { label: 'Courtyard', query: 'watch&level=4&dev=0' },
          ],
        },
        caption: 'The dim figure may only run. Marcus may bounce',
      },
      {
        type: 'table',
        headers: ['Level', 'Running', 'Bouncing', 'Faster by'],
        rows: [
          ['Switchback', '6.41s', '4.92s', '1.30×'],
          ['Pillar Hall', '2.69s', '1.63s', '1.65×'],
          ['Baffles', '5.73s', '4.49s', '1.28×'],
          ['Courtyard', '2.55s', '2.52s', '1.01×'],
          ['Gauntlet', '4.16s', '2.72s', '1.53×'],
        ],
        highlight: 3,
      },
      {
        type: 'text',
        content: 'Four levels answer the question: bouncing is a quarter to two thirds faster. Courtyard answers a different one. A perfect bouncer beats a perfect runner there by three hundredths of a second, which means the level does not ask for the move at all. Nobody would have found that by playing it.'
      },
      {
        type: 'component',
        componentId: 'demo-canvas',
        props: {
          src: '/essays/wallbounce-dev-tools/game/index.html',
          title: 'A recorded player clearing the five levels',
          width: 960,
          height: 540,
          passive: true,
          modes: [
            { label: 'Ace', query: 'demo=3&dev=0' },
            { label: 'Steady Hand', query: 'demo=1&dev=0' },
            { label: 'Rusher', query: 'demo=2&dev=0' },
            { label: 'Speedrunner', query: 'demo=4&dev=0' },
          ],
        },
        caption: 'A recorded player going through all five levels. The frame strip from tool two is judging its bounces as it goes',
      },
      {
        type: 'table',
        headers: ['Level', 'Steady Hand', 'Rusher', 'Ace', 'Speedrunner'],
        rows: [
          ['Switchback', '8.49s · 2/2', '6.30s · 2/2', '6.33s · 2/2', '4.92s · 2/2'],
          ['Pillar Hall', '6.87s · 3/3', '2.11s · 1/3', '3.37s · 3/3', '1.63s · 0/3'],
          ['Baffles', '9.41s · 3/3', '6.94s · 3/3', '5.51s · 3/3', '4.49s · 2/3'],
          ['Courtyard', '6.13s · 3/3', '6.30s · 2/3', '4.36s · 3/3', '2.52s · 1/3'],
          ['Gauntlet', '7.29s · 4/4', '3.07s · 1/4', '4.34s · 4/4', '2.72s · 1/4'],
        ],
        highlight: 1,
        caption: 'Time to finish, and enemies killed out of those in the level',
      },
      {
        type: 'text',
        content: 'Two things fell out of that table the day it was made.'
      },
      {
        type: 'list',
        items: [
          'Killing does not pay. A level\'s result is its time, less half a second for every kill. On Pillar Hall the Ace kills all three enemies and finishes in 3.37 seconds, for a result of 1.87. The Speedrunner kills nobody, finishes in 1.63, and beats it. We had written a rule to reward fighting, and the fastest player was right to ignore it',
          'The enemies are too gentle. None of the four is put down on any level, including the one that stops and trades shots for up to three seconds at a time',
        ]
      },
      {
        type: 'text',
        content: "Each answer is a slider or a rethink rather than weeks of practice: whether the idea is worth carrying on with, or whether the numbers, or the idea itself, need to change."
      },
      {
        type: 'text',
        content: "In a product, the players are AI agents using it as different kinds of people: a first-timer, an expert, someone in a hurry. That is what [agentic user testing](/projects/agentic-user-testing) does."
      },
      {
        type: 'heading',
        level: 2,
        content: "Not just for games"
      },
      {
        type: 'text',
        content: "The game is the example, not the point. Making anything has the same three problems: how it feels, why people get it wrong, and whether it is worth doing at all. With AI, the tools that answer them take an afternoon each, so build them first and make the thing with them."
      },
      {
        type: 'text',
        content: 'It is online to play at wallbounce.vercel.app. Press V to watch the four players, and O for settings, where dev mode turns the sliders on.'
      },
    ],
    chatContext: {
      description: 'Essay: using AI to build the tools that make the thing. The worked example is Wallbounce, a game. Three tools: sliders, because chat and code are poor ways to judge feel (58 tuning values; Shader Wall does the same for shaders through its MCP); a frame strip plus a half-speed mode that show whether an input was early, late or right, like a tutorial; and bots at four skill levels that play the levels, so Gareth could see the game played well before he could play it. They found a level that does not need the core move and a scoring rule the fastest player ignored. The point is that it is discipline agnostic: the same tools work for any app or product',
      suggestedQuestions: [
        'Why build the tools before the thing?',
        'What would these tools look like for an app?',
        'What did the recorded players find?',
      ],
      followUpQuestions: [
        'How long did each tool take to build?',
        'How do you know when a tool is worth building?',
        'How does this connect to agentic user testing?',
        'What did the frame strip change about the design?',
      ]
    }
  },
  {
    id: 'balatro-opportunity-sizing',
    title: 'Opportunity sizing, but Balatro',
    description: 'Sizing a product bet like a hand of cards: people are chips, dollars are mult, and a growth loop is a joker.',
    category: 'Article',
    year: '2026',
    heroImage: '/essays/balatro-opportunity-sizing/cover.jpg',
    heroVideo: '/essays/balatro-opportunity-sizing/reel.mp4',
    heroSize: { width: 1440, height: 900 },
    heroFrame: 'reel',
    tags: ['AI', 'Product Strategy', 'Prototyping', 'Essay'],
    content: [
      {
        type: 'heading',
        level: 2,
        content: 'TLDR'
      },
      {
        type: 'list',
        items: [
          'an opportunity size is a multiplication, and so is a hand of Balatro: chips × mult',
          'people are chips, dollars each are mult, reality cuts the mult, and loops and compounding are the jokers',
          'the thesis is a page you read, and every number in it is a card',
          'evidence never makes the number bigger. It sets the range, and names the claim to test first',
          'I tried this in August with an older model and it wasn\'t very good. Same idea in October, one sitting, and it works',
        ]
      },
      {
        type: 'text',
        content: 'I\'m building Thesis, a tool for mapping the assumptions behind a product bet. Sizing the bet is the part everyone skips to and nobody enjoys: a few guesses multiplied together in a spreadsheet, and then an argument about the number at the bottom.'
      },
      {
        type: 'text',
        content: 'Balatro is a poker roguelike where every hand is chips × mult, and the fun is watching it stack up. That is the same sum. So this was for fun, and to see whether a game could make the sum easier to read.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'A hand is a multiplication'
      },
      {
        type: 'text',
        content: 'Chips × mult = dollars a year. Four suits, and each one does one thing to the size:'
      },
      {
        type: 'list',
        items: [
          '♠ Who: how many people. Adds chips',
          '♥ Worth: dollars each, a year. Adds mult',
          '♣ Reality: the share that survives. Cuts mult',
          '♦ Engine: a loop or compounding. The jokers. A loop retriggers Who, compounding multiplies mult',
        ]
      },
      {
        type: 'video',
        src: '/essays/balatro-opportunity-sizing/play.mp4',
        frame: 'window',
        alt: 'A recording of a thesis being played: six cards lift onto a green felt table and score left to right, a loop card replays the first two, and the size settles at $1.19M a year with the blinds it cleared lit up',
        caption: 'Who, worth, reality, then the loop fires and Who scores again',
        aspectRatio: '16/10',
      },
      {
        type: 'text',
        content: 'The blinds are the bars a bet has to clear: worth a sprint, worth a quarter, worth a team.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'The page is the bet'
      },
      {
        type: 'text',
        content: 'The cards alone didn\'t make sense to me. What I wanted was to read the thesis like a doc and see where each multiplier comes from.'
      },
      {
        type: 'list',
        items: [
          'The thesis is written out, one paragraph per suit',
          'Every number sits in the sentence that claims it, and deals one card',
          'Most numbers are variables, so they carry options to pick from',
          'There is no hand to choose from. Why would I ever not play all of them? Everything on the page is in play',
        ]
      },
      {
        type: 'video',
        src: '/essays/balatro-opportunity-sizing/read.mp4',
        frame: 'window',
        alt: 'A recording of a thesis writing itself onto a page, paragraph by paragraph. As each number lands it deals a matching card into a row along the bottom of the page',
        caption: 'The thesis writes itself in, and each number deals its card',
        aspectRatio: '16/10',
      },
      {
        type: 'heading',
        level: 2,
        content: 'Evidence sets the range'
      },
      {
        type: 'text',
        content: 'Each card is a guess, a signal or measured. That never changes the size. It changes how wide the range around it is:'
      },
      {
        type: 'list',
        items: [
          'Guess: nobody has checked. ±50%',
          'Signal: some evidence points here. ±25%',
          'Measured: we have the number. ±10%',
        ]
      },
      {
        type: 'text',
        content: 'The card carrying the most doubt is the swing card. That is the claim to test first.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'We don\'t know the answer'
      },
      {
        type: 'text',
        content: 'That is the honest thing about sizing. So the result isn\'t where it ends. After a hand is scored, the table says how far it is from the next blind and what would get it there:'
      },
      {
        type: 'list',
        items: [
          'Which variables could swing it, and by how much',
          '"Try it" changes the variable and replays the hand',
          'Which card to test to cut the risk',
        ]
      },
      {
        type: 'video',
        src: '/essays/balatro-opportunity-sizing/next.mp4',
        frame: 'window',
        alt: 'A recording of a scored bet at $709k a year with a list of next best moves beside it. Pressing Try it on the first move replays the hand, and the size becomes $3.54M',
        caption: 'Next best move: swing one variable and replay',
        aspectRatio: '16/10',
      },
      {
        type: 'text',
        content: 'Testing a claim is five questions from an agent, and it reads the test back. Record the result and the card takes that number and becomes measured.'
      },
      {
        type: 'video',
        src: '/essays/balatro-opportunity-sizing/test.mp4',
        frame: 'window',
        alt: 'A recording of an agent asking five questions about one claim, then reading back a written assumption test with what is believed, how it will be tested and what result would prove it wrong',
        caption: 'Writing the test for the riskiest claim',
        aspectRatio: '16/10',
      },
      {
        type: 'heading',
        level: 2,
        content: 'Compare'
      },
      {
        type: 'text',
        content: 'Banked bets sit on one dollar axis. The bar is the size, the pale band is floor to ceiling. When the top two overlap, it says so: too close to call, and here is the card to test.'
      },
      {
        type: 'video',
        src: '/essays/balatro-opportunity-sizing/compare.mp4',
        frame: 'window',
        alt: 'A recording of five banked bets as horizontal bars on one dollar axis with range bands and three dashed blind lines, under a verdict that reads too close to call',
        caption: 'Every bet on one axis, with a verdict',
        aspectRatio: '16/10',
      },
      {
        type: 'heading',
        level: 2,
        content: 'Same idea, two models'
      },
      {
        type: 'text',
        content: 'I first prototyped this in August with an older model. It looked like Balatro, but you only watched it play. In October I pointed a new model at that work and asked for another riff.'
      },
      {
        type: 'comparison',
        beforeLabel: 'August',
        afterLabel: 'October',
        before: [
          'Pre-written bets you watch play',
          'Invented chip values',
          'Sound from downloaded audio files',
        ],
        after: [
          'You build the size yourself',
          'Real units: people, dollars, a share',
          'Sound synthesised in the browser, no files',
          'Walkthrough, next best move, assumption tests and compare',
        ],
      },
      {
        type: 'text',
        content: 'The October version was one sitting, about five hours. Most of that was me saying what didn\'t make sense: it\'s not clear how it works, the audio sounds like pachinko, why are there cards under the page.'
      },
      {
        type: 'video',
        src: '/essays/balatro-opportunity-sizing/create.mp4',
        frame: 'window',
        alt: 'A recording of creating a new bet: an agent asks eight questions, each answer deals a card, and the finished thesis is written onto the table',
        caption: 'Creating a bet: eight questions, and the agent writes the thesis',
        aspectRatio: '16/10',
      },
      {
        type: 'heading',
        level: 2,
        content: 'What\'s still mock'
      },
      {
        type: 'list',
        items: [
          'The two agents are scripted. Their questions are built from the card and the hand, not from a model',
          'The "From Dovetail / Notion / Granola" suggestions are invented. Nothing is connected',
          'The numbers on the sample bets are invented',
        ]
      },
      {
        type: 'text',
        content: 'It\'s a playground inside Thesis for now. What I want next is the agents asking real questions, and the suggestions coming from real research.'
      },
    ],
    chatContext: {
      description: 'Essay about a prototype inside Thesis that sizes a product opportunity like a hand of Balatro. Chips × mult = dollars a year: Who cards add chips (people), Worth cards add mult (dollars each a year), Reality cards cut mult (the share that survives), and Engine cards are jokers (a loop retriggers Who, compounding multiplies mult). The thesis is a page of prose where every number is a card. Evidence (guess, signal, measured) sets the range rather than the size and names the swing card to test first. After a hand is scored it suggests next best moves, an agent helps write an assumption test, and banked bets are compared on one dollar axis. First tried in August 2026 with an older model, rebuilt in October 2026 in one sitting. The agents are scripted and the sample numbers are invented.',
      suggestedQuestions: [
        'How does a Balatro hand map to an opportunity size?',
        'Why doesn\'t better evidence make the number bigger?',
        'What changed between the August and October versions?',
      ],
      followUpQuestions: [
        'What is a swing card?',
        'What are the blinds?',
        'What is still mock in the prototype?',
        'What is Thesis?',
      ]
    }
  },
  {
    id: 'creative-tooling',
    title: 'You Can Conjure Your Own Tools Now',
    description: 'In Figma, you waited for someone to ship the feature. With AI code tools, you build the creative tool you need in the moment you need it.',
    category: 'Article',
    year: '2026',
    featured: true,
    tags: ['AI', 'Creative Tools', 'Design Process', 'Essay'],
    content: [
      {
        type: 'heading',
        level: 2,
        content: 'The Old Model: Wait for the Feature'
      },
      {
        type: 'text',
        content: 'In Figma, if you wanted a specific creative tool—a new way to organize your work, a custom interaction pattern, a better way to track iterations—you waited. You waited for a team of engineers and designers to prioritize it, build it, ship it, and hope it matched what you actually needed. Your creative process was bounded by the features someone else decided to give you.'
      },
      {
        type: 'text',
        content: 'That dependency is dissolving. When you can describe what you want to a tool like Claude Code and have it built in minutes, the relationship between creator and tool changes fundamentally. You\'re no longer a user waiting for capabilities. You\'re someone who conjures them.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Building the Tool You Need, When You Need It'
      },
      {
        type: 'text',
        content: 'This portfolio site is itself an example. Every feature on it was built by describing what I wanted and iterating in conversation. But the more interesting shift isn\'t about building products—it\'s about building the creative tools within the product that support how you think and work.'
      },
      {
        type: 'text',
        content: 'Want to choose between different AI models for a chat interface? Don\'t wait for an API playground to add that feature. Build a model picker. Want a way to visually compare design approaches? Build it. The gap between "I wish this tool existed" and "I have this tool" has collapsed from months to minutes.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Iterations as Artifacts'
      },
      {
        type: 'text',
        content: 'But the most interesting creative tooling problem I\'ve run into is about iterations—specifically, how you preserve and present the journey of how something evolved.'
      },
      {
        type: 'text',
        content: 'In Figma, this was natural. You had a canvas with history. You could scroll through frames and see V1, V2, V3 side by side. The design tool doubled as a record of your thinking. Someone could look at your file and understand not just what you landed on, but why—what you tried, what you rejected, what trade-offs you navigated.'
      },
      {
        type: 'text',
        content: 'Working in code, that history disappears. Technically it exists in git commits, but nobody browses git history to understand design decisions. The friction is too high. The signal is buried in diffs that mix meaningful design changes with implementation details.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Feature Branches as a Design Canvas'
      },
      {
        type: 'text',
        content: 'So I started doing something different. As I build a feature and make significant iterations, I save each version behind a feature flag. Not as dead code or a screenshot in a slide deck—as a living, interactive version you can actually use.'
      },
      {
        type: 'text',
        content: 'Each version is accessible in staging or in a lightweight version of the product. You can click through V1, V2, V3, V4 and experience the evolution yourself. When someone asks "why didn\'t we do it this way?", I don\'t have to explain from memory. I can show the version where we tried that, and walk through what we learned.'
      },
      {
        type: 'text',
        content: 'The feature branch becomes the canvas. The feature flag becomes the frame selector. The code itself becomes the design artifact.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Telling the Story of Trade-offs'
      },
      {
        type: 'text',
        content: 'This matters because design decisions aren\'t obvious from the final output. The finished product looks inevitable—clean, resolved, like it couldn\'t have been any other way. But every version represents a set of trade-offs. V1 might have prioritized simplicity over power. V2 might have added flexibility but introduced confusion. V3 might have found a middle ground by rethinking the information architecture entirely.'
      },
      {
        type: 'text',
        content: 'When you can show all of these versions running side by side, the conversation about design decisions becomes concrete instead of abstract. You\'re not arguing about hypotheticals—you\'re comparing real, interactive implementations.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'The Shift in Creative Practice'
      },
      {
        type: 'text',
        content: 'What\'s happening here is bigger than any single technique. The entire relationship between a creator and their tools is inverting. Previously, you adapted your creative process to fit the tools available. You learned the tool\'s mental model. You accepted its constraints. You worked within its paradigm.'
      },
      {
        type: 'text',
        content: 'Now the tool adapts to your creative process. If your workflow needs something that doesn\'t exist, you make it exist. If the way you think about iterations doesn\'t match how any tool presents them, you build presentation that matches how you think.'
      },
      {
        type: 'text',
        content: 'This is what it looks like when the friction between imagination and implementation approaches zero. Not that everything becomes easy—the thinking is still hard. But the gap between having an idea for how to work and actually working that way has never been smaller.'
      },
    ],
    chatContext: {
      description: 'Essay about how AI coding tools change creative practice by letting you build custom tools on demand instead of waiting for features, and how feature branches with flags can preserve design iteration history',
      suggestedQuestions: [
        'How do you decide when to save an iteration as a version?',
        'What\'s an example of a tool you conjured that surprised you?',
        'How does this compare to design system tooling in Figma?',
      ],
      followUpQuestions: [
        'Do you think this approach scales to teams?',
        'What gets lost when you move from canvas-based to code-based iteration?',
        'How do non-technical stakeholders interact with versioned features?',
        'Is there a risk of over-engineering your own tools?',
      ]
    }
  },
  {
    id: 'gui-vs-chat',
    title: 'The GUI Has to Earn Its Place',
    description: 'I used to accept GUIs as the default. Now, if a chat interface could do it faster, the GUI feels like friction.',
    category: 'Article',
    year: '2026',
    featured: true,
    tags: ['AI', 'Design', 'UX', 'Essay'],
    content: [
      {
        type: 'heading',
        level: 2,
        content: 'Something Shifted'
      },
      {
        type: 'text',
        content: 'I used to accept graphical user interfaces as the default way to work with tools. Click here, drag there, navigate through menus, find the right panel. That was just how software worked.'
      },
      {
        type: 'text',
        content: 'That changed. Now, when I\'m using a tool that has a GUI but it would be faster to simply describe what I want and have it done for me, I feel frustrated. The interface isn\'t helping me—it\'s slowing me down.'
      },
      {
        type: 'text',
        content: 'This isn\'t about chat being universally better. It\'s about a new mental filter I can\'t turn off: does this GUI actually need to exist?'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Execution vs. Exploration'
      },
      {
        type: 'text',
        content: 'The distinction I keep coming back to is between execution and exploration. When I\'m exploring—browsing, discovering, playing with possibilities—a visual interface is often the right tool. I want to see options, manipulate things spatially, get a feel for what\'s possible.'
      },
      {
        type: 'text',
        content: 'But when I\'m executing a known task, especially across multiple items, a GUI starts to feel like overhead. I already know what I want. I don\'t need to navigate to the right screen, find the right button, and click through a confirmation dialog. I just need it done.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Where I Feel It Most'
      },
      {
        type: 'text',
        content: 'Take Framer. I use it for web projects, and it\'s a capable tool. But the interface is slightly different from my mental model of how Figma works—different panel locations, different interaction patterns. The GUI is already competing with the mental model I built somewhere else. When I hit that friction, my instinct now is: why can\'t I just tell it what I want?'
      },
      {
        type: 'text',
        content: 'Or spreadsheets. If I have to log anything—expenses, project tracking, content calendars—I no longer want to do manual cell-by-cell entry. My expectation is that I can describe the data and have it structured for me. The spreadsheet GUI is fine for reviewing and adjusting, but for input? Chat wins.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'The New Bar'
      },
      {
        type: 'text',
        content: 'The expectation has fundamentally changed. A GUI can\'t just exist because "that\'s how software works." It has to fight for its place. It needs to justify itself by being clearly better than describing the task in natural language.'
      },
      {
        type: 'text',
        content: 'That means the GUI now needs to do at least one of these things:'
      },
      {
        type: 'list',
        items: [
          'Enable spatial reasoning that words can\'t express—layout, composition, visual relationships',
          'Provide real-time feedback loops that make exploration faster than describing iterations',
          'Surface information density that would take paragraphs to describe in text',
          'Support muscle memory and shortcuts that become faster than typing instructions'
        ]
      },
      {
        type: 'text',
        content: 'If a GUI doesn\'t do any of these things, it\'s just a middleman between me and the outcome. And chat removes the middleman.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'What This Means for Designers'
      },
      {
        type: 'text',
        content: 'This is uncomfortable if you\'re a product designer, because a lot of what we build is GUI. Forms, dashboards, settings screens, CRUD interfaces—these are the bread and butter of product design. And many of them are exactly the kind of thing that chat could replace.'
      },
      {
        type: 'text',
        content: 'But I don\'t think this makes design less important. If anything, it raises the bar. The interfaces that survive need to be genuinely better than the alternative. That means designers need to focus on the things that visual interfaces do uniquely well: spatial relationships, direct manipulation, information density, and real-time feedback.'
      },
      {
        type: 'text',
        content: 'The settings page that\'s just a list of toggles? Chat could handle that. The data visualization dashboard where you\'re spotting patterns across dimensions? That\'s where GUI earns its keep.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'When It Works: Magic Path'
      },
      {
        type: 'text',
        content: 'There are products getting this right. Magic Path is a good example—it gives you a canvas for spatial thinking that then feeds into chat. You sketch out a rough structure or flow visually, and that spatial context becomes the input for what the AI builds. The GUI isn\'t decoration; it\'s doing something chat alone can\'t do. It\'s helping you think.'
      },
      {
        type: 'text',
        content: 'That\'s the template: the canvas helps you figure out what you want, and the chat executes it. Each part doing what it\'s best at.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'The Product Paradox'
      },
      {
        type: 'text',
        content: 'But there\'s a tension hiding in this model. As you move into a product—even a good one—you\'re also accepting its constraints. The product makes certain things easier and other things impossible. Right now, the raw power of something like Claude Code is hard to beat precisely because it\'s unconstrained. No product wrapper, no predetermined workflows. Just describe what you want and watch it happen.'
      },
      {
        type: 'text',
        content: 'This creates an interesting question about who these products are for. There might be a meaningful difference between three categories: the products you\'re building for end users, the tools you use to build those products, and the products you use to do your day-to-day work.'
      },
      {
        type: 'text',
        content: 'End users might always want a polished GUI that hides complexity. But designers and builders? We might prefer the full creative power of an unconstrained tool over the convenience of a productized one. When a product wraps AI into a specific workflow, it trades capability for usability. That trade-off makes sense for some users, but for power users who know what they want, it can feel like a cage.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'An Ongoing Trade-Off'
      },
      {
        type: 'text',
        content: 'This tension isn\'t going to resolve neatly. Products will keep building GUI layers on top of AI to make it accessible. And at the same time, the raw chat-first tools will keep getting more powerful and more appealing to people who don\'t want guardrails.'
      },
      {
        type: 'text',
        content: 'The point isn\'t that GUIs are dead. The point is that they\'re no longer the default. They\'re one option among others, and they need to earn their place by being genuinely better than the alternative—not just familiar. Whether that bar keeps rising as raw AI tools improve is the question we\'re all living through right now.'
      },
    ],
    chatContext: {
      description: 'Essay about how chat interfaces are changing expectations for GUIs, arguing that graphical interfaces now need to justify their existence over conversational alternatives',
      suggestedQuestions: [
        'What types of GUIs do you think will survive?',
        'How does this affect product design?',
        'When is a GUI still better than chat?',
      ],
      followUpQuestions: [
        'What tools have you switched to chat-first workflows for?',
        'How should designers adapt to this shift?',
        'Where does voice fit into this picture?',
        'Do you think most SaaS settings pages will become chat?',
      ]
    }
  },
  {
    id: 'conflict-and-experiments',
    title: 'How I Handle Conflict',
    description: 'Disagreements aren\'t problems to avoid—they\'re opportunities to learn. Here\'s how I turn product debates into experiments.',
    category: 'Article',
    year: '2025',
    featured: true,
    tags: ['Process', 'Collaboration', 'Experimentation', 'Leadership'],
    content: [
      {
        type: 'heading',
        level: 2,
        content: 'The Wrong Kind of Right'
      },
      {
        type: 'text',
        content: 'There\'s a famous Steve Jobs clip where he talks about focus. But the part people miss is what he says about being wrong. He describes how the best ideas often came from people he initially disagreed with—and how being "right" individually matters far less than getting to the right answer collectively.'
      },
      {
        type: 'embed',
        src: 'https://www.youtube.com/embed/H8eP99neOVs',
        caption: 'Steve Jobs on focus, saying no, and the humility to be wrong',
        aspectRatio: '16/9'
      },
      {
        type: 'text',
        content: 'This reframed how I think about conflict. A disagreement isn\'t a battle to win—it\'s a signal that we have different mental models. And different mental models mean we have an opportunity to learn something.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'From Debate to Experiment'
      },
      {
        type: 'text',
        content: 'When two people have strong, opposing product intuitions, the worst thing you can do is argue until someone gives up. The second worst thing is to compromise into something neither person believes in.'
      },
      {
        type: 'text',
        content: 'Instead, I ask: "How can we test this?" Turn the disagreement into a hypothesis. Run with one direction, measure the outcome, and see if reality matches what we expected.'
      },
      {
        type: 'list',
        items: [
          'State each position as a hypothesis with a predicted outcome',
          'Agree on what "success" looks like before running the test',
          'Pick the cheapest way to get signal (not the most thorough)',
          'Commit to following the data, even if it proves you wrong'
        ]
      },
      {
        type: 'heading',
        level: 2,
        content: 'Cheap Ways to Experiment'
      },
      {
        type: 'text',
        content: 'Teresa Torres has written extensively about continuous discovery and lightweight experimentation. Here are the methods I use most often:'
      },
      {
        type: 'heading',
        level: 3,
        content: 'Fake Door Tests'
      },
      {
        type: 'text',
        content: 'Add a button or link for a feature that doesn\'t exist yet. Measure how many people click it. If nobody clicks, you\'ve saved weeks of development. If lots of people click, you\'ve validated demand before writing a line of code.'
      },
      {
        type: 'heading',
        level: 3,
        content: 'Wizard of Oz'
      },
      {
        type: 'text',
        content: 'Make it look automated, but do it manually behind the scenes. This lets you test the experience without building the infrastructure. I\'ve run entire "AI features" that were actually just me responding quickly in a queue.'
      },
      {
        type: 'heading',
        level: 3,
        content: 'Concierge Tests'
      },
      {
        type: 'text',
        content: 'Deliver the service manually to a small group. Don\'t scale it—learn from it. Watch how people actually use what you\'re offering. The patterns you see will inform what to build.'
      },
      {
        type: 'heading',
        level: 3,
        content: '5-Second Tests'
      },
      {
        type: 'text',
        content: 'Show someone a design for 5 seconds, then ask what they remember. If they can\'t identify the main action or value prop, your design isn\'t clear. Takes 10 minutes, costs nothing, saves weeks of building the wrong thing.'
      },
      {
        type: 'heading',
        level: 3,
        content: 'Prototype Testing'
      },
      {
        type: 'text',
        content: 'This is where my "code prototyping" approach shines. Build a working version in a day, put it in front of real users, and watch what happens. Not a Figma mockup—something they can actually interact with.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'The Meta-Lesson'
      },
      {
        type: 'text',
        content: 'The goal isn\'t to avoid conflict. The goal is to make conflict productive. When someone disagrees with me, I\'ve learned to get curious instead of defensive. What do they see that I don\'t? What assumption am I making that might be wrong?'
      },
      {
        type: 'text',
        content: 'And when we can\'t resolve it through discussion, we run an experiment. The data doesn\'t care about seniority or who argued more convincingly. It just tells us what\'s true.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Further Reading'
      },
      {
        type: 'list',
        items: [
          'Teresa Torres - Continuous Discovery Habits',
          'Marty Cagan - Inspired & Empowered',
          'Eric Ries - The Lean Startup',
          'Rob Fitzpatrick - The Mom Test'
        ]
      },
    ],
    chatContext: {
      description: 'Article about handling disagreements through experimentation, referencing Teresa Torres methods and Steve Jobs on focus',
      suggestedQuestions: [
        'How do you handle strong disagreements?',
        'What\'s your favorite cheap experiment?',
        'How do you know when to run an experiment vs. just decide?',
      ],
      followUpQuestions: [
        'Tell me about a time an experiment proved you wrong',
        'How do you get buy-in for running experiments?',
        'What if the data is inconclusive?',
        'How do you balance speed vs. rigor?',
      ]
    }
  },
  {
    id: 'the-future-is-now',
    title: 'The Future is Now',
    description: 'AI has fundamentally changed how designers produce their work. This is my journey from Figma to shipping real code.',
    category: 'Article',
    year: '2025',
    featured: true,
    showGitHubActivity: true,
    companyId: 'enterpriseai',
    tags: ['AI', 'Design', 'Transformation', 'Essay'],
    content: [
      {
        type: 'heading',
        level: 2,
        content: 'The Shift'
      },
      {
        type: 'text',
        content: 'In early 2024, I was a traditional product designer. My tools were Figma, FigJam, and endless Slack messages to developers about pixel-perfect implementations. By 2025, I had become something else entirely—a one-person product team capable of designing, building, and shipping real software.'
      },
      {
        type: 'text',
        content: 'The GitHub activity chart above tells this story. Watch the progression from sparse contributions to daily commits. This isn\'t about working more hours—it\'s about AI multiplying what\'s possible in each hour.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'What Changed'
      },
      {
        type: 'text',
        content: 'Three things shifted fundamentally:'
      },
      {
        type: 'list',
        items: [
          'Prototypes became real software. No more "imagine this works" demos.',
          'Ideas could be tested within hours, not weeks.',
          'The gap between design and development collapsed.'
        ]
      },
      {
        type: 'heading',
        level: 2,
        content: 'The New Stack'
      },
      {
        type: 'text',
        content: 'My daily toolkit looks nothing like it did 18 months ago:'
      },
      {
        type: 'list',
        items: [
          'Claude for strategic thinking and code generation',
          'Cursor for rapid development with AI assistance',
          'Next.js + Tailwind for production-ready output',
          'Vercel for instant deployment'
        ]
      },
      {
        type: 'heading',
        level: 2,
        content: 'What I\'ve Built'
      },
      {
        type: 'text',
        content: 'Here are examples of what this transformation has enabled:'
      },
      {
        type: 'heading',
        level: 3,
        content: 'Enterprise RFP Response'
      },
      {
        type: 'text',
        content: 'Delivered a complete enterprise proposal—technical writing, interactive prototypes, and demos—as a one-person team. What typically requires a squad of specialists became a solo mission with AI augmentation.'
      },
      {
        type: 'heading',
        level: 3,
        content: 'ProductLite Prototyping'
      },
      {
        type: 'text',
        content: 'Built a methodology for creating "lite" versions of products. Real code, real data, real interactions—just without the complexity of production infrastructure. These prototypes win deals and validate ideas before full investment.'
      },
      {
        type: 'heading',
        level: 3,
        content: 'No-Code LLM Configurator'
      },
      {
        type: 'text',
        content: 'Designed and built a visual tool for business users to create AI workflows without writing code. The kind of feature that would have been a static mockup is now a working prototype.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'The Philosophy'
      },
      {
        type: 'text',
        content: 'This isn\'t about AI replacing designers. It\'s about designers who embrace AI becoming exponentially more capable. The role evolves from "person who makes mockups" to "person who ships solutions."'
      },
      {
        type: 'list',
        items: [
          'Shape Up over Scrum—bet on outcomes, not tickets',
          'Collaboration over handoff—work with engineers, not ahead of them',
          'Real over imagined—build the thing, don\'t just describe it',
          'Fast over perfect—ship and iterate'
        ]
      },
      {
        type: 'heading',
        level: 2,
        content: 'Explore Further'
      },
      {
        type: 'text',
        content: 'Dive deeper into specific projects to see this transformation in action:'
      },
    ],
    chatContext: {
      description: 'Article about how AI has transformed the design profession and my personal journey from Figma to shipping real code',
      suggestedQuestions: [
        'How did you start learning to code with AI?',
        'What was the hardest part of this transition?',
        'Is this the future for all designers?',
      ],
      followUpQuestions: [
        'Show me an example project',
        'What tools do you recommend starting with?',
        'How long did this transformation take?',
        'What skills are still essential?',
      ]
    }
  },
  {
    id: 'eai-settings',
    title: 'Two Levels of Settings Without Getting Lost',
    description: 'People couldn\'t set up the AI in their own apps. We grouped the parts into features, then fixed the confusion between workspace settings and app settings with two moves: swapped colours and a dialog.',
    category: 'Enterprise AI',
    year: '2026',
    heroImage: '/case-studies/eai-settings/hero.webp',
    heroSize: { width: 1600, height: 1000 },
    companyId: 'enterpriseai',
    tags: ['AI', 'Enterprise', 'Information Architecture', 'Navigation', 'Prototyping'],
    content: [
      { type: 'heading', level: 2, content: 'TLDR' },
      {
        type: 'list',
        items: [
          'People couldn\'t set up the AI in their own apps',
          'We grouped the parts into features that live in app settings',
          'Workspace settings and app settings looked the same, so we swapped the colours and made workspace settings a dialog',
          'All of it was designed and tested as working HTML prototypes, generated with AI',
        ],
      },

      { type: 'heading', level: 2, content: 'People couldn\'t set up the important parts' },
      { type: 'text', content: 'Workspace settings was a list of parts, organised the way the system was built:' },
      {
        type: 'list',
        items: [
          'Knowledge',
          'Documents',
          'Model profiles',
          'Prompt configuration',
          'Workflow templates',
          'Services',
        ],
      },
      { type: 'text', content: 'Nobody arrives wanting a model profile. They want a chatbot on their form.' },
      {
        type: 'component',
        componentId: 'recording-replay',
        props: { src: '/replays/eai-settings/before-parts.json' },
        caption: 'Before: settings organised by how the system is built',
      },

      { type: 'heading', level: 2, content: 'Group the parts by the job' },
      { type: 'text', content: 'Four features, named for what people ask for:' },
      {
        type: 'list',
        items: [
          'AI Chatbot',
          'AI Document Review',
          'AI Document Creation',
          'Document Checklist',
        ],
      },
      { type: 'text', content: 'Each one lives in the app\'s own settings, not in workspace settings.' },
      {
        type: 'component',
        componentId: 'recording-replay',
        props: { src: '/replays/eai-settings/features.json' },
        caption: 'After: four features, inside the app\'s own settings',
      },

      { type: 'heading', level: 2, content: 'Two sets of settings that looked the same' },
      { type: 'text', content: 'A feature is turned on in workspace settings and set up in app settings, so people move between the two. They looked alike:' },
      {
        type: 'list',
        items: [
          'The same sidebar, listing the same features',
          'The same page title beside it',
          'Closing workspace settings left you on the workspace home, not back in the app',
        ],
      },
      { type: 'text', content: 'Give someone a task and they lost track of which one they were in.' },
      {
        type: 'component',
        componentId: 'recording-replay',
        props: { src: '/replays/eai-settings/before-levels.json' },
        caption: 'Before: the same list and the same page in app settings and in workspace settings',
      },

      { type: 'heading', level: 2, content: 'Swap the colours' },
      {
        type: 'list',
        items: [
          'Workspace: grey sidebar, white page',
          'App: white sidebar, grey page, nested inside the workspace as a card',
          'The workspace name stays in the top bar, with the app\'s name beside it for switching apps',
        ],
      },
      { type: 'text', content: 'You can tell which level you\'re on before you read a word.' },
      {
        type: 'component',
        componentId: 'recording-replay',
        props: { src: '/replays/eai-settings/nested.json' },
        caption: 'After: into an app, across to another, and back out',
      },

      { type: 'heading', level: 2, content: 'Make workspace settings a dialog' },
      {
        type: 'list',
        items: [
          'It opens over whatever you\'re looking at',
          'Closing it only closes it',
          'You never left, so there\'s nothing to find your way back to',
        ],
      },
      {
        type: 'component',
        componentId: 'recording-replay',
        props: { src: '/replays/eai-settings/dialog.json' },
        caption: 'After: the same dialog over the workspace and over an app',
      },

      { type: 'heading', level: 2, content: 'Did it work?' },
      {
        type: 'list',
        items: [
          '5 of 5 people found the feature they were asked to add',
          '5 of 5 switched to the right app',
        ],
      },

      { type: 'heading', level: 2, content: 'What AI made possible' },
      { type: 'text', content: 'Every screen above is a working HTML prototype that I generated with AI coding agents. A few years ago this would have been a click-through mock-up.' },
      {
        type: 'list',
        items: [
          'State is real. Turn a feature on in workspace settings and it is on in the app. That jump is the thing we were testing, and a mock-up can\'t hold it',
          'Seeded tenancies. For each test, the workspace was filled with the apps, workflows and documents the task needed: a vending issue form, an identity verification app, and six documents to pick from, four of them decoys',
          'Fast to change. A problem found in one test was fixed and back in front of people three days later',
        ],
      },
    ],
    chatContext: {
      description: 'An Enterprise AI case study about the logic behind a settings redesign. Before, workspace settings was a list of parts organised the way the system was built (Knowledge, Documents, Model profiles, Prompt configuration, Workflow templates, Services), so people could not set up the important AI parts of their app. The parts were grouped into four features (AI Chatbot, AI Document Review, AI Document Creation, Document Checklist) that moved out of workspace settings into the app\'s own settings, where each is added to one of the app\'s workflows, with the raw parts kept under Advanced Settings. A feature is turned on in workspace settings and set up in app settings, so people move between the two, and they looked the same: both were a sidebar listing the same features beside a page with the same title, and closing workspace settings left you on the workspace home, not back in the app. Two changes fixed it. App settings became a card nested inside the workspace with inverted colours (the workspace has a grey sidebar and white page, the app has a white sidebar and grey page), with the workspace name and an app switcher in the top bar. Workspace settings became a dialog that opens over whatever page you are on and only closes itself. Everything was designed and tested as working HTML prototypes generated with AI coding agents, not click-through mock-ups: state is real (a feature turned on in workspace settings is on in the app), and each test ran on a seeded tenancy, a workspace pre-filled with the apps, workflows and documents the task needed (a vending issue form, an identity verification app, and six documents to choose from, four of them decoys). In unmoderated testing on Lyssna, 5 of 5 people found the feature and 5 of 5 switched apps in the first round. Completing setup was 1 of 5 in round one, then 3 of 6 for the chatbot and 5 of 6 for document review in round two after a Set up button was added that leads from the switch straight into the app.',
      suggestedQuestions: [
        'Why swap the colours?',
        'Why is workspace settings a dialog?',
        'What was wrong with the old settings?',
      ],
      followUpQuestions: [
        'How did you decide what counts as a feature?',
        'Why set features up on a workflow?',
        'How did AI help with this?',
      ],
    },
  },
  {
    id: 'add-document',
    title: 'Showing AI What to Look For',
    description: 'People setting up AI document review didn\'t know what a rule was. So I drew the document, lit up what each rule checks, and built a state machine to review every state with the team.',
    category: 'Enterprise AI',
    year: '2026',
    heroImage: '/case-studies/add-document/hero.webp',
    heroSize: { width: 2284, height: 1626 },
    companyId: 'enterpriseai',
    tags: ['AI', 'Enterprise', 'Prototyping', 'State Machines', 'Claude Code'],
    content: [
      { type: 'heading', level: 2, content: 'TLDR' },
      { type: 'text', content: 'Our platform lets people set up AI features themselves. One of them, AI Document Review, checks the documents people upload against rules you write. The setup asked for a name, a description and some rules, and people didn\'t know what any of those were for. I added a live preview that draws the document and lights up the part each rule checks. Then I built a state machine so the team could see, and argue about, every state the dialog can be in. It took 27 rounds of feedback with an AI coding agent to get one dialog right.' },

      { type: 'heading', level: 2, content: 'The problem' },
      { type: 'text', content: 'To set up AI Document Review, you add the kinds of document you expect, like a driver\'s license or a doctor\'s note. For each one you give a name, a description, and a list of rules: "Holder is 18 or over", "License hasn\'t expired". The AI reads every upload and checks it against those rules.' },
      { type: 'text', content: 'The form was a stacked list of text boxes. People stopped at it. What\'s the difference between a description and a rule? How specific should a rule be? Will the AI know where to find the date of birth? They were writing instructions for something they couldn\'t see.' },

      { type: 'heading', level: 2, content: 'Show the document' },
      { type: 'text', content: 'The fix was to stop describing the document and draw it. The dialog became two columns: the form on the left and a lo-fi sample of the document on the right. Type "Driver\'s license" and a license appears. Click into "Holder is 18 or over" and the date of birth lights up in purple, the colour we keep for what AI is looking at.' },
      { type: 'text', content: 'A rule stops being an abstract instruction. It becomes a place on a page. The description gets a Generate button, and suggested rules come from what the description mentions, so you can start from something.' },
      { type: 'text', content: 'Then a harder case came up. I added the rule "Company matches our insurers" to a certificate of insurance, and the sample had nothing to light up. Rather than outline the whole page, which read as "everything", a rule the sample can\'t show gets its own dashed field, labelled from the rule. It tells you the AI will go and find it on the real document.' },

      { type: 'heading', level: 2, content: 'A state machine to think in' },
      { type: 'text', content: 'Once the preview existed, the dialog had a lot of states. Three kinds of document. A description or not. No rules, a few, many, or twenty with some a paragraph long. A rule in focus, a rule the sample can\'t show, suggestions open, errors showing. A handful of screenshots couldn\'t cover that, and in reviews we kept asking "but what happens when…".' },
      { type: 'text', content: 'So I built a state machine: the real dialog, with each of those things as its own axis. Any document pairs with any set of rules. Every combination has its own URL, so in a review anyone can link the exact state they mean. Here it is, live. Pick options on the left, or play one of the demos.' },
      {
        type: 'component',
        componentId: 'demo-canvas',
        props: {
          src: '/case-studies/add-document/index.html',
          title: 'Add document state machine',
          modes: [
            { label: 'Explore' },
            { label: 'Feature demo', query: 'demo=1' },
            { label: 'State machine tour', query: 'demo=states' },
          ],
        },
        caption: 'The state machine, running the same HTML and CSS as the prototype',
      },

      { type: 'heading', level: 2, content: 'Twenty-seven rounds' },
      { type: 'text', content: 'An AI coding agent wrote every line of this. I logged every round of feedback I gave it and what changed. Most rounds weren\'t about structure. They were about taste: spacing, weight, wording, where a button sits.' },
      { type: 'text', content: 'The agent took a screenshot to check its work most rounds. Played back in order, they show the dialog finding its shape. Scrub through, or let it play.' },
      {
        type: 'component',
        componentId: 'iteration-timelapse',
        caption: 'Every frame is a screenshot the agent took while it worked',
      },
    ],
    chatContext: {
      description: 'Gareth designed the Add document dialog for AI Document Review at Enterprise AI. Users were confused about what a document name, description and rule were for, so he added a live lo-fi preview of the document that highlights the area each rule checks, in AI purple. Rules the sample cannot show get a dashed field labelled from the rule. He built a state machine with independent axes (mode, document, description, rules, focus, show) so the team could review every combination via shareable URLs. The whole dialog was built with an AI coding agent over 27 logged rounds of feedback, mostly about taste: spacing, weight, wording and placement.',
      suggestedQuestions: [
        'Why build a state machine instead of screens?',
        'How did the document preview help?',
        'What were the 27 rounds of feedback about?',
      ],
      followUpQuestions: [
        'What happens when a rule isn\'t on the sample?',
        'How do you give feedback to an AI coding agent?',
        'What did the agent get wrong?',
      ],
    },
  },
  {
    id: 'rfp',
    title: 'Utilising AI to Help Sales Win Deals',
    description: 'A state government tender and a three-person team. How I would have designed the response before AI, and how I actually did it.',
    category: 'Enterprise AI',
    year: '2025',
    heroImage: '/case-studies/rfp/sizzle-poster.jpg', // a still for cards elsewhere; the page plays the reel
    heroSize: { width: 2560, height: 1600 },
    // Titles say what each feature does in plain words; the notes narrate the clip, timed to it
    heroReel: [
      {
        src: '/replays/rfp/overview.json', from: 0.4, to: 7, rate: 1.1,
        title: 'A working product, not mock-ups',
        notes: [{ at: 0, text: 'Software councils use to assess building applications' }, { at: 4.3, text: 'Built for a state tender, and clickable end to end' }],
      },
      {
        src: '/replays/rfp/spot-rewrite.json', region: { x: 802, y: 117, width: 555, height: 336 }, from: 2.2, to: 16, rate: 1.75,
        title: 'Rough notes become a finished report',
        notes: [{ at: 0, text: 'An officer jots down rough notes' }, { at: 4.4, text: 'Rewrite puts them in the council\u2019s report style' }],
      },
      {
        src: '/replays/rfp/spot-ask.json', region: { x: 800, y: 91, width: 558, height: 718 }, from: 0.5, to: 13.4, rate: 1.55,
        title: 'Ask the application a question',
        notes: [{ at: 0, text: 'Ask anything about the application' }, { at: 3, text: 'Answers come from the applicant\u2019s own documents' }],
      },
      {
        src: '/replays/rfp/spot-suggest.json', region: { x: 201, y: 51, width: 1038, height: 798 }, from: 1.6, to: 14.2, rate: 1.45,
        title: 'Suggestions from the application, applied in one click',
        notes: [{ at: 0, text: 'Suggestions drawn from what the application says' }, { at: 2.9, text: 'One click puts each one into the assessment' }],
      },
      {
        // Opens on the whole screen, follows the cursor to the issue it ticks, then cuts to the
        // letter, where that issue is now the first condition
        src: '/replays/rfp/spot-rfi.json', region: { x: 216, y: 153, width: 1080, height: 644 }, from: 7, to: 12.4, rate: 1,
        title: 'Every reviewer\u2019s questions, in one letter',
        notes: [{ at: 0, text: 'Issues flagged by different officers' }, { at: 1.8, text: 'Tick one in' }, { at: 4, text: 'and it\u2019s written into the letter' }],
        camera: [
          { at: 1.6, region: { x: 912, y: 466, width: 372, height: 222 } }, // the issues, around the cursor
          // The letter's new line (its measured text box), centred: as wide as the view can be while
          // staying on the letter
          { at: 3.7, region: { x: 216.2, y: 163.6, width: 398, height: 237.2 }, mark: { x: 250, y: 274.5, width: 330.4, height: 15.3 } },
        ],
      },
      {
        src: '/replays/rfp/spot-scenario.json', region: { x: 44, y: 253, width: 960, height: 323 }, from: 0.9, to: 8.8, rate: 1.35,
        title: 'Switch the application. Every screen follows.',
        notes: [{ at: 0, text: 'Three cases from one set of data' }, { at: 2.8, text: 'Names, numbers and dates change on every screen' }],
      },
      {
        src: '/replays/rfp/spot-warsaw.json', region: { x: 171, y: 51, width: 1098, height: 798 }, from: 0.4, to: 9, rate: 1.1,
        title: 'Set up for Warsaw, down to the law it cites',
        notes: [{ at: 0, text: 'A second opportunity: the same product in Polish' }, { at: 3.4, text: 'Warsaw addresses, plot numbers and planning law' }],
      },
      {
        src: '/replays/rfp/workflow-determination.json', region: { x: 195, y: 43, width: 890, height: 714 }, from: 1.8, to: 13, rate: 1.9,
        title: 'The approval letter, drafted from the assessment',
        notes: [{ at: 0, text: 'The council\u2019s decision on the application' }, { at: 2.8, text: 'Written from the work already done on the case' }],
      },
      {
        hold: 5.5,
        title: 'A designer\u2019s judgement, built for real',
        sub: 'Three of us answered a state tender with a working product, against vendors with whole teams.',
      },
    ],
    tags: ['AI', 'Enterprise', 'Prototyping', 'Claude Code', 'RFP'],
    content: [
      { type: 'heading', level: 2, content: 'The short version' },
      { type: 'text', content: 'I was the only designer on a small startup\'s response to a state government tender, up against vendors with whole teams. Before AI, I would have answered it with Figma mock-ups and a lot of help. This time I built a working prototype with Claude Code, and we have since won $2 million worth of deals from this design. This is the difference, example by example.' },

      { type: 'heading', level: 2, content: 'The setup' },
      {
        type: 'list',
        items: [
          'A startup with a product built for small local councils',
          'A state-level tender, with requirements well beyond what that product handled',
          'Three of us on the response: me as the designer, a product manager, and the founder, who knew the RFP in depth',
          'Established enterprise vendors with large teams on the other side',
        ]
      },

      { type: 'heading', level: 2, content: 'ProductLite: the product before the product' },
      { type: 'text', content: 'The unusual part is what I built it on. The product the tender needed did not exist yet.' },
      {
        type: 'list',
        items: [
          'The product we did have was not at a design level we could put in front of customers, and it was slow to build on',
          'Figma could not do the complex workflows',
          'So I built ProductLite: a mocked-up version of the product, in code, in its own repo',
          'It became the source of truth for demos',
          'It became the reference for engineering too. They worked from it, not from tickets or other artefacts',
        ]
      },
      {
        type: 'component',
        componentId: 'recording-replay',
        props: {
          src: '/replays/rfp/overview.json',
          notes: [
            { at: 0, text: 'Every application, against the council\u2019s targets' },
            { at: 5.2, text: 'Open one and follow it through the workflow' },
            { at: 9.6, text: 'The assessment, with the assistant beside it' },
            { at: 12.5, text: 'Ask about the application' },
            { at: 16.8, text: 'Answered from the applicant\u2019s own documents' },
            { at: 19.2, text: 'Then the approval letter, drafted from the case' },
          ],
        },
        caption: 'The working prototype we answered with',
      },

      { type: 'heading', level: 2, content: 'Five things that changed' },
      { type: 'text', content: 'I started in Figma and hit its limits quickly. Each of these is something the RFP asked for that a mock-up couldn\'t do.' },

      // Each example leads with a spotlight: the one interaction that matters, either cropped out
      // of a recording or, for Rewrite and Ask, rebuilt in the page as a replay (components/replay).
      // The clip under it shows where it sits in the product. Scale and iteration are still to
      // come, so those two slots are pending: drop the file into public/case-studies/rfp and delete
      // `pending` and `brief`.
      { type: 'heading', level: 3, content: '1. Data that stays consistent' },
      {
        type: 'component',
        componentId: 'recording-replay',
        props: {
          src: '/replays/rfp/spot-scenario.json', region: { x: 44, y: 253, width: 960, height: 323 },
          notes: [{ at: 0, text: 'Three cases from one set of seed data' }, { at: 3.1, text: 'Pick one, and every detail follows' }],
        },
        caption: 'Three cases from one set of seed data',
      },
      {
        type: 'component',
        componentId: 'recording-replay',
        props: {
          src: '/replays/rfp/seed-data.json',
          notes: [
            { at: 0, text: 'A case, from the dashboard' },
            { at: 2.4, text: 'Its assessment: the same applicant, address and numbers' },
            { at: 12.2, text: 'Its request for information, too' },
            { at: 18.3, text: 'A second case, from the same seed data' },
            { at: 21.6, text: 'Every screen follows it' },
          ],
        },
        caption: 'In the app: the assessment and the letter follow whichever case is open',
      },
      {
        type: 'comparison',
        before: 'Names, case numbers, dates and statuses are typed into each screen. Change one and you update every screen it appears on by hand.',
        after: 'One set of seed data feeds every screen. A launchpad starts the prototype in any scenario, and the case numbers, even some of the workflow steps, change with it.',
      },

      { type: 'heading', level: 3, content: '2. AI features that really answer' },
      {
        type: 'component',
        componentId: 'rewrite-replay',
        caption: 'Rewrite: a live model turns rough notes into the council\'s report standard',
      },
      {
        type: 'component',
        componentId: 'ask-replay',
        caption: 'Ask: answers come from the applicant\'s own statement, not a script',
      },
      {
        type: 'component',
        componentId: 'recording-replay',
        props: {
          src: '/replays/rfp/llm-chat.json',
          notes: [
            { at: 0, text: 'The assistant sits beside the assessment' },
            { at: 4.9, text: 'Rough notes in a field' },
            { at: 11.2, text: 'Rewrite puts them in the council\u2019s report style' },
            { at: 18.4, text: 'Then a question about the application' },
            { at: 20.6, text: 'Answered from the applicant\u2019s statement' },
          ],
        },
        caption: 'In the app: the assistant sits beside the assessment form, and edits the field you are on',
      },
      {
        type: 'comparison',
        before: 'A linear click-through with replies written in advance.',
        after: 'A real LLM connected to the prototype. It rewrites your rough bullet points, live, into the standard that council writes them in, and answers your own questions about a document in context.',
      },

      { type: 'heading', level: 3, content: '3. From council scale to state scale' },
      {
        type: 'video',
        src: '/case-studies/rfp/scale.mp4',
        aspectRatio: '16/10',
        alt: 'One council, then the state, then Poland',
        caption: 'One product, three clients: a council, the state and Poland, each with its own seed data',
        brief: 'Start on a single council, switch to the state view, and show regions, roles and reporting rolling up.',
        // The client sweep (prototypes/client-sweep): kept pending, so it shows on the dev server only
        pending: true,
      },
      {
        type: 'comparison',
        before: 'Reskin the existing screens and leave the structure underneath alone.',
        after: 'Restructured the data hierarchy, user roles and reporting in the prototype itself, without starting from scratch.',
      },

      { type: 'heading', level: 3, content: '4. Requirements that keep moving' },
      {
        type: 'video',
        src: '/case-studies/rfp/iteration.mp4',
        aspectRatio: '16/10',
        alt: 'A requirement lands, the prototype changes',
        caption: 'A requirement change, across the whole prototype',
        brief: 'Describe a new field to Claude Code, then cut to it on the form, in the list and in the report.',
        pending: true,
      },
      {
        type: 'comparison',
        before: 'New fields, workflows and compliance rules surface every week, and each one cascades through dozens of mock-ups.',
        after: 'I describe the change to Claude Code and it is across the prototype in minutes.',
      },

      { type: 'heading', level: 3, content: '5. Workflows that end somewhere real' },
      {
        type: 'component',
        componentId: 'recording-replay',
        props: {
          src: '/replays/rfp/spot-rfi.json', region: { x: 216, y: 153, width: 1080, height: 644 },
          notes: [
            { at: 0, text: 'Issues raised by different officers' },
            { at: 3.5, text: 'Tick one out, and the letter drops it' },
            { at: 10, text: 'Tick it back in, and it returns' },
          ],
        },
        caption: 'Issues raised by different officers, ticked in or out, and the letter follows',
      },
      {
        type: 'component',
        componentId: 'recording-replay',
        props: {
          src: '/replays/rfp/workflow-rfi.json',
          notes: [
            { at: 0, text: 'The case, part way through its assessment' },
            { at: 3.1, text: 'Every issue raised so far, in one letter' },
            { at: 8.2, text: 'Leave one out, and the letter redrafts' },
            { at: 10.9, text: 'Issues from forms and referrals, too' },
            { at: 18.5, text: 'Sent to the applicant' },
          ],
        },
        caption: 'In the app: one path ends in a request for information, compiled from every issue flagged along the way',
      },
      {
        type: 'component',
        componentId: 'recording-replay',
        props: {
          src: '/replays/rfp/workflow-determination.json',
          notes: [
            { at: 0, text: 'The case, ready for a decision' },
            { at: 3.3, text: 'The approval letter, written from the work already done' },
            { at: 7.2, text: 'Its conditions, to the council\u2019s standard' },
            { at: 18.8, text: 'Downloaded, and the case is complete' },
          ],
        },
        caption: 'Another ends in a determination letter, written to the council\'s standard from the work already done',
      },
      {
        type: 'comparison',
        before: 'Held to one narrow happy path. Every click is wired by hand, and the result at the end is a screen drawn in advance.',
        after: 'Run it as a live demo and take any path. The prototype collects each choice along the way, then produces a real request for information or a real determination from that case\'s data and story.',
      },

      { type: 'heading', level: 2, content: 'What it would have taken' },
      {
        type: 'comparison',
        beforeLabel: 'Without AI tools',
        afterLabel: 'With AI tools',
        before: [
          '3 to 5 designers for mock-ups of every required screen',
          'Solution architects to document feasibility',
          'Engineers to build any interactive demo',
          'Weeks of coordination between design, engineering and proposal writing',
          'Static deliverables nobody can explore',
        ],
        after: [
          'One designer with Claude Code',
          'The founder for RFP expertise',
          'Days instead of weeks for a major feature',
          'A prototype stakeholders can use, changed the same day',
        ],
      },

      { type: 'heading', level: 2, content: 'What happened next' },
      {
        type: 'list',
        items: [
          'We have since won $2 million worth of deals from this design.',
          'The prototype outlived the tender. It is still referenced and iterated on today.',
          'Engineering kept building on it, instead of receiving a hand-off and filing it away.',
          'I could design faster than engineering could build, without being held to the existing technical limits.',
        ]
      },

      { type: 'heading', level: 2, content: 'Tools' },
      {
        type: 'list',
        items: [
          'Claude Code for building the prototype',
          'Next.js, React and Tailwind CSS',
          'An LLM API for the live chat',
          'Git branches for prototype variants',
          'Vercel so stakeholders could open it',
        ]
      },
    ],
    chatContext: {
      description: 'Case study contrasting how a designer would have answered a government RFP before AI with how Gareth actually did it: as the sole designer at a small startup, building a working code prototype with Claude Code instead of Figma mock-ups, competing against large organizations for a state-level tender',
      suggestedQuestions: [
        'How did you approach this RFP differently?',
        'What couldn\'t you do in Figma that code solved?',
        'How long did the prototype take to build?',
      ],
      followUpQuestions: [
        'What was the outcome of the tender?',
        'Is the prototype still being used?',
        'How did the engineers react to your code prototype?',
        'What would you do differently next time?',
      ]
    }
  },
  {
    id: 'html-brand-website',
    title: 'A Website Built from an HTML Brand',
    description: 'A marketing site in 2026: one tagline, ten wild variations, the brand as files an agent reads, and two rounds of testing whether the message landed.',
    category: 'Brand & Web',
    year: '2026',
    // The hero is a replay of remix 24 (V2, the EAI builder inside the page) from the EAI
    // prototypes repo, played top to bottom (.context/replay-tools/clips/website). A copy of that page runs live further down, from
    // public/case-studies/html-brand-website/site, with its study tracker stubbed out. The brand kit beside it is brand_atomic_system/ from the same repo, opened
    // in a Finder prototype (finder/index.html); brand-book/ is the human PDF as page images.
    heroImage: '/case-studies/html-brand-website/site-hero.webp',
    heroSize: { width: 1600, height: 1000 },
    heroReplay: '/replays/website/site.json',
    tags: ['AI', 'Brand', 'Website', 'HTML'],
    content: [
      { type: 'heading', level: 2, content: 'The short version' },
      {
        type: 'list',
        items: [
          'A marketing site in 2026: I wrote the inputs, and agents built the outputs',
          'One tagline became a working prototype. Opus 5.5 turned it into ten more, each crazier than the last',
          'I kept the best idea from a few, put the page in the brand, and tested whether people could say the message back',
          'The brand book went into HTML too, the site was rebuilt in it, and the second test read better than the first',
          'The site at the top is that version, running. Click in and type an app idea',
        ],
      },
      { type: 'heading', level: 2, content: 'Inputs, not outputs' },
      { type: 'text', content: 'Emmett Shine of Little Plains calls it input-based outcomes. People do the thinking at the start and the judgement at the end, and agents fill in the middle. So the brand stops being a PDF you read and becomes files an agent builds from: the same brand in two formats.' },
      {
        type: 'component',
        componentId: 'brand-book',
        props: {
          finder: '/case-studies/html-brand-website/finder/index.html',
          cover: '/case-studies/html-brand-website/brand-book/01.webp',
          pages: 54,
          files: 24,
        },
      },
      { type: 'text', content: 'The folder has its own test for when it is done: the page that comes back needs no brand corrections, only a magic trick. That last file, magic_trick.md, holds the one original idea the kit can’t produce on its own. A person has to write it.' },
      { type: 'heading', level: 2, content: 'A prototype from one line' },
      { type: 'text', content: 'The first input was a tagline: “Build once. Sell to many.” It became a working page the same day. A four-step app gets built for Nike, then re-skinned for any client you name, with their logo and colours looked up live, and a QR code puts it on your phone.' },
      {
        type: 'component',
        componentId: 'recording-replay',
        // The builder alone, cropped from the page at f6834d3
        props: { src: '/replays/website/first-prototype.json', region: { x: 128, y: 10, width: 1184, height: 726 } },
        caption: 'The first prototype, 21 September: built for Nike, then re-skinned for Apple and CommBank',
      },
      { type: 'heading', level: 2, content: 'Ten versions, each crazier than the last' },
      { type: 'text', content: 'The day Opus 5.5 came out, I asked it for ten versions of the page, each louder than the one before. The hub that holds them is titled “Same story. Ten levels louder.” One rule held across all of them: every app is still exactly four steps.' },
      {
        type: 'component',
        componentId: 'image-grid',
        props: {
          columns: 5,
          items: [
            { src: '/case-studies/html-brand-website/remixes/01.webp', live: '/case-studies/html-brand-website/site/sell-to-many/remix/01-refined/index.html', title: 'Refined', note: 'The next thing to ship' },
            { src: '/case-studies/html-brand-website/remixes/02.webp', live: '/case-studies/html-brand-website/site/sell-to-many/remix/02-night/index.html', title: 'Night', note: 'A beam repaints the app' },
            { src: '/case-studies/html-brand-website/remixes/03.webp', live: '/case-studies/html-brand-website/site/sell-to-many/remix/03-multiplier/index.html', title: 'Multiplier', note: 'The maths as a spectacle' },
            { src: '/case-studies/html-brand-website/remixes/04.webp', live: '/case-studies/html-brand-website/site/sell-to-many/remix/04-shapeshifter/index.html', title: 'Shapeshifter', note: 'The site is the demo' },
            { src: '/case-studies/html-brand-website/remixes/05.webp', live: '/case-studies/html-brand-website/site/sell-to-many/remix/05-factory/index.html', title: 'Factory', note: 'Full 3D brand presses' },
            { src: '/case-studies/html-brand-website/remixes/07.webp', live: '/case-studies/html-brand-website/site/sell-to-many/remix/07-split/index.html', title: 'Split brain', note: 'Maker and client, side by side' },
            { src: '/case-studies/html-brand-website/remixes/08.webp', live: '/case-studies/html-brand-website/site/sell-to-many/remix/08-infinite/index.html', title: 'Infinite zoom', note: 'Scrolling is zooming' },
            { src: '/case-studies/html-brand-website/remixes/09.webp', live: '/case-studies/html-brand-website/site/sell-to-many/remix/09-desktop/index.html', title: 'EAI OS', note: 'The site is an operating system' },
            { src: '/case-studies/html-brand-website/remixes/10.webp', live: '/case-studies/html-brand-website/site/sell-to-many/remix/10-liquid/index.html', title: 'Liquid brand', note: 'Two liquids that never mix' },
            { src: '/case-studies/html-brand-website/remixes/11.webp', live: '/case-studies/html-brand-website/site/sell-to-many/remix/11-tycoon/index.html', title: 'Tycoon', note: 'The pitch as a game' },
          ],
        },
        caption: 'Two rounds of five, 23 September. Heat rises left to right. Click any of them to use it',
      },
      { type: 'heading', level: 2, content: 'Inspired by a few' },
      { type: 'text', content: 'Most were too much to ship, which was the point. A few had one idea worth keeping.' },
      {
        type: 'component',
        componentId: 'image-grid',
        props: {
          columns: 4,
          items: [
            { src: '/case-studies/html-brand-website/remixes/01.webp', live: '/case-studies/html-brand-website/site/sell-to-many/remix/01-refined/index.html', title: 'Refined', note: 'The calm layout' },
            { src: '/case-studies/html-brand-website/remixes/03.webp', live: '/case-studies/html-brand-website/site/sell-to-many/remix/03-multiplier/index.html', title: 'Multiplier', note: 'A calculator for what one build earns' },
            { src: '/case-studies/html-brand-website/remixes/04.webp', live: '/case-studies/html-brand-website/site/sell-to-many/remix/04-shapeshifter/index.html', title: 'Shapeshifter', note: 'The house style' },
            { src: '/case-studies/html-brand-website/remixes/12.webp', live: '/case-studies/html-brand-website/site/sell-to-many/remix/12-intro/index.html', title: 'Shell intro', note: 'The prompt box comes first' },
          ],
        },
      },
      { type: 'text', content: 'Those ideas went into one page. From then on every version was that same page in a different style, so the content couldn’t drift between them.' },
      { type: 'heading', level: 2, content: 'Rebrand it, then test it' },
      { type: 'text', content: 'I put the page in Enterprise AI’s navy and cyan, tidied it, and showed it to five people on Lyssna. They looked at the top of the page, scrolled the rest, then told us from memory what it said.' },
      {
        type: 'component',
        componentId: 'recording-replay',
        props: { src: '/replays/website/round-1.json' },
        caption: 'Round 1: the Shapeshifter style in Enterprise AI cyan, top to bottom',
        live: '/case-studies/html-brand-website/site/sell-to-many/remix/13-chat-first/index.html?theme=shape&ss=cyan&layout=mvp',
      },
      {
        type: 'list',
        items: [
          'Everyone got “an AI tool that builds apps”',
          'Nobody fully got the offer: build once, in the client’s brand, sell to many',
          '“Enterprise AI builds it” read as a service: “an outsourced way”',
          'The demo’s Nike campaign app got taken for the product',
        ],
      },
      { type: 'heading', level: 2, content: 'The brand book, in HTML' },
      { type: 'text', content: 'The brand book was moving too. With Opus, I redrew its marketing pages in HTML at real pixel sizes, in the style we settled on: a bright grey ground, white panels, navy type and marks, and cyan for the headline underline and nothing else. That went back into the next version of the book.' },
      {
        type: 'component',
        componentId: 'image-grid',
        props: {
          columns: 2,
          fit: 'natural',
          items: [
            { src: '/case-studies/html-brand-website/book-ads.webp', title: 'The brand book', note: 'Page 46, the paid display ads', width: 1464, height: 784 },
            { src: '/case-studies/html-brand-website/html-ads.webp', title: 'Redrawn in HTML', note: 'Bright grey, navy marks, cyan underline only', width: 1320, height: 644 },
          ],
        },
      },
      { type: 'heading', level: 2, content: 'The site, in the new brand' },
      { type: 'text', content: 'Then the site was rebuilt in it, with round 1’s fixes: Gofer says what it is, AI features say what they’re for, and the CLI section says who it’s for. That’s the page in the reel at the top, and here it is running.' },
      {
        type: 'component',
        componentId: 'demo-canvas',
        props: {
          src: '/case-studies/html-brand-website/site/index.html',
          title: 'The Enterprise AI site, running',
          width: 1280,
          height: 800,
          passive: true,
          modes: [{ label: 'Start again' }],
        },
        caption: 'This is the page, not a picture of it. Click in, type an app idea, then name the next client',
      },
      { type: 'heading', level: 2, content: 'Did the message land?' },
      { type: 'text', content: 'Same test, seven new people, on the rebuilt page.' },
      {
        type: 'table',
        headers: ['', 'Round 1', 'Round 2'],
        rows: [
          ['Testers', '5', '7'],
          ['Got the offer, fully or partly', '2', '5'],
          ['Explained Gofer', '0', '4'],
          ['Explained the CLI section', '0', '3'],
          ['Said who it’s for', '2', '0'],
          ['Median interest, out of 5', '3', '4'],
        ],
        highlight: 4,
        caption: 'Scored against the message we meant, from what people said and wrote',
      },
      { type: 'text', content: 'Better where it mattered. People who scrolled could now explain selling the same app to the next client: it “can be reused multiple times via customizations tailor-made for each client”. But nobody in round 2 said who it’s for. That’s the next input to fix: put the buyer in the headline.' },
      {
        type: 'comparison',
        before: ['A brand PDF, read and rebuilt by hand', 'One homepage design, argued over in review', 'Copy judged by opinion'],
        after: ['The brand as files an agent builds from', 'Ten variations in a day, and the best ideas kept', 'Copy judged by whether people can say it back'],
      },
    ],
    chatContext: {
      description: 'Case study about making the Enterprise AI marketing site in 2026 with input-based outcomes (Emmett Shine, Little Plains, "The HTML Brand"): people do the thinking at the start and the judgement at the end, agents fill the middle. Beats: a first prototype from the tagline "Build once. Sell to many." (21 Sep 2026); Opus 5.5 asked for ten versions each crazier than the last (23 Sep: Refined, Night, Multiplier, Shapeshifter, Factory, Split brain, Infinite zoom, EAI OS, Liquid brand, Tycoon); ideas kept from Refined, Multiplier, Shapeshifter and the shell intro; the page put in EAI navy and cyan and message-tested with 5 Lyssna testers (everyone got "AI app builder", nobody fully got build once / client\'s brand / sell to many, "Enterprise AI builds it" read as a service, the Nike demo app was taken for the product); the brand book\'s marketing pages redrawn in HTML with Opus (bright grey ground, navy marks, cyan underline only), fed back into the book; the site rebuilt in the new brand (remix 24, V2, the EAI builder inside the page, live in the hero); round 2 with 7 testers: offer understood fully or partly 5 of 7 (was 2 of 5), Gofer explained 4 of 7 (was 0), CLI 3 of 7 (was 0), but nobody said who it is for (agencies, consultants and builders), so the next fix is the buyer in the headline. The brand also exists as an agent kit, brand_atomic_system/ (verbal Markdown and YAML, visual CSS and JSON tokens, magic_trick.md), beside a 54-page PDF brand book.',
      suggestedQuestions: [
        'What is an HTML brand?',
        'Why ask for ten crazier versions?',
        'What did the user tests change?',
      ],
      followUpQuestions: [
        'What is the magic trick file for?',
        'What would you fix next?',
      ]
    }
  },
  {
    id: 'productlite',
    title: 'ProductLite',
    description: 'Real code prototyping that enables rapid experimentation, user testing, and production-ready output.',
    category: 'Prototyping',
    year: '2025',
    tags: ['React', 'Prototyping', 'User Testing', 'AI'],
    content: [
      {
        type: 'heading',
        level: 2,
        content: 'Beyond Figma'
      },
      {
        type: 'text',
        content: 'Figma prototypes are great for static flows, but they can\'t capture real interactions, data states, or edge cases. ProductLite is my approach to building real code prototypes that can be tested with actual users.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'The Stack'
      },
      {
        type: 'list',
        items: [
          'Next.js for rapid development',
          'Tailwind for consistent styling',
          'Framer Motion for animations',
          'Claude for code generation and iteration'
        ]
      },
      // Add your media here
    ],
    chatContext: {
      description: 'Case study about building real code prototypes for rapid experimentation and user testing',
      suggestedQuestions: [
        'Why code instead of Figma?',
        'How fast can you prototype?',
        'Can prototypes become production code?',
      ],
      followUpQuestions: [
        'What\'s your testing process?',
        'How do you handle design handoff?',
        'What tools do you use?',
      ]
    }
  },
  {
    id: 'configurator',
    title: 'Testing Whether It Works, Not Just How It Looks',
    description: 'Configurator turns a description of how work gets done into a working app. I prototyped it on live models, so I could test feasibility and viability along with usability.',
    category: 'No-Code AI',
    year: '2025–26',
    companyId: 'enterpriseai',
    tags: ['AI', 'No-Code', 'Prototyping', 'LLM', 'Claude Code'],
    content: [
      {
        type: 'component',
        componentId: 'recording-replay',
        props: { src: '/replays/configurator/overview.json' },
        caption: 'A description of today\'s process becomes a four-step app, on live models',
      },
      { type: 'heading', level: 2, content: 'The short version' },
      { type: 'text', content: 'Configurator is a no-code builder: describe how a job gets done today and get a working app. A Figma mock-up could tell me if people wanted it and could use it. It could not tell me if it would work. So I built the prototype in code with Claude Code and connected it to real models, and tested desirability, usability, feasibility and viability together.' },

      { type: 'heading', level: 2, content: 'The setup' },
      {
        type: 'list',
        items: [
          'The idea: a business user describes a process and gets an app, with no code',
          'The risk: every part of it depends on what a model can really do',
          'A mock-up fakes the model\'s answers, so it hides that risk',
          'Two generations of prototype: the first Configurator in late 2025, then a smart blocks version in 2026',
          'I am a designer, not an engineer. I could still use the real technology to see if the idea felt right',
        ]
      },

      { type: 'heading', level: 2, content: 'Seven things a mock-up couldn\'t test' },
      { type: 'text', content: 'Each one is a question about the idea, answered by running it.' },

      { type: 'heading', level: 3, content: '1. Can it understand a business?' },
      {
        type: 'component',
        componentId: 'recording-replay',
        props: { src: '/replays/configurator/process-card.json' },
        caption: 'A messy description in. Goal, who and outcome back, from a live model',
      },
      {
        type: 'comparison',
        before: 'A card with wording I wrote myself. It always reads well, because I wrote it.',
        after: 'A live model reads the description, or an attached procedure, and writes the goal, the audience and the outcome. The person confirms it or corrects it before anything is built.',
      },

      { type: 'heading', level: 3, content: '2. Can it make the process simpler?' },
      {
        type: 'component',
        componentId: 'recording-replay',
        props: { src: '/replays/configurator/four-steps.json' },
        caption: 'Seven steps today, mapped onto four',
      },
      {
        type: 'comparison',
        before: 'A tidy "after" flow, drawn by hand for one example process.',
        after: 'The model maps every step of today\'s process onto four, says which ones each new step replaces, and flags what it left out. Type in a different process and see if it still holds.',
      },

      { type: 'heading', level: 3, content: '3. Which model is good enough?' },
      {
        type: 'component',
        componentId: 'recording-replay',
        props: { src: '/replays/configurator/models.json' },
        caption: 'The first version: a flag swaps the model behind every call',
      },
      {
        type: 'comparison',
        before: 'Not a question a mock-up can ask.',
        after: 'A flag switches the model behind every call. Timing a four-step app on each: about 6 seconds on GPT-4.1, 21 on GPT-5 mini. Newer was slower, and too slow when someone is watching a spinner.',
      },

      { type: 'heading', level: 3, content: '4. What did it actually ask the model?' },
      {
        type: 'component',
        componentId: 'recording-replay',
        props: { src: '/replays/configurator/show-prompt.json' },
        caption: 'Show prompt: read the request, change it, run it again',
      },
      {
        type: 'component',
        componentId: 'recording-replay',
        props: { src: '/replays/configurator/real-data.json' },
        caption: 'The first version had it too: real output, and the prompt behind it',
      },
      {
        type: 'comparison',
        before: 'The prompt lives in a document, apart from the design. Nobody sees what a change to it does.',
        after: 'Every AI output has a Show prompt button: the system prompt, the user prompt, the raw response, the model, the time and the tokens. Edit the prompt, run it again, and the screen updates. A demo mode hides it all for stakeholders.',
      },

      { type: 'heading', level: 3, content: '5. Structure, not code' },
      {
        type: 'component',
        componentId: 'recording-replay',
        props: { src: '/replays/configurator/edit.json' },
        caption: 'Ask for a change. The settings change, and the app follows',
      },
      {
        type: 'comparison',
        before: 'Every generated screen is drawn by hand, one state at a time.',
        after: 'The model never writes code. It returns a small piece of JSON, and blocks that are already built draw the app from it. Nothing is generated to build or debug, a chat message changes the app in place, and a malformed answer is repaired before it reaches the screen.',
      },

      { type: 'heading', level: 3, content: '6. Their brand, from one name' },
      {
        type: 'component',
        componentId: 'recording-replay',
        props: { src: '/replays/configurator/brand.json' },
        caption: 'One app, three clients. Each in its own logo, colours and tone of voice',
      },
      {
        type: 'comparison',
        before: 'One mock-up per brand, recoloured by hand.',
        after: 'Type a company name. The prototype reads the logo, colours and tone of voice from the public site, and the app is in that brand. Add the next client and it is in theirs.',
      },

      { type: 'heading', level: 3, content: '7. On a real phone' },
      {
        type: 'component',
        componentId: 'recording-replay',
        props: { src: '/replays/configurator/qr.json' },
        caption: 'A private link and a QR code, straight from the builder',
      },
      {
        type: 'comparison',
        before: 'A phone-sized frame on a desktop screen.',
        after: 'A QR code opens the generated app on the phone in your hand, before anything is published.',
      },

      { type: 'heading', level: 2, content: 'Where it led: select, don\'t generate' },
      { type: 'text', content: 'Running it on real models showed the weak points. Generating a whole app took seconds, and the model\'s choice of blocks was the part that went wrong. So the idea changed.' },
      {
        type: 'component',
        componentId: 'recording-replay',
        props: { src: '/replays/configurator/jev-match.json' },
        caption: 'Jev picks from 20 templates and says how sure it is',
      },
      {
        type: 'list',
        items: [
          'Every app is four steps, one smart block each: Form, Upload, Compose or Approval',
          'That turns a generation problem into a selection problem',
          'A classifier, Jev, makes the selections. It answers typed questions with probabilities, in a fraction of a second',
          'It checks a described process against 20 templates. A clear match is offered, and a close call is shown as a close call',
          'When it isn\'t sure it says so, names the runner-up, and leaves the call to the person',
          'The language model still writes the words',
        ]
      },

      { type: 'heading', level: 2, content: 'What running it showed' },
      {
        type: 'list',
        items: [
          'Newer models were slower for this job',
          'Letting the model choose the blocks was the weak part, until rules and a classifier took that over',
          'Without connections to other systems, an app can only go so far. The prototype now says what it left out and why',
          'A writing step invents details unless its rules are firm',
        ]
      },

      { type: 'heading', level: 2, content: 'What each one tests' },
      {
        type: 'comparison',
        beforeLabel: 'In Figma',
        afterLabel: 'In code, with AI',
        before: [
          'Whether people want it and can use it',
          'Model answers written by the designer',
          'One happy path per mock-up',
          'Feasibility left for engineering to find out later',
          'Speed and accuracy unknown until it is built',
        ],
        after: [
          'Whether it works, too',
          'Real answers from real models, good and bad',
          'Any process and any company, typed in on the spot',
          'Feasibility found while designing, not after',
          'Model speed measured, then designed around',
        ],
      },

      { type: 'heading', level: 2, content: 'Tools' },
      {
        type: 'list',
        items: [
          'Claude Code for building both prototypes',
          'React, Vite and Tailwind CSS for the first version; plain HTML and JavaScript for the second',
          'Azure OpenAI for the language models',
          'TypeSafe\'s Jev for classification',
          'Feature flags and URL settings to switch models and modes',
        ]
      },
    ],
    chatContext: {
      description: 'Case study about Configurator, a no-code builder at Enterprise AI that turns a description of a business process into a working four-step app. Gareth prototyped it in code with Claude Code on live language models, in two generations (the first Configurator in late 2025, then a smart blocks version in 2026), so he could test feasibility and viability as well as desirability and usability: whether a model can understand a business, simplify a process, which model is fast enough, what the prompts say, JSON-driven blocks instead of generated code, branding read from a company\'s site, a QR preview on a phone, and finally a classifier (Jev) that selects from templates instead of generating',
      suggestedQuestions: [
        'What could you test that a Figma mock-up couldn\'t?',
        'Why select instead of generate?',
        'What did running it on real models show?',
      ],
      followUpQuestions: [
        'What is a smart block?',
        'How did you compare models?',
        'What does the Show prompt button do?',
        'How does the branding work?',
      ]
    }
  },
  {
    id: 'llm-features',
    title: 'Things I Built with LLMs',
    description: 'Feature Flags, LLM Chat, Dynamic Workflows—features that would be impossible in Figma, now real.',
    category: 'AI Development',
    year: '2025',
    tags: ['LLM', 'Features', 'React', 'AI'],
    content: [
      {
        type: 'heading',
        level: 2,
        content: 'From Mockup to Real'
      },
      {
        type: 'text',
        content: 'These are small features I\'ve built that demonstrate the shift from designing interfaces to building actual functionality. Each would have been a static mockup in the old world.'
      },
      {
        type: 'heading',
        level: 3,
        content: 'Feature Flags'
      },
      {
        type: 'text',
        content: 'A complete feature flag system with targeting rules, percentage rollouts, and real-time updates.'
      },
      {
        type: 'heading',
        level: 3,
        content: 'LLM Chat'
      },
      {
        type: 'text',
        content: 'The chat interface on this very site—contextual AI that knows about each page.'
      },
      {
        type: 'heading',
        level: 3,
        content: 'Dynamic Workflows'
      },
      {
        type: 'text',
        content: 'Drag-and-drop workflow builders with real execution, not just visual mockups.'
      },
    ],
    chatContext: {
      description: 'Collection of small features built with AI that would be impossible to prototype in Figma',
      suggestedQuestions: [
        'Which feature was hardest to build?',
        'How long did these take?',
        'What\'s your process for building features?',
      ],
      followUpQuestions: [
        'Can you show me a demo?',
        'What tools did you use?',
        'Are these production-ready?',
      ]
    }
  },
  // --- Placeholder case studies ---
  {
    id: 'daisy-assist',
    title: 'Daisy Assist',
    description: 'AI-powered assistance tool for enterprise workflows.',
    category: 'Enterprise AI',
    year: '2025',
    companyId: 'enterpriseai',
    tags: ['AI', 'Enterprise', 'LLM'],
    content: [
      { type: 'heading', level: 2, content: 'Coming Soon' },
      { type: 'text', content: 'This case study is currently being written. Check back soon.' },
    ],
    chatContext: {
      description: 'Daisy Assist - an AI-powered assistance tool built at EnterpriseAI',
      suggestedQuestions: ['What is Daisy Assist?', 'What problem does it solve?'],
      followUpQuestions: ['How does it use LLMs?', 'Who are the users?'],
    },
  },
  {
    id: 'daisy-assess',
    title: 'Daisy Assess',
    description: 'AI-driven assessment and evaluation platform for enterprise.',
    category: 'Enterprise AI',
    year: '2025',
    companyId: 'enterpriseai',
    tags: ['AI', 'Enterprise', 'Assessment'],
    content: [
      { type: 'heading', level: 2, content: 'Coming Soon' },
      { type: 'text', content: 'This case study is currently being written. Check back soon.' },
    ],
    chatContext: {
      description: 'Daisy Assess - an AI-driven assessment platform built at EnterpriseAI',
      suggestedQuestions: ['What is Daisy Assess?', 'How does assessment work?'],
      followUpQuestions: ['What makes it different?', 'How accurate is it?'],
    },
  },
  {
    id: 'seek-case-study-1',
    title: 'The MVP Missed. So We Fixed the Funnel.',
    description: 'We shipped a courses module on SEEK\'s Career Advice pages and the numbers came back short. Three small fixes, one for each leak in the funnel, took conversion from 9% to 20%.',
    category: 'Product Design',
    year: '2024',
    heroImage: '/case-studies/seek-learning/hero.webp',
    heroSize: { width: 2000, height: 1125 },
    heroFrame: 'device',
    companyId: 'seek',
    tags: ['Product Design', 'Experimentation', 'Conversion', 'B2C'],
    content: [
      { type: 'heading', level: 2, content: 'TLDR' },
      { type: 'text', content: 'At SEEK my team was asked to get more candidates connecting with education providers from Career Advice, the pages that describe a role: what it pays, how fast it\'s growing, how to become one. About three months in we shipped an MVP, a module of courses on the role page. It underperformed. Instead of redesigning it, we mapped the funnel, found three places people were dropping out, wrote down one assumption for each, and shipped a small fix for each. Conversion went from 9% to 20% against a goal of 12%. Paid connections rose 34% against a goal of 10 to 15%.' },
      { type: 'text', content: 'This piece starts at the release. The discovery that led to the MVP is a story for another day.' },

      { type: 'heading', level: 2, content: 'The release' },
      { type: 'text', content: 'The MVP was a module on the role page. On the Software Developer page it was called "Software developer courses with in-demand skills". Courses were grouped into tabs by qualification: undergraduate, VET, short courses, postgraduate. Each course was a card. Pick a card, read the course information, then enquire with the provider or follow the link to their site. That last step, a lead or a link out, is the paid connection we were measured on.' },
      {
        type: 'video',
        src: '/case-studies/seek-learning/mvp.mp4',
        alt: 'A recording of the MVP on a phone, tapping through the category tabs',
        caption: 'The MVP: one category of courses at a time',
        aspectRatio: '3/2',
        frame: 'phone',
      },
      { type: 'text', content: 'We released it bare on purpose. We wanted it live quickly, and a raw first version gave us a baseline to measure every improvement against.' },
      { type: 'text', content: 'I was the lead designer in a team of seven, with a lead product manager, a lead developer, a senior data scientist, a business analyst, a content designer and a software engineer.' },

      { type: 'heading', level: 2, content: 'Uh-oh' },
      { type: 'text', content: 'The numbers came back short of the target. The tempting move was to go back to the drawing board. We went to the data instead.' },
      { type: 'text', content: 'We laid the journey out as a funnel with five stages, from seeing the module to making a connection, and looked at where people were leaving. Three stages were leaking. For each one we wrote down a single assumption about why, and planned one small fix aimed at that stage.' },
      {
        type: 'component',
        componentId: 'funnel-diagram',
        props: {
          title: 'MVP release',
          stages: [
            { label: 'Impressions', highlight: false },
            { label: 'Find the right course (tabs)', highlight: true, assumption: 'Too much friction to find a course' },
            { label: 'Select a course', highlight: true, assumption: 'Missing design details' },
            { label: 'Course information', highlight: false },
            { label: 'Lead/Link', highlight: true, assumption: 'Too long to make a connection' },
          ],
          caption: 'Three leaks in the funnel, and one assumption for each',
        },
      },

      { type: 'heading', level: 2, content: 'Too much friction to find a course' },
      { type: 'text', content: 'The module opened on one category. To see what else was on offer you had to work through the tabs one at a time. We added an All tab and made it the default. Every qualification is on one page, grouped under its heading, and the tabs are still there as shortcuts.' },
      {
        type: 'image',
        src: '/case-studies/seek-learning/find-a-course.webp',
        frame: 'device',
        alt: 'The MVP on a phone, showing category tabs with no way to see every course at once',
        caption: 'Before: one category at a time',
        aspectRatio: '3/2',
      },
      {
        type: 'video',
        src: '/case-studies/seek-learning/all-tab.mp4',
        alt: 'A recording of the All tab, scrolling through every qualification on one page',
        caption: 'After: the All tab, every qualification on one scroll',
        aspectRatio: '3/2',
        frame: 'phone',
      },

      { type: 'heading', level: 2, content: 'Missing design details' },
      { type: 'text', content: 'The first course cards were mostly text. The provider\'s name sat where the course name should be, and there was no logo. Nothing helped you tell one card from the next. The new card leads with the provider\'s logo and the name of the course, then the provider, how long it takes, where it runs and when it starts.' },
      {
        type: 'image',
        src: '/case-studies/seek-learning/select-a-course.webp',
        frame: 'device',
        alt: 'The original course card next to the improved card, which adds the provider logo and the course name',
        caption: 'Left: the original card. Right: the improved one',
        aspectRatio: '3/2',
      },

      { type: 'heading', level: 2, content: 'Too long to make a connection' },
      { type: 'text', content: 'Once someone found a course they liked, the click took them off the role page to a separate course page on SEEK Learning. Only there could they ask the provider for more information.' },
      {
        type: 'video',
        src: '/case-studies/seek-learning/connection-before.mp4',
        alt: 'A recording of the MVP on desktop: from the role page, to a separate course page, to an enquiry form',
        caption: 'Before: role page, then a course page, then the enquiry form',
        aspectRatio: '1600/958',
      },
      { type: 'text', content: 'We brought the connection onto the role page. On desktop, a course card opens a fly-out with a short summary, Enquire and Visit website. On mobile the same thing slides up as a sheet. Choose Enquire and the form opens in place.' },
      {
        type: 'video',
        src: '/case-studies/seek-learning/flyout.mp4',
        alt: 'A recording of the desktop fly-out on a course card, then the enquiry form opening beside the page',
        caption: 'After, on desktop: a fly-out on the card, and the enquiry form in place',
        aspectRatio: '1600/1166',
      },
      {
        type: 'video',
        src: '/case-studies/seek-learning/connection-mobile.mp4',
        alt: 'A recording of the mobile sheet with a course summary, then the enquiry form',
        caption: 'After, on mobile: a sheet with the summary, then the form',
        aspectRatio: '3/2',
        frame: 'phone',
      },

      { type: 'heading', level: 2, content: 'Outcome' },
      { type: 'text', content: 'After the three fixes the module converted 33.2% better than the first release, and 75% better than the module it replaced. That was enough to roll it out to all 3,000+ role pages, about six months after we started.' },
      {
        type: 'video',
        src: '/case-studies/seek-learning/final-desktop.mp4',
        alt: 'A recording of the final courses module on desktop, from browsing courses to sending an enquiry',
        caption: 'The version that went to every role page',
        aspectRatio: '1506/978',
      },
      {
        type: 'stats',
        items: [
          { value: '20%', label: 'Education conversion', note: 'Goal: lift it from 9% to 12%' },
          { value: '+34%', label: 'Paid connections', note: 'Goal: a 10 to 15% increase' },
          { value: '9%', label: 'Conversion across the whole role page', note: 'Up from 5%' },
          { value: '~$500K', label: 'Additional yearly revenue' },
        ],
      },

      { type: 'heading', level: 2, content: 'Lessons' },
      {
        type: 'list',
        items: [
          'A usability test tells you whether people can use something. It doesn\'t tell you whether they will. The tabs got through usability testing and still leaked.',
          'Releasing bare was the right call, and it had a cost. We got a clean baseline and a fast release, and we also got a first version that missed.',
          'We were a new team and it took discovery to find the product gap. I\'d want to spot that sooner next time.',
        ],
      },
    ],
    chatContext: {
      description: 'A SEEK case study that starts at the MVP release. Gareth was lead designer on a team of seven asked to increase the number of candidates connecting with education providers from SEEK Career Advice role pages. The MVP, a courses module with category tabs, underperformed after release. The team mapped a five-stage funnel (impressions, find the right course, select a course, course information, lead/link), found three leaking stages and formed one assumption for each: too much friction to find a course (fixed by adding a default All tab), missing design details on course cards (fixed by adding provider logo and course name), and too long to make a connection (fixed with a desktop fly-out with Enquire and Visit website). After the fixes the module converted 33.2% better than the first release and 75% better than the original module, and was scaled to all 3,000+ role pages. Outcomes: education conversion went from 9% to 20% (goal 12%), paid connections rose 34% (goal 10 to 15%), role page conversion went from 5% to 9%, and yearly revenue increased by about $500,000. Lessons: usability tests show whether people can use something but not whether they will; the MVP was released deliberately bare to get a baseline; discovery found the product gap later than ideal.',
      suggestedQuestions: [
        'Why not redesign the MVP from scratch?',
        'What were the three fixes?',
        'What did the usability tests miss?',
      ],
      followUpQuestions: [
        'Why release an MVP that bare?',
        'How did you decide what to fix first?',
        'What happened after the fixes shipped?',
      ],
    },
  },
  {
    id: 'seek-case-study-2',
    title: 'SEEK Case Study 2',
    description: 'Case study from SEEK — details coming soon.',
    category: 'Product Design',
    year: '2024',
    companyId: 'seek',
    tags: ['Product Design', 'Discovery', 'B2C'],
    content: [
      { type: 'heading', level: 2, content: 'Coming Soon' },
      { type: 'text', content: 'This case study is currently being written. Check back soon.' },
    ],
    chatContext: {
      description: 'A case study from SEEK - details coming soon',
      suggestedQuestions: ['What was this project about?'],
      followUpQuestions: ['What was the impact?'],
    },
  },
  {
    id: 'bestpractice-case-study-1',
    title: 'Booking an Appointment in Two Panels',
    description: 'Booking an appointment was slow and frustrating for receptionists. A two-panel dialog made it readable at a glance, and gave Best Practice a pattern for workflows that hadn\'t been designed yet.',
    category: 'Healthcare SaaS',
    year: '2021',
    heroImage: '/case-studies/bestpractice-booking/hero.webp',
    heroVideo: '/case-studies/bestpractice-booking/final.mp4',
    heroSize: { width: 1600, height: 986 },
    companyId: 'bestpractice',
    tags: ['SaaS', 'Healthcare', 'Interaction Design', 'Design Patterns'],
    content: [
      { type: 'heading', level: 2, content: 'TLDR' },
      { type: 'text', content: 'Booking an appointment is the thing a medical receptionist does all day. In the new Best Practice product it was slow, and the dialog kept getting longer as features were added. I redesigned it as two panels. The left panel is the appointment, readable at a glance. Anything that needs room to work, like finding a time across several doctors, opens in a panel on the right. The same pattern then handled repeat appointments and injury claims without a redesign.' },

      { type: 'heading', level: 2, content: 'Best Practice' },
      { type: 'text', content: 'Best Practice is Australia\'s largest practice management system, with more market share than all of its competitors combined. It runs the workflows of a whole practice: booking appointments, patient consults, prescribing and billing. Practices range from a solo practitioner to a regional hospital with 500 staff.' },
      { type: 'text', content: 'I worked on the new product, the SaaS successor to the legacy one. It was pre-launch. The people using it are receptionists, practitioners, allied health, practice managers and, at the other end of the phone, patients. I was the lead designer, working with a lead product manager, a lead developer, a subject matter expert and an onsite doctor.' },

      { type: 'heading', level: 2, content: 'The problem' },
      { type: 'text', content: 'A key part of the patient journey was a frustrating and slow experience, for receptionists and for patients. In the first version of the dialog you had to pick a provider before you could see any times. Receptionists often start from the other end: when is anyone free?' },
      {
        type: 'image',
        src: '/case-studies/bestpractice-booking/original-flow.webp',
        alt: 'The original New Appointment dialog in two steps. Times only appear after a provider is picked.',
        caption: 'The original dialog: no times until you pick a provider',
        aspectRatio: '16/9',
      },
      { type: 'text', content: 'Then the rest of the job arrived. Repeat appointments. The waiting list. Urgent appointments. Conflicts across a run of dates. Each one was added inline, and the dialog grew downwards every time.' },
      {
        type: 'image',
        src: '/case-studies/bestpractice-booking/ui-problems.webp',
        alt: 'Three versions of the dialog, each longer than the last: setting a repeat appointment, adding a patient to the waiting list, and an edit with conflicts on multiple dates',
        caption: 'Repeats, the waiting list and a conflict edge case, all inline',
        aspectRatio: '3/2',
      },

      { type: 'heading', level: 2, content: 'Goals and constraints' },
      { type: 'text', content: 'We set three goals for the design:' },
      {
        type: 'list',
        items: [
          'Booking an appointment is fast and matches how receptionists work in the real world',
          'The dialog is easy to read at a glance',
          'The design pattern is robust enough to handle future features',
        ],
      },
      { type: 'text', content: 'And three things to measure: the time it takes to book an appointment, how often people book through the dialog instead of the calendar, and receptionist satisfaction.' },
      { type: 'text', content: 'The constraints were real. Time was limited. Re-work had to stay low. And because the product was pre-launch, we couldn\'t talk directly with customers.' },

      { type: 'heading', level: 2, content: 'Early iterations' },
      { type: 'text', content: 'I started with the pattern we already had and kept everything inline. Times for several providers went into one grid. Then each provider got a tab.' },
      {
        type: 'image',
        src: '/case-studies/bestpractice-booking/early-iterations.webp',
        alt: 'Two early iterations that keep provider times inline, one as a mixed grid and one with a tab per provider',
        caption: 'Two inline attempts: a mixed grid of times, then a tab per provider',
        aspectRatio: '3/2',
      },
      { type: 'text', content: 'None of it held up. There wasn\'t enough screen space to do the workflows. You couldn\'t read the appointment at a glance. And the pattern wasn\'t robust: every new feature would mean another fight for space.' },

      { type: 'heading', level: 2, content: 'The two-panel idea' },
      { type: 'text', content: 'The idea came out of a design workshop: split the dialog in two. The left panel is the appointment. Who it\'s for, what kind it is, how long, with whom and when. Anything that needs room to work opens in a panel on the right. When you\'re done, the right panel gets out of the way and the left shows a short summary of what you chose.' },
      {
        type: 'video',
        src: '/case-studies/bestpractice-booking/two-panel-idea.mp4',
        alt: 'A recording of the first two-panel prototype: the right panel opens to pick a provider and time, then closes',
        caption: 'The first two-panel prototype',
        aspectRatio: '1600/984',
      },

      { type: 'heading', level: 2, content: 'Cleaning up the left panel' },
      { type: 'text', content: 'For this to work the left panel had to be short and scannable. Two changes did most of it.' },
      { type: 'text', content: 'Toggles. Urgent, Repeat and Add to waiting list were three separate toggles, which could be switched on in combinations that didn\'t make sense. One segmented control made it a single choice on a single line.' },
      {
        type: 'image',
        src: '/case-studies/bestpractice-booking/toggles.webp',
        alt: 'Old: three separate toggles for Repeat, Urgent and Add to waiting list. New: one segmented control.',
        caption: 'Three toggles become one segmented control',
        aspectRatio: '16/9',
      },
      { type: 'text', content: 'Bundling. Provider, date and time were three fields in two sections. They answer one question, so they became one row: who, which day, what time. The row is also the door to the right panel.' },
      {
        type: 'image',
        src: '/case-studies/bestpractice-booking/bundling.webp',
        alt: 'Old: separate provider, date and time fields. New: a single appointment details row showing the doctor, date and time.',
        caption: 'Provider, date and time bundled into one row',
        aspectRatio: '16/9',
      },
      {
        type: 'image',
        src: '/case-studies/bestpractice-booking/comparison.webp',
        alt: 'The old inline dialog next to the cleaned-up left panel',
        caption: 'The old dialog next to the new left panel',
        aspectRatio: '3/2',
      },

      { type: 'heading', level: 2, content: 'Proof of concept: repeats' },
      { type: 'text', content: 'Repeat appointments took up the most room in the old dialog, so I used them to prove the pattern. Choose Repeat and the setup happens in the right panel. Back on the left, the whole thing collapses into one line: repeats every 2 weeks, 3 of 5 occurrences, with the next and final dates underneath.' },
      {
        type: 'video',
        src: '/case-studies/bestpractice-booking/repeat.mp4',
        alt: 'A recording of setting up a repeat appointment in the right panel, which collapses to one row on the left',
        caption: 'Setting up a repeat in the right panel',
        aspectRatio: '1600/1148',
      },
      {
        type: 'image',
        src: '/case-studies/bestpractice-booking/repeat.webp',
        alt: 'A repeat appointment in the old inline dialog and in the two-panel design, where it is summarised in one row',
        caption: 'The same repeat appointment, before and after',
        aspectRatio: '3/2',
      },

      { type: 'heading', level: 2, content: 'Could future workflows use this pattern?' },
      { type: 'text', content: 'The third goal was about what came next. If the pattern only solved today\'s dialog, we\'d be back here in six months. So I tried it on workflows that were still coming. Each one became a row on the left with an empty state and a filled state, and a panel on the right to do the work.' },
      {
        type: 'image',
        src: '/case-studies/bestpractice-booking/future-workflows.webp',
        alt: 'Three rows in their empty and filled states: appointment details, injury, and repeat appointment',
        caption: 'Every workflow is a row: empty on the left, filled on the right',
        aspectRatio: '16/9',
      },
      {
        type: 'image',
        src: '/case-studies/bestpractice-booking/injury-claim.webp',
        alt: 'The two-panel dialog with an injury claim open in the right panel',
        caption: 'An injury claim in the same pattern',
        aspectRatio: '16/9',
      },
      { type: 'text', content: 'By this point we had explored the two panels, made the left one readable at a glance, built a proof of concept that passed a feasibility check, and had confidence it would take future workflows. Time to test it.' },

      { type: 'heading', level: 2, content: 'Testing it' },
      { type: 'text', content: 'We ran a Figma prototype past five people, each working through the same booking scenarios.' },
      {
        type: 'video',
        src: '/case-studies/bestpractice-booking/tested-prototype.mp4',
        alt: 'A recording of the prototype used in testing: choosing providers, comparing their times and picking one',
        caption: 'The prototype we tested',
        aspectRatio: '1600/1148',
      },
      {
        type: 'list',
        items: [
          'The general interaction was understood',
          'People could complete the existing workflows',
          'People could tell the state of the appointment at a glance',
        ],
      },
      { type: 'text', content: 'The tests also taught us how receptionists really book times for providers. Two things came up that the design didn\'t handle yet.' },

      { type: 'heading', level: 3, content: 'Juggling provider availability' },
      { type: 'text', content: 'Receptionists compare several providers at once, and not always on the same day. The first version had one date for the whole panel. I changed it so each selected provider has its own date picker.' },
      {
        type: 'image',
        src: '/case-studies/bestpractice-booking/provider-dates.webp',
        alt: 'Old: one global date for all providers. New: a date picker within each provider.',
        caption: 'From one global date to a date picker per provider',
        aspectRatio: '16/9',
      },
      {
        type: 'video',
        src: '/case-studies/bestpractice-booking/provider-dates.mp4',
        alt: 'A recording of changing the date for one provider without changing it for the other',
        caption: 'Changing the date for one provider at a time',
        aspectRatio: '1600/986',
      },

      { type: 'heading', level: 3, content: 'Providers are often unavailable' },
      { type: 'text', content: 'The old panel answered "no available times for this date" and left it there. A dead end, with a patient waiting on the phone. The new one shows that provider\'s next available appointment, with a link to jump straight to that date. Each provider also shows a few times by default with more behind a link, so a long list of providers stays scannable.' },
      {
        type: 'image',
        src: '/case-studies/bestpractice-booking/unavailable.webp',
        alt: 'Old: a provider with no times shows a no available times message. New: it shows the next available appointment and a change date link.',
        caption: 'An unavailable provider now tells you when they\'re next free',
        aspectRatio: '3/2',
      },
      {
        type: 'video',
        src: '/case-studies/bestpractice-booking/unavailable.mp4',
        alt: 'A recording of jumping to the next available appointment for a provider',
        caption: 'Jumping to the next available appointment',
        aspectRatio: '1600/986',
      },

      { type: 'heading', level: 2, content: 'Where it landed' },
      { type: 'text', content: 'The final dialog opens short. Patient, appointment type, one row for who and when, one control for urgent, repeat or waiting list, and a comment. Everything else is one click away in the right panel and comes back as a single line.' },
      {
        type: 'video',
        src: '/case-studies/bestpractice-booking/final.mp4',
        alt: 'A recording of the final design: open the right panel, choose providers, pick a time, and the left panel shows the summary',
        caption: 'The final design, start to finish',
        aspectRatio: '1600/986',
      },
      { type: 'text', content: 'Booking now follows how receptionists work: see who is free, then choose. The appointment reads at a glance. And the pattern took repeats and injury claims without the dialog getting any longer, which is what a robust pattern is for.' },
    ],
    chatContext: {
      description: 'A Best Practice Software case study about redesigning the New appointment dialog for the pre-launch SaaS successor to Australia\'s largest practice management system. Gareth was lead designer, working with a lead product manager, lead developer, a subject matter expert and an onsite doctor. The original dialog made receptionists pick a provider before seeing times, and it kept growing as repeat appointments, the waiting list, urgent appointments and conflict handling were added inline. Goals: booking is fast and matches how receptionists really work, the dialog is readable at a glance, and the pattern is robust enough for future features. Planned measures were time to book, rate of booking through the dialog versus the calendar, and receptionist satisfaction. Constraints: limited time, reduce re-work, pre-launch, and no direct access to customers. Early inline iterations ran out of space. A design workshop produced the two-panel idea: the left panel is a summary of the appointment and anything complex opens in a right panel. Gareth cleaned up the left panel by replacing three toggles with one segmented control and bundling provider, date and time into one row. He proved the pattern with repeat appointments and then with injury claims. Prototype tests with five people showed the interaction was understood, existing workflows could be completed, and the appointment state was readable at a glance. The tests also surfaced that receptionists juggle availability across providers and that providers are often unavailable, which led to a date picker per provider and showing the next available appointment instead of a dead end.',
      suggestedQuestions: [
        'Why two panels instead of one dialog?',
        'What did the prototype tests change?',
        'How did you design for features that didn\'t exist yet?',
      ],
      followUpQuestions: [
        'What was wrong with the toggles?',
        'How did you work without access to customers?',
        'What were the early iterations?',
      ],
    },
  },
]

// Products I've built — shipped things with a live URL, kept separate from writing and case studies
export const products: Project[] = projects.filter(p => p.kind === 'product')

// Everything that isn't a product: articles, essays, and client case studies
export const writing: Project[] = projects.filter(p => p.kind !== 'product' && p.status !== 'Coming soon')

export function getProjectById(id: string): Project | undefined {
  return projects.find(p => p.id === id)
}

// The launch (2026-10-20) opens the essays only: every other /projects page (case studies,
// products, small studies) waits on the dev server until it's ready
export const CASE_STUDIES_LIVE = process.env.NODE_ENV === 'development'

export function pageIsLive(p: Project): boolean {
  if (CASE_STUDIES_LIVE) return true
  return p.category === 'Article' && p.status !== 'Coming soon'
}

// Where a link to the project goes, or null while its page is off
export function projectHref(p: Project): string | null {
  if (p.externalUrl) return p.externalUrl
  return pageIsLive(p) ? `/projects/${p.id}` : null
}

// For a link written as a path: false when it points at a /projects page that's off
export function hrefIsLive(href: string): boolean {
  const match = href.match(/^\/projects(?:\/([^/?#]+))?/)
  if (!match) return true
  if (!match[1]) return CASE_STUDIES_LIVE
  const p = getProjectById(match[1])
  return !!p && pageIsLive(p)
}

export function getAllProjectIds(): string[] {
  return projects.map(p => p.id)
}

export function getProjectsByCompanyId(companyId: string): Project[] {
  return projects.filter(p => p.companyId === companyId)
}
