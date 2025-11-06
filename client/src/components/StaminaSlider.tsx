import { useRef, useCallback } from "react";

interface StaminaSliderProps {
  value: number;
  onChange: (value: number) => void;
}

export function StaminaSlider({ value, onChange }: StaminaSliderProps) {
  const batteryRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const calculateValue = useCallback((clientX: number) => {
    if (!batteryRef.current) return value;
    
    const rect = batteryRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    
    // 5단위로 반올림
    const roundedValue = Math.max(10, Math.round(percentage / 5) * 5);
    return Math.min(100, roundedValue);
  }, [value]);

  const handleStart = useCallback((clientX: number) => {
    isDragging.current = true;
    const newValue = calculateValue(clientX);
    onChange(newValue);
  }, [calculateValue, onChange]);

  const handleMove = useCallback((clientX: number) => {
    if (!isDragging.current) return;
    const newValue = calculateValue(clientX);
    onChange(newValue);
  }, [calculateValue, onChange]);

  const handleEnd = useCallback(() => {
    isDragging.current = false;
  }, []);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    handleStart(e.clientX);
    
    const handleMouseMove = (e: MouseEvent) => handleMove(e.clientX);
    const handleMouseUp = () => {
      handleEnd();
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
    
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  }, [handleStart, handleMove, handleEnd]);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    e.preventDefault();
    const touch = e.touches[0];
    handleStart(touch.clientX);
    
    const handleTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      handleMove(touch.clientX);
    };
    
    const handleTouchEnd = () => {
      handleEnd();
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('touchend', handleTouchEnd);
    };
    
    document.addEventListener('touchmove', handleTouchMove, { passive: false });
    document.addEventListener('touchend', handleTouchEnd);
  }, [handleStart, handleMove, handleEnd]);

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
        <label className="text-sm font-medium text-muted-foreground mb-6 block">
          현재 체력 상태
        </label>
      </div>

      {/* Battery-shaped slider */}
      <div className="flex flex-col items-center gap-6 px-4">
        <div className="relative w-full">
          {/* Battery Container */}
          <div className="flex items-center gap-2">
            {/* Battery Body */}
            <div
              ref={batteryRef}
              className={`relative flex-1 h-24 rounded-xl border-2 ${getBorderColor()} transition-all duration-500 overflow-hidden bg-gradient-to-b from-muted/30 to-muted/50 backdrop-blur-sm ${getShadowColor()} shadow-xl cursor-pointer select-none`}
              style={{
                boxShadow: `
                  inset 0 2px 4px rgba(0, 0, 0, 0.1),
                  inset 0 -2px 4px rgba(255, 255, 255, 0.05),
                  0 8px 32px ${value < 30 ? 'rgba(239, 68, 68, 0.3)' : value < 70 ? 'rgba(234, 179, 8, 0.3)' : 'rgba(34, 197, 94, 0.3)'}
                `,
                pointerEvents: 'all'
              }}
              onMouseDown={handleMouseDown}
              onTouchStart={handleTouchStart}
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
