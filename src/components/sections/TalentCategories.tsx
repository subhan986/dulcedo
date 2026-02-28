
"use client";

export default function TalentCategories() {
  const categories = ["MODELS", "INFLUENCERS", "ATHLETES", "ENTERTAINERS", "GAMERS"];

  return (
    <section className="bg-white py-16 border-y border-black/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6">
          {categories.map((cat, i) => (
            <div key={cat} className="flex items-center group cursor-pointer">
              <span className="text-3xl md:text-5xl font-black font-editorial tracking-tighter group-hover:text-primary transition-colors">
                {cat}
              </span>
              {i < categories.length - 1 && (
                <div className="hidden md:block w-12 h-[2px] bg-black/10 ml-12" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
