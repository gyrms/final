import { cn } from "@/lib/utils";

const moods = [
  { id: "energetic", label: "활기참", emoji: "⚡" },
  { id: "excited", label: "설렘", emoji: "✨" },
  { id: "calm", label: "차분함", emoji: "🌊" },
  { id: "stress-relief", label: "스트레스 해소", emoji: "🎯" },
  { id: "healing", label: "힐링", emoji: "🌿" },
  { id: "adventure", label: "도전", emoji: "🗺️" },
  { id: "bored", label: "심심함", emoji: "😑" },
  { id: "tired", label: "모르겠음", emoji: "😴" },
];

interface MoodSelectorProps {
  selected: string | null;
  onChange: (mood: string) => void;
}

export function MoodSelector({ selected, onChange }: MoodSelectorProps) {
  return (
    <div className="space-y-4" data-testid="mood-selector">
      <label className="text-sm font-medium text-muted-foreground block">
        지금 기분은 어떠신가요? *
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
              "text-sm font-semibold tracking-tight",
              selected === mood.id ? "text-primary-foreground" : "text-foreground"
            )}>
              {mood.label}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
