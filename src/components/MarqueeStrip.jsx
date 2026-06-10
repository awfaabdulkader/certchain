const UNIVERSITIES = [
  'MIT', 'Stanford University', 'Harvard University', 'Oxford University',
  'Cambridge University', 'ETH Zurich', 'Caltech', 'Imperial College London',
  'UC Berkeley', 'Princeton University', 'Yale University', 'Columbia University',
  'Cornell University', 'University of Chicago', 'Johns Hopkins', 'NUS Singapore',
  'TU Munich', 'University of Toronto', 'McGill University', 'Seoul National University',
]

function Item({ name }) {
  return (
    <div className="flex items-center gap-4 px-8 flex-shrink-0">
      <div className="w-1.5 h-1.5 rounded-full" style={{ background: 'rgba(59,130,246,0.5)' }} />
      <span className="text-sm font-medium whitespace-nowrap" style={{ color: '#8A8F98' }}>
        {name}
      </span>
    </div>
  )
}

export default function MarqueeStrip() {
  const items = [...UNIVERSITIES, ...UNIVERSITIES]

  return (
    <div
      className="relative w-full py-5 overflow-hidden"
      style={{
        borderTop: '1px solid rgba(255,255,255,0.05)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        background: 'rgba(26,29,31,0.5)',
      }}
    >
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to right, #121414, transparent)' }} />
      <div className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to left, #121414, transparent)' }} />

      {/* Track */}
      <div className="marquee-track">
        {items.map((name, i) => (
          <Item key={i} name={name} />
        ))}
      </div>
    </div>
  )
}
