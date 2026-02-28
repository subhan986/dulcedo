
"use client";

import { Shield, Zap, Globe, Cpu } from "lucide-react";

const FEATURES = [
  {
    title: "Instant Scaling",
    description: "Our infrastructure grows with you, handling millions of requests without breaking a sweat.",
    icon: Zap,
    color: "text-blue-500",
  },
  {
    title: "Global Reach",
    description: "Edge network presence in over 100 countries ensures ultra-low latency for every user.",
    icon: Globe,
    color: "text-purple-500",
  },
  {
    title: "Secure by Default",
    description: "Enterprise-grade encryption and automated security patches keep your data protected 24/7.",
    icon: Shield,
    color: "text-green-500",
  },
  {
    title: "AI Integration",
    description: "Leverage built-in generative AI to craft perfect messaging and optimize user flows.",
    icon: Cpu,
    color: "text-indigo-500",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-white/50">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline text-primary">Powerful Features</h2>
          <p className="text-lg text-muted-foreground">
            Everything you need to take your digital products from zero to one, and beyond.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURES.map((feature, idx) => (
            <div
              key={idx}
              className="group p-8 rounded-2xl bg-background border transition-all hover:shadow-xl hover:-translate-y-1"
            >
              <div className={`mb-4 p-3 rounded-xl bg-muted w-fit group-hover:bg-primary/10 transition-colors`}>
                <feature.icon className={`h-6 w-6 ${feature.color}`} />
              </div>
              <h3 className="text-xl font-bold mb-2 font-headline">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
