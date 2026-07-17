import { useState, useEffect } from 'react'

function Hero() {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(99,102,241,0.12)_0%,_transparent_70%)]" />
      <div className="absolute top-1/3 left-1/3 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-500/5 rounded-full blur-3xl" />

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="inline-block px-4 py-1.5 bg-indigo-500/10 border border-indigo-500/30 rounded-full text-indigo-400 text-sm font-medium mb-6 tracking-wide">
          test01 · ReactJS Demo
        </div>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-none mb-6">
          <span className="bg-gradient-to-r from-indigo-400 via-violet-300 to-fuchsia-400 bg-clip-text text-transparent">
            Hallo Welt
          </span>
          <br />
          <span className="text-white">mit React 19</span>
        </h1>
        <p className="text-lg md:text-xl text-zinc-400 mt-4 max-w-2xl mx-auto leading-relaxed">
          Dies ist eine modernisierte ReactJS-Seite mit Vite, Tailwind CSS v4 und
          React 19 — schnell, schlank und bereit für die Zukunft.
        </p>

        <div className="mt-10 inline-block bg-zinc-800/50 border border-zinc-700/50 rounded-2xl px-8 py-5">
          <p className="text-sm text-zinc-500 mb-1">Aktuelle Serverzeit</p>
          <p className="text-2xl font-mono font-bold text-indigo-400">
            {time.toLocaleTimeString('de-DE')}
          </p>
        </div>

        <div className="flex gap-4 justify-center mt-10">
          <a href="#features" className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-violet-600 rounded-xl font-semibold hover:from-indigo-500 hover:to-violet-500 transition-all shadow-lg shadow-indigo-600/20">
            Features entdecken
          </a>
          <a href="#tech" className="px-8 py-3 bg-white/5 border border-white/10 rounded-xl font-semibold hover:bg-white/10 transition-all">
            Technologie
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  )
}

function Features() {
  const features = [
    {
      icon: '⚛️',
      title: 'React 19',
      desc: 'Neueste React-Version mit verbessertem Concurrent Rendering, Actions und use() Hook.',
    },
    {
      icon: '⚡',
      title: 'Vite 8',
      desc: 'Bahnbrechende Build-Geschwindigkeit mit native ES-Modulen und instant HMR.',
    },
    {
      icon: '🎨',
      title: 'Tailwind CSS v4',
      desc: 'Utility-First CSS mit CSS-first Konfiguration und verbesserter Performance.',
    },
    {
      icon: '📱',
      title: 'Responsive Design',
      desc: 'Vollständig responsive Layouts für Desktop, Tablet und Mobilgeräte.',
    },
    {
      icon: '🔧',
      title: 'ES Modules',
      desc: 'Native JavaScript-Module ohne Bundler-Overhead im Dev-Modus.',
    },
    {
      icon: '🚀',
      title: 'Optimiert',
      desc: 'Tree-Shaking, Code-Splitting und automatische Lazy-Loading-Features.',
    },
  ]

  return (
    <section id="features" className="py-24 px-4 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(139,92,246,0.06)_0%,_transparent_50%)]" />
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="text-indigo-400 text-sm font-semibold tracking-widest uppercase">Features</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3">Warum dieses Setup?</h2>
          <p className="text-zinc-400 mt-4 max-w-2xl mx-auto">
            Modernes React-Entwicklungssetup mit den aktuellsten Tools und Bibliotheken.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f) => (
            <div
              key={f.title}
              className="group bg-zinc-800/30 border border-zinc-700/40 rounded-2xl p-6 hover:bg-zinc-800/50 hover:border-zinc-600 transition-all"
            >
              <span className="text-3xl block mb-4">{f.icon}</span>
              <h3 className="text-lg font-bold mb-2 group-hover:text-indigo-400 transition-colors">
                {f.title}
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function TechStack() {
  const stack = [
    { name: 'React', version: '19.2.7', color: 'from-blue-500 to-cyan-500' },
    { name: 'Vite', version: '8.1.1', color: 'from-yellow-500 to-amber-500' },
    { name: 'Tailwind CSS', version: '4.3.2', color: 'from-teal-500 to-emerald-500' },
    { name: 'Node.js', version: '22+', color: 'from-green-500 to-emerald-500' },
  ]

  return (
    <section id="tech" className="py-24 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-violet-400 text-sm font-semibold tracking-widest uppercase">
            Tech Stack
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3">Verwendete Technologien</h2>
          <p className="text-zinc-400 mt-4 max-w-2xl mx-auto">
            State-of-the-Art Tools für moderne React-Entwicklung.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stack.map((t) => (
            <div
              key={t.name}
              className="bg-zinc-800/30 border border-zinc-700/40 rounded-xl p-6 text-center hover:border-zinc-600 transition-all hover:-translate-y-1"
            >
              <div className={`inline-block text-3xl font-black bg-gradient-to-r ${t.color} bg-clip-text text-transparent mb-2`}>
                v{t.version}
              </div>
              <p className="text-zinc-400 font-medium">{t.name}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-zinc-800/20 border border-zinc-700/30 rounded-2xl p-8 md:p-12">
          <h3 className="text-xl font-bold mb-4 text-center">Package.json</h3>
          <pre className="text-sm text-zinc-400 bg-zinc-900/50 rounded-xl p-6 overflow-x-auto font-mono leading-relaxed">
{`{
  "dependencies": {
    "react": "^19.2.7",
    "react-dom": "^19.2.7"
  },
  "devDependencies": {
    "@tailwindcss/vite": "^4.3.2",
    "@vitejs/plugin-react": "^6.0.3",
    "tailwindcss": "^4.3.2",
    "vite": "^8.1.1"
  }
}`}
          </pre>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-zinc-800 py-12 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <span className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
          test01
        </span>
        <p className="text-zinc-500 text-sm mt-3 max-w-md mx-auto leading-relaxed">
          Eine moderne ReactJS-Seite, erstellt mit Vite, React 19 und Tailwind CSS v4.
        </p>
        <div className="mt-6 flex justify-center gap-6 text-sm text-zinc-600">
          <a href="#features" className="hover:text-zinc-400 transition-colors">Features</a>
          <a href="#tech" className="hover:text-zinc-400 transition-colors">Technologie</a>
        </div>
        <div className="border-t border-zinc-800/50 mt-8 pt-6 text-xs text-zinc-600">
          test01 · Built with React & Tailwind CSS
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950 text-white">
      <Hero />
      <Features />
      <TechStack />
      <Footer />
    </div>
  )
}
