/**
 * V2 working copy of the "Stress & Anxiety" landing page (served at /stress-v2).
 * Cloned from data/landing/stress-anxiety.ts — edit THIS file for v2 changes;
 * the original /stress-and-anxiety page and its data stay untouched.
 *
 * Source: "Maharishi Leadership Center – Stress & Anxiety Landing Page Copy".
 * Keep wording in sync with the approved document; do not paraphrase here.
 */

export const stressAnxietyPath = "/stress-v2";

/** Original page this version is cloned from. Used as the canonical URL. */
export const stressAnxietyOriginalPath = "/stress-and-anxiety";

export const stressAnxietyMeta = {
  title: "Transcendental Meditation for Stress and Anxiety",
  description:
    "A calmer mind begins with a more rested brain. Learn Transcendental Meditation one-to-one with a certified TM teacher: 20 minutes, twice a day, no prior experience needed.",
};

export const hero = {
  eyebrow: "Maharishi Leadership Center",
  titleLead: "Transcendental Meditation for",
  titleAccent: "Stress and Anxiety",
  subheadline: "A calmer mind begins with a more rested brain.",
  body: "Stress and anxiety affect more than how you feel. They shape how you think, respond and function. Transcendental Meditation (TM) is a technique that brings about a state of relaxation without any effort, taught personally by certified TM teachers that helps the mind settle and the body access deep physiological rest. The best part: it’s a total pleasure to practice.",
  // V2: shortened hero copy (approved by the client for a cleaner hero). Full text above is kept for reference.
  bodyShort:
    "Stress and anxiety shape how you think, respond and function. Transcendental Meditation (TM) is an effortless technique, taught personally by certified TM teachers, that helps the mind settle and the body access deep rest. The best part: it’s a total pleasure to practice.",
  secondaryCta: { label: "How TM works", href: "#solution" },
  highlight: { value: "2×20", label: "minutes a day, eyes closed, effortless" },
  cta: "Book a Conversation",
  trust: [
    "Personal instruction",
    "20 minutes, twice a day",
    "No prior experience needed",
  ],
  // Stand-in until the approved banner (woman in a calm, sunlit minimalist room) is supplied.
  image: {
    src: "/images/Pillar-1.png",
    alt: "People practising Transcendental Meditation together in a calm, sunlit room",
  },
};

export const testimonialStrip = [
  {
    text: "I work in very high stress situations. The last few months since I learned and have been practicing TM, it has helped me to handle deep stress on a day-to-day basis. I strongly recommend everyone to learn this practice and make it a part of your daily life.",
    name: "Tejas Patel",
    role: "Chairman & Chief Interventional Cardiologist at Apex Heart Institute, Ahmedabad, Gujrat",
    logo: "/logos/optimized/Apex-Heart.png",
    logoAlt: "Apex Heart Institute logo",
  },
  {
    text: "My creativity improved. I can solve problems faster and more easily. I can focus for longer periods of time - and I am happier.",
    name: "Rahul Vohra",
    role: "Founder & CEO, Superhuman",
    logo: "/logos/optimized/Superhuman.webp",
    logoAlt: "Superhuman logo",
  },
  {
    text: "It has given a boost to our overall creativity and performance. Health, well-being, clarity of mind, happiness, and calm have all improved. Significant benefits to myself and our team.",
    name: "Rajan Navani",
    role: "Chairman & MD, JetSynthesys Pvt. Ltd.",
    logo: "/logos/optimized/JetSynthesys.webp",
    logoAlt: "JetSynthesys logo",
  },
];

