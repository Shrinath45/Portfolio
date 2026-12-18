// import { ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone, Download, Code2, Sparkles, ExternalLink, BriefcaseBusiness, GraduationCap, Award, Terminal, Layers3 } from "lucide-react";
// import Navbar from "./components/Navbar";
// import SectionTitle from "./components/SectionTitle";
// import { profile, skillGroups, projects, education, certifications } from "./data/portfolio";

// function Hero() {
//   return <section id="home" className="hero-grid relative flex min-h-[92vh] items-center overflow-hidden pt-24">
//     <div className="orb orb-one"/><div className="orb orb-two"/>
//     <div className="section-wrap relative z-10 grid items-center gap-12 py-20 lg:grid-cols-[1.25fr_.75fr]">
//       <div>
//         <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-4 py-2 text-sm text-emerald-300">
//           <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]"/> Open to entry-level opportunities
//         </div>
//         <p className="mb-4 font-medium text-violet-300">Hello, I'm</p>
//         <h1 className="font-display text-5xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl xl:text-7xl">
//           Shrinath<br/><span className="gradient-text">Adhav.</span>
//         </h1>
//         <h2 className="mt-6 text-xl font-semibold text-slate-200 sm:text-2xl">Full Stack Developer</h2>
//         <p className="mt-5 max-w-xl text-base leading-8 text-slate-400">
//           I build responsive web applications, develop REST APIs, and explore AI-powered solutions using modern web technologies.
//         </p>
//         <div className="mt-9 flex flex-wrap gap-3">
//           <a href="#projects" className="button">Explore my work <ArrowRight size={17}/></a>
//           <a href="/resume.pdf" download className="button button-outline"><Download size={17}/> Download resume</a>
//         </div>
//         <div className="mt-10 flex flex-wrap items-center gap-5 text-sm text-slate-400">
//           <span className="inline-flex items-center gap-2"><MapPin size={16} className="text-violet-400"/> Pune, India</span>
//           <a className="social-link" href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a>
//           <a className="social-link" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a>
//         </div>
//       </div>
//       <div className="relative mx-auto w-full max-w-sm">
//         <div className="profile-card rounded-[2rem] border border-white/10 bg-white/[.04] p-6 shadow-2xl shadow-violet-950/30 backdrop-blur-xl">
//           <div className="mb-6 flex items-center justify-between"><span className="text-xs uppercase tracking-[.2em] text-slate-500">Developer profile</span><span className="text-violet-300"><Sparkles size={19}/></span></div>
//           {/* <div className="grid aspect-square place-items-center rounded-2xl border border-violet-300/15 bg-gradient-to-br from-violet-500/20 via-indigo-500/10 to-cyan-400/10">
//             <div className="text-center"><div className="mx-auto mb-5 grid h-28 w-28 place-items-center rounded-full border border-violet-300/30 bg-[#171326] font-display text-4xl font-bold text-violet-200 shadow-[0_0_60px_rgba(139,92,246,.2)]">SA</div><p className="font-display text-2xl font-bold text-white">Building ideas</p><p className="mt-2 text-sm text-slate-400">into useful applications.</p></div>
//           </div> */}

//          <div className="grid aspect-square place-items-center rounded-2xl border border-violet-300/15 bg-gradient-to-br from-violet-500/20 via-indigo-500/10 to-cyan-400/10 p-5">
//   <div className="text-center">
//     <img
//       src="/Shri.jpg"
//       alt="Shrinath Shankar Adhav"
//       className="mx-auto mb-5 h-64 w-52 rounded-2xl border border-violet-300/30 object-cover object-top shadow-[0_0_60px_rgba(139,92,246,.2)]"
//     />

//     <p className="font-display text-2xl font-bold text-white">
//       Building ideas
//     </p>

//     <p className="mt-2 text-sm text-slate-400">
//       into useful applications.
//     </p>
//   </div>
// </div>
//           <div className="mt-6 grid grid-cols-2 gap-3">
//             <div className="stat-box"><p className="text-2xl font-bold text-white">2</p><p className="mt-1 text-xs text-slate-500">Featured projects</p></div>
//             <div className="stat-box"><p className="text-2xl font-bold text-white">MCA</p><p className="mt-1 text-xs text-slate-500">Postgraduate degree</p></div>
//           </div>
//           <div className="mt-5 flex items-center gap-2 text-xs text-slate-500"><Terminal size={14}/> React · Node · Django · SQL</div>
//         </div>
//         <div className="absolute -bottom-5 -left-7 -z-10 h-32 w-32 rounded-full bg-violet-600/20 blur-3xl"/>
//       </div>
//     </div>
//     <a href="#about" className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs uppercase tracking-widest text-slate-500 md:flex">Scroll to explore <ArrowDown size={14}/></a>
//   </section>;
// }

