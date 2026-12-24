export const profile = {
  name: "Kaustubh",
  headline: "Full-Stack Developer — Laravel, React, Angular, .NET, TypeScript, Python",
  email: "borkarkaustubhnitin@gmail.com",
  location: "Navi Mumbai, India",
  education: "Masters Degree",
  about:
    "I build full-stack products for freelance clients on Fiverr. My stack spans Laravel, React, Angular, .NET Core, TypeScript, and Python — with a focus on clean architecture, real-time systems, and performant frontends.",
  links: {
    github: "https://github.com/kai2o",
    linkedin: "https://www.linkedin.com/in/kaustubh-borkar1/",
    fiverr: "https://www.fiverr.com/kaustubhbork273",
  },
  skills: {
    Backend: ["Laravel", ".NET Core", "Node.js", "PostgreSQL", "Redis"],
    Frontend: ["React 19", "Angular 17+", "TypeScript", "Tailwind CSS", "Inertia.js"],
    Data: ["Python", "pandas", "scikit-learn", "Jupyter"],
    Infra: ["Docker", "CI/CD", "Vercel", "AWS (basics)"],
  },
  projects: [
    {
      name: "FindYourInfluencer",
      desc:
        "Laravel + Inertia/React admin tool: queued Apify fetches, Postgres snapshots, advisory locks, token bucket, circuit breaker, ops dashboard.",
      stack: ["Laravel 12", "React 19", "TypeScript", "PostgreSQL", "Redis"],
      url: "https://github.com/kai2o/find-your-influencer",
      featured: true,
      external: false,
    },
    {
      name: "ArchAID",
      desc:
        "Planner5D-inspired AI design platform: canvas-first editor, multi-floor planning, AI floorplan recognition, CAD/STEP export, marketplace.",
      stack: ["Angular 17+", ".NET 8", "Three.js", "NgRx", "Web Workers"],
      url: "https://github.com/kai2o/architectural-drawing-generator",
      featured: true,
      external: false,
    },
    {
      name: "BlackRock Case Study",
      desc:
        "Portfolio analysis & risk management: Sharpe Ratio, VaR, predictive modeling.",
      stack: ["Python", "pandas", "scikit-learn", "Jupyter"],
      url: "https://github.com/kai2o/blackrock-case-study",
      featured: true,
      external: false,
    },
    {
      name: "EFS.tech",
      desc:
        "Industrial automation & IoT platform for manufacturers, CRE, solar — products, SCADA, digital twin, IIoT.",
      stack: ["Next.js", "TypeScript", "Tailwind"],
      url: "https://efstech.vercel.app/",
      featured: true,
      external: true,
    },
  ],
};
