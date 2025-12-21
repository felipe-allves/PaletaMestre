// Converte HEX para HSL
export const hexToHSL = (hex) => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  
  let r = parseInt(result[1], 16) / 255
  let g = parseInt(result[2], 16) / 255
  let b = parseInt(result[3], 16) / 255

  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  let h, s, l = (max + min) / 2

  if (max === min) {
    h = s = 0
  } else {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break
      case g: h = ((b - r) / d + 2) / 6; break
      case b: h = ((r - g) / d + 4) / 6; break
    }
  }

  return { h: h * 360, s: s * 100, l: l * 100 }
}

// Converte HSL para HEX
export const hslToHex = (h, s, l) => {
  h = h / 360
  s = s / 100
  l = l / 100

  let r, g, b

  if (s === 0) {
    r = g = b = l
  } else {
    const hue2rgb = (p, q, t) => {
      if (t < 0) t += 1
      if (t > 1) t -= 1
      if (t < 1/6) return p + (q - p) * 6 * t
      if (t < 1/2) return q
      if (t < 2/3) return p + (q - p) * (2/3 - t) * 6
      return p
    }

    const q = l < 0.5 ? l * (1 + s) : l + s - l * s
    const p = 2 * l - q

    r = hue2rgb(p, q, h + 1/3)
    g = hue2rgb(p, q, h)
    b = hue2rgb(p, q, h - 1/3)
  }

  const toHex = x => {
    const hex = Math.round(x * 255).toString(16)
    return hex.length === 1 ? '0' + hex : hex
  }

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase()
}

// Gera cor aleatória
const generateRandomColor = () => {
  const letters = '0123456789ABCDEF'
  let color = '#'
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)]
  }
  return color
}

// Tipos de harmonia
export const HARMONY_TYPES = {
  RANDOM: 'random',
  MONOCHROMATIC: 'monochromatic',
  ANALOGOUS: 'analogous',
  COMPLEMENTARY: 'complementary',
  TRIADIC: 'triadic',
  TETRADIC: 'tetradic',
}

// Gera paleta baseada em harmonia
export const generateHarmony = (baseColor, harmonyType, count = 5) => {
  // Gera uma nova cor base aleatória a cada chamada
  const randomBase = generateRandomColor()
  const base = hexToHSL(randomBase)
  const colors = []

  switch (harmonyType) {
    case HARMONY_TYPES.RANDOM:
      // Cores totalmente aleatórias
      for (let i = 0; i < count; i++) {
        colors.push(generateRandomColor())
      }
      break

    case HARMONY_TYPES.MONOCHROMATIC:
      // Mesma matiz, variando saturação e luminosidade
      for (let i = 0; i < count; i++) {
        const saturation = 30 + Math.random() * 50
        const lightness = 25 + Math.random() * 50
        colors.push(hslToHex(base.h, saturation, lightness))
      }
      break

    case HARMONY_TYPES.ANALOGOUS:
      // Cores adjacentes no círculo cromático (±30°)
      for (let i = 0; i < count; i++) {
        const offset = (i - 2) * 25 + (Math.random() * 10 - 5)
        const hue = (base.h + offset + 360) % 360
        const saturation = 45 + Math.random() * 35
        const lightness = 40 + Math.random() * 25
        colors.push(hslToHex(hue, saturation, lightness))
      }
      break

    case HARMONY_TYPES.COMPLEMENTARY:
      // Cores opostas (180°) + variações
      const complementHue = (base.h + 180) % 360
      
      for (let i = 0; i < count; i++) {
        const useComplement = i >= 2 // Primeiras 2 base, últimas 3 complementares
        const hue = useComplement ? complementHue : base.h
        const variation = (Math.random() * 20 - 10)
        const finalHue = (hue + variation + 360) % 360
        const saturation = 45 + Math.random() * 35
        const lightness = 35 + Math.random() * 35
        colors.push(hslToHex(finalHue, saturation, lightness))
      }
      break

    case HARMONY_TYPES.TRIADIC:
      // 3 cores espaçadas igualmente (120°)
      for (let i = 0; i < count; i++) {
        const section = i % 3
        const hue = (base.h + section * 120 + (Math.random() * 15 - 7.5)) % 360
        const saturation = 50 + Math.random() * 30
        const lightness = 40 + Math.random() * 25
        colors.push(hslToHex(hue, saturation, lightness))
      }
      break

    case HARMONY_TYPES.TETRADIC:
      // 4 cores formando retângulo (90°)
      for (let i = 0; i < count; i++) {
        const section = i % 4
        const hue = (base.h + section * 90 + (Math.random() * 15 - 7.5)) % 360
        const saturation = 50 + Math.random() * 30
        const lightness = 40 + Math.random() * 25
        colors.push(hslToHex(hue, saturation, lightness))
      }
      break

    default:
      return generateHarmony(baseColor, HARMONY_TYPES.RANDOM, count)
  }

  return colors
}