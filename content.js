/*
  ─────────────────────────────────────────────────────────────
  SITE CONTENT — edit this file to update the website.
  Everything on the page is generated from the data below.
  See README.md for how to add a project.
  ─────────────────────────────────────────────────────────────
*/
window.SITE = {
  name: "Brenden Kelly",
  headline: "Accountant, auditor & builder of finance tools",
  location: "San Francisco, CA",
  email: "brendenkelly224@gmail.com",
  linkedin: "https://www.linkedin.com/in/brenden-kelly",
  // Put a PDF in /assets and set its path here (e.g. "assets/Brenden_Kelly_Resume.pdf")
  // to show a "Download résumé" button. Leave as null to hide the button.
  resumeUrl: null,
  // Short status pill (e.g. "Open to new opportunities"). null hides it.
  availability: null,

  // Colour palette: "sorbet" | "garden" | "apricot"
  palette: "sorbet",

  // Home page: the castle. Each room is a door; `place` is its castle name.
  // Order here sets the nav order and the "Next room" links.
  castle: {
    subtitle: "Finance and Accounting Professional"
  },
  rooms: [
    { id: "about", label: "About", place: "The Gatehouse" },
    { id: "experience", label: "Experience", place: "The Great Hall" },
    { id: "skills", label: "Skills", place: "The Armory" },
    { id: "projects", label: "Projects", place: "The Workshop" },
    { id: "credentials", label: "Credentials", place: "The Library" },
    { id: "contact", label: "Contact", place: "The Messenger Tower" }
  ],

  // Shown at the top of the About room.
  hero: {
    eyebrow: "Audit · Accounting · Building things",
    title: "I make the numbers <em>make sense</em>.",
    lede:
      "I'm an audit and accounting professional. At Armanino I went from intern to Senior Audit Associate, testing, reviewing and explaining the financials of nonprofit organizations, private equity funds and mortgage investment funds. Outside of work I build tools that turn financial data into clear answers."
  },

  facts: [
    { label: "Based in", value: "San Francisco" },
    { label: "Education", value: "Cal Poly SLO, Accounting" },
    { label: "Experience", value: "Armanino, 2021–2025" },
    { label: "Certifications", value: "CSCA · CEP Level 1" }
  ],

  // Short intro paragraph, then a one-line list of interests.
  about:
    "I'm an accountant who likes to build. What I enjoy most sits where finance meets practical tools: valuing companies, understanding how equity compensation works, and turning messy spreadsheets into something clear and repeatable.",
  interests: [
    "Valuation & DCF modeling",
    "Equity compensation",
    "Real estate",
    "Building finance tools",
    "Data visualization"
  ],

  experience: [
    {
      company: "Armanino",
      summary: "One of the largest accounting and consulting firms in the US.",
      roles: [
        {
          title: "Senior Audit Associate",
          org: "Armanino Advisory",
          dates: "Jan 2025 – Nov 2025",
          highlights: [
            "Analyzed financial statements, investment portfolios and complex transactions across 20+ nonprofit organizations, private equity funds and mortgage investment funds to evaluate financial reporting accuracy and compliance with GAAP.",
            "Developed an investment testing workpaper adopted across the firm's private school audit practice, standardizing procedures for evaluating the valuation and classification of Level 1, 2 and 3 investments.",
            "Evaluated internal controls, financial reporting processes and ERP environments to identify operational inefficiencies, control deficiencies and potential financial reporting risks.",
            "Prepared and reviewed audited financial statements and disclosures, resolving reporting discrepancies.",
            "Supervised and reviewed audit procedures performed by junior associates.",
            "Led client meetings with finance teams and senior leadership to communicate audit findings, resolve complex accounting issues and coordinate financial reporting requirements."
          ]
        },
        {
          title: "Audit Associate II",
          org: "Armanino LLP",
          dates: "Jan 2024 – Dec 2024",
          highlights: [
            "Performed financial statement analysis and substantive testing across investment portfolios, mortgage loans, revenue, receivables, equity, operating expenses and other significant financial accounts.",
            "Conducted financial fluctuation analysis to investigate material variances, evaluate account activity and identify potential reporting discrepancies.",
            "Developed risk-based sampling methodologies to identify high-risk transactions.",
            "Trained and mentored junior associates on financial analysis and technical accounting procedures.",
            "Sent confirmation requests to financial institutions, borrowers and investors to verify account balances and activity for the audit period."
          ]
        },
        {
          title: "Audit Associate I",
          org: "Armanino LLP",
          dates: "Jan 2023 – Dec 2023",
          highlights: [
            "Executed substantive audit testing procedures across significant account balances.",
            "Analyzed client financial policies, debt agreements and financial covenants to assess compliance and reporting requirements.",
            "Traced cash disbursements and cash receipts to client bank statements."
          ]
        },
        {
          title: "Audit Intern",
          org: "Armanino LLP",
          dates: "Jun 2021 – Aug 2021",
          highlights: [
            "Reviewed corporate governance documentation and performed inventory observations to identify significant financial events and validate reported asset balances."
          ]
        }
      ]
    }
  ],

  skills: [
    {
      name: "Microsoft Excel",
      tint: "pink",
      items: ["Financial models (DCF & valuation)", "Deliverable templates", "Data analysis", "Advanced functions"]
    },
    {
      name: "Power BI",
      tint: "butter",
      items: ["Dashboard builds", "Client data visualization", "Models for large datasets", "Project management"]
    },
    {
      name: "Alteryx",
      tint: "sage",
      items: ["Statistical sampling", "Journal entry testing", "Automated audit tests"]
    },
    {
      name: "Building tools",
      tint: "sky",
      items: ["JavaScript", "Node.js", "HTML & CSS", "Working with financial APIs"]
    }
  ],

  education: [
    {
      title: "B.S. Business Administration, Accounting",
      org: "California Polytechnic State University, San Luis Obispo",
      dates: "Graduated Dec 2022"
    }
  ],

  certifications: [
    {
      title: "Certified in Strategy and Competitive Analysis (CSCA)",
      org: "Institute of Management Accountants",
      dates: "Nov 2026"
    },
    {
      title: "Certified Equity Professional (CEP) Level 1 — Equity Compensation Associate (ECA)",
      org: "Santa Clara University",
      dates: "June 2026"
    }
  ],

  /*
    PROJECTS — newest first. To add one, copy a block and change it.
      slug:    short id used in the link, e.g. brendenkelly.com/#projects/tech-dcf
      cover:   "chart" | "units" | "default" — the illustration on the card,
               or set image: "assets/projects/my-shot.png" to use a screenshot instead
      tint:    "pink" | "butter" | "sage" | "sky" | "lilac"
      links:   [{ label: "Live demo", url: "https://..." }, { label: "Code", url: "https://github.com/..." }]
      sections: shown in the detail view; each has a heading and either text or a bullet list
  */
  projects: [
    {
      slug: "dcf-fair-value",
      title: "DCF Fair Value",
      tagline: "A discounted cash flow fair value for every US-listed company, with a fully editable model behind each one.",
      year: "2026",
      status: "Personal project",
      tint: "sage",
      cover: "chart",
      image: null,
      tags: ["Valuation", "DCF modeling", "JavaScript", "Node.js", "Yahoo Finance"],
      links: [],
      sections: [
        {
          heading: "What it does",
          text: "The homepage shows the DCF fair value and upside or downside of about 5,400 companies listed on the NYSE, Nasdaq and NYSE American. You can filter by the S&P 500, exchange, sector, industry, company size and valuation. Click any company for its full 10-year model, where every assumption is editable and the valuation recalculates instantly."
        },
        {
          heading: "How the model works",
          list: [
            "Unlevered free cash flow (EBIT × (1 − tax) + D&A − CapEx − ΔNWC), discounted at a market-value WACC built from CAPM, with mid-year timing and a pro-rated current year.",
            "Two-stage revenue growth: year 1 uses analyst consensus, then growth starts from next year's consensus and fades to terminal growth, so a one-off jump like an acquisition doesn't compound for a decade.",
            "Terminal value by value-driver perpetuity growth (growth has to be paid for with reinvestment), an EV/EBITDA exit multiple, or both, with each method's implied cross-check.",
            "A reverse DCF solves for the growth rate today's share price implies."
          ]
        },
        {
          heading: "Tuned by industry",
          list: [
            "Long-run margin targets come from the median margin of established, profitable peers in each of about 100 industries, so a health insurer isn't valued on a broad sector's margins.",
            "Industry profiles set the exit multiple, terminal ROIC and capex floor, with special handling for REITs, cyclical memory and storage makers, and high-growth tech.",
            "Stock-based compensation stays expensed by default, and the model handles negative working capital, multi-class shares and companies that report in a foreign currency."
          ]
        },
        {
          heading: "Runs on live data",
          text: "Company financials, prices, betas, analyst estimates and the 10-year Treasury yield come from Yahoo Finance. The app values every company in the background, starting with the S&P 500, and refreshes prices every 10 minutes."
        },
        {
          heading: "Show the work",
          text: "Like a good audit workpaper, every number can be traced. \"Show full calculation\" walks through WACC, each projected year, terminal value and the equity bridge with the real figures substituted into every formula, so each line can be checked with a calculator."
        }
      ]
    },
    {
      slug: "my-property",
      title: "My Property",
      tagline: "A simple rental portal for tracking units, renters, rent payments and repairs.",
      year: "2026",
      status: "Personal project",
      tint: "pink",
      cover: "units",
      image: null,
      tags: ["Property management", "JavaScript", "Web app"],
      links: [],
      sections: [
        {
          heading: "What it does",
          text: "My Property is a one-page portal for a small rental property. It shows every unit at a glance, flags what needs attention, and keeps each unit's renter, lease, payment history, repair requests, notes and documents in one place."
        },
        {
          heading: "Highlights",
          list: [
            "A home dashboard that surfaces late rent and open requests first.",
            "Record payments by hand, or import a CSV from Stripe, Venmo or your bank — payments are matched to units and reviewed before anything is saved.",
            "Owner and viewer access, so family members can see the property without changing it.",
            "Written in plain language with big, clear controls so anyone can use it."
          ]
        },
        {
          heading: "Why I built it",
          text: "Rent tracking usually lives in a spreadsheet and a pile of texts. I wanted something that works like a clean ledger — every payment reconciled to a unit and a month — but that someone without an accounting background could use with confidence."
        }
      ]
    },
    {
      slug: "geo-weaver",
      title: "Geo Weaver",
      tagline: "A daily geography game: every correct country sends a spider across a pixel globe, spinning a web as it goes.",
      year: "2026",
      status: "Personal project",
      tint: "sky",
      cover: "globe",
      image: null,
      tags: ["Game", "JavaScript", "d3-geo", "Python"],
      links: [
        { label: "View the code", url: "https://github.com/brendenkelly224/Geo-Weaver-Repo" }
      ],
      sections: [
        {
          heading: "How it plays",
          text: "Everyone gets the same 30 questions each day, getting harder as you go. Each answer is one or more countries, and every correct one sends your spider crawling across a retro pixel globe to that country, leaving a strand of silk behind it. You have three lives; a wrong answer costs one and shows the correct answers."
        },
        {
          heading: "Highlights",
          list: [
            "752 questions across six difficulty tiers, with most days' questions open-ended, so picking far-apart countries to grow a bigger web is part of the strategy.",
            "No autocomplete: only exact country names count, but close misspellings get a \"Did you mean…?\" that never gives away the answer, and never cost a life.",
            "A daily leaderboard ranked by countries woven, with total kilometres of silk as the tie-breaker.",
            "Scores are hard to fake: the server rebuilds the day's puzzle, replays every guess and recomputes the distance itself."
          ]
        },
        {
          heading: "How it's built",
          text: "The globe is drawn on a canvas with an orthographic d3-geo projection and Natural Earth map data. A small Python server with no dependencies serves the game and checks leaderboard scores."
        }
      ]
    }
  ]
};
