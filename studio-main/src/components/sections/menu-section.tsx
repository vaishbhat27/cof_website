"use client";

import { useState } from 'react';
import Image from 'next/image';
import { menuData, type MenuItem, type MenuCategory } from '@/lib/menu-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { AnimatedWrapper } from '@/components/animated-wrapper';
import { cn } from '@/lib/utils';

const categories: { name: string; value: MenuCategory | 'all' }[] = [
  { name: 'All', value: 'all' },
  { name: 'Hot Drinks', value: 'hot' },
  { name: 'Cold Drinks', value: 'cold' },
  { name: 'Pastries', value: 'pastries' },
];

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory | 'all'>('all');

  const filteredMenu = activeCategory === 'all'
    ? menuData
    : menuData.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 sm:py-32">
      <div className="container mx-auto max-w-7xl px-6 lg:px-8">
        <AnimatedWrapper className="text-center">
          <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">Our Menu</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Crafted with passion, from classic comforts to new favorites.
          </p>
        </AnimatedWrapper>
        
        <AnimatedWrapper delay={200}>
          <div className="mt-12 flex justify-center flex-wrap gap-2">
            {categories.map(category => (
              <Button
                key={category.value}
                variant={activeCategory === category.value ? 'default' : 'outline'}
                size="lg"
                onClick={() => setActiveCategory(category.value)}
                className="transition-all"
              >
                {category.name}
              </Button>
            ))}
          </div>
        </AnimatedWrapper>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredMenu.map((item, index) => (
            <AnimatedWrapper key={item.id} delay={index * 100}>
              <Card className="h-full overflow-hidden group flex flex-col">
                <CardHeader>
                  <div className="overflow-hidden rounded-lg mb-4">
                    <Image
                      src={item.image.imageUrl}
                      alt={item.name}
                      width={600}
                      height={600}
                      className="object-cover aspect-square w-full h-full transition-transform duration-500 ease-in-out group-hover:scale-105"
                      data-ai-hint={item.image.imageHint}
                    />
                  </div>
                  <CardTitle className="font-headline text-2xl">{item.name}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardDescription>{item.description}</CardDescription>
                </CardContent>
                <CardFooter>
                  <p className="text-lg font-semibold text-foreground">${item.price}</p>
                </CardFooter>
              </Card>
            </AnimatedWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
