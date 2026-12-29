import { useEffect, useState } from "react";
import { profile, skills, projects as localProjects, experience } from "./data.js";
import resumeUrl from "../public/Lokesh_J_MERN_Stack_Resume.pdf";

const section = "mx-auto max-w-5xl px-5 py-16 sm:py-24 border-t border-ink/15 dark:border-white/15";
const h2 = "text-3xl sm:text-4xl font-bold tracking-tight mb-10";
const btn = "inline-block rounded-md px-5 py-2.5 font-medium border-2 border-cobalt focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

function Nav() {
  const links = ["about", "skills", "projects", "experience", "contact"];
  return (
    <header className="sticky top-0 z-10 bg-paper/90 dark:bg-night/90 backdrop-blur border-b border-ink/15 dark:border-white/15">
      <nav className="mx-auto max-w-5xl px-5 py-3 flex flex-wrap gap-x-6 gap-y-1 text-sm" aria-label="Main">
        <a href="#top" className="font-bold mr-auto">{profile.name.join(" ")}</a>
        {links.map(l => <a key={l} href={"#" + l} className="capitalize opacity-70 hover:opacity-100">{l}</a>)}
      </nav>
    </header>
  );
}

function Hero() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" }));
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);
  return (
    <div id="top" className="mx-auto max-w-5xl px-5 pt-14 pb-16 sm:pt-24 sm:pb-24">
      <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-sky text-ink px-4 py-1.5 text-sm">
        <span className="h-2 w-2 rounded-full bg-green-600" aria-hidden="true" />
        Open to work · {profile.location} · {time} IST
      </p>
      <h1 className="text-[clamp(3.5rem,14vw,9.5rem)] font-bold leading-[.9] tracking-tighter">
        {profile.name[0]}<br /><span className="text-cobalt dark:text-sky">{profile.name[1]}</span>
      </h1>
      <p className="mt-8 text-xl sm:text-2xl font-medium">{profile.role}</p>
      <p className="mt-3 max-w-xl text-lg opacity-75">{profile.intro}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href="#projects" className={btn + " bg-cobalt text-white"}>See my projects</a>
       
      <a href={resumeUrl} download="Lokesh_J_MERN_Stack_Resume.pdf" className={btn}>Download resume</a>
      </div>
    </div>
  );
}

function About() {
  return (
    <section id="about" className={section}>
      <h2 className={h2}>About me</h2>
      <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
        <div className="space-y-4 text-lg max-w-prose">{profile.about.map((t, i) => <p key={i}>{t}</p>)}</div>
        <dl className="grid grid-cols-3 md:grid-cols-1 gap-4">
          {profile.stats.map(s => (
            <div key={s.label} className="rounded-lg border border-ink/15 dark:border-white/15 p-4">
              <dt className="text-sm opacity-70">{s.label}</dt>
              <dd className="text-3xl font-bold text-cobalt dark:text-sky">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className={section}>
      <h2 className={h2}>Skills</h2>
      <div className="grid gap-8 sm:grid-cols-2">
        {Object.entries(skills).map(([group, items]) => (
          <div key={group}>
            <h3 className="font-bold mb-3">{group}</h3>
            <ul className="flex flex-wrap gap-2">
              {items.map(s => <li key={s} className="rounded-md bg-sky text-ink px-3 py-1 text-sm">{s}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  const [list, setList] = useState(localProjects);
  const [open, setOpen] = useState(0);
  useEffect(() => {
    fetch("/api/projects")
      .then(r => (r.ok ? r.json() : Promise.reject()))
      .then(d => d.length && setList(d))
      .catch(() => {}); // backend not running: keep the local list
  }, []);
  return (
    <section id="projects" className={section}>
      <h2 className={h2}>Projects</h2>
      <ul className="border-t border-ink/15 dark:border-white/15">
        {list.map((p, i) => {
          const isOpen = open === i;
          return (
            <li key={p.title} className="border-b border-ink/15 dark:border-white/15">
              <button
                onClick={() => setOpen(isOpen ? -1 : i)}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between gap-4 py-5 text-left"
              >
                <span>
                  <span className="block text-2xl sm:text-3xl font-bold">{p.title}</span>
                  <span className="block opacity-70">{p.summary}</span>
                </span>
                <span className="text-3xl text-cobalt dark:text-sky" aria-hidden="true">{isOpen ? "−" : "+"}</span>
              </button>
              {isOpen && (
                <div className="pb-6 max-w-2xl">
                  <p className="mb-4">{p.details}</p>
                  <p className="mb-4 text-sm opacity-70">{p.tech.join(", ")}</p>
                  <div className="flex gap-3">
                    <a href={p.demo} className={btn + " bg-cobalt text-white"}>Live demo</a>
                    <a href={p.code} className={btn}>Source code</a>
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className={section}>
      <h2 className={h2}>Experience and education</h2>
      <ol className="border-l-2 border-cobalt pl-6 space-y-8">
        {experience.map((j, i) => (
          <li key={i}>
            <p className="text-sm opacity-70">{j.when}</p>
            <h3 className="text-xl font-bold">{j.title}</h3>
            <p className="font-medium">{j.place}</p>
            <p className="mt-1 max-w-xl opacity-80">{j.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ type: "", text: "" });
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  async function send(e) {
    e.preventDefault();
    setStatus({ type: "info", text: "Sending…" });
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error);
      setForm({ name: "", email: "", message: "" });
      setStatus({ type: "ok", text: "Message sent. I'll reply soon." });
    } catch (err) {
      setStatus({ type: "error", text: err.message || "Could not send. Email me directly instead." });
    }
  }

  const field = "w-full rounded-md border border-ink/30 dark:border-white/30 bg-white dark:bg-night px-3 py-2";
  return (
    <section id="contact" className={section}>
      <h2 className={h2}>Contact</h2>
      <div className="grid gap-10 md:grid-cols-2">
        <div className="space-y-3">
          <p className="text-lg">Have a project or a role in mind? Send a message and I'll get back to you.</p>
          <p><a className="underline" href={"mailto:" + profile.email}>{profile.email}</a></p>
          <p className="flex gap-4">
            <a className="underline" href={profile.github}>GitHub</a>
            <a className="underline" href={profile.linkedin}>LinkedIn</a>
          </p>
        </div>
        <form onSubmit={send} className="space-y-4">
          <label className="block">Name<input name="name" value={form.name} onChange={change} required maxLength={100} className={field} /></label>
          <label className="block">Email<input name="email" type="email" value={form.email} onChange={change} required className={field} /></label>
          <label className="block">Message<textarea name="message" rows="5" value={form.message} onChange={change} required maxLength={2000} className={field} /></label>
          <button type="submit" className={btn + " bg-cobalt text-white"}>Send message</button>
          <p role="status" className={status.type === "error" ? "text-red-600" : status.type === "ok" ? "text-green-700 dark:text-green-400" : ""}>{status.text}</p>
        </form>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Nav />
      <main><Hero /><About /><Skills /><Projects /><Experience /><Contact /></main>
      <footer className="mx-auto max-w-5xl px-5 py-10 text-sm opacity-70">© {new Date().getFullYear()} {profile.name.join(" ")}</footer>
    </>
  );
}
