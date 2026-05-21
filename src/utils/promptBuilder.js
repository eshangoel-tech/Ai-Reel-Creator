const CATEGORY_CONTEXT = {
  devotional:   'Indian devotional spiritual scene, warm temple golden lighting, incense smoke rising, marigold flowers, sacred atmosphere, diyas glowing',
  nature:       'lush Indian nature, morning dew on green leaves, birds chirping, peaceful garden, natural soft sunlight',
  cooking:      'close-up food photography, steam rising from dish, warm kitchen lighting, colorful spices, authentic Indian cuisine',
  travel:       'vibrant Indian cityscape or landscape, golden hour light, bustling bazaar or scenic heritage site, rich colors',
  family:       'warm candid family moment, soft indoor lighting, emotional and heartwarming, gentle bokeh background',
  motivational: 'dramatic sunrise over mountains, dynamic camera movement, bold warm colors, inspiring epic atmosphere',
  music:        'rhythmic performance, colorful stage lighting, energy and emotion, classical or folk music atmosphere',
  art:          'vibrant artistic composition, abstract motion, rich colors, creative visual storytelling',
}

const STYLE_CONTEXT = {
  cinematic:   'cinematic 4K quality, shallow depth of field, professional color grading, film-like',
  golden_hour: 'golden hour warm sunlight, lens flare, magic hour tones, sun rays',
  dramatic:    'high contrast lighting, dramatic shadows, intense atmosphere, moody',
  peaceful:    'soft diffused light, slow gentle motion, calm serene, minimal movement',
  energetic:   'dynamic fast motion, vibrant saturated colors, high energy, impactful',
}

export function buildPrompt(userText, categoryId, styleId) {
  const catCtx = CATEGORY_CONTEXT[categoryId] || ''
  const styleCtx = STYLE_CONTEXT[styleId] || STYLE_CONTEXT.cinematic

  return `A beautiful high-quality 8-second short video reel: ${userText}. ${catCtx}. ${styleCtx}. Smooth professional camera movement, vertical 9:16 aspect ratio, social media reel format, visually stunning.`
}
