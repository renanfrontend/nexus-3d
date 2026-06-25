import { useState, useEffect, useRef } from 'react'
import { profile, projects, skills } from '../data/projects'

function useTypingEffect(text: string, speed = 50) {
  const [displayed, setDisplayed] = useState('')
  useEffect(() => {
    let i = 0
    setDisplayed('')
    const timer = setInterval(() => {
      if (i < text.length) {
        setDisplayed(text.slice(0, i + 1))
        i++
      } else clearInterval(timer)
    }, speed)
    return () => clearInterval(timer)
  }, [text, speed])
  return displayed
}

const categoryColors: Record<string, string> = {
  fullstack: '#00ffaa',
  frontend: '#00c8ff',
  ai: '#c084fc',
  tool: '#ff6b6b',
  backend: '#ffaa00',
}

const categoryLabels: Record<string, string> = {
  fullstack: 'FULLSTACK',
  frontend: 'FRONTEND',
  ai: 'AI / ML',
  tool: 'TOOL',
  backend: 'BACKEND',
}

export default function HUD() {
  const title = useTypingEffect(profile.name.toUpperCase(), 80)
  const [showContent, setShowContent] = useState(false)
  const [activeSection, setActiveSection] = useState<'hero' | 'projects' | 'skills' | 'contact'>('hero')
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const t = setTimeout(() => setShowContent(true), 1200)
    return () => clearTimeout(t)
  }, [])

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    const handleScroll = () => {
      const sections = ['hero', 'projects', 'skills', 'contact'] as const
      for (const s of sections) {
        const sec = document.getElementById(s)
        if (sec && sec.getBoundingClientRect().top < window.innerHeight / 2) {
          setActiveSection(s)
        }
      }
    }
    el.addEventListener('scroll', handleScroll)
    return () => el.removeEventListener('scroll', handleScroll)
  }, [])

  const highlightedProjects = projects.filter(p => p.highlight)
  const otherProjects = projects.filter(p => !p.highlight)

  return (
    <div ref={scrollRef} className="fixed inset-0 z-10 overflow-y-auto overflow-x-hidden" style={{ scrollBehavior: 'smooth' }}>
      {/* Scanlines */}
      <div className="fixed inset-0 pointer-events-none z-50 opacity-[0.02]"
        style={{ background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0, 200, 255, 0.1) 2px, rgba(0, 200, 255, 0.1) 4px)' }}
      />

      {/* Corner brackets */}
      <div className="fixed top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-cyan-500/30 z-50" />
      <div className="fixed top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-cyan-500/30 z-50" />
      <div className="fixed bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-cyan-500/30 z-50" />
      <div className="fixed bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-cyan-500/30 z-50" />

      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-40 glass px-6 py-3 flex justify-between items-center">
        <div className="text-sm tracking-[4px] glow-text font-bold" style={{ fontFamily: 'monospace' }}>R.A.S</div>
        <div className="flex gap-6">
          {(['hero', 'projects', 'skills', 'contact'] as const).map(s => (
            <button
              key={s}
              onClick={() => scrollToSection(s)}
              className={`text-[10px] uppercase tracking-[3px] transition-all cursor-pointer ${activeSection === s ? 'text-cyan-400 glow-text' : 'text-white/40 hover:text-white/70'}`}
              style={{ fontFamily: 'monospace', background: 'none', border: 'none' }}
            >
              {s === 'hero' ? 'INÍCIO' : s === 'projects' ? 'PROJETOS' : s === 'skills' ? 'SKILLS' : 'CONTATO'}
            </button>
          ))}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex flex-col justify-center items-center px-8 pt-16 pointer-events-none">
        <div className="text-center max-w-4xl w-full flex flex-col items-center">
          <img
            src={profile.avatar}
            alt={profile.name}
            className="w-28 h-28 rounded-full border-2 border-cyan-500/50 shadow-[0_0_30px_rgba(0,200,255,0.3)] mb-6"
          />
          <h1 className="text-5xl md:text-7xl font-black glow-text tracking-[8px]" style={{ fontFamily: "'Segoe UI', sans-serif" }}>
            {title}<span className="animate-pulse">_</span>
          </h1>
          {showContent && (
            <>
              <p className="text-xs tracking-[6px] opacity-40 mt-3 animate-fade-in uppercase">
                {profile.role}
              </p>
              <p className="text-sm text-white/30 mt-6 max-w-2xl mx-auto leading-relaxed animate-fade-in" style={{ animationDelay: '0.5s', fontFamily: 'monospace' }}>
                Especialista em criar experiências digitais sofisticadas com React, TypeScript e tecnologias de ponta.
                De dashboards de BI a plataformas de IA — transformando ideias em interfaces extraordinárias.
              </p>
              <div className="flex gap-4 justify-center mt-8 animate-fade-in pointer-events-auto" style={{ animationDelay: '1s' }}>
                <a href={profile.github} target="_blank" rel="noopener" className="glass px-5 py-2 rounded-lg text-xs tracking-[2px] hover:border-cyan-400/50 transition-all">GITHUB</a>
                <a href={profile.linkedin} target="_blank" rel="noopener" className="glass px-5 py-2 rounded-lg text-xs tracking-[2px] hover:border-cyan-400/50 transition-all">LINKEDIN</a>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-screen px-6 md:px-16 py-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold glow-text tracking-[6px] mb-2" style={{ fontFamily: 'monospace' }}>
            {'// PROJETOS DESTACADOS'}
          </h2>
          <div className="w-20 h-[2px] bg-cyan-500/50 mb-12" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {highlightedProjects.map((p, i) => (
              <div key={i} className="glass rounded-xl p-6 hover:border-cyan-400/40 transition-all duration-500 group pointer-events-auto"
                style={{ animationDelay: `${i * 150}ms` }}>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-[9px] uppercase tracking-[2px] px-2 py-1 rounded-full font-bold"
                    style={{ color: categoryColors[p.category], border: `1px solid ${categoryColors[p.category]}40`, fontFamily: 'monospace' }}>
                    {categoryLabels[p.category]}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">{p.title}</h3>
                <p className="text-xs text-white/40 leading-relaxed mb-4" style={{ fontFamily: 'monospace' }}>{p.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {p.tech.map(t => (
                    <span key={t} className="text-[9px] px-2 py-0.5 rounded bg-white/5 text-cyan-300/70 tracking-wider" style={{ fontFamily: 'monospace' }}>{t}</span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <a href={p.github} target="_blank" rel="noopener" className="text-[10px] tracking-[2px] text-white/30 hover:text-cyan-400 transition-colors" style={{ fontFamily: 'monospace' }}>
                    {'<CODE />'}
                  </a>
                  {p.url && (
                    <a href={p.url} target="_blank" rel="noopener" className="text-[10px] tracking-[2px] text-white/30 hover:text-green-400 transition-colors" style={{ fontFamily: 'monospace' }}>
                      {'LIVE →'}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          <h2 className="text-lg font-bold text-white/50 tracking-[4px] mb-6" style={{ fontFamily: 'monospace' }}>
            {'// OUTROS PROJETOS'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {otherProjects.map((p, i) => (
              <a key={i} href={p.github} target="_blank" rel="noopener"
                className="glass rounded-lg p-4 hover:border-cyan-400/30 transition-all pointer-events-auto group">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-bold text-white/70 group-hover:text-cyan-300 transition-colors">{p.title}</h4>
                  <span className="text-[8px] uppercase tracking-wider px-1.5 py-0.5 rounded"
                    style={{ color: categoryColors[p.category], border: `1px solid ${categoryColors[p.category]}30`, fontFamily: 'monospace' }}>
                    {categoryLabels[p.category]}
                  </span>
                </div>
                <p className="text-[10px] text-white/30 leading-relaxed" style={{ fontFamily: 'monospace' }}>{p.description}</p>
                <div className="flex flex-wrap gap-1 mt-3">
                  {p.tech.slice(0, 3).map(t => (
                    <span key={t} className="text-[8px] px-1.5 py-0.5 rounded bg-white/5 text-white/30" style={{ fontFamily: 'monospace' }}>{t}</span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="min-h-screen px-6 md:px-16 py-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold glow-text tracking-[6px] mb-2" style={{ fontFamily: 'monospace' }}>
            {'// TECH STACK'}
          </h2>
          <div className="w-20 h-[2px] bg-cyan-500/50 mb-12" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {(Object.entries(skills) as [string, string[]][]).map(([cat, items]) => (
              <div key={cat} className="glass rounded-xl p-6 pointer-events-auto">
                <h3 className="text-[10px] uppercase tracking-[4px] mb-4 font-bold"
                  style={{ color: cat === 'frontend' ? '#00c8ff' : cat === 'backend' ? '#00ffaa' : cat === 'tools' ? '#ffaa00' : '#c084fc', fontFamily: 'monospace' }}>
                  {cat}
                </h3>
                <div className="flex flex-col gap-2">
                  {items.map(skill => (
                    <div key={skill} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full" style={{ background: cat === 'frontend' ? '#00c8ff' : cat === 'backend' ? '#00ffaa' : cat === 'tools' ? '#ffaa00' : '#c084fc' }} />
                      <span className="text-xs text-white/50" style={{ fontFamily: 'monospace' }}>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
            {[
              { label: 'Repositórios', value: '57+' },
              { label: 'Linguagem Principal', value: 'TypeScript' },
              { label: 'Stack Core', value: 'React' },
              { label: 'Foco', value: 'Frontend Senior' },
            ].map(s => (
              <div key={s.label} className="glass rounded-lg px-4 py-4 text-center">
                <div className="text-lg font-bold glow-text" style={{ fontFamily: 'monospace' }}>{s.value}</div>
                <div className="text-[9px] uppercase tracking-[3px] opacity-40 mt-1" style={{ fontFamily: 'monospace' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-[60vh] px-6 md:px-16 py-24 flex items-center">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold glow-text tracking-[6px] mb-2" style={{ fontFamily: 'monospace' }}>
            {'// CONTATO'}
          </h2>
          <div className="w-20 h-[2px] bg-cyan-500/50 mx-auto mb-8" />
          <p className="text-sm text-white/40 mb-10 max-w-xl mx-auto leading-relaxed" style={{ fontFamily: 'monospace' }}>
            Disponível para projetos freelance, posições senior e colaborações em projetos inovadores.
          </p>
          <div className="flex gap-4 justify-center flex-wrap pointer-events-auto">
            <a href={`mailto:${profile.email}`} className="glass px-6 py-3 rounded-lg text-xs tracking-[2px] hover:border-cyan-400/50 transition-all glow-text" style={{ fontFamily: 'monospace' }}>
              {profile.email}
            </a>
            <a href={profile.github} target="_blank" rel="noopener" className="glass px-6 py-3 rounded-lg text-xs tracking-[2px] hover:border-cyan-400/50 transition-all" style={{ fontFamily: 'monospace' }}>
              GITHUB
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener" className="glass px-6 py-3 rounded-lg text-xs tracking-[2px] hover:border-cyan-400/50 transition-all" style={{ fontFamily: 'monospace' }}>
              LINKEDIN
            </a>
          </div>
          <div className="mt-16 text-[10px] text-white/15 tracking-[4px]" style={{ fontFamily: 'monospace' }}>
            BUILT WITH REACT THREE FIBER + CLAUDE CODE
          </div>
        </div>
      </section>
    </div>
  )
}
