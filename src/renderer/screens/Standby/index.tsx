import { useEffect } from 'react';
import { useConfig } from '@renderer/hooks/use-config';
import { useAppStore } from '@renderer/stores/app';
import { useTheme } from '@renderer/hooks/use-theme';
import { getWidget } from '@widgets/registry';

export function Standby() {
  const { config } = useConfig();
  const { hideStandby } = useAppStore();
  const { theme } = useTheme();

  // Hide standby on any user interaction
  useEffect(() => {
    const handleInteraction = () => {
      hideStandby();
    };

    window.addEventListener('click', handleInteraction);
    window.addEventListener('keydown', handleInteraction);
    window.addEventListener('mousemove', handleInteraction);

    return () => {
      window.removeEventListener('click', handleInteraction);
      window.removeEventListener('keydown', handleInteraction);
      window.removeEventListener('mousemove', handleInteraction);
    };
  }, [hideStandby]);

  if (!config) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-background">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  const { widgets: widgetsConfig } = config;
  const { enabledWidgets, widgetPositions, widgetConfigs } = widgetsConfig;

  return (
    <div className="h-screen w-screen overflow-hidden bg-background p-6">
      <div
        className="grid h-full w-full gap-4"
        style={{
          gridTemplateColumns: `repeat(${widgetsConfig.gridColumns}, 1fr)`,
          gridTemplateRows: `repeat(${widgetsConfig.gridRows}, 1fr)`,
          gap: `${widgetsConfig.gap}px`,
          padding: `${widgetsConfig.padding}px`,
        }}
      >
        {enabledWidgets.map((widgetId) => {
          const widget = getWidget(widgetId);
          if (!widget) return null;

          const position = widgetPositions[widgetId];
          if (!position) return null;

          const WidgetComponent = widget.component;
          const config = widgetConfigs[widgetId] || widget.defaultConfig;

          return (
            <div
              key={widgetId}
              style={{
                gridColumn: `${position.x + 1} / span ${position.w}`,
                gridRow: `${position.y + 1} / span ${position.h}`,
              }}
            >
              <WidgetComponent
                config={config}
                theme={theme}
                onConfigChange={(updates) => {
                  // Handle config updates
                  console.log('Widget config update:', updates);
                }}
                dimensions={{ width: position.w, height: position.h }}
                isVisible={true}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
