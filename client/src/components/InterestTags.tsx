import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useMemo } from "react";

// 키워드 매핑 테이블
const keywordMapping: Record<string, string> = {
  "액티비티": "ACTIVITY",
  "드라이브코스": "DRIVE_COURSE",
  "자전거/라이딩": "CYCLING",
  "서핑/수상레저": "WATER_SPORTS",
  "트래킹/하이킹": "HIKING",
  "캠핑/글램핑": "CAMPING",
  "스파/온천": "SPA",
  "원데이클래스": "ONE_DAY_CLASS",
  "이색체험": "UNIQUE_EXP",
  "가족여행": "FAMILY",
  "자연/풍경": "NATURE",
  "역사/유적지": "HISTORICAL",
  "전망대/야경": "NIGHT_VIEW",
  "공원/정원": "PARK",
  "전통시장": "MARKET",
  "박물관/미술관": "MUSEUM",
  "문화유산": "HERITAGE",
  "숨은명소": "HIDDEN_GEM",
  "테마거리": "THEME_STREET",
  "지역명소": "LOCAL_SPOT",
  "카페투어": "CAFE_TOUR",
  "예쁜디저트": "DESSERT",
  "브런치카페": "BRUNCH_CAFE",
  "루프탑카페": "ROOFTOP_CAFE",
  "뷰맛집": "VIEW_CAFE",
  "인생샷": "PHOTO_SPOT",
  "핫플": "HOT_PLACE",
  "신상카페": "NEW_CAFE",
  "감성카페": "AESTHETIC_CAFE",
  "현지인맛집": "LOCAL_FOOD",
  "가성비맛집": "CHEAP_EATS",
  "고급레스토랑": "FINE_DINING",
  "식도락": "GOURMET",
  "분위기좋은": "ATMOSPHERE",
  "전통음식": "TRADITIONAL",
  "세계요리": "WORLD_CUISINE",
  "미슐랭/추천": "MICHELIN",
  "길거리맛집": "STREET_FOOD",
  "술한잔": "DRINKING",
  "뮤지컬/콘서트": "MUSICAL",
  "연극/공연": "THEATER",
  "전시회": "EXHIBITION",
  "페스티벌": "FESTIVAL",
  "독립영화관": "INDIE_CINEMA",
  "지역공연장": "LOCAL_VENUE",
  "클래식/오케스트라": "CLASSICAL",
  "공공예술/거리공연": "STREET_ART",
  "예술교육": "ART_EDUCATION",
  "문화행사캘린더": "CULTURAL_EVENT",
  "신남/에너지": "EXCITING",
  "설렘/새로운경험": "THRILLING",
  "당황/익숙한곳": "FAMILIAR",
  "차분/조용함": "CALM_SPACE",
  "우울/위로": "HEALING",
  "버럭/스트레스해소": "STRESS_RELIEF",
  "소심/편안함": "SAFE_COMFORT",
  "따분/새로운자극": "STIMULATING",
  "비와도괜찮음": "RAIN_OK",
  "야외활동": "OUTDOOR",
  "실내공간": "INDOOR_SPACE",
  "겨울테마": "WINTER_THEME",
  "여름시원함": "SUMMER_COOL"
};

// 키워드 변환 유틸리티
export const getKeywordDbValues = (selectedTags: string[]): string[] => {
  return selectedTags.map(tag => keywordMapping[tag] || tag.toUpperCase());
};

