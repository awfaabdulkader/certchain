import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const NODES = [
  { id: 0, x: 15, y: 20, size: 6, delay: 0 },
  { id: 1, x: 35, y: 8, size: 4, delay: 0.8 },
  { id: 2, x: 60, y: 15, size: 5, delay: 1.6 },
  { id: 3, x: 82, y: 25, size: 7, delay: 0.4 },
  { id: 4, x: 92, y: 55, size: 4, delay: 2.0 },
  { id: 5, x: 78, y: 78, size: 6, delay: 1.2 },
  { id: 6, x: 55, y: 88, size: 4, delay: 0.6 },
  { id: 7, x: 25, y: 80, size: 5, delay: 1.8 },
  { id: 8, x: 8, y: 55, size: 4, delay: 2.4 },
  { id: 9, x: 45, y: 48, size: 8, delay: 0.2 },
  { id: 10, x: 68, y: 42, size: 5, delay: 1.4 },
  { id: 11, x: 30, y: 40, size: 4, delay: 0.9 },
  { id: 12, x: 18, y: 65, size: 3, delay: 2.1 },
  { id: 13, x: 72, y: 62, size: 4, delay: 0.7 },
  { id: 14, x: 50, y: 25, size: 3, delay: 1.5 },
]

const EDGES = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 0],
  [9, 10], [9, 11], [9, 14], [10, 3], [10, 13], [11, 0], [11, 7], [12, 7],
  [12, 8], [13, 5], [14, 1], [14, 2], [6, 13], [1, 9], [4, 13],
]

function getNodePos(node, w, h) {
  return { x: (node.x / 100) * w, y: (node.y / 100) * h }
}

export default function BlockchainNodes({ className = '' }) {
  const svgRef = useRef(null)

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      <svg
        ref={svgRef}
        className="w-full h-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="nodeGradBlue" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#60A5FA" stopOpacity="1" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.6" />
          </radialGradient>
          <radialGradient id="nodeGradPurple" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#A78BFA" stopOpacity="1" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.6" />
          </radialGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="0.5" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="glowStrong">
            <feGaussianBlur stdDeviation="1.2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Edges */}
        {EDGES.map(([a, b], i) => {
          const nodeA = NODES[a]
          const nodeB = NODES[b]
          const isBlue = i % 3 !== 2
          return (
            <motion.line
              key={`edge-${i}`}
              x1={nodeA.x}
              y1={nodeA.y}
              x2={nodeB.x}
              y2={nodeB.y}
              stroke={isBlue ? '#3B82F6' : '#8B5CF6'}
              strokeWidth="0.15"
              strokeOpacity="0"
              initial={{ strokeOpacity: 0 }}
              animate={{ strokeOpacity: [0, 0.25, 0.12, 0.25, 0] }}
              transition={{
                duration: 4 + (i % 3),
                delay: (i * 0.18) % 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          )
        })}

        {/* Nodes */}
        {NODES.map((node, i) => {
          const isBlue = i % 3 !== 2
          const isPrimary = node.id === 9 || node.id === 3
          return (
            <g key={node.id}>
              {/* Outer ripple */}
              <motion.circle
                cx={node.x}
                cy={node.y}
                r={node.size * 0.8}
                fill="none"
                stroke={isBlue ? '#3B82F6' : '#8B5CF6'}
                strokeWidth="0.2"
                initial={{ r: node.size * 0.5, opacity: 0.6 }}
                animate={{ r: node.size * 2.5, opacity: 0 }}
                transition={{
                  duration: 3 + node.delay,
                  delay: node.delay,
                  repeat: Infinity,
                  ease: 'easeOut',
                  repeatDelay: 1,
                }}
              />
              {/* Node body */}
              <motion.circle
                cx={node.x}
                cy={node.y}
                r={node.size * 0.45}
                fill={isBlue ? 'url(#nodeGradBlue)' : 'url(#nodeGradPurple)'}
                filter={isPrimary ? 'url(#glowStrong)' : 'url(#glow)'}
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: [0.5, 0.9, 0.6, 1, 0.7],
                  cy: [node.y, node.y - 1.5, node.y + 0.8, node.y - 0.5, node.y],
                }}
                transition={{
                  duration: 4 + node.delay,
                  delay: node.delay * 0.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  opacity: { duration: 0.8, delay: node.delay * 0.3 },
                  scale: { duration: 0.6, delay: node.delay * 0.3 },
                }}
              />
              {/* Inner bright dot */}
              <motion.circle
                cx={node.x}
                cy={node.y}
                r={node.size * 0.15}
                fill="white"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0.4, 1, 0.6, 1, 0.4] }}
                transition={{
                  duration: 3,
                  delay: node.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            </g>
          )
        })}
      </svg>
    </div>
  )
}
