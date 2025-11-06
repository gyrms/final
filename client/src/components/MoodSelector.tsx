import { cn } from "@/lib/utils";

const moods = [
  { id: "joy", label: "신남", emoji: "😆", description: "뭔가 재밌는 걸 하고 싶어요!", dbValue: "EXCITED" },
  { id: "excitement", label: "설렘", emoji: "✨", description: "새로운 경험이 기대돼요!", dbValue: "THRILLED" },
  { id: "anxiety", label: "당황", emoji: "😳", description: "익숙한 곳이 좋을 것 같아요.", dbValue: "CONFUSED" },
  { id: "calm", label: "차분", emoji: "🌿", description: "조용히 머무르고 싶어요.", dbValue: "CALM" },
  { id: "sadness", label: "우울", emoji: "😔", description: "위로가 필요해요.", dbValue: "DEPRESSED" },
  { id: "anger", label: "버럭", emoji: "😤", description: "스트레스 풀고 싶어요!", dbValue: "ANGRY" },
  { id: "fear", label: "소심", emoji: "😟", description: "편안하고 안전한 게 좋아요.", dbValue: "TIMID" },
  { id: "ennui", label: "따분", emoji: "🥱", description: "심심해요. 새로운 자극이 필요해요.", dbValue: "BORED" },
];

// 기분 변환 유틸리티
export const getMoodDbValue = (selectedId: string): string => {
  const mood = moods.find(m => m.id === selectedId);
  return mood?.dbValue || selectedId.toUpperCase();
};

interface MoodSelectorProps {
  selected: string | null;
  onChange: (mood: string) => void;
}

export function MoodSelector({ selected, onChange }: MoodSelectorProps) {
  return (
    <div className="space-y-4" data-testid="mood-selector">
      <label className="text-lg font-semibold text-foreground block">
        지금, 당신은 어떤 기분인가요? *
      </label>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {moods.map((mood) => (
          <button
            key={mood.id}
            onClick={() => onChange(mood.id)}
            className={cn(
              "p-6 rounded-3xl transition-all duration-200 transform",
              "hover:-translate-y-0.5 active:scale-95",
              "backdrop-blur-sm",
              selected === mood.id
                ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25 scale-105"
                : "bg-card/50 border border-border/50 hover:border-border hover:shadow-md"
            )}
            data-testid={`button-mood-${mood.id}`}
          >
            <div className={cn(
              "text-5xl mb-3 transition-transform duration-200",
              selected === mood.id && "scale-110"
            )}>
              {mood.emoji}
            </div>
            <div className={cn(
              "text-xl font-bold tracking-tight mb-1",
              selected === mood.id ? "text-primary-foreground" : "text-foreground"
            )}>
              {mood.label}
            </div>
            <div className={cn(
              "text-xs leading-tight",
              selected === mood.id ? "text-primary-foreground/80" : "text-muted-foreground"
            )}>
              {mood.description}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
