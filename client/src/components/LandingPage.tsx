import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MapPin, Sparkles, Navigation, Heart, Menu, Home, PlayCircle, Calendar } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { Moon, Sun } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

interface LandingPageProps {
  onStart: () => void;
  onBookingCheck: () => void;
  onAdmin: () => void;
}

export function LandingPage({ onStart, onBookingCheck, onAdmin }: LandingPageProps) {
  const { theme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleMenuItemClick = (action: () => void) => {
    setIsMenuOpen(false);
    action();
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MapPin className="w-6 h-6 text-primary" />
            <span className="text-xl font-bold text-foreground">now trip</span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              data-testid="button-theme-toggle"
            >
              {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </Button>
            <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  data-testid="button-menu"
                >
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>메뉴</SheetTitle>
                </SheetHeader>
                <div className="flex flex-col gap-2 mt-8">
                  <Button
                    variant="ghost"
                    className="justify-start text-base h-12"
                    onClick={() => handleMenuItemClick(() => window.scrollTo({ top: 0, behavior: 'smooth' }))}
                    data-testid="menu-home"
                  >
                    <Home className="w-5 h-5 mr-3" />
                    홈
                  </Button>
                  <Button
                    variant="ghost"
                    className="justify-start text-base h-12"
                    onClick={() => handleMenuItemClick(onStart)}
                    data-testid="menu-start"
                  >
                    <PlayCircle className="w-5 h-5 mr-3" />
                    시작하기
                  </Button>
                  <Button
                    variant="ghost"
                    className="justify-start text-base h-12"
                    onClick={() => handleMenuItemClick(onBookingCheck)}
                    data-testid="menu-booking"
                  >
                    <Calendar className="w-5 h-5 mr-3" />
                    예약확인
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main>
        <section className="py-20 md:py-32 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
              지금 뭐하고 싶으신가요?
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-12">
              당신의 체력과 기분으로 완벽한 장소를 추천해드립니다
            </p>
            <Button
              size="lg"
              className="text-lg px-12 py-6 h-auto"
              onClick={onStart}
              data-testid="button-start"
            >
              시작하기
            </Button>
          </div>
        </section>

        <section className="py-16 px-4 bg-card">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12 text-foreground">
              어떻게 작동하나요?
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                  <Heart className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">체력과 기분 입력</h3>
                <p className="text-muted-foreground">
                  현재 당신의 상태를 간단하게 알려주세요
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                  <Sparkles className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">AI 맞춤 분석</h3>
                <p className="text-muted-foreground">
                  AI가 당신에게 딱 맞는 장소를 찾아냅니다
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                  <Navigation className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">완벽한 장소 추천</h3>
                <p className="text-muted-foreground">
                  지금 바로 갈 수 있는 최적의 장소들을 만나보세요
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12 text-foreground">
              주요 기능
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="p-6">
                <h3 className="text-xl font-semibold mb-3 text-foreground">📍 GPS 자동 위치</h3>
                <p className="text-muted-foreground">
                  현재 위치 기반으로 주변의 완벽한 장소를 찾아드립니다
                </p>
              </Card>
              <Card className="p-6">
                <h3 className="text-xl font-semibold mb-3 text-foreground">🌤️ 실시간 날씨</h3>
                <p className="text-muted-foreground">
                  날씨에 맞는 실내외 장소를 자동으로 추천합니다
                </p>
              </Card>
              <Card className="p-6">
                <h3 className="text-xl font-semibold mb-3 text-foreground">🤖 AI 분석</h3>
                <p className="text-muted-foreground">
                  체력, 기분, 선호도를 종합하여 최적의 장소를 선별합니다
                </p>
              </Card>
              <Card className="p-6">
                <h3 className="text-xl font-semibold mb-3 text-foreground">✨ 유사 장소 추천</h3>
                <p className="text-muted-foreground">
                  마음에 드는 장소와 비슷한 다른 곳도 함께 제안합니다
                </p>
              </Card>
            </div>
          </div>
        </section>

        <section className="py-16 px-4 bg-card">
          <div className="max-w-4xl mx-auto text-center">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
              <div>
                <div className="text-4xl font-bold text-primary mb-2">1M+</div>
                <div className="text-muted-foreground">사용자</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-2">8개</div>
                <div className="text-muted-foreground">카테고리</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-2">95%</div>
                <div className="text-muted-foreground">만족도</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-2">24/7</div>
                <div className="text-muted-foreground">추천 가능</div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" />
              <span className="font-semibold text-foreground">now trip</span>
            </div>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <button className="hover-elevate active-elevate-2">개인정보처리방침</button>
              <button className="hover-elevate active-elevate-2">이용약관</button>
            </div>
            <div className="text-sm text-muted-foreground">
              © 2025 now trip. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
