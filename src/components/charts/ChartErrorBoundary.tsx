import { Component, type ReactNode } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

/**
 * Error boundary state interface
 * @interface ChartErrorBoundaryState
 * @property {boolean} hasError - Whether an error has occurred
 * @property {Error} [error] - The error object if one occurred
 */
interface ChartErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

/**
 * Props interface for ChartErrorBoundary component
 * @interface ChartErrorBoundaryProps
 * @property {ReactNode} children - Child components to wrap
 * @property {ReactNode} [fallback] - Custom fallback UI
 * @property {(error: Error, errorInfo: React.ErrorInfo) => void} [onError] - Error callback
 */
interface ChartErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
}

/**
 * Error boundary component specifically designed for chart components
 *
 * Features:
 * - Catches JavaScript errors in chart rendering
 * - Provides user-friendly error UI with retry options
 * - Logs errors to console for debugging
 * - Customizable fallback UI
 * - Graceful error recovery
 *
 * @param {ChartErrorBoundaryProps} props - Component props
 * @returns {JSX.Element} Error boundary wrapper component
 *
 * @example
 * ```tsx
 * <ChartErrorBoundary onError={(error) => console.error('Chart error:', error)}>
 *   <LineChart data={data} lines={lines} activeLines={activeLines} />
 * </ChartErrorBoundary>
 * ```
 */
class ChartErrorBoundary extends Component<
  ChartErrorBoundaryProps,
  ChartErrorBoundaryState
> {
  constructor(props: ChartErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ChartErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("Chart Error Boundary caught an error:", error, errorInfo);
    this.props.onError?.(error, errorInfo);
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: undefined });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <Card className="w-full">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-destructive">
              <AlertTriangle className="h-5 w-5" />
              Chart Error
            </CardTitle>
            <CardDescription>
              Something went wrong while rendering the chart
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-sm text-muted-foreground">
              {this.state.error?.message || "An unexpected error occurred"}
            </div>
            <div className="flex gap-2">
              <Button onClick={this.handleRetry} variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Try Again
              </Button>
              <Button
                onClick={() => window.location.reload()}
                variant="outline"
                size="sm"
              >
                Reload Page
              </Button>
            </div>
          </CardContent>
        </Card>
      );
    }

    return this.props.children;
  }
}

export default ChartErrorBoundary;
