"use client";
import { useState } from "react";

const packages = [
  { id: "starter", name: "Starter Pack", credits: 5, price: 10, type: "message" },
  { id: "popular", name: "Popular Pack", credits: 50, price: 100, type: "message" },
  { id: "contact", name: "Contact Unlock", credits: 1, price: 5, type: "contact" },
];

const methods = [
  { id: "binance", name: "Binance Pay", detail: "Binance ID", address: "749071779", icon: "💰" },
  { id: "trust", name: "Trust Wallet", detail: "USDT TRC20", address: "TY4aqrzUxRnKqWSFRadyhhoWB5xGtSaUMo", icon: "🔐" },
  { id: "easypaisa", name: "Easypaisa", detail: "Pakistan Mobile", address: "+92 3130672579", icon: "📱" },
  { id: "nayapay", name: "NayaPay", detail: "Pakistan Mobile", address: "+92 3130672579", icon: "💳" },
  { id: "opay", name: "OPay", detail: "Nigeria Mobile", address: "+92 3130672579", icon: "📲" },
  { id: "jsbank", name: "JS Bank", detail: "Bank Transfer", address: "+92 3130672579", icon: "🏦" },
];

export default function PaymentPage() {
  const [selectedPkg, setSelectedPkg] = useState(packages[0]);
  const [selectedMethod, setSelectedMethod] = useState(methods[0]);
  const [step, setStep] = useState(1);
  const [txid, setTxid] = useState("");
  const [screenshot, setScreenshot] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const copyToClipboard = (text: string) => { navigator.clipboard.writeText(text); alert("Copied!"); };
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setSubmitted(true); };

  if (submitted) return (
    <main className="max-w-xl mx-auto px-6 py-20 text-center">
      <div className="text-6xl mb-4">✨</div>
      <h1 className="font-display text-3xl font-bold text-white mb-4">Payment Submitted!</h1>
      <p className="text-white/50 mb-6">Your payment is under review. You will receive an email once approved.</p>
      <div className="card-3d p-6 text-left mb-6">
        <p className="text-white/70"><strong className="text-white">Package:</strong> {selectedPkg.name}</p>
        <p className="text-white/70"><strong className="text-white">Amount:</strong> ${selectedPkg.price}</p>
        <p className="text-white/70"><strong className="text-white">Method:</strong> {selectedMethod.name}</p>
        <p className="text-white/70"><strong className="text-white">Status:</strong> <span className="text-amber-400 font-bold">Pending Verification</span></p>
      </div>
      <a href="/" className="btn-gold">Back to Home</a>
    </main>
  );

  return (
    <main className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="font-display text-3xl font-bold text-white text-center mb-8">Buy Credits</h1>
      {step === 1 && (
        <div className="card-3d p-8">
          <h2 className="text-xl font-bold text-white mb-6">1. Select Package</h2>
          <div className="space-y-4">
            {packages.map((pkg) => (
              <div key={pkg.id} onClick={() => setSelectedPkg(pkg)} className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${selectedPkg.id === pkg.id ? "border-amber-400 bg-amber-400/10" : "border-white/10 hover:border-amber-400/30"}`}>
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-bold text-white">{pkg.name}</div>
                    <div className="text-white/50 text-sm">{pkg.credits} {pkg.type === "message" ? "Messages" : "Contact Unlock"}</div>
                  </div>
                  <div className="text-2xl font-bold text-amber-400">${pkg.price}</div>
                </div>
              </div>
            ))}
          </div>
          <button onClick={() => setStep(2)} className="btn-gold w-full mt-6">Continue to Payment</button>
        </div>
      )}
      {step === 2 && (
        <div className="card-3d p-8">
          <h2 className="text-xl font-bold text-white mb-6">2. Choose Payment Method</h2>
          <div className="grid grid-cols-2 gap-4 mb-6">
            {methods.map((m) => (
              <div key={m.id} onClick={() => setSelectedMethod(m)} className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${selectedMethod.id === m.id ? "border-amber-400 bg-amber-400/10" : "border-white/10 hover:border-amber-400/30"}`}>
                <div className="text-2xl mb-2">{m.icon}</div>
                <div className="font-bold text-white text-sm">{m.name}</div>
                <div className="text-xs text-white/40">{m.detail}</div>
              </div>
            ))}
          </div>
          <div className="card-3d border-amber-400/20 p-6 mb-6">
            <h3 className="font-bold text-white mb-2">Send ${selectedPkg.price} via {selectedMethod.name}</h3>
            <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl p-3">
              <code className="flex-1 text-sm text-amber-400 break-all">{selectedMethod.address}</code>
              <button onClick={() => copyToClipboard(selectedMethod.address)} className="bg-amber-400 text-slate-900 px-3 py-1 rounded-lg text-sm font-bold hover:bg-amber-500">Copy</button>
            </div>
            <p className="text-sm text-white/40 mt-2">Send exactly ${selectedPkg.price}. Save the transaction screenshot.</p>
          </div>
          <div className="flex gap-4">
            <button onClick={() => setStep(1)} className="flex-1 py-3 rounded-xl border border-white/20 text-white font-semibold hover:bg-white/10 transition">Back</button>
            <button onClick={() => setStep(3)} className="btn-gold flex-1">I've Paid</button>
          </div>
        </div>
      )}
      {step === 3 && (
        <form onSubmit={handleSubmit} className="card-3d p-8">
          <h2 className="text-xl font-bold text-white mb-6">3. Verify Payment</h2>
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-white/70 mb-2">Transaction ID / Reference *</label>
              <input type="text" required value={txid} onChange={e => setTxid(e.target.value)} className="input-glass" placeholder="Paste TXID or reference number" />
            </div>
            <div>
              <label className="block text-sm font-medium text-white/70 mb-2">Sender Account (Last 4 digits) *</label>
              <input type="text" required className="input-glass" placeholder="e.g. 1234" />
            </div>
            <div>
              <label className="block text-sm font-medium text-white/70 mb-2">Payment Screenshot *</label>
              <input type="file" accept="image/*" required onChange={e => setScreenshot(e.target.files?.[0] || null)} className="block w-full text-sm text-white/50 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-bold file:bg-amber-400 file:text-slate-900 hover:file:bg-amber-500" />
              {screenshot && <p className="text-sm text-emerald-400 mt-1">✓ {screenshot.name} selected</p>}
            </div>
            <div className="bg-amber-400/10 border border-amber-400/20 rounded-xl p-4 text-sm text-amber-400/80">
              <strong>Important:</strong> Your payment will be manually verified within 24 hours. Credits will be added after approval.
            </div>
          </div>
          <div className="flex gap-4 mt-6">
            <button type="button" onClick={() => setStep(2)} className="flex-1 py-3 rounded-xl border border-white/20 text-white font-semibold hover:bg-white/10 transition">Back</button>
            <button type="submit" className="btn-gold flex-1">Submit for Verification</button>
          </div>
        </form>
      )}
    </main>
  );
}
