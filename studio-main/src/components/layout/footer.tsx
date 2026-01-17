import { Coffee, Twitter, Instagram, Facebook } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  const socialLinks = [
    { icon: Twitter, href: '#', name: 'Twitter' },
    { icon: Instagram, href: '#', name: 'Instagram' },
    { icon: Facebook, href: '#', name: 'Facebook' },
  ];

  return (
    <footer className="bg-secondary">
      <div className="container max-w-7xl py-12 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0">
          <div className="flex justify-center md:justify-start items-center space-x-3">
            <Coffee className="h-7 w-7 text-accent" />
            <span className="font-headline text-2xl font-semibold">Coffee, etc.</span>
          </div>
          <div className="flex justify-center space-x-6">
            {socialLinks.map((social) => (
              <Link key={social.name} href={social.href} className="text-muted-foreground hover:text-foreground">
                <social.icon className="h-6 w-6" />
                <span className="sr-only">{social.name}</span>
              </Link>
            ))}
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Coffee, etc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
