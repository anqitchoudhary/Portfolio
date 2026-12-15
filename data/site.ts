// All site content lives here. Edit text in this file; no code changes needed.

export const profile = {
  handle: "anqitchoudhary",
  name: "Ankit Choudhary",
  role: "Growth Marketing Intern @ Khatabook",
  tagline: "B.E. Computer Engineering · Thapar '26",
  location: "Rajasthan, India",
  status: "Working toward data science & analytics",
  photo: "/me.jpg",
  email: "ankitjakhar5@gmail.com",
};

export const about = [
  "I'm Ankit, a Computer Engineering graduate from Thapar Institute of Engineering & Technology, focused on data analysis and data science.",
  "At Khatabook I work on growth with data: reading attribution and campaign data, judging traffic quality, and segmenting users to decide what to scale and what to cut.",
  "Before that I benchmarked transformer summarization models as an ML research intern, and I build small ML projects to turn data into decisions.",
];

export const links = [
  { label: "GitHub", href: "https://github.com/anqitchoudhary", icon: "github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ankit-choudhary-9285a9376/", icon: "linkedin" },
  { label: "Instagram", href: "https://www.instagram.com/anqitchoudhary/", icon: "instagram" },
  { label: "Mail", href: "mailto:ankitjakhar5@gmail.com", icon: "mail" },
] as const;

export const experience = [
  {
    company: "Khatabook",
    role: "Growth Marketing Intern",
    type: "Internship · Bengaluru, On-site",
    dates: "Oct 2026 – Present",
    points: [
      "Analyse paid-acquisition data on Meta and Google Ads, using CPI, CTR and cost per subscription to cut weak ads and scale winners.",
      "Break down Singular attribution data by creative language and format to find top performers and shape what the team scales next.",
      "Assess affiliate traffic quality with cancellation data in Snowflake and Tableau, flagging low-quality sources to protect spend.",
      "Segment users by product behaviour to build CleverTap lifecycle journeys with targeted push notifications.",
    ],
    tags: ["Snowflake", "Tableau", "Singular", "CleverTap", "Meta Ads", "Google Ads"],
  },
  {
    company: "Suvidha Foundation",
    role: "ML Research Intern",
    type: "Internship",
    dates: "Jun 2025 – Jul 2025",
    points: [
      "Benchmarked 4 transformer summarization models on 1,000 sampled articles, generating and scoring 1,000+ summaries.",
      "Evaluated outputs with ROUGE-1, ROUGE-2 and ROUGE-L; PEGASUS came out on top with a 12.9% higher ROUGE-L than BART.",
    ],
    tags: ["Python", "NLP", "Transformers", "ROUGE"],
  },
];

export const projects = [
  {
    name: "FreshVault",
    subtitle: "Dynamic pricing for perishables",
    description:
      "Predicts the right discount for perishable goods near expiry, trained on 800+ inventory records across 11 features. A Streamlit dashboard lets managers run batch predictions and approve promotions, while shoppers browse live deals.",
    tags: ["Python", "XGBoost", "Pandas", "scikit-learn", "Streamlit"],
    live: "https://freshvault.streamlit.app/",
    code: "https://github.com/anqitchoudhary/freshvault",
  },
  {
    name: "MediSure",
    subtitle: "Medical insurance cost estimator",
    description:
      "An end-to-end ML pipeline that estimates annual medical insurance costs from age, BMI, smoking habits, children and region, with EDA, preprocessing and a reusable prediction workflow. Explains ~78% of the variance on unseen data.",
    tags: ["Python", "Pandas", "scikit-learn", "Regression", "EDA"],
    live: null as string | null,
    code: "https://github.com/anqitchoudhary/MediSure",
  },
];

export const skills = [
  { group: "Languages", items: ["Python", "SQL", "C++"] },
  { group: "Data & ML", items: ["Pandas", "NumPy", "scikit-learn", "XGBoost", "Streamlit"] },
  { group: "Databases", items: ["MySQL", "PostgreSQL", "Snowflake"] },
  { group: "Analytics", items: ["Tableau", "Excel", "Google Sheets"] },
  { group: "Growth tools", items: ["Singular", "CleverTap", "Meta Ads Manager", "Google Ads"] },
];

export const education = [
  {
    school: "Thapar Institute of Engineering & Technology, Patiala",
    degree: "B.E. Computer Engineering",
    dates: "Sep 2022 – Jun 2026",
  },
  {
    school: "Genius Public Sr. Sec. School, Pilibangan",
    degree: "Class 12 (RBSE) · 97%",
    dates: "",
  },
];
