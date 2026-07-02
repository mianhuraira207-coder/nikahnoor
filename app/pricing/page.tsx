export default function PricingPage() {
  const packages = [
    { name: "Starter", credits: "5 Messages", price: "$10", per: "$2 per message", desc: "Perfect for trying out" },
    { name: "Popular", credits: "50 Messages", price: "$100", per: "$2 per message", desc: "Best value for serious seekers", popular: true },
    { name: "Contact Unlock", credits: "1 Profile Contact", price: "$5", per: "One-time unlock", desc: "Get phone, email & WhatsApp" },
  ];
  const methods = [
    { name: "Binance Pay", detail: "Binance ID", address: "749071779" },
    { name: "Trust Wallet", detail: "USDT TRC20", address: "TY4aqrzUxRnKqWSFRadyhhoWB5xGtSaUMo" },
    { name: "Easypaisa", detail: "Pakistan", address: "+92 3130672579" },
    { name: "NayaPay", detail: "Pakistan", address: "+92 3130672579" },
    { name: "OPay", detail: "Nigeria", address: "+92 3130672579" },
    { name: "JS Bank", detail: "Pakistan", address: "+92 3130672579" },
  ];
  return (
    <main className="max-w-5xl mx-auto px-6 py-12">
      <div className="text-center mb-12">
        <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">Simple, Transparent Pricing</h1>
        <p className="text-white/50 text-lg">Browse profiles for free. Pay only when you connect.</p>
      </div>
      <div className="grid md:grid-cols-3 gap-8 mb-16">
        {packages.map((pkg) => (
          <div key={pkg.name} className={`card-3d p-8 text-center relative ${pkg.popular ? "scale-105 border-amber-400/40" : ""}`}>
            {pkg.popular && <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-400 to-amber-600 text-slate-900 text-xs font-bold px-3 py-1 rounded-full">BEST VALUE</span>}
            <h3 className={`text-xl font-bold mb-1 ${pkg.popular ? "text-white" : "text-white/80"}`}>{pkg.name}</h3>
            <div className="text-4xl font-bold text-amber-400 my-3">{pkg.price}</div>
            <div className="text-amber-400/80 font-medium mb-1">{pkg.credits}</div>
            <div className="text-white/40 text-sm mb-2">{pkg.per}</div>
            <p className="text-white/40 text-sm mb-6">{pkg.desc}</p>
            <a href="/payment/" className={`block w-full py-3 rounded-xl font-semibold transition-all ${pkg.popular ? "bg-gradient-to-r from-amber-400 to-amber-600 text-slate-900 hover:shadow-lg hover:shadow-amber-500/40" : "border border-white/20 text-white hover:bg-white/10"}`}>Buy Now</a>
          </div>
        ))}
      </div>
      <div className="card-3d p-8">
        <h2 className="text-2xl font-bold text-white text-center mb-6">Accepted Payment Methods</h2>
        <p className="text-white/50 text-center mb-8">After payment, upload your screenshot for instant verification</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {methods.map((m) => (
            <div key={m.name} className="border border-white/10 rounded-xl p-4 hover:border-amber-400/40 transition-all">
              <div className="font-bold text-white">{m.name}</div>
              <div className="text-sm text-white/40">{m.detail}</div>
              <div className="text-sm font-mono bg-white/5 rounded-lg px-3 py-2 mt-2 text-amber-400 break-all">{m.address}</div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
