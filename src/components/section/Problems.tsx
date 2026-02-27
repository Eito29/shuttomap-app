import { HelpCircle, AlertCircle, Sparkles } from 'lucide-react';

export default function Problems() {
  const problems = [
    {
      title: "使い方がよくわからない",
      description: "便利な機能があることは分かっているけど、使いこなせる自信がないので「お気に入り」などが活用できていない。",
      icon: HelpCircle,
      iconColor: "text-[#EF4444]",
      bgColor: "bg-[#FEE2E2]",
    },
    {
      title: "情報が整理できない",
      description: "保存した場所が増えすぎて、いざ行こうと思った時にどこにあるか見つけるのが大変。",
      icon: AlertCircle,
      iconColor: "text-[#3B82F6]",
      bgColor: "bg-[#EFF6FF]",
    },
    {
      title: "もっと楽に管理したい",
      description: "地図アプリを開いて、検索して、保存して…という手間を省いて、直感的にサクサク整理したい。",
      icon: Sparkles,
      iconColor: "text-[#CA8A04]",
      bgColor: "bg-[#FEFCE8]",
    }
  ];

  return (
    <section className="w-full py-[50px] md:py-[100px] bg-shutto-accent md:bg-white flex justify-center items-center">
      <div className="w-full max-w-[1400px] px-5 md:px-10 flex flex-col gap-[30px] md:gap-[50px]">
        
        {/* タイトル */}
        <h2 className="text-[20px] md:text-[36px] font-bold text-shutto-dark text-center leading-[23px] md:leading-[42px] font-['Roboto']">
          こんな悩み、ありませんか？
        </h2>

        {/* カードコンテナ */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-[30px]">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="box-border flex flex-col items-center p-[25px_20px] md:p-[30px] gap-[25px] w-full md:max-w-[349px] h-auto min-h-[254px] bg-[#F7F9F9] border border-[#F5F8F8] rounded-[10px]"
            >
              {/* アイコン部分 */}
              <div className={`flex justify-center items-center w-[64px] h-[64px] ${problem.bgColor} rounded-full flex-none`}>
                <problem.icon className={`w-[30px] h-[30px] ${problem.iconColor}`} />
              </div>

              {/* カード見出し */}
              <h3 className="text-[20px] font-medium text-shutto-dark text-center leading-[23px] font-['Roboto'] self-stretch">
                {problem.title}
              </h3>

              {/* 説明文 */}
              <p className="text-[16px] font-normal text-shutto-gray leading-[19px] md:leading-[1.4] font-['Roboto'] self-stretch text-left">
                {problem.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
