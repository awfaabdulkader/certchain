import { useRef, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const STATS = [
  { value: 50000, suffix: '+', label: 'Certificates Issued', icon: '📜', color: '#3B82F6' },
  { value: 200, suffix: '+', label: 'Universities Onboarded', icon: '🏛️', color: '#8B5CF6' },
  { value: 0, suffix: '', label: 'Fraudulent Records', icon: '🛡️', color: '#22c55e' },
  { value: 2.3, suffix: 's', label: 'Avg Verification Time', icon: '⚡', color: '#f59e0b', isDecimal: true },
]

function StatItem({ stat, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="relative p-8 rounded-2xl text-center group overflow-hidden"
      style={{
        background: 'rgba(26,29,31,0.7)',
        border: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      {/* Hover glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
        style={{ background: `radial-gradient(ellipse at top, ${stat.color}10 0%, transparent 60%)` }} />

      {/* Top glow line */}
      <div className="absolute top-0 inset-x-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(90deg, transparent, ${stat.color}60, transparent)` }} />

      <div className="relative">
        <div className="text-3xl mb-3">{stat.icon}</div>
        <div
          className="stat-number text-5xl lg:text-6xl font-black tracking-tight mb-2"
          data-value={stat.value}
          data-suffix={stat.suffix}
          data-decimal={stat.isDecimal ? '1' : '0'}
          style={{ color: stat.color }}
        >
          {stat.isDecimal ? `2.3s` : `${stat.value.toLocaleString()}${stat.suffix}`}
        </div>
        <div className="text-muted text-sm font-medium">{stat.label}</div>
      </div>
    </motion.div>
  )
}

export default function Stats() {
  const headingRef = useRef(null)
  const sectionRef = useRef(null)
  const isInView = useInView(headingRef, { once: true, margin: '-80px' })

  useEffect(() => {
    if (!sectionRef.current) return

    const els = sectionRef.current.querySelectorAll('.stat-number[data-value]')
    const tweens = []

    els.forEach((el) => {
      const target = parseFloat(el.dataset.value)
      const suffix = el.dataset.suffix || ''
      const isDecimal = el.dataset.decimal === '1'

      if (target === 0) return // "0 Fraudulent Records" stays at 0

      const obj = { val: 0 }
      const tween = gsap.to(obj, {
        val: target,
        duration: 2.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
        onStart: () => {
          el.textContent = isDecimal ? `0.0${suffix}` : `0${suffix}`
        },
        onUpdate: () => {
          if (isDecimal) {
            el.textContent = obj.val.toFixed(1) + suffix
          } else {
            el.textContent = Math.round(obj.val).toLocaleString() + suffix
          }
        },
      })
      tweens.push(tween)
    })

    return () => tweens.forEach((t) => { t.scrollTrigger?.kill(); t.kill() })
  }, [])

  return (
    <section ref={sectionRef} className="stats-section py-24 lg:py-32 relative">
      {/* Background stripe */}
      <div className="absolute inset-x-0 inset-y-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0"
          style={{ background: 'linear-gradient(180deg, transparent 0%, rgba(59,130,246,0.04) 50%, transparent 100%)' }} />
      </div>

      <div className="section-container relative">
        <div ref={headingRef} className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="section-label mb-4"
          >
            <span className="w-4 h-px" style={{ background: '#3B82F6' }} />
            By the Numbers
            <span className="w-4 h-px" style={{ background: '#3B82F6' }} />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl md:text-5xl font-black tracking-tight text-primary"
          >
            Trusted at{' '}
            <span className="gradient-text">global scale</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {STATS.map((stat, i) => (
            <StatItem key={stat.label} stat={stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