// function About() {
//   return <section id="about" className="section-pad">
//     <div className="section-wrap">
//       <SectionTitle eyebrow="Get to know me" title="About me" description="A little introduction to my background and the way I approach development."/>
//       <div className="grid gap-8 lg:grid-cols-[1.2fr_.8fr]">
//         <div className="glass-card p-7 sm:p-9"><div className="mb-5 flex items-center gap-3 text-violet-300"><Code2 size={21}/><span className="font-semibold">Who I am</span></div>
//           <p className="leading-8 text-slate-300">{profile.summary}</p>
//           <p className="mt-5 leading-8 text-slate-400">I enjoy turning ideas into practical applications, learning new technologies, and improving the performance and usability of the products I build. I am currently looking for an entry-level Frontend or Full Stack Developer opportunity.</p>
//           <a href={`mailto:${profile.email}`} className="mt-7 inline-flex items-center gap-2 font-semibold text-violet-300 hover:text-violet-200">Get in touch <ArrowUpRight size={17}/></a>
//         </div>
//         <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
//           <div className="glass-card p-6"><BriefcaseBusiness className="mb-4 text-violet-300"/><p className="font-semibold text-white">Development focus</p><p className="mt-2 text-sm leading-6 text-slate-400">Frontend experiences, backend APIs, database integration, and AI-powered applications.</p></div>
//           <div className="glass-card p-6"><MapPin className="mb-4 text-violet-300"/><p className="font-semibold text-white">Based in</p><p className="mt-2 text-sm text-slate-400">Pune, Maharashtra, India</p></div>
//         </div>
//       </div>
//     </div>
//   </section>;
// }

// function Skills() {
//   return <section id="skills" className="section-pad section-alt">
//     <div className="section-wrap"><SectionTitle eyebrow="My toolkit" title="Technical skills" description="Technologies and concepts I have used across my academic, internship, and personal projects."/>
//       <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
//         {skillGroups.map((group, i) => <div className="glass-card p-6" key={group.title}><div className="mb-5 flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-500/10 text-violet-300"><Layers3 size={19}/></span><h3 className="font-display text-lg font-semibold text-white">{group.title}</h3></div><div className="flex flex-wrap gap-2">{group.skills.map(skill => <span className="skill-pill" key={skill}>{skill}</span>)}</div></div>)}
//       </div>
//     </div>
//   </section>;
// }

// function Experience() {
//   return <section id="experience" className="section-pad"><div className="section-wrap">
//     <SectionTitle eyebrow="Professional journey" title="Experience" description="My internship experience and contributions."/>
//     <div className="glass-card relative overflow-hidden p-7 sm:p-9">
//       <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-violet-400 to-cyan-400"/>
//       <div className="flex flex-col justify-between gap-3 sm:flex-row"><div><p className="text-sm font-semibold text-violet-300">Oct 2024 – Feb 2025</p><h3 className="mt-2 font-display text-2xl font-bold text-white">React.js Developer Intern</h3><p className="mt-1 text-slate-400">ALFIDO Tech · Remote / Pune</p></div><span className="h-fit rounded-full border border-white/10 px-3 py-1 text-xs text-slate-400">Internship</span></div>
//       <ul className="mt-7 space-y-4">{[
//         "Optimized component state management using React Hooks, reducing unnecessary re-renders by 15% across interactive views.",
//         "Integrated secure REST APIs with asynchronous error handling, maintaining sub-500ms data synchronization between client and server."
//       ].map(item => <li className="flex gap-3 text-sm leading-7 text-slate-300" key={item}><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400"/>{item}</li>)}</ul>
//     </div>
//   </div></section>;
// }

