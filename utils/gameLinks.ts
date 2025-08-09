// 游戏链接管理器
export const GAME_LINKS = [
  // 1. DBM游戏
  'https://stg-nc-game.welivegameonline.com/games/STUDIO-CG-CGC001?brand=_d2VndWVzdC53ZWd1ZXN0X3NoLndlZ3Vlc3RfYWc&lang=en&redirecturl=https%3A%2F%2Fwe123456789.com&timezone=UTC%2B8&token=ugs.weguest_agqJgF5.01k2411gxrgfs02hb8hfbk0yzf',
  
  // 2. 直播游戏 - SpeedBaccarat
  'https://stg-nc-game.welivegameonline.com/mobile/games/STUDIO-BAA-1?brand=_d2VndWVzdC53ZWd1ZXN0X3NoLndlZ3Vlc3RfYWc&lang=en&redirecturl=https%3A%2F%2Fwe123456789.com&timezone=UTC%2B8&token=ugs.weguest_agqJgF5.01k2411gxrgfs02hb8hfbk0yzf',
  
  // 3. ROL游戏
  'https://stg-nc-game.welivegameonline.com/mobile/games/STUDIO-ROL-103?brand=_d2VndWVzdC53ZWd1ZXN0X3NoLndlZ3Vlc3RfYWc&lang=en&redirecturl=https%3A%2F%2Fwe123456789.com&timezone=UTC%2B8&token=ugs.weguest_agqJgF5.01k2411gxrgfs02hb8hfbk0yzf',
  
  // 4. CG游戏
  'https://stg-nc-game.welivegameonline.com/launch?token=ugs.weguest_agqJgF5.01k24182scp33teapvbeknb05v&gameGenre=SLOT&gameType=WEF_SLOT&gameCode=SLOT-WEF_SLOT-61787b78befa370012538076&launchLang=en&launchMode=iframe',
  
  // 5. WEF老虎机游戏
  'https://stg-nc-game.welivegameonline.com/launch?token=ugs.weguest_agqJgF5.01k24182scp33teapvbeknb05v&gameGenre=SLOT&gameType=WEC_SLOT&gameCode=SLOT-WEC_SLOT-jellyboomge&launchLang=en&launchMode=iframe',
  
  // 6. WEE老虎机游戏
  'https://stg-nc-game.welivegameonline.com/launch?token=ugs.weguest_agqJgF5.01k24182scp33teapvbeknb05v&gameGenre=SLOT&gameType=WEC_SLOT&gameCode=SLOT-WEC_SLOT-mahjongways&launchLang=en&launchMode=iframe'
];

// 获取随机游戏链接
export const getRandomGameLink = (): string => {
  const randomIndex = Math.floor(Math.random() * GAME_LINKS.length);
  return GAME_LINKS[randomIndex];
};

// 获取指定类型的游戏链接
export const getGameLinkByType = (type: 'DBM' | 'LIVE' | 'ROL' | 'CG' | 'WEF_SLOT' | 'WEE_SLOT'): string => {
  const typeMap = {
    'DBM': 0,
    'LIVE': 1,
    'ROL': 2,
    'CG': 3,
    'WEF_SLOT': 4,
    'WEE_SLOT': 5
  };
  
  const index = typeMap[type];
  return GAME_LINKS[index] || GAME_LINKS[0]; // 默认返回第一个
};

// 游戏链接类型
export const GAME_TYPES = {
  DBM: 'DBM游戏',
  LIVE: '直播游戏',
  ROL: 'ROL游戏', 
  CG: 'CG游戏',
  WEF_SLOT: 'WEF老虎机',
  WEE_SLOT: 'WEE老虎机'
} as const; 