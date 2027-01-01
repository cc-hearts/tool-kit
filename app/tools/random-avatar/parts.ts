/**
 * Notion 风格线条头像部件库（透明底、纯暖墨色细线）。
 * 240×240 viewBox，只保留头部：脸开口弧 (120,128) rx54 ry58，
 * 五官锚点：眼 y≈124 (x 100/140)、眉 y≈106、鼻 x≈120、嘴 y≈156。
 * 每个部件带自己的预览 viewBox，选项缩略图只渲染该部件片段，避免整图雷同与冗余 SVG。
 */

const INK = '#2b2620'
const LINE = `stroke="${INK}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"`
const THIN = `stroke="${INK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"`
const BOLD = `stroke="${INK}" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"`

export interface AvatarPart {
  /** 变体展示名（用于无障碍标签） */
  name: string
  /** 输出该部件的 SVG 片段 */
  svg: () => string
}

export interface PartGroup {
  key: PartKey
  label: string
  /** 缩略图裁剪区域（240×240 坐标系），只展示该部件 */
  viewBox: string
  parts: AvatarPart[]
}

export type PartKey = 'hair' | 'hairBack' | 'brows' | 'eyes' | 'nose' | 'mouth' | 'glasses' | 'blush'

/* ---------- 头部（固定部件，开口弧与头发两侧自然衔接） ---------- */

export function headSvg() {
  return [
    `<path d="M66 122 A9 9 0 0 0 66 140" fill="none" ${LINE}/>`,
    `<path d="M174 122 A9 9 0 0 1 174 140" fill="none" ${LINE}/>`,
    `<path d="M66 124 C66 162 90 186 120 186 C150 186 174 162 174 124" fill="none" ${LINE}/>`,
  ].join('')
}

/* ---------- 五官 ---------- */

export const browParts: AvatarPart[] = [
  { name: '平眉', svg: () => `<path d="M92 106 H108" fill="none" ${THIN}/><path d="M132 106 H148" fill="none" ${THIN}/>` },
  { name: '弯眉', svg: () => `<path d="M92 107 Q100 101 108 107" fill="none" ${THIN}/><path d="M132 107 Q140 101 148 107" fill="none" ${THIN}/>` },
  { name: '剑眉', svg: () => `<path d="M90 108 L108 101" fill="none" ${THIN}/><path d="M132 101 L150 108" fill="none" ${THIN}/>` },
  { name: '粗眉', svg: () => `<path d="M91 106 H108" fill="none" ${BOLD}/><path d="M132 106 H149" fill="none" ${BOLD}/>` },
  { name: '八字眉', svg: () => `<path d="M92 102 L108 108" fill="none" ${THIN}/><path d="M132 108 L148 102" fill="none" ${THIN}/>` },
]

export const eyeParts: AvatarPart[] = [
  { name: '圆点眼', svg: () => `<circle cx="100" cy="124" r="3.8" fill="${INK}"/><circle cx="140" cy="124" r="3.8" fill="${INK}"/>` },
  { name: '弯月眼', svg: () => `<path d="M91 125 Q100 117 109 125" fill="none" ${THIN}/><path d="M131 125 Q140 117 149 125" fill="none" ${THIN}/>` },
  { name: '大眼睛', svg: () => `<circle cx="100" cy="124" r="6" fill="none" ${THIN}/><circle cx="140" cy="124" r="6" fill="none" ${THIN}/><circle cx="100" cy="124" r="2.4" fill="${INK}"/><circle cx="140" cy="124" r="2.4" fill="${INK}"/>` },
  { name: '眨眼', svg: () => `<circle cx="100" cy="124" r="3.8" fill="${INK}"/><path d="M131 125 Q140 117 149 125" fill="none" ${THIN}/>` },
  { name: '直线眼', svg: () => `<path d="M90 124 H109" fill="none" ${THIN}/><path d="M131 124 H150" fill="none" ${THIN}/>` },
  { name: '杏仁眼', svg: () => `<path d="M90 124 Q100 116 110 124 Q100 130 90 124 Z" fill="none" ${THIN}/><path d="M130 124 Q140 116 150 124 Q140 130 130 124 Z" fill="none" ${THIN}/><circle cx="100" cy="124" r="2.2" fill="${INK}"/><circle cx="140" cy="124" r="2.2" fill="${INK}"/>` },
]

