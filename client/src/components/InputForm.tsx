import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { StaminaSlider } from "./StaminaSlider";
import { MoodSelector } from "./MoodSelector";
import { CategorySelector, getCategoryDbValues } from "./CategorySelector";
import { getMoodDbValue } from "./MoodSelector";
import { getKeywordDbValues } from "./InterestTags";
import { InterestTags } from "./InterestTags";
import { CurrentSituation } from "./CurrentSituation";
import { Header } from "./Header";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { useLocation } from "@/contexts/LocationContext";

interface InputFormProps {
  onSubmit: (data: FormData) => void;
  onBack: () => void;
  onBookingCheck?: () => void;
}

export interface FormData {
  stamina: number;
  mood: string;
  categories: string[];
  tags: string[];
}

export function InputForm({ onSubmit, onBack, onBookingCheck }: InputFormProps) {
  const { stamina, updateStamina, updateActivityLevel, updateMood, updateCategories, updateKeywords } = useLocation();
  const [step, setStep] = useState(1);
  const [mood, setMood] = useState<string | null>(null);
  const [categories, setCategories] = useState<string[]>(["all"]);
  const [tags, setTags] = useState<string[]>([]);

  const getActivityLevel = (stamina: number): string => {
    if (stamina < 30) return 'LOW';
    if (stamina < 60) return 'MEDIUM';
    return 'HIGH';
  };

  const canProceedStep1 = mood !== null;

  const handleNext = () => {
    if (step === 1 && canProceedStep1) {
      setStep(2);
    }
  };

  const handleQuickSearch = () => {
    if (canProceedStep1 && mood) {
      const activityLevel = getActivityLevel(stamina);
      updateActivityLevel(activityLevel);
      updateMood(getMoodDbValue(mood));
      updateCategories([]);
      updateKeywords([]);
      onSubmit({ stamina, mood, categories: ["all"], tags: [] });
    }
  };

  const handleSubmit = () => {
    if (mood) {
      const activityLevel = getActivityLevel(stamina);
      const finalCategories = categories.includes('all') ? [] : categories;
      const dbCategories = getCategoryDbValues(finalCategories);
      
      updateActivityLevel(activityLevel);
      updateMood(getMoodDbValue(mood));
      updateCategories(dbCategories);
      updateKeywords(getKeywordDbValues(tags));
      
      onSubmit({ stamina, mood, categories: finalCategories.length > 0 ? finalCategories : ["all"], tags });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onHome={onBack} onStart={() => {}} onBookingCheck={onBookingCheck} />
      
      <div className="border-b border-border sticky top-[73px] bg-background z-10">
        <div className="max-w-5xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between mb-4">
            {step === 2 ? (
              <Button
                variant="ghost"
                onClick={() => setStep(1)}
                data-testid="button-back"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                이전
              </Button>
            ) : (
              <div />
            )}
            
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <div className={`flex items-center justify-center w-8 h-8 rounded-full border-2 transition-all ${
                  step === 1 
                    ? 'border-primary bg-primary text-primary-foreground' 
                    : 'border-primary bg-background text-primary'
                }`}>
                  <span className="text-sm font-semibold">1</span>
                </div>
                <span className={`text-sm font-medium ${
                  step === 1 ? 'text-foreground' : 'text-muted-foreground'
                }`}>
                  기본 정보
                </span>
              </div>
              
              <div className={`h-0.5 w-12 ${
                step === 2 ? 'bg-primary' : 'bg-border'
              }`} />
              
              <div className="flex items-center gap-2">
                <div className={`flex items-center justify-center w-8 h-8 rounded-full border-2 transition-all ${
                  step === 2 
                    ? 'border-primary bg-primary text-primary-foreground' 
                    : 'border-border bg-background text-muted-foreground'
                }`}>
                  <span className="text-sm font-semibold">2</span>
                </div>
                <span className={`text-sm font-medium ${
                  step === 2 ? 'text-foreground' : 'text-muted-foreground'
                }`}>
                  선택 설정
                </span>
              </div>
            </div>
            
            {step === 2 ? (
              <div />
            ) : (
              <div className="w-[72px]" />
            )}
          </div>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-4 py-8">
        {step === 1 ? (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-2 text-foreground">
                지금 기분은 어떤가요?
              </h2>
              <p className="text-muted-foreground">
                현재 당신의 상태를 선택해주세요
              </p>
            </div>

            <StaminaSlider value={stamina} onChange={updateStamina} />
            <MoodSelector selected={mood} onChange={setMood} />

            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
              <Button
                size="lg"
                variant="outline"
                onClick={handleQuickSearch}
                disabled={!canProceedStep1}
                data-testid="button-quick-search"
                className="flex-1 sm:flex-initial"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                바로 추천받기
              </Button>
              <Button
                size="lg"
                onClick={handleNext}
                disabled={!canProceedStep1}
                data-testid="button-next"
                className="flex-1 sm:flex-initial"
              >
                다음
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold mb-2 text-foreground">
                여행은 멀리 가는 게 아니라,<br />
                지금 이 순간을 좋아하는 일에서 시작됩니다.
              </h2>
              <p className="text-muted-foreground">
                선호하는 카테고리와 관심사를 선택해주세요
              </p>
            </div>

            <CurrentSituation />
            <CategorySelector selected={categories} onChange={setCategories} />
            <InterestTags 
              selected={tags} 
              onChange={setTags}
              selectedCategories={categories}
            />

            <div className="flex justify-center pt-4">
              <Button
                size="lg"
                onClick={handleSubmit}
                data-testid="button-submit"
              >
                추천받기
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
