
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Stethoscope, Video, Siren, HeartPulse, Pill, Activity } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import HealthTipGenerator from "@/components/health-tip-generator";
import VitalsChart from "@/components/vitals-chart";
import { useEffect, useState } from "react";

export default function Home() {
  const [date, setDate] = useState<Date | null>(null);

  useEffect(() => {
    setDate(new Date());
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold font-headline">Welcome, Jane!</h1>
          <p className="text-muted-foreground">Here's your health dashboard for today.</p>
        </div>
        <Button>
          <Calendar className="mr-2" />
          {date ? `Today: ${date.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}` : 'Loading...'}
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Heart Rate</CardTitle>
              <HeartPulse className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">78 BPM</div>
              <p className="text-xs text-muted-foreground">Normal</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Medications</CardTitle>
              <Pill className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">2 / 3 Taken</div>
              <p className="text-xs text-muted-foreground">Next: Lisinopril at 8 PM</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Activity</CardTitle>
              <Activity className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">6,520 Steps</div>
              <p className="text-xs text-muted-foreground">+1,204 from yesterday</p>
            </CardContent>
          </Card>
          <Card className="bg-destructive/20 border-destructive hover:bg-destructive/30 transition-colors">
            <Link href="/emergency" className="block h-full">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-destructive-foreground">Emergency</CardTitle>
                <Siren className="w-4 h-4 text-destructive" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-destructive-foreground">Get Help Now</div>
                <p className="text-xs text-destructive-foreground/80">Immediate assistance</p>
              </CardContent>
            </Link>
          </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Heart Rate Trend</CardTitle>
            <CardDescription>Your resting heart rate over the last 7 days.</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <VitalsChart />
          </CardContent>
        </Card>
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Daily Health Tip</CardTitle>
            </CardHeader>
            <CardContent>
              <HealthTipGenerator />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <div className="flex items-center gap-4">
                <Image src="https://picsum.photos/80" width={80} height={80} alt="Doctor" className="rounded-full" data-ai-hint="doctor person" />
                <div>
                  <CardTitle>Dr. Amelia Grant</CardTitle>
                  <CardDescription>Cardiologist</CardDescription>
                  <p className="text-sm mt-1 text-primary font-semibold">Next: Tomorrow, 10:30 AM</p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full">
                <Link href="/appointments">View Appointments</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
