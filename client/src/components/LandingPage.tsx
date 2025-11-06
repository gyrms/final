import { useState, useCallback, useEffect } from "react";
import { useLocation } from "@/contexts/LocationContext";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Header } from "./Header";
import { MapPin, Sparkles, Navigation, Heart, Star, ChevronLeft, ChevronRight, DollarSign } from "lucide-react";
import useEmblaCarousel from 'embla-carousel-react';

import coffeeImg from '@assets/generated_images/Modern_coffee_shop_interior_fe3a3e26.png';
import sportsImg from '@assets/generated_images/Indoor_leisure_sports_center_0302f49b.png';
import tourismImg from '@assets/generated_images/Korean_tourism_landmark_c83f4d59.png';

export interface PlaceInfo {
  id: number;
  name: string;
  category: string;
  distance: number;
  rating: number;
  reviewCount: number;
  address: string;
  image: string;
  isIndoor: boolean;
  description: string;
  cost: string;
}

interface LandingPageProps {
  onStart: () => void;
  onBookingCheck: () => void;
  onBookingStart: (place: PlaceInfo) => void;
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
    description: "아늑한 분위기의 모던한 커피 전문점입니다. 신선한 원두와 다양한 디저트를 제공하며, 조용한 작업 공간으로도 인기가 많습니다. Wi-Fi와 콘센트가 모든 좌석에 완비되어 있어 노트북 작업에도 최적화되어 있습니다.",
    cost: "아메리카노 5,000원 / 케이크 6,000원",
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
    description: "최신 운동 기구와 전문 트레이너가 상주하는 프리미엄 스포츠 센터입니다. 헬스, 요가, 필라테스 등 다양한 프로그램을 제공하며, 사우나와 샤워 시설도 완비되어 있습니다.",
    cost: "1일권 20,000원 / 월 회원권 120,000원",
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
    description: "조선시대 왕실 정원으로 아름다운 전통 건축과 사계절 정원을 감상할 수 있습니다. 매일 오전/오후 문화해설사의 무료 해설 프로그램이 진행되며, 한복 체험도 가능합니다.",
    cost: "입장료 3,000원 / 문화해설 무료",
  },
];

interface DbPlace {
  id: number;
  name: string;
  category: string;
  description: string;
  summary: string;
  regionCode: string;
  address: string;
  latitude: number;
  longitude: number;
  isIndoor: string;
  activityLevel: string;
  ratingAvg: number;
  price: number;
  image: string;
  productId: string | null;
}

const defaultImages = {
  '카페': coffeeImg,
  '레저': sportsImg,
  '관광지': tourismImg,
};

const convertDbPlaceToPlace = (dbPlace: DbPlace, distance: number) => ({
  id: dbPlace.id,
  name: dbPlace.name,
  category: dbPlace.category,
  distance,
  rating: dbPlace.ratingAvg,
  reviewCount: Math.floor(Math.random() * 500) + 50,
  address: dbPlace.address,
  image: dbPlace.image || defaultImages[dbPlace.category as keyof typeof defaultImages] || coffeeImg,
  isIndoor: dbPlace.isIndoor === 'Y',
  description: dbPlace.description,
  cost: dbPlace.price > 0 ? `${dbPlace.price.toLocaleString()}원` : '무료',
});

