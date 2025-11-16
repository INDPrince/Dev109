/**
 * Pre-defined Theme Configuration with COMPLETE Tailwind class mappings
 * Includes all necessary properties for dynamic theming
 */

export const PREDEFINED_THEMES = [
  {
    id: 'blue',
    name: 'Blue Ocean',
    primary: '#2563EB',
    secondary: '#1E40AF',
    light: '#DBEAFE',
    gradient: 'from-blue-600 to-blue-400',
    bgGradient: 'from-blue-50 via-blue-100 to-cyan-50',
    iconColor: '#2563EB',
    // Complete Tailwind mappings
    lightGradient: 'from-blue-50 to-indigo-50',
    border: 'border-blue-200',
    hoverBorder: 'hover:border-blue-400',
    bg: 'bg-blue-50',
    text: 'text-blue-600',
    iconBg: 'from-blue-100 to-indigo-100',
    iconText: 'text-blue-700',
    shadow: 'hover:shadow-blue-100/50'
  },
  {
    id: 'green',
    name: 'Emerald Forest',
    primary: '#10B981',
    secondary: '#059669',
    light: '#D1FAE5',
    gradient: 'from-green-600 to-emerald-400',
    bgGradient: 'from-emerald-50 via-teal-50 to-cyan-50',
    iconColor: '#10B981',
    // Complete Tailwind mappings
    lightGradient: 'from-emerald-50 to-teal-50',
    border: 'border-emerald-200',
    hoverBorder: 'hover:border-emerald-400',
    bg: 'bg-emerald-50',
    text: 'text-emerald-600',
    iconBg: 'from-emerald-100 to-teal-100',
    iconText: 'text-emerald-700',
    shadow: 'hover:shadow-emerald-100/50'
  },
  {
    id: 'pink',
    name: 'Rose Garden',
    primary: '#EC4899',
    secondary: '#DB2777',
    light: '#FCE7F3',
    gradient: 'from-pink-600 to-rose-400',
    bgGradient: 'from-pink-50 via-rose-50 to-red-50',
    iconColor: '#EC4899',
    // Complete Tailwind mappings
    lightGradient: 'from-pink-50 to-rose-50',
    border: 'border-pink-200',
    hoverBorder: 'hover:border-pink-400',
    bg: 'bg-pink-50',
    text: 'text-pink-600',
    iconBg: 'from-pink-100 to-rose-100',
    iconText: 'text-pink-700',
    shadow: 'hover:shadow-pink-100/50'
  },
  {
    id: 'purple',
    name: 'Purple Dream',
    primary: '#9333EA',
    secondary: '#7C3AED',
    light: '#F3E8FF',
    gradient: 'from-purple-600 to-violet-400',
    bgGradient: 'from-purple-50 via-violet-50 to-fuchsia-50',
    iconColor: '#9333EA',
    // Complete Tailwind mappings
    lightGradient: 'from-purple-50 to-violet-50',
    border: 'border-purple-200',
    hoverBorder: 'hover:border-purple-400',
    bg: 'bg-purple-50',
    text: 'text-purple-600',
    iconBg: 'from-purple-100 to-violet-100',
    iconText: 'text-purple-700',
    shadow: 'hover:shadow-purple-100/50'
  },
  {
    id: 'orange',
    name: 'Sunset Orange',
    primary: '#F97316',
    secondary: '#EA580C',
    light: '#FFEDD5',
    gradient: 'from-orange-600 to-amber-400',
    bgGradient: 'from-orange-50 via-amber-50 to-yellow-50',
    iconColor: '#F97316',
    // Complete Tailwind mappings
    lightGradient: 'from-orange-50 to-amber-50',
    border: 'border-orange-200',
    hoverBorder: 'hover:border-orange-400',
    bg: 'bg-orange-50',
    text: 'text-orange-600',
    iconBg: 'from-orange-100 to-amber-100',
    iconText: 'text-orange-700',
    shadow: 'hover:shadow-orange-100/50'
  }
];

/**
 * Get theme by ID
 */
export const getThemeById = (themeId) => {
  return PREDEFINED_THEMES.find(t => t.id === themeId) || PREDEFINED_THEMES[1]; // Default: green
};

/**
 * Get theme by primary color
 */
export const getThemeByColor = (color) => {
  return PREDEFINED_THEMES.find(t => t.primary.toLowerCase() === color.toLowerCase()) || null;
};

/**
 * Apply theme to document
 */
export const applyTheme = (theme) => {
  if (!theme) return;
  
  document.documentElement.style.setProperty('--theme-primary', theme.primary);
  document.documentElement.style.setProperty('--theme-secondary', theme.secondary);
  document.documentElement.style.setProperty('--theme-light', theme.light);
  
  // Update meta theme-color
  let metaTheme = document.querySelector('meta[name="theme-color"]');
  if (!metaTheme) {
    metaTheme = document.createElement('meta');
    metaTheme.setAttribute('name', 'theme-color');
    document.head.appendChild(metaTheme);
  }
  metaTheme.setAttribute('content', theme.primary);
};

/**
 * Create custom theme from hex code
 */
export const createCustomTheme = (primaryHex) => {
  // Simple lighter/darker variants
  return {
    id: 'custom',
    name: 'Custom',
    primary: primaryHex,
    secondary: primaryHex,
    light: primaryHex + '20', // Add transparency
    gradient: 'from-gray-600 to-gray-400',
    bgGradient: 'from-gray-50 via-gray-100 to-slate-50',
    iconColor: primaryHex,
    // Complete Tailwind mappings
    lightGradient: 'from-gray-50 to-gray-50',
    border: 'border-gray-200',
    hoverBorder: 'hover:border-gray-400',
    bg: 'bg-gray-50',
    text: 'text-gray-600',
    iconBg: 'from-gray-100 to-gray-100',
    iconText: 'text-gray-700',
    shadow: 'hover:shadow-gray-100/50'
  };
};
