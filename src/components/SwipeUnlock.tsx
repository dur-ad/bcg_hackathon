import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface SwipeUnlockProps {
  onUnlock: () => void;
  text: string;
}

const SwipeUnlock = ({ onUnlock, text }: SwipeUnlockProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [dragStartX, setDragStartX] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const sliderRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (isUnlocked) return;
    setIsDragging(true);
    setDragStartX(e.clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || isUnlocked) return;
    
    const deltaX = e.clientX - dragStartX;
    const maxDrag = sliderRef.current?.offsetWidth ? sliderRef.current.offsetWidth - 60 : 200;
    
    if (deltaX > 0 && deltaX <= maxDrag) {
      setDragOffset(deltaX);
    }
  };

  const handleMouseUp = () => {
    if (!isDragging || isUnlocked) return;
    
    const maxDrag = sliderRef.current?.offsetWidth ? sliderRef.current.offsetWidth - 60 : 200;
    
    if (dragOffset >= maxDrag * 0.8) {
      setIsUnlocked(true);
      setTimeout(() => {
        onUnlock();
      }, 300);
    } else {
      setDragOffset(0);
    }
    
    setIsDragging(false);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (isUnlocked) return;
    setIsDragging(true);
    setDragStartX(e.touches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || isUnlocked) return;
    
    const deltaX = e.touches[0].clientX - dragStartX;
    const maxDrag = sliderRef.current?.offsetWidth ? sliderRef.current.offsetWidth - 60 : 200;
    
    if (deltaX > 0 && deltaX <= maxDrag) {
      setDragOffset(deltaX);
    }
  };

  const handleTouchEnd = () => {
    if (!isDragging || isUnlocked) return;
    
    const maxDrag = sliderRef.current?.offsetWidth ? sliderRef.current.offsetWidth - 60 : 200;
    
    if (dragOffset >= maxDrag * 0.8) {
      setIsUnlocked(true);
      setTimeout(() => {
        onUnlock();
      }, 300);
    } else {
      setDragOffset(0);
    }
    
    setIsDragging(false);
  };

  // Add global mouse events for smooth dragging
  useEffect(() => {
    if (isDragging) {
      const handleGlobalMouseMove = (e: MouseEvent) => {
        const deltaX = e.clientX - dragStartX;
        const maxDrag = sliderRef.current?.offsetWidth ? sliderRef.current.offsetWidth - 60 : 200;
        
        if (deltaX > 0 && deltaX <= maxDrag) {
          setDragOffset(deltaX);
        }
      };

      const handleGlobalMouseUp = () => {
        handleMouseUp();
      };

      document.addEventListener('mousemove', handleGlobalMouseMove);
      document.addEventListener('mouseup', handleGlobalMouseUp);

      return () => {
        document.removeEventListener('mousemove', handleGlobalMouseMove);
        document.removeEventListener('mouseup', handleGlobalMouseUp);
      };
    }
  }, [isDragging, dragStartX, dragOffset]);

  const maxDrag = sliderRef.current?.offsetWidth ? sliderRef.current.offsetWidth - 60 : 200;
  const progress = Math.min((dragOffset / maxDrag) * 100, 100);

  return (
    <div className="relative">
      {/* Background track */}
      <div 
        ref={sliderRef}
        className="relative w-full h-14 bg-muted/30 rounded-full border border-border/50 overflow-hidden"
      >
        {/* Progress fill */}
        <div 
          className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-200"
          style={{ width: `${progress}%` }}
        />
        
        {/* Text overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-medium text-foreground/80 select-none">
            {isUnlocked ? "Unlocked!" : text}
          </span>
        </div>
        
        {/* Slider handle */}
        <div
          className={`absolute top-1 left-1 w-12 h-12 bg-background rounded-full border-2 border-primary shadow-lg cursor-grab active:cursor-grabbing transition-all duration-200 flex items-center justify-center ${
            isDragging ? 'scale-110' : ''
          } ${isUnlocked ? 'bg-gradient-to-r from-primary to-accent border-primary-foreground' : ''}`}
          style={{ transform: `translateX(${dragOffset}px)` }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {isUnlocked ? (
            <div className="w-6 h-6 rounded-full bg-primary-foreground animate-pulse" />
          ) : (
            <ArrowRight className="w-5 h-5 text-primary" />
          )}
        </div>
      </div>
      
      {/* Instruction text */}
      <p className="text-xs text-muted-foreground text-center mt-2">
        {isUnlocked ? "Welcome to the experience!" : "Swipe to unlock the experience"}
      </p>
    </div>
  );
};

export default SwipeUnlock;
