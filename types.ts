
export interface Slide {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  price?: string;
  originalPrice?: string;
  imageUrl: string;
  website: string;
}

export type LogoPosition = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';

export interface ColorTheme {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  background: string;
  text: string;
}

export interface DesignConfig {
  primaryColor: string;
  secondaryColor: string;
  backgroundColor: string;
  textColor: string;
  showPatterns: boolean;
  customCss: string;
  logoUrl?: string;
  selectedPresetLogo?: string; // Name of selected preset logo (e.g., 'logo-1.png')
  logoPosition: LogoPosition;
  brandName?: string;
}

export type TabType = 'ai' | 'text' | 'design' | 'customize';

export interface AppState {
  slides: Slide[];
  currentSlideIndex: number;
  config: DesignConfig;
  isGenerating: boolean;
  topic: string;
  activeTab: TabType;
}
