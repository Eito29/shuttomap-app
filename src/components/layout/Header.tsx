"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';

import { MapPin, Menu, X } from 'lucide-react';

import { useSupabaseSession } from '../../hooks/useSupabaseSession'
import { supabase } from '@/lib/supabase';

// 未ログイン用
const PUBLIC_NAV_ITEMS = [
  { label: 'Shuttoマップとは', href: '/#about' },
  { label: '使い方', href: '/#how-to-use' },
  { label: 'よくある質問', href: '/#faq' },
];

// ログイン用
const ADMIN_NAV_ITEMS = [
  { label: 'スポット管理', href: '/admin/spots' },
  { label: 'カテゴリー管理', href: '/admin/categories' },
];

export default function Header() {
  const { session, isLoading } = useSupabaseSession()
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const displayItems = session ? ADMIN_NAV_ITEMS : PUBLIC_NAV_ITEMS;

  const handleLogout = async () => {
    await supabase.auth.signOut()
    window.location.href = '/'
  }

  // 背面スクロール防止
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMenuOpen]);

  // ロゴパーツ（共通化）
  const Logo = ({ isDark = false }) => (
    <div className="flex items-center gap-2">
      <MapPin className="w-8 h-8 text-white" />
      <Link href="/" className="text-xl font-bold text-white">
        Shutto MAP
      </Link>
    </div>
  );

  return (
    <header className="fixed top-0 left-0 right-0 bg-green-gradation shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14">

          {/* 1. デスクトップ表示エリア */}
          {!isLoading && (
            <>
              <Logo isDark={!!session} />

              {!session && (
                <nav onClick={() => setIsMenuOpen(false)} className="hidden md:flex items-center gap-8 text-white">

                  {PUBLIC_NAV_ITEMS.map((item) => (
                    <Link key={item.href} href={item.href} className="hover:opacity-70 transition-opacity">
                      {item.label}
                    </Link>
                  ))}

                  <div className="hidden md:flex items-center gap-3">
                    <Link href="/sign_up" onClick={() => setIsMenuOpen(false)}>
                      <span className="px-5 py-2 bg-action-sign hover:bg-opacity-95 rounded-lg transition-colors font-medium">
                        新規登録
                      </span>
                    </Link>
                    <Link href="/login" onClick={() => setIsMenuOpen(false)}>
                      <span className="px-5 py-2 bg-action-login text-primary rounded-lg hover:bg-opacity-95 transition-colors font-medium">
                        ログイン
                      </span>
                    </Link>
                  </div>
                </nav>
              )}

              {/* 2. モバイルメニューボタン */}
              <button
                className="md:hidden p-2 z-[60]"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="メニュー"
              >
                {isMenuOpen ? (
                  <X className="w-6 h-6 text-white" />
                ) : (
                  <Menu className="w-6 h-6 text-white" />
                )}
              </button>
            </>
          )}

        </div>
      </div>

      {/* 3. モバイルメニューオーバーレイ */}
      {isMenuOpen && (
        <div className="menu fixed inset-0 md:hidden bg-green-gradation text-white text-left z-50 flex flex-col pt-14">
          {!isLoading && (
            <nav
              onClick={() => setIsMenuOpen(false)}
              className="flex-1 flex flex-col justify-between px-6 py-10 overflow-y-auto font-bold"
            >
              <div className="flex flex-col gap-8 text-lg">
                {/* ログイン中のみユーザー名表示 */}
                {session && (
                  <>
                    <div className="text-gray-400 font-normal">
                      ユーザー名<br />
                      <span className='text-white'>（名前が入る）</span>
                    </div>
                    <hr className="border-white/10" />
                  </>
                )}

                {displayItems.map((item) => (
                  <div className='bg-shutto-accent px-4 py-3 rounded-lg text-shutto-base text-sm' key={item.href}>
                    <Link href={item.href}>
                      {item.label}
                    </Link>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-4">
                {!session ? (
                  <div className="flex flex-col gap-2">
                    <Link href="/sign_up" className="px-5 py-4 bg-action-sign rounded-lg font-medium">
                      新規登録
                    </Link>
                    <Link href="/login" className="px-5 py-4 bg-action-login text-primary rounded-lg font-medium">
                      ログイン
                    </Link>
                  </div>
                ) : (
                  <button onClick={handleLogout} className="px-5 py-4 text-neutral-950 font-medium">
                    ログアウト
                  </button>
                )}
              </div>
            </nav>
          )}
        </div>
      )}
    </header >
  );
}
