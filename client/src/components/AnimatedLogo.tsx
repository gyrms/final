import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import nolLogoImg from "@assets/img_nol_1762435630749.png";

const textSequence = [
  { text: "NOL NOW", duration: 3000 },
  { text: "놀라우?", duration: 3000 },
  { text: "놀라운!", duration: 3000 },
];

interface AnimatedLogoProps {
  onClick?: () => void;
  className?: string;
  testId?: string;
}

export function AnimatedLogo({ onClick, className, testId }: AnimatedLogoProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [animationState, setAnimationState] = useState<'enter' | 'visible' | 'exit'>('enter');

  useEffect(() => {
    const currentItem = textSequence[currentIndex];
    
    // 입장 애니메이션 완료 후 visible 상태로
    const enterTimer = setTimeout(() => {
      setAnimationState('visible');
    }, 100);
    
    // duration 후 퇴장 애니메이션 시작
    const exitTimer = setTimeout(() => {
      setAnimationState('exit');
      
      // 퇴장 애니메이션 완료 후 다음 텍스트로
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % textSequence.length);
        setAnimationState('enter');
      }, 500);
    }, currentItem.duration);

    return () => {
      clearTimeout(enterTimer);
      clearTimeout(exitTimer);
    };
  }, [currentIndex]);

  return (
    <button
      className={cn(
        "flex items-center gap-3 hover-elevate active-elevate-2 px-2 py-1 rounded-md transition-all",
        className
      )}
      onClick={onClick}
      data-testid={testId}
    >
      <div className="w-8 h-8 flex items-center justify-center overflow-hidden">
        <img 
          src={nolLogoImg} 
          alt="N" 
          className="h-full w-auto object-cover"
          style={{ 
            objectPosition: '-2px 0',
            transform: 'scale(1.8)',
            maxWidth: 'none'
          }}
        />
      </div>
      <div className="relative overflow-hidden min-w-[100px] h-7 flex items-center">
        <span
          key={currentIndex}
          className={cn(
            "absolute font-bold text-foreground whitespace-nowrap transition-all duration-500 ease-in-out",
            animationState === 'enter' && "translate-x-full opacity-0",
            animationState === 'visible' && "translate-x-0 opacity-100",
            animationState === 'exit' && "-translate-x-full opacity-0"
          )}
        >
          {textSequence[currentIndex].text}
        </span>
      </div>
    </button>
  );
}
