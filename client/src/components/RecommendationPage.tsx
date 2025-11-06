import { useState } from "react";
import { Button } from "@/components/ui/button";
import { PlaceCard, type Place } from "./PlaceCard";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LayoutGrid, Map, ArrowLeft } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

import coffeeImg from '@assets/generated_images/Modern_coffee_shop_interior_fe3a3e26.png';
import sportsImg from '@assets/generated_images/Indoor_leisure_sports_center_0302f49b.png';
import tourismImg from '@assets/generated_images/Korean_tourism_landmark_c83f4d59.png';
import restaurantImg from '@assets/generated_images/Upscale_restaurant_interior_5ca51b93.png';
import galleryImg from '@assets/generated_images/Modern_art_gallery_space_ca22d580.png';
import concertImg from '@assets/generated_images/Outdoor_concert_venue_040d4c02.png';
import parkImg from '@assets/generated_images/City_park_green_space_018f0a5a.png';
import dessertImg from '@assets/generated_images/Trendy_dessert_cafe_aa7fb5ca.png';

const mockPlaces: Place[] = [
  {
    id: 1,
    name: "모던 커피 라운지",
    category: "카페",
    rating: 4.8,
    reviewCount: 234,
    price: "$$",
    distance: 1.2,
    isIndoor: true,
    confidence: 92,
    description: "아늑한 분위기의 모던한 카페입니다",
    image: coffeeImg,
    keywords: ["조용한", "WiFi", "작업하기좋은"],
  },
  {
    id: 2,
    name: "서울 스포츠 클럽",
    category: "레저",
    rating: 4.7,
    reviewCount: 189,
    price: "$$$",
    distance: 2.3,
    isIndoor: true,
    confidence: 88,
    description: "다양한 액티비티를 즐길 수 있는 실내 스포츠 센터",
    image: sportsImg,
    keywords: ["액티브", "헬스", "수영장"],
  },
  {
    id: 3,
    name: "전통 궁궐 정원",
    category: "관광지",
    rating: 4.9,
    reviewCount: 567,
    price: "$",
    distance: 3.5,
    isIndoor: false,
    confidence: 95,
    description: "역사와 자연이 어우러진 아름다운 관광 명소",
    image: tourismImg,
    keywords: ["역사", "산책", "사진"],
  },
  {
    id: 4,
    name: "프리미엄 다이닝",
    category: "식당",
    rating: 4.6,
    reviewCount: 312,
    price: "$$$$",
    distance: 1.8,
    isIndoor: true,
    confidence: 85,
    description: "고급스러운 분위기의 파인 다이닝 레스토랑",
    image: restaurantImg,
    keywords: ["고급", "데이트", "와인"],
  },
  {
    id: 5,
    name: "현대 미술관",
    category: "관광지",
    rating: 4.7,
    reviewCount: 423,
    price: "$$",
    distance: 2.1,
    isIndoor: true,
    confidence: 90,
    description: "현대 예술 작품을 감상할 수 있는 갤러리",
    image: galleryImg,
    keywords: ["예술", "전시", "문화"],
  },
  {
    id: 6,
    name: "야외 공연장",
    category: "공연",
    rating: 4.8,
    reviewCount: 298,
    price: "$$$",
    distance: 4.2,
    isIndoor: false,
    confidence: 87,
    description: "자연 속에서 즐기는 라이브 공연",
    image: concertImg,
    keywords: ["음악", "공연", "야외"],
  },
  {
    id: 7,
    name: "도심 공원",
    category: "관광지",
    rating: 4.5,
    reviewCount: 645,
    price: "$",
    distance: 1.5,
    isIndoor: false,
    confidence: 83,
    description: "산책과 휴식을 위한 아름다운 도시 공원",
    image: parkImg,
    keywords: ["산책", "휴식", "자연"],
  },
  {
    id: 8,
    name: "디저트 카페",
    category: "카페",
    rating: 4.9,
    reviewCount: 412,
    price: "$$",
    distance: 0.9,
    isIndoor: true,
    confidence: 94,
    description: "예쁜 디저트와 인테리어가 돋보이는 감성 카페",
    image: dessertImg,
    keywords: ["디저트", "감성", "인스타"],
  },
];

interface RecommendationPageProps {
  onBack: () => void;
}

export function RecommendationPage({ onBack }: RecommendationPageProps) {
  const [view, setView] = useState<"grid" | "map">("grid");
  const [places] = useState<Place[]>(mockPlaces);
  const [bookingPlace, setBookingPlace] = useState<Place | null>(null);
  const [similarPlace, setSimilarPlace] = useState<Place | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border sticky top-0 bg-background z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <Button
            variant="ghost"
            onClick={onBack}
            data-testid="button-back-to-input"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            다시 검색
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">
            추천 장소 {places.length}곳
          </h2>
          <p className="text-muted-foreground">
            당신의 상태에 맞는 완벽한 장소들입니다
          </p>
        </div>

        <div className="mb-6">
          <Tabs value={view} onValueChange={(v) => setView(v as "grid" | "map")}>
            <TabsList>
              <TabsTrigger value="grid" data-testid="tab-grid-view">
                <LayoutGrid className="w-4 h-4 mr-2" />
                카드뷰
              </TabsTrigger>
              <TabsTrigger value="map" data-testid="tab-map-view">
                <Map className="w-4 h-4 mr-2" />
                지도뷰
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {view === "grid" ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {places.map((place) => (
              <PlaceCard
                key={place.id}
                place={place}
                onBook={() => setBookingPlace(place)}
                onSimilar={() => setSimilarPlace(place)}
              />
            ))}
          </div>
        ) : (
          <div className="bg-muted rounded-lg p-12 text-center min-h-[600px] flex flex-col items-center justify-center">
            <Map className="w-16 h-16 text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">
              지도뷰
            </h3>
            <p className="text-muted-foreground max-w-md">
              실제 구현 시 Google Maps 또는 Kakao Maps API를 통합하여
              추천 장소들의 위치를 지도에 표시합니다
            </p>
          </div>
        )}
      </main>

      <Dialog open={!!bookingPlace} onOpenChange={() => setBookingPlace(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>예약하기</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-muted-foreground">
              {bookingPlace?.name}의 예약 기능은 실제 구현 시 추가됩니다.
            </p>
            <Button className="w-full" onClick={() => setBookingPlace(null)}>
              확인
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={!!similarPlace} onOpenChange={() => setSimilarPlace(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>유사 장소 추천</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-muted-foreground">
              {similarPlace?.name}와 유사한 장소들을 AI가 추천해드립니다.
              실제 구현 시 추가됩니다.
            </p>
            <Button className="w-full" onClick={() => setSimilarPlace(null)}>
              확인
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
