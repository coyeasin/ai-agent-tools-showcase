'use client';

import { useState } from 'react';

const tools = [
  {
    id: 1,
    name: 'Gumloop',
    desc: 'Drag-drop AI workflows',
    fullDesc: 'No-code AI automation builder. Build powerful workflows in minutes.',
    link: 'https://www.gumloop.com',
    tag: 'Workflows',
  },
  {
    id: 2,
    name: 'n8n',
    desc: 'No-code automation power',
    fullDesc: 'Powerful open-source workflow automation tool.',
    link: 'https://n8n.io',
    tag: 'Automation',
  },
  {
    id: 3,
    name: 'Lindy',
    desc: 'Email & calendar autopilot',
    fullDesc: 'Your personal AI assistant that handles email and calendar automatically.',
    link: 'https://www.lindy.ai',
    tag: 'Productivity',
  },
  {
    id: 4,
    name: 'Bardeen',
    desc: 'Browser tasks on command',
    fullDesc: 'Automate any repetitive task in your browser with AI.',
    link: 'https://www.bardeen.ai',
    tag: 'Browser',
  },
  {
    id: 5,
    name: 'Workbeaver AI',
    desc: 'Team task executor',
    fullDesc: 'AI that executes tasks across your team seamlessly.',
    link: 'https://workbeaver.ai', // ← change if you have the exact URL
    tag: 'Team',
  },
];

export default function Home() {
  const [search, setSearch] = useState('');

  const filteredTools = tools.filter(tool =>
    tool.name.toLowerCase().includes(search.toLowerCase()) ||
    tool.desc.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Navbar */}
      <nav className="border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md fixed w-full z-50">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-xl flex items-center justify-center text-xl">🤖</div>
            <span className="font-semibold text-xl">Yeasin</span>
          </div>
          <a
            href="https://x.com/coyeasin"
            target="_blank"
            className="text-zinc-400 hover:text-white flex items-center gap-1 text-sm"
          >
            @coyeasin
          </a>
        </div>
      </nav>

      <main className="pt-24 pb-16 max-w-5xl mx-auto px-6">
        {/* Hero */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold tracking-tight mb-3">
            5 AI Agent Tools Most People Haven’t Heard Of
          </h1>
          <p className="text-zinc-400 text-lg max-w-md mx-auto">
            All free to start • Bookmark this page
          </p>
          <div className="flex justify-center gap-4 mt-8">
            <a
              href="https://x.com/coyeasin/status/2045810277233684788"
              target="_blank"
              className="text-sm bg-zinc-900 hover:bg-zinc-800 px-5 py-2.5 rounded-2xl border border-zinc-700 flex items-center gap-2 transition"
            >
              📌 Original tweet
            </a>
          </div>
        </div>

        {/* Search */}
        <div className="max-w-md mx-auto mb-10">
          <input
            type="text"
            placeholder="Search tools... (Gumloop, n8n...)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-700 focus:border-blue-500 rounded-3xl px-6 py-4 text-lg outline-none transition"
          />
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTools.map((tool) => (
            <div
              key={tool.id}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 hover:border-blue-500/50 transition group"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="text-xs font-mono bg-zinc-800 text-zinc-400 px-3 py-1 rounded-2xl">
                    #{tool.id}
                  </span>
                </div>
                <span className="text-xs bg-emerald-900 text-emerald-300 px-3 py-1 rounded-2xl">
                  {tool.tag}
                </span>
              </div>

              <h2 className="text-2xl font-semibold mb-1 group-hover:text-blue-400 transition">
                {tool.name}
              </h2>
              <p className="text-zinc-400 mb-6">{tool.desc}</p>

              <p className="text-sm text-zinc-500 mb-8 line-clamp-3">
                {tool.fullDesc}
              </p>

              <a
                href={tool.link}
                target="_blank"
                className="block w-full text-center bg-white text-zinc-950 font-medium py-3.5 rounded-2xl hover:scale-105 active:scale-95 transition"
              >
                Try {tool.name} →
              </a>
            </div>
          ))}
        </div>

        {filteredTools.length === 0 && (
          <p className="text-center text-zinc-500 mt-10">No tools found 😕</p>
        )}

        {/* Footer */}
        <div className="text-center mt-16 text-zinc-500 text-sm">
          Built in 15 minutes as a small beginner project by{' '}
          <a href="https://x.com/coyeasin" className="underline">@coyeasin</a>
          <br />
          Next.js + Tailwind • Share it and tag me!
        </div>
      </main>
    </div>
  );
}