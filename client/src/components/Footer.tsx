import { MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border py-12 px-4 mt-auto">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-3">
            <button 
              className="flex items-center gap-2 hover-elevate active-elevate-2 px-2 py-1 rounded-md transition-all"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              data-testid="button-logo-home-footer"
            >
              <MapPin className="w-5 h-5 text-primary" />
              <span className="font-semibold text-foreground">now trip</span>
            </button>
            <p className="text-sm text-muted-foreground italic">
              지금 이순간 스며드는 여가.
            </p>
          </div>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <button className="hover-elevate active-elevate-2">개인정보처리방침</button>
            <button className="hover-elevate active-elevate-2">이용약관</button>
          </div>
          <div className="text-sm text-muted-foreground">
            © 2025 now trip. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
