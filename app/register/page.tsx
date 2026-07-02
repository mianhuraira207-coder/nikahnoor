"use client";
import { useState } from "react";
import { countries, getRegionFields } from "@/lib/countries";

export default function RegisterPage() {
  const [step, setStep] = useState(1);
  const [countryCode, setCountryCode] = useState("");
  const [formData, setFormData] = useState<any>({});
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  const regionFields = countryCode ? getRegionFields(countryCode) : [];
  const selectedCountry = countries.find(c => c.code === countryCode);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setMessage("Profile created successfully! (Connect Supabase to make this live)");
      setSubmitting(false);
    }, 1500);
  };

  const universalFields = [
    { name: "fullName", label: "Full Name", type: "text", required: true },
    { name: "email", label: "Email", type: "email", required: true },
    { name: "password", label: "Password", type: "password", required: true },
    { name: "gender", label: "Gender", type: "select", options: ["Male", "Female"], required: true },
    { name: "dateOfBirth", label: "Date of Birth", type: "date", required: true },
    { name: "city", label: "City", type: "text", required: true },
    { name: "religion", label: "Religion", type: "select", options: ["Islam", "Christianity", "Hinduism", "Sikhism", "Buddhism", "Other"], required: true },
    { name: "sect", label: "Sect / Denomination", type: "text", required: false },
    { name: "education", label: "Education Level", type: "select", options: ["High School", "Bachelor", "Master", "PhD", "Other"], required: true },
    { name: "profession", label: "Profession", type: "text", required: true },
    { name: "income", label: "Income Bracket", type: "select", options: ["Under $10k", "$10k-$30k", "$30k-$60k", "$60k-$100k", "$100k+"], required: false },
    { name: "bio", label: "About Me", type: "textarea", required: false },
    { name: "phone", label: "Phone (private)", type: "tel", required: true },
  ];

  return (
    <main className="max-w-3xl mx-auto px-6 py-12">
      <div className="text-center mb-10">
        <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-3">Create Your Profile</h1>
        <p className="text-white/50">Step {step} of 2 — Your journey begins here</p>
      </div>

      {/* Progress Bar */}
      <div className="flex gap-2 mb-10 max-w-md mx-auto">
        <div className={`h-2 flex-1 rounded-full transition-all ${step >= 1 ? "bg-gradient-to-r from-amber-400 to-amber-600" : "bg-white/10"}`} />
        <div className={`h-2 flex-1 rounded-full transition-all ${step >= 2 ? "bg-gradient-to-r from-amber-400 to-amber-600" : "bg-white/10"}`} />
      </div>

      {message && (
        <div className="card-3d border-emerald-400/30 bg-emerald-400/10 p-6 mb-8 text-center">
          <div className="text-3xl mb-2">✨</div>
          <p className="text-emerald-400 font-semibold">{message}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="card-3d p-8 md:p-10">
        {step === 1 && (
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-slate-900 font-bold">1</div>
              <h2 className="text-xl font-bold text-white">Basic Information</h2>
            </div>

            <div>
              <label className="block text-sm font-medium text-white/70 mb-2">Country *</label>
              <select name="country" required value={countryCode} onChange={(e) => { setCountryCode(e.target.value); handleChange(e); }} className="input-glass">
                <option value="" className="bg-slate-900">Select Country</option>
                {countries.map(c => <option key={c.code} value={c.code} className="bg-slate-900">{c.name}</option>)}
              </select>
            </div>

            {universalFields.map((field) => (
              <div key={field.name}>
                <label className="block text-sm font-medium text-white/70 mb-2">{field.label} {field.required && <span className="text-amber-400">*</span>}</label>
                {field.type === "select" ? (
                  <select name={field.name} required={field.required} onChange={handleChange} className="input-glass">
                    <option value="" className="bg-slate-900">Select {field.label}</option>
                    {field.options?.map(o => <option key={o} value={o} className="bg-slate-900">{o}</option>)}
                  </select>
                ) : field.type === "textarea" ? (
                  <textarea name={field.name} rows={3} onChange={handleChange} className="input-glass resize-none" placeholder={`Tell us about yourself...`} />
                ) : (
                  <input type={field.type} name={field.name} required={field.required} onChange={handleChange} className="input-glass" placeholder={`Enter your ${field.label.toLowerCase()}`} />
                )}
              </div>
            ))}

            <button type="button" onClick={() => setStep(2)} className="btn-gold w-full mt-4" disabled={!countryCode}>
              Continue to Cultural Details →
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-slate-900 font-bold">2</div>
              <h2 className="text-xl font-bold text-white">Cultural Details {selectedCountry && <span className="text-amber-400">— {selectedCountry.name}</span>}</h2>
            </div>

            {regionFields.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-4">
                {regionFields.map((field: any) => (
                  <div key={field.name} className={field.type === "text" ? "md:col-span-2" : ""}>
                    <label className="block text-sm font-medium text-white/70 mb-2">{field.label}</label>
                    {field.type === "select" ? (
                      <select name={field.name} onChange={handleChange} className="input-glass">
                        <option value="" className="bg-slate-900">Select {field.label}</option>
                        {field.options?.map((o: string) => <option key={o} value={o} className="bg-slate-900">{o}</option>)}
                      </select>
                    ) : (
                      <input type="text" name={field.name} onChange={handleChange} className="input-glass" placeholder={`Enter ${field.label.toLowerCase()}`} />
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="text-4xl mb-3">🌍</div>
                <p className="text-white/50">No additional cultural fields for this country.</p>
              </div>
            )}

            <div className="card-3d border-amber-400/20 p-6 mt-6">
              <label className="block text-sm font-medium text-white/70 mb-3">Profile Photo * <span className="text-white/40 text-xs">(Face clearly visible)</span></label>
              <div className="border-2 border-dashed border-white/20 rounded-2xl p-8 text-center hover:border-amber-400/50 transition-colors cursor-pointer">
                <div className="text-4xl mb-3">📸</div>
                <p className="text-white/50 text-sm">Drag & drop or click to upload</p>
                <p className="text-white/30 text-xs mt-1">Max 5MB · JPG, PNG, WebP</p>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <button type="button" onClick={() => setStep(1)} className="flex-1 py-4 rounded-2xl border border-white/20 text-white font-semibold hover:bg-white/10 transition-all">
                ← Back
              </button>
              <button type="submit" disabled={submitting} className="btn-gold flex-1">
                {submitting ? "Creating..." : "Create Profile ✨"}
              </button>
            </div>
          </div>
        )}
      </form>
    </main>
  );
}
