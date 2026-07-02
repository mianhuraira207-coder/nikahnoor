import { countries, getCountryBySlug } from "@/lib/countries";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return countries.map(c => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const country = getCountryBySlug(params.slug);
  if (!country) return { title: "Country Not Found" };
  return {
    title: `Marriage Proposals in ${country.name} | NikahNoor`,
    description: `Find verified ${country.name} brides and grooms. Browse by city, religion, and caste. Safe matrimonial service.`,
  };
}

const dummyProfiles = [
  { id: "1", name: "Ayesha K.", age: 24, city: "Lahore", profession: "Doctor", religion: "Islam", gender: "Female" },
  { id: "2", name: "Ahmed R.", age: 28, city: "Karachi", profession: "Engineer", religion: "Islam", gender: "Male" },
  { id: "3", name: "Sana M.", age: 26, city: "Islamabad", profession: "Teacher", religion: "Islam", gender: "Female" },
];

export default function CountryPage({ params }: { params: { slug: string } }) {
  const country = getCountryBySlug(params.slug);
  if (!country) notFound();

  return (
    <main className="max-w-7xl mx-auto px-6 py-8">
      <nav className="text-sm text-white/40 mb-4">
        <a href="/" className="hover:text-amber-400 transition">Home</a> <span className="text-white/20">/</span> <span className="text-white">{country.name}</span>
      </nav>
      <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-2">Marriage Proposals in {country.name}</h1>
      <p className="text-white/50 mb-8">Find your perfect match from {country.name}. Browse verified profiles for free.</p>
      <div className="grid lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {dummyProfiles.map((p) => (
              <div key={p.id} className="profile-glow card-3d overflow-hidden group">
                <div className="h-40 bg-gradient-to-br from-amber-400/20 via-rose-400/20 to-purple-400/20 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-300 to-amber-500 flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform">{p.gender === "Female" ? "👩" : "👨"}</div>
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-white">{p.name}</h3>
                    <span className="bg-amber-400/20 text-amber-400 text-xs font-bold px-2 py-1 rounded-lg">{p.age}</span>
                  </div>
                  <p className="text-white/50 text-sm">{p.profession}</p>
                  <p className="text-white/40 text-sm mb-3">{p.city}</p>
                  <a href={`/profile/${p.id}/`} className="block text-center py-2 rounded-xl bg-amber-400/10 border border-amber-400/30 text-amber-400 text-sm font-semibold hover:bg-amber-400/20 transition">View Profile</a>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-6">
          <div className="card-3d p-6">
            <h3 className="font-bold text-white mb-3">About {country.name}</h3>
            <p className="text-white/50 text-sm">Find marriage proposals and nikah matches in {country.name}. Our platform connects you with verified profiles from {country.region}.</p>
          </div>
          <div className="card-3d p-6">
            <h3 className="font-bold text-white mb-3">Quick Stats</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-white/50"><span>Active Profiles</span><span className="font-bold text-white">1,240</span></div>
              <div className="flex justify-between text-white/50"><span>Success Stories</span><span className="font-bold text-white">89</span></div>
              <div className="flex justify-between text-white/50"><span>Cities Covered</span><span className="font-bold text-white">24</span></div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
