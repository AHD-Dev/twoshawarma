import { Suspense, lazy, useEffect } from 'react';
import { TopBar } from './components/layout/TopBar';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { MobileCallBar } from './components/layout/MobileCallBar';
import { Hero } from './components/sections/Hero';
import { TickerBand } from './components/sections/TickerBand';
import { CraftHeritage } from './components/sections/CraftHeritage';
import { Preloader } from './components/ui/Preloader';
import { ScrollTopButton } from './components/ui/ScrollTopButton';
import { useSourceGuard } from './hooks/useSourceGuard';
import { injectRestaurantSchema } from './utils/injectSchema';

const SignatureSpotlight = lazy(() =>
  import('./components/sections/SignatureSpotlight').then((m) => ({ default: m.SignatureSpotlight }))
);
const NightlyMenu = lazy(() =>
  import('./components/sections/NightlyMenu').then((m) => ({ default: m.NightlyMenu }))
);
const DeliverySteps = lazy(() =>
  import('./components/sections/DeliverySteps').then((m) => ({ default: m.DeliverySteps }))
);
const HoursAndZone = lazy(() =>
  import('./components/sections/HoursAndZone').then((m) => ({ default: m.HoursAndZone }))
);
const LocalVoices = lazy(() =>
  import('./components/sections/LocalVoices').then((m) => ({ default: m.LocalVoices }))
);
const MapSection = lazy(() =>
  import('./components/sections/MapSection').then((m) => ({ default: m.MapSection }))
);
const FaqSection = lazy(() =>
  import('./components/sections/FaqSection').then((m) => ({ default: m.FaqSection }))
);
const FinalCta = lazy(() =>
  import('./components/sections/FinalCta').then((m) => ({ default: m.FinalCta }))
);

export default function App() {
  useSourceGuard();

  useEffect(() => {
    injectRestaurantSchema();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background">
      <Preloader />
      <TopBar />
      <Navbar />

      <main className="flex-1 flex flex-col">
        <Hero />
        <TickerBand />
        <CraftHeritage />
        <Suspense fallback={<div className="h-40 bg-background" aria-hidden="true" />}>
          <SignatureSpotlight />
          <NightlyMenu />
          <DeliverySteps />
          <HoursAndZone />
          <LocalVoices />
          <MapSection />
          <FaqSection />
          <FinalCta />
        </Suspense>
      </main>

      <Footer />
      <MobileCallBar />
      <ScrollTopButton />
    </div>
  );
}