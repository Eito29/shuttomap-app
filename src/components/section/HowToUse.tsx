export default function HowToUse() {
  const steps = [
    {
      title: "アプリを「ホーム画面」へ追加",
      image: "/step1.png", // publicフォルダに配置想定
      highlight: true, // 赤枠の有無
    },
    {
      title: "Googleマップ「共有」から\nアプリを選択",
      image: "/step2.png",
      highlight: false,
    },
    {
      title: "内容を確認して「保存」\nこれだけで完了！",
      image: "/step3.png",
      highlight: false,
    },
  ];

  return (
    <section id="how-to-use" className="w-full py-[50px] md:py-[100px] bg-white flex justify-center items-center">
      <div className="w-full max-w-[1400px] px-0 md:px-[100px] flex flex-col items-center gap-[30px] md:gap-[50px]">
        
        {/* タイトル */}
        <h2 className="text-[20px] md:text-[36px] font-bold text-shutto-dark text-center leading-[24px] md:leading-[43px] font-['Noto_Sans_JP'] w-full">
          使い方はたったの３ステップ
        </h2>

        {/* ステップコンテナ */}
        <div className="flex flex-col md:flex-row justify-center items-center md:items-start gap-[15px] md:gap-[119px] w-full">
          {steps.map((step, index) => (
            <div
              key={index}
              className="flex flex-col items-center gap-[26px] w-[224px] md:w-[288px]"
            >
              {/* スマホ画面モックアップ部分 */}
              <div className="relative flex flex-col items-center gap-[10px] w-full isolate">
                <div className="relative w-[136px] h-[222.6px] md:w-[215px] md:h-[352px] bg-[#F3F4F6] rounded-[20px] overflow-hidden shadow-inner border-[4px] border-shutto-dark">
                  {/* ダミー画像プレースホルダー */}
                  <div className="flex items-center justify-center w-full h-full text-gray-400 text-xs text-center p-4">
                    [画像: {step.title.replace("\n", "")}]
                  </div>
                  
                  {/* 赤枠アクセント (Rectangle 9) */}
                  {step.highlight && (
                    <div className="absolute w-[18px] h-[17px] md:w-[26px] md:h-[25px] left-[50%] top-[50%] -translate-x-1/2 -translate-y-1/2 bg-white/10 border-[1px] md:border-[2px] border-dashed border-[#FF0000] rounded-[3px] md:rounded-[6px] z-10" />
                  )}
                </div>

                {/* ステップタイトル */}
                <h3 className="text-[14px] md:text-[18px] font-bold text-shutto-dark text-center leading-[17px] md:leading-[22px] font-['Noto_Sans_JP'] whitespace-pre-wrap">
                  {step.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
