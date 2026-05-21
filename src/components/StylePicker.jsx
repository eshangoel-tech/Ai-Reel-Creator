import { motion } from 'motion/react'

const STYLES = [
  { id: 'cinematic',    emoji: '🎬', label: 'Cinematic' },
  { id: 'golden_hour',  emoji: '🌅', label: 'Golden Hour' },
  { id: 'dramatic',     emoji: '🎭', label: 'Dramatic' },
  { id: 'peaceful',     emoji: '🕊️', label: 'Shant / Peaceful' },
  { id: 'energetic',    emoji: '⚡', label: 'Energetic' },
]

export default function StylePicker({ selected, onSelect }) {
  return (
    <div>
      <h2 className="text-white font-bold text-xl mb-1">Mood / Style Chuniye</h2>
      <p className="text-white/50 text-base mb-4">Video kaisi dikhni chahiye? (optional)</p>
      <div className="flex flex-wrap gap-2">
        {STYLES.map((style, i) => {
          const isSelected = selected === style.id
          return (
            <motion.button
              key={style.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              whileTap={{ scale: 0.93 }}
              onClick={() => onSelect(isSelected ? null : style.id)}
              className={`
                px-4 py-3 rounded-2xl font-semibold text-sm flex items-center gap-2 transition-all duration-200
                ${isSelected
                  ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-lg shadow-orange-500/30'
                  : 'glass text-white/70 hover:text-white'}
              `}
            >
              <span>{style.emoji}</span>
              <span>{style.label}</span>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
