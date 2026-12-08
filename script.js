// All content lives in the data below. Edit it and the page updates.
const stats = [
  ["2+", "years in software quality assurance"],
  ["3+", "years building web applications"],
  ["3", "message queue systems tested: RabbitMQ, Kafka, SQS"],
  ["40%", "less manual lab workload through MATLAB automation"]
];

const intro = [
  "I am a full-stack software engineer and QA engineer. I build web applications with Python, Flask, JavaScript and React, and I test the backend systems, APIs and message queues that keep them reliable.",
  "Since November 2024 I have worked in a production QA team in Ireland. I design test cases for REST APIs and message queues, reproduce and document bugs, verify fixes in a legacy backend, and validate deployments through CI/CD pipelines.",
  "Alongside my QA work I have freelanced since 2023, taking web projects from design through to deployment. Building and testing both sides means I understand system design and can work with developers on their terms."
];

const focus = [
  { icon: "code", t: "Full-stack web development", d: "Build web applications across frontend and backend with Python, Flask, JavaScript and React, from design to deployment.", ev: "Freelance Software Engineer; GreenTracker and workout app on GitHub." },
  { icon: "layers", t: "APIs and third-party integration", d: "Integrate APIs and third-party services, and work with designers and product managers to meet project goals.", ev: "Freelance Software Engineer." },
  { icon: "check", t: "API and microservices testing", d: "Design and run test cases for REST APIs and services across several environments, including RabbitMQ, Kafka and Amazon SQS message queues.", ev: "Quality Assurance Engineer, Ding." },
  { icon: "target", t: "Defects, regression and CI/CD", d: "Reproduce bugs, troubleshoot a legacy backend, verify fixes, and validate deployments through CI/CD pipelines.", ev: "Quality Assurance Engineer, Ding." }
];

const aiFocus = [
  { icon: "book", t: "Test case design", d: "Write test cases with clear steps and expected results, so any output can be judged against the same standard.", ev: "Quality Assurance Engineer, Ding." },
  { icon: "check", t: "Reproducing and documenting failures", d: "Find defects, reproduce them reliably, and write bug reports and test documentation that developers can act on.", ev: "Quality Assurance Engineer, Ding." },
  { icon: "target", t: "Checking results against requirements", d: "Join requirement reviews, verify fixes and run regression checks so that correct behaviour stays correct.", ev: "Quality Assurance Engineer, Ding." },
  { icon: "code", t: "Scripting and automation", d: "Automate repeatable checks and data analysis with Python and MATLAB, and build with Python and JavaScript.", ev: "Medisel Kenya (MATLAB automation, 40% less manual workload); projects on GitHub." }
];

const roles = [
  ["QA Automation Engineer", "Automated functional, regression and API tests in CI/CD."],
  ["SDET", "Test code and frameworks written alongside developers."],
  ["API Test Engineer", "REST and microservice validation, including message queues."],
  ["Full Stack Software Engineer", "Python, JavaScript, React and Flask web applications."],
  ["Backend QA Engineer", "Integration testing across distributed services."],
  ["Laboratory Data Automation", "MATLAB and LIMS work from my life sciences internships."]
];

const projects = [
  { name: "GreenTracker", meta: "Full-stack app, team project", stack: ["Python", "JavaScript"],
    desc: "A web application split into a Python backend and a JavaScript frontend, built with a team.",
    links: [["Backend", "https://github.com/Budabos/GreenTracker_Backend"], ["Frontend", "https://github.com/Budabos/GreenTracker_Frontend"]] },
  { name: "Workout app", meta: "Full-stack app", stack: ["Python", "JavaScript"],
    desc: "A workout application with a Python backend and a JavaScript frontend.",
    links: [["Backend", "https://github.com/wahitom/workout-app-backend"], ["Frontend", "https://github.com/wahitom/workout-app-frontend"]] },
  { name: "Image2PDF", meta: "Python utility", stack: ["Python"],
    desc: "A Python tool for converting images to PDF.",
    links: [["Repository", "https://github.com/wahitom/Image2PDF"]] },
  { name: "Accordion", meta: "Frontend component", stack: ["JavaScript"],
    desc: "An accordion interface component built in JavaScript.",
    links: [["Repository", "https://github.com/wahitom/Accordion"]] }
];

const jobs = [
  { title: "Quality Assurance Engineer", org: "Ding, County Dublin, Ireland", when: "Nov 2024 to present", pts: [
    "Test backend systems, microservices and APIs, designing and running test cases for REST APIs and message queues (RabbitMQ, Kafka, Amazon SQS).",
    "Work with developers and product managers to find, document and reproduce bugs.",
    "Troubleshoot defects in a legacy backend system and verify fixes.",
    "Support integration testing across services and environments, and validate deployments through CI/CD pipelines.",
    "Take part in requirement reviews to support test coverage." ] },
  { title: "Freelance Software Engineer", org: "Independent, Nairobi, Kenya", when: "Jun 2023 to present", pts: [
    "Design and build scalable web applications across frontend and backend, from conception to deployment.",
    "Lead projects, manage timelines, and integrate APIs and third-party services." ] },
  { title: "Student Intern and Intern Biologist", org: "Kenya Medical Research Institute (KEMRI), Nairobi", when: "2022", pts: [
    "Carried out diagnostic laboratory tests and contributed to standard operating procedures.",
    "Supported LIMS integration to automate sample tracking and reporting." ] },
  { title: "Student Intern", org: "Dawa Life Sciences, Thika", when: "Jan to May 2021", pts: [
    "Tested the quality of pharmaceutical products using laboratory procedures." ] },
  { title: "Intern", org: "Medisel Kenya", when: "2021", pts: [
    "Automated laboratory data analysis in MATLAB, integrated with spectrophotometer and HPLC equipment, reducing manual workload by 40%." ] }
];

