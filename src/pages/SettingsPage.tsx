import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Settings } from "lucide-react";

/**
 * Settings page component - Coming Soon
 *
 * @returns {JSX.Element} Coming soon page component
 */
const SettingsPage = () => {
  return (
    <div className="container mx-auto py-8">
      <Card className="max-w-md mx-auto text-center">
        <CardHeader>
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <Settings className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="text-2xl font-bold">Settings</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Coming Soon</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default SettingsPage;
