import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

const tagGroups = [
  {
    id: "food",
    title: "먹고 마시기",
    tags: [
      "맛집탐방",
      "카페투어",
      "예쁜디저트",
      "현지인맛집",
      "가성비맛집",
      "고급레스토랑",
      "술한잔",
    ],
  },
  {
    id: "activities",
    title: "볼거리 & 즐길거리",
    tags: ["자연/풍경", "인생샷", "야경", "액티비티", "쇼핑", "드라이브코스"],
  },
  {
    id: "culture",
    title: "문화 & 체험",
    tags: ["역사/유적지", "박물관/미술관", "이색체험", "원데이클래스", "전통시장"],
  },
  {
    id: "theme",
    title: "테마",
    tags: ["핫플", "신상", "숨은명소", "가족여행", "반려동물동반", "혼자여행"],
  },
];

interface InterestTagsProps {
  selected: string[];
  onChange: (tags: string[]) => void;
}

export function InterestTags({ selected, onChange }: InterestTagsProps) {
  const handleToggle = (tag: string) => {
    if (selected.includes(tag)) {
      onChange(selected.filter((t) => t !== tag));
    } else {
      onChange([...selected, tag]);
    }
  };

  return (
    <div className="space-y-4" data-testid="interest-tags">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-muted-foreground">
          관심 키워드 (선택)
        </label>
        {selected.length > 0 && (
          <span className="text-sm text-primary font-medium">
            {selected.length}개 선택
          </span>
        )}
      </div>

      <Accordion type="multiple" className="w-full">
        {tagGroups.map((group) => (
          <AccordionItem key={group.id} value={group.id}>
            <AccordionTrigger className="text-sm font-medium">
              {group.title}
            </AccordionTrigger>
            <AccordionContent>
              <div className="flex flex-wrap gap-2 pt-2">
                {group.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant={selected.includes(tag) ? "default" : "outline"}
                    className={cn(
                      "cursor-pointer hover-elevate active-elevate-2",
                      selected.includes(tag) && "bg-primary text-primary-foreground"
                    )}
                    onClick={() => handleToggle(tag)}
                    data-testid={`badge-tag-${tag}`}
                  >
                    #{tag}
                  </Badge>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
