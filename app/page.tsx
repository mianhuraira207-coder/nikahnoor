import { countries } from "@/lib/countries";

export default function HomePage() {
  return (
    <div>
      {/* Hero Section - 3D Depth */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Glow */}
        <div className="absolute inset-0 bg-gradient-to-b from-amber-500/10 via-transparent to-transparent" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-400/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-rose-500/15 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-amber-400/30 text-amber-400 text-sm font-medium mb-8 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            195 Countries · Verified Profiles · Halal Matchmaking
          </div>

          {/* Main Title */}
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
            Where <span className="shimmer-text">Souls</span> Meet
            <br />
            <span className="text-amber-400">Hearts</span> Agree
          </h1>

          <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed">
            A sacred space for those seeking their life partner. Browse verified profiles across 
            195 countries. No subscriptions — pay only when you connect.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <a href="/register/" className="btn-gold text-lg px-10 py-4 rounded-2xl">
              Create Free Profile
            </a>
            <a href="/browse/" className="px-8 py-4 rounded-2xl border border-white/20 text-white font-semibold hover:bg-white/10 hover:border-amber-400/50 transition-all backdrop-blur-sm">
              Explore Matches
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-lg mx-auto">
            {[
              { num: "50K+", label: "Profiles" },
              { num: "195", label: "Countries" },
              { num: "2,400+", label: "Matches" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-amber-400">{stat.num}</div>
                <div className="text-white/50 text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works - 3D Cards */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">How It Works</h2>
            <p className="text-white/50 text-lg">Three simple steps to find your destined partner</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Create Profile", desc: "Sign up and build your biodata with photos. Add your cultural details. Completely free.", icon: "✨", color: "from-amber-400 to-orange-500" },
              { step: "02", title: "Browse Matches", desc: "Search by country, religion, age, and values. View unlimited profiles at no cost.", icon: "🔍", color: "from-rose-400 to-pink-500" },
              { step: "03", title: "Connect", desc: "Buy credits to send messages or unlock contacts. Your journey begins with one click.", icon: "💎", color: "from-emerald-400 to-teal-500" },
            ].map((item, i) => (
              <div key={item.step} className="card-3d p-8 relative group" style={{ animationDelay: `${i * 0.2}s` }}>
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-2xl mb-6 shadow-lg`}>
                  {item.icon}
                </div>
                <div className="text-amber-400/40 text-5xl font-display font-bold absolute top-6 right-6">{item.step}</div>
                <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-white/50 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Countries Section - Floating Cards */}
      <section className="py-24 px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-500/5 to-transparent" />
        <div className="max-w-6xl mx-auto relative">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">Popular Destinations</h2>
            <p className="text-white/50 text-lg">Find matches tailored to your culture and faith</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {countries.slice(0, 15).map((c, i) => (
              <a
                key={c.code}
                href={`/country/${c.slug}/`}
                className="card-3d p-5 text-center group hover:scale-105 transition-all duration-300"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">
                  {c.code === "PK" ? "🇵🇰" : c.code === "IN" ? "🇮🇳" : c.code === "SA" ? "🇸🇦" : c.code === "US" ? "🇺🇸" : c.code === "GB" ? "🇬🇧" : c.code === "NG" ? "🇳🇬" : c.code === "TH" ? "🇹🇭" : c.code === "CN" ? "🇨🇳" : c.code === "BD" ? "🇧🇩" : c.code === "CA" ? "🇨🇦" : c.code === "AU" ? "🇦🇺" : c.code === "MY" ? "🇲🇾" : c.code === "ID" ? "🇮🇩" : c.code === "EG" ? "🇪🇬" : "🌍"}
                </div>
                <div className="font-semibold text-white text-sm">{c.name}</div>
                <div className="text-xs text-white/40 mt-1">{c.region}</div>
                <div className="mt-3 text-xs text-amber-400/60 group-hover:text-amber-400 transition">View Profiles →</div>
              </a>
            ))}
          </div>

          <div className="text-center mt-10">
            <a href="/browse/" className="inline-flex items-center gap-2 px-8 py-3 rounded-2xl border border-amber-400/30 text-amber-400 font-semibold hover:bg-amber-400/10 transition-all">
              View All 195 Countries
              <span>→</span>
            </a>
          </div>
        </div>
      </section>

      {/* Pricing Preview - 3D Tilt Cards */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">Simple Pricing</h2>
            <p className="text-white/50 text-lg">No subscriptions. No hidden fees. Pay only to connect.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 items-center">
            {[
              { name: "Starter", credits: "5 Messages", price: "$10", desc: "Perfect for trying out", popular: false },
              { name: "Popular", credits: "50 Messages", price: "$100", desc: "Best value for serious seekers", popular: true },
              { name: "Contact", credits: "1 Unlock", price: "$5", desc: "Phone, email & WhatsApp", popular: false },
            ].map((pkg) => (
              <div
                key={pkg.name}
                className={`card-3d p-8 text-center relative ${pkg.popular ? "scale-105 border-amber-400/40" : ""}`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-amber-400 to-amber-600 text-slate-900 text-xs font-bold rounded-full">
                    MOST POPULAR
                  </div>
                )}
                <h3 className="text-lg font-semibold text-white/80 mb-2">{pkg.name}</h3>
                <div className="text-5xl font-bold text-white mb-2">{pkg.price}</div>
                <div className="text-amber-400 font-medium mb-4">{pkg.credits}</div>
                <p className="text-white/40 text-sm mb-6">{pkg.desc}</p>
                <a
                  href="/pricing/"
                  className={`block w-full py-3 rounded-xl font-semibold transition-all ${
                    pkg.popular
                      ? "bg-gradient-to-r from-amber-400 to-amber-600 text-slate-900 hover:shadow-lg hover:shadow-amber-500/40"
                      : "border border-white/20 text-white hover:bg-white/10"
                  }`}
                >
                  Get Started
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="card-3d p-12">
            <div className="text-4xl mb-6">🕌</div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
              Built on Faith, Trust & Technology
            </h2>
            <p className="text-white/50 text-lg leading-relaxed max-w-2xl mx-auto">
              Every profile is verified. Every connection is meaningful. We combine Islamic values 
              with modern technology to help you find your other half — the halal way.
            </p>
            <div className="flex flex-wrap justify-center gap-6 mt-8">
              {["Verified Profiles", "Privacy First", "Global Reach", "Halal Process"].map((tag) => (
                <span key={tag} className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/70 text-sm">
                  ✓ {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
