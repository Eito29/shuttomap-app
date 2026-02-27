import Link from 'next/link';
import { ArrowRight } from 'lucide-react';


export default function Hero() {
  return (
    <section className="relative w-full bg-white overflow-hidden pt-14">
      {/* メインコンテナ */}
      <div className="max-w-[1440px] mx-auto min-h-[500px] md:min-h-[621px] flex flex-col md:flex-row items-center px-6 md:px-36 relative">
        
        {/* テキストエリア */}
        <div className="order-2 md:order-1 flex flex-col items-center md:items-start z-10 mt-8 md:mt-0">
          
          {/* メインコピー */}
          <div className="relative">
            <h1 className="text-[24px] md:text-[48px] font-bold text-[#202020] leading-[1.58] md:leading-[1.62] tracking-[0.03em] text-center md:text-left font-['Noto_Sans_JP']">
              Google マップから<br className="md:hidden" /> Shutto保存
            </h1>

            {/* 点々の装飾 (Frame 59) */}
            <div className="flex flex-row items-center gap-[10.5px] md:gap-[21px] mt-2 md:mt-4 justify-center md:justify-start">
              {[...Array(6)].map((_, i) => (
                <div 
                  key={i} 
                  className="w-[5px] h-[5px] md:w-[9px] md:h-[9px] bg-shutto-base rounded-full"
                />
              ))}
            </div>
          </div>

          {/* サブコピー */}
          <p className="mt-6 md:mt-8 text-[11px] md:text-[24px] font-bold text-[#525252] tracking-[0.08em] text-center md:text-left font-['Noto_Sans_JP']">
            かんたん機能で、らくらく整理
          </p>

          {/* CTAボタン（これまでのUIデザインに合わせたスタイル） */}
          <div className="mt-10 md:mt-12">
            <Link href="/sign_up" className="inline-flex items-center gap-2 px-10 py-4 bg-[#004A70] text-white text-lg font-bold rounded-full hover:bg-[#003654] transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
              無料ではじめる
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>

        {/* 画像エリア (MV 1 / MV 2) */}
        <div className="order-1 md:order-2 w-full md:absolute md:right-0 flex justify-center md:justify-end pr-0 md:pr-10 lg:pr-36">
          <div className="relative w-[258px] h-[153px] md:w-[755px] md:h-[448px]">
            {/* 実際の画像パスに合わせて修正してください */}
            <div 
              className="w-full h-full bg-cover bg-center"
              style={{ backgroundImage: "url('/images/MV.png')" }}
              role="img"
              aria-label="App Preview"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
