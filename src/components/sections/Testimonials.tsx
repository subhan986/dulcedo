
"use client";

import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    quote: "LaunchPad Lite transformed how we approach our landing pages. The AI content tool is a game changer for our speed to market.",
    author: "Sarah Jenkins",
    role: "CEO at TechFlow",
    imgId: "testimonial-1"
  },
  {
    quote: "The cleanest UI components I've ever used. It's rare to find a kit that's both professional and incredibly easy to customize.",
    author: "Marcus Aurelius",
    role: "Founding Engineer",
    imgId: "testimonial-2"
  },
  {
    quote: "Scaling our startup felt daunting until we moved to this platform. The performance is rock solid and our leads have doubled.",
    author: "Elena Rodriguez",
    role: "Marketing Director",
    imgId: "testimonial-3"
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl font-bold font-headline text-primary">Trusted by Innovators</h2>
          <p className="text-muted-foreground">Join thousands of creators building the future.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => {
            const img = PlaceHolderImages.find(p => p.id === t.imgId);
            return (
              <Card key={idx} className="border-none shadow-md bg-white hover:shadow-lg transition-shadow">
                <CardContent className="pt-8 pb-8 px-8 space-y-6">
                  <Quote className="h-8 w-8 text-secondary/20 fill-secondary/20" />
                  <p className="text-lg italic text-muted-foreground leading-relaxed">
                    "{t.quote}"
                  </p>
                  <div className="flex items-center space-x-4">
                    <Avatar className="h-12 w-12 border-2 border-primary/10">
                      <AvatarImage src={img?.imageUrl} alt={t.author} />
                      <AvatarFallback>{t.author[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="font-bold text-foreground">{t.author}</h4>
                      <p className="text-sm text-muted-foreground">{t.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
