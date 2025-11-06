import { Slider } from "@/components/ui/slider";
import { Battery, BatteryLow, BatteryMedium, BatteryFull } from "lucide-react";

interface StaminaSliderProps {
  value: number;
  onChange: (value: number) => void;
}

export function StaminaSlider({ value, onChange }: StaminaSliderProps) {
  const getColor = () => {
    if (value < 30) return "text-destructive";
    if (value < 70) return "text-yellow-500";
    return "text-green-500";
  };

  const getBgColor = () => {
    if (value < 30) return "from-destructive/20 to-destructive/10";
    if (value < 70) return "from-yellow-500/20 to-yellow-500/10";
    return "from-green-500/20 to-green-500/10";
  };

  const BatteryIcon = () => {
    if (value < 30) return <BatteryLow className={`w-12 h-12 ${getColor()}`} />;
    if (value < 70) return <BatteryMedium className={`w-12 h-12 ${getColor()}`} />;
    return <BatteryFull className={`w-12 h-12 ${getColor()}`} />;
  };

  return (
    <div className="space-y-6" data-testid="stamina-slider">
      <div className="text-center">
        <label className="text-sm font-medium text-muted-foreground mb-4 block">
          현재 체력 상태
        </label>
        <div className="flex items-center justify-center gap-4 mb-6">
          <BatteryIcon />
          <div className={`text-5xl font-bold ${getColor()}`}>{value}%</div>
        </div>
      </div>

      <div className={`p-8 rounded-lg bg-gradient-to-r ${getBgColor()}`}>
        <Slider
          value={[value]}
          onValueChange={(vals) => onChange(vals[0])}
          min={10}
          max={100}
          step={5}
          className="w-full"
          data-testid="slider-stamina"
        />
      </div>

      <div className="flex justify-between text-sm text-muted-foreground px-2">
        <span>휴식 필요</span>
        <span>보통</span>
        <span>활력 넘침</span>
      </div>
    </div>
  );
}
