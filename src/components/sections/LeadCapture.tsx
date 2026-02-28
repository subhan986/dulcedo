
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Mail, Loader2, Sparkles } from "lucide-react";

export default function LeadCapture() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Success!",
        description: "You've been added to our early access list.",
      });
      setEmail("");
    }, 1500);
  };

  return (
    <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center space-y-8">
          <div className="inline-flex items-center space-x-2 bg-white/10 px-4 py-1.5 rounded-full text-sm font-medium border border-white/20">
            <Sparkles className="h-4 w-4" />
            <span>Limited Early Access</span>
          </div>
          <h2 className="text-3xl font-bold sm:text-5xl font-headline leading-tight">
            Ready to Accelerate Your Growth?
          </h2>
          <p className="text-lg opacity-90 max-w-2xl">
            Join 10,000+ forward-thinking developers and creators. Get the latest tools and insights delivered to your inbox.
          </p>

          <form onSubmit={handleSubmit} className="w-full max-w-md flex flex-col sm:flex-row gap-4">
            <div className="flex-grow relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="email"
                placeholder="Enter your work email"
                className="h-12 pl-10 bg-white text-foreground focus-visible:ring-secondary rounded-xl"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <Button
              type="submit"
              size="lg"
              disabled={loading}
              className="h-12 bg-secondary hover:bg-secondary/90 text-white font-bold px-8 rounded-xl shadow-xl transition-all"
            >
              {loading ? <Loader2 className="animate-spin" /> : "Subscribe Now"}
            </Button>
          </form>
          <p className="text-sm opacity-60">
            No spam. Unsubscribe at any time. Your privacy is our priority.
          </p>
        </div>
      </div>
    </section>
  );
}
