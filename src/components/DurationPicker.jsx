import { motion } from 'motion/react'

const OPTIONS = [
  { value: 8,  label: '8s',  sub: 'Short' },
  { value: 10, label: '10s', sub: 'Medium' },
  { value: 15, label: '15s', sub: 'Long' },
]

export default function DurationPicker({ value, onChange }) {
  return (
    <div className="mb-7">
      <p className="text-white/50 text-sm mb-3">⏱️ Video kitni lambi ho?</p>
      <div className="flex gap-2">
        {OPTIONS.map((opt) => {
          const active = value === opt.value
          return (
            <motion.button
              key={opt.value}
              whileTap={{ scale: 0.95 }}
              onClick={() => onChange(opt.value)}
              className={`
                flex-1 py-3 rounded-2xl flex flex-col items-center gap-0.5 transition-all duration-200
                ${active
                  ? 'bg-gradient-to-br from-orange-500 to-pink-500 shadow-lg shadow-orange-500/30'
                  : 'glass hover:bg-white/10'}
              `}
            >
              <span className={`font-extrabold text-lg ${active ? 'text-white' : 'text-white/70'}`}>
                {opt.label}
              </span>
              <span className={`text-xs ${active ? 'text-white/80' : 'text-white/30'}`}>
                {opt.sub}
              </span>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
