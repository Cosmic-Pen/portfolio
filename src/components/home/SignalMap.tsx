"use client";

import { motion } from "framer-motion";

const hub = { x: 160, y: 120 };

const nodes = [
  { id: "ot", label: "INDUSTRIAL OT", x: 72, y: 48 },
  { id: "fiveg", label: "5G CORE", x: 248, y: 48 },
  { id: "wifi", label: "WIDS / WIPS", x: 72, y: 192 },
  { id: "iot", label: "IoT SYSTEMS", x: 248, y: 192 },
] as const;

function Packet({
  from,
  to,
  delay,
}: {
  from: (typeof nodes)[number];
  to: typeof hub;
  delay: number;
}) {
  return (
    <motion.circle
      r="2.2"
      fill="var(--accent-cyan)"
      initial={{ opacity: 0 }}
      animate={{
        cx: [from.x, to.x],
        cy: [from.y, to.y],
        opacity: [0, 1, 1, 0],
      }}
      transition={{
        duration: 1.8,
        delay,
        repeat: Infinity,
        repeatDelay: 2.8,
        ease: "easeInOut",
      }}
    />
  );
}

export function SignalMap() {
  return (
    <div className="relative w-full max-w-xs" aria-hidden>
      <svg viewBox="0 0 320 240" className="h-auto w-full">
        {nodes.map((node, index) => (
          <motion.line
            key={`edge-${node.id}`}
            x1={node.x}
            y1={node.y}
            x2={hub.x}
            y2={hub.y}
            stroke="var(--border)"
            strokeWidth="1"
            strokeDasharray="5 6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: index * 0.15, duration: 0.6 }}
          />
        ))}

        {nodes.map((node, index) => (
          <Packet
            key={`packet-${node.id}`}
            from={node}
            to={hub}
            delay={index * 0.7}
          />
        ))}

        <motion.circle
          cx={hub.x}
          cy={hub.y}
          r="36"
          fill="none"
          stroke="var(--accent-cyan)"
          strokeWidth="1"
          initial={{ opacity: 0.35, scale: 0.9 }}
          animate={{ opacity: 0, scale: 1.3 }}
          transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 1.2 }}
          style={{ transformOrigin: `${hub.x}px ${hub.y}px` }}
        />
        <circle
          cx={hub.x}
          cy={hub.y}
          r="27"
          fill="var(--bg-elevated)"
          stroke="var(--accent-cyan)"
          strokeOpacity="0.65"
          strokeWidth="1.2"
        />
        <text
          x={hub.x}
          y={hub.y - 2}
          textAnchor="middle"
          fontSize="8"
          fill="var(--text-primary)"
          fontFamily="monospace"
          letterSpacing="0.8"
        >
          CONNECTED
        </text>
        <text
          x={hub.x}
          y={hub.y + 10}
          textAnchor="middle"
          fontSize="8"
          fill="var(--accent-cyan)"
          fontFamily="monospace"
          letterSpacing="1.2"
        >
          SYSTEMS
        </text>

        {nodes.map((node, index) => (
          <g key={node.id}>
            <motion.circle
              cx={node.x}
              cy={node.y}
              r="12"
              fill="none"
              stroke="var(--accent-cyan)"
              strokeWidth="0.8"
              initial={{ opacity: 0.55, scale: 1 }}
              animate={{ opacity: 0, scale: 1.9 }}
              transition={{
                delay: index * 0.5,
                duration: 1.8,
                repeat: Infinity,
                repeatDelay: 2.2,
              }}
              style={{ transformOrigin: `${node.x}px ${node.y}px` }}
            />
            <circle
              cx={node.x}
              cy={node.y}
              r="7"
              fill="var(--bg-elevated)"
              stroke="var(--accent-cyan)"
              strokeWidth="1.5"
            />
            <text
              x={node.x}
              y={node.y + 24}
              textAnchor="middle"
              fontSize="8"
              fill="var(--text-muted)"
              fontFamily="monospace"
              letterSpacing="0.5"
            >
              {node.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
