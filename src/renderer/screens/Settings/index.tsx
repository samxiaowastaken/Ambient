import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@renderer/components/ui/card';

export function Settings() {
  return (
    <div className="h-screen w-screen overflow-auto bg-background p-8">
      <div className="mx-auto max-w-4xl space-y-8">
        <div>
          <h1 className="text-4xl font-bold">Settings</h1>
          <p className="mt-2 text-muted-foreground">
            Configure your Ambient experience
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Coming Soon</CardTitle>
            <CardDescription>
              Settings panel will be implemented in the next iteration
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              For now, you can edit the config file directly at ~/.ambient/config.json
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
