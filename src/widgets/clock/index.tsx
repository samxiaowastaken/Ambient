import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { Widget, WidgetProps } from '@shared/types/widget';
import { Card } from '@renderer/components/ui/card';
import { Clock as ClockIcon } from 'lucide-react';

interface ClockConfig {
  timeFormat: string;
  showSeconds: boolean;
  showDate: boolean;
  dateFormat: string;
  timezone: string;
}

const ClockComponent: React.FC<WidgetProps<ClockConfig>> = ({ config }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const timeFormat = config.showSeconds ? 'HH:mm:ss' : 'HH:mm';
  const formattedTime = format(time, config.timeFormat || timeFormat);
  const formattedDate = config.showDate ? format(time, config.dateFormat || 'EEEE, MMMM d') : null;

  return (
    <Card className="flex h-full flex-col items-center justify-center p-8 bg-card/50 backdrop-blur-sm">
      <time className="text-8xl font-bold tabular-nums tracking-tight">
        {formattedTime}
      </time>
      {formattedDate && (
        <p className="mt-4 text-2xl text-muted-foreground">
          {formattedDate}
        </p>
      )}
    </Card>
  );
};

export const clockWidget: Widget<ClockConfig> = {
  id: 'clock',
  name: 'Clock',
  description: 'Displays current time and date',
  component: ClockComponent,
  defaultConfig: {
    timeFormat: 'HH:mm',
    showSeconds: false,
    showDate: true,
    dateFormat: 'EEEE, MMMM d',
    timezone: 'local',
  },
  size: {
    minWidth: 2,
    minHeight: 1,
    defaultWidth: 4,
    defaultHeight: 2,
  },
  category: 'information',
  icon: <ClockIcon />,
};
