import { useRef } from 'react'
import { motion } from 'motion/react'

export default function VideoResult({ videoUrl, onNew }) {
  const videoRef = useRef(null)

  function handleDownload() {
    const a = document.createElement('a')
    a.href = videoUrl
    a.download = `reel-${Date.now()}.mp4`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
  }

  return (
    <div className="min-h-screen bg-app-gradient flex flex-col items-center justify-center px-5 py-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, type: 'spring', bounce: 0.3 }}
        className="w-full max-w-sm"
      >
        {/* Header */}
        <div className="text-center mb-6">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="text-5xl mb-3"
          >
            🎉
          </motion.div>
          <h2 className="text-white font-extrabold text-3xl">Reel Ready Hai!</h2>
          <p className="text-white/50 mt-1">Download karo aur share karo 🚀</p>
        </div>

        {/* Video Player */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="rounded-3xl overflow-hidden mb-6 glow-border"
          style={{ boxShadow: '0 0 40px rgba(249,115,22,0.2)' }}
        >
          <video
            ref={videoRef}
            src={videoUrl}
            autoPlay
            loop
            muted
            playsInline
            controls
            className="w-full"
            style={{ maxHeight: '60vh', objectFit: 'contain', background: '#000' }}
          />
        </motion.div>

        {/* Buttons */}
        <div className="flex flex-col gap-3">
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleDownload}
            className="btn-primary w-full text-lg"
          >
            ⬇️ Download Karo
          </motion.button>

          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            whileTap={{ scale: 0.97 }}
            onClick={onNew}
            className="btn-secondary w-full"
          >
            🔄 Naya Banao
          </motion.button>
        </div>

        {/* Tip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-5 glass rounded-2xl px-4 py-3 text-center"
        >
          <p className="text-white/60 text-sm">
            🎵 Music add karne ke liye <span className="text-orange-400 font-semibold">CapCut</span> use karo!
          </p>
        </motion.div>
      </motion.div>
    </div>
  )
}
