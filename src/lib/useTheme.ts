import { useCallback, useEffect, useState } from 'react'

export type Theme = 'dark' | 'light'

const STORAGE_KEY = 'theme'

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'light'
  const saved = window.localStorage.getItem(STORAGE_KEY)
  // 默认明亮主题；仅当用户显式选择过深/浅时才覆盖默认值
  return saved === 'dark' || saved === 'light' ? saved : 'light'
}

// 主题状态：写入 <html data-theme> 驱动 CSS 变量，并持久化到 localStorage。
// 首帧主题由 index.html 的内联脚本预设，这里只负责后续切换与同步。
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      window.localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      /* 隐私模式等场景下存储不可用，主题仍在当前会话生效 */
    }
  }, [theme])

  const toggle = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }, [])

  return { theme, toggle }
}
