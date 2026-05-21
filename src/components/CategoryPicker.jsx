import { motion } from 'motion/react'

const CATEGORIES = [
  { id: 'devotional', emoji: '🙏', label: 'Pooja / Bhakti', hint: 'Jaise: Ganga ghat pe diya jalate hue' },
  { id: 'nature',     emoji: '🌿', label: 'Prakriti / Garden', hint: 'Jaise: Subah ki ros se bhari ghass' },
  { id: 'cooking',    emoji: '🍳', label: 'Khana / Recipe', hint: 'Jaise: Dal makhani banate hue' },
  { id: 'travel',     emoji: '🏙️', label: 'Safar / Shehar', hint: 'Jaise: Jaipur ke rang biraange bazaar' },
  { id: 'family',     emoji: '👨‍👩‍👧', label: 'Parivar / Yaadein', hint: 'Jaise: Bacche khel rahe hain garden mein' },
  { id: 'motivational', emoji: '✨', label: 'Hausla / Motivation', hint: 'Jaise: Suraj ug raha hai nayi subah ki tarah' },
  { id: 'music',      emoji: '🎶', label: 'Sangeet / Dance', hint: 'Jaise: Classical dance performance' },
  { id: 'art',        emoji: '🎨', label: 'Kala / Creative', hint: 'Jaise: Rang birange phoolon ki painting' },
]

export default function CategoryPicker({ selected, onSelect }) {
  return (
    <div>
      <h2 className="text-white font-bold text-xl mb-1">Kaunsi Reel Banana Hai?</h2>
      <p className="text-white/50 text-base mb-5">Ek category chuniye 👇</p>
      <div className="grid grid-cols-2 gap-3">
        {CATEGORIES.map((cat, i) => {
          const isSelected = selected === cat.id
          return (
            <motion.button
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.3 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onSelect(cat)}
              className={`
                relative rounded-2xl p-4 text-left transition-all duration-200
                ${isSelected
                  ? 'bg-gradient-to-br from-orange-500/30 to-pink-500/20 glow-border'
                  : 'glass hover:bg-white/10'}
              `}
            >
              <div className="text-3xl mb-2">{cat.emoji}</div>
              <div className="text-white font-semibold text-sm leading-tight">{cat.label}</div>
              {isSelected && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-2 right-2 bg-orange-500 rounded-full w-5 h-5 flex items-center justify-center text-xs"
                >
                  ✓
                </motion.div>
              )}
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
