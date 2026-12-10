import React from 'react';

export default function LogoCloud() {
  const brands = [
    { name: 'Stripe', logo: 'STRIPE' },
    { name: 'Linear', logo: 'LINEAR' },
    { name: 'Vercel', logo: 'VERCEL' },
    { name: 'Retool', logo: 'RETOOL' },
    { name: 'Figma', logo: 'FIGMA' },
    { name: 'Loom', logo: 'LOOM' },
  ];

  return (
    <section className="py-14 bg-[#020617] border-y border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold tracking-widest text-slate-400 uppercase mb-8">
          TRUSTED BY DATA LEADERS & FASTEST-GROWING TECH UNICORNS
        </p>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 items-center justify-center">
          {brands.map((brand, i) => (
            <div key={i} className="flex items-center justify-center">
              <span className="text-slate-500 font-extrabold text-xl tracking-wider hover:text-slate-300 transition cursor-pointer">
                {brand.logo}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}