"use client"

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";

import { Map, ExternalLink } from "lucide-react";

import { useFetch } from "@/hooks/useFetch";
import { SpotShowResponse } from "@/app/api/admin/spots/[id]/route";
import { getGoogleMapUrl } from "@/utils/map";

import { PostForm } from "../_components/PostForm";
import Loading from "@/components/ui/Loading";
import ErrorMessage from "@/components/ui/ErrorMessage";

export default function AdminSpot() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const { data, token, isLoading, error, mutate } = useFetch<SpotShowResponse>(`/api/admin/spots/${id}`)

  const spot = data?.spot;

  const [categoryId, setCategoryId] = useState<number>(0);
  const [name, setName] = useState<string>("");
  const [address, setAddress] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const mapUrl = getGoogleMapUrl(address, name);

  // 2. 取得したデータをフォームの初期値にセットする
  useEffect(() => {
    if (spot) {
      setName(spot.name || "");
      setAddress(spot.address || "");
      if (spot.category) {
        setCategoryId(spot.category.id); // IDを保存
      }
    }
  }, [data]); // SWRのdataが変化した時に実行

  /**
   * 更新ボタンを押した時の処理
   */
  const handleSubmit = async () => {
    if (!token) return;
    setIsSubmitting(true);

    // セレクトボックスでカテゴリーが選ばれているかをチェック
    // 選ばれている　　→　? { id: categoryId }サーバーが受け取れる形（オブジェクト形式）にします。
    // 選ばれていない　→　: null
    const categoryData = categoryId > 0
      ? { id: categoryId }
      : null;

    // サーバーの更新用API(PUT)を叩く
    const res = await fetch(`/api/admin/spots/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      // 画面上の全データと、選択されたカテゴリーIDをJSONにして送信
      body: JSON.stringify({
        name,
        address,
        category: categoryData,
      }),
    });

    if (res.ok) {
      await mutate();
      alert("更新完了しました");
      router.push("/admin/spots");
    } else {
      alert("更新に失敗しました");
    }
    setIsSubmitting(false);
  };

  /**
   * 削除ボタンを押した時の処理
   */
  const handleDelete = async () => {
    if (!token) return;
    setIsSubmitting(true);

    // ① 確認ダイアログを表示（OKならtrueが返る）
    const isConfirmed = confirm("削除しますか？");

    // キャンセルされたらここで処理を終了する
    if (!isConfirmed) return;

    // ② 実際の削除処理を実行
    const res = await fetch(`/api/admin/spots/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    if (res.ok) {
      alert("削除完了しました");
      router.push("/admin/spots");
    } else {
      alert("削除に失敗しました");
      setIsSubmitting(false);
    }
  };

  if (isLoading) return <Loading />
  if (error || !spot) return <ErrorMessage />

  return (
    <main className="w-full flex flex-col items-center bg-shutto-accent mt-14 pb-10">
      <div className="w-full max-w-[640px] px-5 py-[30px] flex flex-col items-center gap-6 md:gap-8">
        
        {/* タイトルエリア */}
        <div className="w-full flex items-center justify-between px-1">
          <h1 className="text-[22px] md:text-[24px] font-bold text-shutto-dark font-['Manrope']">
            スポット編集
          </h1>
          <Link href="/admin/spots" className="text-[13px] text-shutto-gray hover:underline">
            一覧に戻る
          </Link>
        </div>

        {/* MAPプレースホルダーカード */}
        <div className="w-full bg-white p-5 rounded-[32px] shadow-[0px_4px_12px_rgba(0,0,0,0.05)] flex flex-col gap-4">
          <div className="w-full h-40 bg-[#F0F7FF] rounded-[24px] flex flex-col items-center justify-center text-[#2563EB] gap-2 border-2 border-dashed border-[#DBEAFE]">
            <Map className="w-8 h-8 opacity-50" />
            <span className="text-[13px] font-bold opacity-70">地図のプレビュー</span>
          </div>
          
          <Link
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full h-[50px] flex items-center justify-center gap-2 bg-[#EFF6FF] text-[#2563EB] text-[14px] font-bold rounded-full transition-all hover:bg-[#DBEAFE] active:scale-[0.98]"
          >
            <ExternalLink className="w-4 h-4" />
            Googleマップで場所を確認
          </Link>
        </div>

        {/* フォームエリア */}
        <div className="w-full bg-white p-6 md:p-10 rounded-[32px] shadow-[0px_4px_12px_rgba(0,0,0,0.05)]">
          <PostForm
            mode="edit"
            name={name}
            setName={setName}
            address={address}
            setAddress={setAddress}
            categoryId={categoryId}
            setCategoryId={setCategoryId}
            handleSubmit={handleSubmit}
            handleDelete={handleDelete}
            isLoading={isSubmitting}
          />
        </div>
      </div>
    </main>
  )
}
