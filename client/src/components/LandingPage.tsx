import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Sparkles, Navigation, Heart, Menu, Home, PlayCircle, Calendar, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { Moon, Sun } from "lucide-react";
import useEmblaCarousel from 'embla-carousel-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import coffeeImg from '@assets/generated_images/Modern_coffee_shop_interior_fe3a3e26.png';
import sportsImg from '@assets/generated_images/Indoor_leisure_sports_center_0302f49b.png';
import tourismImg from '@assets/generated_images/Korean_tourism_landmark_c83f4d59.png';

interface LandingPageProps {
  onStart: () => void;
  onBookingCheck: () => void;
  onAdmin: () => void;
}

const nearbyPlaces = [
  {
    id: 1,
    name: "모던 커피 라운지",
    category: "카페",
    distance: 0.3,
    rating: 4.8,
    reviewCount: 234,
    address: "서울시 강남구 테헤란로 123",
    image: coffeeImg,
    isIndoor: true,
  },
  {
    id: 2,
    name: "서울 스포츠 클럽",
    category: "레저",
    distance: 0.5,
    rating: 4.7,
    reviewCount: 189,
    address: "서울시 강남구 삼성로 456",
    image: sportsImg,
    isIndoor: true,
  },
  {
    id: 3,
    name: "전통 궁궐 정원",
    category: "관광지",
    distance: 0.8,
    rating: 4.9,
    reviewCount: 567,
    address: "서울시 종로구 사직로 789",
    image: tourismImg,
    isIndoor: false,
  },
];

export function LandingPage({ onStart, onBookingCheck, onAdmin }: LandingPageProps) {
  const { theme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const handleMenuItemClick = (action: () => void) => {
    setIsMenuOpen(false);
    action();
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <button 
            className="flex items-center gap-2 hover-elevate active-elevate-2 px-2 py-1 rounded-md transition-all"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            data-testid="button-logo-home"
          >
            <MapPin className="w-6 h-6 text-primary" />
            <span className="text-xl font-bold text-foreground">now trip</span>
          </button>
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

        <section className="py-12 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-3 bg-primary/10 rounded-full flex items-center justify-center">
                  <Heart className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">체력과 기분 입력</h3>
                <p className="text-muted-foreground">
                  현재 당신의 상태를 간단하게 알려주세요
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-3 bg-primary/10 rounded-full flex items-center justify-center">
                  <Sparkles className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">AI 맞춤 분석</h3>
                <p className="text-muted-foreground">
                  AI가 당신에게 딱 맞는 장소를 찾아냅니다
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-3 bg-primary/10 rounded-full flex items-center justify-center">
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
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-foreground">
                가까운 추천 장소
              </h2>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={scrollPrev}
                  data-testid="button-carousel-prev"
                >
                  <ChevronLeft className="w-5 h-5" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={scrollNext}
                  data-testid="button-carousel-next"
                >
                  <ChevronRight className="w-5 h-5" />
                </Button>
              </div>
            </div>

            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex gap-4">
                {nearbyPlaces.map((place) => (
                  <div key={place.id} className="flex-[0_0_100%] min-w-0">
                    <Card className="overflow-hidden hover-elevate transition-all">
                      <div className="flex flex-col md:flex-row">
                        <div className="relative w-full md:w-1/2 h-80 md:h-auto">
                          <img
                            src={place.image}
                            alt={place.name}
                            className="w-full h-full object-cover"
                          />
                          <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">
                            {place.category}
                          </Badge>
                          <div className="absolute top-4 left-4 bg-white/90 dark:bg-black/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1">
                            <MapPin className="w-4 h-4 text-primary" />
                            <span className="text-sm font-medium text-foreground">{place.distance}km</span>
                          </div>
                        </div>
                        
                        <div className="flex-1 p-8 flex flex-col justify-between">
                          <div>
                            <h3 className="text-3xl font-bold text-foreground mb-3">
                              {place.name}
                            </h3>
                            <p className="text-muted-foreground mb-4 flex items-center gap-2">
                              <MapPin className="w-4 h-4" />
                              {place.address}
                            </p>
                            
                            <div className="flex items-center gap-4 mb-6">
                              <div className="flex items-center gap-1">
                                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                                <span className="text-lg font-semibold text-foreground">{place.rating}</span>
                                <span className="text-muted-foreground">({place.reviewCount})</span>
                              </div>
                              <Badge variant="secondary">
                                {place.isIndoor ? "실내" : "실외"}
                              </Badge>
                            </div>
                            
                            <p className="text-muted-foreground leading-relaxed">
                              현재 위치에서 가장 가까운 {place.category}입니다. 
                              걸어서 약 {Math.round(place.distance * 12)}분 거리에 위치해 있습니다.
                            </p>
                          </div>
                          
                          <div className="mt-6">
                            <Button 
                              size="lg" 
                              className="w-full md:w-auto"
                              onClick={onStart}
                            >
                              지금 추천받기
                            </Button>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </div>
                ))}
              </div>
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

        {/* NOL 광고 */}
        <section className="py-12 px-4">
          <div className="max-w-5xl mx-auto">
            <Card className="overflow-hidden bg-gradient-to-r from-blue-600 to-cyan-500 border-0">
              <div className="flex flex-col md:flex-row items-center justify-between p-8 md:p-12">
                <div className="text-white mb-6 md:mb-0">
                  <div className="text-sm font-medium mb-2 opacity-90">SPONSORED</div>
                  <h3 className="text-3xl md:text-4xl font-bold mb-3">NOL Card</h3>
                  <p className="text-lg mb-4 text-white/90">
                    두바이와 UAE 전역을 자유롭게 여행하세요
                  </p>
                  <p className="text-white/80 mb-6 max-w-md">
                    지하철, 버스, 트램 등 모든 대중교통을 하나의 카드로! 
                    간편한 충전과 빠른 결제로 스마트한 여행을 경험하세요.
                  </p>
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="bg-white text-blue-600 hover:bg-white/90 border-white"
                  >
                    자세히 알아보기
                  </Button>
                </div>
                <div className="flex-shrink-0">
                  <div className="w-64 h-40 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center border-2 border-white/20">
                    <div className="text-center">
                      <div className="text-6xl font-bold text-white mb-2">NOL</div>
                      <div className="text-sm text-white/80">Your Smart Travel Card</div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <button 
              className="flex items-center gap-2 hover-elevate active-elevate-2 px-2 py-1 rounded-md transition-all"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              data-testid="button-logo-home-footer"
            >
              <MapPin className="w-5 h-5 text-primary" />
              <span className="font-semibold text-foreground">now trip</span>
            </button>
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