export const noseParts: AvatarPart[] = [
  { name: '小弯鼻', svg: () => `<path d="M118 134 Q123 140 117 142" fill="none" ${THIN}/>` },
  { name: '圆鼻头', svg: () => `<circle cx="120" cy="139" r="2" fill="${INK}"/>` },
  { name: '短横鼻', svg: () => `<path d="M116 140 H124" fill="none" ${THIN}/>` },
  { name: '小钩鼻', svg: () => `<path d="M119 132 Q125 138 122 143 Q119 145 116 143" fill="none" ${THIN}/>` },
  { name: '双点鼻', svg: () => `<circle cx="116" cy="139" r="1.6" fill="${INK}"/><circle cx="124" cy="139" r="1.6" fill="${INK}"/>` },
]

export const mouthParts: AvatarPart[] = [
  { name: '微笑', svg: () => `<path d="M107 154 Q120 164 133 154" fill="none" ${THIN}/>` },
  { name: '开心笑', svg: () => `<path d="M107 154 Q120 167 133 154 Z" fill="none" ${THIN}/>` },
  { name: '平静', svg: () => `<path d="M112 158 H128" fill="none" ${THIN}/>` },
  { name: '嘟嘴', svg: () => `<path d="M112 156 Q120 150 128 156" fill="none" ${THIN}/>` },
  { name: '露齿笑', svg: () => `<path d="M106 152 Q120 167 134 152 Z" fill="none" ${THIN}/><path d="M110 155 H130" fill="none" ${THIN}/>` },
  { name: '小圆嘴', svg: () => `<circle cx="120" cy="156" r="4.5" fill="none" ${THIN}/>` },
]

export const glassesParts: AvatarPart[] = [
  { name: '无', svg: () => '' },
  {
    name: '圆框眼镜',
    svg: () => [
      `<circle cx="100" cy="124" r="13" fill="none" ${THIN}/>`,
      `<circle cx="140" cy="124" r="13" fill="none" ${THIN}/>`,
      `<path d="M113 124 H127" fill="none" ${THIN}/>`,
      `<path d="M87 122 L67 120" fill="none" ${THIN}/>`,
      `<path d="M153 122 L173 120" fill="none" ${THIN}/>`,
    ].join(''),
  },
  {
    name: '方框眼镜',
    svg: () => [
      `<rect x="87" y="113" width="26" height="22" rx="6" fill="none" ${THIN}/>`,
      `<rect x="127" y="113" width="26" height="22" rx="6" fill="none" ${THIN}/>`,
      `<path d="M113 124 H127" fill="none" ${THIN}/>`,
      `<path d="M87 122 L67 120" fill="none" ${THIN}/>`,
      `<path d="M153 122 L173 120" fill="none" ${THIN}/>`,
    ].join(''),
  },
  {
    name: '半框眼镜',
    svg: () => [
      `<path d="M87 124 A13 13 0 0 1 113 124" fill="none" ${THIN}/>`,
      `<path d="M127 124 A13 13 0 0 1 153 124" fill="none" ${THIN}/>`,
      `<path d="M113 124 H127" fill="none" ${THIN}/>`,
      `<path d="M87 122 L67 120" fill="none" ${THIN}/>`,
      `<path d="M153 122 L173 120" fill="none" ${THIN}/>`,
    ].join(''),
  },
]

export const blushParts: AvatarPart[] = [
  { name: '无', svg: () => '' },
  {
    name: '斜线腮红',
    svg: () => `<path d="M76 143 l4 -3 M83 144 l4 -3" fill="none" ${THIN}/><path d="M153 144 l4 -3 M160 143 l4 -3" fill="none" ${THIN}/>`,
  },
  {
    name: '圆点腮红',
    svg: () => `<circle cx="80" cy="141" r="3" fill="none" ${THIN}/><circle cx="160" cy="141" r="3" fill="none" ${THIN}/>`,
  },
]

