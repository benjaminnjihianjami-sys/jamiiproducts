export type BlogSection = {
  heading: string;
  paragraphs: string[];
};

export type BlogPost = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  deck: string;
  author: string;
  publishedAt: string;
  readTime: string;
  coverImage: string;
  coverAlt: string;
  featured: boolean;
  tags: string[];
  highlights: string[];
  sections: BlogSection[];
};

function randomImage(file: string) {
  return `/random/${encodeURIComponent(file)}`;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "how-jamii-designs-packaging-that-feels-premium-and-practical",
    category: "Packaging",
    title: "How Jamii designs packaging that feels premium and practical.",
    excerpt:
      "Good packaging should protect, present, and communicate value. Jamii approaches that balance through material choices, usability, and careful finishing.",
    deck:
      "Behind every finished bag, envelope, or cake box is a practical design process shaped by customer use, durability, and visual polish.",
    author: "Jamii Editorial Team",
    publishedAt: "2026-04-15",
    readTime: "6 min read",
    coverImage: randomImage("527385788_1333446555450220_545167249267181075_n.jpg"),
    coverAlt: "Jamii paper products displayed together",
    featured: true,
    tags: ["Packaging", "Design", "Paper goods"],
    highlights: [
      "Durability matters as much as appearance.",
      "The best packaging solutions are shaped by real use cases.",
      "Small finishing details change how a product is perceived.",
    ],
    sections: [
      {
        heading: "Start with the use, not the trend",
        paragraphs: [
          "Jamii's packaging process begins with the context in which a product will actually be used. A gift bag, a cake box, and a business envelope all carry different expectations for strength, texture, and presentation.",
          "That means design decisions are anchored in function first. The result is packaging that looks thoughtful because it is built around real needs rather than decoration alone.",
        ],
      },
      {
        heading: "Material and finishing work together",
        paragraphs: [
          "Customers often notice the print or the shape first, but long-term satisfaction usually comes from how a product holds up in the hand. Weight, fold quality, edge finish, and handle strength all contribute to the overall impression.",
          "Jamii treats these finishing decisions as part of the brand promise. A well-made paper product signals care before a single word is spoken.",
        ],
      },
      {
        heading: "Why practical beauty wins",
        paragraphs: [
          "A premium feel does not have to mean wasteful excess. It can come from clarity, neatness, consistency, and materials used responsibly.",
          "That is why the strongest packaging solutions often feel simple. They do their job well, communicate quality, and make the customer's own product look better.",
        ],
      },
    ],
  },
  {
    slug: "training-that-turns-paper-craft-into-income-pathways",
    category: "Training",
    title: "Training that turns paper craft into income pathways.",
    excerpt:
      "Jamii's training model is built around usable skills, confidence, and enterprise support for learners who need practical outcomes.",
    deck:
      "From schools to caregiver-focused programs, Jamii training connects hands-on production skills with livelihood thinking and community impact.",
    author: "Jamii Learning Desk",
    publishedAt: "2026-04-11",
    readTime: "7 min read",
    coverImage: randomImage("class.jpg"),
    coverAlt: "Participants gathered in a Jamii training session",
    featured: true,
    tags: ["Training", "Livelihoods", "Community"],
    highlights: [
      "Skills are easier to sustain when they connect to market realities.",
      "Hands-on learning builds confidence faster than abstract instruction alone.",
      "Training becomes more powerful when it includes enterprise thinking.",
    ],
    sections: [
      {
        heading: "Learning by making",
        paragraphs: [
          "Jamii training is designed around action. Learners work with the materials, processes, and finishing methods that shape actual products rather than only hearing about them in theory.",
          "That kind of practical exposure helps technical knowledge stick. It also makes it easier for participants to picture how the work could translate into real opportunity.",
        ],
      },
      {
        heading: "Beyond the workshop table",
        paragraphs: [
          "The larger goal is not just skill acquisition. It is helping learners understand branding, market awareness, and product usefulness so they can think beyond a single training day.",
          "This is where training becomes more than instruction. It becomes a bridge toward self-belief, small enterprise, and community-based income generation.",
        ],
      },
      {
        heading: "Why inclusive access matters",
        paragraphs: [
          "Jamii's programs place emphasis on accessibility for households, caregivers, youth, and local groups who may not benefit from conventional learning pathways.",
          "That focus turns craft into a more meaningful tool. The work becomes relevant because it is connected to dignity, participation, and practical progress.",
        ],
      },
    ],
  },
  {
    slug: "why-sustainable-paper-work-is-about-systems-not-symbols",
    category: "Sustainability",
    title: "Why sustainable paper work is about systems, not symbols.",
    excerpt:
      "Sustainability in paper craft is strongest when it is built into sourcing, production decisions, and product usefulness rather than surface messaging alone.",
    deck:
      "For Jamii, sustainability is not a marketing add-on. It is part of how materials, reuse, and practical design choices come together over time.",
    author: "Jamii Sustainability Desk",
    publishedAt: "2026-04-06",
    readTime: "5 min read",
    coverImage: randomImage("CHARCOAL MAKING.jpg"),
    coverAlt: "Recycling and sustainability work in progress",
    featured: false,
    tags: ["Sustainability", "Recycling", "Production"],
    highlights: [
      "Sustainable work is shaped by repeated operational choices.",
      "Useful products reduce waste better than empty claims.",
      "Recycling becomes more valuable when paired with enterprise thinking.",
    ],
    sections: [
      {
        heading: "Look at the full chain",
        paragraphs: [
          "Meaningful sustainability cannot be separated from how products are made, used, and valued. A product that is useful, durable, and well considered often has a stronger environmental case than one that simply carries green language.",
          "Jamii's approach keeps attention on the full chain: material use, production efficiency, practical quality, and the long-term role a product plays in everyday life.",
        ],
      },
      {
        heading: "Reuse should still feel purposeful",
        paragraphs: [
          "Recycling is most effective when the outcome serves a real need. That is why Jamii's work treats reuse not as an afterthought, but as part of a broader culture of making useful things well.",
          "When materials are turned into goods people genuinely want and trust, sustainability begins to reinforce business value rather than compete with it.",
        ],
      },
    ],
  },
  {
    slug: "what-schools-gain-from-practical-special-unit-training",
    category: "Education",
    title: "What schools gain from practical special unit training.",
    excerpt:
      "School-based training can create structure, confidence, and meaningful hands-on engagement for learners who benefit from applied skill development.",
    deck:
      "Jamii's school-focused programs show how carefully adapted paper craft training can support confidence, participation, and practical learning momentum.",
    author: "Jamii Education Desk",
    publishedAt: "2026-04-02",
    readTime: "6 min read",
    coverImage: randomImage("class grad.jpg"),
    coverAlt: "Learners taking part in a school-based Jamii session",
    featured: false,
    tags: ["Schools", "Training", "Inclusive learning"],
    highlights: [
      "Practical work can create stronger learner engagement.",
      "School-based programs need thoughtful adaptation, not generic delivery.",
      "Confidence-building is a core educational outcome, not a side effect.",
    ],
    sections: [
      {
        heading: "A different kind of learning rhythm",
        paragraphs: [
          "Paper craft training gives schools something concrete to build around. Learners can see progress, handle materials directly, and gain familiarity through repetition and visible outcomes.",
          "That rhythm matters. It supports confidence in a way that is easier to feel because the work is tactile, structured, and shared.",
        ],
      },
      {
        heading: "Practical outcomes matter",
        paragraphs: [
          "When learners produce something useful, the training experience becomes easier to value. The finished product acts as proof of effort, skill, and possibility.",
          "That is one reason Jamii's approach resonates in school contexts. It makes learning visible and meaningful rather than abstract.",
        ],
      },
    ],
  },
  {
    slug: "inside-the-workshop-the-process-behind-consistent-paper-goods",
    category: "Workshop",
    title: "Inside the workshop: the process behind consistent paper goods.",
    excerpt:
      "Consistency is not accidental. It comes from careful repetition, measured finishing, and a workflow that treats detail as part of quality.",
    deck:
      "From cutting and folding to branding and finishing, Jamii's workshop process shows how reliable paper goods are shaped through disciplined craft.",
    author: "Jamii Workshop Journal",
    publishedAt: "2026-03-28",
    readTime: "5 min read",
    coverImage: randomImage("592955050_1446535117474696_8476853807936693664_n.jpg"),
    coverAlt: "Jamii products and workshop output on display",
    featured: false,
    tags: ["Workshop", "Quality", "Craft"],
    highlights: [
      "Consistency is one of the clearest forms of quality.",
      "Workshop discipline directly shapes customer trust.",
      "The hidden process is often what makes the finished product feel dependable.",
    ],
    sections: [
      {
        heading: "Small details carry weight",
        paragraphs: [
          "A clean fold, an even edge, or a properly aligned print area may seem minor in isolation, but together they define how a product feels in the hand.",
          "Jamii's workshop process pays attention to these details because reliability is built through repetition. Good standards are rarely dramatic. They are practiced.",
        ],
      },
      {
        heading: "What customers are actually noticing",
        paragraphs: [
          "Even when customers cannot describe the production method, they can feel the result. A product that opens neatly, carries weight well, and looks finished communicates confidence.",
          "That is why process matters so much. It shapes the final experience long before a product reaches a shelf, a shop, or a customer's hands.",
        ],
      },
    ],
  },
  {
    slug: "community-partnerships-that-help-craft-scale-its-impact",
    category: "Community",
    title: "Community partnerships that help craft scale its impact.",
    excerpt:
      "Partnerships allow Jamii's work to travel further by connecting practical training to schools, households, and community-facing institutions.",
    deck:
      "The strongest collaborations do more than expand visibility. They create structure, trust, and local relevance for training and enterprise support.",
    author: "Jamii Partnerships Desk",
    publishedAt: "2026-03-23",
    readTime: "6 min read",
    coverImage: randomImage("CSR2.jpg"),
    coverAlt: "Community members collaborating during a Jamii CSR activity",
    featured: false,
    tags: ["Partnerships", "Community", "Impact"],
    highlights: [
      "Partnerships help training travel through trusted channels.",
      "Local relevance is easier to build with community-aligned collaborators.",
      "Shared purpose strengthens both credibility and reach.",
    ],
    sections: [
      {
        heading: "Why partnerships matter",
        paragraphs: [
          "Jamii's work spans products, training, and community support, which means it benefits from collaboration with organizations already rooted in the spaces it hopes to serve.",
          "A good partnership brings more than exposure. It helps programs become more trusted, more accessible, and more responsive to real local needs.",
        ],
      },
      {
        heading: "Trust is part of the infrastructure",
        paragraphs: [
          "People are more likely to engage when the invitation comes through credible networks they already understand. That is especially true for community programs, skill-building initiatives, and collaborative enterprise work.",
          "This is why partnership design matters. It shapes who feels included, who gets reached, and how useful the work becomes after the first introduction.",
        ],
      },
    ],
  },
];

export function getAllBlogPosts() {
  return BLOG_POSTS.slice().sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}

export function getFeaturedBlogPosts() {
  return getAllBlogPosts().filter((post) => post.featured);
}

export function getBlogPostBySlug(slug: string) {
  return BLOG_POSTS.find((post) => post.slug === slug) ?? null;
}

export function formatBlogDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date));
}