// 카테고리별 해시태그 매핑
const categoryTagsMap: Record<string, string[]> = {
  leisure: [
    "액티비티",
    "드라이브코스",
    "자전거/라이딩",
    "서핑/수상레저",
    "트래킹/하이킹",
    "캠핑/글램핑",
    "스파/온천",
    "원데이클래스",
    "이색체험",
    "가족여행",
  ],
  tourism: [
    "자연/풍경",
    "역사/유적지",
    "전망대/야경",
    "공원/정원",
    "전통시장",
    "박물관/미술관",
    "문화유산",
    "숨은명소",
    "테마거리",
    "지역명소",
  ],
  cafe: [
    "카페투어",
    "예쁜디저트",
    "브런치카페",
    "루프탑카페",
    "뷰맛집",
    "인생샷",
    "핫플",
    "신상카페",
    "감성카페",
  ],
  restaurant: [
    "현지인맛집",
    "가성비맛집",
    "고급레스토랑",
    "식도락",
    "분위기좋은",
    "전통음식",
    "세계요리",
    "미슐랭/추천",
    "길거리맛집",
    "술한잔",
  ],
  performance: [
    "뮤지컬/콘서트",
    "연극/공연",
    "전시회",
    "페스티벌",
    "독립영화관",
    "지역공연장",
    "클래식/오케스트라",
    "공공예술/거리공연",
    "예술교육",
    "문화행사캘린더",
  ],
};

interface InterestTagsProps {
  selected: string[];
  onChange: (tags: string[]) => void;
  selectedCategories: string[];
}

// 카테고리 ID를 한글 라벨로 변환
const categoryLabels: Record<string, string> = {
  all: "선택사항",
  leisure: "레저",
  tourism: "관광지",
  cafe: "카페",
  restaurant: "식당",
  performance: "공연",
};

export function InterestTags({
  selected,
  onChange,
  selectedCategories,
}: InterestTagsProps) {
  const handleToggle = (tag: string) => {
    if (selected.includes(tag)) {
      onChange(selected.filter((t) => t !== tag));
    } else {
      onChange([...selected, tag]);
    }
  };

  // 선택된 카테고리 라벨 생성
  const getCategoryLabel = (): string => {
    if (!selectedCategories || selectedCategories.length === 0) {
      return "선택사항";
    }
    
    if (selectedCategories.includes("all")) {
      return "선택사항";
    }

    const labels = selectedCategories
      .filter((cat) => cat !== "all")
      .map((cat) => categoryLabels[cat] || cat);
    
    return labels.join(", ");
  };

  // 선택된 카테고리에 따라 표시할 태그 결정 (카테고리가 바뀔 때만 다시 계산)
  const visibleTags = useMemo(() => {
    // "전체" 선택 시 랜덤 5개 태그만 표시
    if (selectedCategories.includes("all")) {
      const allTags = Object.values(categoryTagsMap).flat();
      // 랜덤 섞기
      const shuffled = [...allTags].sort(() => Math.random() - 0.5);
      return shuffled.slice(0, 5);
    }

    // selectedCategories가 없거나 비어있으면 표시하지 않음
    if (!selectedCategories || selectedCategories.length === 0) {
      return [];
    }

    // 선택된 카테고리들의 태그만 합쳐서 반환
    const tags = selectedCategories
      .filter((cat) => cat !== "all")
      .flatMap((cat) => categoryTagsMap[cat] || []);

    // 중복 제거
    return Array.from(new Set(tags));
  }, [selectedCategories]);

  // 선택된 카테고리가 없거나 태그가 없으면 표시하지 않음
  if (!selectedCategories || selectedCategories.length === 0 || visibleTags.length === 0) {
    return null;
  }

  const categoryLabel = getCategoryLabel();

  return (
    <div className="space-y-4" data-testid="interest-tags">
      <div className="flex items-center justify-between">
        <label className="text-lg font-semibold text-foreground">
          관심 키워드 ({categoryLabel})
        </label>
        {selected.length > 0 && (
          <span className="text-sm text-primary font-medium">
            {selected.length}개 선택
          </span>
        )}
      </div>

      <div className="grid grid-cols-5 gap-3">
        {visibleTags.map((tag) => (
          <Badge
            key={tag}
            variant={selected.includes(tag) ? "default" : "outline"}
            className={cn(
              "cursor-pointer hover-elevate active-elevate-2 px-4 py-2 text-sm justify-center",
              selected.includes(tag) && "bg-primary text-primary-foreground"
            )}
            onClick={() => handleToggle(tag)}
            data-testid={`badge-tag-${tag}`}
          >
            #{tag}
          </Badge>
        ))}
      </div>
    </div>
  );
}
