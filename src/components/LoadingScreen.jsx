import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'

const FAST_MESSAGES = [
  { text: 'Image ban rahi hai...', emoji: '🖼️' },
  { text: 'Animation add ho raha hai...', emoji: '✨' },
  { text: 'Almost done!', emoji: '🎉' },
]

const PRO_MESSAGES = [
  { text: 'AI soch raha hai...', emoji: '🤔' },
  { text: 'Video frames ban rahe hain...', emoji: '🎬' },
  { text: 'Thoda aur wait karo...', emoji: '✨' },
  { text: 'Rang bhar rahe hain...', emoji: '🎨' },
  { text: 'Almost ready!', emoji: '🎉' },
]

export default function LoadingScreen({ userPrompt, enhancedPrompt, onCancel, mode = 'fast', isEnhancing = false }) {
  const [msgIndex, setMsgIndex] = useState(0)
  const [seconds, setSeconds] = useState(0)

  const MESSAGES = mode === 'fast' ? FAST_MESSAGES : PRO_MESSAGES

  useEffect(() => {
    if (isEnhancing) return
    const msgTimer = setInterval(() => setMsgIndex((i) => (i + 1) % MESSAGES.length), mode === 'fast' ? 2000 : 3000)
    const secTimer = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => { clearInterval(msgTimer); clearInterval(secTimer) }
  }, [mode, isEnhancing])

  const msg = isEnhancing
    ? { text: 'Aapka prompt samajh rahe hain...', emoji: '🧠' }
    : (MESSAGES[msgIndex] || MESSAGES[0])

  return (
    <div className="min-h-screen bg-app-gradient flex flex-col items-center justify-center px-6 text-center">

      {/* Spinner */}
      <div className="relative mb-10">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="absolute rounded-full border border-orange-500/30"
            style={{ width: 120 + i * 50, height: 120 + i * 50, top: -(i * 25), left: -(i * 25) }}
            animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 2, delay: i * 0.4, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          className="w-[120px] h-[120px] rounded-full border-4 border-transparent border-t-orange-500 border-r-pink-500"
        />
        <div className="absolute inset-0 flex items-center justify-center text-4xl">
          {isEnhancing ? '🧠' : '🎬'}
        </div>
      </div>

      {/* Status message */}
      <AnimatePresence mode="wait">
        <motion.div
          key={isEnhancing ? 'enhancing' : msgIndex}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4 }}
          className="mb-3"
        >
          <span className="text-4xl">{msg.emoji}</span>
          <p className="text-white font-bold text-2xl mt-2">{msg.text}</p>
        </motion.div>
      </AnimatePresence>

      {/* Steps indicator */}
      <div className="flex items-center gap-2 mt-4 mb-4">
        <div className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full transition-all ${!isEnhancing ? 'bg-orange-500/20 text-orange-300' : 'bg-white/10 text-white/40'}`}>
          <span>{!isEnhancing ? '✓' : '1'}</span> Prompt enhance
        </div>
        <div className="w-4 h-px bg-white/20" />
        <div className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full transition-all ${!isEnhancing ? 'bg-orange-500 text-white' : 'bg-white/10 text-white/30'}`}>
          <span>2</span> {mode === 'fast' ? 'Image banao' : 'Video banao'}
        </div>
      </div>

      {!isEnhancing && (
        <p className="text-white/40 text-sm">
          {mode === 'fast'
            ? `Fast mode • ${seconds}s`
            : seconds < 60
              ? `Pro mode • ${seconds}s (1-3 min)`
              : `${Math.floor(seconds / 60)}m ${seconds % 60}s... almost there!`}
        </p>
      )}

      {/* Progress bar */}
      {!isEnhancing && (
        <div className="w-full max-w-xs mt-4 bg-white/10 rounded-full h-1.5">
          <motion.div
            className="h-1.5 rounded-full bg-gradient-to-r from-orange-500 to-pink-500"
            style={{ width: `${Math.min(seconds / (mode === 'fast' ? 20 : 180) * 100, 90)}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      )}

      {/* Show what the AI understood */}
      <AnimatePresence>
        {enhancedPrompt && !isEnhancing && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 glass rounded-2xl px-5 py-4 max-w-sm text-left"
          >
            <p className="text-white/40 text-xs mb-1">Aapne kaha:</p>
            <p className="text-white/60 text-sm mb-3 italic">"{userPrompt}"</p>
            <p className="text-orange-400 text-xs mb-1">AI ne samjha:</p>
            <p className="text-white/70 text-xs line-clamp-3 leading-relaxed">{enhancedPrompt}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cancel */}
      {!isEnhancing && seconds > 20 && onCancel && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={onCancel}
          className="mt-6 text-white/30 text-sm underline underline-offset-2"
        >
          Cancel karein
        </motion.button>
      )}
    </div>
  )
}