/* ---------- 发型 ---------- */

const hairCrown = 'M66 124 C56 106 58 72 84 60 C100 52 140 52 156 60 C182 72 184 106 174 124'

export const hairParts: AvatarPart[] = [
  {
    name: '短发',
    svg: () => `<path d="${hairCrown} C166 98 150 86 120 86 C90 86 74 98 66 124" fill="none" ${LINE}/>`,
  },
  {
    name: '齐刘海',
    svg: () => `<path d="${hairCrown} C164 98 150 94 120 94 C90 94 76 98 66 124" fill="none" ${LINE}/>`,
  },
  {
    name: '中分',
    svg: () => [
      `<path d="${hairCrown} C168 104 154 90 140 88 C132 98 126 98 120 92 C114 98 108 98 100 88 C86 90 72 104 66 124" fill="none" ${LINE}/>`,
      `<path d="M120 56 Q120 72 120 86" fill="none" ${THIN}/>`,
    ].join(''),
  },
  {
    name: '侧分',
    svg: () => [
      `<path d="${hairCrown} C166 104 154 90 140 86 C114 92 86 102 66 124" fill="none" ${LINE}/>`,
      `<path d="M142 56 Q126 74 108 92" fill="none" ${THIN}/>`,
    ].join(''),
  },
  {
    name: '丸子头',
    svg: () => [
      `<circle cx="120" cy="44" r="12" fill="none" ${LINE}/>`,
      `<path d="${hairCrown} C166 102 150 90 120 90 C90 90 74 102 66 124" fill="none" ${LINE}/>`,
    ].join(''),
  },
  {
    name: '微卷短发',
    svg: () => `<path d="${hairCrown} C164 104 154 94 142 98 C132 86 108 86 98 98 C86 94 76 104 66 124" fill="none" ${LINE}/>`,
  },
  {
    name: '双丸子',
    svg: () => [
      `<circle cx="72" cy="52" r="11" fill="none" ${LINE}/>`,
      `<circle cx="168" cy="52" r="11" fill="none" ${LINE}/>`,
      `<path d="${hairCrown} C166 102 150 90 120 90 C90 90 74 102 66 124" fill="none" ${LINE}/>`,
    ].join(''),
  },
  {
    name: '波波头',
    svg: () => `<path d="M66 124 C52 106 58 72 84 60 C100 52 140 52 156 60 C182 72 188 106 174 124 C178 144 170 154 160 150 C164 128 154 92 120 92 C86 92 76 128 80 150 C70 154 62 144 66 124 Z" fill="none" ${LINE}/>`,
  },
  {
    name: '寸头',
    svg: () => `<path d="M66 124 C62 96 76 70 120 70 C164 70 178 96 174 124" fill="none" ${LINE}/>`,
  },
  {
    name: '蓬松卷发',
    svg: () => `<path d="M66 124 C48 110 50 70 78 56 C92 44 112 48 120 52 C128 48 148 44 162 56 C190 70 192 110 174 124 C164 104 154 94 142 98 C132 86 108 86 98 98 C86 94 76 104 66 124 Z" fill="none" ${LINE}/>`,
  },
]

export const hairBackParts: AvatarPart[] = [
  { name: '无', svg: () => '' },
  {
    name: '长直发',
    svg: () => [
      `<path d="M62 92 C48 122 48 168 56 192 C60 200 74 198 76 186" fill="none" ${LINE}/>`,
      `<path d="M178 92 C192 122 192 168 184 192 C180 200 166 198 164 186" fill="none" ${LINE}/>`,
    ].join(''),
  },
  {
    name: '齐肩发',
    svg: () => [
      `<path d="M62 92 C50 118 50 150 58 166 C62 174 74 172 76 162" fill="none" ${LINE}/>`,
      `<path d="M178 92 C190 118 190 150 182 166 C178 174 166 172 164 162" fill="none" ${LINE}/>`,
    ].join(''),
  },
  {
    name: '低马尾',
    svg: () => `<path d="M170 84 C194 92 200 128 190 158 C186 166 176 162 178 154 C184 128 178 106 160 96" fill="none" ${LINE}/>`,
  },
  {
    name: '双马尾',
    svg: () => [
      `<path d="M62 96 C42 104 38 140 48 166 C54 176 64 172 64 162" fill="none" ${LINE}/>`,
      `<path d="M178 96 C198 104 202 140 192 166 C186 176 176 172 176 162" fill="none" ${LINE}/>`,
    ].join(''),
  },
]

