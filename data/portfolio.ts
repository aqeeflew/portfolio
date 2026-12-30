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
  fullName: "Muhammad Aqeef bin Azhar",
  // Tajuk yang bertukar-tukar dalam hero
  roles: ["SOC Analyst Intern", "Cybersecurity Student", "Web Developer"],
  tagline:
    "CompTIA Security+ certified Computer Science student at UiTM. I monitor, detect and respond to threats as a SOC intern — and on the side, I build fast, modern portfolio websites.",
  location: "Shah Alam, Selangor",
  email: "aqeef1303@gmail.com",
  // Nombor WhatsApp format antarabangsa tanpa + atau sengkang. Kosongkan "" kalau tak nak tunjuk.
  whatsapp: "60104264417",
  // CV: letak fail dalam public/ (cth public/Aqeef-Resume.pdf) dan set "/Aqeef-Resume.pdf".
  // Pastikan versi tanpa section References (ada no. telefon & email orang lain).
  resumeUrl: "/Aqeef-Resume.pdf",
  avatar: "/profile.webp", // gambar dalam ID badge (public/profile.webp). Kosong = tunjuk huruf awal
  // Teks atas ID badge kat section About
  badge: { title: "SOC Analyst", subtitle: "Cybersecurity · UiTM Shah Alam", idNo: "ID-SY0-701" },
  availableForWork: true,
  availabilityText: "Open to cybersecurity roles & web projects",

  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/aqeefazhar" },
    { label: "GitHub", url: "https://github.com/aqeeflew" },
    { label: "Instagram", url: "" }, // [link Instagram]
  ],

  about: [
    "Hi! I'm Aqeef — a final-year Computer Science (Netcentric Computing) student at UiTM Shah Alam and a Security Operations Center (SOC) intern at Sakra Edutech.",
    "Day to day I work hands-on with SIEM (Wazuh), firewalls (pfSense), reverse proxies (Nginx) and virtualisation (Proxmox VE) — writing detection rules mapped to MITRE ATT&CK, triaging alerts and keeping networks segmented. I'm looking for a cybersecurity role in security operations and infrastructure.",
    "Outside security, I love building for the web, so I also design and build portfolio websites for students, fresh grads and freelancers.",
  ],

  stats: [
    { value: "3.58", label: "CGPA at UiTM" },
    { value: "4", label: "Certifications" },
    { value: "3rd", label: "i-Hack Pitching 2026" },
  ],

  skills: [
    {
      group: "Security Operations",
      items: ["SIEM monitoring", "Alert triage", "Log analysis", "Incident response", "Detection engineering", "MITRE ATT&CK", "Threat hunting", "Incident reporting"],
    },
    { group: "Security Tools", items: ["Wazuh", "Sysmon", "pfSense", "Kali Linux"] },
    { group: "Networking", items: ["TCP/IP", "Network segmentation", "NAT", "Reverse proxy (Nginx)"] },
    { group: "Systems", items: ["Linux (Ubuntu)", "Windows", "Windows Event Logs", "Proxmox VE", "Docker"] },
    { group: "Programming", items: ["C++", "PowerShell", "JavaScript", "SQL", "Git & GitHub"] },
    { group: "Web", items: ["React", "Next.js", "Tailwind CSS", "Cloudflare Pages"] },
  ],

  projects: [
    {
      title: "Cloudie — Secure Cloud Storage with AI Malware Analyzer",
      description:
        "Final Year Project. A triple-layered secure cloud storage platform that AES-encrypts user files to protect data at rest and in transit, with an AI-based malware analyzer that scans every upload and flags malicious files before they're stored. Won 3rd place at i-Hack 2026 and was showcased at NEXSEC 2026.",
      tags: ["AES Encryption", "AI", "Cloud", "FYP"],
      live: "https://cloudie.my",
      code: "",
    },
    {
      title: "Naeqah — Digital Wedding Platform",
      description:
        "A live product I founded, built and run for Malaysian couples: digital wedding invitations with RSVP, a wedding planner, and a guest photo gallery opened by QR code. Built with bot protection on guest forms, row-level access control in the database and server-verified payments.",
      tags: ["Next.js", "Supabase", "Cloudflare Workers", "Founder"],
      live: "https://naeqah.com",
      code: "",
    },
    {
      title: "MySecureSME — SOC Monitoring",
      description:
        "At Sakra Edutech: deployed and administered Wazuh 4.x SIEM for a SOC platform serving Malaysian SMEs. Wrote custom MITRE ATT&CK-mapped rules for SSH brute force, failed logons, lockouts and PowerShell execution, and automated agent rollout with PowerShell.",
      tags: ["Wazuh", "Sysmon", "MITRE ATT&CK", "PowerShell"],
      live: "",
      code: "",
    },
    {
      title: "Personal Portfolio",
      description:
        "This website. Built with Next.js and Tailwind CSS as a fully static site, deployed on Cloudflare Pages. Fast, responsive and easy to update from a single data file.",
      tags: ["Next.js", "React", "Tailwind CSS"],
      live: "",
      code: "https://github.com/aqeeflew/portfolio",
    },
  ],

  experience: [
    {
      title: "SOC Analyst Intern (Industrial Trainee)",
      org: "Sakra Edutech (M) Sdn. Bhd. · Petaling Jaya",
      period: "2026 — Present",
      points: [
        "Deployed and administered Wazuh 4.x SIEM for MySecureSME; enrolled Linux and Windows agents and troubleshot log ingestion.",
        "Wrote custom Wazuh rules mapped to MITRE ATT&CK for Sysmon events, SSH brute force, Windows failed logons, account lockouts and PowerShell execution.",
        "Configured pfSense firewall rules and network segmentation, set up an Nginx reverse proxy and resolved NAT reflection issues.",
        "Automated Windows agent deployment and removal with PowerShell; built Proxmox VE VMs for security tooling and contributed to a Docker-based Wazuh REST API.",
      ],
    },
    {
      title: "Founder & Developer",
      org: "Naeqah Enterprise · naeqah.com",
      period: "2026 — Present",
      points: [
        "Founded and run Naeqah, a digital wedding invitation, planner and guest gallery service for couples in Malaysia.",
        "Built the full product with Next.js, Supabase and Cloudflare Workers, from card editor and RSVP to checkout and admin dashboard.",
      ],
    },
    {
      title: "Founder & Web Developer",
      org: "Portilo",
      period: "2026 — Present",
      points: ["Founded Portilo to design and build portfolio websites for students, fresh grads, freelancers and creatives in Malaysia."],
    },
    {
      title: "President",
      org: "Netcentric Computing Club, UiTM",
      period: "2024 — 2025",
      points: ["Led the club's committee and activities for Netcentric Computing students."],
    },
  ],

  education: [
    {
      title: "Bachelor of Computer Science (Hons.) Netcentric Computing",
      org: "Universiti Teknologi MARA (UiTM), Shah Alam",
      period: "Expected 2027",
      points: ["CGPA 3.58 / 4.00"],
    },
  ],

  // Scroll story kat section "Journey" (susun ikut masa)
  journey: [
    {
      when: "2024 — 2025",
      chapter: "The Builder",
      title: "Leading the Netcentric Computing Club",
      text: "Computer Science (Netcentric Computing) at UiTM Shah Alam. Elected President of the Netcentric Computing Club, where I learned to lead a team and organise events for fellow students.",
      photo: "/achievements/club-module-teaching.webp",
      photoPos: "50% 72%",
      tags: ["UiTM", "Leadership", "CGPA 3.58"],
    },
    {
      when: "2026",
      chapter: "The Defender",
      title: "SOC Analyst Intern at Sakra Edutech",
      text: "Into the SOC: deploying Wazuh SIEM for MySecureSME, writing MITRE ATT&CK-mapped detections, hardening networks with pfSense and earning CompTIA Security+.",
      photo: "/achievements/mysecuresme-mysoc.webp",
      photoPos: "50% 50%",
      tags: ["Wazuh", "MITRE ATT&CK", "Security+"],
    },
    {
      when: "17 Nov 2026",
      chapter: "The Pitch",
      title: "3rd place at i-Hack 2026",
      text: "Pitched Cloudie, my triple-layered secure cloud storage with AES encryption and AI malware scanning, and walked away 2nd Runner-Up.",
      photo: "/achievements/ihack-award.webp",
      photoPos: "50% 68%",
      tags: ["Cloudie", "RM700", "UiTM"],
    },
    {
      when: "25–26 Nov 2026",
      chapter: "The Stage",
      title: "Cloudie at NEXSEC 2026",
      text: "Showcased Cloudie at Malaysia's national cybersecurity summit by MCMC, presented it to the Minister of Communications, and won an Innovation Showcase prize.",
      photo: "/achievements/nexsec-prize.webp",
      photoPos: "48% 45%",
      tags: ["MCMC", "MITEC KL", "RM250"],
    },
  ],

  // Gambar dalam public/achievements/. `credit` keluar sebagai kapsyen kecil.
  achievements: [
    {
      title: "2nd Runner-Up (3rd Place) — i-Hack 2026 Pitching Competition",
      event: "i-Hack 2026 · UiTM Shah Alam",
      date: "17 Nov 2026",
      prize: "RM700",
      description:
        "Pitched Cloudie, a triple-layered secure cloud storage platform with AES encryption and AI malware analysis, to a judging panel at the i-Hack 2026 Pitching Competition, sponsored by Sapura and Velum.",
      photos: [
        { src: "/achievements/ihack-award.webp", alt: "Receiving the 2nd Runner-Up prize on stage at i-Hack 2026", credit: "" },
        { src: "/achievements/ihack-pitch.webp", alt: "Pitching Cloudie to the judges at i-Hack 2026", credit: "" },
        { src: "/achievements/ihack-banner.webp", alt: "Aqeef beside the i-Hack 2026 Pitching Competition banner", credit: "" },
      ],
    },
    {
      title: "Innovation Showcase Consolation Prize — NEXSEC 2026",
      event: "NEXSEC 2026 by MCMC · MITEC, Kuala Lumpur",
      date: "25–26 Nov 2026",
      prize: "RM250",
      description:
        "Showcased Cloudie at Malaysia's national cybersecurity summit and presented the project to the Minister of Communications, YB Fahmi Fadzil.",
      photos: [
        { src: "/achievements/nexsec-minister.webp", alt: "Presenting Cloudie to Communications Minister YB Fahmi Fadzil at NEXSEC 2026", credit: "Photo: BERNAMA" },
        { src: "/achievements/nexsec-prize.webp", alt: "Holding the NEXSEC 2026 Innovation Showcase consolation prize", credit: "" },
        { src: "/achievements/nexsec-stage.webp", alt: "Aqeef at the NEXSEC 2026 main stage", credit: "" },
      ],
    },
  ],

  certifications: [
    { name: "CompTIA Security+ (SY0-701)", issuer: "CompTIA", year: "Feb 2026 · valid to Feb 2029" },
    { name: "HCIA-Cloud Service V3.5", issuer: "Huawei ICT Academy", year: "2026" },
    { name: "HCIA-Big Data V3.5", issuer: "Huawei ICT Academy", year: "2026" },
    { name: "Introduction to IoT and Digital Transformation", issuer: "Cisco Networking Academy", year: "2025" },
  ],
};

