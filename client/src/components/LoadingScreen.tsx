import { useState, useEffect } from "react";
import { Loader2, Sparkles } from "lucide-react";

const loadingSteps = [
  "오늘의 기분을 읽는 중...",
  "지금 갈 수 있는 거리 범위 계산 중...",
  "기분에 맞는 활동 찾는 중...",
  "기분과 체력에 맞는 장소만 남기는 중...",
  "곧 추천 리스트가 노출됩니다"
];

export function LoadingScreen() {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    if (currentStep < loadingSteps.length - 1) {
      const timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, 2000); // 각 단계마다 2초

      return () => clearTimeout(timer);
    }
  }, [currentStep]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-6">
        <div className="relative">
          <Loader2 className="w-16 h-16 text-primary animate-spin" />
          <Sparkles className="w-8 h-8 text-primary absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        </div>
        <div className="text-center min-h-[80px]">
          <h3 className="text-xl font-semibold text-foreground mb-2 transition-all duration-300">
            {loadingSteps[currentStep]}
          </h3>
          <div className="flex items-center justify-center gap-2 mt-4">
            {loadingSteps.map((_, index) => (
              <div
                key={index}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  index === currentStep 
                    ? 'w-8 bg-primary' 
                    : index < currentStep 
                    ? 'w-1.5 bg-primary/50' 
                    : 'w-1.5 bg-border'
                }`}
                data-testid={`loading-step-${index}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
