import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { User } from "lucide-react";
import sarahImage from "@/assets/sarah-image.png";
import ahmedImage from "@/assets/ahmed-image.png";

const CharacterSelection = () => {
  const navigate = useNavigate();

  const handleCharacterSelect = (character: 'sarah' | 'ahmed') => {
    navigate("/", { state: { selectedCharacter: character } });
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.1),transparent_50%)]" />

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
        <div className="max-w-4xl mx-auto text-center">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            {/* Sarah */}
            <Card 
              className="p-8 bg-card/50 backdrop-blur-lg border-border/50 hover:border-primary/50 transition-all cursor-pointer hover:shadow-[var(--shadow-glow)] group"
              onClick={() => handleCharacterSelect('sarah')}
            >
              <div className="flex flex-col items-center">
                {/* Profile Image */}
                <div className="w-48 h-48 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center border-4 border-primary/30 mb-6 group-hover:scale-110 transition-transform">
                  <img 
                    src={sarahImage} 
                    alt="Sarah" 
                    className="w-full h-full rounded-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      target.parentElement?.querySelector('.fallback-icon')?.classList.remove('hidden');
                    }}
                  />
                  <User className="w-24 h-24 text-primary-foreground fallback-icon hidden" />
                </div>
                
                <h3 className="text-3xl font-bold text-foreground">Sarah</h3>
              </div>
            </Card>

            {/* Ahmed */}
            <Card 
              className="p-8 bg-card/50 backdrop-blur-lg border-border/50 hover:border-secondary/50 transition-all cursor-pointer hover:shadow-[var(--shadow-glow-secondary)] group"
              onClick={() => handleCharacterSelect('ahmed')}
            >
              <div className="flex flex-col items-center">
                {/* Profile Image */}
                <div className="w-48 h-48 rounded-full bg-gradient-to-br from-secondary to-primary flex items-center justify-center border-4 border-secondary/30 mb-6 group-hover:scale-110 transition-transform">
                  <img 
                    src={ahmedImage} 
                    alt="Ahmed" 
                    className="w-full h-full rounded-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      target.parentElement?.querySelector('.fallback-icon')?.classList.remove('hidden');
                    }}
                  />
                  <User className="w-24 h-24 text-primary-foreground fallback-icon hidden" />
                </div>
                
                <h3 className="text-3xl font-bold text-foreground">Ahmed</h3>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CharacterSelection;
