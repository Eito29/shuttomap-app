"use client"

import { useState } from "react";
import { useRouter } from "next/navigation";

import { useSupabaseSession } from "@/hooks/useSupabaseSession";

import { PostForm } from "../_components/PostForm";

export default function AdminNewPost() {
  const router = useRouter(); // 作成完了後に画面を移動させるために使用
  const { token } = useSupabaseSession();

  // --- ① State（箱）の準備 ---
  const [categoryId, setCategoryId] = useState<number>(0);
  const [name, setName] = useState<string>("");
  const [address, setAddress] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);

  // --- ③ ボタンを押した時の処理（handleSubmit） ---
  const handleSubmit = async () => {
    if (!token) return;

    // 未入力チェック
    // .trim()でスペースキーだけの入力を防げる
    if (!name.trim()) {
      alert("名称を入力してください");
      return; // ここで処理を終了し、APIを叩かない
    }

    setIsLoading(true);

    // サーバーが期待する「category」という名前のオブジェクトを作る
    const categoryData = categoryId > 0 
    ? { id: categoryId } 
    : null;

    // サーバーへデータを送る準備
    const res = await fetch(
      `/api/admin/spots`,
      {
        method: "POST", // 新規作成なのでPOSTメソッド
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(
          {
            name,
            address,
            category: categoryData,
          }
        )
      }
    )

    if (res.ok) {
      // API側で「作成した場所のID」を返してくれる設計なので、それを受け取る
      const data = await res.json(); 
      alert("追加完了しました");
      setIsLoading(false);
      // [重要] 作成したばかりの場所の「編集画面」へ自動で移動する
      // APIが返すレスポンス { status: 'OK', id: 123 } の形式に合わせて data.id を指定
      router.push(`/admin/spots/`); 
    } else {
      alert("作成に失敗しました");
      setIsLoading(false);
    }
  };

  // --- ④ 見た目（Return） ---
  return (
    <main className="w-full flex flex-col items-center bg-shutto-accent mt-14">
    <div className="w-full max-w-[640px] px-5 py-[30px] flex flex-col items-center gap-6 md:gap-8">
      <div className="text-center flex flex-col gap-2">
        <h1 className="text-[24px] font-medium text-shutto-dark font-['Manrope']">スポット追加</h1>
        <p className="text-[13px] text-shutto-gray">新しい場所をマップに登録しましょう</p>
      </div>

      <div className="w-full bg-white p-6 rounded-[24px] shadow-sm">
        <PostForm 
          mode="new"
          name={name}
          setName={setName}
          address={address}
          setAddress={setAddress}
          categoryId={categoryId}
          setCategoryId={setCategoryId}
          handleSubmit={handleSubmit}
          isLoading={isLoading}
        />
      </div>
      
      <button onClick={() => router.back()} className="text-sm text-gray-500 hover:underline">キャンセルして戻る</button>
    </div>
  </main>
  );
}