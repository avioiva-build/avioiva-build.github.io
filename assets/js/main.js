/* ============================================================
   AVIOIVA — site behaviour + English ⇄ Bengali (i18n)
   The dictionary below is plain JSON wrapped in markers.
   To edit copy: change the text here — the HTML updates live.
   ============================================================ */

const STRINGS = /*I18N-START*/ {
  "en": {
    "brand.name": "AVIOIVA",
    "brand.tagline": "Technology • Media • Creativity",
    "brand.motto": "Independent by nature. Thoughtful by design.",

    "nav.home": "Home",
    "nav.about": "About",
    "nav.products": "Products",
    "nav.studio": "Creative Studio",
    "nav.projects": "Projects",
    "nav.journal": "Journal",
    "nav.contact": "Contact",
    "nav.privacy": "Privacy",

    "a11y.menu": "Toggle menu",
    "a11y.lang": "Switch language",
    "a11y.brand": "AVIOIVA — back to home",

    "common.learnMore": "Learn more",
    "common.readPost": "Read post",
    "common.backJournal": "Back to Journal",
    "common.allPosts": "All posts",
    "common.contactBtn": "Get in touch",
    "common.statusCurrent": "In the current lineup",
    "common.availSoon": "Availability details will be announced here.",

    "footer.blurb": "An independent digital and creative studio founded by M. Shibli Noman — bringing technology, media and creativity together under one identity.",
    "footer.explore": "Explore",
    "footer.products": "Products",
    "footer.connect": "Connect",
    "footer.rights": "© 2026 AVIOIVA. All rights reserved.",

    "meta.home.title": "AVIOIVA — Technology • Media • Creativity",
    "meta.home.desc": "AVIOIVA is an independent digital and creative studio — technology, software development, media production and creative exploration under one identity.",
    "meta.about.title": "About — AVIOIVA",
    "meta.about.desc": "The story, identity and vision behind AVIOIVA.",
    "meta.products.title": "Products — AVIOIVA",
    "meta.products.desc": "MOVIIEA, MUSIIEA and DOCIIEA — software designed around simplicity, usability and functionality.",
    "meta.studio.title": "Creative Studio — AVIOIVA",
    "meta.studio.desc": "Documentary production, visual storytelling and digital media at AVIOIVA.",
    "meta.projects.title": "Projects — AVIOIVA",
    "meta.projects.desc": "Experiments, prototypes and independent initiatives from AVIOIVA.",
    "meta.journal.title": "Journal — AVIOIVA",
    "meta.journal.desc": "Articles, development notes, observations and ideas from the studio.",
    "meta.contact.title": "Contact — AVIOIVA",
    "meta.contact.desc": "Professional enquiries and collaborations — get in touch with AVIOIVA.",
    "meta.privacy.title": "Privacy — AVIOIVA",
    "meta.privacy.desc": "Privacy and data practices of the AVIOIVA website.",
    "meta.post1.title": "Why AVIOIVA exists — AVIOIVA Journal",
    "meta.post2.title": "Designing for quiet software — AVIOIVA Journal",
    "meta.post3.title": "Two languages, one voice — AVIOIVA Journal",
    "meta.notfound.title": "Page not found — AVIOIVA",

    "home.hero.eyebrow": "Independent digital & creative studio",
    "home.hero.t1": "Technology.",
    "home.hero.t2": "Media.",
    "home.hero.t3": "Creativity.",
    "home.hero.lede": "AVIOIVA is an independent digital and creative studio founded by M. Shibli Noman — bringing together technology, software development, media production and creative exploration under one identity.",
    "home.hero.cta1": "Explore our products",
    "home.hero.cta2": "Our story",
    "home.chip1": "Movie streaming",
    "home.chip2": "Audio player",
    "home.chip3": "Document editor",
    "alt.hero": "Abstract artwork of flowing blue and cyan light on a dark background",

    "home.pillars.eyebrow": "What AVIOIVA does",
    "home.pillars.title": "Three crafts, one identity.",
    "home.pillars.lede": "Technology, media and creativity are not departments here — they feed each other.",
    "home.p1.t": "Technology & Software Development",
    "home.p1.d": "Digital products designed around simplicity, usability and functionality — software that earns its place in your day.",
    "home.p2.t": "Media & Digital Storytelling",
    "home.p2.d": "Documentary production, visual storytelling and digital media — complex subjects presented with care.",
    "home.p3.t": "Creativity & Exploration",
    "home.p3.d": "Music, writing, visual expression and experiments with emerging technologies, including AI.",

    "home.feat.eyebrow": "Products",
    "home.feat.title": "Made to be useful.",
    "home.feat.lede": "The current lineup — practical software, designed with attention to detail.",

    "prod.mov.one": "A movie streaming application.",
    "prod.mov.desc": "MOVIIEA is built for effortless watching — a clean, focused way to browse and stream movies, without clutter getting between you and the film.",
    "prod.mov.f1": "Clean browsing and discovery",
    "prod.mov.f2": "Smooth, distraction-free playback",
    "prod.mov.f3": "Personal watchlist",
    "prod.mov.f4": "Designed for everyday use",
    "prod.mus.one": "An audio player application.",
    "prod.mus.desc": "MUSIIEA is a calm, capable home for your audio — your library and playlists, organised and beautifully presented.",
    "prod.mus.f1": "Your library, beautifully organised",
    "prod.mus.f2": "Playlists and queue control",
    "prod.mus.f3": "Clean, focused interface",
    "prod.mus.f4": "Built for long listening sessions",
    "prod.doc.one": "A document reader and editor supporting common document formats.",
    "prod.doc.desc": "DOCIIEA opens, reads and edits the documents you already use — one application for the common formats you meet every day.",
    "prod.doc.f1": "Supports common document formats",
    "prod.doc.f2": "Read and edit in one place",
    "prod.doc.f3": "Simple, familiar interface",
    "prod.doc.f4": "Focused on everyday documents",

    "home.phil.eyebrow": "Philosophy",
    "home.phil.title": "Three principles, kept simple.",
    "home.phil.c1.t": "Useful",
    "home.phil.c1.d": "The goal is not more products — it is things that genuinely help.",
    "home.phil.c2.t": "Accessible",
    "home.phil.c2.d": "Technology should be within reach — simple to understand, simple to use.",
    "home.phil.c3.t": "Thoughtfully designed",
    "home.phil.c3.d": "Attention to detail is the difference between made and made well.",

    "home.quote": "The goal is not simply to build more digital products or produce more content, but to create things with purpose, attention to detail and genuine usefulness.",

    "home.journal.eyebrow": "Journal",
    "home.journal.title": "Notes from the studio.",

    "home.cta.title": "Have an idea worth building?",
    "home.cta.sub": "AVIOIVA is open to professional enquiries and collaborations.",

    "post1.title": "Why AVIOIVA exists",
    "post1.date": "Nov 2, 2026",
    "post1.tag": "Studio notes",
    "post1.exc": "A note on purpose: why the studio brings technology, media and creativity under one identity.",
    "post1.b1": "AVIOIVA began with a simple discomfort: too much software feels like an obstacle, and too much content feels like noise. The studio exists as an answer to that discomfort.",
    "post1.b2": "The idea is to bring technology, media and creativity under one identity — because they are not really separate activities. A documentary needs structure like software does. Software needs storytelling like film does. Creativity is the connective tissue.",
    "post1.b3": "So the goal is not volume. It is not to ship more products or publish more posts. The goal is to create things with purpose, attention to detail and genuine usefulness — and to keep learning in public along the way.",
    "post1.b4": "If that resonates, the Journal will be the place where the thinking happens out loud: development notes, observations and ideas as they form.",
    "post2.title": "Designing for quiet software",
    "post2.date": "Oct 18, 2026",
    "post2.tag": "Development",
    "post2.exc": "Why the best interfaces respect your attention — and how MOVIIEA, MUSIIEA and DOCIIEA follow that principle.",
    "post2.b1": "The best tools are the ones you stop noticing. A player should not perform; a reader should not interrupt. We think of this as quiet software — interfaces that respect your attention instead of competing for it.",
    "post2.b2": "Quiet does not mean empty. It means every element has to earn its place: does it help someone watch, listen, read or write? If not, it goes. Simplicity, usability and functionality are the three filters every feature passes through.",
    "post2.b3": "This approach directly shapes the current lineup. MOVIIEA keeps browsing clean so the film is the event. MUSIIEA treats your library as something to organise, not bombard. DOCIIEA keeps reading and editing in one familiar, unremarkable place — which is exactly the point.",
    "post2.b4": "None of this is revolutionary. That is the point. Useful, accessible and thoughtfully designed is a quiet promise — and a demanding one.",
    "post3.title": "Two languages, one voice",
    "post3.date": "Sep 30, 2026",
    "post3.tag": "Design",
    "post3.exc": "English and Bengali from day one — what bilingual-by-default means in practice.",
    "post3.b1": "AVIOIVA publishes in English and Bengali from day one. It is not a translation project bolted onto the website — it is part of how the studio thinks. A broader audience deserves the same care in both languages.",
    "post3.b2": "Bengali is not an afterthought of English, and the design treats it that way: type, spacing and layout are checked in both languages, and the language you choose is remembered on your next visit.",
    "post3.b3": "There is a practical benefit too. Ideas get sharper when you have to say them twice, in two grammars, for two rhythms of reading. Some things are easier to say in English; some truths only land in Bengali.",
    "post3.b4": "Going forward, new pages and products will launch bilingually by default. Two languages, one voice — the same promise in both.",

    "about.eyebrow": "About AVIOIVA",
    "about.title": "One identity, many crafts.",
    "about.lede": "The story, identity and vision behind the brand.",
    "about.s1": "AVIOIVA is an independent digital and creative studio founded by M. Shibli Noman. It exists to bring technology, software development, media production and creative exploration together under one identity — one way of making things.",
    "about.s2": "The studio is built around a simple belief: technology should be useful, accessible and thoughtfully designed. That belief shapes the software it builds, the stories it tells and the experiments it pursues.",
    "about.s3": "Independence matters here. It allows AVIOIVA to choose its projects with care, to work at its own rhythm, and to say no to anything that does not meet the bar: purpose, attention to detail, genuine usefulness.",
    "about.vision.t": "The vision",
    "about.vision.d": "To create practical digital products and meaningful creative experiences — and to keep the bar high for both.",
    "about.values.eyebrow": "What we hold to",
    "about.values.title": "Values that shape the work.",
    "about.v1.t": "Purpose over volume",
    "about.v1.d": "Fewer things, made with intent.",
    "about.v2.t": "Attention to detail",
    "about.v2.d": "Details are the design.",
    "about.v3.t": "Genuine usefulness",
    "about.v3.d": "Useful beats impressive.",
    "about.v4.t": "Accessibility",
    "about.v4.d": "For more people, in more languages.",
    "about.founder.t": "The founder",
    "about.founder.role": "Founder, AVIOIVA",
    "about.founder.bio": "Founded AVIOIVA to bring technology, media and creativity together under one identity — building practical products and telling stories with care.",

    "products.eyebrow": "Products",
    "products.title": "Software, kept simple.",
    "products.lede": "AVIOIVA develops digital products designed around simplicity, usability and functionality.",
    "products.note": "The studio continues to explore new software ideas and practical digital solutions.",

    "studio.eyebrow": "Creative Studio",
    "studio.title": "Stories, told carefully.",
    "studio.lede": "AVIOIVA explores documentary production, visual storytelling and digital media — presenting complex subjects through engaging, informative and carefully researched content.",
    "studio.focus.eyebrow": "Focus areas",
    "studio.focus.title": "Where the attention goes.",
    "studio.f1.t": "Documentary production",
    "studio.f1.d": "Real subjects, treated with patience and honesty.",
    "studio.f2.t": "Visual storytelling",
    "studio.f2.d": "Image, rhythm and structure working together.",
    "studio.f3.t": "Digital media",
    "studio.f3.d": "Formats built for how people actually watch.",
    "studio.f4.t": "Research-led content",
    "studio.f4.d": "Carefully sourced, carefully checked.",
    "studio.process.eyebrow": "Process",
    "studio.process.title": "How a story comes together.",
    "studio.st1.t": "Research first",
    "studio.st1.d": "Understanding the subject before touching a camera.",
    "studio.st2.t": "Structure the narrative",
    "studio.st2.d": "Finding the thread that makes complexity clear.",
    "studio.st3.t": "Production & craft",
    "studio.st3.d": "Shooting and editing with attention to detail.",
    "studio.st4.t": "Release with care",
    "studio.st4.d": "Publishing work that is accurate and honest.",
    "studio.show.t": "Selected work, coming to this page.",
    "studio.show.d": "Documentary and media projects will be showcased here as they are released. For collaborations, get in touch.",
    "alt.studio": "Minimal geometric light forms in a dark space",
    "alt.media": "Cinematic beam of light in the dark",

    "projects.eyebrow": "Projects",
    "projects.title": "Experiments, prototypes and independent initiatives.",
    "projects.lede": "Selected work from across the studio — products in progress, explorations and side quests.",
    "pj.tagA": "Flagship product",
    "pj.tagB": "Exploration",
    "pj1.t": "MOVIIEA",
    "pj1.d": "A movie streaming application — in active development.",
    "pj2.t": "MUSIIEA",
    "pj2.d": "An audio player application — in active development.",
    "pj3.t": "DOCIIEA",
    "pj3.d": "A document reader and editor — in active development.",
    "pj4.t": "AI experiments",
    "pj4.d": "Hands-on exploration of emerging artificial intelligence — what it can do for creative work, and where it falls short.",
    "pj5.t": "Sound & music sketches",
    "pj5.d": "Small musical experiments from the studio's creative space — fragments that may one day grow into something more.",
    "pj6.t": "Words & visual notes",
    "pj6.d": "Writing and visual expression — observations, fragments and studies in seeing.",
    "projects.note": "Some projects will grow into products. Some exist to teach us something. Both matter.",

    "journal.eyebrow": "Journal",
    "journal.title": "Articles, notes and observations.",
    "journal.lede": "Development notes, observations and ideas from the studio.",

    "contact.eyebrow": "Contact",
    "contact.title": "Say hello.",
    "contact.lede": "For professional enquiries, collaborations or anything else — we would love to hear from you.",
    "contact.email.t": "Email",
    "contact.email.d": "For enquiries and collaborations:",
    "contact.form.t": "Send a message",
    "contact.form.d": "This form opens your own email app with the message prepared — nothing is stored on this website.",
    "contact.form.name": "Your name",
    "contact.form.email": "Email address",
    "contact.form.subject": "Subject",
    "contact.form.msg": "Your message",
    "contact.form.send": "Compose email",
    "contact.form.err": "Please fill in every field.",
    "contact.reply.t": "Response time",
    "contact.reply.d": "We read everything and reply when we can — usually within a few days.",
    "contact.socials.t": "Elsewhere",

    "privacy.eyebrow": "Privacy",
    "privacy.title": "Privacy & data",
    "privacy.updated": "Last updated: November 2026",
    "privacy.s1.t": "The short version",
    "privacy.s1.d": "This website collects no personal data. There are no analytics, no tracking cookies and no advertising scripts. What you read here stays between you and your browser.",
    "privacy.s2.t": "What is stored on your device",
    "privacy.s2.d": "One thing only: your language preference. When you choose English or Bengali, the choice is saved in your browser's local storage so the site opens in your language next time. Clearing your browser data removes it.",
    "privacy.s3.t": "Third-party services",
    "privacy.s3.d": "This site loads fonts from Google Fonts. To do that, your browser connects directly to Google's servers, which may see your IP address. No other third-party services are used.",
    "privacy.s4.t": "Contacting us",
    "privacy.s4.d": "If you contact us by email, we use your address only to reply to you. Correspondence is not added to any mailing list.",
    "privacy.s5.t": "Your control",
    "privacy.s5.d": "You stay in control: clear your browser data at any time to remove the saved language, or block fonts in your browser settings. The site keeps working either way.",
    "privacy.s6.t": "Changes to this policy",
    "privacy.s6.d": "If this policy changes, the update will be published on this page with a new date. Questions are always welcome through our contact page.",

    "nf.title": "Lost signal.",
    "nf.sub": "This page does not exist — but the studio is still transmitting.",
    "nf.home": "Back to home"
  },

  "bn": {
    "brand.name": "AVIOIVA",
    "brand.tagline": "প্রযুক্তি • মিডিয়া • সৃজনশীলতা",
    "brand.motto": "স্বভাবে স্বাধীন। নকশায় সচেতন।",

    "nav.home": "হোম",
    "nav.about": "পরিচিতি",
    "nav.products": "প্রোডাক্ট",
    "nav.studio": "ক্রিয়েটিভ স্টুডিও",
    "nav.projects": "প্রজেক্ট",
    "nav.journal": "জার্নাল",
    "nav.contact": "যোগাযোগ",
    "nav.privacy": "প্রাইভেসি",

    "a11y.menu": "মেনু",
    "a11y.lang": "ভাষা পরিবর্তন",
    "a11y.brand": "AVIOIVA — হোমে ফিরুন",

    "common.learnMore": "আরও জানুন",
    "common.readPost": "পোস্টটি পড়ুন",
    "common.backJournal": "জার্নালে ফিরুন",
    "common.allPosts": "সব পোস্ট",
    "common.contactBtn": "যোগাযোগ করুন",
    "common.statusCurrent": "বর্তমান লাইনআপে",
    "common.availSoon": "প্রাপ্যতার বিবরণ এখানে ঘোষণা করা হবে।",

    "footer.blurb": "M. শিবলি নোমান প্রতিষ্ঠিত একটি স্বাধীন ডিজিটাল ও ক্রিয়েটিভ স্টুডিও — এক পরিচয়ের অধীনে প্রযুক্তি, মিডিয়া ও সৃজনশীলতা।",
    "footer.explore": "ঘুরে দেখুন",
    "footer.products": "প্রোডাক্ট",
    "footer.connect": "সংযোগ",
    "footer.rights": "© ২০২৬ AVIOIVA। সর্বস্বত্ব সংরক্ষিত।",

    "meta.home.title": "AVIOIVA — প্রযুক্তি • মিডিয়া • সৃজনশীলতা",
    "meta.home.desc": "AVIOIVA একটি স্বাধীন ডিজিটাল ও ক্রিয়েটিভ স্টুডিও — এক পরিচয়ের অধীনে প্রযুক্তি, সফটওয়্যার উন্নয়ন, মিডিয়া প্রোডাকশন ও সৃজনশীল অন্বেষণ।",
    "meta.about.title": "পরিচিতি — AVIOIVA",
    "meta.about.desc": "AVIOIVA-র পেছনের গল্প, পরিচয় ও দৃষ্টিভঙ্গি।",
    "meta.products.title": "প্রোডাক্ট — AVIOIVA",
    "meta.products.desc": "MOVIIEA, MUSIIEA ও DOCIIEA — সরলতা, ব্যবহারযোগ্যতা ও কার্যকারিতাকে কেন্দ্র করে তৈরি সফটওয়্যার।",
    "meta.studio.title": "ক্রিয়েটিভ স্টুডিও — AVIOIVA",
    "meta.studio.desc": "AVIOIVA-র ডকুমেন্টারি প্রোডাকশন, ভিজ্যুয়াল স্টোরিটেলিং ও ডিজিটাল মিডিয়া।",
    "meta.projects.title": "প্রজেক্ট — AVIOIVA",
    "meta.projects.desc": "AVIOIVA-র পরীক্ষা-নিরীক্ষা, প্রোটোটাইপ ও স্বাধীন উদ্যোগ।",
    "meta.journal.title": "জার্নাল — AVIOIVA",
    "meta.journal.desc": "স্টুডিও থেকে প্রবন্ধ, ডেভেলপমেন্ট নোট, পর্যবেক্ষণ ও আইডিয়া।",
    "meta.contact.title": "যোগাযোগ — AVIOIVA",
    "meta.contact.desc": "পেশাদার জিজ্ঞাসা ও সহযোগিতা — AVIOIVA-র সাথে যোগাযোগ করুন।",
    "meta.privacy.title": "প্রাইভেসি — AVIOIVA",
    "meta.privacy.desc": "AVIOIVA ওয়েবসাইটের প্রাইভেসি ও ডেটা পদ্ধতি।",
    "meta.post1.title": "AVIOIVA কেন গড়ে উঠেছে — AVIOIVA জার্নাল",
    "meta.post2.title": "শান্ত সফটওয়্যারের জন্য ডিজাইন — AVIOIVA জার্নাল",
    "meta.post3.title": "দুই ভাষা, এক কণ্ঠস্বর — AVIOIVA জার্নাল",
    "meta.notfound.title": "পৃষ্ঠা পাওয়া যায়নি — AVIOIVA",

    "home.hero.eyebrow": "স্বাধীন ডিজিটাল ও ক্রিয়েটিভ স্টুডিও",
    "home.hero.t1": "প্রযুক্তি।",
    "home.hero.t2": "মিডিয়া।",
    "home.hero.t3": "সৃজনশীলতা।",
    "home.hero.lede": "M. শিবলি নোমান প্রতিষ্ঠিত AVIOIVA একটি স্বাধীন ডিজিটাল ও ক্রিয়েটিভ স্টুডিও — একই পরিচয়ের অধীনে প্রযুক্তি, সফটওয়্যার উন্নয়ন, মিডিয়া প্রোডাকশন এবং সৃজনশীল অন্বেষণকে একত্রিত করে।",
    "home.hero.cta1": "আমাদের প্রোডাক্ট দেখুন",
    "home.hero.cta2": "আমাদের গল্প",
    "home.chip1": "মুভি স্ট্রিমিং",
    "home.chip2": "অডিও প্লেয়ার",
    "home.chip3": "ডকুমেন্ট এডিটর",
    "alt.hero": "অন্ধকার পটভূমিতে নীল-সায়ান আলোর প্রবাহিত বিমূর্ত শিল্পকর্ম",

    "home.pillars.eyebrow": "AVIOIVA যা করে",
    "home.pillars.title": "তিনটি কারুকাজ, একটি পরিচয়।",
    "home.pillars.lede": "প্রযুক্তি, মিডিয়া ও সৃজনশীলতা এখানে আলাদা বিভাগ নয় — একটি আরেকটিকে পুষ্ট করে।",
    "home.p1.t": "প্রযুক্তি ও সফটওয়্যার উন্নয়ন",
    "home.p1.d": "সরলতা, ব্যবহারযোগ্যতা ও কার্যকারিতাকে কেন্দ্র করে তৈরি ডিজিটাল প্রোডাক্ট — এমন সফটওয়্যার যা আপনার প্রতিদিনের সঙ্গী হওয়ার যোগ্য।",
    "home.p2.t": "মিডিয়া ও ডিজিটাল স্টোরিটেলিং",
    "home.p2.d": "ডকুমেন্টারি প্রোডাকশন, ভিজ্যুয়াল স্টোরিটেলিং ও ডিজিটাল মিডিয়া — জটিল বিষয়গুলো যত্নের সাথে উপস্থাপন।",
    "home.p3.t": "সৃজনশীলতা ও অন্বেষণ",
    "home.p3.d": "সঙ্গীত, লেখা, ভিজ্যুয়াল অভিব্যক্তি এবং কৃত্রিম বুদ্ধিমত্তাসহ উদীয়মান প্রযুক্তির সঙ্গে পরীক্ষা-নিরীক্ষা।",

    "home.feat.eyebrow": "প্রোডাক্ট",
    "home.feat.title": "কাজের জন্যই তৈরি।",
    "home.feat.lede": "বর্তমান লাইনআপ — খুঁটিনাটির যত্নে ডিজাইন করা ব্যবহারিক সফটওয়্যার।",

    "prod.mov.one": "একটি মুভি স্ট্রিমিং অ্যাপ্লিকেশন।",
    "prod.mov.desc": "MOVIIEA তৈরি হয়েছে নির্বিঘ্ন দর্শনের জন্য — পরিচ্ছন্ন ও নিবিষ্ট উপায়ে মুভি ব্রাউজ ও স্ট্রিম করার অভিজ্ঞতা, যেখানে আপনার আর ছবির মাঝে অপ্রয়োজনীয় কিছুই নেই।",
    "prod.mov.f1": "পরিচ্ছন্ন ব্রাউজিং ও আবিষ্কার",
    "prod.mov.f2": "মসৃণ, বিভ্রান্তিমুক্ত প্লেব্যাক",
    "prod.mov.f3": "ব্যক্তিগত ওয়াচলিস্ট",
    "prod.mov.f4": "প্রতিদিনের ব্যবহারের জন্য ডিজাইন করা",
    "prod.mus.one": "একটি অডিও প্লেয়ার অ্যাপ্লিকেশন।",
    "prod.mus.desc": "MUSIIEA আপনার অডিওর জন্য শান্ত, সক্ষম একটি ঠিকানা — আপনার লাইব্রেরি ও প্লেলিস্ট, গোছানো ও সুন্দরভাবে উপস্থাপিত।",
    "prod.mus.f1": "আপনার লাইব্রেরি, সুন্দরভাবে গোছানো",
    "prod.mus.f2": "প্লেলিস্ট ও কিউ নিয়ন্ত্রণ",
    "prod.mus.f3": "পরিচ্ছন্ন, নিবিষ্ট ইন্টারফেস",
    "prod.mus.f4": "দীর্ঘ শোনার সেশনের জন্য তৈরি",
    "prod.doc.one": "সাধারণ ডকুমেন্ট ফরম্যাট সমর্থনকারী একটি ডকুমেন্ট রিডার ও এডিটর।",
    "prod.doc.desc": "DOCIIEA আপনার ব্যবহৃত ডকুমেন্ট খোলে, পড়ে ও সম্পাদনা করে — প্রতিদিন যে সাধারণ ফরম্যাটগুলোর মুখোমুখি হন, তার জন্য একটি অ্যাপ্লিকেশন।",
    "prod.doc.f1": "সাধারণ ডকুমেন্ট ফরম্যাট সমর্থন করে",
    "prod.doc.f2": "এক জায়গায় পড়া ও সম্পাদনা",
    "prod.doc.f3": "সহজ, পরিচিত ইন্টারফেস",
    "prod.doc.f4": "প্রতিদিনের ডকুমেন্টে মনোযোগী",

    "home.phil.eyebrow": "দর্শন",
    "home.phil.title": "তিনটি নীতি, সহজভাবে।",
    "home.phil.c1.t": "কাজের",
    "home.phil.c1.d": "লক্ষ্য আরও বেশি প্রোডাক্ট নয় — লক্ষ্য এমন সবকিছু যা সত্যিকার অর্থে কাজে লাগে।",
    "home.phil.c2.t": "সহজলভ্য",
    "home.phil.c2.d": "প্রযুক্তি হওয়া উচিত সবার নাগালে — বোঝা সহজ, ব্যবহার সহজ।",
    "home.phil.c3.t": "সচেতন নকশায়",
    "home.phil.c3.d": "খুঁটিনাটির যত্নই পার্থক্য গড়ে দেয় শুধু তৈরি হওয়া আর ভালোভাবে তৈরি হওয়ার মধ্যে।",

    "home.quote": "লক্ষ্য কেবল আরও ডিজিটাল প্রোডাক্ট বানানো বা আরও কনটেন্ট তৈরি করা নয় — লক্ষ্য উদ্দেশ্য, খুঁটিনাটির যত্ন ও প্রকৃত উপযোগিতা নিয়ে কিছু তৈরি করা।",

    "home.journal.eyebrow": "জার্নাল",
    "home.journal.title": "স্টুডিওর নোট।",

    "home.cta.title": "এমন কোনো আইডিয়া আছে যা গড়ে তোলার মতো?",
    "home.cta.sub": "পেশাদার জিজ্ঞাসা ও সহযোগিতার জন্য AVIOIVA সবসময় উন্মুক্ত।",

    "post1.title": "AVIOIVA কেন গড়ে উঠেছে",
    "post1.date": "০২ নভেম্বর ২০২৬",
    "post1.tag": "স্টুডিও নোট",
    "post1.exc": "উদ্দেশ্য নিয়ে একটি নোট: কেন স্টুডিও প্রযুক্তি, মিডিয়া ও সৃজনশীলতাকে এক পরিচয়ে আনে।",
    "post1.b1": "AVIOIVA-র শুরু একটি সরল অস্বস্তি থেকে: অনেক সফটওয়্যারই মনে হয় বাধার মতো, আর অনেক কনটেন্টই মনে হয় শব্দের স্তূপ। স্টুডিওটি সেই অস্বস্তিরই একটি উত্তর হিসেবে গড়ে উঠেছে।",
    "post1.b2": "ধারণাটি হলো প্রযুক্তি, মিডিয়া ও সৃজনশীলতাকে এক পরিচয়ের অধীনে আনা — কারণ এগুলো আসলে আলাদা কাজ নয়। একটি ডকুমেন্টারির সফটওয়্যারের মতোই কাঠামো দরকার। সফটওয়্যারের সিনেমার মতোই গল্প বলা দরকার। সৃজনশীলতা সেই সংযোগকারী টিস্যু।",
    "post1.b3": "তাই লক্ষ্য পরিমাণ নয়। আরও বেশি প্রোডাক্ট ছাড়া বা আরও বেশি পোস্ট প্রকাশ করা নয়। লক্ষ্য উদ্দেশ্য, খুঁটিনাটির যত্ন ও প্রকৃত উপযোগিতা নিয়ে কিছু তৈরি করা — এবং পথে চলতে চলতে প্রকাশ্যে শিখে যাওয়া।",
    "post1.b4": "যদি কথাগুলো হৃদয়ঙ্গম হয়, তাহলে জার্নালই হবে সেই জায়গা যেখানে চিন্তাগুলো প্রকাশ্যে গড়ে ওঠে: ডেভেলপমেন্ট নোট, পর্যবেক্ষণ এবং তৈরি হওয়ার সাথে সাথে আইডিয়া।",
    "post2.title": "শান্ত সফটওয়্যারের জন্য ডিজাইন",
    "post2.date": "১৮ অক্টোবর ২০২৬",
    "post2.tag": "উন্নয়ন",
    "post2.exc": "কেন সেরা ইন্টারফেস আপনার মনোযোগকে সম্মান করে — আর MOVIIEA, MUSIIEA ও DOCIIEA কীভাবে সেই নীতি মানে।",
    "post2.b1": "সেরা টুলগুলো হলো সেগুলোই যেগুলো আপনি খেয়ালই করেন না। একটি প্লেয়ারের অভিনয় করা উচিত নয়; একটি রিডারের বাধা দেওয়া উচিত নয়। আমরা একে বলি শান্ত সফটওয়্যার — এমন ইন্টারফেস যা আপনার মনোযোগকে সম্মান করে, প্রতিযোগিতার পাত্র করে না।",
    "post2.b2": "শান্ত মানে ফাঁকা নয়। শান্ত মানে প্রতিটি উপাদানকে নিজের জায়গা অর্জন করতে হয়: এটি কি কাউকে দেখতে, শুনতে, পড়তে বা লিখতে সাহায্য করে? না হলে, এটি বাদ। সরলতা, ব্যবহারযোগ্যতা ও কার্যকারিতা — এই তিনটি ফিল্টারের মধ্য দিয়েই প্রতিটি ফিচার যায়।",
    "post2.b3": "এই পদ্ধতিই বর্তমান লাইনআপের রূপ ঠিক করেছে। MOVIIEA ব্রাউজিং পরিচ্ছন্ন রাখে যাতে মূল আকর্ষণ হয় ছবিটাই। MUSIIEA আপনার লাইব্রেরিকে বোমাবর্ষণ নয়, গোছানোর জিনিস মনে করে। DOCIIEA পড়া ও সম্পাদনা রাখে এক পরিচিত, সাধারণ জায়গায় — এবং এটাই আসল কথা।",
    "post2.b4": "এর কোনোটিই বিপ্লবী নয়। এটাই আসল কথা। কাজের, সহজলভ্য ও সচেতনভাবে ডিজাইন করা — এটি একটি শান্ত প্রতিশ্রুতি — এবং দাবিদারও।",
    "post3.title": "দুই ভাষা, এক কণ্ঠস্বর",
    "post3.date": "৩০ সেপ্টেম্বর ২০২৬",
    "post3.tag": "ডিজাইন",
    "post3.exc": "প্রথম দিন থেকেই ইংরেজি ও বাংলা — ডিফল্টভাবে দ্বিভাষিক হওয়া বাস্তবে কী বোঝায়।",
    "post3.b1": "AVIOIVA প্রথম দিন থেকেই ইংরেজি ও বাংলা—দুই ভাষায় প্রকাশ করে। এটি ওয়েবসাইটের সাথে জোড়া লাগানো কোনো অনুবাদ প্রকল্প নয় — এটি স্টুডিও যেভাবে চিন্তা করে, তারই অংশ। বৃহত্তর দর্শক দুই ভাষাতেই সমান যত্ন পাওয়ার যোগ্য।",
    "post3.b2": "বাংলা ইংরেজির পরিশিষ্ট নয়, আর ডিজাইন তা-ই মানে: দুই ভাষাতেই টাইপ, স্পেসিং ও লেআউট যাচাই করা হয়, এবং আপনার বেছে নেওয়া ভাষা পরবর্তী ভিজিটেও মনে রাখা হয়।",
    "post3.b3": "ব্যবহারিক সুবিধাও আছে। দুটি ব্যাকরণে, দুই ধরনের পাঠের ছন্দে একই কথা দুবার বলতে হলে আইডিয়া আরও ঝকঝকে হয়। কিছু কথা ইংরেজিতে বলা সহজ; আবার কিছু সত্য কেবল বাংলায়ই হৃদয়ছোঁয়া।",
    "post3.b4": "সামনে যাওয়ার পথে, নতুন পৃষ্ঠা ও প্রোডাক্ট ডিফল্টভাবেই দ্বিভাষিক হবে। দুই ভাষা, এক কণ্ঠস্বর — দুই ভাষাতেই একই প্রতিশ্রুতি।",

    "about.eyebrow": "AVIOIVA সম্পর্কে",
    "about.title": "একটি পরিচয়, বহু কারুকাজ।",
    "about.lede": "ব্র্যান্ডের পেছনের গল্প, পরিচয় ও দৃষ্টিভঙ্গি।",
    "about.s1": "AVIOIVA হলো M. শিবলি নোমান প্রতিষ্ঠিত একটি স্বাধীন ডিজিটাল ও ক্রিয়েটিভ স্টুডিও। এর উদ্দেশ্য প্রযুক্তি, সফটওয়্যার উন্নয়ন, মিডিয়া প্রোডাকশন ও সৃজনশীল অন্বেষণকে এক পরিচয়ের — এক কর্মপদ্ধতির — অধীনে একত্রিত করা।",
    "about.s2": "স্টুডিওর ভিত্তি একটি সরল বিশ্বাস: প্রযুক্তি হওয়া উচিত কাজের, সহজলভ্য এবং সচেতনভাবে ডিজাইন করা। সেই বিশ্বাসই গড়ে তোলা সফটওয়্যার, বলা গল্প ও করা পরীক্ষা-নিরীক্ষার রূপ ঠিক করে।",
    "about.s3": "স্বাধীনতা এখানে গুরুত্বপূর্ণ। এটি AVIOIVA-কে যত্ন নিয়ে প্রজেক্ট বেছে নেওয়ার, নিজের ছন্দে কাজ করার এবং মানদণ্ড পূরণ না করলে যেকোনো কিছুতে ‘না’ বলার সুযোগ দেয়: উদ্দেশ্য, খুঁটিনাটির যত্ন ও প্রকৃত উপযোগিতা।",
    "about.vision.t": "দৃষ্টিভঙ্গি",
    "about.vision.d": "ব্যবহারিক ডিজিটাল প্রোডাক্ট ও অর্থবহ সৃজনশীল অভিজ্ঞতা তৈরি করা — এবং দুটির জন্যই মানদণ্ড উঁচু রাখা।",
    "about.values.eyebrow": "যা আমরা বিশ্বাস করি",
    "about.values.title": "কাজের রূপ করে এমন মূল্যবোধ।",
    "about.v1.t": "পরিমাণের চেয়ে উদ্দেশ্য",
    "about.v1.d": "কম জিনিস, অর্থপূর্ণ উদ্দেশ্যে তৈরি।",
    "about.v2.t": "খুঁটিনাটির প্রতি মনোযোগ",
    "about.v2.d": "খুঁটিনাটিই ডিজাইন।",
    "about.v3.t": "প্রকৃত উপযোগিতা",
    "about.v3.d": "চমকপ্রদ হওয়ার চেয়ে কাজে লাগা ভালো।",
    "about.v4.t": "সহজলভ্যতা",
    "about.v4.d": "আরও মানুষের জন্য, আরও ভাষায়।",
    "about.founder.t": "প্রতিষ্ঠাতা",
    "about.founder.role": "প্রতিষ্ঠাতা, AVIOIVA",
    "about.founder.bio": "প্রযুক্তি, মিডিয়া ও সৃজনশীলতাকে এক পরিচয়ের অধীনে আনার জন্য AVIOIVA প্রতিষ্ঠা করেন — যত্নের সাথে ব্যবহারিক প্রোডাক্ট তৈরি ও গল্প বলার জন্য।",

    "products.eyebrow": "প্রোডাক্ট",
    "products.title": "সফটওয়্যার, সহজভাবে।",
    "products.lede": "AVIOIVA সরলতা, ব্যবহারযোগ্যতা ও কার্যকারিতাকে কেন্দ্র করে ডিজাইন করা ডিজিটাল প্রোডাক্ট তৈরি করে।",
    "products.note": "স্টুডিও নতুন সফটওয়্যার আইডিয়া ও ব্যবহারিক ডিজিটাল সমাধান অন্বেষণ চালিয়ে যাচ্ছে।",

    "studio.eyebrow": "ক্রিয়েটিভ স্টুডিও",
    "studio.title": "গল্প, যত্নে বলা।",
    "studio.lede": "AVIOIVA ডকুমেন্টারি প্রোডাকশন, ভিজ্যুয়াল স্টোরিটেলিং ও ডিজিটাল মিডিয়া অন্বেষণ করে — জটিল বিষয়গুলোকে আকর্ষণীয়, তথ্যবহুল ও যত্নে গবেষণা করা কনটেন্টের মাধ্যমে উপস্থাপনের লক্ষ্যে।",
    "studio.focus.eyebrow": "কাজের ক্ষেত্র",
    "studio.focus.title": "মনোযোগ যেখানে যায়।",
    "studio.f1.t": "ডকুমেন্টারি প্রোডাকশন",
    "studio.f1.d": "প্রকৃত বিষয়, ধৈর্য ও সততার সাথে উপস্থাপন।",
    "studio.f2.t": "ভিজ্যুয়াল স্টোরিটেলিং",
    "studio.f2.d": "চিত্র, ছন্দ ও কাঠামো একসাথে কাজ করে।",
    "studio.f3.t": "ডিজিটাল মিডিয়া",
    "studio.f3.d": "মানুষ আসলে যেভাবে দেখে, সেভাবে তৈরি ফরম্যাট।",
    "studio.f4.t": "গবেষণানির্ভর কনটেন্ট",
    "studio.f4.d": "যত্নে সংগৃহীত, যত্নে যাচাই করা।",
    "studio.process.eyebrow": "প্রক্রিয়া",
    "studio.process.title": "একটি গল্প কীভাবে দাঁড়ায়।",
    "studio.st1.t": "প্রথমে গবেষণা",
    "studio.st1.d": "ক্যামেরা তোলার আগে বিষয়টি বোঝা।",
    "studio.st2.t": "বয়ান দাঁড় করানো",
    "studio.st2.d": "জটিলতাকে স্পষ্ট করে এমন সূত্র খুঁজে বের করা।",
    "studio.st3.t": "প্রোডাকশন ও কারুকাজ",
    "studio.st3.d": "খুঁটিনাটির যত্নে শুটিং ও সম্পাদনা।",
    "studio.st4.t": "যত্নের সাথে প্রকাশ",
    "studio.st4.d": "এমন কাজ প্রকাশ করা যা নির্ভুল ও সৎ।",
    "studio.show.t": "নির্বাচিত কাজ শীঘ্রই এই পৃষ্ঠায়।",
    "studio.show.d": "ডকুমেন্টারি ও মিডিয়া প্রজেক্ট প্রকাশের সাথে সাথে এখানে দেখানো হবে। সহযোগিতার জন্য যোগাযোগ করুন।",
    "alt.studio": "অন্ধকার পরিসরে সরল জ্যামিতিক আলোর রূপ",
    "alt.media": "অন্ধকারে আলোর সিনেমাটিক রশ্মি",

    "projects.eyebrow": "প্রজেক্ট",
    "projects.title": "পরীক্ষা-নিরীক্ষা, প্রোটোটাইপ ও স্বাধীন উদ্যোগ।",
    "projects.lede": "স্টুডিওর বিভিন্ন প্রান্ত থেকে নির্বাচিত কাজ — চলমান প্রোডাক্ট, অন্বেষণ ও পার্শ্ব উদ্যোগ।",
    "pj.tagA": "প্রধান প্রোডাক্ট",
    "pj.tagB": "অন্বেষণ",
    "pj1.t": "MOVIIEA",
    "pj1.d": "একটি মুভি স্ট্রিমিং অ্যাপ্লিকেশন — সক্রিয়ভাবে নির্মাণাধীন।",
    "pj2.t": "MUSIIEA",
    "pj2.d": "একটি অডিও প্লেয়ার অ্যাপ্লিকেশন — সক্রিয়ভাবে নির্মাণাধীন।",
    "pj3.t": "DOCIIEA",
    "pj3.d": "একটি ডকুমেন্ট রিডার ও এডিটর — সক্রিয়ভাবে নির্মাণাধীন।",
    "pj4.t": "এআই পরীক্ষা-নিরীক্ষা",
    "pj4.d": "উদীয়মান কৃত্রিম বুদ্ধিমত্তার ব্যবহারিক অন্বেষণ — সৃজনশীল কাজে এটি কী করতে পারে, আর কোথায় এর সীমাবদ্ধতা।",
    "pj5.t": "শব্দ ও সঙ্গীতের স্কেচ",
    "pj5.d": "স্টুডিওর সৃজনশীল পরিসর থেকে ছোট ছোট সঙ্গীত পরীক্ষা — ভবিষ্যতে যা বড় কিছুতে রূপ নিতে পারে।",
    "pj6.t": "লেখা ও ভিজ্যুয়াল নোট",
    "pj6.d": "লেখা ও ভিজ্যুয়াল অভিব্যক্তি — পর্যবেক্ষণ, খণ্ডচিত্র ও দেখার অনুশীলন।",
    "projects.note": "কিছু প্রজেক্ট প্রোডাক্টে রূপ নেবে। কিছু আমাদের শেখার জন্যই আছে। দুটোই সমান গুরুত্বপূর্ণ।",

    "journal.eyebrow": "জার্নাল",
    "journal.title": "প্রবন্ধ, নোট ও পর্যবেক্ষণ।",
    "journal.lede": "স্টুডিও থেকে ডেভেলপমেন্ট নোট, পর্যবেক্ষণ ও আইডিয়া।",

    "contact.eyebrow": "যোগাযোগ",
    "contact.title": "হ্যালো বলুন।",
    "contact.lede": "পেশাদার জিজ্ঞাসা, সহযোগিতা বা অন্য যেকোনো কিছুর জন্য — আপনার কাছ থেকে খবর পেতে আমরা আনন্দিত হব।",
    "contact.email.t": "ইমেইল",
    "contact.email.d": "জিজ্ঞাসা ও সহযোগিতার জন্য:",
    "contact.form.t": "বার্তা পাঠান",
    "contact.form.d": "এই ফর্মটি প্রস্তুত বার্তাসহ আপনার নিজের ইমেইল অ্যাপ খোলে — এই ওয়েবসাইটে কিছুই সংরক্ষিত হয় না।",
    "contact.form.name": "আপনার নাম",
    "contact.form.email": "ইমেইল ঠিকানা",
    "contact.form.subject": "বিষয়",
    "contact.form.msg": "আপনার বার্তা",
    "contact.form.send": "ইমেইল তৈরি করুন",
    "contact.form.err": "অনুগ্রহ করে সব ঘর পূরণ করুন।",
    "contact.reply.t": "উত্তরের সময়",
    "contact.reply.d": "আমরা সবকিছু পড়ি এবং পারলেই উত্তর দিই — সাধারণত কয়েক দিনের মধ্যে।",
    "contact.socials.t": "অন্যত্র",

    "privacy.eyebrow": "প্রাইভেসি",
    "privacy.title": "প্রাইভেসি ও ডেটা",
    "privacy.updated": "সর্বশেষ হালনিয়াদ: নভেম্বর ২০২৬",
    "privacy.s1.t": "সংক্ষেপে",
    "privacy.s1.d": "এই ওয়েবসাইট কোনো ব্যক্তিগত ডেটা সংগ্রহ করে না। এখানে কোনো অ্যানালিটিক্স, ট্র্যাকিং কুকি বা বিজ্ঞাপন স্ক্রিপ্ট নেই। আপনি এখানে যা পড়েন, তা থাকে আপনার ব্রাউজারের মধ্যেই।",
    "privacy.s2.t": "আপনার ডিভাইসে যা সংরক্ষিত হয়",
    "privacy.s2.d": "মাত্র একটি জিনিস: আপনার ভাষার পছন্দ। আপনি ইংরেজি বা বাংলা বেছে নিলে, সেই পছন্দ আপনার ব্রাউজারের লোকাল স্টোরেজে সংরক্ষিত হয় যাতে পরবর্তী সময়ে সাইট আপনার ভাষায় খোলে। ব্রাউজার ডেটা পরিষ্কার করলে তা মুছে যায়।",
    "privacy.s3.t": "তৃতীয় পক্ষের সেবা",
    "privacy.s3.d": "এই সাইট Google Fonts থেকে ফন্ট লোড করে। এর জন্য আপনার ব্রাউজার সরাসরি Google-এর সার্ভারের সাথে সংযোগ করে, যারা আপনার আইপি অ্যাড্রেস দেখতে পায়। এর বাইরে অন্য কোনো তৃতীয় পক্ষের সেবা ব্যবহৃত হয় না।",
    "privacy.s4.t": "আমাদের সাথে যোগাযোগ",
    "privacy.s4.d": "ইমেইলে আমাদের সাথে যোগাযোগ করলে, আপনার ঠিকানা ব্যবহৃত হয় শুধু উত্তর দেওয়ার জন্য। কোনো করেসপন্ডেন্স কোনো মেইলিং লিস্টে যোগ করা হয় না।",
    "privacy.s5.t": "আপনার নিয়ন্ত্রণ",
    "privacy.s5.d": "নিয়ন্ত্রণ আপনার হাতেই: সংরক্ষিত ভাষা মুছতে যেকোনো সময় ব্রাউজার ডেটা পরিষ্কার করুন, বা ব্রাউজার সেটিংস থেকে ফন্ট ব্লক করুন। যেভাবেই হোক, সাইট কাজ করতে থাকবে।",
    "privacy.s6.t": "এই নীতিতে পরিবর্তন",
    "privacy.s6.d": "এই নীতির পরিবর্তন হলে, নতুন তারিখসহ হালনিয়াদ এই পৃষ্ঠায় প্রকাশ করা হবে। প্রশ্ন সবসময় স্বাগত — আমাদের যোগাযোগ পৃষ্ঠায়।",

    "nf.title": "সংযোগ বিচ্ছিন্ন।",
    "nf.sub": "এই পৃষ্ঠাটি নেই — তবে স্টুডিও এখনও সংকেত পাঠাচ্ছে।",
    "nf.home": "হোমে ফিরুন"
  }
} /*I18N-END*/;

