import { useState, useEffect } from "react";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SplashScreen } from "@/components/SplashScreen";
import { LandingPage } from "@/components/LandingPage";
import { InputForm, type FormData } from "@/components/InputForm";
import { LoadingScreen } from "@/components/LoadingScreen";
import { RecommendationPage } from "@/components/RecommendationPage";
import { BookingPage } from "@/components/BookingPage";
import { Toaster } from "@/components/ui/toaster";

type Screen = "splash" | "landing" | "input" | "loading" | "results" | "booking";

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("splash");

  useEffect(() => {
    const visited = sessionStorage.getItem("visited");
    if (visited) {
      setCurrentScreen("landing");
    }
  }, []);

  const handleSplashComplete = () => {
    sessionStorage.setItem("visited", "true");
    setCurrentScreen("landing");
  };

  const handleStart = () => {
    setCurrentScreen("input");
  };

  const handleFormSubmit = (data: FormData) => {
    console.log("Form data:", data);
    setCurrentScreen("loading");
    setTimeout(() => {
      setCurrentScreen("results");
    }, 2000);
  };

  const handleBackToLanding = () => {
    setCurrentScreen("landing");
  };

  const handleBackToInput = () => {
    setCurrentScreen("input");
  };

  const handleBookingCheck = () => {
    setCurrentScreen("booking");
  };

  const handleAdmin = () => {
    console.log("Admin clicked");
  };

  return (
    <ThemeProvider>
      {currentScreen === "splash" && (
        <SplashScreen onComplete={handleSplashComplete} />
      )}
      {currentScreen === "landing" && (
        <LandingPage
          onStart={handleStart}
          onBookingCheck={handleBookingCheck}
          onAdmin={handleAdmin}
        />
      )}
      {currentScreen === "input" && (
        <InputForm 
          onSubmit={handleFormSubmit} 
          onBack={handleBackToLanding}
          onBookingCheck={handleBookingCheck}
        />
      )}
      {currentScreen === "loading" && <LoadingScreen />}
      {currentScreen === "results" && (
        <RecommendationPage 
          onBack={handleBackToInput}
          onHome={handleBackToLanding}
          onBookingCheck={handleBookingCheck}
        />
      )}
      {currentScreen === "booking" && (
        <BookingPage 
          onBack={handleBackToLanding}
          onStart={handleStart}
        />
      )}
      <Toaster />
    </ThemeProvider>
  );
}

export default App;
