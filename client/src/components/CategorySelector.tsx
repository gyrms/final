import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

const categories = [
  { id: "all", label: "전체", icon: "🌐" },
  { id: "leisure", label: "레저", icon: "🏃" },
  { id: "tourism", label: "관광지", icon: "🏛️" },
  { id: "cafe", label: "카페", icon: "☕" },
  { id: "restaurant", label: "식당", icon: "🍽️" },
  { id: "performance", label: "공연", icon: "🎭" },
];

interface CategorySelectorProps {
  selected: string[];
  onChange: (categories: string[]) => void;
}

export function CategorySelector({ selected, onChange }: CategorySelectorProps) {
  const handleToggle = (categoryId: string) => {
    if (categoryId === "all") {
      onChange(selected.includes("all") ? [] : ["all"]);
    } else {
      const newSelected = selected.filter((id) => id !== "all");
      if (newSelected.includes(categoryId)) {
        onChange(newSelected.filter((id) => id !== categoryId));
      } else {
        onChange([...newSelected, categoryId]);
      }
    }
  };

  return (
    <div className="space-y-4" data-testid="category-selector">
      <label className="text-sm font-medium text-muted-foreground block">
        어떤 장소를 찾으시나요?
      </label>
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <Badge
            key={category.id}
            variant={selected.includes(category.id) ? "default" : "outline"}
            className={cn(
              "px-4 py-2 text-sm cursor-pointer hover-elevate active-elevate-2",
              selected.includes(category.id) && "bg-primary text-primary-foreground"
            )}
            onClick={() => handleToggle(category.id)}
            data-testid={`badge-category-${category.id}`}
          >
            <span className="mr-2">{category.icon}</span>
            {category.label}
          </Badge>
        ))}
      </div>
    </div>
  );
}