export function LandingPage({ onStart, onBookingCheck, onBookingStart, onAdmin }: LandingPageProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [places, setPlaces] = useState<PlaceInfo[]>(nearbyPlaces);
  const [selectedPlace, setSelectedPlace] = useState<PlaceInfo | null>(null);
  const [loading, setLoading] = useState(false);
  const { latitude, longitude } = useLocation();

  useEffect(() => {
    const fetchNearbyPlaces = async () => {
      setLoading(true);
      try {
        const response = await fetch(`/api/nearby-places?lat=${latitude}&lon=${longitude}&limit=3`);
        const dbPlaces: DbPlace[] = await response.json();
        
        if (dbPlaces.length > 0) {
          const convertedPlaces = dbPlaces.map((dbPlace, index) => {
            // 하버사인 공식으로 정확한 거리 계산
            const R = 6371; // 지구 반지름 (km)
            const dLat = (dbPlace.latitude - latitude) * Math.PI / 180;
            const dLon = (dbPlace.longitude - longitude) * Math.PI / 180;
            const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
                      Math.cos(latitude * Math.PI / 180) * Math.cos(dbPlace.latitude * Math.PI / 180) *
                      Math.sin(dLon/2) * Math.sin(dLon/2);
            const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
            const distance = Math.round(R * c * 10) / 10; // 소수점 1자리
            return convertDbPlaceToPlace(dbPlace, distance);
          });
          setPlaces([...nearbyPlaces, ...convertedPlaces]);
        }
      } catch (error) {
        console.error('Failed to fetch nearby places:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchNearbyPlaces();
  }, [latitude, longitude]);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <div className="min-h-screen bg-background">
      <Header 
        onHome={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        onStart={onStart}
        onBookingCheck={onBookingCheck}
      />

      <main>
        <section className="py-10 md:py-16 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
              당신의 지금을 위한 순간
            </h1>
            <div className="text-lg md:text-xl text-muted-foreground mb-12 space-y-6 max-w-3xl mx-auto">
              <p className="leading-relaxed">
                지금 당신이 있는 곳에서<br />
                바로 즐길 수 있는 레저, 산책, 전시, 카페, 공연을 한 번에 보여드릴게요.
              </p>
              <p className="leading-relaxed">
                복잡한 검색은 그만.<br />
                기분과 상황만 알려주세요.<br />
                AI가 지금 가장 잘 맞는 순간을 찾아드립니다.
              </p>
              <p className="leading-relaxed font-medium">
                지금 이 순간을 더 특별하게.
              </p>
            </div>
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
                {places.map((place) => (
                  <div key={place.id} className="flex-[0_0_100%] min-w-0">
                    <Card className="overflow-hidden hover-elevate transition-all">
                      <div className="flex flex-col md:flex-row">
                        <div className="relative w-full md:w-1/2 h-80 md:h-auto">
                          <img
                            src={place.image}
                            alt={place.name}
                            className="w-full h-full object-cover"
                            style={{ minHeight: '320px', maxHeight: '320px' }}
                          />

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
                              {place.description}
                            </p>
                          </div>
                          
                          <div className="mt-6 flex justify-end">
                            <Button 
                              size="lg"
                              onClick={() => setSelectedPlace(place)}
                              data-testid={`button-place-detail-${place.id}`}
                            >
                              지금 확인하기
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


      <Dialog open={!!selectedPlace} onOpenChange={() => setSelectedPlace(null)}>
        <DialogContent className="max-w-2xl" data-testid="dialog-place-detail">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">
              {selectedPlace?.name}
            </DialogTitle>
            <DialogDescription className="sr-only">
              장소 상세 정보 및 예약
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6 py-4">
            <div className="relative h-64 rounded-xl overflow-hidden">
              <img
                src={selectedPlace?.image}
                alt={selectedPlace?.name}
                className="w-full h-full object-cover"
              />
              <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">
                {selectedPlace?.category}
              </Badge>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-foreground mb-1">거리</p>
                  <p className="text-muted-foreground">
                    {selectedPlace?.distance}km (도보 약 {Math.round((selectedPlace?.distance || 0) * 12)}분)
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    {selectedPlace?.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-foreground mb-1">상세설명</p>
                  <p className="text-muted-foreground leading-relaxed">
                    {selectedPlace?.description}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <DollarSign className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-foreground mb-1">비용</p>
                  <p className="text-muted-foreground">
                    {selectedPlace?.cost}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2 border-t">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <span className="text-lg font-semibold text-foreground">
                  {selectedPlace?.rating}
                </span>
                <span className="text-muted-foreground">
                  ({selectedPlace?.reviewCount}개 리뷰)
                </span>
                <Badge variant="secondary" className="ml-auto">
                  {selectedPlace?.isIndoor ? "실내" : "실외"}
                </Badge>
              </div>
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button 
              variant="outline" 
              onClick={() => setSelectedPlace(null)}
              data-testid="button-close-dialog"
            >
              닫기
            </Button>
            <Button 
              onClick={() => {
                if (selectedPlace) {
                  onBookingStart(selectedPlace);
                  setSelectedPlace(null);
                }
              }}
              data-testid="button-booking"
            >
              예약하기
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
