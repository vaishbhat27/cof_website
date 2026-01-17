"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';
import { AnimatedWrapper } from '@/components/animated-wrapper';
import { ArrowDown } from 'lucide-react';

export default function HeroSection() {
  const [scrollY, setScrollY] = useState(0);

  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-coffee');

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden bg-background">
      <div className="container grid max-w-7xl grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="z-10 flex flex-col items-start space-y-6 text-center md:text-left">
          <AnimatedWrapper>
            <h1 className="font-headline text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
              Where Every Sip is a Story.
            </h1>
          </AnimatedWrapper>
          <AnimatedWrapper delay={200}>
            <p className="max-w-prose text-lg text-muted-foreground">
              Discover a moment of tranquility and the finest artisanal coffee at Coffee, etc. Freshly roasted, expertly brewed, just for you.
            </p>
          </AnimatedWrapper>
          <AnimatedWrapper delay={400}>
            <Button asChild size="lg" className="group">
              <Link href="#menu">
                Explore Our Menu
                <ArrowDown className="ml-2 h-5 w-5 transition-transform group-hover:translate-y-1" />
              </Link>
            </Button>
          </AnimatedWrapper>
        </div>
        
        <div className="relative h-[60vh] md:h-[80vh] w-full">
            {heroImage && (
              <div 
                className="absolute inset-0 transition-transform duration-300 ease-out"
                style={{ transform: `translateY(${scrollY * 0.15}px)` }}
              >
                <Image
                  src={heroImage.imageUrl}
                  alt={heroImage.description}
                  fill
                  priority
                  className="object-cover rounded-lg shadow-2xl"
                  data-ai-hint={heroImage.imageHint}
                />
              </div>
            )}
        </div>
      </div>
    </section>
  );
}
