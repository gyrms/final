import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, MapPin, DollarSign, Home, Sun } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export interface Place {
  id: number;
  name: string;
  category: string;
  rating: number;
  reviewCount: number;
  price: string;
  distance: number;
  isIndoor: boolean;
  confidence: number;
  description: string;
  image: string;
  keywords?: string[];
}

interface PlaceCardProps {
  place: Place;
  onBook: () => void;
  onSimilar: () => void;
  onRemove?: () => void;
}

export function PlaceCard({ place, onBook, onSimilar }: PlaceCardProps) {
  return (
    <Card className="overflow-hidden hover-elevate active-elevate-2 transition-all" data-testid={`card-place-${place.id}`}>
      <div className="relative aspect-video overflow-hidden">
        <img
          src={place.image}
          alt={place.name}
          className="w-full h-full object-cover"
        />
        {/* 1번 - 카테고리 분류 라벨 (좌상단) */}
        <Badge
          className="absolute top-3 left-3 bg-primary text-primary-foreground"
          data-testid={`badge-category-${place.id}`}
        >
          {place.category}
        </Badge>
        
        {/* 2번 - 실내/실외 구분 라벨 (우상단) */}
        <Badge
          className="absolute top-3 right-3 bg-white/90 dark:bg-black/90 backdrop-blur-sm text-foreground border border-border"
          data-testid={`badge-indoor-${place.id}`}
        >
          {place.isIndoor ? (
            <span className="flex items-center gap-1">
              <Home className="w-3 h-3" />
              실내
            </span>
          ) : (
            <span className="flex items-center gap-1">
              <Sun className="w-3 h-3" />
              실외
            </span>
          )}
        </Badge>

        {/* 3번 - 거리 정보 (좌하단) */}
        <Badge
          className="absolute bottom-3 left-3 bg-white/90 dark:bg-black/90 backdrop-blur-sm text-foreground border border-border"
          data-testid={`badge-distance-${place.id}`}
        >
          <MapPin className="w-3 h-3 mr-1" />
          {place.distance}km
        </Badge>

        {/* 4번 - 키워드 라벨 (우하단) */}
        {place.keywords && place.keywords.length > 0 && (
          <div className="absolute bottom-3 right-3 flex flex-wrap gap-1 justify-end max-w-[60%]">
            {place.keywords.slice(0, 3).map((keyword, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="text-xs bg-white/90 dark:bg-black/90 backdrop-blur-sm text-foreground"
                data-testid={`badge-keyword-${place.id}-${index}`}
              >
                #{keyword}
              </Badge>
            ))}
          </div>
        )}
      </div>

      <div className="p-4 space-y-3">
        <div>
          <h3 className="font-semibold text-lg text-foreground line-clamp-1" data-testid={`text-name-${place.id}`}>
            {place.name}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
            {place.description}
          </p>
        </div>

        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="font-medium text-foreground">{place.rating}</span>
            <span className="text-muted-foreground">({place.reviewCount})</span>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground">
            <DollarSign className="w-4 h-4" />
            <span>{place.price}</span>
          </div>
        </div>


        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">AI 신뢰도</span>
            <span className="text-primary font-medium">{place.confidence}%</span>
          </div>
          <Progress value={place.confidence} className="h-2" />
        </div>

        <div className="flex gap-2 pt-2">
          <Button
            className="flex-1"
            onClick={onBook}
            data-testid={`button-book-${place.id}`}
          >
            예약하기
          </Button>
          <Button
            variant="outline"
            onClick={onSimilar}
            data-testid={`button-similar-${place.id}`}
          >
            유사 장소
          </Button>
        </div>
      </div>
    </Card>
  );
}
