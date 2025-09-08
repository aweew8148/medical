import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Phone, MessageSquare, LifeBuoy } from "lucide-react";

export default function EmergencyPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline text-destructive">Emergency Support</h1>
        <p className="text-muted-foreground">Immediate access to emergency services and contacts. Stay calm.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-destructive/10 border-destructive">
          <CardHeader>
            <CardTitle className="text-destructive">Call Emergency Services</CardTitle>
            <CardDescription>For life-threatening situations. Connects you to local emergency number (e.g., 911).</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild size="lg" className="w-full bg-destructive hover:bg-destructive/90 text-destructive-foreground">
              <a href="tel:911" className="text-xl">
                <Phone className="mr-4 h-6 w-6" /> Call Now
              </a>
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>MediCall 24/7 Helpline</CardTitle>
            <CardDescription>For urgent medical advice and support. Our team is ready to help.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild size="lg" className="w-full">
              <a href="tel:1-800-MEDICALL">
                <LifeBuoy className="mr-4 h-6 w-6" /> Call Helpline
              </a>
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Emergency Contacts</CardTitle>
          <CardDescription>Quickly contact your saved emergency contacts.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div>
              <p className="font-semibold">John Doe (Spouse)</p>
              <p className="text-sm text-muted-foreground">+1 (555) 123-4567</p>
            </div>
            <div className="flex gap-2">
              <Button size="icon" variant="outline" asChild>
                <a href="tel:+15551234567" aria-label="Call John Doe"><Phone /></a>
              </Button>
              <Button size="icon" variant="outline" asChild>
                <a href="sms:+15551234567" aria-label="Message John Doe"><MessageSquare /></a>
              </Button>
            </div>
          </div>
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div>
              <p className="font-semibold">Dr. Evelyn Reed (Cardiologist)</p>
              <p className="text-sm text-muted-foreground">+1 (555) 765-4321</p>
            </div>
            <div className="flex gap-2">
              <Button size="icon" variant="outline" asChild>
                <a href="tel:+15557654321" aria-label="Call Dr. Evelyn Reed"><Phone /></a>
              </Button>
            </div>
          </div>
          <Button variant="outline" className="w-full">
            Manage Emergency Contacts
          </Button>
        </CardContent>
      </Card>
      
    </div>
  )
}
