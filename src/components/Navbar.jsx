import { useState } from "react";
import { Menu, X, Code2 } from "lucide-react";
import { profile } from "../data/portfolio";

const links = [
  ["About", "#about"], ["Skills", "#skills"], ["Experience", "#experience"],
  ["Projects", "#projects"], ["Education", "#education"], ["Contact", "#contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#09090f]/85 backdrop-blur-xl">
      <nav className="section-wrap flex h-16 items-center justify-between">
        <a href="#home" className="flex items-center gap-2 font-display text-lg font-bold tracking-tight">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-violet-500/15 text-violet-300"><Code2 size={20}/></span>
          <span>Shrinath<span className="text-violet-400">.dev</span></span>
        </a>
        <div className="hidden items-center gap-6 md:flex">
          {links.map(([label, href]) => <a key={label} href={href} className="nav-link">{label}</a>)}
          <a href={`mailto:${profile.email}`} className="button button-small">Let's talk</a>
        </div>
        <button className="rounded-lg border border-white/10 p-2 text-slate-200 md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
          {open ? <X size={21}/> : <Menu size={21}/>}
        </button>
      </nav>
      {open && <div className="border-t border-white/10 bg-[#0d0d16] px-6 py-4 md:hidden">
        <div className="flex flex-col gap-4">{links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)} className="nav-link">{label}</a>)}</div>
      </div>}
    </header>
  );
}