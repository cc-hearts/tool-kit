import { defineNitroPlugin } from 'nitropack/runtime'

/**
 * Vite 开发模式下 @unocss/nuxt 的虚拟入口 URL 会带 NUL 字符
 * （SSR 输出 `<link rel="stylesheet" href="/_nuxt/\0/__uno.css">`）。
 * 部分浏览器 / WebView 会把 URL 里的 NUL 改写或拒绝加载，导致首次进入页面时
 * UnoCSS 样式整批丢失；这里把 href 中的 NUL 去掉，还原成 Vite 可直接服务的
 * `/_nuxt/__uno.css`。生产构建不会含 NUL，这段替换是空操作。
 */
export default defineNitroPlugin((nitro) => {
  nitro.hooks.hook('render:html', (html) => {
    html.head = html.head.map((tag) => {
      if (!tag.includes('\0'))
        return tag
      return tag.replace(/href="([^"]*)"/g, (match, href: string) => {
        if (!href.includes('\0'))
          return match
        return `href="${href.replace(/\/\0\//g, '/').replace(/\0/g, '')}"`
      })
    })
  })
})
