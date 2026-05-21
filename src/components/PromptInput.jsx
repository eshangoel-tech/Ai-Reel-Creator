import { motion, AnimatePresence } from 'motion/react'
import useSpeechInput from '../hooks/useSpeechInput'

export default function PromptInput({ value, onChange, category }) {
  const { listening, supported, start, stop } = useSpeechInput((text) => {
    onChange(value ? value + ' ' + text : text)
  })

  const placeholder = category?.hint || 'Describe your reel... ya mic pe bolo 🎤'

  return (
    <div>
      <h2 className="text-white font-bold text-xl mb-1">Describe Karo</h2>
      <p className="text-white/50 text-base mb-4">
        Hindi ya English — kuch bhi bolo ya likho 🎤
      </p>

      <div className="relative">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={4}
          className="input-field resize-none pr-16 leading-relaxed"
          style={{ minHeight: '120px', fontSize: '17px' }}
        />

        <div className="absolute bottom-3 right-3">
          {supported ? (
            <motion.button
              onClick={listening ? stop : start}
              whileTap={{ scale: 0.9 }}
              className={`w-12 h-12 rounded-full flex items-center justify-center text-xl transition-all duration-200 ${
                listening
                  ? 'bg-red-500 shadow-lg shadow-red-500/50'
                  : 'bg-orange-500/20 hover:bg-orange-500/40'
              }`}
            >
              <AnimatePresence mode="wait">
                {listening ? (
                  <motion.span
                    key="stop"
                    initial={{ scale: 0 }}
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 1 }}
                  >
                    ⏹️
                  </motion.span>
                ) : (
                  <motion.span key="mic" initial={{ scale: 0 }} animate={{ scale: 1 }}>
                    🎤
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          ) : (
            <div className="w-12 h-12 rounded-full flex items-center justify-center text-white/20 text-xl">🎤</div>
          )}
        </div>
      </div>

      {listening && (
        <motion.div
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 mt-3 text-red-400 text-sm"
        >
          <span className="w-2 h-2 bg-red-400 rounded-full animate-pulse" />
          Bol rahe ho... (Hindi ya English dono chalega)
        </motion.div>
      )}

      {!supported && (
        <p className="text-white/30 text-xs mt-2">Mic ke liye Chrome browser use karo</p>
      )}
    </div>
  )
}
