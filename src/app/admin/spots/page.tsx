"use client"

import Link from "next/link";
import { Plus } from 'lucide-react';

import { useFetch } from "@/hooks/useFetch";
import { SpotIndexResponse } from "@/app/api/admin/spots/route";

import SpotCard from "@/components/spots/SpotCard";
import Loading from "@/components/ui/Loading";
import ErrorMessage from "@/components/ui/ErrorMessage";

export default function AdminSpots() {
  const { data, isLoading, error } = useFetch<SpotIndexResponse>('/api/admin/spots')
  const spots = data?.spots || [];

  if (isLoading) return <Loading />;
  if (error) return <ErrorMessage />;

  return (
    <main className="w-full flex flex-col items-center bg-shutto-accent mt-14">
      <div className="w-full max-w-[640px] px-5 py-[30px] flex flex-col items-center gap-6 md:gap-8">

        {/* カード一覧を表示するエリア */}
        <div className="w-full flex items-center justify-between px-1">
          <h1 className="text-[22px] md:text-[24px] font-bold text-shutto-dark font-['Manrope']">
            スポット
          </h1>

          <Link
            href="/admin/spots/new"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-shutto-base text-white rounded-[12px] hover:bg-opacity-90 transition-all active:scale-[0.98] shadow-sm group"
          >
            <Plus
              className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300"
              strokeWidth={3}
            />
            <span className="text-[13px] md:text-[14px] font-bold">
              新規登録
            </span>
          </Link>
        </div>

        {/* カード一覧を表示するエリア */}
        <div className="flex flex-col items-center p-0 pb-[3px] gap-[20px] w-full">
          {spots.length === 0 ? (
            <div className="text-gray-500 py-10">さっそく場所を登録してみましょう！</div>
          ) : (
            spots.map((spot) => (
              <SpotCard key={spot.id} spot={spot} />
            ))
          )}
        </div>
      </div>
    </main>
  )
}
