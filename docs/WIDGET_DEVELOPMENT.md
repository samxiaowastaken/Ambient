# Widget Development Guide

This guide covers everything you need to know about creating widgets for Ambient.

## Overview

Widgets are self-contained, reusable components that display information or provide controls on the standby display. Each widget is a React component with a standardized interface.

## Widget Anatomy

### Basic Structure

```typescript
import { Widget, WidgetProps } from '@/shared/types/widget';
import { Card } from '@/components/ui/card';

interface MyWidgetConfig {
  title: string;
  refreshInterval: number;
}

const MyWidgetComponent: React.FC<WidgetProps<MyWidgetConfig>> = ({
  config,
  theme,
  onConfigChange,
}) => {
  return (
    <Card className="p-4">
      <h3 className="text-xl font-bold">{config.title}</h3>
      {/* Widget content */}
    </Card>
  );
};

export const myWidget: Widget<MyWidgetConfig> = {
  id: 'my-widget',
  name: 'My Widget',
  description: 'A custom widget',
  component: MyWidgetComponent,
  defaultConfig: {
    title: 'My Widget',
    refreshInterval: 60000,
  },
  configSchema: {
    type: 'object',
    properties: {
      title: {
        type: 'string',
        title: 'Widget Title',
      },
      refreshInterval: {
        type: 'number',
        title: 'Refresh Interval (ms)',
        minimum: 1000,
      },
    },
  },
  size: {
    minWidth: 1,
    minHeight: 1,
    defaultWidth: 2,
    defaultHeight: 2,
  },
  category: 'information',
};
```

## Widget Properties

### Required Properties

- **id**: Unique identifier (use kebab-case)
- **name**: Display name
- **description**: Brief description
- **component**: React component
- **defaultConfig**: Default configuration
- **size**: Size constraints

### Optional Properties

- **icon**: Icon component or name
- **category**: Widget category
- **configSchema**: JSON Schema for config validation
- **permissions**: Required permissions (e.g., network, location)
- **dependencies**: Other widgets or services required

## Widget Categories

- **information**: Display data (clock, weather, calendar)
- **controls**: Interactive controls (media, quick actions)
- **system**: System information (battery, CPU, memory)
- **social**: Social media integrations
- **productivity**: Task lists, notes, reminders
- **entertainment**: Games, fun widgets

## Component Props

### WidgetProps Interface

```typescript
interface WidgetProps<TConfig = any> {
  // Widget configuration
  config: TConfig;

  // Current theme
  theme: Theme;

  // Callback to update config
  onConfigChange: (config: Partial<TConfig>) => void;

  // Widget dimensions (in grid units)
  dimensions: {
    width: number;
    height: number;
  };

  // Whether widget is currently visible
  isVisible: boolean;
}
```

## State Management

### Local State

Use React hooks for widget-local state:

```typescript
const MyWidget: React.FC<WidgetProps> = ({ config }) => {
  const [data, setData] = useState<Data | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  // ...
};
```

### Data Fetching

Use TanStack Query for data fetching:

```typescript
import { useQuery } from '@tanstack/react-query';

const MyWidget: React.FC<WidgetProps<MyConfig>> = ({ config }) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['myWidget', config.id],
    queryFn: () => fetchData(config.apiKey),
    refetchInterval: config.refreshInterval,
  });

  if (isLoading) return <LoadingState />;
  if (error) return <ErrorState error={error} />;

  return <DataDisplay data={data} />;
};
```

## Configuration

### Config Schema

Define configuration using JSON Schema:

```typescript
configSchema: {
  type: 'object',
  required: ['apiKey'],
  properties: {
    apiKey: {
      type: 'string',
      title: 'API Key',
      description: 'Your API key for the service',
    },
    units: {
      type: 'string',
      title: 'Units',
      enum: ['metric', 'imperial'],
      default: 'metric',
    },
    showIcon: {
      type: 'boolean',
      title: 'Show Icon',
      default: true,
    },
  },
}
```

### Config UI

Config UI is auto-generated from schema, or provide custom component:

```typescript
const ConfigComponent: React.FC<ConfigProps<MyConfig>> = ({
  config,
  onChange,
}) => {
  return (
    <div className="space-y-4">
      <Input
        label="API Key"
        value={config.apiKey}
        onChange={(e) => onChange({ apiKey: e.target.value })}
      />
      <Select
        label="Units"
        value={config.units}
        onChange={(value) => onChange({ units: value })}
        options={[
          { label: 'Metric', value: 'metric' },
          { label: 'Imperial', value: 'imperial' },
        ]}
      />
    </div>
  );
};

export const myWidget: Widget = {
  // ...
  ConfigComponent,
};
```

## Styling

### Theme Support

Always support both light and dark themes:

```typescript
const MyWidget: React.FC<WidgetProps> = ({ theme }) => {
  return (
    <div className={cn(
      'p-4 rounded-lg',
      theme.mode === 'dark'
        ? 'bg-gray-800 text-white'
        : 'bg-white text-gray-900'
    )}>
      {/* Content */}
    </div>
  );
};
```

