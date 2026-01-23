'use client'

import { supabase } from '@/app/_libs/supabase'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Mail, Lock, LogIn, Eye } from 'lucide-react'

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
    <div className="flex justify-center items-center bg-neutral-100 mt-14 xs:p-0 sm:p-4">
      <div className="flex flex-col items-center bg-white w-full sm:max-w-[500px] xs:px-5 h-auto min-h-[629.6px] px-5 pt-[30px] pb-[50px] gap-5 shadow-sm">

        <div className="flex flex-col items-center justify-center w-12 h-12 bg-decoration-blue-light rounded-full flex-none">
          <LogIn className="w-[30px] h-[30px] text-primary" />
        </div>

        <button
          type="button"
          className="flex flex-row justify-center items-center gap-3 w-full h-12 px-5 bg-white border-[0.8px] border-neutral-400/30 rounded-lg hover:bg-neutral-100 transition-colors flex-none self-stretch"
        >
          <img
            src="https://www.vectorlogo.zone/logos/google/google-icon.svg"
            alt="Google Logo"
            className="w-5 h-5 flex-none"
          />

          <span className="text-base font-bold text-neutral-900 text-center">Googleでログイン</span>
        </button>

        <div className="flex flex-row items-center w-full h-[68px] py-6 flex-none self-stretch">
          <div className="flex-grow border-t-[0.8px] border-neutral-500" />
          <span className="px-2 text-sm text-neutral-500 whitespace-nowrap">
            またはメールアドレスでログイン
          </span>
          <div className="flex-grow border-t-[0.8px] border-neutral-500" />
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col items-center w-full gap-[50px] flex-none self-stretch">

          <div className="flex flex-col items-start w-full gap-5 flex-none self-stretch">

            <div className="flex flex-col items-start w-full gap-2 flex-none self-stretch grow">
              <label htmlFor="email" className="text-sm font-semibold text-neutral-900">
                メールアドレス
              </label>
              <div className="relative w-full">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                <input
                  type="email"
                  name="email"
                  id="email"
                  className="w-full h-[49.6px] pl-10 pr-4 bg-neutral-100/50 border-[0.8px] border-neutral-400/30 rounded-lg focus:ring-2 focus:ring-primary focus:outline-none text-sm font-light text-neutral-900 placeholder:text-neutral-400"
                  placeholder="name@example.com"
                  required
                  onChange={(e) => setEmail(e.target.value)}
                  value={email}
                  disabled={isLoading}
                />
              </div>
            </div>

            <div className="flex flex-col items-start w-full gap-2 flex-none self-stretch">
              <label htmlFor="password" className="text-sm font-semibold text-neutral-900">
                パスワード
              </label>
              <div className="relative w-full">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                <input
                  type="password"
                  name="password"
                  id="password"
                  className="w-full h-[42px] pl-10 pr-12 bg-neutral-100/50 border-[0.8px] border-neutral-400/30 rounded-lg focus:ring-2 focus:ring-primary focus:outline-none text-sm font-light text-neutral-900 placeholder:text-neutral-400"
                  placeholder="パスワードを入力"
                  required
                  onChange={(e) => setPassword(e.target.value)}
                  value={password}
                  disabled={isLoading}
                />
              </div>
              <div className="w-full text-right">
                <a href="#" className="text-sm font-normal text-primary hover:underline">
                  パスワードをお忘れですか？
                </a>
              </div>
            </div>
          </div>

          <div className="flex justify-center flex-none">
            <button
              type="submit"
              className="w-[156px] h-[42px] bg-action-login text-white text-[15px] font-bold rounded-full hover:opacity-90 transition-all shadow-md flex items-center justify-center text-center disabled:opacity-50"
              disabled={isLoading}
            >
              ログイン
            </button>
          </div>
        </form>

        <div className="flex flex-col items-center w-full h-5 flex-none mt-2">
          <p className="flex flex-row justify-center items-center text-sm font-normal text-neutral-500 gap-1">
            <span>はじめての方はこちらから</span>
            <a href="/sign_up" className="font-bold text-action-sign transition-colors hover:underline">
              新規登録
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}