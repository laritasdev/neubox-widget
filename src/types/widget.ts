export interface WidgetConfig {
  apiUrl: string;
  source: string;
  theme: string;
}

export interface WidgetInitConfig
  extends WidgetConfig {

  targetId: string
}