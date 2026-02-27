import { Sparkles, FolderTree, Link2 } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: Sparkles,
      title: "シンプルな操作画面",
      description: "保存したい場所にカテゴリーを設定するだけのシンプルな操作方法で、あなた独自の管理が簡単にできます。",
      iconColor: "text-shutto-base",
      bgColor: "bg-[#EFF6FF]",
    },
    {
      icon: FolderTree,
      title: "かんたんカテゴリー分け",
      description: "Googleマップでは出来なかった、独自のカテゴリーを追加・設定することができます。これによりたくさんの保存場所を整理して見つけることができます。",
      iconColor: "text-[#FF4C00]",
      bgColor: "bg-[#FEECE2]",
    },
    {
      icon: Link2,
      title: "Googleマップと連携",
      description: "Googleマップの共有からアプリを開くことで、場所を自動で保存することが可能。保存後もワンクリックでGoogleマップへ移動することができます。",
      iconColor: "text-[#9333EA]",
      bgColor: "bg-[#FAF5FF]",
    },
  ];

  return (
    <section className="w-full py-[50px] md:py-[100px] bg-white md:bg-shutto-accent flex justify-center items-center">
      <div className="w-full max-w-[1400px] px-5 md:px-[50px] flex flex-col gap-[30px] md:gap-[50px]">
        
        {/* タイトル */}
        <h2 className="text-[20px] md:text-[36px] font-bold text-shutto-dark text-center leading-[24px] md:leading-[43px] font-['Noto_Sans_JP']">
          場所の管理を、<br className="md:hidden" />もっとスマートに。
        </h2>

        {/* カードコンテナ */}
        <div className="flex flex-col md:flex-row justify-center items-stretch gap-[20px] md:gap-[50px]">
          {features.map((feature, index) => (
            <div
              key={index}
              className="w-full box-border flex flex-col items-start p-[30px] gap-[25px] md:max-w-[397px] min-h-[273px] md:min-h-[270px] bg-[#F7F9F9] md:bg-white border border-[#F1F5F9] rounded-[10px]"
            >
              {/* アイコン部分 */}
              <div className={`flex justify-center items-center w-[64px] h-[64px] ${feature.bgColor} rounded-full flex-none`}>
                <feature.icon className={`w-[30px] h-[30px] ${feature.iconColor}`} />
              </div>

              {/* タイトル */}
              <h3 className="text-[20px] font-medium text-shutto-dark leading-[23px] font-['Roboto'] self-stretch text-left">
                {feature.title}
              </h3>

              {/* 説明文 */}
              <p className="text-[16px] font-normal text-shutto-gray leading-[19px] font-['Roboto'] self-stretch text-left">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
