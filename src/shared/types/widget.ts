import { ReactNode, ComponentType } from 'react';
import { Theme } from './theme';

export type WidgetCategory =
  | 'information'
  | 'controls'
  | 'system'
  | 'social'
  | 'productivity'
  | 'entertainment';

export interface WidgetSize {
  minWidth: number;
  minHeight: number;
  maxWidth?: number;
  maxHeight?: number;
  defaultWidth: number;
  defaultHeight: number;
}

export interface WidgetPosition {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface WidgetDimensions {
  width: number;
  height: number;
}

export interface WidgetProps<TConfig = any> {
  config: TConfig;
  theme: Theme;
  onConfigChange: (config: Partial<TConfig>) => void;
  dimensions: WidgetDimensions;
  isVisible: boolean;
}

export interface Widget<TConfig = any> {
  id: string;
  name: string;
  description: string;
  component: ComponentType<WidgetProps<TConfig>>;
  defaultConfig: TConfig;
  configSchema?: any; // JSON Schema
  ConfigComponent?: ComponentType<ConfigProps<TConfig>>;
  size: WidgetSize;
  category: WidgetCategory;
  icon?: ReactNode;
  permissions?: string[];
  dependencies?: string[];
}

export interface ConfigProps<TConfig = any> {
  config: TConfig;
  onChange: (config: Partial<TConfig>) => void;
}

export interface WidgetRegistry {
  [key: string]: Widget;
}

export interface WidgetLayout {
  type: 'grid' | 'freeform';
  gridColumns?: number;
  gridRows?: number;
  gap?: number;
  padding?: number;
}