export const effects = {
  eyebrow: "How Stress and Anxiety Affect You",
  titleLead: "When Stress and Anxiety Become Constant,",
  titleAccent: "Everything Feels Harder",
  subheading:
    "Chronic stress can change how your brain and body function, affecting everything from everyday decisions to long-term health.",
  // The approved document leaves card images "to be added"; these are free-licence stock photos (Pexels) chosen as stand-ins.
  cards: [
    {
      icon: "clarity",
      // V2: Pexels photo 7793186 (free licence) — senior executive at a laptop.
      image: "/images/stress/mental-clarity-v2.jpg",
      imageAlt: "A senior executive holding his head in his hands while working at a laptop",
      imagePosition: "object-[50%_30%]",
      title: "Mental Clarity",
      copy: "Difficulty concentrating, racing thoughts and decision fatigue can make even routine tasks feel demanding.",
    },
    {
      icon: "sleep",
      image: "/images/stress/sleep-recovery.jpg",
      imageAlt: "A woman lying awake in bed with a hand on her forehead",
      imagePosition: "object-center",
      title: "Sleep and Recovery",
      copy: "Persistent stress can interfere with restful sleep, leaving you tired even after a full night in bed.",
    },
    {
      icon: "emotion",
      image: "/images/stress/emotional-wellbeing.jpg",
      imageAlt: "A woman resting her chin on her hands, deep in thought",
      imagePosition: "object-[50%_18%]",
      title: "Emotional Well-being",
      copy: "Irritability, anxiety and emotional reactivity can colour how you experience everyday situations.",
    },
    {
      icon: "heart",
      image: "/images/stress/physical-health.jpg",
      imageAlt: "A blood pressure reading being taken with an arm cuff",
      imagePosition: "object-center",
      title: "Physical Health",
      copy: "Prolonged stress is associated with elevated blood pressure and other changes that can affect heart health.",
    },
    {
      icon: "energy",
      image: "/images/stress/energy-performance.jpg",
      imageAlt: "A tired team with their heads in their hands around a laptop",
      imagePosition: "object-[50%_35%]",
      title: "Energy and Performance",
      copy: "Mental fatigue and poor recovery can make it harder to sustain focus, creativity and consistent performance.",
    },
  ],
} as const;

export const solution = {
  eyebrow: "The Solution",
  quote: {
    before: "TM has been ",
    highlight: "“the single biggest influence”",
    after: " on his life",
    name: "Ray Dalio",
    role: "Founder, Bridgewater Associates",
    image: "/images/Benefits-ray-dalio.png",
  },
  titleLead: "Transcendental Meditation for Stress:",
  titleAccent: "A Natural, Effortless Way",
  effortless: {
    tagline: "Less effort. Quieter thoughts. More inner calm.",
    body: "Most meditation keeps the mind active at the surface: watching the breath, observing thoughts or holding focus. TM works the other way. Mental activity naturally quietens until the mind goes beyond thought. With nothing to force, TM is easier to master, and a pleasure to practise.",
    comparisonCaption:
      "Researchers group meditation into three types: focused attention, open monitoring (such as mindfulness and meditation apps) and automatic self-transcending, which is TM. TM is the only one that is effortless, and it is associated with alpha-1 brain waves, linked to the mind turning inward.",
    // Rows follow the comparison graphic on tm.org ("Forms of meditation").
    comparisonTitle: "The three types of meditation",
    comparisonSource: "Source: tm.org",
    rowLabels: {
      effort: "Mental effort",
      eeg: "EEG pattern",
      waves: "Brain wave activity",
      meaning: "What it reflects",
    },
    types: [
      {
        name: "Focused attention",
        note: null,
        effort: "Strong effort",
        wave: "gamma",
        waves: "Gamma, 20–50 Hz",
        meaning: "Logical thinking, problem-solving",
        isTm: false,
      },
      {
        name: "Open monitoring",
        note: "Mindfulness and meditation apps",
        effort: "Moderate effort",
        wave: "theta",
        waves: "Theta, 5–8 Hz",
        meaning: "Internal mental processing",
        isTm: false,
      },
      {
        name: "Automatic self-transcending",
        note: "Transcendental Meditation",
        effort: "Effortless",
        wave: "alpha",
        waves: "Alpha-1, 8–10 Hz",
        meaning: "Inward direction of attention",
        isTm: true,
      },
    ],
  },
  deepRest: {
    title: "Deep Rest With an Alert Mind",
    tagline: "A unique state of “restful alertness”.",
    paragraphs: [
      "Research over the past five decades reports slower breathing, more blood flow to the brain and more orderly brain activity during practice, along with signs of lower stress such as reduced cortisol, lower blood lactate and deep muscle relaxation.",
      "Researchers describe this as a distinct state of consciousness, different from waking, sleeping and dreaming. In all, the benefits of TM have been explored in more than 480 published studies.",
    ],
    chartTitle: "Changes during TM vs eyes-closed rest",
    // Effect sizes read from the tm.org chart of Dillbeck & Orme-Johnson (1987); 0 to -1.0 scale.
    chartAxis: "Change during practice (effect size)",
    chartLegend: { rest: "Eyes-closed rest", tm: "TM technique" },
    chartTicks: [0, -0.2, -0.4, -0.6, -0.8, -1],
    markers: [
      { label: "Breathing rate", rest: -0.12, tm: -0.45, p: "p < .05" },
      { label: "Skin conductance", rest: -0.17, tm: -0.85, p: "p < .05" },
      { label: "Blood lactate", rest: -0.23, tm: -0.71, p: "p < .01" },
    ],
    chartSource: "Chart adapted from tm.org",
    chartCaption:
      "A 1987 review found larger drops in breathing rate, skin conductance and blood lactate during TM than during ordinary eyes-closed rest.",
    source:
      "Dillbeck MC, Orme-Johnson DW. Physiological differences between Transcendental Meditation and rest. American Psychologist. 1987;42:879–881.",
  },
  learn: {
    title: "How You Learn",
    tagline: "A 4-month guided program: 10 live sessions and a full-day retreat.",
    body: "You learn TM one-to-one with a certified teacher over 4 consecutive days, 90 minutes each. Over the next 4 months, 3 weekly and 3 monthly follow-up sessions help you build a steady daily practice. The program ends with a full-day deep-rest retreat.",
    steps: [
      { value: "4", label: "Consecutive days", detail: "One-to-one · 90 minutes each" },
      { value: "3", label: "Weekly sessions", detail: "Follow-up" },
      { value: "3", label: "Monthly sessions", detail: "Follow-up" },
      { value: "1", label: "Deep-rest retreat", detail: "Full day" },
    ],
    cta: "Book a Conversation",
  },
} as const;

