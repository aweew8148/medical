"use client";

import { deliverPersonalizedHealthTips, DeliverPersonalizedHealthTipsOutput } from '@/ai/flows/deliver-personalized-health-tips';
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Lightbulb, Loader2 } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function HealthTipGenerator() {
  const [loading, setLoading] = useState(false);
  const [healthConditions, setHealthConditions] = useState("");
  const [userProfile, setUserProfile] = useState("Age: 32, Gender: Female, moderately active lifestyle.");
  const [result, setResult] = useState<DeliverPersonalizedHealthTipsOutput | null>(null);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    try {
      const res = await deliverPersonalizedHealthTips({ healthConditions: healthConditions || 'general wellness', userProfile });
      setResult(res);
    } catch (error) {
      console.error(error);
      toast({
        title: "Error",
        description: "Failed to generate health tip. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="conditions">Your current health conditions (optional)</Label>
          <Textarea
            id="conditions"
            placeholder="e.g., Seasonal allergies, high blood pressure"
            value={healthConditions}
            onChange={(e) => setHealthConditions(e.target.value)}
          />
        </div>
        <div>
          <Label htmlFor="profile">Your profile (for better tips)</Label>
          <Textarea
            id="profile"
            value={userProfile}
            onChange={(e) => setUserProfile(e.target.value)}
          />
        </div>
        <Button type="submit" disabled={loading}>
          {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Get My Tip
        </Button>
      </form>
      {result && (
        <Card className="bg-accent text-accent-foreground mt-4">
          <CardContent className="pt-6">
            <div className="flex items-start gap-4">
              <Lightbulb className="w-8 h-8 mt-1 flex-shrink-0" />
              <p className="font-medium">{result.healthTip}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
