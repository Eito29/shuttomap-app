'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { useRouteGuard } from './_hooks/useRouteGuard'
import { supabase } from '../../lib/supabase'

import Header from '@/components/layout/Header'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  useRouteGuard()

  const pathname = usePathname()
  const isSelected = (href: string) => {
    return pathname.includes(href)
  }

  const handleLogout = async () => {
    await supabase.auth.signOut() // ログアウト決まり文句
    window.location.href = '/'
  }

  return (
    <>
      <Header />
      {/* サイドバー */}
      <aside className="hidden md:block fixed bg-gray-100 w-[280px] left-0 bottom-0 top-[72px]">
        <Link
          href="/admin/spots"
          className={`p-4 block hover:bg-blue-100 ${isSelected('/admin/spots') && 'bg-blue-100'
            }`}
        >
          スポット
        </Link>
        <Link
          href="/admin/categories"
          className={`p-4 block hover:bg-blue-100 ${isSelected('/admin/categories') && 'bg-blue-100'
            }`}
        >
          カテゴリー
        </Link>

        <button onClick={handleLogout}>ログアウト</button>
      </aside>

      {/* メインエリア */}
      {children}
    </>
  )
}