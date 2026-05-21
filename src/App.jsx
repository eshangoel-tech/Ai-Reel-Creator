import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'

import ApiKeySetup from './components/ApiKeySetup'
import CategoryPicker from './components/CategoryPicker'
import PromptInput from './components/PromptInput'
import StylePicker from './components/StylePicker'
import ModeToggle from './components/ModeToggle'
import DurationPicker from './components/DurationPicker'
import LoadingScreen from './components/LoadingScreen'
import VideoResult from './components/VideoResult'
import useVideoGeneration from './hooks/useVideoGeneration'

const STORAGE_KEY = 'gemini_key'

function SettingsButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="fixed top-4 right-4 z-50 w-11 h-11 glass rounded-full flex items-center justify-center text-xl transition-all active:scale-90"
    >
      ⚙️
    </button>
  )
}

export default function App() {
  const [token, setToken] = useState(() => localStorage.getItem(STORAGE_KEY) || '')
  const [showSetup, setShowSetup] = useState(() => !localStorage.getItem(STORAGE_KEY))
  const [category, setCategory] = useState(null)
  const [prompt, setPrompt] = useState('')
  const [style, setStyle] = useState(null)
  const [mode, setMode] = useState('fast')
  const [duration, setDuration] = useState(8)
  const [finalPrompt, setFinalPrompt] = useState('')

  const { status, videoUrl, error, enhancedPrompt, generate, reset, cancel } = useVideoGeneration()

  useEffect(() => {
    if (error) window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [error])

  function handleSaveToken(t) {
    localStorage.setItem(STORAGE_KEY, t)
    setToken(t)
    setShowSetup(false)
  }

  function handleCategorySelect(cat) {
    setCategory(cat)
    setPrompt('')
  }

  async function handleGenerate() {
    if (!category || !prompt.trim()) return
    setFinalPrompt(prompt.trim())
    await generate(prompt.trim(), category.id, style, token, mode, duration)
  }

  function handleNew() {
    reset()
    setPrompt('')
    setFinalPrompt('')
  }

  if (showSetup) return <ApiKeySetup onSave={handleSaveToken} />

  if (status === 'enhancing' || status === 'loading') {
    return (
      <LoadingScreen
        userPrompt={finalPrompt}
        enhancedPrompt={enhancedPrompt}
        mode={mode}
        isEnhancing={status === 'enhancing'}
        onCancel={() => { cancel(); reset() }}
      />
    )
  }

  if (status === 'done' && videoUrl) {
    return (
      <>
        <SettingsButton onClick={() => setShowSetup(true)} />
        <VideoResult videoUrl={videoUrl} onNew={handleNew} />
      </>
    )
  }

  if (status === 'error') {
    return (
      <div className="min-h-screen bg-app-gradient flex flex-col items-center justify-center px-6 text-center">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-sm">
          <div className="text-6xl mb-4">😔</div>
          <h2 className="text-white font-extrabold text-2xl mb-3">Kuch Gadbad Ho Gayi</h2>
          <div className="glass rounded-2xl px-5 py-4 mb-6 text-left">
            <p className="text-red-300 text-sm leading-relaxed">⚠️ {error}</p>
          </div>
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={() => { reset(); }}
            className="btn-primary w-full mb-3"
          >
            🔄 Dobara Try Karo
          </motion.button>
          <button onClick={() => setShowSetup(true)} className="text-white/40 text-sm underline">
            Token badlein ⚙️
          </button>
        </motion.div>
      </div>
    )
  }

  const readyToGenerate = category && prompt.trim().length > 3

  return (
    <div className="min-h-screen bg-app-gradient">
      <SettingsButton onClick={() => setShowSetup(true)} />

      <div className="px-5 pt-12 pb-36 max-w-lg mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6 pt-2"
        >
          <h1 className="text-3xl font-extrabold text-white">🎬 AI Reel Banao</h1>
          <p className="text-white/50 mt-1">Bolo, Likho, Reel Banao!</p>
        </motion.div>

        {/* Error banner */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-red-500/20 border border-red-500/40 rounded-2xl px-4 py-3 mb-5 text-red-300 text-sm"
            >
              ⚠️ {error}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Fast / Pro Toggle */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
          <ModeToggle mode={mode} onChange={setMode} />
        </motion.div>

        {/* Duration Picker */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}>
          <DurationPicker value={duration} onChange={setDuration} />
        </motion.div>

        {/* Step 1 — Category */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-8">
          <CategoryPicker selected={category?.id} onSelect={handleCategorySelect} />
        </motion.div>

        {/* Step 2 — Prompt */}
        <AnimatePresence>
          {category && (
            <motion.div
              key="prompt"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-8"
            >
              <PromptInput value={prompt} onChange={setPrompt} category={category} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Step 3 — Style */}
        <AnimatePresence>
          {readyToGenerate && (
            <motion.div
              key="style"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-10"
            >
              <StylePicker selected={style} onSelect={setStyle} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Floating Generate Button */}
      <AnimatePresence>
        {readyToGenerate && (
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 60 }}
            className="fixed bottom-0 left-0 right-0 px-5 pb-8 pt-4"
            style={{ background: 'linear-gradient(to top, #1a0533 60%, transparent)' }}
          >
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={handleGenerate}
              className="btn-primary w-full max-w-lg mx-auto text-xl"
              style={{ minHeight: '64px', boxShadow: '0 0 30px rgba(249,115,22,0.4)' }}
            >
              {mode === 'fast' ? '⚡ Fast Reel Banao!' : '✨ Pro Reel Banao!'}
            </motion.button>
            <p className="text-center text-white/30 text-xs mt-2">
              {mode === 'fast'
                ? `Fast • ${duration}s video • ~30 sec wait`
                : `Pro • ${duration}s video (3 shots) • ~90 sec wait`}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
