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
        {/* 실내/실외 텍스트 - 좌상단 */}
        <div className="absolute top-3 left-3 bg-white/90 dark:bg-black/90 backdrop-blur-sm rounded-full px-3 py-1.5">
          <span className="text-xs font-medium text-foreground">
            {place.isIndoor ? "실내" : "실외"}
          </span>
        </div>
        {/* 카테고리 라벨 - 우상단 */}
        <Badge
          className="absolute top-3 right-3 bg-primary text-primary-foreground"
          data-testid={`badge-category-${place.id}`}
        >
          {place.category}
        </Badge>
        {/* 실내/실외 배지 - 우하단 */}
        <div className="absolute bottom-3 right-3">
          <Badge
            className={`text-xs font-medium ${
              place.isIndoor 
                ? "bg-blue-500 text-white" 
                : "bg-green-500 text-white"
            } rounded-full px-3 py-1.5`}
          >
            {place.isIndoor ? "실내" : "실외"}
          </Badge>
        </div>
        {/* 키워드 - 우하단 (실내/실외 배지 왼쪽) */}
        {place.keywords && place.keywords.length > 0 && (
          <div className="absolute bottom-3 left-3 flex flex-wrap gap-1 max-w-[60%]">
            {place.keywords.slice(0, 3).map((keyword, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="text-xs bg-white/90 dark:bg-black/90 backdrop-blur-sm text-foreground"
                data-testid={`badge-keyword-${place.id}-${index}`}
              >
                {keyword}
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

        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="w-4 h-4" />
          <span>현재 위치에서 {place.distance}km</span>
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
