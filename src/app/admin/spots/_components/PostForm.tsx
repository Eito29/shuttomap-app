"use client"

// この共通パーツがないと、
// 新規作成ページと編集ページの両方に「タイトル入力欄」「カテゴリー取得処理」「削除ボタンの見た目」などを
// 書かなければいけなくなり、
// 修正が必要になったときに2箇所直す手間が発生してしまう。

// 場所を作成・編集するために必要なすべての入力要素を管理
// どの画面（新規・編集）でPostFormを呼び出しても、カテゴリー一覧が表示される

import { useEffect, useState } from "react";
import Link from "next/link";

import { Tag, MapPin, Type, PlusCircle, Save, Trash2 } from "lucide-react";

import { useSupabaseSession } from "@/hooks/useSupabaseSession";
import { CategoryType } from "@/types/Category";

interface Props {
  mode: "new" | "edit";
  name: string;
  setName: (value: string) => void;
  address: string;
  setAddress: (value: string) => void;
  categoryId: number;
  setCategoryId: (id: number) => void;
  handleSubmit: () => void;
  handleDelete?: () => void;
  isLoading?: boolean;
}

export const PostForm: React.FC<Props> = ({
  mode,
  name,
  setName,
  address,
  setAddress,
  categoryId,
  setCategoryId,
  handleSubmit,
  handleDelete,
  isLoading
}) => {

  const { token } = useSupabaseSession();
  const [allCategories, setAllCategories] = useState<CategoryType[]>([]);

  // --- スタイル定義（modeによって切り替え） ---
  const isEdit = mode === 'edit';

  // 共通の入力欄スタイル
  const inputBaseClass = "w-full px-4 py-3 bg-[#F9FAFB] border border-[#E5E7EB] rounded-[16px] text-[#202124] text-[13px] focus:ring-2 focus:ring-blue-400 outline-none transition-all placeholder:text-gray-400";

  // カテゴリー一覧APIを叩く
  useEffect(() => {
    if (!token) return;

    const getCategories = async () => {
      const res = await fetch("/api/admin/categories", {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        }
      });

      const data = await res.json();
      const list = data.categories || data.category || [];
      setAllCategories(list);
    }
    getCategories();
  }, [token]);

  return (
    <div className="flex flex-col gap-8 w-full">
      {/* カテゴリー選択 */}
      <div className="flex flex-col gap-2.5 w-full">
        <div className="flex justify-between items-center px-1">
          <label className="text-[14px] font-bold text-shutto-dark flex items-center gap-1.5">
            <Tag className="w-4 h-4 text-shutto-gray" /> カテゴリー
          </label>
          <Link href="/admin/categories/new" className="text-[12px] font-bold text-blue-600 flex items-center gap-1 hover:underline">
            <PlusCircle className="w-3.5 h-3.5" /> 作成
          </Link>
        </div>
        <select
          value={categoryId}
          onChange={(e) => setCategoryId(Number(e.target.value))}
          className={`${inputBaseClass} appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%2394A3B8%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C/polyline%3E%3C/svg%3E')] bg-[length:18px] bg-[right_1.2rem_center] bg-no-repeat cursor-pointer`}
        >
          <option value={0}>カテゴリーを選択</option>
          {allCategories.map((cat) => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </select>
      </div>

      {/* 名称入力 */}
      <div className="flex flex-col gap-2.5 w-full">
        <label htmlFor="spot-name" className="text-[14px] font-bold text-shutto-dark px-1 flex items-center gap-1.5">
          <Type className="w-4 h-4 text-shutto-gray" /> スポット名称
        </label>
        <input
          id="spot-name"
          name="spot-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={`${inputBaseClass} text-[13px]`}
          placeholder="例：お気に入りのカフェ"
        />
      </div>

      {/* 住所入力 */}
      <div className="flex flex-col gap-2.5 w-full">
        <label className="text-[13px] font-bold text-shutto-dark px-1 flex items-center gap-1.5">
          <MapPin className="w-4 h-4 text-shutto-gray" /> 住所
        </label>
        <textarea
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          className={`${inputBaseClass} min-h-[120px] resize-none leading-relaxed`}
          rows={3}
          placeholder="Googleマップから住所をコピー＆ペースト"
        />
      </div>

      {/* ボタンエリア */}
      <div className="flex flex-col items-center gap-5 pt-2">
        <button
          onClick={handleSubmit}
          disabled={isLoading}
          className="w-full h-[56px] bg-shutto-base text-white font-bold rounded-full shadow-lg shadow-shutto-base/20 hover:bg-opacity-90 transition-all flex items-center justify-center gap-2 disabled:bg-gray-400 active:scale-[0.98]"
        >
          {isLoading ? (
            <span className="animate-pulse">送信中...</span>
          ) : (
            <>
              <Save className="w-5 h-5" />
              {isEdit ? "変更を保存する" : "スポットを追加する"}
            </>
          )}
        </button>

        {isEdit && (
          <button
            onClick={handleDelete}
            className="flex items-center gap-1.5 text-[14px] text-red-500 font-bold hover:text-red-600 transition-colors py-2"
          >
            <Trash2 className="w-4 h-4" />
            このスポットを削除する
          </button>
        )}
      </div>
    </div>
  );
}