import React from "react";
import { FaTwitter, FaInstagram, FaLinkedin, FaGlobe } from "react-icons/fa";

export default function Footer() {
  const links = [
    {
      title: "Product",
      items: ["Playbook", "Automation Lab", "Release Notes"],
    },
    {
      title: "Company",
      items: ["About", "Careers", "Blog"],
    },
    {
      title: "Support",
      items: ["Help Center", "Status", "Contact"],
    },
  ];

  return (
    <footer className="relative mt-16 w-full overflow-hidden bg-slate-950 text-slate-100">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(16,185,129,0.14),transparent_30%),radial-gradient(circle_at_80%_0%,rgba(6,182,212,0.12),transparent_30%)]" />
      <div className="relative mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-12 md:grid-cols-[1.5fr,1fr]">
          {/* Brand */}
          <div className="space-y-5">
            <div className="inline-flex items-center rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10 backdrop-blur">
              <span className="mr-3 rounded-md bg-white px-2 py-1 text-base font-semibold text-slate-900 shadow-sm">
                QA
              </span>
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-emerald-200">
                  SoftQA
                </p>
                <p className="text-sm text-slate-200/80">Quality at shipping speed</p>
              </div>
            </div>
            <p className="max-w-xl text-sm text-slate-200/80">
              SoftQA helps teams release confidently with pre-built checks,
              battle-tested workflows, and real-time observability for every
              deploy.
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-200 ring-1 ring-emerald-400/20">
                SOC2 ready
              </span>
              <span className="rounded-full bg-cyan-500/15 px-3 py-1 text-xs font-semibold text-cyan-200 ring-1 ring-cyan-400/20">
                24/7 support
              </span>
              <span className="rounded-full bg-white/5 px-3 py-1 text-xs font-semibold text-white ring-1 ring-white/10">
                10k+ test runs daily
              </span>
            </div>
          </div>

          {/* Links + Newsletter */}
          <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-3 md:gap-6">
            {links.map((col) => (
              <div key={col.title} className="space-y-3">
                <h3 className="text-sm font-semibold text-white">{col.title}</h3>
                <ul className="space-y-2 text-sm text-slate-200/80">
                  {col.items.map((item) => (
                    <li key={item}>
                      <a
                        href="#"
                        className="transition hover:text-white hover:underline"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="space-y-4 md:col-span-3 md:max-w-sm md:justify-self-end">
              <h3 className="text-sm font-semibold text-white">Stay in the loop</h3>
              <p className="text-sm text-slate-200/80">
                Monthly digest of releases, playbooks, and QA tactics.
              </p>
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  type="email"
                  placeholder="work.email@company.com"
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-emerald-400/60 focus:outline-none focus:ring-2 focus:ring-emerald-400/20"
                />
                <button className="rounded-lg bg-gradient-to-r from-emerald-400 to-cyan-400 px-4 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-emerald-500/25 transition hover:scale-[1.01] hover:shadow-xl">
                  Subscribe
                </button>
              </div>
              <div className="flex items-center gap-4 pt-1 text-xl text-slate-200">
                <a
                  aria-label="Website"
                  href="#"
                  className="transition hover:scale-110 hover:text-white"
                >
                  <FaGlobe />
                </a>
                <a
                  aria-label="Twitter"
                  href="#"
                  className="transition hover:scale-110 hover:text-white"
                >
                  <FaTwitter />
                </a>
                <a
                  aria-label="Instagram"
                  href="#"
                  className="transition hover:scale-110 hover:text-white"
                >
                  <FaInstagram />
                </a>
                <a
                  aria-label="LinkedIn"
                  href="#"
                  className="transition hover:scale-110 hover:text-white"
                >
                  <FaLinkedin />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-slate-300/80 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} SoftQA Labs. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white">
              Privacy
            </a>
            <a href="#" className="hover:text-white">
              Terms
            </a>
            <a href="#" className="hover:text-white">
              Security
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
