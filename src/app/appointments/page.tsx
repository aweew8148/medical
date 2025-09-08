import AppointmentScheduler from "@/components/appointment-scheduler";
import { Card, CardContent } from "@/components/ui/card";

export default function AppointmentsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Appointments</h1>
        <p className="text-muted-foreground">Schedule and manage your appointments with our specialists.</p>
      </div>
      <Card>
        <CardContent className="p-4 md:p-6">
          <AppointmentScheduler />
        </CardContent>
      </Card>
    </div>
  )
}
