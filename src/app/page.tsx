import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Stethoscope, Video, Siren } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import HealthTipGenerator from "@/components/health-tip-generator";

export default function Home() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Welcome, Jane!</h1>
        <p className="text-muted-foreground">Here's your health dashboard for today.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Daily Health Tip</CardTitle>
            <CardDescription>A personalized tip to keep you healthy.</CardDescription>
          </CardHeader>
          <CardContent>
            <HealthTipGenerator />
          </CardContent>
        </Card>

        <Card className="flex flex-col justify-between">
          <CardHeader>
            <div className="flex items-center gap-4">
              <Image src="https://picsum.photos/80" width={80} height={80} alt="Doctor" className="rounded-full" data-ai-hint="doctor person" />
              <div>
                <CardTitle>Dr. Amelia Grant</CardTitle>
                <CardDescription>Cardiologist</CardDescription>
                <p className="text-sm mt-1 text-primary font-semibold">Next appointment: Tomorrow, 10:30 AM</p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full">
              <Link href="/appointments">View All Appointments</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="hover:border-primary transition-colors">
          <Link href="/appointments" className="block h-full p-6">
            <Calendar className="w-8 h-8 mb-4 text-primary" />
            <h3 className="font-semibold">Appointments</h3>
            <p className="text-sm text-muted-foreground">Schedule & view visits</p>
          </Link>
        </Card>
        <Card className="hover:border-primary transition-colors">
          <Link href="/prescriptions" className="block h-full p-6">
            <Stethoscope className="w-8 h-8 mb-4 text-primary" />
            <h3 className="font-semibold">Prescriptions</h3>
            <p className="text-sm text-muted-foreground">Access your e-prescriptions</p>
          </Link>
        </Card>
        <Card className="hover:border-primary transition-colors">
          <Link href="/video-call" className="block h-full p-6">
            <Video className="w-8 h-8 mb-4 text-primary" />
            <h3 className="font-semibold">Video Call</h3>
            <p className="text-sm text-muted-foreground">Consult with doctors online</p>
          </Link>
        </Card>
        <Card className="bg-destructive/20 border-destructive hover:bg-destructive/30 transition-colors">
          <Link href="/emergency" className="block h-full p-6">
            <Siren className="w-8 h-8 mb-4 text-destructive" />
            <h3 className="font-semibold text-destructive-foreground">Emergency</h3>
            <p className="text-sm text-destructive-foreground/80">Get immediate help</p>
          </Link>
        </Card>
      </div>
    </div>
  );
}
