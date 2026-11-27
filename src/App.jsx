import { LenisProvider } from './components/providers/LenisProvider';
import { Navbar } from './components/ui/Navbar';
import { SwimmingLayer } from './components/animations/SwimmingLayer';
import { CustomCursor } from './components/animations/CustomCursor';
import { Marquee } from './components/ui/Marquee';
import { Deferred } from './components/ui/Deferred';
import { Hero } from './components/sections/Hero';
import { WorldIntro } from './components/sections/WorldIntro';
import { SeriesPromise } from './components/sections/SeriesPromise';
import { BookScene } from './components/sections/BookScene';
import { Characters } from './components/sections/Characters';
import { Testimonial } from './components/sections/Testimonial';
import { TrilogyBundle } from './components/sections/TrilogyBundle';
import { ColoringBooks } from './components/sections/ColoringBooks';
import { SoulName } from './components/sections/SoulName';
import { Tour } from './components/sections/Tour';
import { DiscoverGhana } from './components/sections/DiscoverGhana';
import { Akwaaba } from './components/sections/Akwaaba';
import { Events } from './components/sections/Events';
import { Reminder } from './components/sections/Reminder';
import { Gallery } from './components/sections/Gallery';
import { Authors } from './components/sections/Authors';
import { FAQ } from './components/sections/FAQ';
import { FinalCTA } from './components/sections/FinalCTA';
import { LaunchRecap } from './components/sections/LaunchRecap';
import { UpNext } from './components/sections/UpNext';
import { Roadmap } from './components/sections/Roadmap';
import { SevenWonders } from './components/sections/SevenWonders';
import { RightName } from './components/sections/RightName';
import { Champions } from './components/sections/Champions';
import { Footer } from './components/sections/Footer';
import { PurchaseURLHandler } from './components/ui/PurchaseURLHandler';
import { WelcomePopup } from './components/ui/WelcomePopup';
import { Analytics } from './components/analytics/Analytics';
import { books } from './data/books';

/*
 * Only the Hero is built for the first paint. Every later section is
 * <Deferred>: it builds as the visitor scrolls toward it, or in the
 * background once the page is idle. h = placeholder height [phone, desktop]
 * in px, measured from the real sections so the page length stays steady.
 */
export default function App() {
  return (
    <LenisProvider>
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <Deferred h={[1050, 990]}><FinalCTA /></Deferred>
        <Deferred h={[2070, 1800]}><LaunchRecap /></Deferred>
        <Deferred h={[1980, 1510]}><UpNext /></Deferred>
        <Deferred h={[3080, 2030]}><Roadmap /></Deferred>
        <Deferred h={[1840, 1280]}><WorldIntro /></Deferred>

        {/* Marquee — between world intro & series promise */}
        <Deferred h={[88, 88]}>
          <div className="relative isolate overflow-hidden bg-paper py-7 text-volta-red">
            <Marquee speed={28} separator="✦">
              {[
                <span key="a" className="font-display text-2xl italic">One Wish</span>,
                <span key="b" className="font-display text-2xl italic">One Prayer</span>,
                <span key="c" className="font-display text-2xl italic">One Miracle</span>,
                <span key="g" className="font-display text-2xl italic">One Happy Family</span>,
                <span key="d" className="font-playful text-2xl text-volta-gold">Osey yie!</span>,
                <span key="e" className="font-display text-2xl italic">Wonders from Ghana&apos;s Volta River Series</span>,
                <span key="f" className="font-playful text-2xl text-volta-green">Ada · Volta River</span>,
              ]}
            </Marquee>
          </div>
        </Deferred>

        <Deferred h={[1140, 1480]}><SeriesPromise /></Deferred>
        {books.map((book, i) => (
          <Deferred key={book.id} h={[1060, 1080]}>
            <BookScene book={book} index={i} />
          </Deferred>
        ))}
        <Deferred h={[3800, 2140]}><SevenWonders /></Deferred>
        <Deferred h={[1700, 1150]}><Characters /></Deferred>
        <Deferred h={[2090, 1550]}><Testimonial /></Deferred>

        {/* Marquee — into the bundle */}
        <Deferred h={[88, 88]}>
          <div className="relative isolate overflow-hidden bg-deep py-7 text-volta-gold">
            <Marquee speed={32} direction="right" separator="★">
              {[
                <span key="a" className="font-display text-2xl italic text-paper">Don&apos;t miss a wonder</span>,
                <span key="b" className="font-playful text-2xl">The Most Beautiful Fish</span>,
                <span key="c" className="font-display text-2xl italic text-paper">Four books · Seven wonders</span>,
                <span key="d" className="font-playful text-2xl">Soul Name inside</span>,
                <span key="e" className="font-display text-2xl italic text-paper">Read · Wonder · Belong</span>,
              ]}
            </Marquee>
          </div>
        </Deferred>

        <Deferred h={[1340, 1010]}><TrilogyBundle /></Deferred>
        <Deferred h={[1640, 1390]}><ColoringBooks /></Deferred>
        <Deferred h={[3510, 1850]}><SoulName /></Deferred>
        <Deferred h={[2900, 1960]}><Tour /></Deferred>
        <Deferred h={[2650, 1750]}><RightName /></Deferred>
        <Deferred h={[2750, 1850]}><Champions /></Deferred>
        <Deferred h={[630, 600]}><DiscoverGhana /></Deferred>
        <Deferred h={[730, 660]}><Akwaaba /></Deferred>
        <Deferred h={[1040, 1100]}><Events /></Deferred>
        <Deferred h={[2640, 2090]}><Reminder /></Deferred>
        <Deferred h={[2800, 2080]}><Gallery /></Deferred>
        <Deferred h={[2820, 1870]}><Authors /></Deferred>
        <Deferred h={[2440, 1510]}><FAQ /></Deferred>
      </main>
      <Deferred h={[1670, 890]}><Footer /></Deferred>
      <SwimmingLayer />
      <PurchaseURLHandler />
      <WelcomePopup />
      <Analytics />
    </LenisProvider>
  );
}
