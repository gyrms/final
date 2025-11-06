import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Star, X } from "lucide-react";
import type { Place } from "./PlaceCard";
import { cn } from "@/lib/utils";

interface MapViewProps {
  places: Place[];
  onBook: (place: Place) => void;
  onSimilar: (place: Place) => void;
}

export function MapView({ places, onBook, onSimilar }: MapViewProps) {
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);

  // 장소를 지도에 배치하기 위한 모의 좌표 (실제로는 위도/경도 사용)
  const getPlacePosition = (place: Place) => {
    // 간단한 해시 함수로 위치 결정
    const x = ((place.id * 37) % 70) + 15; // 15-85% 범위
    const y = ((place.id * 53) % 60) + 20; // 20-80% 범위
    return { x, y };
  };

  const handlePinClick = (place: Place) => {
    setSelectedPlace(place);
  };

  return (
    <div className="relative">
      {/* 지도 영역 */}
      <div className="bg-muted rounded-lg relative min-h-[600px] overflow-hidden">
        {/* 격자 배경 (지도처럼 보이도록) */}
        <div className="absolute inset-0 opacity-10">
          <div className="grid grid-cols-8 grid-rows-6 h-full">
            {Array.from({ length: 48 }).map((_, i) => (
              <div key={i} className="border border-border"></div>
            ))}
          </div>
        </div>

        {/* 지도 핀들 */}
        {places.map((place) => {
          const { x, y } = getPlacePosition(place);
          const isSelected = selectedPlace?.id === place.id;

          return (
            <div
              key={place.id}
              className="absolute cursor-pointer transition-transform hover:scale-110"
              style={{
                left: `${x}%`,
                top: `${y}%`,
                transform: 'translate(-50%, -100%)',
              }}
              onClick={() => handlePinClick(place)}
              data-testid={`map-pin-${place.id}`}
            >
              {/* 핀 아이콘 */}
              <div className="relative">
                <MapPin
                  className={cn(
                    "w-10 h-10 transition-colors",
                    isSelected 
                      ? "text-primary fill-primary" 
                      : "text-primary/70 fill-primary/70"
                  )}
                />
                {/* 핀 라벨 */}
                <div className={cn(
                  "absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap bg-background border border-border rounded-md px-2 py-1 text-xs font-medium shadow-md transition-opacity",
                  isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                )}>
                  {place.name}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 하단 카드 (선택된 장소) */}
      {selectedPlace && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 w-full max-w-2xl px-4 z-50 animate-in slide-in-from-bottom-4 duration-300">
          <Card className="p-4 shadow-lg border-2 border-primary/20">
            <div className="flex gap-4">
              {/* 이미지 */}
              <div className="relative w-32 h-32 rounded-lg overflow-hidden flex-shrink-0">
                <img
                  src={selectedPlace.image}
                  alt={selectedPlace.name}
                  className="w-full h-full object-cover"
                />
                {/* 실내/실외 배지 */}
                <div className="absolute top-2 left-2">
                  <Badge
                    className={`text-xs font-medium ${
                      selectedPlace.isIndoor 
                        ? "bg-blue-500 text-white" 
                        : "bg-green-500 text-white"
                    } rounded-full px-2 py-1`}
                  >
                    {selectedPlace.isIndoor ? "실내" : "실외"}
                  </Badge>
                </div>
              </div>

              {/* 정보 */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-lg text-foreground truncate">
                      {selectedPlace.name}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-1">
                      {selectedPlace.description}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setSelectedPlace(null)}
                    className="flex-shrink-0"
                    data-testid="button-close-card"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>

                <div className="flex items-center gap-4 text-sm mb-3">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{selectedPlace.rating}</span>
                    <span className="text-muted-foreground">({selectedPlace.reviewCount})</span>
                  </div>
                  <Badge variant="outline">{selectedPlace.category}</Badge>
                  <span className="text-muted-foreground">{selectedPlace.distance}km</span>
                </div>

                {/* 키워드 */}
                {selectedPlace.keywords && selectedPlace.keywords.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-3">
                    {selectedPlace.keywords.slice(0, 3).map((keyword, index) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="text-xs"
                      >
                        {keyword}
                      </Badge>
                    ))}
                  </div>
                )}

                {/* 버튼들 */}
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    onClick={() => onBook(selectedPlace)}
                    data-testid={`button-map-book-${selectedPlace.id}`}
                  >
                    예약하기
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => onSimilar(selectedPlace)}
                    data-testid={`button-map-similar-${selectedPlace.id}`}
                  >
                    유사 장소
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
