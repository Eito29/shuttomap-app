import { MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-green-gradation text-white">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-2 lg:py-12 text-center lg:text-left">
        <div className="grid md:grid-cols-2 gap-8 mb-3">
          <div>
            <div className="flex items-center justify-center gap-2 mb-1">
              <MapPin className="w-5 h-5" />
              <span className="text-xl font-bold">Shutto MAP</span>
            </div>
          </div>

          <div className="flex gap-6 justify-center items-center text-xs">
            <a
              href="#terms"
              className="hover:text-white transition-colors"
            >
              利用規約
            </a>
            <a
              href="#privacy"
              className="hover:text-white transition-colors"
            >
              プライバシーポリシー
            </a>
          </div>
        </div>

        <div className="pt-2 border-t border-white/70 text-center text-xs text-white/70">
          © 2026 Shutto MAP. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
