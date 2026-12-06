/* ============================================================
   Content Strategy Library, updates feed + Best of 2026
   ------------------------------------------------------------
   Ported verbatim from the October 2026 design handoff. The
   explainer-videos post is deliberately not included.
   ============================================================ */

window.UPDATES = [
  {
    "slug": "best-of-2026",
    "date": "2026-09-28",
    "title": "Introducing Best of 2026",
    "hero": "/images/best-of-2026-badge.svg",
    "heroVideo": "/images/best-of-2026-hero.mp4",
    "body": [
      "This year the Content Strategy Library starts recognizing the resources, tools, and people that moved content strategy forward. Best of 2026 covers frameworks, books, newsletters, podcasts, training, templates, and the practitioners and teams doing the work.",
      "Honorees will be listed on the Best of 2026 page as they are announced. Each one receives a badge to display on their own site.",
      "If you know something that belongs on the list, suggest it through the submission form."
    ],
    "cta": {
      "label": "See the categories",
      "href": "/best-of-2026/"
    }
  },
  {
    "slug": "web-version",
    "date": "2026-09-21",
    "title": "Share your plan as a web page",
    "hero": "/images/updates/web-version-hero.svg",
    "heroVideo": null,
    "body": [
      "The Workspace and the Tool Recommender can now produce a web version of your plan alongside the PDF and PowerPoint. It is a link that opens your selected tools, your name, your accent color, and your success statement as a page anyone can read.",
      "Everything in the web version is written into the link itself. Nothing is saved on the library’s servers, and the part of the link that holds your plan is never sent to them. Logos stay out of the web version and only appear in the downloads, which never leave your device.",
      "Anyone who opens the link can copy the plan into their own Workspace and change it from there."
    ],
    "cta": {
      "label": "Open the Workspace",
      "href": "/workspace/"
    }
  },
  {
    "slug": "tool-pages-rebuilt",
    "date": "2026-09-14",
    "title": "Tool pages, rebuilt",
    "hero": null,
    "heroVideo": null,
    "body": [
      "Every tool page now follows the same structure. Section headers are phrased as the questions people actually ask, like what a tool is and when to use it, and a contents card lets you jump to any section or copy a link to it.",
      "Templates, sharing, embedding, and citation now sit in four collapsible sections at the bottom of each page, so the explanation comes first. Notion and Miro versions of the templates are on the way; you can sign up to hear when they are ready."
    ],
    "cta": {
      "label": "Browse the tools",
      "href": "/"
    }
  }
];

/* Best of 2026 categories. A category with an `honoree` shows it on the
   page; the rest stay in their "to be announced" state. */
window.AWARD_CATEGORIES = [
  {
    "name": "Framework of the year",
    "desc": "A model or method that changed how teams plan, create, or measure content."
  },
  {
    "name": "Book",
    "desc": "The most useful content strategy book of the year.",
    "honoree": {
      "name": "Content Foundations",
      "by": "Erika Heald",
      "url": "https://contentfoundationsbook.com/",
      "img": "/images/honorees/content-foundations.png",
      "why": "A practical guide to building content systems instead of one-off pieces, including how to use AI and keep your brand voice. It covers style guides, personas, templates, intake, and governance."
    }
  },
  {
    "name": "Newsletter",
    "desc": "The most useful newsletter for content strategists.",
    "honoree": {
      "name": "Superpath",
      "url": "https://www.superpath.co/newsletter",
      "img": "/images/honorees/superpath.png",
      "why": "It covers what most newsletters skip: salaries, hiring, team structure, and tool stacks. Zapier named it the best marketing newsletter for content marketers in 2026."
    }
  },
  {
    "name": "Podcast",
    "desc": "The most useful podcast for people who work in content.",
    "honoree": {
      "name": "Digital Practice Insights",
      "by": "Larry Swanson",
      "url": "https://ellessmedia.com/dpi/",
      "img": "/images/honorees/digital-practice-insights.png",
      "why": "Since 2017, Swanson has recorded more than 200 interviews with people who work in content, IA, design, product, technical communication, and AI. The show used to be called Content Strategy Insights."
    }
  },
  {
    "name": "Course or training",
    "desc": "A course or training program that made people better content strategists.",
    "honoree": {
      "name": "Content strategy: leading change",
      "by": "Content Design London",
      "url": "https://contentdesign.london/shop/content-strategy-leading-change-revised",
      "img": "/images/honorees/content-design-london.png",
      "why": "Two days of live training on changing how a whole organization creates content. It's for content professionals who need to do more than write a strategy document."
    }
  },
  {
    "name": "Template or toolkit",
    "desc": "A free template or toolkit that saved teams time."
  },
  {
    "name": "Content team",
    "desc": "A content team whose work set an example for others."
  }
];

window.AWARD_INFLUENCERS = [
  {
    "name": "Lifetime contribution",
    "desc": "Someone whose work over many years shaped content strategy.",
    "honoree": {
      "name": "Kristina Halvorson",
      "by": "Founder of Brain Traffic and Confab",
      "url": "https://www.braintraffic.com/podcast",
      "img": "/images/honorees/kristina-halvorson.png",
      "why": "She wrote Content Strategy for the Web, founded Brain Traffic, and started Confab, the content strategy conference, in Minneapolis in 2011. Her team also created Button, the content design conference."
    }
  },
  {
    "name": "Educator",
    "desc": "Someone who taught content strategy to many people this year."
  },
  {
    "name": "Rising voice",
    "desc": "Someone new to the field whose ideas are already making a difference."
  },
  {
    "name": "Bridge builder",
    "desc": "Someone who brought content strategy into UX, product, marketing, or leadership."
  },
  {
    "name": "Community builder",
    "desc": "Someone who built a place where content people learn from each other.",
    "honoree": {
      "name": "Erika Heald",
      "by": "Host of #ContentChat",
      "url": "https://erikaheald.com/content-chat/",
      "img": "/images/honorees/erika-heald.png",
      "why": "She has hosted #ContentChat since 2016. It's a weekly LinkedIn livestream and video podcast where content marketers and strategists talk through problems and how they solved them."
    }
  }
];
