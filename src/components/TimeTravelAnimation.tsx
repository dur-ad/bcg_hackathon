import { useEffect, useState } from "react";

interface TimeTravelAnimationProps {
  isActive: boolean;
  onComplete: () => void;
}

const TimeTravelAnimation = ({ isActive, onComplete }: TimeTravelAnimationProps) => {
  const [phase, setPhase] = useState<"idle" | "traveling" | "arriving" | "complete">("idle");

  useEffect(() => {
    if (isActive) {
      setPhase("traveling");
      
      const travelingTimer = setTimeout(() => {
        setPhase("arriving");
      }, 2000);

      const completeTimer = setTimeout(() => {
        setPhase("complete");
        onComplete();
      }, 4000);

      return () => {
        clearTimeout(travelingTimer);
        clearTimeout(completeTimer);
      };
    } else {
      setPhase("idle");
    }
  }, [isActive, onComplete]);

  if (!isActive) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm">
      <div className="text-center text-white">
        {phase === "traveling" && (
          <div className="space-y-8">
            {/* Animated Spaceship */}
            <div className="relative mx-auto w-32 h-32">
              <div className="absolute inset-0">
                {/* Main body */}
                <div className="w-16 h-8 bg-gradient-to-r from-blue-400 to-purple-600 rounded-t-full mx-auto mt-8 animate-pulse-glow"></div>
                {/* Wings */}
                <div className="absolute top-6 left-2 w-6 h-4 bg-gradient-to-r from-blue-300 to-purple-500 rounded-l-full transform -rotate-12 animate-travel-particles"></div>
                <div className="absolute top-6 right-2 w-6 h-4 bg-gradient-to-r from-blue-300 to-purple-500 rounded-r-full transform rotate-12 animate-travel-particles"></div>
                {/* Exhaust trails */}
                <div className="absolute top-12 left-1/2 transform -translate-x-1/2">
                  <div className="w-1 h-8 bg-gradient-to-b from-yellow-400 via-orange-500 to-red-600 rounded-full animate-rocket-exhaust"></div>
                  <div className="w-1 h-6 bg-gradient-to-b from-yellow-300 via-orange-400 to-red-500 rounded-full ml-2 animate-rocket-exhaust" style={{ animationDelay: "0.2s" }}></div>
                  <div className="w-1 h-4 bg-gradient-to-b from-yellow-200 via-orange-300 to-red-400 rounded-full ml-4 animate-rocket-exhaust" style={{ animationDelay: "0.4s" }}></div>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <h2 className="text-3xl font-bold animate-pulse">Traveling Through Time...</h2>
              <div className="flex justify-center space-x-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
                <div className="w-3 h-3 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
                <div className="w-3 h-3 bg-pink-500 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
              </div>
              <div className="w-64 h-2 bg-gray-700 rounded-full mx-auto overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>
        )}

        {phase === "arriving" && (
          <div className="space-y-8">
            {/* Animated Portal */}
            <div className="relative mx-auto w-40 h-40">
              <div className="absolute inset-0 border-4 border-transparent border-t-purple-500 border-r-blue-500 border-b-pink-500 border-l-cyan-400 rounded-full animate-portal-rings"></div>
              <div className="absolute inset-4 border-4 border-transparent border-t-cyan-400 border-r-pink-500 border-b-blue-500 border-l-purple-500 rounded-full animate-portal-rings" style={{ animationDirection: "reverse", animationDelay: "0.5s" }}></div>
              <div className="absolute inset-8 border-4 border-transparent border-t-blue-500 border-r-purple-500 border-b-cyan-400 border-l-pink-500 rounded-full animate-portal-rings" style={{ animationDelay: "1s" }}></div>
              {/* Portal center */}
              <div className="absolute inset-12 bg-gradient-to-br from-purple-600 via-blue-500 to-pink-600 rounded-full animate-pulse-glow"></div>
              <div className="absolute inset-16 bg-gradient-to-tr from-cyan-400 via-purple-500 to-blue-600 rounded-full animate-pulse" style={{ animationDelay: "0.5s" }}></div>
              {/* Energy waves */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-full animate-energy-wave"></div>
            </div>
            
            <div className="space-y-4">
              <h2 className="text-3xl font-bold animate-pulse">Arriving in the Future...</h2>
              <p className="text-lg opacity-80">Preparing your career exploration...</p>
              <div className="flex justify-center">
                <div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
              </div>
            </div>
          </div>
        )}

        {phase === "complete" && (
          <div className="space-y-8">
            {/* Animated Success Symbol */}
            <div className="relative mx-auto w-32 h-32">
              {/* Ripple effects */}
              <div className="absolute inset-0 border-4 border-green-400 rounded-full animate-success-ripple"></div>
              <div className="absolute inset-2 border-3 border-emerald-400 rounded-full animate-success-ripple" style={{ animationDelay: "0.3s" }}></div>
              <div className="absolute inset-4 border-2 border-teal-400 rounded-full animate-success-ripple" style={{ animationDelay: "0.6s" }}></div>
              
              {/* Main success ring */}
              <div className="absolute inset-8 border-4 border-green-400 rounded-full animate-pulse"></div>
              
              {/* Checkmark */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="relative w-16 h-16">
                  <div className="absolute top-6 left-2 w-6 h-2 bg-green-400 rounded-full transform rotate-45 animate-pulse"></div>
                  <div className="absolute top-8 right-2 w-8 h-2 bg-green-400 rounded-full transform -rotate-45 animate-pulse" style={{ animationDelay: "0.2s" }}></div>
                </div>
              </div>
            </div>
            
            <h2 className="text-3xl font-bold animate-pulse">Welcome to Your Future!</h2>
          </div>
        )}
      </div>

      {/* Animated background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating particles with different sizes and colors */}
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className={`absolute rounded-full opacity-60 animate-float ${
              i % 3 === 0 ? 'w-1 h-1 bg-blue-400' : 
              i % 3 === 1 ? 'w-2 h-2 bg-purple-400' : 
              'w-1.5 h-1.5 bg-pink-400'
            }`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${4 + Math.random() * 3}s`,
            }}
          />
        ))}
        
        {/* Time warp lines with enhanced effects */}
        <div className="absolute inset-0">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute w-px h-full bg-gradient-to-b from-transparent via-white/40 to-transparent animate-time-warp"
              style={{
                left: `${5 + i * 6}%`,
                animationDelay: `${i * 0.3}s`,
                animationDuration: `${2 + Math.random() * 2}s`,
              }}
            />
          ))}
        </div>

        {/* Energy bursts */}
        {phase === "traveling" && (
          <div className="absolute inset-0">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="absolute w-4 h-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full opacity-70 animate-travel-particles"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                }}
              />
            ))}
          </div>
        )}

        {/* Portal energy effects */}
        {phase === "arriving" && (
          <div className="absolute inset-0">
            {[...Array(12)].map((_, i) => (
              <div
                key={i}
                className="absolute w-2 h-2 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full opacity-50 animate-float"
                style={{
                  left: `${20 + (i * 5)}%`,
                  top: `${20 + (i * 4)}%`,
                  animationDelay: `${i * 0.2}s`,
                }}
              />
            ))}
          </div>
        )}

        {/* Success sparkles */}
        {phase === "complete" && (
          <div className="absolute inset-0">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-yellow-300 rounded-full opacity-80 animate-pulse"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 2}s`,
                }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TimeTravelAnimation;
