import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { AnimatedWrapper } from '@/components/animated-wrapper';

export default function AboutSection() {
  const aboutImage = PlaceHolderImages.find(p => p.id === 'about-interior');

  return (
    <section id="about" className="py-24 sm:py-32 bg-secondary">
      <div className="container mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-12 items-center">
          <div className="relative h-96 lg:h-[600px]">
            <AnimatedWrapper>
              {aboutImage && (
                <Image
                  src={aboutImage.imageUrl}
                  alt={aboutImage.description}
                  fill
                  className="rounded-lg object-cover shadow-xl"
                  data-ai-hint={aboutImage.imageHint}
                />
              )}
            </AnimatedWrapper>
          </div>
          <div className="max-w-2xl lg:max-w-none">
            <AnimatedWrapper>
              <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">
                Our Story
              </h2>
            </AnimatedWrapper>
            <AnimatedWrapper delay={200}>
              <div className="mt-6 space-y-6 text-lg text-muted-foreground">
                <p>
                  Coffee, etc. was born from a simple idea: to create a welcoming space where the community can connect over an exceptional cup of coffee. We believe that coffee is more than just a drink; it's a ritual, a comfort, and a catalyst for conversation.
                </p>
                <p>
                  Our beans are sourced ethically from the world's best coffee-growing regions. Each batch is roasted in-house to unlock its unique flavor profile, ensuring that every cup we serve meets our high standards of quality and taste.
                </p>
              </div>
            </AnimatedWrapper>
          </div>
        </div>
      </div>
    </section>
  );
}
