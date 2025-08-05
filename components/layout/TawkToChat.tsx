'use client'

import { useEffect } from 'react'

interface TawkToChatProps {
  tawkToId?: string
  tawkToKey?: string
  enabled?: boolean
}

export default function TawkToChat({
  tawkToId = process.env.NEXT_PUBLIC_TAWK_TO_ID || 'YOUR_TAWK_TO_ID',
  tawkToKey = process.env.NEXT_PUBLIC_TAWK_TO_KEY || 'YOUR_TAWK_TO_KEY',
  enabled = true
}: TawkToChatProps) {
  useEffect(() => {
    if (!enabled || tawkToId === 'YOUR_TAWK_TO_ID' || tawkToKey === 'YOUR_TAWK_TO_KEY') {
      console.log('Tawk.to chat disabled or not configured')
      return
    }

    // 防止重复加载
    if (typeof window !== 'undefined' && !(window as any).Tawk_API) {
      console.log('Loading Tawk.to chat...')
      
      const script = document.createElement('script')
      script.async = true
      script.src = `https://embed.tawk.to/${tawkToId}/${tawkToKey}`
      script.charset = 'UTF-8'
      script.setAttribute('crossorigin', '*')

      document.head.appendChild(script)

      // 使用 Tawk.to 官方 API 隐藏悬浮按钮
      script.onload = () => {
        const interval = setInterval(() => {
          if ((window as any).Tawk_API?.hideWidget) {
            (window as any).Tawk_API.hideWidget()
            console.log('Tawk.to widget hidden via API')
            clearInterval(interval)
          }
        }, 300)
      }

      // 清理脚本
      return () => {
        if (document.head.contains(script)) {
          document.head.removeChild(script)
        }
      }
    }
  }, [tawkToId, tawkToKey, enabled])

  return null
} 