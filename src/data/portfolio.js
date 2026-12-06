/* =====================================================================
   SADHAN NP — WEBSITE CONTENT
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit to update your website.
   Change the text between the quotes "like this", save, and refresh.

   • Images go in:   public/assets/images/
   • Project images: public/assets/images/projects/
   • Your CV:        public/assets/SADHAN_NP_CV.pdf  (keep this exact name)

   Rules: keep the quotes, keep the commas between items,
   and copy an existing block when you want to add a new one.
   ===================================================================== */

window.PORTFOLIO = {

  /* ---------- 1. BASIC INFO ---------- */
  site: {
    name: "SADHAN NP",
    headline: ["SADHAN", "NP"],          // the giant words at the top of the page
    heroPhoto: "public/assets/images/hero-cutout.png",   // a photo of you with a transparent background (PNG)
    taglineLine1: "CREATING DIGITAL EXPERIENCES",
    taglineLine2: "BEYOND EXPECTATIONS.",
    roles: ["IT Support", "Data Analyst", "MIS Executive", "Creative Designer"],
    openTo: "Open to IT Support, Data Analyst, MIS, Inventory and Digital Marketing roles in the UAE",   // shown in the hero and About; "" hides it
    cv: "public/assets/SADHAN_NP_CV.pdf",
    cvFileName: "SADHAN_NP_CV.pdf",
    // Optional: paste a Formspree (formspree.io) link here so the contact form
    // sends messages straight to your inbox, e.g. "https://formspree.io/f/abcdwxyz".
    // Leave it empty and the form opens the visitor's email app instead.
    formEndpoint: ""
  },

  /* ---------- 2. CONTACT LINKS ---------- */
  contact: {
    email: "sadhannp036@gmail.com",
    linkedin: "https://www.linkedin.com/in/sadhan-n-p-82aa1b220",
    github: "https://github.com/capz0123",
    phone: "+971 58 904 0023",     // shows a "Call me" link
    whatsapp: "971589040023",      // country code + number, digits only
    location: "Dubai, UAE"
  },

  /* ---------- SERVICES ----------
     icon can be: "support", "inventory", "web", "landing", "dashboard", "excel", "brand", "social", "marketing" */
  services: [
    { icon: "support",   title: "IT Support & Troubleshooting", text: "Help desk support for hardware, software, Windows, POS systems and basic networking." },
    { icon: "dashboard", title: "Power BI Dashboards",        text: "Interactive dashboards that turn raw sales and business data into clear KPIs and trends." },
    { icon: "excel",     title: "Excel MIS Reports",          text: "Daily and monthly MIS, sales and inventory reports that management can act on." },
    { icon: "inventory", title: "Inventory & Stock Control",  text: "Stock tracking, counts, ordering, replenishment and wastage reporting." },
    { icon: "web",       title: "Website Development",        text: "Responsive websites and portfolios built with HTML, CSS and JavaScript." },
    { icon: "social",    title: "Social Media Creatives",     text: "Posts, ads and posters designed in Photoshop and Canva." },
    { icon: "marketing", title: "Digital Marketing Support",  text: "Campaign creatives, product listings and performance reports that show what is working." }
  ],

  /* ---------- 3. ABOUT ME ---------- */
  about: {
    photo: "public/assets/images/about-bw.jpg",   // photo in the About section
    heading: "Design, data and code that solve real problems.",
    signature: "Sadhan",
    intro: "I'm Sadhan NP, an IT support and data analyst professional based in Dubai, with a Bachelor of Computer Applications, a Data Science certification and nearly 4 years of experience in IT support, data analysis, MIS reporting, inventory management and billing.",
    background: "I troubleshoot hardware, software and POS systems, build Power BI dashboards, write SQL queries, prepare Excel MIS reports and manage stock. I also design social media creatives and build websites, which is why I'm exploring digital marketing too.",
    extra: "Languages: English, Hindi, Malayalam, Tamil and Telugu.",   // optional extra paragraph — leave "" to hide it

    yearsExperience: "3",   // nearly 4 years — shown as "3+"; e.g. "2" — adds a "Years experience" counter to the stats strip

    // Skills: level can be "Advanced", "Proficient" or "Learning".
    // These levels are a starting guess — change them to match you.
    technicalSkills: [
      { name: "Power BI",       level: "Advanced" },
      { name: "Excel & MIS",    level: "Advanced" },
      { name: "SQL",            level: "Proficient" },
      { name: "Python",         level: "Proficient" },
      { name: "IT Support",     level: "Advanced" },
      { name: "Windows & POS",  level: "Advanced" },
      { name: "Inventory",      level: "Advanced" },
      { name: "Machine Learning", level: "Learning" },
      { name: "HTML & CSS",     level: "Proficient" },
      { name: "Java",           level: "Learning" },
      { name: "Networking",     level: "Learning" },
      { name: "GitHub",         level: "Proficient" }
    ],
    creativeSkills: [
      { name: "Canva",          level: "Advanced" },
      { name: "Photoshop",      level: "Proficient" }
    ],
    // Add SEO, Google Ads, Meta Ads etc. here once you've learned or used them.
    marketingSkills: [
      { name: "Social media content", level: "Proficient" },
      { name: "Ad creatives",          level: "Proficient" },
      { name: "Campaign reporting",    level: "Proficient" }
    ],

    // Timeline: add, remove or reorder entries. type is "education" or "work".
    timeline: [
      { type: "work",      period: "2024 – 2026", title: "Bakes Manager (Inventory, MIS & POS)", place: "Extra Mart Hypermarket & Bakes Food Court, Pileru", text: "Managed section inventory, stock counts and wastage, ran billing and POS systems with first-level troubleshooting, and prepared daily sales and inventory MIS reports in Excel." },
      { type: "work",      period: "2023 – 2024", title: "Business Accounts Executive (IT Support & E-commerce)", place: "Habiz Pvt Ltd, Mumbai", text: "Provided day-to-day IT support, managed e-commerce product data and pricing, and prepared MIS reports from account and sales data." },
      { type: "work",      period: "6 months",    title: "Data Analysis Intern", place: "Luminar Technolab, Calicut", text: "Cleaned, analysed and visualised business data with Python, SQL and Power BI. Built a Loan Prediction model and a Sales & Business Dashboard." },
      { type: "work",      period: "2022 – 2023", title: "Sales Executive (IT Accessories & Services)", place: "Ashtel Pvt Ltd, Tirur", text: "Sold IT accessories and services to business clients and handled B2B orders from enquiry to billing and delivery." },
      { type: "education", period: "2023 – 2024", title: "Certification in Data Science", place: "Luminar Technolab, Calicut", text: "" },
      { type: "education", period: "2018 – 2021", title: "Bachelor of Computer Applications (BCA)", place: "Jai Bharat Arts & Science College, Perumbavoor, Kerala", text: "" }
    ]
  },

  /* ---------- 4. PORTFOLIO CATEGORIES ----------
     To add a category, copy one line and give it a new id.
     Then use that id in the "category" of your projects. */
  categories: [
    { id: "web",      name: "Web Development" },
    { id: "data",     name: "Data Analytics" },
    { id: "graphic",  name: "Graphic Design" },
    { id: "ai",       name: "AI Creative Lab" }
  ],

  /* ---------- 5. PROJECTS ----------
     To add a project: copy one { ... } block, paste it, and edit it.
     image   → put the file in public/assets/images/projects/ and write its path
     link    → full web address of the live project ("" shows "Link coming soon")
     featured: true → shown in the swipe gallery and floating around the 3D monitor (best 6) */
  projects: [
    // ----- Web development -----
    // The Personal Portfolio, Sales & Business Dashboard and Loan Prediction projects come from your CV.
    // Everything else is a SAMPLE placeholder: replace it with your real work or delete it.
    { category: "web", title: "Personal Portfolio Website", image: "public/assets/images/projects/web-portfolio.jpeg",
      description: "Responsive personal portfolio hosted on GitHub Pages, now rebuilt with a cinematic design and a simple content file for updates.",
      tech: ["HTML", "CSS", "JavaScript", "GitHub Pages"], link: "https://capz0123.github.io/My-portfolio", featured: true },
    { category: "web", title: "Restaurant Business Website", image: "public/assets/images/projects/web-business.jpeg",
      description: "A warm, mobile-first website for a Kerala restaurant with menu highlights, table booking and catering enquiries.",
      tech: ["HTML", "CSS", "JavaScript"], link: "" },
    { category: "web", title: "E-commerce Store Concept", image: "public/assets/images/projects/web-ecom.jpeg",
      description: "Mobile accessories store concept with product categories, search, shopping cart and checkout.",
      tech: ["HTML", "CSS", "JavaScript"], link: "" },
          { category: "graphic", title: "Coffee Brand Identity", image: "public/assets/images/projects/g-brand.jpeg",
      description: "Logo, colour palette, business cards and cup design for a coffee roaster.",
      tech: ["Photoshop", "Canva"], link: "" },


    // ----- Data analytics -----
    // Projects below marked SAMPLE are example placeholders — replace them with your own work or delete them.
    { category: "data", title: "KSRTC Bus Analysis Dashboard", image: "public/assets/images/projects/data-ksrtc.jpeg",
      description: "Power BI dashboard analysing KSRTC trips, revenue by depot, occupancy by hour and service type to spot busy routes and quiet hours.",
      tech: ["Power BI", "Power Query", "DAX", "Excel"], link: "", featured: true },
    { category: "data", title: "Sales & Business Dashboard", image: "public/assets/images/projects/data-sales.jpeg",
      description: "Interactive Power BI dashboard tracking sales performance and key business metrics: KPIs, monthly trend, regions and top products.",
      tech: ["Power BI", "DAX", "SQL", "Excel"], link: "", featured: true },
    { category: "data", title: "Loan Prediction Model", image: "public/assets/images/projects/data-loan.jpg",
      description: "Machine learning model in Python that predicts loan approval from applicant data, with data cleaning, feature engineering and model evaluation.",
      tech: ["Python", "Pandas", "scikit-learn", "Jupyter"], link: "", featured: true },
    { category: "data", title: "HR Attrition Analysis", image: "public/assets/images/projects/data-powerbi.jpg",
      description: "Power BI project exploring why employees leave, by age, department, tenure and overtime.",
      tech: ["Power BI", "Power Query", "DAX"], link: "" },
    { category: "data", title: "Monthly Budget Excel Report", image: "public/assets/images/projects/data-excel.jpg",
      description: "Automated Excel report with formulas, summary totals and charts that update when new months are added.",
      tech: ["Excel", "Power Query"], link: "" },

    // ----- Graphic design -----
    { category: "graphic", title: "Logo Design Collection", image: "public/assets/images/projects/g-logo.jpg",
      description: "Six minimal logo marks, each built from one simple geometric idea.",
      tech: ["Photoshop", "Canva"], link: "" },
    { category: "graphic", title: "Typography Poster", image: "public/assets/images/projects/g-poster.jpg",
      description: "Bold type-only poster series for a design festival, in two colourways.",
      tech: ["Photoshop"], link: "" },
    { category: "graphic", title: "Social Media Ads", image: "public/assets/images/projects/g-social.jpeg",
      description: "Scroll-stopping sale campaign posts in three colour variations.",
      tech: ["Canva", "Photoshop"], link: "" },
    { category: "graphic", title: "Coffee Brand Identity", image: "public/assets/images/projects/g-brand.jpeg",
      description: "Logo, colour palette, business cards and cup design for a coffee roaster.",
      tech: ["Photoshop", "Canva"], link: "" },
    { category: "graphic", title: "Creative Photo Composite", image: "public/assets/images/projects/g-creative.jpeg",
      description: "Surreal composite of a lone doorway glowing under a giant moon.",
      tech: ["Photoshop"], link: "" },

    // ----- AI creative lab -----
    { category: "ai", title: "AI Design Concepts", image: "public/assets/images/projects/ai-concepts.jpg",
      description: "Abstract concept art made with AI tools, then refined and finished by hand.",
      tech: ["AI tools", "Photoshop"], link: "" },
    { category: "ai", title: "Website Concept Previews", image: "public/assets/images/projects/ai-sites.jpg",
      description: "Fast website concepts explored with AI, used to pick a direction before building.",
      tech: ["AI tools", "HTML", "CSS"], link: "" },
    { category: "ai", title: "Creative Experiments", image: "public/assets/images/projects/ai-exp.jpg",
      description: "Generative pattern studies made with code: circles, waves, particles and grids.",
      tech: ["JavaScript", "AI tools"], link: "" }
  ]
};
