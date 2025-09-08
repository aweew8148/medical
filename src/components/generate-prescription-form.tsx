"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { generateEMedicalPrescription, GenerateEMedicalPrescriptionOutput } from "@/ai/flows/generate-e-medical-prescriptions";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Pill, NotebookPen, Download } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  patientInformation: z.string().min(10, "Please provide detailed patient information."),
  symptoms: z.string().min(10, "Please describe the symptoms."),
});

export default function GeneratePrescriptionForm() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GenerateEMedicalPrescriptionOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      patientInformation: "",
      symptoms: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);
    try {
      const res = await generateEMedicalPrescription(values);
      setResult(res);
      toast({
        title: "Prescription Generated",
        description: "AI-suggested prescription is ready for review.",
      });
    } catch (error) {
      console.error(error);
      toast({
        title: "Generation Failed",
        description: "Could not generate prescription. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }

  const handleDownload = () => {
    if (!result) return;

    const prescriptionText = `
E-Medical Prescription
======================

Patient Information:
${form.getValues("patientInformation")}

Symptoms:
${form.getValues("symptoms")}

----------------------

Suggested Medications:
${result.suggestedMedications}

Additional Recommendations:
${result.additionalRecommendations}
`;
    const blob = new Blob([prescriptionText.trim()], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "e-prescription.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Generate E-Medical Prescription</CardTitle>
        <CardDescription>
          For use by medical professionals. Enter patient details to get AI-powered medication suggestions.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-2 gap-8">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="patientInformation"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Patient Information</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., John Doe, 45, Male. History of hypertension. Allergic to penicillin..." {...field} rows={5} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="symptoms"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Symptoms</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., Persistent cough for 3 days, mild fever, headache..." {...field} rows={5} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={loading} className="w-full">
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Generate Prescription
              </Button>
            </form>
          </Form>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold">Generated Result</h3>
              {result && (
                <Button variant="outline" size="sm" onClick={handleDownload}>
                  <Download className="mr-2 h-4 w-4" />
                  Download
                </Button>
              )}
            </div>
            {loading && (
              <div className="flex items-center justify-center h-full rounded-md border border-dashed py-12">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </div>
            )}
            {result && (
              <Card className="bg-muted/50">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base"><Pill /> Suggested Medications</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="whitespace-pre-wrap text-sm">{result.suggestedMedications}</p>
                </CardContent>
                <CardHeader className="pt-0">
                    <CardTitle className="flex items-center gap-2 text-base"><NotebookPen /> Additional Recommendations</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="whitespace-pre-wrap text-sm">{result.additionalRecommendations}</p>
                </CardContent>
              </Card>
            )}
            {!loading && !result && (
               <div className="flex items-center justify-center h-full rounded-md border border-dashed">
                <p className="text-muted-foreground text-center p-4">Results will appear here after generation.</p>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
