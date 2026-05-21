import { motion } from 'motion/react'

export default function ModeToggle({ mode, onChange }) {
  return (
    <div className="glass rounded-2xl p-1 flex gap-1 mb-7">
      {[
        { id: 'fast', emoji: '⚡', label: 'Fast', sub: '~30 sec' },
        { id: 'pro',  emoji: '✨', label: 'Pro',  sub: '~45 sec' },
      ].map((opt) => {
        const active = mode === opt.id
        return (
          <motion.button
            key={opt.id}
            whileTap={{ scale: 0.97 }}
            onClick={() => onChange(opt.id)}
            className={`
              flex-1 py-3 rounded-xl flex flex-col items-center gap-0.5 transition-all duration-200
              ${active ? 'bg-gradient-to-br from-orange-500 to-pink-500 shadow-lg' : 'hover:bg-white/5'}
            `}
          >
            <span className="text-xl">{opt.emoji}</span>
            <span className={`font-bold text-sm ${active ? 'text-white' : 'text-white/60'}`}>
              {opt.label}
            </span>
            <span className={`text-xs ${active ? 'text-white/80' : 'text-white/30'}`}>
              {opt.sub}
            </span>
          </motion.button>
        )
      })}
    </div>
  )
}
