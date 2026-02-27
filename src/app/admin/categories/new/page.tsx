"use client"

import { useState } from "react";
import { useRouter } from "next/navigation";

import { FolderOpen, PlusCircle } from 'lucide-react';

import { useSupabaseSession } from "@/hooks/useSupabaseSession";

export default function AdminNewCategory() {
  const router = useRouter();
  const { token } = useSupabaseSession();

  // --- ① State（箱）の準備 ---
  const [name, setName] = useState(""); // 新規作成だから入力欄は空のためuseEffect不要
  const [isLoading, setIsLoading] = useState(false);

  // --- ③ 更新ボタンを押した時の処理（handleSubmit） ---
  const handleSubmit = async () => {
    // 未入力チェック
    // .trim()でスペースキーだけの入力を防げる
    if (!name.trim()) {
      alert("カテゴリー名を入力してください");
      return; // ここで処理を終了し、APIを叩かない
    }

    setIsLoading(true);

    try {
      if (!token) return;

      const res = await fetch(
        `/api/admin/categories`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ name })
        }
      )

      if (res.ok) {
        await res.json();
        alert("カテゴリーを作成しました");
        router.push(`/admin/categories/`);
      } else {
        alert("カテゴリーの作成に失敗しました");
        setIsLoading(false);
      }
    } catch (err) {
      console.error(err);
      alert("通信エラーが発生しました");
      setIsLoading(false);
    }
  };

  // --- ④ 見た目（Return） ---
  return (
    <main className="w-full flex flex-col items-center bg-shutto-accent mt-14">
      {/* メインコンテナ */}
      <div className="w-full max-w-[640px] px-5 py-[30px] flex flex-col items-center gap-6 md:gap-8">

        {/* タイトルエリア */}
        <div className="flex flex-col items-center gap-2">
          <h1 className="text-[24px] font-medium text-shutto-dark font-['Manrope']">
            カテゴリー作成
          </h1>
          <p className="text-[13px] text-shutto-gray font-['Noto_Sans_JP'] text-center">
            新しいカテゴリーを追加して<br />場所を整理しましょう
          </p>
        </div>

        {/* 入力カード：一覧と同じテイスト */}
        <div className="w-full bg-white p-6 shadow-[0px_2px_4px_rgba(0,0,0,0.1)] rounded-[24px] flex flex-col items-center gap-8">

          {/* アイコン風の飾り（新規作成なのでプラスアイコン） */}
          <div className="flex justify-center items-center w-[60px] h-[60px] rounded-[20px] bg-[#EFF6FF]">
            <FolderOpen className="w-7 h-7 text-[#2563EB]" strokeWidth={1.5} />
          </div>

          {/* フォーム部分：編集ページと共通のスタイル */}
          <div className="w-full flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-[14px] font-bold text-shutto-dark ml-1">カテゴリー名</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full h-[50px] px-4 bg-[#F9FAFB] border border-[#E5E7EB] rounded-[16px] text-[#202124] focus:ring-2 focus:ring-blue-400 outline-none transition-all"
                placeholder="例：お気に入り、公園など"
              />
            </div>

            {/* 作成ボタン：丸みのあるデザイン */}
            <div className="w-full mt-2">
              <button
                onClick={handleSubmit}
                disabled={isLoading}
                className="w-full h-[56px] bg-[#004A70] text-white font-bold rounded-full hover:bg-[#003654] transition-all shadow-lg shadow-[#004A70]/20 active:scale-[0.98] disabled:bg-gray-400 disabled:shadow-none flex items-center justify-center gap-2"
              >
                <PlusCircle className="w-5 h-5" />{isLoading ? "作成中..." : "カテゴリーを作成する"}
              </button>
            </div>
          </div>
        </div>

        {/* キャンセル/戻るリンク */}
        <button
          onClick={() => router.back()}
          className="text-[14px] text-shutto-gray hover:text-shutto-dark transition-colors"
        >
          キャンセルして戻る
        </button>
      </div>
    </main>
  );
}