/* ---------- i18n engine ---------- */
(function () {
  let lang = "en";

  function dict(l) { return STRINGS[l] || STRINGS.en; }

  function apply(l) {
    lang = STRINGS[l] ? l : "en";
    const d = dict(lang);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const v = d[el.getAttribute("data-i18n")];
      if (typeof v === "string") el.textContent = v;
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const v = d[el.getAttribute("data-i18n-html")];
      if (typeof v === "string") el.innerHTML = v;
    });
    document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      el.getAttribute("data-i18n-attr").split(",").forEach((pair) => {
        const parts = pair.split(":");
        if (parts.length !== 2) return;
        const attr = parts[0].trim();
        const key = parts[1].trim();
        const v = d[key];
        if (typeof v === "string") el.setAttribute(attr, v);
      });
    });

    document.documentElement.lang = lang;
    document.body.classList.toggle("bn", lang === "bn");

    const page = document.body.getAttribute("data-page") || "";
    if (d["meta." + page + ".title"]) document.title = d["meta." + page + ".title"];
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && d["meta." + page + ".desc"]) metaDesc.setAttribute("content", d["meta." + page + ".desc"]);

    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-lang") === lang);
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false");
    });

    try { localStorage.setItem("avioiva-lang", lang); } catch (e) { /* private mode */ }
  }

  function detect() {
    try {
      const q = new URLSearchParams(window.location.search).get("lang");
      if (q && STRINGS[q]) return q;
      const saved = localStorage.getItem("avioiva-lang");
      if (saved && STRINGS[saved]) return saved;
    } catch (e) { /* file:// or private mode */ }
    return "en";
  }

  // Language buttons
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => apply(btn.getAttribute("data-lang")));
  });

  // Mobile navigation
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("primary-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      })
    );
  }

  // Highlight current page in navigation
  const scope = document.body.getAttribute("data-nav") || document.body.getAttribute("data-page") || "";
  document.querySelectorAll(".site-nav > a[data-nav]").forEach((a) => {
    if (a.getAttribute("data-nav") === scope) a.classList.add("active");
  });

  // Reveal on scroll
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            entry.target.style.transitionDelay = (entry.target.dataset.d || 0) + "ms";
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in"));
  }

  // Contact form → mailto composer
  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.querySelector("[name=name]").value.trim();
      const email = form.querySelector("[name=email]").value.trim();
      const subject = form.querySelector("[name=subject]").value.trim();
      const msg = form.querySelector("[name=message]").value.trim();
      const out = document.getElementById("form-msg");
      if (!name || !email || !msg) {
        if (out) out.textContent = dict(lang)["contact.form.err"];
        return;
      }
      const body = msg + "\n\n— " + name + " (" + email + ")";
      const subj = subject || ("AVIOIVA — " + name);
      window.location.href =
        "mailto:hello@avioiva.com?subject=" + encodeURIComponent(subj) + "&body=" + encodeURIComponent(body);
      if (out) out.textContent = "";
    });
  }

  apply(detect());
})();
