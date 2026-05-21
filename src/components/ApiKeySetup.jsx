import { useState } from 'react'
import { motion } from 'motion/react'

export default function ApiKeySetup({ onSave }) {
  const [key, setKey] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')

  function handleSave() {
    const trimmed = key.trim()
    if (trimmed.length < 20) {
      setError('Key bahut choti lag rahi hai. Dobara copy karo.')
      return
    }
    setError('')
    onSave(trimmed)
  }

  return (
    <div className="min-h-screen bg-app-gradient flex flex-col items-center justify-center px-5 py-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.5, type: 'spring' }}
            className="text-6xl mb-4"
          >
            🎬
          </motion.div>
          <h1 className="text-4xl font-extrabold text-white mb-2">AI Reel Banao</h1>
          <p className="text-white/60 text-lg">Bolo, Likho, Reel Banao!</p>
        </div>

        {/* Card */}
        <div className="glass rounded-3xl p-6 mb-6">
          <h2 className="text-white font-bold text-xl mb-5">
            🔑 Gemini API Key Chahiye
          </h2>

          <div className="space-y-3 mb-6">
            {[
              { num: '1', text: 'aistudio.google.com pe jao (free)' },
              { num: '2', text: '"Get API Key" → "Create API Key"' },
              { num: '3', text: 'Key copy karo aur yahan paste karo' },
            ].map((step) => (
              <div key={step.num} className="flex items-start gap-3">
                <span className="bg-orange-500 text-white font-bold rounded-full w-7 h-7 flex items-center justify-center text-sm shrink-0 mt-0.5">
                  {step.num}
                </span>
                <p className="text-white/80 text-base leading-snug">{step.text}</p>
              </div>
            ))}
          </div>

          <div className="flex gap-3 mb-6">
            <a
              href="https://aistudio.google.com/apikey"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary flex-1 rounded-xl"
              style={{ minHeight: '48px', fontSize: '14px' }}
            >
              🔗 AI Studio Kholo
            </a>
            <a
              href="https://www.youtube.com/results?search_query=gemini+api+key+kaise+banaye"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary flex-1 rounded-xl"
              style={{ minHeight: '48px', fontSize: '14px' }}
            >
              ▶️ YouTube Dekho
            </a>
          </div>

          <div className="relative mb-3">
            <input
              type={show ? 'text' : 'password'}
              value={key}
              onChange={(e) => { setKey(e.target.value); setError('') }}
              placeholder="AIza..."
              className="input-field pr-14"
              autoComplete="off"
              spellCheck={false}
            />
            <button
              onClick={() => setShow(!show)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 text-xl"
            >
              {show ? '🙈' : '👁️'}
            </button>
          </div>

          {error && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-red-400 text-sm mb-3 px-1"
            >
              ⚠️ {error}
            </motion.p>
          )}

          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={handleSave}
            className="btn-primary w-full"
          >
            Shuru Karo →
          </motion.button>
        </div>

        <p className="text-center text-white/40 text-sm">
          Key sirf aapke phone mein save hoti hai. Koi server nahi.
        </p>
      </motion.div>
    </div>
  )
}
