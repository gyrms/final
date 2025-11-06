import { useEffect, useState } from "react";
import { MapPin } from "lucide-react";

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 300);
    }, 3000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-b from-primary to-primary/90 transition-opacity duration-300 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
      data-testid="splash-screen"
    >
      <div className="flex flex-col items-center gap-6 animate-fade-in">
        <div className="relative">
          <div className="absolute inset-0 bg-white/20 rounded-full blur-xl animate-pulse-glow" />
          <MapPin className="w-20 h-20 text-white relative z-10" strokeWidth={1.5} />
        </div>
        <div className="text-center">
          <h1 className="text-5xl font-bold text-white mb-2">now trip</h1>
          <p className="text-white/90 text-lg">지금 시작하는 여행의 즐거움</p>
        </div>
      </div>
    </div>
  );
}