export const services = {
  show: true,
  brand: "Portilo",
  heading: "Need a portfolio like this?",
  intro:
    "Through Portilo, I build portfolio websites for students, fresh grads, freelancers and creatives in Malaysia. Fast, mobile-friendly, and yours to keep.",
  earlyBird: "Early bird: 30–40% off Basic, Pro & Premium for my first 5 clients.",
  studentSpecial: {
    title: "Student special: website portfolio RM129",
    text: "For students, interns & fresh grads. Ready-made template with your name, photo & projects, live in 1–2 days. Pay in 2 parts.",
    cta: "Claim student special",
  },
  packages: [
    {
      name: "Student",
      tag: "Starter",
      price: "RM129",
      who: "Students, interns & fresh grads",
      features: [
        "Ready-made Portilo template",
        "Your name, photo, about, skills & up to 3 projects",
        "Download CV button",
        "Mobile-friendly",
        "Free subdomain (name.pages.dev)",
        "1 round of text edits",
        "Ready in 1–2 working days",
        "Pay in 2 parts (50/50)",
      ],
      highlight: false,
      special: true,
    },
    {
      name: "Basic",
      tag: "Custom",
      price: "RM299",
      who: "Job seekers who want their own design",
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
      special: false,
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
      special: false,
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
      special: false,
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
