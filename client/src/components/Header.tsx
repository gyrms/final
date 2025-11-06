import { useState } from "react";
import { Button } from "@/components/ui/button";
import { MapPin, Menu, Home, PlayCircle, Calendar, Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

interface HeaderProps {
  onHome?: () => void;
  onStart?: () => void;
  onBookingCheck?: () => void;
}

export function Header({ onHome, onStart, onBookingCheck }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleMenuItemClick = (action?: () => void) => {
    setIsMenuOpen(false);
    if (action) action();
  };

  const handleLogoClick = () => {
    if (onHome) {
      onHome();
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="border-b border-border sticky top-0 bg-background z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <button 
          className="flex items-center gap-2 hover-elevate active-elevate-2 px-2 py-1 rounded-md transition-all"
          onClick={handleLogoClick}
          data-testid="button-logo-home"
        >
          <MapPin className="w-6 h-6 text-primary" />
          <span className="text-xl font-bold text-foreground">now trip</span>
        </button>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            data-testid="button-theme-toggle"
          >
            {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          </Button>
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                data-testid="button-menu"
              >
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>메뉴</SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-2 mt-8">
                <Button
                  variant="ghost"
                  className="justify-start text-base h-12"
                  onClick={() => handleMenuItemClick(onHome)}
                  data-testid="menu-home"
                >
                  <Home className="w-5 h-5 mr-3" />
                  홈
                </Button>
                {onStart && (
                  <Button
                    variant="ghost"
                    className="justify-start text-base h-12"
                    onClick={() => handleMenuItemClick(onStart)}
                    data-testid="menu-start"
                  >
                    <PlayCircle className="w-5 h-5 mr-3" />
                    시작하기
                  </Button>
                )}
                {onBookingCheck && (
                  <Button
                    variant="ghost"
                    className="justify-start text-base h-12"
                    onClick={() => handleMenuItemClick(onBookingCheck)}
                    data-testid="menu-booking"
                  >
                    <Calendar className="w-5 h-5 mr-3" />
                    예약확인
                  </Button>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
