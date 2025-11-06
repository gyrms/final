import { Slider } from "@/components/ui/slider";

interface StaminaSliderProps {
  value: number;
  onChange: (value: number) => void;
}

export function StaminaSlider({ value, onChange }: StaminaSliderProps) {
  const getGradient = () => {
    if (value < 30) return "from-red-500 to-red-600";
    if (value < 70) return "from-yellow-400 to-yellow-500";
    return "from-green-400 to-green-500";
  };

  const getShadowColor = () => {
    if (value < 30) return "shadow-red-500/30";
    if (value < 70) return "shadow-yellow-500/30";
    return "shadow-green-500/30";
  };

  const getBorderColor = () => {
    if (value < 30) return "border-red-500/20";
    if (value < 70) return "border-yellow-500/20";
    return "border-green-500/20";
  };

  const getTerminalColor = () => {
    if (value < 30) return "bg-gradient-to-b from-red-400 to-red-600";
    if (value < 70) return "bg-gradient-to-b from-yellow-400 to-yellow-600";
    return "bg-gradient-to-b from-green-400 to-green-600";
  };

  return (
    <div className="space-y-6" data-testid="stamina-slider">
      <div className="text-center">
        <label className="text-base font-medium text-foreground mb-6 block">
          현재 체력상태가 어떻게 되세요?
        </label>
      </div>

      {/* Battery-shaped slider */}
      <div className="flex flex-col items-center gap-6 px-4">
        <div className="relative w-full">
          {/* Battery Container */}
          <div className="flex items-center gap-2">
            {/* Battery Body */}
            <div
              className={`relative flex-1 h-24 rounded-xl border-2 ${getBorderColor()} transition-all duration-500 overflow-hidden bg-gradient-to-b from-muted/30 to-muted/50 backdrop-blur-sm ${getShadowColor()} shadow-xl`}
              style={{
                boxShadow: `
                  inset 0 2px 4px rgba(0, 0, 0, 0.1),
                  inset 0 -2px 4px rgba(255, 255, 255, 0.05),
                  0 8px 32px ${value < 30 ? 'rgba(239, 68, 68, 0.3)' : value < 70 ? 'rgba(234, 179, 8, 0.3)' : 'rgba(34, 197, 94, 0.3)'}
                `
              }}
            >
              {/* Battery Fill with Gradient */}
              <div
                className={`absolute left-0 top-0 bottom-0 bg-gradient-to-r ${getGradient()} transition-all duration-500 ease-out`}
                style={{ 
                  width: `${value}%`,
                  boxShadow: 'inset 0 2px 8px rgba(255, 255, 255, 0.3), inset 0 -2px 8px rgba(0, 0, 0, 0.2)'
                }}
              >
                {/* Glossy Overlay */}
                <div 
                  className="absolute inset-0 bg-gradient-to-b from-white/30 via-transparent to-black/10"
                  style={{
                    maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, transparent 50%, rgba(0,0,0,0.1) 100%)'
                  }}
                />
              </div>
              
              {/* Percentage Display */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
                <span 
                  className="text-2xl font-bold transition-all duration-300"
                  style={{
                    textShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
                    color: value > 40 ? 'white' : 'var(--foreground)'
                  }}
                >
                  {value}%
                </span>
              </div>

              {/* Invisible Slider Overlay */}
              <div className="absolute inset-0 flex items-center px-4">
                <Slider
                  value={[value]}
                  onValueChange={(vals) => onChange(vals[0])}
                  min={10}
                  max={100}
                  step={5}
                  className="w-full [&_[role=slider]]:opacity-0 [&_.relative.h-2]:opacity-0"
                  data-testid="slider-stamina"
                />
              </div>
            </div>

            {/* Battery Terminal */}
            <div
              className={`w-4 h-12 rounded-r-lg ${getTerminalColor()} transition-all duration-500 shadow-lg`}
              style={{
                boxShadow: 'inset 0 2px 4px rgba(255, 255, 255, 0.3), inset 0 -2px 4px rgba(0, 0, 0, 0.3)'
              }}
            />
          </div>
        </div>

        {/* Labels */}
        <div className="flex justify-between w-full text-sm text-muted-foreground px-2">
          <span>휴식 필요</span>
          <span>보통</span>
          <span>활력 넘침</span>
        </div>
      </div>
    </div>
  );
}
