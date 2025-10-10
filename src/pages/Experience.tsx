import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Play, Volume2, Headphones } from "lucide-react";

const Experience = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dreamJob = location.state?.dreamJob || "Your Dream Career";
  const selectedCharacter = location.state?.selectedCharacter || 'sarah';

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.1),transparent_50%)]" />

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate("/mindmap", { state: { dreamJob, selectedCharacter } })}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-4xl font-bold gradient-text mb-2">Experience the Vibe</h1>
              <p className="text-muted-foreground">Immerse yourself in the world of <span className="text-secondary font-semibold">{dreamJob}</span></p>
            </div>
          </div>
        </div>

        {/* Experience Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left side - Interactive Experience */}
          <div className="space-y-6">
            <Card className="p-8 bg-card/50 backdrop-blur-lg border-border/50">
              <div className="text-center mb-6">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-4 animate-pulse-glow">
                  <Play className="w-10 h-10 text-primary-foreground" />
                </div>
                <h2 className="text-2xl font-bold text-foreground mb-2">Interactive Experience</h2>
                <p className="text-muted-foreground">Step into the shoes of a {dreamJob.toLowerCase()}</p>
              </div>

              <div className="space-y-4">
                <Button className="w-full justify-start gap-3" variant="outline" size="lg">
                  <Headphones className="w-5 h-5" />
                  <div className="text-left">
                    <div className="font-semibold">Listen to a Day in the Life</div>
                    <div className="text-sm text-muted-foreground">Audio experience coming soon</div>
                  </div>
                </Button>

                <Button className="w-full justify-start gap-3" variant="outline" size="lg">
                  <Volume2 className="w-5 h-5" />
                  <div className="text-left">
                    <div className="font-semibold">Workplace Sounds</div>
                    <div className="text-sm text-muted-foreground">Immerse yourself in the environment</div>
                  </div>
                </Button>

                <Button 
                  className="w-full justify-start gap-3" 
                  variant="hero" 
                  size="lg"
                  onClick={() => navigate("/chatbot", { state: { dreamJob, selectedCharacter } })}
                >
                  <Play className="w-5 h-5" />
                  <div className="text-left">
                    <div className="font-semibold">Start Interactive Chat</div>
                    <div className="text-sm text-primary-foreground/80">Experience the career through conversation</div>
                  </div>
                </Button>
              </div>
            </Card>
          </div>

          {/* Right side - Career Insights */}
          <div className="space-y-6">
            <Card className="p-6 bg-card/50 backdrop-blur-lg border-border/50">
              <h3 className="text-xl font-bold text-foreground mb-4">Career Insights</h3>
              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-muted/50">
                  <h4 className="font-semibold text-foreground mb-2">Typical Day</h4>
                  <p className="text-sm text-muted-foreground">
                    Experience what a typical day looks like for a {dreamJob.toLowerCase()}
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-muted/50">
                  <h4 className="font-semibold text-foreground mb-2">Work Environment</h4>
                  <p className="text-sm text-muted-foreground">
                    Discover the tools, technologies, and spaces you'd work with
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-muted/50">
                  <h4 className="font-semibold text-foreground mb-2">Skills & Challenges</h4>
                  <p className="text-sm text-muted-foreground">
                    Learn about the skills you'd develop and challenges you'd face
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-card/50 backdrop-blur-lg border-border/50">
              <h3 className="text-xl font-bold text-foreground mb-4">Ready to Explore?</h3>
              <p className="text-muted-foreground mb-4">
                Chat with your Time Travel Ally to get personalized insights about this career path.
              </p>
              <Button 
                variant="hero" 
                className="w-full"
                onClick={() => navigate("/chatbot", { state: { dreamJob, selectedCharacter } })}
              >
                Start Career Chat
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experience;
