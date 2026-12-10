export const DarkColors = {
  // Backgrounds & Surfaces
  background: '#171306',        // Main deep dark brown-black screen background
  backgroundDeep: '#0F0C03',    // Splash & map backdrop
  surface: '#241E0B',           // Card, bottom sheet & modal container
  inputBackground: '#2A230D',   // Text inputs, OTP boxes & option cards
  tabBar: '#2E2710',            // Bottom navigation bar pill

  // Buttons & Brand Accents
  primary: '#F3B749',           // Warm gold primary buttons ("Login", "Next", "Start")
  primaryDark: '#C9922E',       // Pressed state or secondary gold accent
  primaryText: '#171306',       // Dark text inside gold buttons
  secondaryButton: '#3A3114',   // Inactive tab ("Sign Up") & secondary buttons ("Not now")
  secondaryText: '#EAE4D3',     // Text inside secondary buttons
  accent: '#F5B301',            // Active pagination dots, icons & highlights

  // Typography
  textPrimary: '#ebe3cd',       // Main headings & titles
  textSecondary: '#B8B09C',     // Subtitles & descriptions
  textMuted: '#7D7663',         // Input placeholders & inactive dots

  // Borders & Decorative Waves
  border: '#3E3518',            // Subtle gold-tinted input/card borders
  waveDark: '#1F1A08',          // Background decorative wave layer 1
  waveMid: '#4A3B12',           // Background decorative wave layer 2
  waveHighlight: '#8C6D23',     // Golden wave edge highlight

  // Status Colors
  success: '#4CAF50',
  warning: '#FF9800',
  error: '#F44336',

  
  dark:'#000000',
  light:'#FFFFFF'
} as const;

export const LightColors = {
  // Backgrounds & Surfaces
  
  background: '#fff6d4',        // Main warm off-white/cream screen background
  backgroundDeep: '#F5ECD5',    // Warm beige backdrop
  surface: '#f3ead2',           // Bottom sheets & elevated cards
  inputBackground: '#F7F3E6',   // Text inputs, OTP boxes & option cards
  tabBar: '#F5EFE0',            // Bottom navigation bar pill
  
  // Buttons & Brand Accents
  primary: '#4D421B',           // Dark olive-brown primary buttons ("Login", "Next", "Start")
  primaryDark: '#362E12',       // Pressed state dark olive
  primaryText: '#FFFFFF',       // White text inside dark olive buttons
  secondaryButton: '#EFE8D5',   // Inactive tab ("Sign Up") & secondary buttons ("Not now")
  secondaryText: '#4D421B',     // Dark olive text inside secondary buttons
  accent: '#E0A82E',            // Golden logo circle, active dots & highlights

  // Typography
  textPrimary: '#1A170D',       // Main dark charcoal-brown headings
  textSecondary: '#6E6856',     // Subtitles & descriptions
  textMuted: '#A39D8B',         // Input placeholders & inactive dots

  // Borders & Decorative Waves
  border: '#E6DEC8',            // Soft warm beige borders
  waveLight: '#FBF5E4',         // Background decorative wave layer 1
  waveMid: '#EED9A1',           // Background decorative wave layer 2
  waveHighlight: '#DFC173',     // Golden wave edge highlight

  // Status Colors
  success: '#4CAF50',
  warning: '#FF9800',
  error: '#F44336',

  //
  light:'#000000',
  dark:'#FFFFFF'
} as const;

export const Colors = {
  dark: DarkColors,
  light: LightColors,
} as const;
