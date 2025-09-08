"use client";

import { useState } from "react";
import Image from "next/image";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle } from "lucide-react";

const doctors = [
  { id: 1, name: "Dr. Evelyn Reed", specialty: "Cardiology", avatar: "https://picsum.photos/100/100?random=1" },
  { id: 2, name: "Dr. Marcus Chen", specialty: "Dermatology", avatar: "https://picsum.photos/100/100?random=2" },
  { id: 3, name: "Dr. Sofia Rossi", specialty: "Neurology", avatar: "https://picsum.photos/100/100?random=3" },
  { id: 4, name: "Dr. Ben Carter", specialty: "Pediatrics", avatar: "https://picsum.photos/100/100?random=4" },
];

const timeSlots = ["09:00 AM", "10:00 AM", "11:00 AM", "02:00 PM", "03:00 PM", "04:00 PM"];

export default function AppointmentScheduler() {
  const [selectedDoctor, setSelectedDoctor] = useState<number | null>(1);
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [time, setTime] = useState<string | null>(null);
  const { toast } = useToast();

  const handleBooking = () => {
    if (!selectedDoctor || !date || !time) {
      toast({
        title: "Incomplete Information",
        description: "Please select a doctor, date, and time slot.",
        variant: "destructive",
      });
      return;
    }
    const doctor = doctors.find(d => d.id === selectedDoctor);
    toast({
      title: "Appointment Booked!",
      description: `Your appointment with ${doctor?.name} is set for ${date.toLocaleDateString()} at ${time}.`,
    });
  };

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="space-y-6">
        <h3 className="text-xl font-semibold">1. Select a Doctor</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          {doctors.map((doctor) => (
            <Card
              key={doctor.id}
              className={`cursor-pointer transition-all ${selectedDoctor === doctor.id ? 'border-primary ring-2 ring-primary' : 'hover:border-primary/50'}`}
              onClick={() => setSelectedDoctor(doctor.id)}
            >
              <CardContent className="flex items-center gap-4 p-4">
                <Image src={doctor.avatar} width={50} height={50} alt={doctor.name} className="rounded-full" data-ai-hint="doctor person"/>
                <div>
                  <p className="font-semibold">{doctor.name}</p>
                  <p className="text-sm text-muted-foreground">{doctor.specialty}</p>
                </div>
                {selectedDoctor === doctor.id && <CheckCircle className="w-5 h-5 text-primary ml-auto" />}
              </CardContent>
            </Card>
          ))}
        </div>
        <h3 className="text-xl font-semibold">2. Pick a Date & Time</h3>
        <div className="grid md:grid-cols-2 gap-4 items-start">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            className="rounded-md border not-prose"
            disabled={(day) => day < new Date(new Date().setDate(new Date().getDate() - 1))}
          />
          <div className="grid grid-cols-2 gap-2">
            {timeSlots.map((slot) => (
              <Button
                key={slot}
                variant={time === slot ? 'default' : 'outline'}
                onClick={() => setTime(slot)}
                className="h-12"
              >
                {slot}
              </Button>
            ))}
          </div>
        </div>
      </div>

      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle>Confirm Your Booking</CardTitle>
          <CardDescription>Review the details before confirming.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 flex-grow">
          {selectedDoctor ? (
            <div className="flex items-center gap-4 p-4 rounded-md bg-muted">
              <Image src={doctors.find(d => d.id === selectedDoctor)?.avatar || ''} width={60} height={60} alt="Selected Doctor" className="rounded-full" data-ai-hint="doctor person"/>
              <div>
                <p className="font-bold text-lg">{doctors.find(d => d.id === selectedDoctor)?.name}</p>
                <p className="text-muted-foreground">{doctors.find(d => d.id === selectedDoctor)?.specialty}</p>
              </div>
            </div>
          ) : <div className="flex items-center justify-center h-24 rounded-md border border-dashed"><p className="text-muted-foreground">Select a doctor to see details.</p></div>}
          <div className="flex justify-between items-center">
            <p className="text-muted-foreground">Date:</p>
            <p className="font-semibold">{date ? date.toLocaleDateString() : 'Select a date'}</p>
          </div>
          <div className="flex justify-between items-center">
            <p className="text-muted-foreground">Time:</p>
            <p className="font-semibold">{time || 'Select a time'}</p>
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={handleBooking} className="w-full" size="lg" disabled={!selectedDoctor || !date || !time}>
            Book Appointment
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
