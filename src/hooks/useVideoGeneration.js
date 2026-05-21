import { useState, useCallback, useRef } from 'react'
import { GoogleGenAI, Modality } from '@google/genai'
import { imageToVideo, imagesToVideo } from '../utils/kenBurns'
import { enhancePrompt } from '../utils/promptEnhancer'

const TIMEOUT_MS = 3 * 60 * 1000

function buildShotPrompts(basePrompt) {
  return [
    `${basePrompt}, close-up shot, intimate framing, detailed face and expression`,
    `${basePrompt}, wide establishing shot, full scene visible, epic scale`,
    `${basePrompt}, dramatic low angle, dynamic composition, powerful perspective`,
  ]
}

function b64ToBlob(b64, mimeType = 'image/png') {
  const binary = atob(b64)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i)
  return new Blob([bytes], { type: mimeType })
}

// Primary: Gemini 2.0 Flash image generation (free tier)
async function generateImageWithGemini(ai, prompt) {
  const response = await ai.models.generateContent({
    model: 'gemini-2.0-flash-preview-image-generation',
    contents: prompt,
    config: { responseModalities: [Modality.IMAGE] },
  })
  const part = response.candidates?.[0]?.content?.parts?.find(p => p.inlineData)
  if (!part?.inlineData?.data) throw new Error('No image in response')
  return b64ToBlob(part.inlineData.data, part.inlineData.mimeType || 'image/png')
}

// Fallback: Pollinations.ai (no key needed)
async function generateImageFallback(prompt, seed, signal) {
  const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=540&height=960&model=flux&nologo=true&seed=${seed}`
  const res = await fetch(url, { signal })
  if (!res.ok) throw new Error(`Pollinations failed: ${res.status}`)
  return res.blob()
}

export default function useVideoGeneration() {
  const [status, setStatus] = useState('idle')
  const [videoUrl, setVideoUrl] = useState(null)
  const [error, setError] = useState(null)
  const [enhancedPrompt, setEnhancedPrompt] = useState('')
  const abortRef = useRef(null)

  const generate = useCallback(async (userText, categoryId, styleId, geminiKey, mode = 'fast', durationSec = 8) => {
    setStatus('enhancing')
    setVideoUrl(null)
    setError(null)
    setEnhancedPrompt('')

    const controller = new AbortController()
    abortRef.current = controller
    const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS)

    try {
      // Step 1: Gemini Flash enhances + translates prompt
      const prompt = await enhancePrompt(userText, categoryId, styleId, geminiKey)
      setEnhancedPrompt(prompt)
      setStatus('loading')

      const ai = new GoogleGenAI({ apiKey: geminiKey })
      const seed = Math.floor(Math.random() * 2147483647)
      const durationMs = durationSec * 1000

      async function getImage(imagePrompt) {
        try {
          return await generateImageFallback(imagePrompt, seed, controller.signal)
        } catch {
          // Pollinations failed → try Gemini (requires billing)
          return generateImageWithGemini(ai, imagePrompt)
        }
      }

      let blob
      if (mode === 'fast') {
        const imageBlob = await getImage(prompt)
        blob = await imageToVideo(imageBlob, durationMs)
      } else {
        const shots = buildShotPrompts(prompt)
        const imageBlobs = await Promise.all(shots.map(getImage))
        blob = await imagesToVideo(imageBlobs, durationMs)
      }

      clearTimeout(timeoutId)
      setVideoUrl(URL.createObjectURL(blob))
      setStatus('done')

    } catch (err) {
      clearTimeout(timeoutId)
      if (err?.name === 'AbortError') {
        setError('Zyada time lag raha hai. Dobara try karo. ⏰')
      } else {
        const msg = err?.message || ''
        if (msg.includes('API_KEY') || msg.includes('401') || msg.includes('403')) {
          setError('Gemini API key galat hai. Settings mein sahi key daalo.')
        } else if (msg.includes('quota') || msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED')) {
          setError('Free limit aa gayi. Thodi der baad try karo. ☕')
        } else if (msg.includes('billing') || msg.includes('PERMISSION_DENIED')) {
          setError('Image generate nahi hui. Internet connection check karo aur dobara try karo.')
        } else {
          setError(`Error: ${msg.slice(0, 100) || 'Dobara try karo'}`)
        }
      }
      setStatus('error')
    }
  }, [])

  const cancel = useCallback(() => abortRef.current?.abort(), [])

  const reset = useCallback(() => {
    setStatus('idle')
    setEnhancedPrompt('')
    setVideoUrl((prev) => { if (prev) URL.revokeObjectURL(prev); return null })
    setError(null)
  }, [])

  return { status, videoUrl, error, enhancedPrompt, generate, reset, cancel }
}