// function Projects() {
//   return <section id="projects" className="section-pad section-alt"><div className="section-wrap">
//     <SectionTitle eyebrow="Selected work" title="Featured projects" description="A selection of applications that demonstrate my full-stack development and API integration experience."/>
//     <div className="grid gap-6 lg:grid-cols-2">
//       {projects.map(project => <article className="project-card glass-card flex flex-col p-7" key={project.name}>
//         <div className="mb-6 flex items-center justify-between"><span className="font-display text-sm font-bold tracking-[.2em] text-violet-300">{project.number} / PROJECT</span><span className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-400">{project.type}</span></div>
//         <div className="mb-5 grid h-44 place-items-center overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-violet-500/15 via-indigo-500/10 to-cyan-500/10">
//           <div className="text-center"><div className="mx-auto mb-3 grid h-16 w-16 place-items-center rounded-2xl border border-white/10 bg-[#11111c]/80 text-violet-300"><Code2 size={30}/></div><p className="font-display text-2xl font-bold text-white">{project.name}</p><p className="mt-1 text-xs text-slate-500">Application preview</p></div>
//         </div>
//         <h3 className="font-display text-2xl font-bold text-white">{project.name}</h3>
//         <p className="mt-3 leading-7 text-slate-400">{project.description}</p>
//         <ul className="mt-5 flex-1 space-y-3">{project.highlights.map(point => <li key={point} className="flex gap-3 text-sm leading-6 text-slate-300"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400"/>{point}</li>)}</ul>
//         <div className="mt-6 flex flex-wrap gap-2">{project.stack.map(tag => <span key={tag} className="skill-pill">{tag}</span>)}</div>
//         <div className="mt-7 flex gap-3 border-t border-white/10 pt-5">
//           <a href={project.github} target="_blank" rel="noreferrer" className="button button-small"><Github size={16}/> Source code <ArrowUpRight size={14}/></a>
//           {project.live && <a href={project.live} target="_blank" rel="noreferrer" className="button button-small button-outline">Live demo <ExternalLink size={14}/></a>}
//         </div>
//       </article>)}
//     </div>
//     <p className="mt-5 text-xs leading-6 text-slate-500">Note: Add verified live-demo URLs in <code>src/data/portfolio.js</code> when your projects are deployed. Project links above are based on the repositories listed in your development history; verify each URL before publishing.</p>
//   </div></section>;
// }

// function Education() {
//   return <section id="education" className="section-pad"><div className="section-wrap">
//     <SectionTitle eyebrow="Academic background" title="Education & certifications"/>
//     <div className="grid gap-8 lg:grid-cols-[1.2fr_.8fr]">
//       <div className="space-y-4">{education.map(item => <div className="glass-card p-6" key={item.degree}><div className="flex gap-4"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-violet-500/10 text-violet-300"><GraduationCap size={22}/></span><div className="min-w-0 flex-1"><div className="flex flex-wrap justify-between gap-2"><h3 className="font-display text-lg font-bold text-white">{item.degree}</h3><span className="text-xs text-violet-300">{item.period}</span></div><p className="mt-2 text-sm text-slate-300">{item.institution}</p><p className="mt-1 text-xs leading-5 text-slate-500">{item.university} · {item.location}</p><p className="mt-3 inline-block rounded-lg bg-emerald-400/10 px-3 py-1 text-sm font-semibold text-emerald-300">{item.score}</p></div></div></div>)}</div>
//       <div className="glass-card p-6"><div className="mb-6 flex items-center gap-3"><Award className="text-violet-300"/><h3 className="font-display text-xl font-bold text-white">Certifications</h3></div><div className="space-y-6">{certifications.map(c => <div key={c.name} className="border-l border-violet-400/40 pl-4"><h4 className="font-semibold leading-6 text-slate-200">{c.name}</h4><p className="mt-1 text-sm text-slate-400">{c.issuer}</p><p className="mt-1 text-xs text-slate-500">{c.year}</p></div>)}</div></div>
//     </div>
//   </div></section>;
// }

