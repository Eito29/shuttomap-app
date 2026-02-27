'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

import { Mail, Lock, LogIn } from 'lucide-react'

import { supabase } from '@/lib/supabase'

export default function Page() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    setIsLoading(true)

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      alert('ログインに失敗しました')
    } else {
      router.replace('/admin/spots')
    }
    setIsLoading(false)
  }

  return (
    <main className="w-full flex flex-col items-center bg-shutto-accent mt-14">
      {/* メインコンテナ */}
      <div className="w-full max-w-[640px] px-6 py-6 md:py-10 flex flex-col items-center gap-6 md:gap-8">
        
        {/* ヘッダー部分 */}
        <div className="flex flex-col items-center gap-2">
          <div className="flex items-center justify-center w-14 h-14 bg-[#EFF6FF] rounded-[20px]">
            <LogIn className="w-8 h-8 text-[#2563EB]" />
          </div>
          <div className="text-center flex flex-col gap-1">
            <h1 className="text-[22px] md:text-[24px] font-medium text-shutto-dark font-['Manrope']">
              ログイン
            </h1>
            <p className="text-[12px] text-shutto-gray">
              おかえりなさい！
            </p>
          </div>
        </div>

        {/* ログインカード */}
        <div className="w-full bg-white px-6 py-8 md:p-10 shadow-[0px_4px_10px_rgba(0,0,0,0.05)] rounded-[32px] flex flex-col gap-6">
          
          {/* Googleログインボタン */}
          <button
            type="button"
            className="flex flex-row justify-center items-center gap-3 w-full h-[54px] bg-white border border-[#E5E7EB] rounded-[16px] hover:bg-gray-50 transition-all active:scale-[0.98] shadow-sm"
          >
            <img
              src="https://www.vectorlogo.zone/logos/google/google-icon.svg"
              alt="Google Logo"
              className="w-5 h-5"
            />
            <span className="text-[15px] font-bold text-shutto-dark">
              Googleでログイン
            </span>
          </button>

          {/* セパレーター */}
          <div className="flex items-center gap-3">
            <div className="flex-grow border-t border-[#F1F5F9]" />
            <span className="text-[11px] text-[#94A3B8] font-bold uppercase tracking-wider">
              または
            </span>
            <div className="flex-grow border-t border-[#F1F5F9]" />
          </div>

          {/* フォーム部分 */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* メールアドレス */}
            <div className="flex flex-col gap-2">
              <label htmlFor='mail' className="text-[13px] font-bold text-shutto-dark ml-1">メールアドレス</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94A3B8]" />
                <input
                  id="mail"
                  name="email"
                  type="email"
                  className="w-full h-[50px] pl-11 pr-4 bg-[#F9FAFB] border border-[#E5E7EB] rounded-[16px] text-[#202124] text-[13px] focus:ring-2 focus:ring-blue-400 outline-none transition-all placeholder:text-[#94A3B8]"
                  placeholder="name@example.com"
                  onChange={(e) => setEmail(e.target.value)}
                  value={email}
                  disabled={isLoading}
                />
              </div>
            </div>

            {/* パスワード */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center px-1">
                <label htmlFor='password' className="text-[13px] font-bold text-shutto-dark">パスワード</label>
                <a href="#" className="text-[11px] text-[#2563EB] hover:underline font-medium">
                  お忘れですか？
                </a>
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94A3B8]" />
                <input
                  id="password"
                  name="password"
                  type="password"
                  className="w-full h-[50px] pl-11 pr-4 bg-[#F9FAFB] border border-[#E5E7EB] rounded-[16px] text-[#202124] text-[13px] focus:ring-2 focus:ring-blue-400 outline-none transition-all placeholder:text-gray-300"
                  placeholder="パスワードを入力"
                  onChange={(e) => setPassword(e.target.value)}
                  value={password}
                  disabled={isLoading}
                />
              </div>
            </div>

            {/* ログインボタン */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full h-[54px] bg-[#004A70] text-white text-[16px] font-bold rounded-full shadow-md hover:bg-[#003654] transition-all active:scale-95 disabled:bg-gray-400 mt-2"
            >
              {isLoading ? 'ログイン中...' : 'ログインする'}
            </button>
          </form>
        </div>

        {/* 新規登録への案内 */}
        <div className="text-center">
          <p className="text-sm text-shutto-gray">
            はじめての方はこちらから<br />
            <a href="/sign_up" className="font-bold text-[#004A70] hover:underline">
              新規登録（無料）
            </a>
          </p>
        </div>
      </div>
    </main>
  )
}