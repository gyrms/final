import { Loader2, Sparkles } from "lucide-react";

export function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-6">
        <div className="relative">
          <Loader2 className="w-16 h-16 text-primary animate-spin" />
          <Sparkles className="w-8 h-8 text-primary absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        </div>
        <div className="text-center">
          <h3 className="text-xl font-semibold text-foreground mb-2">
            AI가 완벽한 장소를 찾고 있어요...
          </h3>
          <p className="text-muted-foreground">
            잠시만 기다려주세요
          </p>
        </div>
      </div>
    </div>
  );
}