// function Contact() {
//   return <section id="contact" className="section-pad section-alt"><div className="section-wrap">
//     <div className="glass-card relative overflow-hidden p-8 sm:p-12">
//       <div className="orb orb-contact"/>
//       <div className="relative z-10 grid gap-10 lg:grid-cols-[1fr_.8fr]">
//         <div><SectionTitle eyebrow="Have an opportunity?" title="Let's build something great." description="I'm interested in entry-level Frontend and Full Stack Developer opportunities. Feel free to reach out for a conversation."/>
//           <a href={`mailto:${profile.email}?subject=Portfolio%20Contact`} className="button">Send me an email <ArrowUpRight size={17}/></a>
//         </div>
//         <div className="space-y-4 self-center">
//           <a href={`mailto:${profile.email}`} className="contact-row"><Mail/><span><small>Email</small>{profile.email}</span><ArrowUpRight className="ml-auto"/></a>
//           <a href={`tel:${profile.phone}`} className="contact-row"><Phone/><span><small>Phone</small>+91 {profile.phone}</span><ArrowUpRight className="ml-auto"/></a>
//           <a href={profile.linkedin} target="_blank" rel="noreferrer" className="contact-row"><Linkedin/><span><small>LinkedIn</small>Connect with me</span><ArrowUpRight className="ml-auto"/></a>
//           <a href={profile.github} target="_blank" rel="noreferrer" className="contact-row"><Github/><span><small>GitHub</small>Explore my repositories</span><ArrowUpRight className="ml-auto"/></a>
//         </div>
//       </div>
//     </div>
//   </div></section>;
// }

// function Footer() {
//   return <footer className="border-t border-white/10 py-7"><div className="section-wrap flex flex-col items-center justify-between gap-3 text-center text-xs text-slate-500 sm:flex-row"><p>© {new Date().getFullYear()} Shrinath Shankar Adhav. All rights reserved.</p><a href="#home" className="inline-flex items-center gap-2 hover:text-violet-300">Back to top <ArrowUpRight size={14}/></a></div></footer>;
// }

// export default function App() {
//   return <><Navbar/><main><Hero/><About/><Skills/><Experience/><Projects/><Education/><Contact/></main><Footer/></>;
// }



import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Download,
  Code2,
  Sparkles,
  ExternalLink,
  BriefcaseBusiness,
  GraduationCap,
  Award,
  Terminal,
  Layers3
} from "lucide-react";

import Navbar from "./components/Navbar";
import SectionTitle from "./components/SectionTitle";

import {
  profile,
  skillGroups,
  projects,
  education,
  certifications
} from "./data/portfolio";