const skills = [
  ["Testing", ["Functional testing", "Integration testing", "Regression testing", "API testing", "REST APIs", "Microservices validation", "Test case design", "Bug reporting", "Test documentation", "UI automation"]],
  ["Automation and CI/CD", ["Jenkins", "CI/CD pipelines", "Automation"]],
  ["Messaging systems", ["RabbitMQ", "Kafka", "Amazon SQS"]],
  ["Development", ["Python", "JavaScript", "React", "Flask", "Full-stack development", "Third-party API integration"]],
  ["Laboratory and data", ["MATLAB", "LIMS integration", "SOPs"]]
];

const education = [
  ["Software Engineering", "Moringa School", "Sep 2023 to Mar 2024"],
  ["BSc Medical Microbiology", "Jomo Kenyatta University of Agriculture and Technology (JKUAT)", "Sep 2017 to Jul 2022"]
];

// Icons (simple line icons)
const P = {
  layers: '<path d="M12 3 3 8l9 5 9-5-9-5Z"/><path d="m3 13 9 5 9-5"/>',
  download: '<path d="M12 4v11"/><path d="m7 11 5 5 5-5"/><path d="M5 20h14"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  pin: '<path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
  check: '<path d="m5 12 5 5 9-10"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
  code: '<path d="m8 8-5 4 5 4"/><path d="m16 8 5 4-5 4"/><path d="m14 5-4 14"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  tool: '<path d="M14 6a4 4 0 0 0 5 5l-9 9a2.5 2.5 0 0 1-4-4l9-9"/>',
  book: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3V4Z"/><path d="M5 17a3 3 0 0 1 3-3h11"/>',
  cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="10" y="10" width="4" height="4"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
  moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/>'
};
const icon = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
const $ = id => document.getElementById(id);
const tags = l => `<ul class="tags">${l.map(s => `<li>${s}</li>`).join("")}</ul>`;

stats.forEach(s => $("stats").append(el("div", "stat", `<b>${s[0]}</b><span>${s[1]}</span>`)));
intro.forEach(t => $("intro").append(el("p", "", t)));
focus.forEach(f => $("focusGrid").append(el("div", "card fc", `<span class="chip"><i data-i="${f.icon}"></i></span><h3>${f.t}</h3><p>${f.d}</p><div class="ev"><b>Evidence:</b> ${f.ev}</div>`)));
aiFocus.forEach(f => $("aiGrid").append(el("div", "card fc", `<span class="chip"><i data-i="${f.icon}"></i></span><h3>${f.t}</h3><p>${f.d}</p><div class="ev"><b>Evidence:</b> ${f.ev}</div>`)));
roles.forEach(r => $("roleGrid").append(el("div", "card rc", `<h3>${r[0]}</h3><p>${r[1]}</p>`)));
projects.forEach((p, i) => {
  const d = el("details", "", `<summary>${p.name}<small>${p.meta}</small></summary><p>${p.desc}</p>${tags(p.stack)}<p>${p.links.map(l => `<a href="${l[1]}" target="_blank" rel="noopener">${l[0]} on GitHub</a>`).join(" &middot; ")}</p>`);
  if (i === 0) d.open = true;
  $("projectList").append(d);
});
jobs.forEach(j => $("timeline").append(el("li", "", `<h3>${j.title}</h3><div class="meta">${j.org} &middot; ${j.when}</div><ul>${j.pts.map(x => `<li>${x}</li>`).join("")}</ul>`)));
skills.forEach(s => $("skillList").append(el("div", "skillgroup", `<h3>${s[0]}</h3>${tags(s[1])}`)));
education.forEach(e => $("eduList").append(el("li", "", `<strong>${e[0]}</strong><span>${e[1]} &middot; ${e[2]}</span>`)));
$("year").textContent = new Date().getFullYear();

// Fill static icons
document.querySelectorAll("i[data-i]").forEach(i => { i.innerHTML = icon(i.dataset.i); });

// Theme toggle (remembers choice)
const root = document.documentElement, btn = $("theme");
function setTheme(t) {
  root.dataset.theme = t;
  btn.innerHTML = `<i>${icon(t === "dark" ? "sun" : "moon")}</i>`;
  btn.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode");
  try { localStorage.setItem("theme", t); } catch (e) {}
}
let saved = null; try { saved = localStorage.getItem("theme"); } catch (e) {}
setTheme(saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
btn.addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark"));

// Highlight nav link for the section in view
const links = [...document.querySelectorAll(".nav nav a")];
const io = new IntersectionObserver(es => es.forEach(en => {
  if (en.isIntersecting) links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
}), { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("main section[id]").forEach(s => io.observe(s));