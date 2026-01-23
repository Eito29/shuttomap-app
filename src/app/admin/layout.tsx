'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useRouteGuard } from './_hooks/useRouteGuard'
import { supabase } from '../_libs/supabase'
import Header from '../_components/Header'
import Footer from '../_components/Footer'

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
      <aside className="fixed bg-gray-100 w-[280px] left-0 bottom-0 top-[72px]">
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
      <div className="ml-[280px] p-4">{children}</div>
      <Footer />
    </>
  )
}