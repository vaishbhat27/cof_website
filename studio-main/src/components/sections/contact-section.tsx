import { AnimatedWrapper } from "@/components/animated-wrapper";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

export default function ContactSection() {
  const contactDetails = [
    { icon: MapPin, text: "123 Coffee Lane, Flavor Town" },
    { icon: Phone, text: "(123) 456-7890" },
    { icon: Mail, text: "hello@coffeeetc.com" },
  ];

  const businessHours = [
    { days: "Monday - Friday", hours: "7:00 AM - 7:00 PM" },
    { days: "Saturday", hours: "8:00 AM - 8:00 PM" },
    { days: "Sunday", hours: "8:00 AM - 6:00 PM" },
  ];

  return (
    <section id="contact" className="py-24 sm:py-32 bg-secondary">
      <div className="container mx-auto max-w-7xl px-6 lg:px-8">
        <AnimatedWrapper className="text-center mb-16">
          <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">Get in Touch</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            We'd love to hear from you. Stop by for a coffee or send us a message.
          </p>
        </AnimatedWrapper>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <AnimatedWrapper>
            <div className="space-y-12">
              <div>
                <h3 className="font-headline text-2xl font-semibold mb-4">Contact Information</h3>
                <ul className="space-y-4 text-lg text-muted-foreground">
                  {contactDetails.map((detail, index) => (
                    <li key={index} className="flex items-center gap-4">
                      <detail.icon className="h-6 w-6 text-accent" />
                      <span>{detail.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-headline text-2xl font-semibold mb-4 flex items-center gap-3">
                  <Clock className="h-6 w-6 text-accent" />
                  Hours of Operation
                </h3>
                <ul className="space-y-2 text-lg text-muted-foreground">
                  {businessHours.map((item, index) => (
                    <li key={index} className="flex justify-between">
                      <span>{item.days}</span>
                      <span className="font-medium text-foreground">{item.hours}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </AnimatedWrapper>
          
          <AnimatedWrapper delay={200}>
            <form action="#" method="POST" className="space-y-6">
              <div>
                <Label htmlFor="name" className="text-base">Full Name</Label>
                <div className="mt-2">
                  <Input type="text" name="name" id="name" autoComplete="name" />
                </div>
              </div>
              <div>
                <Label htmlFor="email" className="text-base">Email</Label>
                <div className="mt-2">
                  <Input type="email" name="email" id="email" autoComplete="email" />
                </div>
              </div>
              <div>
                <Label htmlFor="message" className="text-base">Message</Label>
                <div className="mt-2">
                  <Textarea name="message" id="message" rows={4} />
                </div>
              </div>
              <div>
                <Button type="submit" className="w-full" size="lg">Send Message</Button>
              </div>
            </form>
          </AnimatedWrapper>
        </div>
      </div>
    </section>
  );
}
