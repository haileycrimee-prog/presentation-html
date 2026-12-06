/*
  EDIT THE PRESENTATION COPY IN THIS FILE.
  All display copy below is taken from the revised case-study manuscript.
  The page reads titles, phrases, image assignments and chart values from here.
*/
window.SITE_CONTENT = {
  pageTitle: "Strictness as Practice",

  navigation: [
    { id: "framework", label: "Framework" },
    { id: "power-distance", label: "Dimensions" },
    { id: "reflection", label: "Reflection" },
    { id: "references", label: "References" }
  ],

  hero: {
    eyebrow: "Strictness as Practice",
    title: "Strictness as Practice",
    accent: "Interpreting High School Life through Dimensions of Culture",
    keywords: [
      "Strict management",
      "Responsible teaching",
      "Achievement and endurance",
      "Fixed rules"
    ],
    scrollLabel: "",
    images: [
      { image: "classroom", className: "hero-photo-main" },
      { image: "run", className: "hero-photo-tall" },
      { image: "reading", className: "hero-photo-wide" },
      { image: "notes", className: "hero-photo-square" }
    ]
  },

  intro: {
    eyebrow: "High school teaching",
    title: "Strict management was normal.",
    statement:
      "Teachers often appeared serious, students respected them and sometimes feared them, and harsh criticism was widely accepted as a sign of responsible teaching."
  },

  framework: {
    id: "framework",
    eyebrow: "Hofstede (1986) · China",
    title: "Cultural dimensions bar chart of China.",
    question:
      "How strictness has become a practice in Chinese high school teaching?",
    statement: "",
    chartLabel: "China's scores across six Hofstede cultural dimensions",
    dataNote: "",
    citationId: "hofstede",
    dimensions: [
      { name: "Power Distance", score: 80, focus: false },
      { name: "Individualism", score: 20, focus: false },
      { name: "Masculinity", score: 66, focus: false },
      { name: "Uncertainty Avoidance", score: 30, focus: true },
      { name: "Long-term Orientation", score: 87, focus: true },
      { name: "Indulgence", score: 24, focus: false }
    ]
  },

  chapters: [
    {
      id: "power-distance",
      number: "01",
      eyebrow: "Power Distance",
      title: "A high power distance society is often easier to accept unequal roles and authority.",
      statement:
        "Teachers’ strict and high requirements can be perceived as responsible and competent.",
      prompts: [
        {
          text: "This hierarchy was visible in how students spoke about teachers.",
          style: "statement"
        },
        {
          text: "“She was strict, but also responsible, and her students performed well.”",
          style: "quote"
        },
        {
          text: "This judgment made her strictness easier to accept.",
          style: "statement"
        }
      ],
      image: "notes",
      imageAlt:
        "Dense handwritten study notes arranged across a desk in dated yellow sheets",
      layout: "visual-left",
      citationId: "arnold"
    },
    {
      id: "collectivism",
      number: "02",
      eyebrow: "Collectivism",
      title: "Students and teachers have specific expectations for each other.",
      statement: "A lenient teacher could be seen as irresponsible, while a strict teacher was generally given more respect.",
      prompts: [
        {
          text: "Students often complained about strict rules.",
          style: "statement"
        },
        {
          text: "But some did not prefer easygoing teachers.",
          style: "statement"
        }
      ],
      promptSize: "large",
      image: "reading",
      imageAlt:
        "Students standing beside their desks and reading in a unified classroom scene",
      layout: "visual-right",
      citationId: "zhou"
    },
    {
      id: "masculinity",
      number: "03",
      eyebrow: "Masculinity and femininity",
      title: "Achievement, competition, and toughness.",
      statement: "Pressure was not simply something students had to survive, but also presented as the path to a better result.",
      quote:
        "Only by enduring the hardest suffering can one rise above others.",
      quoteLabel: "",
      image: "run",
      imageAlt: "Students running together on a school track",
      layout: "visual-left"
    },
    {
      id: "long-term",
      number: "04",
      eyebrow: "Long-term Orientation + Restraint",
      title: "The value of the future was built into small routines.",
      statement:
        "Over time, this made high school feel like a serious period that demanded sacrifice.",
      transitions: [
        { from: "Playing was pleasant.", to: "Guilty afterward" },
        { from: "Homework was tiring.", to: "Security and steadiness" },
        { from: "Choosing homework over play", to: "The value of the future" }
      ],
      transitionsFirst: true,
      image: "classroom",
      imageAlt:
        "A teacher standing at the front of a high school classroom",
      layout: "visual-right"
    },
    {
      id: "uncertainty-avoidance",
      number: "05",
      eyebrow: "Uncertainty Avoidance",
      title: "Students generally knew what was expected each day.",
      statement: "Students follow fixed rules and repeated routines.",
      visualType: "rules",
      score: 30,
      scoreLabel: "China / Uncertainty Avoidance",
      caution:
        "However, the strictness may also have come from examinations and school management.",
      visualNote: "",
      layout: "rules-left"
    }
  ],

  reflection: {
    id: "reflection",
    eyebrow: "High school experiences",
    title: "The way education was practiced was culturally influenced.",
    paragraphs: [
      "In this setting, strictness carried messages about authority, responsibility, and the importance of the future, which helped make it a common teaching practice.",
      "Although this approach may have been effective in some ways, it has significant limitations.",
      "Intercultural communication provides a broader perspective.",
      "It helps interpret why strictness was so common in high school setting.",
      "It remains that strictness is only one way of education, and there are other possibilities and choices."
    ]
  },

  references: {
    id: "references",
    eyebrow: "",
    title: "References",
    statement: "",
    order: ["arnold", "hofstede", "zhou"]
  },

  images: {
    classroom: {
      src: "assets/high-school-classroom.jpg",
      alt: "High school classroom with a teacher standing before the blackboard"
    },
    reading: {
      src: "assets/standing-reading.jpg",
      alt: "Students standing beside their desks and reading together"
    },
    run: {
      src: "assets/school-run.jpg",
      alt: "Students running in formation on a school track"
    },
    notes: {
      src: "assets/politics-notes.jpg",
      alt: "Many dated yellow note sheets covered with handwritten study notes"
    },
    hofstedeChart: {
      src: "assets/hofstede-china-reference.png",
      alt: "Hofstede bar chart showing China's cultural dimension scores"
    }
  },

  citations: {
    hofstede: {
      label: "Hofstede (1986)",
      content:
        "Hofstede (1986) explains that expectations of teacher-student interactions differ across cultures and can be understood through cultural dimensions.",
      reference:
        "Hofstede, G. (1986). Cultural differences in teaching and learning. International Journal of Intercultural Relations, 10(3), 301–320. https://doi.org/10.1016/0147-1767(86)90015-5"
    },
    arnold: {
      label: "Arnold and Versluis (2019)",
      content:
        "Arnold and Versluis (2019) found that power distance significantly influenced students’ evaluations of teaching, suggesting that teachers’ strict and high requirements can be perceived as responsible and competent depending on the specific cultural values.",
      reference:
        "Arnold, I. J. M., & Versluis, I. (2019). The influence of cultural values and nationality on student evaluation of teaching. International Journal of Educational Research, 98, 13–24. https://doi.org/10.1016/j.ijer.2019.08.009"
    },
    zhou: {
      label: "Zhou and Li (2015)",
      content:
        "Zhou and Li (2015) found that Chinese language teachers brought culturally rooted expectations of respect, appropriate student behavior, and study habits into their classrooms.",
      reference:
        "Zhou, W., & Li, G. (2015). Chinese language teachers’ expectations and perceptions of American students’ behavior: Exploring the nexus of cultural differences and classroom management. System, 49, 17–27. https://doi.org/10.1016/j.system.2014.10.011"
    }
  }
};