/* ---------- 分组与局部缩略图裁剪框 ---------- */

export const faceGroups: PartGroup[] = [
  { key: 'brows', label: '眉毛', viewBox: '80 92 80 26', parts: browParts },
  { key: 'eyes', label: '眼睛', viewBox: '78 108 84 34', parts: eyeParts },
  { key: 'nose', label: '鼻子', viewBox: '104 126 32 24', parts: noseParts },
  { key: 'mouth', label: '嘴巴', viewBox: '96 144 48 28', parts: mouthParts },
  { key: 'glasses', label: '眼镜', viewBox: '55 100 130 50', parts: glassesParts },
  { key: 'blush', label: '腮红', viewBox: '64 130 112 24', parts: blushParts },
]

export const hairGroups: PartGroup[] = [
  { key: 'hair', label: '发型', viewBox: '42 28 156 130', parts: hairParts },
  { key: 'hairBack', label: '脑后', viewBox: '34 80 172 128', parts: hairBackParts },
]

/* ---------- 随机组合（带权重与冲突规避） ---------- */

export interface AvatarSelection {
  hair: number
  hairBack: number
  brows: number
  eyes: number
  nose: number
  mouth: number
  glasses: number
  blush: number
}

function weightedIndex(length: number, weights: number[], random: () => number) {
  const total = weights.reduce((a, b) => a + b, 0)
  let r = random() * total
  for (let i = 0; i < length; i++) {
    r -= weights[i] ?? 1
    if (r < 0) return i
  }
  return length - 1
}

/** 用 Web Crypto 取 [0,1) 均匀随机，避免取模偏差 */
export function randomFloat() {
  return window.crypto.getRandomValues(new Uint32Array(1))[0]! / 0x100000000
}

export function randomAvatar(random: () => number = Math.random): AvatarSelection {
  const pick = (length: number, weights: number[]) => weightedIndex(length, weights, random)

  const glasses = pick(glassesParts.length, [5, 1, 1, 1])
  const blush = pick(blushParts.length, [2, 2, 1])
  const eyes = pick(eyeParts.length, [4, 2, 2, 1, 1, 2])
  const mouth = pick(mouthParts.length, [4, 2, 1, 1, 2, 1])
  const brows = pick(browParts.length, [2, 3, 1, 1, 1])
  const hair = pick(hairParts.length, [3, 3, 2, 2, 2, 2, 2, 2, 2, 2])
  // 丸子头 / 双丸子 / 波波头自带完整轮廓，不叠加脑后长发
  const hairBack = hair === 4 || hair === 6 || hair === 7
    ? 0
    : pick(hairBackParts.length, [3, 2, 2, 1, 1])

  return {
    hair,
    hairBack,
    brows,
    eyes,
    nose: pick(noseParts.length, [3, 2, 2, 1, 1]),
    mouth,
    glasses,
    blush,
  }
}

/** 把一套选择拼成透明底完整 SVG 字符串 */
export function buildAvatarSvg(sel: AvatarSelection) {
  const layer = (parts: AvatarPart[], index: number) => parts[index]?.svg() ?? ''
  const body = [
    layer(hairBackParts, sel.hairBack),
    headSvg(),
    layer(blushParts, sel.blush),
    layer(hairParts, sel.hair),
    layer(browParts, sel.brows),
    layer(eyeParts, sel.eyes),
    layer(noseParts, sel.nose),
    layer(mouthParts, sel.mouth),
    layer(glassesParts, sel.glasses),
  ].join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240">${body}</svg>`
}