export const heartHealth = {
  eyebrow: "Stress, Blood Pressure and Heart Health",
  title:
    "The World's Most Influential Heart-Health Organisations Now Name Transcendental Meditation in Their Blood Pressure Guidance",
  subheading:
    "High blood pressure often has no symptoms, yet over time it strains the heart, brain and kidneys. The American Heart Association (AHA) and the American College of Cardiology (ACC) now include TM as one way to help lower it, its deep rest helps calm the body's stress response.",
  adults: {
    title: "For Adults With High Blood Pressure",
    subheading:
      "The 2025 national guideline on high blood pressure by the AHA and ACC, with 11 other medical organisations including the American Medical Association.",
    stat: "~5",
    statUnit: "points",
    statLabel: "Average drop in systolic blood pressure",
    paragraphs: [
      "The guideline says TM may be reasonable as an add-on to lifestyle changes or medication, with an average drop of about 5 points in systolic blood pressure (the top number of a blood pressure reading, e.g. the 120 in 120/80).",
      "TM is the only meditation technique with a recommendation of its own, based on what the guideline calls “consistent moderate- to high-level evidence”.",
    ],
  },
  resistant: {
    title: "For Blood Pressure That Stays High Despite Medicines",
    subheading:
      "The ACC's 2026 Expert Consensus Decision Pathway on resistant hypertension, published in the ",
    journal: "Journal of the American College of Cardiology",
    paragraphs: [
      "For people whose blood pressure stays high on three or more medicines, treatment starts by stepping up lifestyle changes. TM is listed alongside diet, exercise and salt reduction, and is the only meditation technique included.",
      "The average drop with TM is 5 to 7 points in systolic blood pressure, similar to the DASH diet (5 to 8), cutting salt (6 to 8) and weight loss (6 to 8). These averages come mainly from studies of people with ordinary high blood pressure.",
    ],
    chartTitle: "Average drop in systolic blood pressure (points)",
    ranges: [
      { label: "TM", min: 5, max: 7, isTm: true },
      { label: "DASH diet", min: 5, max: 8, isTm: false },
      { label: "Cutting salt", min: 6, max: 8, isTm: false },
      { label: "Weight loss", min: 6, max: 8, isTm: false },
    ],
  },
  why: {
    title: "Why TM Matters",
    stat: "10%",
    statLabel: "Lower risk of major cardiovascular events for every 5-point drop",
    body: "In an analysis of nearly 350,000 patients from blood pressure trials, every 5-point drop in systolic blood pressure cut the risk of major cardiovascular events, such as heart attack and stroke, by about 10%.",
  },
  meaning: {
    label: "What this means for you:",
    body: "If you're managing high blood pressure, TM can be one part of your plan, alongside the diet, exercise and medicines your doctor recommends.",
  },
  disclaimer:
    "Transcendental Meditation is not a substitute for medical diagnosis or treatment. Do not stop or change any prescribed medication without speaking to your doctor. Individual experiences vary.",
  sources: [
    {
      text: "Jones DW, Ferdinand KC, Taler SJ, et al. 2025 AHA/ACC/AANP/AAPA/ABC/ACCP/ACPM/AGS/AMA/ASPC/NMA/PCNA/SGIM Guideline for the Prevention, Detection, Evaluation, and Management of High Blood Pressure in Adults. J Am Coll Cardiol. 2025;86:1567–1678.",
      linkLabel: "doi.org/10.1016/j.jacc.2025.05.007",
      href: "https://doi.org/10.1016/j.jacc.2025.05.007",
    },
    {
      text: "Davis LL, Yang E, Blyler CA, et al. Optimizing Blood Pressure Care in Patients With Resistant Hypertension: 2026 ACC Expert Consensus Decision Pathway. J Am Coll Cardiol. Published online October 2026.",
      linkLabel: "doi.org/10.1016/j.jacc.2026.08.028",
      href: "https://doi.org/10.1016/j.jacc.2026.08.028",
    },
    {
      text: "Blood Pressure Lowering Treatment Trialists' Collaboration. Lancet. 2021;397:1625–1636.",
      linkLabel: "doi.org/10.1016/S0140-6736(21)00590-0",
      href: "https://doi.org/10.1016/S0140-6736(21)00590-0",
    },
  ],
};

