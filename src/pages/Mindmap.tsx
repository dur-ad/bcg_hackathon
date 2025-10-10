import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ExternalLink, User, Linkedin } from "lucide-react";
import SwipeUnlock from "@/components/SwipeUnlock";

const Mindmap = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dreamJob = location.state?.dreamJob || "Your Dream Career";

  const careerNodes = [
    { id: 1, label: "Education Path", x: 30, y: 20 },
    { id: 2, label: "Skills Required", x: 70, y: 20 },
    { id: 3, label: "Entry Roles", x: 30, y: 50 },
    { id: 4, label: "Mid-Level", x: 50, y: 50 },
    { id: 5, label: "Senior Roles", x: 70, y: 50 },
    { id: 6, label: "Certifications", x: 30, y: 80 },
    { id: 7, label: "Networking", x: 70, y: 80 },
  ];

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.1),transparent_50%)]" />

      <div className="relative z-10 container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold gradient-text mb-2">Career Exploration Map</h1>
            <p className="text-muted-foreground">Exploring: <span className="text-secondary font-semibold">{dreamJob}</span></p>
          </div>
          <Button variant="ghost" onClick={() => navigate("/")}>
            Back to Home
          </Button>
        </div>

        <div className="flex gap-8">
          {/* Left side - Mindmap visualization */}
          <div className="flex-1">
            <div className="relative w-full h-[600px] rounded-xl border border-border/50 bg-card/30 backdrop-blur-sm overflow-hidden">
              {/* Center node */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <Card className="p-6 bg-gradient-to-br from-primary to-accent shadow-[var(--shadow-glow)] animate-pulse-glow">
                  <h3 className="text-xl font-bold text-primary-foreground text-center">{dreamJob}</h3>
                </Card>
              </div>

              {/* Career nodes */}
              {careerNodes.map((node) => (
                <div
                  key={node.id}
                  className="absolute animate-float"
                  style={{
                    left: `${node.x}%`,
                    top: `${node.y}%`,
                    animationDelay: `${node.id * 0.5}s`,
                  }}
                >
                  <Card className="p-4 bg-card/80 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all cursor-pointer hover:shadow-[var(--shadow-glow)] hover:scale-105">
                    <p className="text-sm font-medium text-foreground whitespace-nowrap">{node.label}</p>
                  </Card>
                </div>
              ))}

              {/* Connecting lines (SVG overlay) */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <defs>
                  <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{ stopColor: "hsl(270 80% 60%)", stopOpacity: 0.5 }} />
                    <stop offset="100%" style={{ stopColor: "hsl(180 80% 50%)", stopOpacity: 0.5 }} />
                  </linearGradient>
                </defs>
                {careerNodes.map((node) => (
                  <line
                    key={`line-${node.id}`}
                    x1="50%"
                    y1="50%"
                    x2={`${node.x}%`}
                    y2={`${node.y}%`}
                    stroke="url(#lineGradient)"
                    strokeWidth="2"
                    strokeDasharray="5,5"
                  />
                ))}
              </svg>
            </div>
          </div>

          {/* Right side - Profile box (1/4 width) */}
          <div className="w-1/4">
            <Card className="h-[600px] bg-card/50 backdrop-blur-lg border-border/50 p-6 flex flex-col">
              {/* Profile Image */}
              <div className="flex justify-center mb-6">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center border-4 border-primary/30">
                  <User className="w-12 h-12 text-primary-foreground" />
                </div>
              </div>

              {/* Name */}
              <div className="text-center mb-4">
                <h3 className="text-xl font-bold text-foreground mb-1">Sarah Johnson</h3>
                <p className="text-sm text-muted-foreground">Career Success Story</p>
              </div>

              {/* LinkedIn Link */}
              <div className="mb-6">
                <Button
                  variant="outline"
                  className="w-full justify-center gap-2"
                  onClick={() => window.open('https://linkedin.com/in/sarahjohnson', '_blank')}
                >
                  <Linkedin className="w-4 h-4" />
                  View LinkedIn Profile
                  <ExternalLink className="w-3 h-3" />
                </Button>
              </div>

              {/* Try the Vibes Section - Swipe */}
              <div className="flex-1 flex flex-col justify-end">
                <div className="p-6 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20">
                  <div className="text-center mb-4">
                    <h4 className="text-lg font-bold text-foreground mb-2">
                      Try the vibe
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Swipe to unlock the experience
                    </p>
                  </div>
                  
                  <SwipeUnlock 
                    onUnlock={() => navigate("/experience", { state: { dreamJob } })}
                    text="Try the vibe"
                  />
                </div>
              </div>
            </Card>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Mindmap;
