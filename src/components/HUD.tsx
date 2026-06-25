import { useState, useEffect, useRef } from 'react'
import { profile, projects, skills, experiences, education, certifications } from '../data/projects'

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
  fullstack: '#00ff88',
  frontend: '#00ff41',
  ai: '#88ff00',
  tool: '#ffcc00',
  backend: '#00ffcc',
}

const categoryLabels: Record<string, string> = {
  fullstack: 'FULLSTACK',
  frontend: 'FRONTEND',
  ai: 'AI / ML',
  tool: 'TOOL',
  backend: 'BACKEND',
}

const sections = ['hero', 'experience', 'projects', 'skills', 'education', 'contact'] as const
const sectionLabels: Record<string, string> = {
  hero: 'INÍCIO',
  experience: 'CARREIRA',
  projects: 'PROJETOS',
  skills: 'SKILLS',
  education: 'FORMAÇÃO',
  contact: 'CONTATO',
}

export default function HUD() {
  const title = useTypingEffect(profile.name.toUpperCase(), 80)
  const [showContent, setShowContent] = useState(false)
  const [activeSection, setActiveSection] = useState<string>('hero')
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const t = setTimeout(() => setShowContent(true), 1200)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    const handleScroll = () => {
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
      <div className="fixed top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-green-500/30 z-50" />
      <div className="fixed top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-green-500/30 z-50" />
      <div className="fixed bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-green-500/30 z-50" />
      <div className="fixed bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-green-500/30 z-50" />

      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-40 glass px-4 md:px-6 py-3 flex justify-between items-center">
        <div className="text-sm tracking-[4px] glow-text font-bold">R.A.S</div>
        <div className="flex gap-3 md:gap-5">
          {sections.map(s => (
            <button
              key={s}
              onClick={() => document.getElementById(s)?.scrollIntoView({ behavior: 'smooth' })}
              className={`text-[8px] md:text-[10px] uppercase tracking-[2px] md:tracking-[3px] transition-all cursor-pointer bg-transparent border-none ${activeSection === s ? 'text-green-400 glow-text' : 'text-green-100/60 hover:text-green-100/80'}`}
            >
              {sectionLabels[s]}
            </button>
          ))}
        </div>
      </nav>

      {/* ═══════════ HERO ═══════════ */}
      <section id="hero" className="min-h-screen flex flex-col justify-center items-center px-8 pt-16 pointer-events-none">
        <div className="text-center max-w-4xl w-full flex flex-col items-center">
          <img
            src={profile.avatar}
            alt={profile.name}
            className="w-28 h-28 rounded-full border-2 border-green-500/50 shadow-[0_0_30px_rgba(0,255,65,0.3)] mb-6"
          />
          <h1 className="text-5xl md:text-7xl font-black glow-text tracking-[8px]" style={{ fontFamily: "'Inter', sans-serif" }}>
            {title}<span className="animate-pulse">_</span>
          </h1>
          {showContent && (
            <>
              <p className="text-[10px] md:text-xs tracking-[4px] md:tracking-[6px] opacity-70 mt-3 animate-fade-in uppercase text-green-300">
                {profile.role}
              </p>
              <p className="text-[10px] tracking-[2px] opacity-30 mt-1 animate-fade-in" style={{ animationDelay: '0.3s' }}>
                {profile.location} · {profile.connections} conexões
              </p>
              <p className="text-xs text-green-200/50 mt-6 max-w-2xl mx-auto leading-relaxed animate-fade-in" style={{ animationDelay: '0.5s' }}>
                {profile.headline}
              </p>
              <div className="flex gap-3 justify-center mt-8 animate-fade-in pointer-events-auto flex-wrap" style={{ animationDelay: '1s' }}>
                <a href={profile.github} target="_blank" rel="noopener" className="glass px-5 py-2 rounded-lg text-[10px] tracking-[2px] hover:border-green-400/50 transition-all">GITHUB</a>
                <a href={profile.linkedin} target="_blank" rel="noopener" className="glass px-5 py-2 rounded-lg text-[10px] tracking-[2px] hover:border-green-400/50 transition-all">LINKEDIN</a>
                <a href={`mailto:${profile.email}`} className="glass px-5 py-2 rounded-lg text-[10px] tracking-[2px] hover:border-green-400/50 transition-all glow-text">CONTATO</a>
              </div>

              {/* Quick Stats */}
              <div className="flex gap-4 mt-10 animate-fade-in flex-wrap justify-center" style={{ animationDelay: '1.5s' }}>
                {[
                  { label: 'Experiência', value: '+5 anos' },
                  { label: 'Empresas', value: '5' },
                  { label: 'Repositórios', value: '57+' },
                  { label: 'Certificações', value: '75+' },
                ].map(s => (
                  <div key={s.label} className="glass rounded-lg px-4 py-2 text-center">
                    <div className="text-sm font-bold glow-text">{s.value}</div>
                    <div className="text-[8px] uppercase tracking-[2px] opacity-60 mt-0.5">{s.label}</div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* ═══════════ EXPERIENCE ═══════════ */}
      <section id="experience" className="px-6 md:px-16 py-24">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold glow-text tracking-[6px] mb-2">{'// EXPERIÊNCIA PROFISSIONAL'}</h2>
          <div className="w-20 h-[2px] bg-green-500/50 mb-12" />

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-[7px] md:left-[11px] top-0 bottom-0 w-[2px] bg-green-500/20" />

            <div className="flex flex-col gap-8">
              {experiences.map((exp, i) => (
                <div key={i} className="relative pl-8 md:pl-10">
                  {/* Timeline dot */}
                  <div className="absolute left-0 md:left-1 top-1 w-4 h-4 rounded-full border-2 border-green-500/60 bg-[#000008]"
                    style={{ boxShadow: '0 0 10px rgba(0,255,65,0.3)' }} />

                  <div className="glass rounded-xl p-5 pointer-events-auto">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1 mb-2">
                      <h3 className="text-sm font-bold text-white">{exp.role}</h3>
                      <span className="text-[9px] tracking-[2px] text-green-400/70">{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xs text-green-300/80 font-semibold">{exp.company}</span>
                      <span className="text-[8px] text-green-200/50">· {exp.location}</span>
                    </div>
                    <p className="text-[10px] text-green-100/60 leading-relaxed mb-3">{exp.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {exp.tech.map(t => (
                        <span key={t} className="text-[8px] px-2 py-0.5 rounded bg-green-900/30 text-green-300/60 tracking-wider">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ PROJECTS ═══════════ */}
      <section id="projects" className="px-6 md:px-16 py-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold glow-text tracking-[6px] mb-2">{'// PROJETOS DESTACADOS'}</h2>
          <div className="w-20 h-[2px] bg-green-500/50 mb-12" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {highlightedProjects.map((p, i) => (
              <div key={i} className="glass rounded-xl p-6 hover:border-green-400/40 transition-all duration-500 group pointer-events-auto">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-[9px] uppercase tracking-[2px] px-2 py-1 rounded-full font-bold"
                    style={{ color: categoryColors[p.category], border: `1px solid ${categoryColors[p.category]}40` }}>
                    {categoryLabels[p.category]}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-green-300 transition-colors">{p.title}</h3>
                <p className="text-[10px] text-green-100/60 leading-relaxed mb-4">{p.description}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {p.tech.map(t => (
                    <span key={t} className="text-[8px] px-2 py-0.5 rounded bg-green-900/30 text-green-300/70 tracking-wider">{t}</span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <a href={p.github} target="_blank" rel="noopener" className="text-[10px] tracking-[2px] text-green-200/50 hover:text-green-400 transition-colors">{'<CODE />'}</a>
                  {p.url && <a href={p.url} target="_blank" rel="noopener" className="text-[10px] tracking-[2px] text-green-200/50 hover:text-green-400 transition-colors">{'LIVE →'}</a>}
                </div>
              </div>
            ))}
          </div>

          <h2 className="text-lg font-bold text-green-200/70 tracking-[4px] mb-6">{'// OUTROS PROJETOS'}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {otherProjects.map((p, i) => (
              <a key={i} href={p.github} target="_blank" rel="noopener"
                className="glass rounded-lg p-4 hover:border-green-400/30 transition-all pointer-events-auto group">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-xs font-bold text-green-100/80 group-hover:text-green-300 transition-colors">{p.title}</h4>
                  <span className="text-[7px] uppercase tracking-wider px-1.5 py-0.5 rounded"
                    style={{ color: categoryColors[p.category], border: `1px solid ${categoryColors[p.category]}30` }}>
                    {categoryLabels[p.category]}
                  </span>
                </div>
                <p className="text-[9px] text-green-200/50 leading-relaxed">{p.description}</p>
                <div className="flex flex-wrap gap-1 mt-3">
                  {p.tech.slice(0, 3).map(t => (
                    <span key={t} className="text-[7px] px-1.5 py-0.5 rounded bg-green-900/30 text-green-200/50">{t}</span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ SKILLS ═══════════ */}
      <section id="skills" className="px-6 md:px-16 py-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold glow-text tracking-[6px] mb-2">{'// TECH STACK'}</h2>
          <div className="w-20 h-[2px] bg-green-500/50 mb-12" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            {(Object.entries(skills) as [string, string[]][]).map(([cat, items]) => {
              const color = cat === 'frontend' ? '#00c8ff' : cat === 'backend' ? '#00ffaa' : cat === 'cloud' ? '#ffaa00' : cat === 'tools' ? '#ff6b6b' : '#c084fc'
              return (
                <div key={cat} className="glass rounded-xl p-5 pointer-events-auto">
                  <h3 className="text-[10px] uppercase tracking-[3px] mb-4 font-bold" style={{ color }}>{cat}</h3>
                  <div className="flex flex-col gap-1.5">
                    {items.map(skill => (
                      <div key={skill} className="flex items-center gap-2">
                        <div className="w-1 h-1 rounded-full" style={{ background: color }} />
                        <span className="text-[10px] text-green-200/70">{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ═══════════ EDUCATION ═══════════ */}
      <section id="education" className="px-6 md:px-16 py-24">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold glow-text tracking-[6px] mb-2">{'// FORMAÇÃO & CERTIFICAÇÕES'}</h2>
          <div className="w-20 h-[2px] bg-green-500/50 mb-12" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            {education.map((ed, i) => (
              <div key={i} className="glass rounded-xl p-5 pointer-events-auto">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-green-500" style={{ boxShadow: '0 0 8px rgba(0,255,65,0.5)' }} />
                  <span className="text-[9px] tracking-[2px] text-green-400/70">{ed.period}</span>
                </div>
                <h3 className="text-sm font-bold text-white mb-1">{ed.institution}</h3>
                <p className="text-[10px] text-green-300/70 mb-2">{ed.degree}</p>
                {ed.description && <p className="text-[9px] text-green-200/50 leading-relaxed">{ed.description}</p>}
              </div>
            ))}
          </div>

          <h3 className="text-sm font-bold text-green-200/70 tracking-[3px] mb-4">CERTIFICAÇÕES</h3>
          <div className="flex flex-col gap-2">
            {certifications.map((cert, i) => (
              <div key={i} className="glass rounded-lg px-4 py-3 pointer-events-auto flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-green-400" style={{ boxShadow: '0 0 6px rgba(0,255,170,0.5)' }} />
                <span className="text-[10px] text-green-200/70">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ CONTACT ═══════════ */}
      <section id="contact" className="px-6 md:px-16 py-24 flex items-center min-h-[60vh]">
        <div className="max-w-4xl mx-auto text-center w-full">
          <h2 className="text-2xl font-bold glow-text tracking-[6px] mb-2">{'// CONTATO'}</h2>
          <div className="w-20 h-[2px] bg-green-500/50 mx-auto mb-8" />
          <p className="text-xs text-green-100/60 mb-10 max-w-xl mx-auto leading-relaxed">
            Disponível para projetos freelance, posições senior e colaborações em projetos inovadores.
          </p>
          <div className="flex gap-4 justify-center flex-wrap pointer-events-auto">
            <a href={`mailto:${profile.email}`} className="glass px-6 py-3 rounded-lg text-[10px] tracking-[2px] hover:border-green-400/50 transition-all glow-text">{profile.email}</a>
            <a href={profile.github} target="_blank" rel="noopener" className="glass px-6 py-3 rounded-lg text-[10px] tracking-[2px] hover:border-green-400/50 transition-all">GITHUB</a>
            <a href={profile.linkedin} target="_blank" rel="noopener" className="glass px-6 py-3 rounded-lg text-[10px] tracking-[2px] hover:border-green-400/50 transition-all">LINKEDIN</a>
          </div>
          <div className="mt-16 text-[9px] text-white/15 tracking-[4px]">
            BUILT WITH REACT THREE FIBER + CLAUDE CODE
          </div>
        </div>
      </section>
    </div>
  )
}