function Hero() {
  return (
    <section
      id="home"
      className="hero-grid relative flex min-h-[92vh] items-center overflow-hidden pt-24"
    >
      <div className="orb orb-one" />
      <div className="orb orb-two" />

      <div className="section-wrap relative z-10 grid items-center gap-12 py-20 lg:grid-cols-[1.25fr_.75fr]">

        {/* LEFT CONTENT */}

        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-4 py-2 text-sm text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]" />
            Open to entry-level opportunities
          </div>

          <p className="mb-4 font-medium text-violet-300">
            Hello, I'm
          </p>

          <h1 className="font-display text-5xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl xl:text-7xl">
            Shrinath
            <br />
            <span className="gradient-text">Adhav.</span>
          </h1>

          <h2 className="mt-6 text-xl font-semibold text-slate-200 sm:text-2xl">
            Full Stack Developer
          </h2>

          <p className="mt-5 max-w-xl text-base leading-8 text-slate-400">
            I build responsive web applications, develop REST APIs,
            and explore AI-powered solutions using modern web technologies.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="button">
              Explore my work
              <ArrowRight size={17} />
            </a>

            <a
              href="/resume.pdf"
              download
              className="button button-outline"
            >
              <Download size={17} />
              Download resume
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-5 text-sm text-slate-400">

            <span className="inline-flex items-center gap-2">
              <MapPin size={16} className="text-violet-400" />
              Pune, India
            </span>

            <a
              className="social-link"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              <Github size={17} />
              GitHub
            </a>

            <a
              className="social-link"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin size={17} />
              LinkedIn
            </a>

          </div>
        </div>


        {/* RIGHT PROFILE CARD */}

        <div className="relative mx-auto w-full max-w-sm">

          <div className="profile-card relative overflow-hidden rounded-[2rem] border border-violet-400/20 bg-[#11111c]/80 p-6 shadow-2xl shadow-violet-950/30 backdrop-blur-xl">

            {/* Background glow */}

            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-violet-600/20 blur-[90px]" />

            <div className="absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-cyan-500/10 blur-[90px]" />


            <div className="relative z-10">

              {/* Card heading */}

              <div className="mb-5 flex items-center justify-between">

                <span className="text-xs uppercase tracking-[.2em] text-slate-500">
                  Developer profile
                </span>

                <Sparkles
                  size={19}
                  className="text-violet-300"
                />

              </div>


              {/* Profile image */}

              <div className="group relative mx-auto h-72 overflow-hidden rounded-2xl border border-violet-400/20 bg-gradient-to-b from-violet-500/20 via-indigo-500/10 to-[#11111c]">

                {/* Image background glow */}

                <div className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/30 blur-[70px]" />

                {/* Profile photo */}

                <img
                  src="/Shri.jpg"
                  alt="Shrinath Shankar Adhav"
                  className="relative z-10 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />

                {/* Availability indicator */}

                <div className="absolute bottom-4 right-4 z-20 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-[#11111c]/90 px-3 py-2 text-xs text-emerald-300 shadow-lg backdrop-blur-md">

                  <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />

                  Available for work

                </div>

              </div>


              {/* Developer identity */}

              <div className="mt-6 text-center">

                <h3 className="font-display text-2xl font-bold text-white">
                  Shrinath Adhav
                </h3>

                <p className="mt-2 text-sm text-violet-300">
                  Full Stack Developer
                </p>

              </div>


              {/* Technology tags */}

              <div className="mt-6 flex flex-wrap justify-center gap-2">

                {["React", "Python", "Django", "Node.js", "SQL"].map(
                  (skill) => (
                    <span key={skill} className="skill-pill">
                      {skill}
                    </span>
                  )
                )}

              </div>


              {/* Profile statistics */}

              <div className="mt-6 grid grid-cols-2 gap-3">

                <div className="stat-box">
                  <p className="text-2xl font-bold text-white">
                    2
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    Featured projects
                  </p>
                </div>

                <div className="stat-box">
                  <p className="text-2xl font-bold text-white">
                    MCA
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    Postgraduate degree
                  </p>
                </div>

              </div>


              {/* Tech stack footer */}

              <div className="mt-5 flex items-center justify-center gap-2 text-xs text-slate-500">
                <Terminal size={14} />
                React · Node · Django · SQL
              </div>

            </div>

          </div>


          {/* Decorative glow */}

          <div className="absolute -bottom-5 -left-7 -z-10 h-32 w-32 rounded-full bg-violet-600/20 blur-3xl" />

        </div>

      </div>


      {/* Scroll indicator */}

      <a
        href="#about"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs uppercase tracking-widest text-slate-500 md:flex"
      >
        Scroll to explore
        <ArrowDown size={14} />
      </a>

    </section>
  );
}


