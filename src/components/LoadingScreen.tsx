import { useEffect, useState } from 'react';
import gsap from 'gsap';

interface LoadingScreenProps {
  onReady: () => void;
}

export function LoadingScreen({ onReady }: LoadingScreenProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const checkReady = async () => {
      try {
        await document.fonts.ready;
      } catch {
        // fallback
      }
      // Wait a minimum of 500ms for visual comfort
      await new Promise((r) => setTimeout(r, 500));
      setVisible(false);
      onReady();
    };

    const timer = setTimeout(() => {
      setVisible(false);
      onReady();
    }, 3000);

    checkReady().then(() => clearTimeout(timer));

    return () => clearTimeout(timer);
  }, [onReady]);

  useEffect(() => {
    if (!visible) {
      gsap.to('.loading-screen', {
        opacity: 0,
        duration: 0.5,
        ease: 'power2.out',
        onComplete: () => {
          const el = document.querySelector('.loading-screen');
          if (el) el.remove();
        },
      });
    }
  }, [visible]);

  return (
    <div className="loading-screen fixed inset-0 z-[100] bg-cream flex items-center justify-center">
      <div className="flex items-center gap-3">
        <svg
          width="32"
          height="36"
          viewBox="0 0 24 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-teal animate-pulse"
        >
          <path
            d="M12 2C8.5 2 6 5 6 8C6 11 8 14 8 17C8 20 9.5 26 12 26C14.5 26 16 20 16 17C16 14 18 11 18 8C18 5 15.5 2 12 2Z"
            fill="currentColor"
            fillOpacity="0.15"
          />
          <path
            d="M12 0C7.5 0 4.5 4 4.5 8C4.5 11.5 7 14.5 7 18C7 22 9 28 12 28C15 28 17 22 17 18C17 14.5 19.5 11.5 19.5 8C19.5 4 16.5 0 12 0ZM12 25C10.5 25 9 20 9 18C9 15 6.5 12 6.5 8C6.5 5 8.5 2 12 2C15.5 2 17.5 5 17.5 8C17.5 12 15 15 15 18C15 20 13.5 25 12 25Z"
            fill="currentColor"
          />
        </svg>
        <span className="text-nav tracking-[0.12em] text-charcoal">ZENITH</span>
      </div>
    </div>
  );
}
