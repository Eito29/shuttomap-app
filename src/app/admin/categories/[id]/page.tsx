"use client"

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import { FolderOpen } from 'lucide-react';

import { useFetch } from "@/hooks/useFetch";
import { CategoryResponse } from "@/types/Category";

import Loading from "@/components/ui/Loading";
import ErrorMessage from "@/components/ui/ErrorMessage";

export default function AdminCategory() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const { data, error, isLoading, mutate, token } = useFetch<CategoryResponse>(
    id ? `/api/admin/categories/${id}` : null
  );

  const [name, setName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // ?は「もし左側（data）が空っぽだったら、そこで止まってね（エラーにしないでね）」 という意味
    if (data?.category) {
      // 編集用の（setName）に、書き写す
      setName(data.category.name);
    }
  }, [data]); // dataが変化した時だけ実行してね

  const category = data?.category;

  if (isLoading) return <Loading />;
  if (error || !category) return <ErrorMessage />;

  /* 更新ボタン処理 (PUT) */
  const handleSubmit = async () => {
    if (!token) return;
    setIsSubmitting(true);

    try {
      const res = await fetch(`/api/admin/categories/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        // [ポイント] API側の受け取り型（UpdateCategoryRequestBody）が { name: string } なので
        // 単なる文字列ではなく、オブジェクト形式 { name } で送信する
        body: JSON.stringify({ name }),
      });

      if (res.ok) {
        // 画面上の data が最新の { name } に更新される
        await mutate();
        alert("更新完了しました");
        router.push("/admin/categories");
      } else {
        alert("更新に失敗しました");
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  /* 削除ボタン処理 (DELETE) */
  const handleDelete = async () => {
    if (!token) return;
    setIsSubmitting(true);

    const isConfirmed = confirm("削除しますか？");
    if (!isConfirmed) return;

    try {
      const res = await fetch(`/api/admin/categories/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (res.ok) {
        // 削除後はデータが存在しないので mutate は不要。
        alert("削除完了しました");
        router.push("/admin/categories");
      } else {
        alert("削除に失敗しました");
        setIsSubmitting(false);
      }
    } catch (err) {
      console.error(err);
      alert("通信エラーが発生しました");
      setIsSubmitting(false);
    }
  }

  return (
    <main className="w-full flex flex-col items-center bg-shutto-accent mt-14">
      <div className="w-full max-w-[640px] px-5 py-[30px] flex flex-col items-center gap-6 md:gap-8">

        {/* タイトルエリア（一覧と同じManropeフォント） */}
        <div className="flex flex-col items-center gap-2">
          <h1 className="text-[24px] font-medium text-shutto-dark font-['Manrope']">
            カテゴリー編集
          </h1>
          <p className="text-[13px] text-shutto-gray font-['Noto_Sans_JP']">
            内容を変更して保存してください
          </p>
        </div>

        {/* 編集カード：一覧のカードデザインを大きくしたもの */}
        <div className="w-full bg-white p-6 shadow-[0px_2px_4px_rgba(0,0,0,0.1)] rounded-[24px] flex flex-col items-center gap-8">

          {/* アイコン風の飾り（一覧のテイストを継承） */}
          <div className="flex justify-center items-center w-[60px] h-[60px] rounded-[20px] bg-[#EFF6FF]">
            <FolderOpen className="w-7 h-7 text-[#2563EB]" strokeWidth={1.5} />
          </div>

          {/* フォーム部分 */}
          <div className="w-full flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-[14px] font-bold text-shutto-dark ml-1">カテゴリー名</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full h-[50px] px-4 bg-[#F9FAFB] border border-[#E5E7EB] rounded-[16px] text-[#202124] focus:ring-2 focus:ring-blue-400 outline-none transition-all"
                placeholder="例：外食"
              />
            </div>

            {/* ボタンエリア：一覧のボタンより少し柔らかいデザイン */}
            <div className="flex flex-col gap-3 w-full mt-2">
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="w-full h-[50px] bg-[#004A70] text-white font-bold rounded-full hover:bg-[#003654] transition-colors disabled:bg-gray-400"
              >
                {isSubmitting ? "保存中..." : "変更を保存する"}
              </button>

              <button
                onClick={handleDelete}
                className="w-full py-2 text-[#EF4444] text-[14px] font-medium hover:underline"
              >
                このカテゴリーを削除する
              </button>
            </div>
          </div>
        </div>

        {/* 戻るリンク */}
        <button onClick={() => router.back()} className="text-[14px] text-shutto-gray hover:text-shutto-dark">
          ← 一覧へ戻る
        </button>
      </div>
    </main>
  );
};
