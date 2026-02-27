"use client"

import Link from "next/link";
import { FolderOpen } from 'lucide-react';

import { useFetch } from "@/hooks/useFetch";
import { CategoriesResponse, CategoryType } from "@/types/Category";

import Loading from "@/components/ui/Loading";
import ErrorMessage from "@/components/ui/ErrorMessage";

export default function AdminCategories() {
  const { data, isLoading, error } = useFetch<CategoriesResponse>("/api/admin/categories");

  // データが届く前は空配列 [] になるようにしておくとエラーを防げる
  const categories = data?.categories || [];

  if (isLoading) return <Loading />
  if (error) return <ErrorMessage />

  return (
    <>
      <main className="w-full flex flex-col items-center bg-shutto-accent mt-14">
        <div className="w-full sm:max-w-[500px] px-5 py-[30px] pb-[50px] flex flex-col items-start gap-6">

          {/* Figma: Frame 43 (タイトルと説明) */}
          <div className="w-full flex flex-col items-center gap-[5px] mx-auto">
            <h1 className="text-[24px] font-medium leading-[33px] text-shutto-dark font-['Manrope'] text-center">
              カテゴリー
            </h1>
            <p className="text-[13px] font-normal leading-[16px] text-shutto-gray font-['Noto_Sans_JP'] text-center">
              保存した場所をカテゴリーで整理し、<br />スムーズにアクセス。
            </p>
          </div>

          {/* 新規作成ボタン (デザインに合わせて追加) */}
          <div className="w-full flex justify-end">
            <Link href="/admin/categories/new" className="text-sm text-blue-600 hover:underline font-bold">
              ＋新規作成
            </Link>
          </div>

          {/* Figma: カテゴリーカード一覧エリア */}
          <div className="w-full flex flex-wrap justify-around gap-[15px]">
            {categories.map((category: CategoryType) => (
              <Link href={`/admin/categories/${category.id}`} key={category.id} className="w-[calc(50%-8px)] h-auto">
                {/* カード本体 */}
                <div className="flex flex-col justify-center items-center p-[10px] gap-[15px] bg-white border-[0.8px] border-white shadow-[0px_2px_2px_rgba(0,0,0,0.25)] rounded-[16px] hover:shadow-md transition-shadow">

                  {/* アイコン枠 (Figmaの色のパターンをここでは仮で1色にしていますが、後で色分けも可能です) */}
                  {/* <div className="flex justify-center items-center w-[60px] h-[60px] rounded-[16px] bg-neutral-100">
                    <span className="material-icons text-[24px] text-shutto-base">
                      place
                    </span>
                  </div> */}
                  <div className="flex justify-center items-center w-[60px] h-[60px] rounded-[20px] bg-[#EFF6FF]">
                    <FolderOpen className="w-7 h-7 text-[#2563EB]" strokeWidth={1.5} />
                  </div>

                  {/* カテゴリー名 */}
                  <div className="w-full flex justify-center items-center">
                    <span className="text-[14px] font-bold leading-[17px] text-shutto-dark font-['Noto_Sans_JP'] text-center truncate">
                      {category.name}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

        </div>
      </main>
    </>
  )
}