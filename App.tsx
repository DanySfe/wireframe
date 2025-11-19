import { useState } from "react";
import { HomeScreen } from "./components/screens/HomeScreen";
import { ScanScreen } from "./components/screens/ScanScreen";
import { ItemDetailsScreen } from "./components/screens/ItemDetailsScreen";
import { OutfitHistoryScreen } from "./components/screens/OutfitHistoryScreen";
import { ClosetScreen } from "./components/screens/ClosetScreen";
import { SuggestedOutfitsScreen } from "./components/screens/SuggestedOutfitsScreen";
import { BottomNav } from "./components/BottomNav";

type Screen = "home" | "closet" | "scan" | "outfits" | "profile" | "item-details" | "outfit-history";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("home");

  const renderScreen = () => {
    switch (currentScreen) {
      case "home":
        return <HomeScreen onNavigate={setCurrentScreen} />;
      case "scan":
        return <ScanScreen onNavigate={setCurrentScreen} />;
      case "item-details":
        return <ItemDetailsScreen onNavigate={setCurrentScreen} />;
      case "outfit-history":
        return <OutfitHistoryScreen onNavigate={setCurrentScreen} />;
      case "closet":
        return <ClosetScreen onNavigate={setCurrentScreen} />;
      case "outfits":
        return <SuggestedOutfitsScreen onNavigate={setCurrentScreen} />;
      default:
        return <HomeScreen onNavigate={setCurrentScreen} />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {renderScreen()}
      <BottomNav currentScreen={currentScreen} onNavigate={setCurrentScreen} />
    </div>
  );
}
