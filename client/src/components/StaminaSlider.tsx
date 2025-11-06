import { Slider } from "@/components/ui/slider";

interface StaminaSliderProps {
  value: number;
  onChange: (value: number) => void;
}

export function StaminaSlider({ value, onChange }: StaminaSliderProps) {
  const getColor = () => {
    if (value < 30) return "bg-destructive";
    if (value < 70) return "bg-yellow-500";
    return "bg-green-500";
  };

  const getBorderColor = () => {
    if (value < 30) return "border-destructive";
    if (value < 70) return "border-yellow-500";
    return "border-green-500";
  };

  const getTextColor = () => {
    if (value < 30) return "text-destructive";
    if (value < 70) return "text-yellow-500";
    return "text-green-500";
  };

  const getGlowColor = () => {
    if (value < 30) return "shadow-destructive/20";
    if (value < 70) return "shadow-yellow-500/20";
    return "shadow-green-500/20";
  };

  return (
    <div className="space-y-6" data-testid="stamina-slider">
      <div className="text-center">
        <label className="text-sm font-medium text-muted-foreground mb-6 block">
          현재 체력 상태
        </label>
      </div>

      {/* Battery-shaped slider */}
      <div className="flex flex-col items-center gap-6 px-4">
        <div className="relative w-full max-w-md">
          {/* Battery Container */}
          <div className="flex items-center gap-2">
            {/* Battery Body */}
            <div
              className={`relative flex-1 h-32 rounded-lg border-4 ${getBorderColor()} transition-colors duration-300 overflow-hidden bg-card ${getGlowColor()} shadow-lg`}
            >
              {/* Battery Fill */}
              <div
                className={`absolute left-0 top-0 bottom-0 ${getColor()} transition-all duration-300 opacity-20`}
                style={{ width: `${value}%` }}
              />
              
              {/* Percentage Display */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className={`text-4xl font-bold ${getTextColor()} transition-colors duration-300`}>
                  {value}%
                </span>
              </div>

              {/* Slider Overlay */}
              <div className="absolute inset-0 flex items-center px-4">
                <Slider
                  value={[value]}
                  onValueChange={(vals) => onChange(vals[0])}
                  min={10}
                  max={100}
                  step={5}
                  className="w-full [&_[role=slider]]:h-24 [&_[role=slider]]:w-3 [&_[role=slider]]:rounded-sm [&_[role=slider]]:cursor-grab [&_[role=slider]]:active:cursor-grabbing"
                  data-testid="slider-stamina"
                />
              </div>
            </div>

            {/* Battery Terminal */}
            <div
              className={`w-3 h-16 rounded-r ${getColor()} transition-colors duration-300`}
            />
          </div>
        </div>

        {/* Labels */}
        <div className="flex justify-between w-full max-w-md text-sm text-muted-foreground px-2">
          <span>휴식 필요</span>
          <span>보통</span>
          <span>활력 넘침</span>
        </div>
      </div>
    </div>
  );
}
