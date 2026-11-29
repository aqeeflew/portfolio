/*
 * ============================================================
 *  ISI PORTFOLIO AQEEF — edit fail ni je, seluruh site ikut.
 *
 *  Semua yang dalam [kurungan] ialah PLACEHOLDER. Tukar dengan
 *  info sebenar. Medan yang dibiarkan kosong ("") akan disorok.
 * ============================================================
 */

export const site = {
  name: "Aqeef",
  // Tajuk yang bertukar-tukar dalam hero
  roles: ["Web Developer", "Portfolio Website Builder", "[Tajuk lain]"],
  tagline:
    "I build clean, fast and modern websites — and I help students, fresh grads and freelancers in Malaysia get a portfolio that actually gets them noticed.",
  location: "[Bandar], Malaysia",
  email: "[you@example.com]",
  // Nombor WhatsApp format antarabangsa tanpa + atau sengkang, cth "60123456789"
  whatsapp: "",
  resumeUrl: "", // cth "/resume.pdf" (letak fail dalam folder public/). Kosong = butang disorok
  avatar: "", // cth "/me.jpg" (letak dalam public/). Kosong = tunjuk huruf awal
  availableForWork: true,

  socials: [
    { label: "GitHub", url: "https://github.com/aqeeflew" },
    { label: "LinkedIn", url: "" }, // [link LinkedIn]
    { label: "Instagram", url: "" }, // [link Instagram]
  ],

  about: [
    "Hi! I'm Aqeef — a self-driven developer who loves building things for the web. I enjoy the whole journey: sketching an idea, writing the code and polishing the details until it feels just right.",
    "[Tulis 2-3 ayat tentang latar belakang: belajar apa / di mana, macam mana mula minat tech, dan apa yang awak cari sekarang.]",
    "[Hobi atau minat luar coding — cth futsal, gaming, fotografi.]",
  ],

  stats: [
    { value: "[X]+", label: "Years building" },
    { value: "[X]+", label: "Projects shipped" },
    { value: "[X]+", label: "Happy clients" },
  ],

  skills: [
    { group: "Frontend", items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"] },
    { group: "Backend & Data", items: ["Node.js", "Supabase", "PostgreSQL", "REST APIs"] },
    { group: "Deploy & Tools", items: ["Git & GitHub", "Cloudflare Pages", "Vercel", "Figma", "VS Code"] },
  ],

  projects: [
    {
      title: "Personal Portfolio",
      description:
        "This website. Built with Next.js and Tailwind CSS as a fully static site, deployed on Cloudflare Pages. Fast, responsive and easy to update from a single data file.",
      tags: ["Next.js", "React", "Tailwind CSS"],
      live: "",
      code: "https://github.com/aqeeflew/portfolio",
    },
    {
      title: "[Projek Dua]",
      description:
        "[Terangkan projek: apa dia buat, masalah apa dia selesaikan, peranan awak, dan hasilnya.]",
      tags: ["[Tech]", "[Tech]"],
      live: "",
      code: "",
    },
    {
      title: "[Projek Tiga / Website Klien]",
      description:
        "[Website portfolio yang awak buat untuk kawan atau klien pertama — bagus untuk tunjuk kerja sebenar.]",
      tags: ["Next.js", "Tailwind CSS"],
      live: "",
      code: "",
    },
  ],

  experience: [
    {
      title: "Founder & Web Developer",
      org: "[Nama bisnes portfolio website]",
      period: "2026 — Present",
      points: [
        "Design and build portfolio websites for students, fresh grads, freelancers and creatives.",
        "[Pencapaian — cth bilangan klien, projek yang awak bangga.]",
      ],
    },
    {
      title: "[Jawatan / Internship]",
      org: "[Syarikat]",
      period: "[Tahun — Tahun]",
      points: ["[Apa yang awak buat dan impaknya.]"],
    },
  ],

  education: [
    {
      title: "[Kursus / Ijazah / Diploma]",
      org: "[Universiti / Kolej]",
      period: "[Tahun — Tahun]",
      points: ["[Subjek berkaitan, anugerah, atau aktiviti.]"],
    },
  ],
};

/*
 * Servis: website portfolio untuk orang lain.
 * Harga ikut business plan v1. Set `show: false` kalau nak sorok section ni.
 */
export const services = {
  show: true,
  heading: "Need a portfolio like this?",
  intro:
    "I build portfolio websites for students, fresh grads, freelancers and creatives in Malaysia. Fast, mobile-friendly, and yours to keep.",
  earlyBird: "Early bird: 30–40% off for my first 5 clients.",
  packages: [
    {
      name: "Basic",
      tag: "Starter",
      price: "RM299",
      who: "Students & interns",
      features: [
        "One-page portfolio",
        "Hero, About, Skills, 3 projects, Contact",
        "Download CV button",
        "Mobile-friendly",
        "Free subdomain (name.pages.dev)",
        "1 round of revisions",
        "Ready in 3–5 working days",
      ],
      highlight: false,
    },
    {
      name: "Pro",
      tag: "Career",
      price: "RM599",
      who: "Fresh grads & job seekers",
      features: [
        "Everything in Basic",
        "Up to 4 pages",
        "Design in your own colours & branding",
        "Custom .com / .my domain (1 year included)",
        "Contact form + WhatsApp button",
        "Basic SEO & analytics",
        "2 rounds of revisions",
        "Ready in 5–7 working days",
      ],
      highlight: true,
    },
    {
      name: "Premium",
      tag: "Brand",
      price: "RM1,199",
      who: "Freelancers & creatives",
      features: [
        "Everything in Pro",
        "Up to 7 pages, more custom design & animations",
        "Gallery / case study per project",
        "CMS — add your own projects & blog",
        "Booking / enquiry form",
        "Light copywriting help",
        "3 months free maintenance",
        "3 rounds of revisions + 30 min training",
      ],
      highlight: false,
    },
  ],
  addOns: [
    { name: "Maintenance", price: "RM39/mo" },
    { name: "CV revamp", price: "RM69" },
    { name: "LinkedIn revamp", price: "RM89" },
    { name: "Extra SEO", price: "RM99" },
    { name: "Job Hunter Bundle (Pro + CV + LinkedIn)", price: "RM699" },
  ],
};
