import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NikahNoor — Where Souls Meet, Hearts Agree",
  description: "A global halal matrimonial platform connecting hearts across 195 countries. Browse verified profiles for free. Pay only to connect.",
  keywords: ["nikah", "matrimonial", "marriage", "halal matchmaking", "rishta", "bride", "groom"],
  openGraph: {
    title: "NikahNoor — Global Halal Matrimonial Platform",
    description: "Find your life partner across 195 countries. Verified profiles. Secure connections.",
    type: "website",
  },
};

function Particles() {
  return (
    <div className="particles">
      {Array.from({ length: 30 }).map((_, i) => (
        <div
          key={i}
          className="particle"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 15}s`,
            animationDuration: `${10 + Math.random() * 10}s`,
            width: `${2 + Math.random() * 4}px`,
            height: `${2 + Math.random() * 4}px`,
          }}
        />
      ))}
    </div>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Particles />
        {/* Desktop Nav */}
        <nav className="desktop-nav fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-xl border-b border-white/10">
          <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
            <a href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-slate-900 font-bold text-lg shadow-lg shadow-amber-500/30">N</div>
              <span className="font-display text-xl font-bold text-white">Nikah<span className="text-amber-400">Noor</span></span>
            </a>
            <div className="flex items-center gap-1">
              {[
                { href: "/browse/", label: "Browse" },
                { href: "/pricing/", label: "Pricing" },
                { href: "/register/", label: "Join Free", primary: true },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all ${
                    link.primary
                      ? "bg-gradient-to-r from-amber-400 to-amber-600 text-slate-900 hover:shadow-lg hover:shadow-amber-500/40 hover:scale-105"
                      : "text-white/70 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </nav>

        {/* Mobile Bottom Nav */}
        <nav className="mobile-nav h-16 items-center justify-around px-4">
          {[
            { href: "/", icon: "🏠", label: "Home" },
            { href: "/browse/", icon: "🔍", label: "Browse" },
            { href: "/register/", icon: "✨", label: "Join", primary: true },
            { href: "/pricing/", icon: "💎", label: "Credits" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-1 py-2 px-3 rounded-xl transition-all ${
                item.primary
                  ? "bg-gradient-to-r from-amber-400 to-amber-600 text-slate-900 -mt-6 w-14 h-14 justify-center shadow-lg shadow-amber-500/40"
                  : "text-white/50 hover:text-amber-400"
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="text-[10px] font-medium">{item.label}</span>
            </a>
          ))}
        </nav>

        <main className="relative z-10 pt-16">{children}</main>

        <footer className="relative z-10 border-t border-white/10 bg-slate-900/50 backdrop-blur-xl mt-20">
          <div className="max-w-7xl mx-auto px-6 py-12">
            <div className="grid md:grid-cols-4 gap-8 mb-8">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-slate-900 font-bold text-sm">N</div>
                  <span className="font-display text-lg font-bold text-white">Nikah<span className="text-amber-400">Noor</span></span>
                </div>
                <p className="text-white/50 text-sm leading-relaxed">Where souls meet and hearts agree. A trusted global platform for halal matrimonial connections.</p>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-4">Platform</h4>
                <div className="space-y-2">
                  <a href="/browse/" className="block text-white/50 hover:text-amber-400 text-sm transition">Browse Profiles</a>
                  <a href="/pricing/" className="block text-white/50 hover:text-amber-400 text-sm transition">Pricing</a>
                  <a href="/register/" className="block text-white/50 hover:text-amber-400 text-sm transition">Create Profile</a>
                </div>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-4">Support</h4>
                <div className="space-y-2">
                  <a href="#" className="block text-white/50 hover:text-amber-400 text-sm transition">How It Works</a>
                  <a href="#" className="block text-white/50 hover:text-amber-400 text-sm transition">Safety Guide</a>
                  <a href="#" className="block text-white/50 hover:text-amber-400 text-sm transition">Contact Us</a>
                </div>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-4">Legal</h4>
                <div className="space-y-2">
                  <a href="#" className="block text-white/50 hover:text-amber-400 text-sm transition">Terms of Service</a>
                  <a href="#" className="block text-white/50 hover:text-amber-400 text-sm transition">Privacy Policy</a>
                  <a href="#" className="block text-white/50 hover:text-amber-400 text-sm transition">Community Guidelines</a>
                </div>
              </div>
            </div>
            <div className="border-t border-white/10 pt-6 text-center">
              <p className="text-white/40 text-sm">NikahNoor — Global Halal Matrimonial Platform. Trusted across 195 countries.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
