import { cn } from "@/lib/utils";

const categories = [
  { id: "all", label: "전체", icon: "🌐", dbValue: "ALL" },
  { id: "leisure", label: "레저", icon: "🏃", dbValue: "LEISURE" },
  { id: "tourism", label: "관광지", icon: "🏛️", dbValue: "TOURIST" },
  { id: "cafe", label: "카페", icon: "☕", dbValue: "CAFE" },
  { id: "restaurant", label: "식당", icon: "🍽️", dbValue: "RESTAURANT" },
  { id: "performance", label: "공연", icon: "🎭", dbValue: "SHOW" },
];

// 카테고리 변환 유틸리티
export const getCategoryDbValues = (selectedIds: string[]): string[] => {
  if (selectedIds.includes("all") || selectedIds.length === 0) return [];
  return selectedIds.map(id => {
    const category = categories.find(cat => cat.id === id);
    return category?.dbValue || id.toUpperCase();
  });
};

export const getCategoryDisplayName = (dbValue: string): string => {
  const category = categories.find(cat => cat.dbValue === dbValue);
  return category?.label || dbValue;
};

interface CategorySelectorProps {
  selected: string[];
  onChange: (categories: string[]) => void;
}

export function CategorySelector({ selected, onChange }: CategorySelectorProps) {
  const handleToggle = (categoryId: string) => {
    if (categoryId === "all") {
      // "전체"를 클릭했을 때 - 이미 선택되어 있으면 해제하지 않음 (최소 1개 유지)
      if (!selected.includes("all")) {
        onChange(["all"]);
      }
    } else {
      const newSelected = selected.filter((id) => id !== "all");
      if (newSelected.includes(categoryId)) {
        // 마지막 1개 카테고리는 해제하지 않음
        if (newSelected.length > 1) {
          onChange(newSelected.filter((id) => id !== categoryId));
        }
      } else {
        onChange([...newSelected, categoryId]);
      }
    }
  };

  return (
    <div className="space-y-4" data-testid="category-selector">
      <label className="text-lg font-semibold text-foreground block">
        어떤 장소를 찾으시나요?
      </label>
      <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => handleToggle(category.id)}
            className={cn(
              "p-4 rounded-3xl transition-all duration-200 transform",
              "hover:-translate-y-0.5 active:scale-95",
              "backdrop-blur-sm",
              selected.includes(category.id)
                ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25 scale-105"
                : "bg-card/50 border border-border/50 hover:border-border hover:shadow-md"
            )}
            data-testid={`badge-category-${category.id}`}
          >
            <div className={cn(
              "text-4xl mb-2 transition-transform duration-200",
              selected.includes(category.id) && "scale-110"
            )}>
              {category.icon}
            </div>
            <div className={cn(
              "text-lg font-bold tracking-tight",
              selected.includes(category.id) ? "text-primary-foreground" : "text-foreground"
            )}>
              {category.label}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
