import { GoogleGenAI } from '@google/genai'

const STYLE_QUALITY = {
  cinematic:   'cinematic 4K, dramatic lighting, film color grade, shallow depth of field',
  golden_hour: 'golden hour warm sunlight, lens flare, magical warm glow',
  dramatic:    'high contrast, deep shadows, intense dramatic atmosphere',
  peaceful:    'soft diffused light, serene, calm gentle colors',
  energetic:   'dynamic powerful composition, vibrant saturated colors, epic energy',
}

const CATEGORY_ATMOSPHERE = {
  devotional:   'epic divine Hindu mythology, golden celestial light rays, sacred spiritual atmosphere',
  nature:       'lush natural light, peaceful outdoors, beautiful landscape',
  cooking:      'warm kitchen light, steam rising, close-up food photography, colorful',
  travel:       'golden hour, wide cinematic shot, vibrant location, stunning scenery',
  family:       'warm soft light, candid emotional moment, gentle bokeh background',
  motivational: 'epic sunrise, bold warm colors, inspiring powerful atmosphere',
  music:        'colorful stage lighting, dynamic performance energy',
  art:          'vibrant artistic composition, rich colors, creative visual',
}

const SYSTEM_PROMPT = `You are an expert at writing prompts for AI image generation.
Convert the user's description (may be in Hindi, Hinglish, or English) into a detailed English image generation prompt.

STRICT RULES:
- Translate everything to English
- PRESERVE the exact subject and action — if they say someone is flying, emphasize flying
- For Hindu deities: describe their correct appearance (Hanuman = orange monkey deity with mace and tail; Krishna = blue skin with flute; Shiva = matted hair trident third eye etc.)
- Add visual details: lighting, atmosphere, camera angle, epic composition
- Add quality: "highly detailed, cinematic 4K, dramatic lighting, masterpiece"
- Keep it under 100 words
- Return ONLY the prompt, nothing else`

export async function enhancePrompt(userText, categoryId, styleId, geminiKey) {
  const atm = CATEGORY_ATMOSPHERE[categoryId] || 'highly detailed, cinematic quality'
  const quality = STYLE_QUALITY[styleId] || STYLE_QUALITY.cinematic

  try {
    const ai = new GoogleGenAI({ apiKey: geminiKey })
    const response = await ai.models.generateContent({
      model: 'gemini-2.0-flash',
      contents: `${SYSTEM_PROMPT}\n\nUser description: "${userText}"\nCategory: ${categoryId} — ${atm}\nStyle: ${quality}\n\nWrite the image generation prompt:`,
    })
    const enhanced = response.text?.trim()
    if (enhanced && enhanced.length > 20) return enhanced
  } catch (e) {
    console.warn('Gemini enhance failed:', e?.message)
  }

  // Fallback: simple join
  return `${userText}, ${atm}, ${quality}, vertical 9:16 portrait, highly detailed, masterpiece`
}
