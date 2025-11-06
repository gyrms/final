import { useState, useEffect, useRef } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Star, X, Settings } from "lucide-react";
import type { Place } from "./PlaceCard";
import { cn } from "@/lib/utils";
import { useLocation } from "@/contexts/LocationContext";
import { LocationChangeDialog } from "./LocationChangeDialog";

interface MapViewProps {
  places: Place[];
  onBook: (place: Place) => void;
  onSimilar: (place: Place) => void;
}

declare global {
  interface Window {
    kakao: any;
  }
}

export function MapView({ places, onBook, onSimilar }: MapViewProps) {
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);
  const [locationDialogOpen, setLocationDialogOpen] = useState(false);
  const { latitude, longitude } = useLocation();
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<any>(null);
  const markers = useRef<any[]>([]);

  // 지도 초기화
  useEffect(() => {
    if (!mapRef.current || !window.kakao) return;

    const { kakao } = window;
    const options = {
      center: new kakao.maps.LatLng(latitude, longitude),
      level: 5
    };
    
    if (!mapInstance.current) {
      const map = new kakao.maps.Map(mapRef.current, options);
      mapInstance.current = map;
    } else {
      // 기존 지도가 있으면 중심점만 업데이트
      const newCenter = new kakao.maps.LatLng(latitude, longitude);
      mapInstance.current.setCenter(newCenter);
    }
  }, [latitude, longitude]);

  // 위치 변경 시 지도 업데이트
  useEffect(() => {
    console.log('지도뷰 위치 변경 감지:', { latitude, longitude });
    if (!mapInstance.current || !window.kakao) return;

    const { kakao } = window;
    const map = mapInstance.current;
    
    // 지도 중심점 이동
    const newCenter = new kakao.maps.LatLng(latitude, longitude);
    map.setCenter(newCenter);

    // 기존 마커 제거
    markers.current.forEach(marker => marker.setMap(null));
    markers.current = [];

    // 내 위치 마커 (전역변수 좌표 사용)
    const currentPosition = new kakao.maps.LatLng(latitude, longitude);
    const currentMarker = new kakao.maps.Marker({
      position: currentPosition,
      map: map,
      image: new kakao.maps.MarkerImage(
        'data:image/svg+xml;base64,' + btoa(`
          <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="15" cy="15" r="12" fill="#3b82f6" stroke="white" stroke-width="3"/>
            <circle cx="15" cy="15" r="5" fill="white"/>
            <text x="15" y="20" text-anchor="middle" fill="white" font-size="8" font-weight="bold">ME</text>
          </svg>
        `),
        new kakao.maps.Size(30, 30),
        { offset: new kakao.maps.Point(15, 15) }
      )
    });
    markers.current.push(currentMarker);

    // 장소별 마커 생성
    places.forEach((place, index) => {
      // 임시 좌표 (실제로는 DB의 latitude, longitude 사용)
      const lat = latitude + (Math.random() - 0.5) * 0.02;
      const lng = longitude + (Math.random() - 0.5) * 0.02;
      
      const position = new kakao.maps.LatLng(lat, lng);
      
      const marker = new kakao.maps.Marker({
        position: position,
        map: map
      });

      // 마커 클릭 이벤트
      kakao.maps.event.addListener(marker, 'click', () => {
        setSelectedPlace(place);
      });

      markers.current.push(marker);
    });
  }, [places, latitude, longitude]);

  const handlePinClick = (place: Place) => {
    setSelectedPlace(place);
  };

  return (
    <div className="relative">
      {/* 위치 변경 버튼 */}
      <div className="absolute top-4 right-4 z-10">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setLocationDialogOpen(true)}
          className="bg-white/90 backdrop-blur-sm"
        >
          <Settings className="w-4 h-4 mr-2" />
          내 위치 변경
        </Button>
      </div>

      {/* 카카오맵 영역 */}
      <div 
        ref={mapRef}
        className="w-full h-[600px] rounded-lg overflow-hidden"
      />

      {/* 선택된 장소 카드 */}
      {selectedPlace && (
        <div className="mt-6 animate-in fade-in-50 slide-in-from-bottom-4 duration-300">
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
                  <span className="text-muted-foreground">{selectedPlace.distance.toFixed(1)}km</span>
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

      <LocationChangeDialog 
        open={locationDialogOpen} 
        onOpenChange={setLocationDialogOpen} 
      />
    </div>
  );
}
