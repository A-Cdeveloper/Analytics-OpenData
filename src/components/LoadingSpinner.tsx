import { Loader2 } from "lucide-react";

interface LoadingSpinnerProps {
  heightClass?: string;
}

const LoadingSpinner = ({ heightClass = "h-24" }: LoadingSpinnerProps) => {
  return (
    <div className={`flex ${heightClass} items-center justify-center`}>
      <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
      <span className="sr-only">Loading</span>
    </div>
  );
};

export default LoadingSpinner;
