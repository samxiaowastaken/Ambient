import { WidgetRegistry } from '@shared/types/widget';
import { clockWidget } from './clock';

export const widgetRegistry: WidgetRegistry = {
  clock: clockWidget,
  // Add more widgets here as they are implemented
  // weather: weatherWidget,
  // calendar: calendarWidget,
  // media: mediaWidget,
};

export function getWidget(id: string) {
  return widgetRegistry[id];
}

export function getAllWidgets() {
  return Object.values(widgetRegistry);
}
