<script setup lang="ts">
import { App } from 'antdv-next'
import { Download, RefreshCw } from 'lucide-vue-next'
import {
  buildAvatarSvg,
  faceGroups,
  hairGroups,
  randomAvatar,
  randomFloat,
  type AvatarPart,
  type PartGroup,
} from './parts'

const { message } = App.useApp()

const sel = reactive(randomAvatar())

const groups = [
  { title: '五官', rows: faceGroups },
  { title: '发型', rows: hairGroups },
]

const avatarSvg = computed(() => buildAvatarSvg(sel))

function shufflePart(key: PartGroup['key'], parts: AvatarPart[]) {
  sel[key] = Math.floor(randomFloat() * parts.length)
  // 丸子头 / 双丸子 / 波波头自带完整轮廓，不叠加脑后长发
  if (key === 'hair' && (sel.hair === 4 || sel.hair === 6 || sel.hair === 7))
    sel.hairBack = 0
}

function randomizeAll() {
  Object.assign(sel, randomAvatar(randomFloat))
}

/** 首次渲染与 SSR 使用同一套默认组合，挂载后再随机，避免水合不一致 */
onMounted(randomizeAll)

/* ---------- 下载 ---------- */

const pngSize = ref(512)

function triggerDownload(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = name
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  // 立即 revoke 会让 Safari/Firefox 偶发取消下载
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

function downloadSvg() {
  const blob = new Blob([avatarSvg.value], { type: 'image/svg+xml;charset=utf-8' })
  triggerDownload(blob, `avatar-${Date.now()}.svg`)
}

function loadSvgImage(url: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image()
    img.addEventListener('load', () => resolve(img))
    img.addEventListener('error', () => reject(new Error('栅格化失败')))
    img.src = url
  })
}

async function downloadPng() {
  const url = URL.createObjectURL(new Blob([avatarSvg.value], { type: 'image/svg+xml;charset=utf-8' }))
  try {
    const img = await loadSvgImage(url)
    const canvas = document.createElement('canvas')
    canvas.width = pngSize.value
    canvas.height = pngSize.value
    const ctx = canvas.getContext('2d')
    if (!ctx)
      throw new Error('canvas 不可用')
    ctx.drawImage(img, 0, 0, pngSize.value, pngSize.value)

    const pngBlob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((result) => {
        if (result)
          resolve(result)
        else
          reject(new Error('导出失败'))
      }, 'image/png')
    })
    triggerDownload(pngBlob, `avatar-${Date.now()}-${pngSize.value}.png`)
  }
  catch {
    message.error('导出 PNG 失败，请重试')
  }
  finally {
    URL.revokeObjectURL(url)
  }
}
</script>

<template>
  <div class="grid items-start gap-6 md:grid-cols-[280px_minmax(0,1fr)]">
    <!-- 左：预览与操作 -->
    <div class="flex flex-col items-center gap-4 md:sticky md:top-6">
      <div
        class="avatar-checker h-240px w-240px overflow-hidden rounded-2xl border border-border [&>svg]:h-full [&>svg]:w-full"
        v-html="avatarSvg"
      />

      <a-button type="primary" block @click="randomizeAll">
        <template #icon>
          <RefreshCw :size="14" />
        </template>
        随机一下
      </a-button>

      <a-space class="w-full" :size="8">
        <a-button class="flex-1" @click="downloadSvg">
          <template #icon>
            <Download :size="14" />
          </template>
          SVG
        </a-button>
        <a-button class="flex-1" @click="downloadPng">
          <template #icon>
            <Download :size="14" />
          </template>
          PNG
        </a-button>
        <a-select v-model:value="pngSize" class="w-72px" :options="[256, 512, 1024].map(size => ({ label: `${size}`, value: size }))" />
      </a-space>

      <p class="mb-0 text-center text-xs text-muted-foreground">
        透明底 SVG 拼装，商用前请自行确认风格合规
      </p>
    </div>

    <!-- 右：部件缩略图选择器（每项只画该部件局部） -->
    <div class="flex flex-col gap-6">
      <div v-for="group in groups" :key="group.title">
        <h3 class="mb-3 mt-0 text-sm font-semibold">
          {{ group.title }}
        </h3>
        <div class="flex flex-col gap-3">
          <div v-for="row in group.rows" :key="row.key" class="flex items-center gap-3">
            <span class="w-8 shrink-0 text-sm text-muted-foreground">{{ row.label }}</span>
            <div class="flex flex-wrap items-center gap-2">
              <button
                v-for="(part, index) in row.parts"
                :key="part.name"
                type="button"
                class="flex size-13 items-center justify-center overflow-hidden rounded-lg border bg-background transition hover:border-cinnabar-border"
                :class="sel[row.key] === index ? 'border-cinnabar ring-2 ring-cinnabar/40' : 'border-border'"
                :title="part.name"
                :aria-label="`${row.label}：${part.name}`"
                :aria-pressed="sel[row.key] === index"
                @click="sel[row.key] = index"
              >
                <svg v-if="part.svg()" :viewBox="row.viewBox" class="h-full w-full" v-html="part.svg()" />
                <span v-else class="text-xs text-muted-foreground/40">—</span>
              </button>
            </div>
            <a-button size="small" :title="`随机${row.label}`" @click="shufflePart(row.key, row.parts)">
              <template #icon>
                <RefreshCw :size="12" />
              </template>
            </a-button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* 棋盘格表示透明底 */
.avatar-checker {
  background-color: rgb(var(--card));
  background-image:
    linear-gradient(45deg, rgb(var(--muted)) 25%, transparent 25%),
    linear-gradient(-45deg, rgb(var(--muted)) 25%, transparent 25%),
    linear-gradient(45deg, transparent 75%, rgb(var(--muted)) 75%),
    linear-gradient(-45deg, transparent 75%, rgb(var(--muted)) 75%);
  background-size: 16px 16px;
  background-position: 0 0, 0 8px, 8px -8px, -8px 0;
}
</style>
