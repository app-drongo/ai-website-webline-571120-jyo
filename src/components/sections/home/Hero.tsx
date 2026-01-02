'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, CheckCircle, Globe, Zap } from 'lucide-react';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_HERO = {
  title: 'Streamlined Web Solutions for Modern Business',
  subtitle:
    'Connect your business to endless possibilities online with reliable, efficient web solutions tailored to your unique needs.',
  ctaText: 'Start Your Project',
  ctaHref: '/contact',
  secondaryCtaText: 'View Our Work',
  secondaryCtaHref: '/portfolio',
  logoUrl:
    'https://pub-60de11c8c43b49ea9bd786eb6273aa91.r2.dev/98aa96c4f5fd12ce91f54af82dce3f52.png',
  logoAlt: 'Webline Logo',
  features: ['Reliable & Efficient', 'Tailored Solutions', 'Seamless Integration'],
  trustBadge: 'Trusted by 200+ businesses',
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handlePrimaryCTA = () => {
    navigate(config.ctaHref);
  };

  const handleSecondaryCTA = () => {
    navigate(config.secondaryCtaHref);
  };

  return (
    <section
      id="hero"
      className="bg-background text-foreground min-h-screen flex items-center py-20"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Logo */}
          <div className="flex justify-center mb-12">
            <div
              className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              <Image
                src={config.logoUrl}
                alt={config.logoAlt}
                width={120}
                height={40}
                className="h-10 w-auto object-contain"
                data-editable-src="logoUrl"
                priority
              />
            </div>
          </div>

          {/* Main Content */}
          <div className="text-center space-y-8">
            {/* Title */}
            <div
              className={`transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight">
                <span data-editable="title">{config.title}</span>
              </h1>
            </div>

            {/* Subtitle */}
            <div
              className={`transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              <p className="text-lg sm:text-xl lg:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
                <span data-editable="subtitle">{config.subtitle}</span>
              </p>
            </div>

            {/* Features */}
            <div
              className={`transition-all duration-700 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                {config.features.map((feature, idx) => (
                  <Badge
                    key={idx}
                    variant="secondary"
                    className="bg-muted text-muted-foreground px-4 py-2 text-sm font-medium"
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    <span data-editable={`features[${idx}]`}>{feature}</span>
                  </Badge>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div
              className={`transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button
                  size="lg"
                  onClick={handlePrimaryCTA}
                  data-editable-href="ctaHref"
                  data-href={config.ctaHref}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg font-semibold group"
                >
                  <span data-editable="ctaText">{config.ctaText}</span>
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  onClick={handleSecondaryCTA}
                  data-editable-href="secondaryCtaHref"
                  data-href={config.secondaryCtaHref}
                  className="border-border text-foreground hover:bg-accent hover:text-accent-foreground px-8 py-6 text-lg font-semibold"
                >
                  <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
                </Button>
              </div>
            </div>

            {/* Trust Badge */}
            <div
              className={`transition-all duration-700 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              <Card className="bg-card border-border max-w-md mx-auto">
                <CardContent className="p-6">
                  <div className="flex items-center justify-center space-x-3">
                    <div className="flex items-center space-x-1">
                      <Globe className="w-5 h-5 text-primary" />
                      <Zap className="w-5 h-5 text-primary" />
                    </div>
                    <p className="text-card-foreground font-medium">
                      <span data-editable="trustBadge">{config.trustBadge}</span>
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
