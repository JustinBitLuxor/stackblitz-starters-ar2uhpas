export const themes = {
  orange: {
    name: 'orange',
    '--theme-primary': '#F2590D',
    '--theme-secondary': '#FF7E3E',
    '--theme-gradient': 'linear-gradient(135deg, #F2590D 0%, #FF7E3E 50%, #E54D00 100%)',
    '--theme-dark-primary': '#FF7E3E',
    '--theme-accent': '#E54D00',
    '--theme-button': '#E54D00',
  },
  purple: {
    name: 'purple',
    '--theme-primary': '#A259FF',
    '--theme-secondary': '#C084FC',
    '--theme-gradient': 'linear-gradient(135deg, #A259FF 0%, #C084FC 50%, #8438FF 100%)',
    '--theme-dark-primary': '#C084FC',
    '--theme-accent': '#8438FF',
    '--theme-button': '#8438FF',
  },
  green: {
    name: 'green',
    '--theme-primary': '#38C976',
    '--theme-secondary': '#22E59F',
    '--theme-gradient': 'linear-gradient(135deg, #38C976 0%, #22E59F 50%, #1FC281 100%)',
    '--theme-dark-primary': '#22E59F',
    '--theme-accent': '#1FC281',
    '--theme-button': '#1FC281',
  },
  red: {
    name: 'red',
    '--theme-primary': '#FF4D4F',
    '--theme-secondary': '#FF7074',
    '--theme-gradient': 'linear-gradient(135deg, #FF4D4F 0%, #FF7074 50%, #D9363E 100%)',
    '--theme-dark-primary': '#FF7074',
    '--theme-accent': '#D9363E',
    '--theme-button': '#D9363E',
  },
};

export type ThemeName = keyof typeof themes; 