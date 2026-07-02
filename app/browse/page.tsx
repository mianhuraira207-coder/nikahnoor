"use client";
import { useState } from "react";
import { countries } from "@/lib/countries";

const dummyProfiles = [
  { id: "1", name: "Ayesha K.", age: 24, country: "Pakistan", city: "Lahore", religion: "Islam", profession: "Doctor", education: "MBBS", gender: "Female", verified: true },
  { id: "2", name: "Ahmed R.", age: 28, country: "Pakistan", city: "Karachi", religion: "Islam", profession: "Engineer", education: "Bachelor", gender: "Male", verified: true },
  { id: "3", name: "Priya S.", age: 26, country: "India", city: "Mumbai", religion: "Hinduism", profession: "Teacher", education: "Master", gender: "Female", verified: false },
  { id: "4", name: "Omar H.", age: 30, country: "Saudi Arabia", city: "Riyadh", religion: "Islam", profession: "Business", education: "Bachelor", gender: "Male", verified: true },
  { id: "5", name: "Fatima A.", age: 22, country: "UAE", city: "Dubai", religion: "Islam", profession: "Designer", education: "Bachelor", gender: "Female", verified: true },
  { id: "6", name: "John D.", age: 29, country: "United States", city: "New York", religion: "Christianity", profession: "Developer", education: "Master", gender: "Male", verified: false },
];

export default function BrowsePage() {
  const [filters, setFilters] = useState({ country: "", gender: "", minAge: "", maxAge: "", religion: "" });
  const [showFilters, setShowFilters] = useState(false);

  const filtered = dummyProfiles.filter(p => {
    return (!filters.country || p.country === filters.country) &&
           (!filters.gender || p.gender === filters.gender) &&
           (!filters.religion || p.religion === filters.religion) &&
           (!filters.minAge || p.age >= parseInt(filters.minAge)) &&
           (!filters.maxAge || p.age <= parseInt(filters.maxAge));
  });

  return (
    <main className="max-w-7xl mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="font-display text-4xl font-bold text-white mb-2">Browse Profiles</h1>
        <p className="text-white/50">Find your perfect match from verified profiles worldwide</p>
      </div>

      {/* Filter Toggle (Mobile) */}
      <button
        onClick={() => setShowFilters(!showFilters)}
        className="md:hidden w-full mb-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-medium flex items-center justify-center gap-2"
      >
        <span>🔍</span> Filters
      </button>

      {/* Filters */}
      <div className={`card-3d p-6 mb-8 ${showFilters ? 'block' : 'hidden md:block'}`}>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <select className="input-glass" value={filters.country} onChange={e => setFilters({...filters, country: e.target.value})}>
            <option value="">All Countries</option>
            {countries.map(c => <option key={c.code} value={c.name} className="bg-slate-900">{c.name}</option>)}
          </select>
          <select className="input-glass" value={filters.gender} onChange={e => setFilters({...filters, gender: e.target.value})}>
            <option value="">All Genders</option>
            <option value="Male" className="bg-slate-900">Male</option>
            <option value="Female" className="bg-slate-900">Female</option>
          </select>
          <select className="input-glass" value={filters.religion} onChange={e => setFilters({...filters, religion: e.target.value})}>
            <option value="">All Religions</option>
            <option value="Islam" className="bg-slate-900">Islam</option>
            <option value="Christianity" className="bg-slate-900">Christianity</option>
            <option value="Hinduism" className="bg-slate-900">Hinduism</option>
            <option value="Sikhism" className="bg-slate-900">Sikhism</option>
          </select>
          <input type="number" placeholder="Min Age" className="input-glass" value={filters.minAge} onChange={e => setFilters({...filters, minAge: e.target.value})} />
          <input type="number" placeholder="Max Age" className="input-glass" value={filters.maxAge} onChange={e => setFilters({...filters, maxAge: e.target.value})} />
        </div>
      </div>

      {/* Results Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filtered.map((profile, i) => (
          <div key={profile.id} className="profile-glow card-3d overflow-hidden group" style={{ animationDelay: `${i * 0.1}s` }}>
            <div className="h-52 bg-gradient-to-br from-amber-400/20 via-rose-400/20 to-purple-400/20 flex items-center justify-center relative overflow-hidden">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-300 to-amber-500 flex items-center justify-center text-4xl shadow-lg shadow-amber-500/30 group-hover:scale-110 transition-transform duration-500">
                {profile.gender === "Female" ? "👩" : "👨"}
              </div>
              {profile.verified && (
                <div className="absolute top-3 right-3 px-2 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-400 text-xs font-bold flex items-center gap-1">
                  <span>✓</span> Verified
                </div>
              )}
            </div>
            <div className="p-5">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg text-white">{profile.name}</h3>
                <span className="bg-amber-400/20 text-amber-400 text-xs font-bold px-2 py-1 rounded-lg">{profile.age}</span>
              </div>
              <p className="text-white/60 text-sm mb-1">{profile.profession}</p>
              <p className="text-white/40 text-sm mb-4">{profile.city}, {profile.country}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="bg-white/5 text-white/60 text-xs px-3 py-1 rounded-full border border-white/10">{profile.religion}</span>
                <span className="bg-white/5 text-white/60 text-xs px-3 py-1 rounded-full border border-white/10">{profile.education}</span>
              </div>
              <a href={`/profile/${profile.id}/`} className="block text-center py-3 rounded-xl bg-gradient-to-r from-amber-400/20 to-amber-600/20 border border-amber-400/30 text-amber-400 font-semibold hover:from-amber-400/30 hover:to-amber-600/30 transition-all">
                View Profile
              </a>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-bold text-white mb-2">No profiles found</h3>
          <p className="text-white/50">Try adjusting your filters to see more results</p>
        </div>
      )}
    </main>
  );
}
