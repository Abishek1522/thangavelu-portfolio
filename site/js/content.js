/* ==========================================================================
   CONTENT (the "CMS")
   Everything shown on the site lives in this file. To add a project, copy one
   object in `projects`, change the fields, and it appears in the work list AND
   gets its own case-study page automatically (case-study.html?p=<slug>).
   `plate` picks the generated artwork: "heart", "travel" or "homespace".
   ========================================================================== */
window.SITE = {
  name: "Thangavelu S",
  role: "Software developer",
  location: "Tamil Nadu, India",
  email: "thangavelu1524@gmail.com",
  links: {
    linkedin: "https://linkedin.com/in/thangavelus15",
    github: "https://github.com/Abishek1522",
    resume: "assets/Thangavelu_S_Software_Developer_Resume.pdf"
  },
  lead: "Software developer building data-driven web applications with FastAPI, MySQL and AI/ML Technologies.",
  status: "Open to developer and data roles",
  studying: "M.Sc. Applied Data Science, SRM",
  statement: [
    "I build web applications end to end, from the MySQL schema and FastAPI routes to the interface people actually click.",
    "I'm also studying applied data science, so the data and machine learning behind a product are part of how I think about it."
  ],
  facts: [
    { label: "Studying", value: "M.Sc. Applied Data Science, SRM Institute of Science and Technology" },
    { label: "Works with", value: "Python, FastAPI, MySQL, JavaScript, Pandas, scikit-learn" },
    { label: "Deploys with", value: "GitHub to Vercel, with secrets kept in environment variables" }
  ],

  projects: [
    {
      slug: "homespace-essentials",
      title: "Homespace Essentials",
      kind: "E-commerce website",
      year: "2025",
      role: "Design and full-stack development",
      plate: "homespace",
      summary: "A website for an electronics and furniture shop, so customers can browse the range and buy online.",
      overview: [
        "Homespace Essentials takes a shop that sells electronics, furniture, vessels and cooking products and puts it on the internet. Customers no longer need to visit in person to see what is in stock or to place an order.",
        "The site opens on a landing page that introduces the shop, then splits into one module per product category. Each module keeps its own product information, so the shop can grow one category at a time."
      ],
      flow: [
        { name: "Storefront", note: "Frontend written in Python: landing page and a page per category." },
        { name: "FastAPI", note: "API routes for browsing products and placing orders." },
        { name: "MySQL", note: "Stores product information and customer orders." },
        { name: "Vercel", note: "Hosts the site so anyone can reach it from the internet." }
      ],
      points: [
        { title: "A module for each category", text: "Electronics, furniture, vessels and cooking products each have their own section and their own product records." },
        { title: "Built for ordering, not just browsing", text: "The goal is the same flow people know from Amazon or Flipkart: find a product, then order it, on a shop's own website." },
        { title: "A landing page that does the introducing", text: "The first screen is designed to feel like the front door of the shop, then hands people straight to the categories." }
      ],
      stack: ["Python", "FastAPI", "MySQL", "Vercel"],
      live: "https://homespace-essentials.vercel.app",
      github: "https://github.com/Abishek1522"
    },
    {
      slug: "heart-disease-prediction",
      title: "Heart Disease Prediction",
      kind: "Machine learning web app",
      year: "2026",
      role: "Full-stack and model development",
      plate: "heart",
      summary: "A web app that estimates heart-disease risk from the health details a person enters.",
      overview: [
        "This is a full-stack machine learning application. A person fills in their health inputs in the browser, and the backend returns a risk prediction.",
        "The model side uses Random Forest for training on the dataset and Monte Carlo simulation for risk prediction. The API layer and the interface are separate, so either one can change without touching the other."
      ],
      flow: [
        { name: "Vite frontend", note: "Collects the inputs and shows the result." },
        { name: "FastAPI", note: "Routes requests and runs model inference." },
        { name: "Random Forest and Monte Carlo", note: "Trained on the dataset to produce a risk prediction." },
        { name: "Vercel", note: "Deployed straight from GitHub on every push." }
      ],
      points: [
        { title: "Model behind an API", text: "Prediction runs in Python on FastAPI, so the frontend only sends inputs and renders the answer." },
        { title: "Two algorithms, one prediction", text: "Random Forest handles training on the dataset, and Monte Carlo simulation supports the risk prediction." },
        { title: "Shipped through GitHub and Vercel", text: "The GitHub-to-Vercel integration deploys the app automatically, so a push is a release." }
      ],
      stack: ["FastAPI", "Vite", "Random Forest", "Monte Carlo", "Vercel"],
      live: "https://heart-risk-predictor-v1.vercel.app",
      github: "https://github.com/Abishek1522"
    },
    {
      slug: "smart-travel-guide",
      title: "Smart Travel Guide",
      kind: "Full-stack web application",
      year: "2026",
      role: "Full-stack development",
      plate: "travel",
      summary: "A travel guide that brings destination information and travel tips into one place.",
      overview: [
        "Smart Travel Guide gathers destination information and practical guidance into a single web experience. The live version is called Trip to India.",
        "The frontend is HTML, CSS, JavaScript and Bootstrap. A Python FastAPI backend serves it, using httpx to call external REST APIs, and stores its data in a cloud-hosted MySQL 8.4 database."
      ],
      flow: [
        { name: "Bootstrap frontend", note: "HTML, CSS and JavaScript pages for exploring destinations." },
        { name: "FastAPI and httpx", note: "Serves the app and calls external REST APIs." },
        { name: "MySQL 8.4", note: "Cloud-hosted database with stored procedures." },
        { name: "Vercel CI/CD", note: "Automatic deploys from GitHub, with credentials in environment variables." }
      ],
      points: [
        { title: "Data in stored procedures", text: "The database logic lives in MySQL stored procedures, reached from Python with mysql-connector-python." },
        { title: "External data, one backend", text: "httpx lets the FastAPI backend fetch from outside REST APIs, so the browser only talks to one API." },
        { title: "Secrets stay out of the code", text: "Database credentials are held as environment variables on Vercel, not committed to the repository." }
      ],
      stack: ["FastAPI", "MySQL", "JavaScript", "Bootstrap", "httpx", "Vercel"],
      live: "https://trip-to-india-v3.vercel.app",
      github: "https://github.com/Abishek1522"
    }
  ],

  experience: [
    {
      dates: "Aug 2026 to Sep 2026",
      place: "Virtual internship",
      title: "Data Analytics with Python and Power BI",
      company: "AICTE, EduSkills",
      text: "Cleaned and analysed data with Python, Pandas and NumPy, and built interactive Power BI dashboards.",
      tags: ["Python", "Pandas", "NumPy", "Power BI"]
    },
    {
      dates: "Nov 2025 to Dec 2025",
      place: "Virtual internship",
      title: "Generative AI",
      company: "AICTE, EduSkills",
      text: "Studied generative AI concepts, AI tools, prompt engineering and responsible AI practices.",
      tags: ["Generative AI", "Prompt engineering", "Responsible AI"]
    },
    {
      dates: "Jan 2025 to Feb 2025",
      place: "Coimbatore",
      title: "Full Stack Development",
      company: "Virtual Softech",
      text: "Built responsive web pages and forms with HTML and CSS, including validation and input handling. Connected frontend and backend through RESTful APIs and used MySQL to store and retrieve application data.",
      tags: ["HTML and CSS", "REST APIs", "MySQL"]
    }
  ],

  skills: [
    { group: "Programming", items: [
      { name: "Python", icon: "devicon-python-plain" },
      { name: "JavaScript", icon: "devicon-javascript-plain" }
    ] },
    { group: "Web development", items: [
      { name: "HTML", icon: "devicon-html5-plain" },
      { name: "CSS", icon: "devicon-css3-plain" },
      { name: "FastAPI", icon: "devicon-fastapi-plain" },
      { name: "Flask", icon: "devicon-flask-original" },
      { name: "RESTful APIs" }
    ] },
    { group: "Databases", items: [
      { name: "MySQL", icon: "devicon-mysql-plain" },
      { name: "PL/SQL", icon: "devicon-oracle-original" }
    ] },
    { group: "Data and ML", items: [
      { name: "Pandas", icon: "devicon-pandas-plain" },
      { name: "NumPy", icon: "devicon-numpy-plain" },
      { name: "scikit-learn", icon: "devicon-scikitlearn-plain" }
    ] },
    { group: "Tools", items: [
      { name: "Git", icon: "devicon-git-plain" },
      { name: "GitHub", icon: "devicon-github-original" },
      { name: "VS Code", icon: "devicon-vscode-plain" }
    ] },
    { group: "Cloud and AI", items: [
      { name: "AWS cloud fundamentals", icon: "devicon-amazonwebservices-plain-wordmark" },
      { name: "Generative AI" },
      { name: "Prompt engineering" }
    ] }
  ],

  education: [
    { dates: "Jun 2025 to Apr 2027", degree: "M.Sc. Applied Data Science", school: "SRM Institute of Science and Technology, Chennai", score: "9.52", scoreLabel: "CGPA" },
    { dates: "Jun 2022 to Apr 2025", degree: "B.Sc. Information Technology", school: "Sri Krishna Arts and Science College, Coimbatore", score: "7.6", scoreLabel: "CGPA out of 10" }
  ],

  certifications: [
    { issuer: "NASSCOM", name: "AWS Cloud Practitioner Essentials" },
    { issuer: "Oracle", name: "Machine Learning" },
    { issuer: "Coursera", name: "Prompt Engineering" }
  ]
};
