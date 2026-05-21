// Load an Image element from a Blob
function loadImage(blob) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    const url = URL.createObjectURL(blob)
    img.onload = () => resolve({ img, url })
    img.onerror = reject
    img.src = url
  })
}

// Draw a single frame with Ken Burns effect onto canvas
function drawFrame(ctx, img, canvas, effect, progress) {
  let scale, tx, ty
  const imgAspect = img.naturalWidth / img.naturalHeight
  const canvasAspect = canvas.width / canvas.height

  if (effect === 'zoom-in') {
    scale = 1 + progress * 0.18
  } else if (effect === 'zoom-out') {
    scale = 1.18 - progress * 0.18
  } else if (effect === 'pan-right') {
    scale = 1.15
  } else {
    scale = 1.12
  }

  let drawW, drawH
  if (imgAspect > canvasAspect) {
    drawH = canvas.height * scale
    drawW = drawH * imgAspect
    tx = -(drawW - canvas.width) / 2 + (effect === 'pan-right' ? (progress - 0.5) * 60 : 0)
    ty = -(drawH - canvas.height) / 2
  } else {
    drawW = canvas.width * scale
    drawH = drawW / imgAspect
    tx = -(drawW - canvas.width) / 2 + (effect === 'pan-right' ? (progress - 0.5) * 60 : 0)
    ty = -(drawH - canvas.height) / 2
  }

  ctx.fillStyle = '#000'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.drawImage(img, tx, ty, drawW, drawH)
}

// Pro mode: stitch multiple images into a multi-scene video with fade transitions
export async function imagesToVideo(imageBlobs, totalDurationMs = 9000) {
  const loaded = await Promise.all(imageBlobs.map(loadImage))
  const canvas = document.createElement('canvas')
  canvas.width = 540
  canvas.height = 960
  const ctx = canvas.getContext('2d')

  const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
    ? 'video/webm;codecs=vp9'
    : 'video/webm'

  const stream = canvas.captureStream(24)
  const recorder = new MediaRecorder(stream, { mimeType })
  const chunks = []
  recorder.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data) }

  const effects = ['zoom-in', 'pan-right', 'zoom-out']
  const fadeDuration = 400 // ms per fade
  const segmentDuration = totalDurationMs / imageBlobs.length

  const videoBlob = await new Promise((resolve) => {
    recorder.onstop = () => {
      loaded.forEach(({ url }) => URL.revokeObjectURL(url))
      resolve(new Blob(chunks, { type: mimeType }))
    }
    recorder.start(100)

    const startTime = performance.now()

    function drawFrameLoop() {
      const elapsed = performance.now() - startTime
      if (elapsed >= totalDurationMs) { recorder.stop(); return }

      const segIndex = Math.min(Math.floor(elapsed / segmentDuration), loaded.length - 1)
      const segElapsed = elapsed - segIndex * segmentDuration
      const segProgress = segElapsed / segmentDuration
      const { img } = loaded[segIndex]

      drawFrame(ctx, img, canvas, effects[segIndex % effects.length], segProgress)

      // Fade transition between segments
      const fadeStart = segmentDuration - fadeDuration
      if (segElapsed > fadeStart && segIndex < loaded.length - 1) {
        const fadeProgress = (segElapsed - fadeStart) / fadeDuration
        ctx.globalAlpha = fadeProgress
        const { img: nextImg } = loaded[segIndex + 1]
        drawFrame(ctx, nextImg, canvas, effects[(segIndex + 1) % effects.length], 0)
        ctx.globalAlpha = 1
      }

      requestAnimationFrame(drawFrameLoop)
    }

    requestAnimationFrame(drawFrameLoop)
    setTimeout(() => { if (recorder.state === 'recording') recorder.stop() }, totalDurationMs + 500)
  })

  return videoBlob
}

// Fast mode: generates image → animates with Ken Burns zoom → exports as video
export async function imageToVideo(imageBlob, durationMs = 8000) {
  const img = new Image()
  const imgUrl = URL.createObjectURL(imageBlob)

  await new Promise((resolve, reject) => {
    img.onload = resolve
    img.onerror = reject
    img.src = imgUrl
  })

  const canvas = document.createElement('canvas')
  canvas.width = 540
  canvas.height = 960 // 9:16 vertical reel format
  const ctx = canvas.getContext('2d')

  // Pick supported mime type
  const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
    ? 'video/webm;codecs=vp9'
    : MediaRecorder.isTypeSupported('video/webm')
    ? 'video/webm'
    : 'video/mp4'

  const stream = canvas.captureStream(24)
  const recorder = new MediaRecorder(stream, { mimeType })
  const chunks = []
  recorder.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data) }

  // Randomly pick one of 3 Ken Burns effects for variety
  const effects = ['zoom-in', 'zoom-in-pan', 'pan-right']
  const effect = effects[Math.floor(Math.random() * effects.length)]

  const videoBlob = await new Promise((resolve) => {
    recorder.onstop = () => resolve(new Blob(chunks, { type: mimeType }))
    recorder.start(100)

    const startTime = performance.now()

    function drawFrame() {
      const elapsed = performance.now() - startTime
      const t = Math.min(elapsed / durationMs, 1)

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      let scale, tx, ty

      if (effect === 'zoom-in') {
        scale = 1 + t * 0.18
        tx = -(canvas.width * scale - canvas.width) / 2
        ty = -(canvas.height * scale - canvas.height) / 2
      } else if (effect === 'zoom-in-pan') {
        scale = 1 + t * 0.15
        tx = -(canvas.width * scale - canvas.width) / 2 - t * 30
        ty = -(canvas.height * scale - canvas.height) / 2
      } else {
        scale = 1.15
        tx = -(canvas.width * scale - canvas.width) / 2 + t * 40 - 20
        ty = -(canvas.height * scale - canvas.height) / 2
      }

      // Fill black bg
      ctx.fillStyle = '#000'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Draw image covering full canvas maintaining aspect ratio
      const imgAspect = img.naturalWidth / img.naturalHeight
      const canvasAspect = canvas.width / canvas.height
      let drawW, drawH
      if (imgAspect > canvasAspect) {
        drawH = canvas.height * scale
        drawW = drawH * imgAspect
        tx = -(drawW - canvas.width) / 2
      } else {
        drawW = canvas.width * scale
        drawH = drawW / imgAspect
        ty = -(drawH - canvas.height) / 2
      }

      ctx.drawImage(img, tx, ty, drawW, drawH)

      if (t < 1) {
        requestAnimationFrame(drawFrame)
      } else {
        recorder.stop()
      }
    }

    requestAnimationFrame(drawFrame)
    setTimeout(() => { if (recorder.state === 'recording') recorder.stop() }, durationMs + 500)
  })

  URL.revokeObjectURL(imgUrl)
  return videoBlob
}
