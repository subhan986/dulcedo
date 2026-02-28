
"use client";

import { useState } from "react";
import { aiContentSuggestionForLandingPageSection } from "@/ai/flows/ai-content-suggestion-for-landing-page-section";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Wand2, Loader2, Copy, CheckCircle2, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface AIContentToolProps {
  onSuggest: (headline: string, copy: string) => void;
}

export default function AIContentTool({ onSuggest }: AIContentToolProps) {
  const [context, setContext] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ headline: string; descriptiveCopy: string } | null>(null);
  const { toast } = useToast();

  const handleGenerate = async () => {
    if (!context) return;
    setLoading(true);
    try {
      const output = await aiContentSuggestionForLandingPageSection({ sectionContext: context });
      setResult(output);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to generate AI content. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleApply = () => {
    if (result) {
      onSuggest(result.headline, result.descriptiveCopy);
      toast({
        title: "Success",
        description: "Content applied to the hero section!",
      });
    }
  };

  return (
    <section id="ai-tool" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-bold font-headline text-primary">AI Messaging Assistant</h2>
            <p className="text-muted-foreground text-lg">
              Not sure what to say? Let our AI suggest the perfect headline and copy for your brand.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <Card className="shadow-lg border-primary/10">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wand2 className="h-5 w-5 text-secondary" />
                  Define Your Goal
                </CardTitle>
                <CardDescription>
                  Describe what your section should achieve. For example: "A hero section for a luxury travel app."
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  placeholder="Enter context for your landing page section..."
                  className="min-h-[120px] rounded-xl resize-none"
                  value={context}
                  onChange={(e) => setContext(e.target.value)}
                />
                <Button
                  onClick={handleGenerate}
                  disabled={loading || !context}
                  className="w-full bg-primary hover:bg-primary/90 text-white rounded-xl h-12"
                >
                  {loading ? <Loader2 className="animate-spin mr-2" /> : <Wand2 className="mr-2 h-4 w-4" />}
                  {loading ? "Generating..." : "Generate Content"}
                </Button>
              </CardContent>
            </Card>

            <div className="space-y-6">
              {result ? (
                <Card className="shadow-lg border-secondary/20 animate-in">
                  <CardHeader className="pb-4">
                    <CardTitle className="text-sm uppercase tracking-wider text-muted-foreground font-bold">
                      AI Suggestions
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h4 className="text-xs font-bold text-muted-foreground mb-1 uppercase tracking-widest">Headline</h4>
                      <p className="text-xl font-bold text-foreground font-headline leading-tight">
                        {result.headline}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-muted-foreground mb-1 uppercase tracking-widest">Copy</h4>
                      <p className="text-muted-foreground leading-relaxed">
                        {result.descriptiveCopy}
                      </p>
                    </div>
                    <div className="pt-4 flex gap-3">
                      <Button onClick={handleApply} className="flex-1 bg-secondary text-white rounded-xl">
                        <CheckCircle2 className="mr-2 h-4 w-4" />
                        Apply to Hero
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => {
                          navigator.clipboard.writeText(`${result.headline}\n\n${result.descriptiveCopy}`);
                          toast({ title: "Copied", description: "Copied to clipboard" });
                        }}
                        className="rounded-xl"
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <div className="h-full min-h-[300px] flex flex-col items-center justify-center border-2 border-dashed border-muted rounded-2xl bg-muted/20 p-8 text-center text-muted-foreground">
                  <Sparkles className="h-12 w-12 mb-4 opacity-20" />
                  <p>Your AI-generated content will appear here once you describe your vision.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
