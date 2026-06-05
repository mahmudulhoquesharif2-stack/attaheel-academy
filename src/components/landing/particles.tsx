'use client'

export function Particles() {
  const particles = [
    { left: '12%', top: '18%', duration: '26s', delay: '0s' },
    { left: '74%', top: '27%', duration: '30s', delay: '-8s' },
    { left: '49%', top: '13%', duration: '22s', delay: '-14s' },
    { left: '86%', top: '70%', duration: '28s', delay: '-4s' },
    { left: '19%', top: '76%', duration: '25s', delay: '-11s' },
  ]

  return (
    <>
      <div className="aurora-mint" aria-hidden="true" />
      <div className="aurora-gold" aria-hidden="true" />
      {particles.map((p, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="fixed z-[-2] w-[3px] h-[3px] rounded-full bg-white/[0.42] pointer-events-none"
          style={{
            left: p.left,
            top: p.top,
            animation: `floatParticle ${p.duration} ease-in-out infinite`,
            animationDelay: p.delay,
            boxShadow: '0 0 18px rgba(0, 230, 166, 0.34)',
          }}
        />
      ))}
    </>
  )
}
