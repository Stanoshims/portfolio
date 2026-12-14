export const categories = [
  [
    "ux-research",
    "UX Research with Real-World Impact"
  ],
  [
    "human-factors",
    "Human Factors and Cognitive Science Research"
  ],
  [
    "human-ai",
    "Human-Centered AI and UX Design"
  ],
  [
    "hri",
    "Human–Robot Interaction"
  ],
  [
    "innovation",
    "Digital Twin and Technology Innovation"
  ],
  [
    "data",
    "Data Analytics and R Programming"
  ]
];
export const projects = [
  {
    "id": "orange-and-brown-usability",
    "category": "ux-research",
    "status": "Moderated usability study",
    "title": "Improving signup for the Orange and Brown Report",
    "summary": "We identified why readers entered the paid signup flow when trying to create a free account. Our recommendations informed the redesign.",
    "role": "I led the in-person usability study and the writing of the report for the publisher. Eric Denbang Kunkuri and I co-authored the report, documenting where participants took the wrong signup path and recommending clearer labels.",
    "team": "Eric Denbang Kunkuri, study collaborator and report co-author.",
    "stakeholder": "Barry McBride, publisher of the Orange and Brown Report.",
    "question": "Can a first-time visitor find and complete free account registration without being diverted to a paid subscription?",
    "method": "I led moderated, in-person sessions built around a free-account signup task. We tracked the links readers selected, their errors and recovery paths, and task time, then synthesized the results in a report for the publisher.",
    "outcome": "Readers interpreted “Join” as the way to create a free account and landed in the paid signup flow. Competing headlines and prompts made it harder to focus on registration.",
    "skills": ["Moderated usability testing", "Task observation", "Behavioral measurement", "UX recommendations", "Stakeholder reporting"],
    "image": "assets/orange-and-brown-247sports.png",
    "alt": "Archived Orange and Brown Report homepage on 247Sports, with Log In and a green Join button in the upper-right navigation.",
    "impact": "Our usability recommendations informed the publisher’s redesign. The new site gives readers a dedicated free sign-up path and treats paid subscriptions as a separate step.",
    "comparison": {
      "before": "On 247Sports, “Join” appeared beside “Log In.” The labels did not tell new readers which path led to free registration.",
      "beforeImage": ["assets/orange-and-brown-247sports.png", "Archived Orange and Brown Report homepage with Log In and a green Join button in the same header.", "247Sports archive, December 20, 2024."],
      "recommendation": "Give free account creation, paid subscription, and returning-user login distinct labels. Reduce competing content around signup and make navigation easier to scan.",
      "after": "The publisher’s new registration guide shows a “Sign Up” entry point and walks readers through account creation and email verification. Subscription instructions are separate, and the new site gives articles and forums distinct entry points.",
      "afterLink": ["See the redesigned signup in the publisher’s screenshots", "https://theobr.com/blogs/entry/6-how-to-set-up-your-new-obr-registration/"]
    },
    "links": [
      ["Read the usability report excerpt (PDF)", "assets/reports/orange-and-brown-usability-report-excerpt.pdf"],
      ["Original 247Sports address", "https://247sports.com/nfl/cleveland-browns/"],
      ["Archived OBR homepage", "https://web.archive.org/web/20241220033940/https://247sports.com/nfl/cleveland-browns/"],
      ["Redesigned OBR website", "https://theobr.com/"],
      ["Publisher’s illustrated registration guide", "https://theobr.com/blogs/entry/6-how-to-set-up-your-new-obr-registration/"],
      ["Publisher’s subscription and migration FAQ", "https://theobr.com/articles.html/11_news-and-analysis/frequently-asked-questions-about-the-obrs-big-move-r66/"]
    ]
  },
  {
    "id": "banweb-heuristic-evaluation",
    "category": "ux-research",
    "status": "Heuristic evaluation",
    "title": "Improving course registration at Michigan Tech",
    "summary": "My evaluation identified friction in legacy Banweb and informed subsequent registration improvements.",
    "stakeholder": "Michigan Technological University’s student registration service.",
    "role": "I independently evaluated the two workflows, recorded and rated usability issues, and proposed changes to the interface and instructions.",
    "question": "Where could Banweb give students clearer feedback and help them recover from errors during routine administrative tasks?",
    "method": "I walked through the address and phone update and course registration workflows using Nielsen’s usability heuristics. I recorded which interface behaviors supported each heuristic, where problems appeared, and how severe they were.",
    "outcome": "The legacy registration menu had helpful breadcrumbs, but overlapping options and an outdated textbook link complicated navigation. In the separate address-update workflow, I found unclear confirmation and a vague validation message when selecting a future address.",
    "skills": ["Heuristic evaluation", "Severity ratings", "Error recovery", "Navigation and labeling", "UX recommendations"],
    "image": "assets/banweb-registration-before.png",
    "alt": "Legacy Banweb registration menu with an arrow identifying the outdated textbook link.",
    "impact": "The evaluation informed subsequent improvements to the registration experience. Michigan Tech’s move to Experience was a broader university initiative.",
    "comparison": {
      "before": "Students navigated the legacy Banweb menu, where course-registration actions appeared alongside overlapping choices and an outdated textbook link.",
      "beforeImage": ["assets/banweb-registration-before.png", "Legacy Banweb registration menu with a red annotation pointing to Express Textbook.", "Original screenshot and annotation from my heuristic evaluation workbook."],
      "recommendation": "Consolidate overlapping navigation, remove or update stale links, and retain the clear labels and orientation cues that worked.",
      "after": "Experience provides a dedicated Student Registration card. Michigan Tech’s documented main menu groups preparation, registration, planning, and browsing into clearly labeled actions.",
      "afterImage": ["assets/experience-registration-after.png", "Michigan Tech registration menu with Register for Classes highlighted among task-specific actions.", "Screenshot from Michigan Tech’s public Service Desk guide."]
    },
    "links": [
      ["Read the evaluation workbook excerpt (PDF)", "assets/reports/banweb-registration-workbook-excerpt.pdf"],
      ["Legacy Banweb address", "https://banweb.mtu.edu/"],
      ["Michigan Tech Experience", "https://www.mtu.edu/experience/"],
      ["Service Desk registration walkthrough", "https://servicedesk.mtu.edu/TDClient/1801/Portal/KB/Article/165623/Register-for-Classes"]
    ]
  },
  {
    "id": "acmal-onboarding-usability",
    "category": "ux-research",
    "status": "Remote think-aloud evaluation",
    "title": "Improving onboarding for Michigan Tech lab users",
    "summary": "Remote usability sessions revealed why new Facility Online Manager users overlooked setup guidance. Our findings informed onboarding improvements.",
    "stakeholder": "The director of Michigan Tech’s Applied Chemical and Morphological Analysis Laboratory (ACMAL).",
    "role": "I co-authored the evaluation memo for the ACMAL director. Our team observed where new users got stuck and translated those observations into recommendations for the guide and account setup entry points.",
    "team": "Cornelius Suom-Kogle, evaluation and memo co-author.",
    "question": "Can new users find the Facility Online Manager guide and distinguish creating an account from logging in?",
    "method": "We moderated remote think-aloud sessions over Zoom. First-time users attempted to set up an account to request laboratory equipment. We followed their first clicks and how they interpreted account and help options, then summarized the patterns in a memo for the lab director.",
    "outcome": "Users scanned for account actions and overlooked the Internal User Guide until prompted. The terminology in the setup instructions also made it harder to tell how new-account creation related to login.",
    "skills": ["Remote moderation", "Think-aloud testing", "Onboarding evaluation", "Documentation usability", "Stakeholder reporting"],
    "image": "assets/fom-onboarding-after.png",
    "alt": "Michigan Tech Facility Online Manager page with separate Log into FOM and Create New Account buttons.",
    "impact": "Our findings informed changes to the onboarding entry point for a system Michigan Tech researchers, students, and staff use to access and schedule lab equipment.",
    "comparison": {
      "before": "The original evaluation documented a prominent login area with little guidance pointing first-time users to the Internal User Guide.",
      "recommendation": "Give account creation clearer wording and place a visible cue for first-time users near the account actions. Cross-reference the login and account creation terminology in the guide.",
      "after": "The public FOM page now presents “Log into FOM” and “Create New Account” as separate actions and lists User Guides in its resources.",
      "afterImage": ["assets/fom-onboarding-after.png", "Facility Online Manager landing page with separate login and account creation buttons.", "Current public Facility Online Manager landing page."]
    },
    "links": [
      ["Read the usability memo excerpt (PDF)", "assets/reports/acmal-fom-usability-memo-excerpt.pdf"],
      ["Original ACMAL address", "https://www.mtu.edu/acmal/"],
      ["Current Facility Online Manager landing page", "https://www.mtu.edu/fom/"],
      ["Materials Characterization and Fabrication Core Facility", "https://www.mtu.edu/mcff/"]
    ]
  },
  {
    "id": "rocket-league",
    "category": "human-factors",
    "status": "Published research",
    "title": "Training better decisions in Rocket League",
    "summary": "Using cognitive task analysis to turn expert strategies into an esports training intervention.",
    "role": "I designed the study procedures, wrote the experimental protocol, and helped develop the training intervention. I collected participant data, built a codebook for players’ reported strategies, and ran the statistical analysis in R. I co-authored the published paper as first author and presented the research as a poster at the HFES Annual Meeting in Reno.",
    "team": "Nya McDougald, Mercy Barikor, Jake Glenzer-Czenczek, and Elizabeth S. Veinott.",
    "question": "Can training based on expert task diagrams improve how players perform and what strategies they use?",
    "method": "The team interviewed three expert players and one coach, then ran a randomized pre/post comparison of a task-diagram-informed ShadowBox video and an expert-gameplay control video. The performance analysis included 48 participants. In R, I checked inclusion flags and missing values, compared change scores, and modeled post-training performance with baseline scores as a covariate.",
    "outcome": "Mean scores increased by 103.54 points in the ShadowBox group and 10.83 in the control group. The paper reports that the performance difference did not reach statistical significance. Players rated ShadowBox easier to understand and implement, and reported strategies closer to those identified by experts.",
    "skills": [
      "Cognitive task analysis",
      "Randomized experiments",
      "Qualitative coding",
      "R",
      "ANCOVA"
    ],
    "image": "assets/mean-improvement.png",
    "alt": "Mean Rocket League score change of 10.83 points for control and 103.54 for ShadowBox, with error bars.",
    "caption": "Aggregate pre-to-post score changes for the two training groups, with 24 included records per group.",
    "poster": {
      "preview": "assets/rocket-league-poster-preview.jpg",
      "src": "assets/rocket-league-poster.png",
      "alt": "Rocket League research poster summarizing the task diagram interviews and the randomized training evaluation."
    },
    "links": [
      [
        "Published paper",
        "https://doi.org/10.1177/10711813261475175"
      ],
      [
        "HFES Reno poster session",
        "https://hfesam2026.conference-program.com/presentation/?id=POST345&sess=sess246"
      ],
      [
        "NDM conference program",
        "https://naturalisticdecisionmaking.org/wp-content/uploads/2026/02/NDM18Agenda.pdf#page=11"
      ]
    ],
    "featured": true
  },
  {
    "id": "shopping-decision-research-proposal",
    "category": "human-ai",
    "status": "Research proposal",
    "title": "Can a conversational shopping assistant reduce decision deferment?",
    "summary": "A proposed experiment on whether conversational recommendations help online shoppers choose among similar products.",
    "role": "I authored the proposal, reviewed research on choice overload and conversational recommendations, and specified the hypotheses, study conditions, measures, and analysis plan.",
    "question": "How does conversational product guidance affect whether shoppers defer a choice, and what are its effects on workload, confidence, and perceived usability?",
    "method": "The proposal calls for randomly assigning about 75 Michigan Tech students, 25 per condition, to unassisted browsing, conventional keyword search and filters, or a conversational recommender. Planned measures include choice versus deferment, decision time, NASA-TLX workload, confidence, and an adapted System Usability Scale.",
    "outcome": "The written proposal defines the testable hypotheses, participant criteria, interface conditions, and planned analyses. The analysis plan specifies summarizing deferment rates and considering logistic regression for the binary outcome. Participant recruitment and outcomes are described as planned work.",
    "skills": ["Literature synthesis", "Between-subjects experimental design", "Behavioral measures", "NASA-TLX", "Statistical analysis planning"],
    "links": [
      ["Read the research proposal (PDF)", "assets/shopping-decision-research-proposal.pdf"]
    ]
  },
  {
    "id": "trust-ai-teammate",
    "category": "human-ai",
    "status": "Exploratory course research",
    "title": "When people follow an AI teammate",
    "summary": "A behavioral task that measures when someone changes their mind after seeing a teammate’s advice.",
    "role": "Study collaborator and R analysis author. I checked session completeness and trial counts, and prepared measures of initial judgments, confidence, and answer switching.",
    "team": "Santo Butler and Eli Fitzpatrick.",
    "question": "When a teammate disagrees with a participant’s initial judgment, what predicts whether the participant revises their answer?",
    "method": "Participants classified human-written passages, saw a recommendation, and made a final judgment. The analysis treated a change after disagreement as observable evidence of advice use. I also checked repeated sessions before preparing the pilot data for analysis.",
    "outcome": "In the pilot’s AI-versus-human teammate comparison, the reported rates of following contradictory advice were 48% for AI and 36.7% for the human teammate. The difference did not reach statistical significance. The exploratory analysis included repeated sessions.",
    "skills": [
      "Behavioral study design",
      "Data validation",
      "Human–AI trust",
      "R"
    ],
    "image": "assets/screenshots/p3-teammate/thumb.png",
    "alt": "Team presentation cover for Trust in an AI Teammate.",
    "links": [
      [
        "Selected slides from the team presentation",
        "course-projects.html#p3-teammate"
      ]
    ],
    "featured": true
  },
  {
    "id": "digital-twin",
    "category": "innovation",
    "status": "Startup challenge finalist",
    "title": "Digital Twin for worksite safety",
    "summary": "A co-founded worksite-safety concept pitched at the Michigan Collegiate Startup Challenge.",
    "role": "Co-founder and pitch presenter. I presented the worksite-safety concept on behalf of the team at Grand Valley State University.",
    "team": "Co-founded with Philip Dake.",
    "question": "How could a digital representation of a worksite help teams notice and respond to unsafe conditions?",
    "method": "We framed the concept around worker safety and operational continuity, then prepared an executive presentation that explained the proposed technology to a startup competition audience.",
    "outcome": "Top-10 finalist at the Michigan Collegiate Startup Challenge. The available evidence documents a concept, an executive video, and the competition pitch.",
    "skills": [
      "Customer-facing communication",
      "Technology innovation",
      "Value proposition",
      "Technology commercialization"
    ],
    "image": "assets/visible-twin.jpg",
    "alt": "VisibleTwin prototype view showing simulated workers inside a marked worksite zone.",
    "caption": "Prototype shown in the VisibleTwin executive pitch.",
    "video": {
      "title": "VisibleTwin executive pitch",
      "src": "assets/visible-twin.mp4",
      "description": "The one-minute video introduces the problem of worksite awareness, shows the simulated work zone, and illustrates how an alert might be presented to a worker or supervisor."
    },
    "links": [
      [
        "LinkedIn profile and project announcement",
        "https://www.linkedin.com/in/stanislaus-oshimeje"
      ]
    ],
    "featured": true
  },
  {
    "id": "robot-microexpressions",
    "category": "hri",
    "status": "Conference presentation",
    "title": "How people read robot micro-expressions",
    "summary": "A team study of which facial cues people rely on when interpreting brief robot expressions in VR.",
    "role": "Team researcher and co-author. The source deck documents shared study, prototype, and analysis work.",
    "team": "Emilie Rummer, Tony Garnett, and Icarus Hickman.",
    "question": "Can people recognize brief emotional expressions on a simulated social robot, and which features guide their interpretation?",
    "method": "The team built and displayed the robot in Blender and Godot, presented 18 expressions across six emotion categories in randomized order, and used semi-structured interviews to capture interpretations. Responses were coded for cues such as eyes, brows, mouth, and color.",
    "outcome": "Eyes and mouth were the most frequently cited features in the team’s analysis. The result offers a starting point for designing clearer social-robot expressions. The team reported headset and time constraints.",
    "skills": [
      "Human–robot interaction",
      "VR research",
      "Semi-structured interviews",
      "Qualitative coding",
      "Blender and Godot"
    ],
    "image": "assets/robot-expression.jpg",
    "alt": "Research deck illustration of simulated robot expressions.",
    "links": [
      [
        "Midwestern Psychological Association program",
        "https://midwesternpsych.org/wp-content/uploads/sites/22/2026/03/MPA-2026-Program-3.26.26.pdf#page=290"
      ]
    ],
    "featured": true
  },
  {
    "id": "embodied-ai-loss",
    "category": "hri",
    "status": "Research presentation",
    "title": "How users respond when an AI companion disappears",
    "summary": "An assessment of how embodiment shapes reactions to instability and permanent loss.",
    "role": "Study presenter and deck author. My CV documents study design and execution using Qualtrics, Prolific, and R.",
    "team": "Advised by Elizabeth Veinott and Michael Walker.",
    "question": "Does a conversational agent’s form change how users react when it fails or becomes permanently unavailable?",
    "method": "The study compared a virtual agent, a 2D avatar, and a physically embodied agent. It examined trust, reliance during instability, adaptation, and what people said they would miss. The DataBliss presentation reports a sample of 90 and uses ANOVA, Friedman tests, and Wilcoxon follow-ups.",
    "outcome": "The talk reports an association between expecting to miss an agent and relying on it during instability. It proposes designing for failure and following up with a controlled lab study.",
    "skills": [
      "Survey research",
      "Qualtrics",
      "Prolific",
      "R",
      "Research communication"
    ],
    "image": "assets/embodied-study.jpg",
    "alt": "Slide imagery comparing forms of conversational agent embodiment.",
    "links": []
  },
  {
    "id": "llm-transparency",
    "category": "human-ai",
    "categoryLabel": "LLM Transparency and UX Design",
    "status": "Design prototype",
    "title": "Making LLM assumptions visible",
    "summary": "A large language model (LLM) prototype that lets users review presentation goals and check the sources behind generated claims.",
    "role": "HF5430 project contributor. The design artifact documents the interaction flow. Individual ownership of each screen was not specified.",
    "question": "How can an LLM show users what it assumes about audience, duration, and purpose before it generates a presentation draft?",
    "method": "The flow asks for missing details, shows an editable plan, and lets users inspect the sources behind claims. The worked example draws on NIST risk guidance and UNESCO education guidance.",
    "outcome": "A seven-page prototype documents the baseline experience, the revised flow, and example source labels. It illustrates a design proposal for review before generation.",
    "skills": [
      "Prototyping",
      "Interaction design",
      "LLM transparency",
      "Source verification"
    ],
    "image": "assets/llm-model.png",
    "alt": "Conceptual illustration of input tokens passing through connected model layers to produce output tokens.",
    "caption": "Conceptual illustration of a large language model processing input tokens and generating output tokens.",
    "links": [
      [
        "Open interactive prototype in Figma",
        "https://www.figma.com/proto/wSusjjqAsxlbFDmSWmqar9/LLM-Transparency-Prototype_Project?node-id=2-2415&t=fTjYCUpaYcY9Ai1s-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=2%3A2415"
      ]
    ]
  },
  {
    "id": "figma-component-tutorial",
    "category": "human-ai",
    "status": "UX learning design",
    "title": "Teaching component reuse in Figma",
    "summary": "A hands-on exercise that teaches designers to verify connections to reusable components.",
    "role": "I developed and evaluated the tutorial, as documented in my CV.",
    "question": "How can a learner distinguish a reusable field instance from a visually similar local frame?",
    "method": "Learners compare three forms, use Figma’s main-component navigation, change a shared border, and replace a disconnected field. That gives the learner two ways to verify component linkage.",
    "outcome": "The project includes practice screens, a step-by-step guide, and a recorded walkthrough.",
    "skills": [
      "Figma",
      "Design systems",
      "Instructional design",
      "Usability evaluation"
    ],
    "image": "assets/figma-guide.jpg",
    "alt": "The Lost but Found practice guide for checking reusable Figma components.",
    "video": {
      "title": "Figma component reuse walkthrough",
      "src": "assets/figma-tutorial.mp4",
      "poster": "assets/figma-video-poster.jpg",
      "description": "The walkthrough compares linked and standalone fields, demonstrates how to inspect the main component, and shows how replacing a standalone field with an instance restores shared updates."
    },
    "links": [
      [
        "Open interactive prototype in Figma",
        "https://www.figma.com/proto/YBUcCKxGgLy9tGnyJ3a12u/Lost-but-Found-%E2%80%94-Figma-Practice?node-id=1-18&p=f&t=oAq0vYFaFpnxislw-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1"
      ]
    ]
  },
  {
    "id": "ai-adoption",
    "category": "human-ai",
    "status": "Policy and implementation coursework",
    "title": "Evaluating AI adoption before rollout",
    "summary": "An AI procurement guide and a pilot checklist for a proposed manufacturing inspection robot.",
    "role": "I authored the presentation and co-authored the manufacturing case materials.",
    "team": "Manufacturing case developed with Nya McDougald.",
    "question": "What evidence should a public agency or manufacturing team ask for before adopting an AI system?",
    "method": "The coursework compared public procurement guidance and translated adoption concerns into pilot criteria covering speed, accuracy, workload, human intervention, and fallback procedures.",
    "outcome": "The presentation includes a five-part procurement guide and criteria for expanding, revising, or ending a manufacturing pilot.",
    "skills": [
      "Technology evaluation",
      "Human oversight",
      "Policy synthesis",
      "Risk communication"
    ],
    "links": [
      [
        "Download the presentation",
        "assets/ai-adoption.pptx"
      ]
    ]
  },
  {
    "id": "sonar-simulator",
    "category": "human-factors",
    "status": "Research prototype",
    "title": "Sonar decision simulator",
    "summary": "A research simulator for studying how people make decisions in complex systems and what contributes to decision noise, the variability in judgments under comparable conditions.",
    "role": "I wrote the study protocol and built the Qualtrics survey. I helped select the experimental task and contributed to the study design. I run participant sessions, collect study data, and conduct semi-structured interviews.",
    "question": "How do people weigh evidence in a complex system? What contributes to differences in judgments between people and to changes in the same person’s judgment across trials?",
    "method": "The PEBL simulator records responses across repeated trials. Researchers can keep the evidence and decision rules comparable to measure variability within and between people, then vary cue clarity and response rules to test whether those conditions affect decision consistency.",
    "outcome": "The project includes a research task engine, configuration, and analysis materials. Audio and scrolling animation are documented as work in progress.",
    "skills": [
      "PEBL",
      "Decision variability",
      "Behavioral experimentation",
      "Qualtrics",
      "Semi-structured interviews",
      "Task design",
      "JSON configuration"
    ],
    "image": "assets/sonar-research-lab.png",
    "alt": "Research participant viewing a simulated sonar-style display on a computer in a behavioral science lab.",
    "caption": "AI-generated illustration of a behavioral research session using a simulated sonar display."
  },
  {
    "id": "driver-warnings",
    "category": "human-factors",
    "status": "Research poster",
    "title": "How in-vehicle alerts change driver behavior",
    "summary": "A driving simulator study of multimodal warnings at rail grade crossings.",
    "role": "Co-author and research contributor. I collected and analyzed simulator and eye-tracking data for the driver-warning research described in my CV.",
    "team": "Anusha Kannan, Ani Schneiderhan, Mercy Barikor, and Elizabeth S. Veinott.",
    "question": "Do in-vehicle warnings change speed and braking at active and passive highway–rail crossings?",
    "method": "The poster reports a simulator study with 24 participants. The team compared vehicle speed and braking across notification conditions and crossing types.",
    "outcome": "The poster reports that drivers changed their behavior when an alert provided information they could act on. The team discusses the potential value of these alerts at passive crossings.",
    "skills": ["Driving simulation", "Eye tracking", "Human factors", "Experimental research"],
    "image": "assets/driving-poster.jpg",
    "alt": "Research poster on in-vehicle warnings, speed, and braking at rail crossings.",
    "links": [["Open research poster (PDF)", "assets/driving-simulator-poster.pdf"]]
  },
  {
    "id": "r-interactive-visualization",
    "category": "data",
    "status": "Interactive coursework",
    "title": "Building interactive maps and reusable charts in R",
    "summary": "An interactive Leaflet map, plus reusable functions for multi-series statistical graphics.",
    "role": "I co-authored the Leaflet project and authored the statistical graphics exercise.",
    "team": "Leaflet project credited to Stanislaus and Nithish in the source.",
    "question": "How can geographic and multi-series data be easier to explore and compare?",
    "method": "We built an interactive map from tabular delegate counts in R with Leaflet and htmltools. In a separate exercise, I wrote and demonstrated a configurable dot-chart function for multiple series.",
    "outcome": "Both R outputs are available as rendered HTML. The map supports interactive exploration and the chart exercise shows the R code and examples.",
    "skills": [
      "R",
      "R Markdown",
      "Leaflet",
      "Information visualization",
      "Reusable functions"
    ],
    "image": "assets/map-preview.jpg",
    "alt": "Preview of the rendered Leaflet map.",
    "links": [
      [
        "Open interactive Leaflet map",
        "assets/leaflet-map.html"
      ],
      [
        "Open R chart code and examples",
        "assets/r-chart-functions.html"
      ]
    ],
    "embed": "assets/leaflet-map.html"
  }
];
export const sections = {
  "experience": [
    [
      "Entrepreneurial Fellow",
      "Michigan Technological University · Office of Innovation and Commercialization",
      "Feb 2026–present",
      "Conducted 100+ customer discovery interviews and worked with faculty inventors and Tech Transfer to identify users, adoption barriers, and commercialization pathways. Fellowship work included market and adoption research for emerging diagnostics and road-safety concepts.",
      [["View fellowship projects and slides", "presentations.html#fellowship"]]
    ],
    [
      "Graduate Research Assistant",
      "Michigan Technological University",
      "Jan 2025–present",
      "Led data collection and analysis across multiple studies. My CV records work with 80+ participants using driving simulation and eye tracking, plus study design and behavioral analysis in R."
    ],
    [
      "Graduate Teaching Assistant",
      "Michigan Technological University",
      "Jan 2026",
      "Helped design lessons and led discussions in introductory engineering psychology and human factors. Evaluated assignments and supported students during office hours."
    ],
    [
      "University Lecturer",
      "Universidad Espíritu Santo and Universidad San Francisco de Quito · Ecuador",
      "May 2023–Dec 2024",
      "Developed course materials and mentored more than 500 undergraduate students across disciplines. Helped design and deliver professional development for Galápagos teachers with faculty and project coordinators."
    ],
    [
      "STEM Teacher",
      "Torremar Bilingual High School · Ecuador",
      "Apr 2020–May 2023",
      "Taught science and technology, developed hybrid STEM courses, and integrated robotics and coding into hands-on lessons.",
      [["Watch the 10th-grade social studies lesson on YouTube", "https://www.youtube.com/watch?v=zvq_GK7jJSk"]],
      {
        "title": "Classroom teaching sample · The Abolitionist Movement (10th-grade social studies)",
        "embed": "https://www.youtube-nocookie.com/embed/zvq_GK7jJSk"
      }
    ],
    [
      "Training Facilitator",
      "Manobanda Group · Ecuador",
      "Feb 2017–Apr 2020",
      "Developed and delivered food safety and quality assurance training for more than 300 employees. Used evaluation results to refine training."
    ]
  ],
  "publications": [
    [
      "Better Scores and Different Strategies: How Task Diagrams Change Rocket League Esports Training",
      "Oshimeje, S., McDougald, N., Barikor, M., Glenzer-Czenczek, J., & Veinott, E. S. (2026). Proceedings of the Human Factors and Ergonomics Society Annual Meeting.",
      "https://doi.org/10.1177/10711813261475175"
    ],
    [
      "Applying Authentic Oral Production to Improve Speaking Fluency Through Project-Based Learning Approach on EFL Students",
      "Oshimeje, S., & Flores Barahona, I. D. (2025). Ciencia Latina Revista Científica Multidisciplinar, 9(4), 2304–2323.",
      "https://doi.org/10.37811/cl_rcm.v9i4.18849"
    ],
    [
      "Applying Authentic Oral Production to Improve Speaking Fluency Through Project-Based Learning Approach on EFL Students",
      "Related 2023 university repository work credited to Flores Barahona, Oshimeje, and Contreras Falcones.",
      "https://repositorio.uees.edu.ec/items/768aaebc-c59c-4ea1-a6a7-5266d2ef6974"
    ]
  ],
  "achievements": [
    [
      "Using Task Diagrams to Improve Cognitive Esports Training",
      "18th International Conference on Naturalistic Decision Making · University of Virginia · June 2026",
      "Presented at UVA in Charlottesville. Co-authored with Nya McDougald, Kaitlyn Roose, and Elizabeth Veinott.",
      "https://naturalisticdecisionmaking.org/wp-content/uploads/2026/02/NDM18Agenda.pdf#page=11"
    ],
    [
      "Better Scores and Different Strategies: How Task Diagrams Change Rocket League Esports Training",
      "HFES ASPIRE 2026 · Reno, Nevada · October 22",
      "Presented the Rocket League training research as a poster at the Human Factors and Ergonomics Society International Annual Meeting.",
      "https://hfesam2026.conference-program.com/presentation/?id=POST345&sess=sess246",
      [["View the research poster", "project-rocket-league.html#research-poster"]]
    ],
    [
      "Identifying Subtleties: Assessing Human Perception of Simulated Robot Micro-Expressions",
      "Midwestern Psychological Association · 2026",
      "Co-authored team presentation on emotional cues in simulated robot expressions.",
      "projects.html#robot-microexpressions"
    ],
    [
      "Designing Embodied Conversational AI Interfaces for Scenarios of Permanent Agent Loss",
      "DataBliss · Northern Michigan University · 2026",
      "Presented research on how agent embodiment shapes reactions to failure.",
      "projects.html#embodied-ai-loss"
    ],
    [
      "Top 10 Finalist · Michigan Collegiate Startup Challenge",
      "Grand Valley State University · 2026",
      "Pitched Digital Twin, a co-founded worksite-safety concept.",
      "projects.html#digital-twin"
    ],
    [
      "Eastern Michigan University Hackathon",
      "Michigan Tech representative",
      "Presented a team EEG-based brain–computer interface project at the 24-hour event.",
      null
    ],
    [
      "Conference funding",
      "Michigan Tech",
      "Received conference support from Graduate Student Government and the Institute of Computing and Cybersystems.",
      null
    ]
  ],
  "skills": [
    [
      "Experimental design and human factors",
      "I write study protocols, design experimental procedures, run participant sessions, and collect behavioral data.",
      "Randomized pre/post studies, cognitive modeling, cognitive task analysis, semi-structured interviews, and behavioral measurement.",
      [["Rocket League training study", "project-rocket-league.html"], ["Sonar decision study", "project-sonar-simulator.html"]]
    ],
    [
      "Behavioral data analysis and visualization",
      "I validate experimental data, code open-ended responses, and use statistical models to evaluate what changed after an intervention.",
      "R, R Markdown, Python, Welch’s t-test, ANCOVA, qualitative codebooks, and interactive visualization with Leaflet.",
      [["Training analysis in R", "project-rocket-league.html"], ["Interactive maps and charts", "project-r-interactive-visualization.html"]]
    ],
    [
      "UX research and human–AI interaction",
      "I use task-based studies to understand where users get stuck, synthesize observations into findings, and communicate design recommendations to stakeholders.",
      "Moderated usability testing, remote think-aloud protocols, qualitative synthesis, heuristic evaluation, and Figma prototyping.",
      [["Orange and Brown usability study", "project-orange-and-brown-usability.html"], ["Banweb heuristic evaluation", "project-banweb-heuristic-evaluation.html"], ["ACMAL onboarding evaluation", "project-acmal-onboarding-usability.html"], ["LLM transparency prototype", "project-llm-transparency.html"], ["AI teammate study", "project-trust-ai-teammate.html"]]
    ],
    [
      "Research tools and simulation",
      "I build Qualtrics surveys and use simulated environments to study how people interpret cues and decide when to act.",
      "Qualtrics, Prolific, PEBL, eye tracking, driving simulation, and ROS 2 support for social robotics prototypes.",
      [["Driving simulator study", "project-driver-warnings.html"], ["Robot micro-expression study", "project-robot-microexpressions.html"]]
    ],
    [
      "Customer discovery and commercialization",
      "I’ve conducted more than 100 customer discovery interviews and worked with faculty inventors and Tech Transfer to identify users and adoption barriers.",
      "Market and competitive research, workflow analysis, value proposition development, and pilot planning.",
      [["Entrepreneurial Fellowship slides", "presentations.html#fellowship"], ["Digital Twin pitch", "project-digital-twin.html"]]
    ],
    [
      "Training and research communication",
      "I design learning materials, train educators, and communicate research findings through papers, talks, and posters.",
      "Curriculum development, technical facilitation, research writing, and bilingual communication in English and Spanish.",
      [["Teaching and training experience", "experience.html"], ["Research presentations", "presentations.html"]]
    ]
  ]
};
