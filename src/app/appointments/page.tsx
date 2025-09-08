import AppointmentScheduler from "@/components/appointment-scheduler";
import { Card, CardContent } from "@/components/ui/card";

export default function AppointmentsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Schedule Appointment</h1>
        <p className="text-muted-foreground">Book a new appointment with one of our specialists in just a few clicks.</p>
      </div>
      <AppointmentScheduler />
    </div>
  )
}
