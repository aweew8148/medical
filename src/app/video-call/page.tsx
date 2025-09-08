import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Phone, Video } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const doctors = [
  { id: 1, name: "Dr. Evelyn Reed", specialty: "Cardiology", avatar: "https://picsum.photos/100/100?random=1", status: "online" },
  { id: 2, name: "Dr. Marcus Chen", specialty: "Dermatology", avatar: "https://picsum.photos/100/100?random=2", status: "offline" },
  { id: 3, name: "Dr. Sofia Rossi", specialty: "Neurology", avatar: "https://picsum.photos/100/100?random=3", status: "online" },
  { id: 4, name: "Dr. Ben Carter", specialty: "Pediatrics", avatar: "https://picsum.photos/100/100?random=4", status: "in-call" },
  { id: 5, name: "Dr. Chloe Park", specialty: "Oncology", avatar: "https://picsum.photos/100/100?random=5", status: "online" },
  { id: 6, name: "Dr. Alex Johnson", specialty: "General Practice", avatar: "https://picsum.photos/100/100?random=6", status: "offline" },
];

export default function VideoCallPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Real-time Consultation</h1>
        <p className="text-muted-foreground">Connect with available doctors for a video or audio call.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {doctors.map(doctor => (
          <Card key={doctor.id} className="flex flex-col">
            <CardHeader className="flex-grow">
              <div className="flex items-start gap-4">
                <div className="relative">
                  <Image src={doctor.avatar} width={80} height={80} alt={doctor.name} className="rounded-full" data-ai-hint="doctor person"/>
                  <Badge 
                    variant={
                      doctor.status === 'online' ? 'default' :
                      doctor.status === 'in-call' ? 'destructive' :
                      'secondary'
                    }
                    className="absolute bottom-0 right-0 capitalize border-2 border-background"
                  >
                    {doctor.status}
                  </Badge>
                </div>
                <div>
                  <h3 className="text-xl font-semibold">{doctor.name}</h3>
                  <p className="text-muted-foreground">{doctor.specialty}</p>
                </div>
              </div>
            </CardHeader>
            <CardFooter className="grid grid-cols-2 gap-2">
              <Button disabled={doctor.status !== 'online'}>
                <Video className="mr-2 h-4 w-4" /> Video Call
              </Button>
              <Button disabled={doctor.status !== 'online'} variant="outline">
                <Phone className="mr-2 h-4 w-4" /> Audio Call
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}