function About() {
  return (
    <section id="about" className="section-pad">
      <div className="section-wrap">

        <SectionTitle
          eyebrow="Get to know me"
          title="About me"
          description="A little introduction to my background and the way I approach development."
        />

        <div className="grid gap-8 lg:grid-cols-[1.2fr_.8fr]">

          <div className="glass-card p-7 sm:p-9">

            <div className="mb-5 flex items-center gap-3 text-violet-300">
              <Code2 size={21} />
              <span className="font-semibold">Who I am</span>
            </div>

            <p className="leading-8 text-slate-300">
              {profile.summary}
            </p>

            <p className="mt-5 leading-8 text-slate-400">
              I enjoy turning ideas into practical applications,
              learning new technologies, and improving the performance
              and usability of the products I build. I am currently
              looking for an entry-level Frontend or Full Stack
              Developer opportunity.
            </p>

            <a
              href={`mailto:${profile.email}`}
              className="mt-7 inline-flex items-center gap-2 font-semibold text-violet-300 hover:text-violet-200"
            >
              Get in touch
              <ArrowUpRight size={17} />
            </a>

          </div>


          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">

            <div className="glass-card p-6">

              <BriefcaseBusiness className="mb-4 text-violet-300" />

              <p className="font-semibold text-white">
                Development focus
              </p>

              <p className="mt-2 text-sm leading-6 text-slate-400">
                Frontend experiences, backend APIs, database integration,
                and AI-powered applications.
              </p>

            </div>

            <div className="glass-card p-6">

              <MapPin className="mb-4 text-violet-300" />

              <p className="font-semibold text-white">
                Based in
              </p>

              <p className="mt-2 text-sm text-slate-400">
                Pune, Maharashtra, India
              </p>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}


function Skills() {
  return (
    <section id="skills" className="section-pad section-alt">
      <div className="section-wrap">

        <SectionTitle
          eyebrow="My toolkit"
          title="Technical skills"
          description="Technologies and concepts I have used across my academic, internship, and personal projects."
        />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">

          {skillGroups.map((group) => (
            <div className="glass-card p-6" key={group.title}>

              <div className="mb-5 flex items-center gap-3">

                <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-500/10 text-violet-300">
                  <Layers3 size={19} />
                </span>

                <h3 className="font-display text-lg font-semibold text-white">
                  {group.title}
                </h3>

              </div>

              <div className="flex flex-wrap gap-2">

                {group.skills.map((skill) => (
                  <span className="skill-pill" key={skill}>
                    {skill}
                  </span>
                ))}

              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}


function Experience() {
  return (
    <section id="experience" className="section-pad">
      <div className="section-wrap">

        <SectionTitle
          eyebrow="Professional journey"
          title="Experience"
          description="My internship experience and contributions."
        />

        <div className="glass-card relative overflow-hidden p-7 sm:p-9">

          <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-violet-400 to-cyan-400" />

          <div className="flex flex-col justify-between gap-3 sm:flex-row">

            <div>

              <p className="text-sm font-semibold text-violet-300">
                Oct 2024 – Feb 2025
              </p>

              <h3 className="mt-2 font-display text-2xl font-bold text-white">
                React.js Developer Intern
              </h3>

              <p className="mt-1 text-slate-400">
                ALFIDO Tech · Remote / Pune
              </p>

            </div>

            <span className="h-fit rounded-full border border-white/10 px-3 py-1 text-xs text-slate-400">
              Internship
            </span>

          </div>

          <ul className="mt-7 space-y-4">

            {[
              "Optimized component state management using React Hooks, reducing unnecessary re-renders by 15% across interactive views.",
              "Integrated secure REST APIs with asynchronous error handling, maintaining sub-500ms data synchronization between client and server."
            ].map((item) => (
              <li
                className="flex gap-3 text-sm leading-7 text-slate-300"
                key={item}
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                {item}
              </li>
            ))}

          </ul>

        </div>
      </div>
    </section>
  );
}


function Projects() {
  return (
    <section id="projects" className="section-pad section-alt">
      <div className="section-wrap">

        <SectionTitle
          eyebrow="Selected work"
          title="Featured projects"
          description="A selection of applications that demonstrate my full-stack development and API integration experience."
        />

        <div className="grid gap-6 lg:grid-cols-2">

          {projects.map((project) => (
            <article
              className="project-card glass-card flex flex-col p-7"
              key={project.name}
            >

              <div className="mb-6 flex items-center justify-between">

                <span className="font-display text-sm font-bold tracking-[.2em] text-violet-300">
                  {project.number} / PROJECT
                </span>

                <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-400">
                  {project.type}
                </span>

              </div>


              <div className="mb-5 grid h-44 place-items-center overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-violet-500/15 via-indigo-500/10 to-cyan-500/10">

                <div className="text-center">

                  <div className="mx-auto mb-3 grid h-16 w-16 place-items-center rounded-2xl border border-white/10 bg-[#11111c]/80 text-violet-300">
                    <Code2 size={30} />
                  </div>

                  <p className="font-display text-2xl font-bold text-white">
                    {project.name}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    Application preview
                  </p>

                </div>

              </div>


              <h3 className="font-display text-2xl font-bold text-white">
                {project.name}
              </h3>

              <p className="mt-3 leading-7 text-slate-400">
                {project.description}
              </p>


              <ul className="mt-5 flex-1 space-y-3">

                {project.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex gap-3 text-sm leading-6 text-slate-300"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                    {point}
                  </li>
                ))}

              </ul>


              <div className="mt-6 flex flex-wrap gap-2">

                {project.stack.map((tag) => (
                  <span key={tag} className="skill-pill">
                    {tag}
                  </span>
                ))}

              </div>


              <div className="mt-7 flex gap-3 border-t border-white/10 pt-5">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="button button-small"
                >
                  <Github size={16} />
                  Source code
                  <ArrowUpRight size={14} />
                </a>

                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="button button-small button-outline"
                  >
                    Live demo
                    <ExternalLink size={14} />
                  </a>
                )}

              </div>

            </article>
          ))}

        </div>

        <p className="mt-5 text-xs leading-6 text-slate-500">
          Note: Add verified live-demo URLs in src/data/portfolio.js
          when your projects are deployed. Project links above are based
          on the repositories listed in your development history;
          verify each URL before publishing.
        </p>

      </div>
    </section>
  );
}


function Education() {
  return (
    <section id="education" className="section-pad">
      <div className="section-wrap">

        <SectionTitle
          eyebrow="Academic background"
          title="Education & certifications"
        />

        <div className="grid gap-8 lg:grid-cols-[1.2fr_.8fr]">

          <div className="space-y-4">

            {education.map((item) => (
              <div className="glass-card p-6" key={item.degree}>

                <div className="flex gap-4">

                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-violet-500/10 text-violet-300">
                    <GraduationCap size={22} />
                  </span>

                  <div className="min-w-0 flex-1">

                    <div className="flex flex-wrap justify-between gap-2">

                      <h3 className="font-display text-lg font-bold text-white">
                        {item.degree}
                      </h3>

                      <span className="text-xs text-violet-300">
                        {item.period}
                      </span>

                    </div>

                    <p className="mt-2 text-sm text-slate-300">
                      {item.institution}
                    </p>

                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      {item.university} · {item.location}
                    </p>

                    <p className="mt-3 inline-block rounded-lg bg-emerald-400/10 px-3 py-1 text-sm font-semibold text-emerald-300">
                      {item.score}
                    </p>

                  </div>

                </div>

              </div>
            ))}

          </div>


          <div className="glass-card p-6">

            <div className="mb-6 flex items-center gap-3">

              <Award className="text-violet-300" />

              <h3 className="font-display text-xl font-bold text-white">
                Certifications
              </h3>

            </div>

            <div className="space-y-6">

              {certifications.map((c) => (
                <div
                  key={c.name}
                  className="border-l border-violet-400/40 pl-4"
                >

                  <h4 className="font-semibold leading-6 text-slate-200">
                    {c.name}
                  </h4>

                  <p className="mt-1 text-sm text-slate-400">
                    {c.issuer}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {c.year}
                  </p>

                </div>
              ))}

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}


function Contact() {
  return (
    <section id="contact" className="section-pad section-alt">
      <div className="section-wrap">

        <div className="glass-card relative overflow-hidden p-8 sm:p-12">

          <div className="orb orb-contact" />

          <div className="relative z-10 grid gap-10 lg:grid-cols-[1fr_.8fr]">

            <div>

              <SectionTitle
                eyebrow="Have an opportunity?"
                title="Let's build something great."
                description="I'm interested in entry-level Frontend and Full Stack Developer opportunities. Feel free to reach out for a conversation."
              />

              <a
                href={`mailto:${profile.email}?subject=Portfolio%20Contact`}
                className="button"
              >
                Send me an email
                <ArrowUpRight size={17} />
              </a>

            </div>


            <div className="space-y-4 self-center">

              <a
                href={`mailto:${profile.email}`}
                className="contact-row"
              >
                <Mail />

                <span>
                  <small>Email</small>
                  {profile.email}
                </span>

                <ArrowUpRight className="ml-auto" />
              </a>


              <a
                href={`tel:${profile.phone}`}
                className="contact-row"
              >
                <Phone />

                <span>
                  <small>Phone</small>
                  +91 {profile.phone}
                </span>

                <ArrowUpRight className="ml-auto" />
              </a>


              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="contact-row"
              >
                <Linkedin />

                <span>
                  <small>LinkedIn</small>
                  Connect with me
                </span>

                <ArrowUpRight className="ml-auto" />
              </a>


              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="contact-row"
              >
                <Github />

                <span>
                  <small>GitHub</small>
                  Explore my repositories
                </span>

                <ArrowUpRight className="ml-auto" />
              </a>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}


function Footer() {
  return (
    <footer className="border-t border-white/10 py-7">

      <div className="section-wrap flex flex-col items-center justify-between gap-3 text-center text-xs text-slate-500 sm:flex-row">

        <p>
          © {new Date().getFullYear()} Shrinath Shankar Adhav.
          All rights reserved.
        </p>

        <a
          href="#home"
          className="inline-flex items-center gap-2 hover:text-violet-300"
        >
          Back to top
          <ArrowUpRight size={14} />
        </a>

      </div>

    </footer>
  );
}


export default function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
