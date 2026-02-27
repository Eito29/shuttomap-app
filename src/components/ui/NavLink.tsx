import Link from "next/link";

// 共通のカスタムリンクコンポーネント
export const NavLink = ({ href, children, onClick }: { href: string, children: React.ReactNode, onClick: () => void }) => (
  <Link 
    href={href} 
    onClick={onClick} 
    className="py-4 hover:bg-white/5 transition-colors"
  >
    {children}
  </Link>
);
