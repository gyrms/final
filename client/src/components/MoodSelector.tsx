import { cn } from "@/lib/utils";

const moods = [
  { id: "energetic", label: "활기참", emoji: "⚡" },
  { id: "excited", label: "설렘", emoji: "✨" },
  { id: "calm", label: "차분함", emoji: "🌊" },
  { id: "stress-relief", label: "스트레스 해소", emoji: "🎯" },
  { id: "healing", label: "힐링", emoji: "🌿" },
  { id: "adventure", label: "탐험", emoji: "🗺️" },
  { id: "bored", label: "무료함", emoji: "😑" },
  { id: "tired", label: "피로함", emoji: "😴" },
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
              "p-4 rounded-lg border-2 transition-all hover-elevate active-elevate-2",
              selected === mood.id
                ? "border-primary bg-primary/10"
                : "border-border bg-card"
            )}
            data-testid={`button-mood-${mood.id}`}
          >
            <div className="text-4xl mb-2">{mood.emoji}</div>
            <div className="text-sm font-medium text-foreground">{mood.label}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
