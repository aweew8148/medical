import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import GeneratePrescriptionForm from "@/components/generate-prescription-form";
import PrescriptionReader from "@/components/prescription-reader";
import { Stethoscope, ScanLine } from "lucide-react";

export default function PrescriptionsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Prescriptions</h1>
        <p className="text-muted-foreground">Manage e-prescriptions and upload physical copies.</p>
      </div>
      <Tabs defaultValue="generate" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="generate">
            <Stethoscope className="mr-2 h-4 w-4" />
            Generate E-Prescription
          </TabsTrigger>
          <TabsTrigger value="upload">
            <ScanLine className="mr-2 h-4 w-4" />
            Prescription Reader
          </TabsTrigger>
        </TabsList>
        <TabsContent value="generate">
          <GeneratePrescriptionForm />
        </TabsContent>
        <TabsContent value="upload">
          <PrescriptionReader />
        </TabsContent>
      </Tabs>
    </div>
  )
}
