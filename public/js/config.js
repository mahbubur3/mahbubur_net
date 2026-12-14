/*
  Site content lives here. Edit this file, not the HTML.
  Every section is optional: delete a block (or leave its list empty) and it disappears from the page.
*/
window.SITE = {
  /* ---------- Intro ---------- */
  name: "Mahbubur Rahman",
  role: "Cyber security student",
  location: "London, UK",
  intro: "I study Computer Science (Cyber Security) at St Mary's University, Twickenham, with a focus on cloud and application security.",

  email: "contact@mahbubur.net",

  links: [
    { label: "GitHub",   url: "https://github.com/mahbubur3" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/mahbubur8/" },
  ],

  /* ---------- About ---------- */
  about: [
    "Before university I completed a four-year Diploma in Engineering in Computer Technology in Bangladesh. I've built web and software projects in Python, Java, React and Redux.",
    "For over two years I worked remotely as a freelance UX designer on Fiverr, which taught me to turn client requirements into practical solutions. Outside my degree, I'm building my security skills through labs and certifications.",
  ],

  skills: [
    { group: "Languages",  items: ["Python", "C", "C++", "Java", "JavaScript", "Bash"] },
    { group: "Web",        items: ["React", "Redux", "Bootstrap", "Pandas"] },
    { group: "Networking", items: ["Linux", "Subnetting (VLSM)", "VLANs", "ACLs", "DHCP", "Cisco Packet Tracer"] },
  ],

  /* ---------- Projects (in the order you want them shown) ----------
     repo: "mahbubur3/repo-name" (or the full GitHub URL). When set, the page adds a
           "Code" link and shows the repo's last update, fetched live from GitHub.
     demo: a live URL, if the project is deployed. Leave "" to hide.            */
  projects: [
    {
      title: "Password Security Analysis",
      context: "University project",
      start: "Nov 2026",
      end: "",    // empty = "Present"
      description: "I modelled how secure my university's password policy is: 8 characters with a lowercase letter, uppercase letter, digit and symbol. A combinatorial model built on inclusion\u2013exclusion counts about 310 trillion valid 8-character passwords, and shows the composition rules shrink the search space by about 57%, so length matters far more than complexity. I checked the results with a Python tool, 16 unit tests, brute-force enumeration and a Monte Carlo simulation.",
      tech: ["Python", "Matplotlib", "Discrete mathematics", "NIST SP 800-63B"],
      repo: "https://github.com/mahbubur3/CPS4002-ASSES",
      demo: "",
    },
    {
      title: "Two-Site Secure Network Design",
      context: "University project",
      start: "Nov 2026",
      end: "",
      description: "A secure network for a fictional 20-person IT consultancy expanding from its Manchester HQ to a new London branch, delivered as a working simulation and a consultancy-style report. It covers VLSM addressing, six VLANs with 802.1Q trunking, inter-VLAN routing, DHCP, an isolated DMZ web server, least-privilege ACLs, separate staff and guest Wi-Fi, and switch hardening, all verified against a five-test connectivity and security plan.",
      tech: ["Cisco Packet Tracer", "VLSM", "VLANs", "ACLs", "DHCP", "VoIP"],
      repo: "",   // Packet Tracer file, not on GitHub
      demo: "",
    },
    {
      title: "Healthcare Data Dashboard",
      context: "University project",
      start: "Nov 2026",
      end: "Dec 2026",
      description: "A Tkinter desktop app that loads, cleans, analyses and visualises 499 synthetic patient records, written in core Python with no Pandas or NumPy. It repairs messy data and logs every fix, flags outliers with IQR, reports data quality, adds a custom Relative Stay Index metric, and redraws 16 Matplotlib charts from interactive filters. Patient names are removed from exports by default.",
      tech: ["Python", "Tkinter", "Matplotlib"],
      repo: "https://github.com/mahbubur3/healthcare_dashboard",
      demo: "",
    },
  ],

  /* ---------- Experience (newest first) ---------- */
  experience: [
    {
      title: "Campus Ambassador",
      org: "ICT Olympiad Bangladesh",
      // kind: "Volunteer",
      start: "Jul 2022",
      end: "Mar 2023",
    },
    {
      title: "User Experience Designer",
      org: "Fiverr",
      kind: "Freelance, Remote",
      start: "Jun 2020",
      end: "Aug 2022",
      note: "Designed user experiences for clients, turning their requirements into practical solutions.",
    },
  ],

  /* ---------- Education (newest first) ---------- */
  education: [
    {
      title: "BSc Computer Science (Cyber Security)",
      org: "St Mary's University, Twickenham",
      start: "Jan 2026",
      end: "Dec 2028",
      note: "Societies: E-Sports, Creative Writing & Book Club, Badminton.",
    },
    {
      title: "Diploma in Engineering, Computer Technology",
      org: "Moulvibazar Polytechnic Institute",
      start: "Aug 2018",
      end: "May 2023",
      note: "Four-year diploma under the Bangladesh Technical Education Board. Programming contests, science fair, IT olympiad volunteering.",
    },
  ],

  /* ---------- Certifications (newest first) ---------- */
  certifications: [
    { title: "Full Stack Development", org: "Bohubrihi", date: "Jun 2022" },
    { title: "Programming Contest",    org: "ICT Division, Bangladesh", date: "Jun 2021" },
    // TODO: add your third certificate here
  ],
};