export const programme = {
  eyebrow: "Learn About the Program",
  titleLead: "One Program",
  titleAccent: "Lifetime of Benefits",
  subheading: "4 Months · 10 Sessions · 1 Transformative Retreat",
  stages: [
    {
      num: "I",
      label: "Stage I",
      title: "Core Instruction",
      tags: ["4 consecutive days", "90 minutes each"],
      body: "Personal one-to-one TM instruction by a certified teacher, so you learn the technique correctly and effortlessly from day one. You also learn the neuroscience behind TM and how it supports performance at work.",
    },
    {
      num: "II",
      label: "Stage II",
      title: "Weekly & Monthly Integration",
      tags: ["3 weekly sessions", "3 monthly sessions", "1 hour each"],
      body: "Make the practice steady in real life. Refine your technique, stay consistent, and bring TM into the daily rhythm of leadership: meetings, decisions, conflict and recovery.",
    },
    {
      num: "III",
      label: "Stage III",
      title: "Deep-Rest Retreat",
      tags: ["Full-day immersive"],
      body: "A full day of deep rest and renewal that reinforces the benefits of your practice, with yoga and advanced TM practice. The capstone of the program.",
    },
  ],
  glanceLabel: "At a glance",
  glance: [
    { value: "4 months", label: "Guided journey" },
    { value: "10", label: "Live sessions" },
    { value: "1", label: "Transformative retreat" },
  ],
  leaders: {
    titleLead: "Designed for",
    titleAccent: "Leaders",
    titleTail: "and Their Teams",
    body: "The Maharishi Center for Leadership offers this program to senior executives, founders, high-potential managers and entire C-suites looking for evidence-based, practical tools. The program is designed to help you:",
    outcomes: [
      "Reduce stress and help prevent burnout",
      "Increase energy, vitality and the ability to recover quickly",
      "Strengthen creativity, attention and focus",
      "Improve the quality of decision-making",
      "Enhance leadership presence, emotional intelligence and team dynamics",
      "Build a lasting high-performance culture",
    ],
    cta: "Book a Conversation",
    image: {
      src: "/images/pillar-3-leadership.jpg",
      alt: "A leadership team in conversation",
    },
  },
};

export const videoTestimonials = {
  eyebrow: "Testimonials",
  titleLead: "Real Voices:",
  titleAccent: "Life After Learning TM",
  subheading:
    "Leaders share what changed when they made deep rest part of their day.",
  linkedIn: {
    title: "Video testimonial of Ray Dalio",
    src: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7490395115556085760?compact=1",
  },
  videos: [
    {
      title: "Video testimonial of Sandeep Railwal",
      eyebrow: "Watch Sandeep Railwal",
      teaser: "Founder Polygon",
      src: "https://res.cloudinary.com/dycpdti0a/video/upload/q_auto/f_auto/v1780028027/video3433815413_rgmtzd.mp4",
      poster: "/images/sandeep.png",
    },
    {
      title: "Video testimonial of Dr. Tejas Patel",
      eyebrow: "Watch Dr. Tejas Patel",
      teaser: "Chairman & Chief Interventional Cardiologist",
      src: "https://res.cloudinary.com/dycpdti0a/video/upload/v1788761658/WhatsApp_Video_2026-08-25_at_1.32.51_PM_1_oefrj5.mp4",
      poster:
        "https://res.cloudinary.com/dycpdti0a/video/upload/so_0,w_1280,q_auto,f_jpg/v1778245977/WhatsApp_Video_2026-05-08_at_2.36.52_PM_qrnf3h.jpg",
    },
  ],
  note: "Individual experiences vary.",
  cta: "Book a Conversation",
};

