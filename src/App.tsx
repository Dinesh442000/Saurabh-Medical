import { useEffect, useMemo, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesBento } from './components/ServicesBento';
import { HowToOrder } from './components/HowToOrder';
import { LocationHours } from './components/LocationHours';
import { ContactHub } from './components/ContactHub';
import { Footer } from './components/Footer';
import { STORE_CONFIG } from './config/storeConfig';
import { getStoreOpenStatus } from './utils/pharmacy';

export default function App() {
  const [now, setNow] = useState<Date>(() => new Date());
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>(
    STORE_CONFIG.inquiryCategories[0]
  );
  const [messageValue, setMessageValue] = useState<string>('');
  const messageInputRef = useRef<HTMLTextAreaElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  // Refresh live Open/Closed status every minute
  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setNow(new Date());
    }, 60_000);
    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const openStatus = useMemo(() => getStoreOpenStatus(now), [now]);

  const handleCopy = (key: string, value: string) => {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(value).catch(() => {
        // Ignore clipboard permission denials in restricted iframes while still showing feedback
      });
    }
    setCopiedKey(key);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedKey((current) => (current === key ? null : current));
    }, 2200);
  };

  const scrollToContactAndFocus = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      messageInputRef.current?.focus({ preventScroll: true });
    }, 350);
  };

  const handleSelectCategoryInquiry = (category: string, notePrefix?: string) => {
    setSelectedCategory(category);
    if (notePrefix) {
      setMessageValue(notePrefix);
    }
    scrollToContactAndFocus();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAF9] text-[#0F1F1C]">
      <Navbar />

      <main className="flex-1">
        <HeroSection
          openStatus={openStatus}
          copiedKey={copiedKey}
          onCopy={handleCopy}
          onJumpToInquiry={scrollToContactAndFocus}
        />

        <ServicesBento onSelectCategoryInquiry={handleSelectCategoryInquiry} />

        <HowToOrder />

        <LocationHours
          openStatus={openStatus}
          copiedKey={copiedKey}
          onCopy={handleCopy}
        />

        <ContactHub
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          messageValue={messageValue}
          onMessageChange={setMessageValue}
          copiedKey={copiedKey}
          onCopy={handleCopy}
          messageInputRef={messageInputRef}
        />
      </main>

      <Footer />
    </div>
  );
}
