"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Upload, FileCheck2, Loader2 } from "lucide-react";
import { useState, useRef } from "react";
import { useToast } from "@/hooks/use-toast";

const mockParsedPrescription = {
    patientName: "Jane Doe",
    doctorName: "Dr. Gregory House",
    date: "2024-07-29",
    medications: [
        { name: "Amoxicillin 500mg", dosage: "1 tablet", frequency: "Twice a day for 7 days" },
        { name: "Ibuprofen 200mg", dosage: "1-2 tablets", frequency: "As needed for pain" },
    ],
    notes: "Finish the full course of antibiotics. Stay hydrated."
}

export default function PrescriptionReader() {
  const [isUploading, setIsUploading] = useState(false);
  const [fileName, setFileName] = useState("");
  const [parsedData, setParsedData] = useState<typeof mockParsedPrescription | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFileName(file.name);
      setIsUploading(true);
      setParsedData(null);
      // Simulate parsing
      setTimeout(() => {
        setParsedData(mockParsedPrescription);
        setIsUploading(false);
        toast({ title: "Success", description: "Prescription scanned and saved." });
      }, 2000);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Doctor Prescription Reader</CardTitle>
        <CardDescription>
          Upload a photo or scan of your physical prescription to digitize it.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <Card className="border-dashed">
          <CardContent className="p-6 text-center">
            <div className="flex flex-col items-center gap-4">
              <Upload className="w-12 h-12 text-muted-foreground" />
              <p className="text-muted-foreground">
                {fileName ? `Selected file: ${fileName}` : "Drag & drop a file here, or click to select a file"}
              </p>
              <Input
                type="file"
                className="hidden"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*,.pdf"
              />
              <Button onClick={handleUploadClick} disabled={isUploading}>
                {isUploading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Upload className="mr-2 h-4 w-4" />}
                {isUploading ? "Scanning..." : "Upload Prescription"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {parsedData && (
          <Card className="bg-muted/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><FileCheck2 /> Scanned Prescription</CardTitle>
              <CardDescription>Patient: {parsedData.patientName} | Doctor: {parsedData.doctorName} | Date: {parsedData.date}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold">Medications</h4>
                <ul className="list-disc pl-5 space-y-1 mt-2 text-sm">
                  {parsedData.medications.map((med, index) => (
                    <li key={index}>
                      <strong>{med.name}</strong> - {med.dosage}, {med.frequency}.
                    </li>
                  ))}
                </ul>
              </div>
               {parsedData.notes && (
                 <div>
                    <h4 className="font-semibold">Doctor's Notes</h4>
                    <p className="mt-1 text-sm">{parsedData.notes}</p>
                 </div>
               )}
               <Button className="w-full">Save to My Records</Button>
            </CardContent>
          </Card>
        )}
      </CardContent>
    </Card>
  );
}
