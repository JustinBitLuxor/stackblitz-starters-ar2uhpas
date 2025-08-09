export const navConfig = [
    { title: 'Home', icon: 'Home', href: '/' },
    { title: 'Casino', icon: 'Gamepad2', href: '/casino' },
    { title: 'Sports', icon: 'Trophy', href: '/sports' },
    { title: 'Wallet', icon: 'Wallet', href: '/wallet' },
    { title: 'Account', icon: 'User', href: '/account' },
  ]

export const navGroups = [
  {
    key: 'casino',
    basePath: '/casino',
    items: [
      { label: 'Slots', href: '/casino?category=slots' },
      { label: 'Live Casino', href: '/casino?category=live' },
      { label: 'Table Games', href: '/casino?category=table' },
      { label: 'Fishing', href: '/casino?category=fishing' },
    ]
  },
  {
    key: 'sports',
    basePath: '/sports',
    items: [
      { label: 'Football', href: '/sports?category=football' },
      { label: 'Basketball', href: '/sports?category=basketball' },
      { label: 'Tennis', href: '/sports?category=tennis' },
      { label: 'Baseball', href: '/sports?category=baseball' },
    ]
  },
  {
    key: 'rewards',
    basePath: '/rewards',
    items: [
      { label: 'Daily', href: '/rewards?tab=daily' },
      { label: 'Weekly', href: '/rewards?tab=weekly' },
      { label: 'Events', href: '/rewards?tab=event' },
    ]
  }
]
  