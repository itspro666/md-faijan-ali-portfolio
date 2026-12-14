document.querySelector("#year")?.replaceChildren(String(new Date().getFullYear()));
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
toggle?.addEventListener("click", () => nav?.classList.toggle("open"));
document.querySelectorAll(".nav a").forEach(a => a.addEventListener("click", () => nav?.classList.remove("open")));
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal, .skill-card, .project-feature, .work-item, .timeline article").forEach(el => observer.observe(el));
function mailForm(formId, subjectPrefix) {
  const form = document.getElementById(formId);
  form?.addEventListener("submit", e => {
    e.preventDefault();
    const data = new FormData(form);
    const subject = encodeURIComponent(`${subjectPrefix} — ${data.get("name") || "Portfolio visitor"}`);
    const body = encodeURIComponent([...data.entries()].map(([k,v]) => `${k}: ${v}`).join("\n"));
    window.location.href = `mailto:mdfaijanali26@gmail.com?subject=${subject}&body=${body}`;
  });
}
mailForm("contactForm", "Portfolio contact");
mailForm("hireForm", "Portfolio opportunity");