export const blogs = {
  eyebrow: "Blogs",
  titleLead: "Read More on",
  titleAccent: "Stress, Rest and Performance",
  posts: [
    {
      slug: "heart-disease-india-stress-reduction-transcendental-meditation",
      title: "Heart Disease in India: Why Stress Reduction Belongs in Prevention",
      teaser:
        "Diet and exercise get the attention, but chronic stress is a risk factor too. Here's what the guidelines say.",
    },
    {
      slug: "stress-reaction-to-leadership-presence",
      title: "From Stress Reaction to Leadership Presence",
      teaser:
        "Why the calmest person in the room often makes the best decisions, and how to become that person.",
    },
    {
      slug: "executive-burnout-deep-rest-leadership-resilience",
      title:
        "Burnout Is Physiological: Why Leaders Need Deep Rest, Not More Willpower",
      teaser:
        "Burnout isn't a lack of discipline. It's a body that hasn't recovered. Here's what real rest looks like.",
    },
  ],
};

export type FaqItem = { question: string; answer: string; source?: string };

export const faq: {
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  items: FaqItem[];
} = {
  eyebrow: "Frequently Asked Questions",
  titleLead: "Your Questions About TM,",
  titleAccent: "Answered",
  items: [
    {
      question: "Is Transcendental Meditation good for anxiety and stress?",
      answer:
        "Research suggests it can help. A 2014 review of 16 randomised controlled trials found that people who practised TM had greater reductions in anxiety than those in comparison groups, with the biggest improvements in people who started out most anxious. Regular practice may help the mind settle and support the body's natural recovery from stress. TM is not a substitute for professional care.",
      source:
        "Orme-Johnson DW, Barnes VA. Effects of the Transcendental Meditation technique on trait anxiety: a meta-analysis of randomized controlled trials. J Altern Complement Med. 2014;20(5):330–341.",
    },
    {
      question:
        "How is TM different from mindfulness and other meditation practices?",
      answer:
        "Most techniques ask you to focus, watch your breath or clear your mind, which can feel like one more task for an already busy mind. TM needs no concentration or control: the mind settles on its own. That makes it easy to keep up, even on your busiest days.",
    },
    {
      question: "Why do business leaders practise TM?",
      answer:
        "Leadership means constant decisions, pressure and little time to recover. Two 20-minute sessions a day give the mind and body deep rest, which can help leaders stay calm under pressure, think clearly and avoid burnout. That is why founders, executives and entire leadership teams make it part of their routine.",
    },
    // PENDING — answer still to be confirmed by the Maharishi team in the approved document:
    // { question: "Is the program online or in person? Do I need to travel?", answer: "" },
    {
      question: "Is TM free, or is there a fee?",
      answer:
        "TM is a paid program because it is taught only through personal instruction by a certified teacher, not through apps or videos.",
    },
    {
      question: "How often do I practise, and do I need to keep coming back?",
      answer:
        "You practise on your own for 20 minutes, twice a day, wherever you are. The 4-month program gives you 10 sessions and a retreat to make the habit stick.",
    },
    {
      question: "What is the history of TM?",
      answer:
        "Maharishi Mahesh Yogi introduced Transcendental Meditation in India in 1955 and began teaching it worldwide in 1958. Since then, millions of people have learned it, and it has been studied in hundreds of research papers.",
    },
    {
      question: "What benefits can I expect?",
      answer:
        "People practise TM to handle stress better, recover faster from demanding days and think more clearly. Research has also looked at its effects on blood pressure and on stress hormones such as cortisol. Results vary from person to person.",
    },
    {
      question: "Does TM help with sleep and mental clarity?",
      answer:
        "Deep rest during the day can make it easier to switch off at night. Research on TM has looked at sleep and thinking, and suggests regular practice may support better sleep and clearer focus.",
    },
    {
      question:
        "Do I need meditation experience, or to change my lifestyle or beliefs?",
      answer:
        "No. TM suits complete beginners, and it does not require any change to your beliefs, diet or lifestyle. It is a technique, not a religion or philosophy.",
    },
  ],
};

export const finalCta = {
  eyebrow: "Book a Conversation",
  titleLead: "Ready for a Stress free",
  titleAccent: "Calmer Mind?",
  subheading:
    "Start with a short, no-obligation conversation with a certified TM Consultant. We'll answer your questions and explain how the course works.",
  cta: "Book a Conversation",
  disclaimer:
    "Transcendental Meditation is not a substitute for medical diagnosis or treatment. Individual experiences vary.",
};
