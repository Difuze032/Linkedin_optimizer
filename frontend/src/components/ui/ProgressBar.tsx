
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

interface ProgressBarProps {
  value: number;
  max?: number;
  className?: string;
  barClassName?: string;
  animated?: boolean;
  label?: string;
  showValue?: boolean;
}

const ProgressBar = ({
  value,
  max = 100,
  className,
  barClassName,
  animated = true,
  label,
  showValue = true
}: ProgressBarProps) => {
  const [width, setWidth] = useState(0);
  
  // Calculate the percentage
  const percentage = Math.min(Math.max(0, value), max) / max * 100;
  
  // Animate the progress bar when the component mounts
  useEffect(() => {
    const timer = setTimeout(() => {
      setWidth(percentage);
    }, 100); // Small delay for animation
    
    return () => clearTimeout(timer);
  }, [percentage]);
  
  // Determine color based on percentage
  const getColorClass = () => {
    if (percentage < 30) return "bg-red-500";
    if (percentage < 70) return "bg-yellow-500";
    return "bg-green-500";
  };
  
  return (
    <div className={cn("w-full space-y-1", className)}>
      {(label || showValue) && (
        <div className="flex justify-between text-sm font-medium">
          {label && <span>{label}</span>}
          {showValue && <span>{Math.round(percentage)}%</span>}
        </div>
      )}
      <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
        <div 
          className={cn(
            "h-full rounded-full transition-all duration-1000 ease-out",
            animated ? "transition-all duration-1000 ease-out" : "",
            barClassName || getColorClass()
          )}
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
