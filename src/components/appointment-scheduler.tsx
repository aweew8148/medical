"use client";

import { useState } from "react";
import Image from "next/image";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { User, Calendar as CalendarIcon, Clock } from "lucide-react";

const doctors = [
  { id: "1", name: "Dr. Evelyn Reed", specialty: "Cardiology", avatar: "https://picsum.photos/100/100?random=1" },
  { id: "2", name: "Dr. Marcus Chen", specialty: "Dermatology", avatar: "https://picsum.photos/100/100?random=2" },
  { id: "3", name: "Dr. Sofia Rossi", specialty: "Neurology", avatar: "https://picsum.photos/100/100?random=3" },
  { id: "4", name: "Dr. Ben Carter", specialty: "Pediatrics", avatar: "https://picsum.photos/100/100?random=4" },
];

const timeSlots = ["09:00 AM", "10:00 AM", "11:00 AM", "02:00 PM", "03:00 PM", "04:00 PM"];

export default function AppointmentScheduler() {
  const [selectedDoctorId, setSelectedDoctorId] = useState<string | undefined>();
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [time, setTime] = useState<string | null>(null);
  const { toast } = useToast();

  const handleBooking = () => {
    if (!selectedDoctorId || !date || !time) {
      toast({
        title: "Incomplete Information",
        description: "Please select a doctor, date, and time slot.",
        variant: "destructive",
      });
      return;
    }
    const doctor = doctors.find(d => d.id === selectedDoctorId);
    toast({
      title: "Appointment Booked!",
      description: `Your appointment with ${doctor?.name} is set for ${date.toLocaleDateString()} at ${time}.`,
    });
  };

  const selectedDoctor = doctors.find(d => d.id === selectedDoctorId);

  return (
    <div className="grid lg:grid-cols-3 gap-8 items-start">
      <div className="lg:col-span-2 space-y-6">
        <Card>
            <CardHeader>
                <CardTitle>1. Select Specialist and Date</CardTitle>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                     <Select value={selectedDoctorId} onValueChange={setSelectedDoctorId}>
                        <SelectTrigger className="w-full h-12">
                            <SelectValue placeholder="Select a doctor..." />
                        </SelectTrigger>
                        <SelectContent>
                            {doctors.map(doctor => (
                                <SelectItem key={doctor.id} value={doctor.id}>
                                    <div className="flex items-center gap-3">
                                        <Avatar className="w-8 h-8">
                                            <AvatarImage src={doctor.avatar} alt={doctor.name} data-ai-hint="doctor person" />
                                            <AvatarFallback>{doctor.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <p>{doctor.name}</p>
                                            <p className="text-xs text-muted-foreground">{doctor.specialty}</p>
                                        </div>
                                    </div>
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                 <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    className="rounded-md border not-prose mx-auto"
                    disabled={(day) => day < new Date(new Date().setDate(new Date().getDate() - 1))}
                />
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle>2. Choose an Available Time</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {timeSlots.map((slot) => (
                <Button
                    key={slot}
                    variant={time === slot ? 'default' : 'outline'}
                    onClick={() => setTime(slot)}
                    className="h-12 text-base"
                >
                    {slot}
                </Button>
                ))}
            </CardContent>
        </Card>
      </div>

      <Card className="lg:col-span-1 sticky top-6">
        <CardHeader>
          <CardTitle>Booking Summary</CardTitle>
          <CardDescription>Review the details before confirming.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3">
            <Avatar className="w-12 h-12">
                {selectedDoctor && <AvatarImage src={selectedDoctor.avatar} alt={selectedDoctor.name} data-ai-hint="doctor person" />}
                <AvatarFallback><User /></AvatarFallback>
            </Avatar>
            <div>
                <p className="font-semibold">{selectedDoctor?.name || 'No doctor selected'}</p>
                <p className="text-sm text-muted-foreground">{selectedDoctor?.specialty || 'Please select a specialist'}</p>
            </div>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-3">
                <CalendarIcon className="w-4 h-4 text-muted-foreground" />
                <span>{date ? date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : 'No date selected'}</span>
            </div>
            <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <span>{time || 'No time selected'}</span>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={handleBooking} className="w-full" size="lg" disabled={!selectedDoctorId || !date || !time}>
            Confirm Appointment
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