### Using Tailwind

Prefer Tailwind utilities:

```typescript
<div className="flex items-center justify-between p-4 bg-background text-foreground">
  <span className="text-2xl font-bold">Title</span>
  <Icon className="w-6 h-6 text-muted-foreground" />
</div>
```

### Responsive Sizing

Adapt to different widget sizes:

```typescript
const MyWidget: React.FC<WidgetProps> = ({ dimensions }) => {
  const isSmall = dimensions.width < 2 || dimensions.height < 2;

  return (
    <div className={cn(
      'p-4',
      isSmall ? 'text-sm' : 'text-base'
    )}>
      {isSmall ? <CompactView /> : <FullView />}
    </div>
  );
};
```

## Best Practices

### Performance

1. **Memoize expensive computations**:
   ```typescript
   const formattedData = useMemo(
     () => formatData(data),
     [data]
   );
   ```

2. **Debounce frequent updates**:
   ```typescript
   const debouncedUpdate = useDebouncedCallback(
     (value) => onConfigChange({ value }),
     500
   );
   ```

3. **Lazy load heavy components**:
   ```typescript
   const HeavyComponent = lazy(() => import('./HeavyComponent'));
   ```

### Accessibility

1. **Use semantic HTML**:
   ```typescript
   <button aria-label="Refresh widget" onClick={refresh}>
     <RefreshIcon />
   </button>
   ```

2. **Keyboard navigation**:
   ```typescript
   <div
     role="button"
     tabIndex={0}
     onClick={handleClick}
     onKeyDown={(e) => e.key === 'Enter' && handleClick()}
   >
     Click me
   </div>
   ```

3. **Screen reader support**:
   ```typescript
   <div aria-live="polite" aria-atomic="true">
     {statusMessage}
   </div>
   ```

### Error Handling

Always handle errors gracefully:

```typescript
const MyWidget: React.FC<WidgetProps> = () => {
  const { data, error } = useQuery({...});

  if (error) {
    return (
      <Card className="p-4 border-red-500">
        <h3 className="text-red-500 font-bold">Error</h3>
        <p className="text-sm">{error.message}</p>
        <Button onClick={retry}>Retry</Button>
      </Card>
    );
  }

  return <NormalView data={data} />;
};
```

### Loading States

Provide feedback during loading:

```typescript
if (isLoading) {
  return (
    <Card className="p-4">
      <Skeleton className="h-8 w-32 mb-2" />
      <Skeleton className="h-4 w-full mb-1" />
      <Skeleton className="h-4 w-3/4" />
    </Card>
  );
}
```

## Testing

### Unit Tests

```typescript
import { render, screen } from '@testing-library/react';
import { MyWidgetComponent } from './MyWidget';

describe('MyWidget', () => {
  it('renders with config', () => {
    render(
      <MyWidgetComponent
        config={{ title: 'Test' }}
        theme={mockTheme}
        onConfigChange={jest.fn()}
        dimensions={{ width: 2, height: 2 }}
        isVisible={true}
      />
    );

    expect(screen.getByText('Test')).toBeInTheDocument();
  });

  it('updates config on change', () => {
    const onConfigChange = jest.fn();
    render(
      <MyWidgetComponent
        config={{ title: 'Test' }}
        theme={mockTheme}
        onConfigChange={onConfigChange}
        dimensions={{ width: 2, height: 2 }}
        isVisible={true}
      />
    );

    // Trigger config change
    // ...

    expect(onConfigChange).toHaveBeenCalledWith({ title: 'New Title' });
  });
});
```

## Registration

Register your widget in the registry:

```typescript
// src/widgets/registry.ts
import { myWidget } from './my-widget';

export const widgetRegistry = {
  'my-widget': myWidget,
  // ... other widgets
};
```

## Examples

### Simple Clock Widget

```typescript
import { format } from 'date-fns';

interface ClockConfig {
  format: string;
  showSeconds: boolean;
}

const ClockWidget: React.FC<WidgetProps<ClockConfig>> = ({ config }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Card className="flex items-center justify-center p-8">
      <time className="text-6xl font-bold tabular-nums">
        {format(time, config.format)}
      </time>
    </Card>
  );
};

export const clockWidget: Widget<ClockConfig> = {
  id: 'clock',
  name: 'Clock',
  description: 'Displays current time',
  component: ClockWidget,
  defaultConfig: {
    format: 'HH:mm',
    showSeconds: false,
  },
  size: {
    minWidth: 2,
    minHeight: 1,
    defaultWidth: 2,
    defaultHeight: 1,
  },
  category: 'information',
};
```

## Publishing

Once your widget is ready:

1. Test thoroughly
2. Document configuration options
3. Add screenshots
4. Submit PR with widget
5. Add to widget showcase

---

Last updated: 2025-11-30
