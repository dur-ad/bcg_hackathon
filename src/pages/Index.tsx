import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Rocket } from "lucide-react";
import heroBg from "@/assets/background_home.png";
import timeTravelAllyPic from "@/assets/time-travel-alley-pic.jpg";
import TimeTravelAnimation from "@/components/TimeTravelAnimation";

const Index = () => {
  const [dreamJob, setDreamJob] = useState("");
  const [isTimeTraveling, setIsTimeTraveling] = useState(false);
  const [showHelper, setShowHelper] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();
  const selectedCharacter = location.state?.selectedCharacter || 'sarah';

  const handleExplore = () => {
    if (dreamJob.trim()) {
      setIsTimeTraveling(true);
    }
  };

  const handleTimeTravelComplete = () => {
    setIsTimeTraveling(false);
    navigate("/mindmap", { state: { dreamJob, selectedCharacter } });
  };

  return (
    <>
      <TimeTravelAnimation isActive={isTimeTraveling} onComplete={handleTimeTravelComplete} />
      <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Hero background */}
      <div 
        className="absolute inset-0 opacity-30 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/80 to-background" />

      {/* Floating particles effect */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-primary rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex items-center justify-center min-h-screen px-4">
        {/* Hero section - centered */}
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-6xl md:text-7xl font-bold mb-12 leading-tight">
            <span className="gradient-text">Tell me your dream job,</span>
            <br />
            <span className="text-foreground">let's explore it</span>
          </h1>

          {/* Input section */}
          <Card className="p-8 bg-card/50 backdrop-blur-lg border-border/50 shadow-[var(--shadow-glow)] max-w-2xl mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <Input
                value={dreamJob}
                onChange={(e) => setDreamJob(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleExplore()}
                placeholder="e.g., Software Engineer, Doctor, Artist..."
                className="flex-1 h-14 text-lg bg-background/50 border-border/50"
              />
              <Button
                onClick={handleExplore}
                variant="hero"
                size="lg"
                className="h-14 px-8 text-lg"
                disabled={!dreamJob.trim()}
              >
                <Rocket className="w-5 h-5 mr-2" />
                Explore
              </Button>
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              Enter any career or job title to start your exploration
            </p>
          </Card>
        </div>

        {/* Helper box */}
        {showHelper && (
          <Card className="fixed bottom-8 right-8 p-8 max-w-sm bg-card/90 backdrop-blur-lg border-primary/30 shadow-[var(--shadow-glow)] animate-float">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <img 
                  src={timeTravelAllyPic} 
                  alt="Time Travel Ally" 
                  className="w-16 h-16 rounded-full object-cover border-2 border-primary/30"
                />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold mb-3 text-foreground">Confused?</h3>
                <p className="text-sm text-muted-foreground mb-6">
                  Your Time Travel Ally can help guide you through your career journey!
                </p>
                <Button
                  size="default"
                  variant="hero"
                  onClick={() => navigate("/chatbot", { state: { selectedCharacter } })}
                  className="w-full"
                >
                  Get Help
                </Button>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
    </>
  );
};

export default Index;
