import { useState, useEffect } from 'react'

function useTypingEffect(text: string, speed = 50) {
  const [displayed, setDisplayed] = useState('')
  useEffect(() => {
    let i = 0
    setDisplayed('')
    const timer = setInterval(() => {
      if (i < text.length) {
        setDisplayed(text.slice(0, i + 1))
        i++
      } else {
        clearInterval(timer)
      }
    }, speed)
    return () => clearInterval(timer)
  }, [text, speed])
  return displayed
}

function StatBox({ label, value, delay }: { label: string; value: string; delay: number }) {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay)
    return () => clearTimeout(t)
  }, [delay])

  if (!visible) return null
  return (
    <div className="glass rounded-lg px-4 py-3 animate-slide-up" style={{ animationDelay: `${delay}ms` }}>
      <div className="text-[10px] uppercase tracking-[3px] opacity-50 mb-1">{label}</div>
      <div className="text-lg font-bold glow-text" style={{ fontFamily: 'monospace' }}>{value}</div>
    </div>
  )
}

export default function HUD() {
  const title = useTypingEffect('NEXUS PROTOCOL', 80)
  const subtitle = useTypingEffect('ADVANCED NEURAL INTERFACE SYSTEM', 30)
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setShowContent(true), 1500)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="fixed inset-0 z-10 pointer-events-none flex flex-col justify-between p-8">
      {/* Top */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-4xl md:text-6xl font-black glow-text tracking-[8px]" style={{ fontFamily: "'Segoe UI', sans-serif" }}>
            {title}<span className="animate-pulse">_</span>
          </h1>
          {showContent && (
            <p className="text-xs tracking-[6px] opacity-40 mt-2 animate-fade-in" style={{ animationDelay: '0.5s' }}>
              {subtitle}
            </p>
          )}
        </div>
        <div className="text-right opacity-30 text-xs tracking-widest" style={{ fontFamily: 'monospace' }}>
          <div>SYS.STATUS: ONLINE</div>
          <div>LAT: -23.5505</div>
          <div>LONG: -46.6333</div>
        </div>
      </div>

      {/* Bottom Stats */}
      {showContent && (
        <div className="flex gap-4 justify-center flex-wrap">
          <StatBox label="Neural Sync" value="98.7%" delay={2000} />
          <StatBox label="Quantum Core" value="ACTIVE" delay={2300} />
          <StatBox label="Data Flux" value="1.21 GW" delay={2600} />
          <StatBox label="Nodes" value="2,048" delay={2900} />
          <StatBox label="Latency" value="0.3ms" delay={3200} />
        </div>
      )}

      {/* Scan lines */}
      <div className="fixed inset-0 pointer-events-none z-20 opacity-[0.03]"
        style={{
          background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0, 200, 255, 0.1) 2px, rgba(0, 200, 255, 0.1) 4px)',
        }}
      />

      {/* Corner brackets */}
      <div className="fixed top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-cyan-500/30" />
      <div className="fixed top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-cyan-500/30" />
      <div className="fixed bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-cyan-500/30" />
      <div className="fixed bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-cyan-500/30" />
    </div>
  )
}
