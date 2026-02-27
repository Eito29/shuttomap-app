import Link from "next/link";

import { Navigation } from 'lucide-react';

import { SpotIndexResponse } from "../../app/api/admin/spots/route";
import { getGoogleMapUrl } from "@/utils/map";

type Spot = SpotIndexResponse["spots"][number];

type SpotCardProps = {
  spot: Spot;
};

export default function SpotCard({ spot }: SpotCardProps) {
  // Googleマップ検索用のURL
  const mapUrl = getGoogleMapUrl(spot.address, spot.name);

  return (
    <div className="relative w-full bg-white p-5 shadow-[0px_2px_4px_rgba(0,0,0,0.08)] rounded-[24px] flex flex-col gap-3 transition-all duration-300 group hover:shadow-xl hover:-translate-y-1 border border-transparent hover:border-blue-50/50">

      {/* 1. カード全体を詳細へのリンクにする（z-10） */}
      <Link
        href={`/admin/spots/${spot.id}`}
        className="absolute inset-0 z-10 rounded-[24px]"
        aria-label={`${spot.name}の詳細を見る`}
      />

      {/* 2. 上部エリア：名前・バッジとMAPボタン */}
      <div className="flex justify-between items-start gap-3">
        {/* 左側：テキスト情報（クリックイベントを透過させて背後のLinkに反応させる） */}
        <div className="flex flex-col gap-1 z-20 pointer-events-none min-w-0 flex-1">

          {/* カテゴリー名：1行で省略するように修正 */}
          <div className="text-[10px] font-bold text-shutto-gray bg-shutto-accent px-3 py-1 rounded-full w-fit max-w-[120px] md:max-w-[150px] truncate">
            {spot.category?.name || "未設定"}
          </div>

          <h2 className="text-[18px] font-bold text-shutto-dark leading-[1.3] mt-1 group-hover:text-[#004A70] transition-colors line-clamp-2 break-words">
            {spot.name}
          </h2>
        </div>

        <Link
          href={mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-shrink-0 group/map relative z-30 flex flex-col items-center justify-center w-[52px] h-[52px] bg-white border-2 border-[#4285F4] rounded-[18px] hover:bg-[#F0F7FF] transition-all shadow-sm active:scale-95"
          title="Googleマップでナビ開始"
        >
          {/* アイコン部分：Lucideを使う場合 */}
          <Navigation className="w-5 h-5 text-[#4285F4] transition-transform group-hover/map:scale-110 rotate-[45deg] fill-[#4285F4]" />
          <span className="text-[10px] font-black text-[#4285F4] mt-0.5">ナビ</span>
          <div className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#EA4335] rounded-full border border-white"></div>
        </Link>
      </div>

      {/* 3. 下部エリア：住所 */}
      <div className="text-shutto-gray z-20 pointer-events-none mt-auto"> {/* mt-auto を入れると、下のラインが揃いやすくなります */}
        <p className="text-[13px] leading-relaxed line-clamp-2 break-words">
          {spot.address || "住所未登録"}
        </p>
      </div>

      {/* 4. 詳細への誘導（さりげないアクセント） */}
      <div className="hidden md:flex justify-end items-center z-20 pointer-events-none">
        <div className="text-[12px] font-bold text-[#004A70] flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
          詳細を見る
          <span className="material-icons text-[16px]">chevron_right</span>
        </div>
      </div>

    </div>
  );
}