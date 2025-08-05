// 游戏数据接口
export interface GameData {
  name: string;
  cover: string;
  page: number;
}

export interface Game {
  id: string;
  name: string;
  cover: string;
  providerLogo: string;
  providerName: string;
  category: string;
  subCategory?: string; // 新增子分类字段，用于Live Casino的Categories筛选
}

// 提供商名称映射（用于匹配文件名）
const providerNameMap: { [key: string]: string } = {
  'Pragmatic Play': 'Pragmatic_Play',
  'Microgaming': 'Microgaming',
  'NetEnt': 'NetEnt',
  'Playtech': 'Playtech',
  'Evolution Gaming': 'Evolution_Gaming',
  'Hacksaw Gaming': 'Hacksaw_Gaming',
  'Nolimit City': 'Nolimit_City',
  'AvatarUX': 'AvatarUX',
  'PGSoft': 'PGSoft',
  'Caleta': 'Caleta',
  'Push Gaming': 'Push_Gaming',
  'Relax Gaming': 'Relax_Gaming',
  'Turbo Games': 'Turbo_Games',
  'Kalamba Games': 'Kalamba_Games',
  'VoltEnt': 'VoltEnt',
  'Spribe': 'Spribe',
  'Betsoft': 'Betsoft',
  'Slotmill': 'Slotmill',
  'Penguin King': 'Penguin_King',
  'Booming Games': 'Booming_Games',
  'Spinomenal': 'Spinomenal',
  'Bgaming': 'Bgaming',
  'Endorphina': 'Endorphina',
  'Smartsoft': 'Smartsoft',
  'Creedroomz': 'Creedroomz',
  'Playson': 'Playson',
  'Truelab': 'Truelab',
  'Habanero': 'Habanero',
  'Onlyplay': 'Onlyplay',
  'Thunderkick': 'Thunderkick',
  'Amusnet': 'Amusnet',
  'Novomatic': 'Novomatic',
  'Fantasma': 'Fantasma',
  'Winfast': 'Winfast',
  'Live Solutions': 'Live_Solutions',
  'Winfinity': 'Winfinity',
  'Peter & Sons': 'Peter___Sons',
  'KingMidas': 'KingMidas',
  'CQ9': 'CQ9',
  'Jili Games': 'Jili_Games',
  'RubyPlay': 'RubyPlay',
  '3Oaks': '3Oaks',
  'Just Slots': 'Just_Slots',
  'Shady Lady': 'Shady_Lady',
  'Sexy': 'Sexy',
  'Aviatrix': 'Aviatrix',
  'Betradar': 'Betradar',
  'Phoenix 7': 'Phoenix_7',
  'Popiplay': 'Popiplay',
  'Marbles': 'Marbles',
  'JDB Gaming': 'JDB_Gaming',
  'Bitblox': 'Bitblox',
  '7Mojos': '7Mojos',
  'Ela Games': 'Ela_Games',
  'Darwin Gaming': 'Darwin_Gaming',
  'Split The Pot': 'Split_The_Pot',
  'Live88': 'Live88',
  'OneTouch': 'OneTouch'
};

// 分类对应的游戏数据
const categoryGames: { [key: string]: Game[] } = {
  // Slots - 使用所有提供商的数据
  'slots': [
    {
      id: '1',
      name: 'Gates of Olympus',
      cover: '/games/Pragmatic_Play/Gates_of_Olympus.jpg',
      providerLogo: '/providers/Pragmatic_Play.svg',
      providerName: 'Pragmatic Play',
      category: 'slots',
    },
    {
      id: '2',
      name: 'Sweet Bonanza',
      cover: '/games/Pragmatic_Play/Sweet_Bonanza.jpg',
      providerLogo: '/providers/Pragmatic_Play.svg',
      providerName: 'Pragmatic Play',
      category: 'slots',
    },
    {
      id: '3',
      name: 'Sugar Rush',
      cover: '/games/Pragmatic_Play/Sugar_Rush.jpg',
      providerLogo: '/providers/Pragmatic_Play.svg',
      providerName: 'Pragmatic Play',
      category: 'slots',
    },
    {
      id: '4',
      name: 'Wolf Gold',
      cover: '/games/Pragmatic_Play/Wolf_Gold.jpg',
      providerLogo: '/providers/Pragmatic_Play.svg',
      providerName: 'Pragmatic Play',
      category: 'slots',
    },
    {
      id: '5',
      name: 'Big Bass Bonanza',
      cover: '/games/Pragmatic_Play/Big_Bass_Bonanza_Hold_Spinner.jpg',
      providerLogo: '/providers/Pragmatic_Play.svg',
      providerName: 'Pragmatic Play',
      category: 'slots',
    },
    {
      id: '6',
      name: 'Fruit Party',
      cover: '/games/Pragmatic_Play/Fruit_Party.jpg',
      providerLogo: '/providers/Pragmatic_Play.svg',
      providerName: 'Pragmatic Play',
      category: 'slots',
    },
    {
      id: '7',
      name: 'The Dog House Megaways',
      cover: '/games/Pragmatic_Play/The_Dog_House_Megaways.jpg',
      providerLogo: '/providers/Pragmatic_Play.svg',
      providerName: 'Pragmatic Play',
      category: 'slots',
    },
    {
      id: '8',
      name: 'Gates of Olympus 1000',
      cover: '/games/Pragmatic_Play/Gates_of_Olympus_1000.jpg',
      providerLogo: '/providers/Pragmatic_Play.svg',
      providerName: 'Pragmatic Play',
      category: 'slots',
    },
    {
      id: '9',
      name: 'Sweet Bonanza 1000',
      cover: '/games/Pragmatic_Play/Sweet_Bonanza_1000.jpg',
      providerLogo: '/providers/Pragmatic_Play.svg',
      providerName: 'Pragmatic Play',
      category: 'slots',
    },
    {
      id: '10',
      name: 'Sugar Rush 1000',
      cover: '/games/Pragmatic_Play/Sugar_Rush_1000.jpg',
      providerLogo: '/providers/Pragmatic_Play.svg',
      providerName: 'Pragmatic Play',
      category: 'slots',
    },
    {
      id: '11',
      name: 'Starlight Princess',
      cover: '/games/Pragmatic_Play/Starlight_Princess_.jpg',
      providerLogo: '/providers/Pragmatic_Play.svg',
      providerName: 'Pragmatic Play',
      category: 'slots',
    },
    {
      id: '12',
      name: 'Big Bass Splash',
      cover: '/games/Pragmatic_Play/Big_Bass_Splash.jpg',
      providerLogo: '/providers/Pragmatic_Play.svg',
      providerName: 'Pragmatic Play',
      category: 'slots',
    },
  ],

  // Casino - Live Casino游戏，按Categories细分（基于实际游戏数据）
  'casino': [
    // Live Game Shows
    {
      id: 'casino_show_1',
      name: 'Crazy Time',
      cover: '/games/Live88/Loot_Box.jpg',
      providerLogo: '/providers/Evolution_Gaming.svg',
      providerName: 'Evolution Gaming',
      category: 'casino',
      subCategory: 'Live Game Shows',
    },
    {
      id: 'casino_show_2',
      name: 'Monopoly Live',
      cover: '/games/Live88/Live88_Lobby.jpg',
      providerLogo: '/providers/Evolution_Gaming.svg',
      providerName: 'Evolution Gaming',
      category: 'casino',
      subCategory: 'Live Game Shows',
    },
    {
      id: 'casino_show_3',
      name: 'Deal or No Deal',
      cover: '/games/Live_Solutions/Classic_Blackjack.jpg',
      providerLogo: '/providers/Evolution_Gaming.svg',
      providerName: 'Evolution Gaming',
      category: 'casino',
      subCategory: 'Live Game Shows',
    },
    {
      id: 'casino_show_4',
      name: 'Dream Catcher',
      cover: '/games/Live88/Andar_Bahar_1.jpg',
      providerLogo: '/providers/Evolution_Gaming.svg',
      providerName: 'Evolution Gaming',
      category: 'casino',
      subCategory: 'Live Game Shows',
    },

    // Live Baccarat - 基于Live88实际游戏
    {
      id: 'casino_baccarat_1',
      name: 'Bombay Club Speed Baccarat',
      cover: '/games/Live88/Bombay_Club_Speed_Baccarat.jpg',
      providerLogo: '/providers/Live88.svg',
      providerName: 'Live88',
      category: 'casino',
      subCategory: 'Live Baccarat',
    },
    {
      id: 'casino_baccarat_2',
      name: 'Baccarat High Roller 1',
      cover: '/games/Live88/Baccarat_High_Roller_1.jpg',
      providerLogo: '/providers/Live88.svg',
      providerName: 'Live88',
      category: 'casino',
      subCategory: 'Live Baccarat',
    },
    {
      id: 'casino_baccarat_3',
      name: 'Baccarat 1',
      cover: '/games/Live88/Baccarat_1.jpg',
      providerLogo: '/providers/Live88.svg',
      providerName: 'Live88',
      category: 'casino',
      subCategory: 'Live Baccarat',
    },
    {
      id: 'casino_baccarat_4',
      name: 'Speed Baccarat 1',
      cover: '/games/Live88/Speed_Baccarat_1.jpg',
      providerLogo: '/providers/Live88.svg',
      providerName: 'Live88',
      category: 'casino',
      subCategory: 'Live Baccarat',
    },
    {
      id: 'casino_baccarat_5',
      name: 'Baccarat High Roller 2',
      cover: '/games/Live88/Baccarat_High_Roller_2.jpg',
      providerLogo: '/providers/Live88.svg',
      providerName: 'Live88',
      category: 'casino',
      subCategory: 'Live Baccarat',
    },
    {
      id: 'casino_baccarat_6',
      name: 'Classic Baccarat',
      cover: '/games/Live_Solutions/Classic_Baccarat.jpg',
      providerLogo: '/providers/Live_Solutions.svg',
      providerName: 'Live_Solutions',
      category: 'casino',
      subCategory: 'Live Baccarat',
    },
    {
      id: 'casino_baccarat_7',
      name: 'Asian Baccarat',
      cover: '/games/Live_Solutions/Asian_Baccarat.jpg',
      providerLogo: '/providers/Live_Solutions.svg',
      providerName: 'Live_Solutions',
      category: 'casino',
      subCategory: 'Live Baccarat',
    },
    {
      id: 'casino_baccarat_8',
      name: 'Baccarat Supreme',
      cover: '/games/OneTouch/Baccarat_Supreme.jpg',
      providerLogo: '/providers/OneTouch.svg',
      providerName: 'OneTouch',
      category: 'casino',
      subCategory: 'Live Baccarat',
    },

    // Live Roulette - 基于Live88实际游戏
    {
      id: 'casino_roulette_1',
      name: 'Bombay Club Roulette',
      cover: '/games/Live88/Bombay_Club_Roulette.jpg',
      providerLogo: '/providers/Live88.svg',
      providerName: 'Live88',
      category: 'casino',
      subCategory: 'Live Roulette',
    },
    {
      id: 'casino_roulette_2',
      name: 'Triton Multiplier Roulette',
      cover: '/games/Live88/Triton_Multiplier_Roulette.jpg',
      providerLogo: '/providers/Live88.svg',
      providerName: 'Live88',
      category: 'casino',
      subCategory: 'Live Roulette',
    },
    {
      id: 'casino_roulette_3',
      name: 'Royal Riches Roulette',
      cover: '/games/Live88/Royal_Riches_Roulette.jpg',
      providerLogo: '/providers/Live88.svg',
      providerName: 'Live88',
      category: 'casino',
      subCategory: 'Live Roulette',
    },
    {
      id: 'casino_roulette_4',
      name: 'Motion Roulette',
      cover: '/games/Live88/Motion_Roulette.jpg',
      providerLogo: '/providers/Live88.svg',
      providerName: 'Live88',
      category: 'casino',
      subCategory: 'Live Roulette',
    },
    {
      id: 'casino_roulette_5',
      name: 'VIP Roulette',
      cover: '/games/Live88/VIP_Roulette.jpg',
      providerLogo: '/providers/Live88.svg',
      providerName: 'Live88',
      category: 'casino',
      subCategory: 'Live Roulette',
    },
    {
      id: 'casino_roulette_6',
      name: 'Roulette 1',
      cover: '/games/Live88/Roulette_1.jpg',
      providerLogo: '/providers/Live88.svg',
      providerName: 'Live88',
      category: 'casino',
      subCategory: 'Live Roulette',
    },
    {
      id: 'casino_roulette_7',
      name: 'Roulette 2',
      cover: '/games/Live88/Roulette_2.jpg',
      providerLogo: '/providers/Live88.svg',
      providerName: 'Live88',
      category: 'casino',
      subCategory: 'Live Roulette',
    },
    {
      id: 'casino_roulette_8',
      name: 'Auto Roulette 1',
      cover: '/games/Live88/Auto_Roulette_1.jpg',
      providerLogo: '/providers/Live88.svg',
      providerName: 'Live88',
      category: 'casino',
      subCategory: 'Live Roulette',
    },
    {
      id: 'casino_roulette_9',
      name: 'Speed Auto Roulette',
      cover: '/games/Live88/Speed_Auto_Roulette.jpg',
      providerLogo: '/providers/Live88.svg',
      providerName: 'Live88',
      category: 'casino',
      subCategory: 'Live Roulette',
    },
    {
      id: 'casino_roulette_10',
      name: 'Speed Roulette',
      cover: '/games/Live_Solutions/Speed_Roulette.jpg',
      providerLogo: '/providers/Live_Solutions.svg',
      providerName: 'Live_Solutions',
      category: 'casino',
      subCategory: 'Live Roulette',
    },
    {
      id: 'casino_roulette_11',
      name: 'Bombay Roulette',
      cover: '/games/OneTouch/Roulette.jpg',
      providerLogo: '/providers/OneTouch.svg',
      providerName: 'OneTouch',
      category: 'casino',
      subCategory: 'Live Roulette',
    },
    {
      id: 'casino_roulette_12',
      name: 'Roulette High Roller',
      cover: '/games/OneTouch/Roulette_High_Roller.jpg',
      providerLogo: '/providers/OneTouch.svg',
      providerName: 'OneTouch',
      category: 'casino',
      subCategory: 'Live Roulette',
    },

    // Live Blackjack - 基于Live88实际游戏
    {
      id: 'casino_blackjack_1',
      name: 'Bombay Club Blackjack',
      cover: '/games/Live88/Bombay_Club_Blackjack.jpg',
      providerLogo: '/providers/Live88.svg',
      providerName: 'Live88',
      category: 'casino',
      subCategory: 'Live Blackjack',
    },
    {
      id: 'casino_blackjack_2',
      name: 'Blackjack VIP 2',
      cover: '/games/Live88/Blackjack_VIP_2.jpg',
      providerLogo: '/providers/Live88.svg',
      providerName: 'Live88',
      category: 'casino',
      subCategory: 'Live Blackjack',
    },
    {
      id: 'casino_blackjack_3',
      name: 'Blackjack 1',
      cover: '/games/Live88/Blackjack_1.jpg',
      providerLogo: '/providers/Live88.svg',
      providerName: 'Live88',
      category: 'casino',
      subCategory: 'Live Blackjack',
    },
    {
      id: 'casino_blackjack_4',
      name: 'Blackjack VIP 1',
      cover: '/games/Live88/Blackjack_VIP_1.jpg',
      providerLogo: '/providers/Live88.svg',
      providerName: 'Live88',
      category: 'casino',
      subCategory: 'Live Blackjack',
    },
    {
      id: 'casino_blackjack_5',
      name: 'Blackjack 3',
      cover: '/games/Live88/Blackjack_3.jpg',
      providerLogo: '/providers/Live88.svg',
      providerName: 'Live88',
      category: 'casino',
      subCategory: 'Live Blackjack',
    },
    {
      id: 'casino_blackjack_6',
      name: 'Blackjack B',
      cover: '/games/Live88/Blackjack_B.jpg',
      providerLogo: '/providers/Live88.svg',
      providerName: 'Live88',
      category: 'casino',
      subCategory: 'Live Blackjack',
    },
    {
      id: 'casino_blackjack_7',
      name: 'Classic Blackjack',
      cover: '/games/Live_Solutions/Classic_Blackjack.jpg',
      providerLogo: '/providers/Live_Solutions.svg',
      providerName: 'Live_Solutions',
      category: 'casino',
      subCategory: 'Live Blackjack',
    },
    {
      id: 'casino_blackjack_8',
      name: 'Blackjack Supreme',
      cover: '/games/OneTouch/Blackjack_Supreme.jpg',
      providerLogo: '/providers/OneTouch.svg',
      providerName: 'OneTouch',
      category: 'casino',
      subCategory: 'Live Blackjack',
    },
    {
      id: 'casino_blackjack_9',
      name: 'Blackjack Classic',
      cover: '/games/OneTouch/Blackjack_Classic_Pro.jpg',
      providerLogo: '/providers/OneTouch.svg',
      providerName: 'OneTouch',
      category: 'casino',
      subCategory: 'Live Blackjack',
    },

    // Live Poker - 基于OneTouch实际游戏
    {
      id: 'casino_poker_1',
      name: 'Texas Hold\'em Poker',
      cover: '/games/OneTouch/Texas_Hold_em_Poker.jpg',
      providerLogo: '/providers/OneTouch.svg',
      providerName: 'OneTouch',
      category: 'casino',
      subCategory: 'Live Poker',
    },
    {
      id: 'casino_poker_2',
      name: 'Live88 Poker Lobby',
      cover: '/games/Live88/Live88_Poker_Lobby.jpg',
      providerLogo: '/providers/Live88.svg',
      providerName: 'Live88',
      category: 'casino',
      subCategory: 'Live Poker',
    },

    // Live Dice - 基于Live88实际游戏
    {
      id: 'casino_dice_1',
      name: 'Speed Dragon Tiger',
      cover: '/games/Live88/Speed_Dragon_Tiger.jpg',
      providerLogo: '/providers/Live88.svg',
      providerName: 'Live88',
      category: 'casino',
      subCategory: 'Live Dice',
    },
    {
      id: 'casino_dice_2',
      name: 'Dragon Tiger 1',
      cover: '/games/Live88/Dragon_Tiger_1.jpg',
      providerLogo: '/providers/Live88.svg',
      providerName: 'Live88',
      category: 'casino',
      subCategory: 'Live Dice',
    },
    {
      id: 'casino_dice_3',
      name: 'Andar Bahar 1',
      cover: '/games/Live88/Andar_Bahar_1.jpg',
      providerLogo: '/providers/Live88.svg',
      providerName: 'Live88',
      category: 'casino',
      subCategory: 'Live Dice',
    },
    {
      id: 'casino_dice_4',
      name: 'Dragon Tiger',
      cover: '/games/OneTouch/Dragon_Tiger_Pro.jpg',
      providerLogo: '/providers/OneTouch.svg',
      providerName: 'OneTouch',
      category: 'casino',
      subCategory: 'Live Dice',
    },
    {
      id: 'casino_dice_5',
      name: 'Sic Bo High Roller',
      cover: '/games/OneTouch/Sic_Bo_High_Roller_.jpg',
      providerLogo: '/providers/OneTouch.svg',
      providerName: 'OneTouch',
      category: 'casino',
      subCategory: 'Live Dice',
    },
  ],

  // Perya - 菲律宾传统游戏（基于Spribe等厂商）
  'perya': [
    {
      id: 'perya_1',
      name: 'Plinko',
      cover: '/games/Spribe/Plinko.jpg',
      providerLogo: '/providers/Spribe.svg',
      providerName: 'Spribe',
      category: 'perya',
    },
    {
      id: 'perya_2',
      name: 'Crash',
      cover: '/games/Spribe/Crash.jpg',
      providerLogo: '/providers/Spribe.svg',
      providerName: 'Spribe',
      category: 'perya',
    },
    {
      id: 'perya_3',
      name: 'Dice',
      cover: '/games/Spribe/Dice.jpg',
      providerLogo: '/providers/Spribe.svg',
      providerName: 'Spribe',
      category: 'perya',
    },
    {
      id: 'perya_4',
      name: 'Mines',
      cover: '/games/Spribe/Mines.jpg',
      providerLogo: '/providers/Spribe.svg',
      providerName: 'Spribe',
      category: 'perya',
    },
    {
      id: 'perya_5',
      name: 'Tower',
      cover: '/games/Spribe/Tower.jpg',
      providerLogo: '/providers/Spribe.svg',
      providerName: 'Spribe',
      category: 'perya',
    },
    {
      id: 'perya_6',
      name: 'Limbo',
      cover: '/games/Spribe/Limbo.jpg',
      providerLogo: '/providers/Spribe.svg',
      providerName: 'Spribe',
      category: 'perya',
    },
  ],

  // Sports - 体育赛事游戏（基于Betby厂商）
  'sports': [
    {
      id: 'sports_soccer_1',
      name: 'Soccer',
      cover: '/images/sports/soccer-zh.avif',
      providerLogo: '/providers/betby.png',
      providerName: 'Betby',
      category: 'sports',
      subCategory: 'Football',
    },
    {
      id: 'sports_basketball_1',
      name: 'Basketball',
      cover: '/images/sports/basketball-zh.avif',
      providerLogo: '/providers/betby.png',
      providerName: 'Betby',
      category: 'sports',
      subCategory: 'Basketball',
    },
    {
      id: 'sports_tennis_1',
      name: 'Tennis',
      cover: '/images/sports/tennis-zh.avif',
      providerLogo: '/providers/betby.png',
      providerName: 'Betby',
      category: 'sports',
      subCategory: 'Tennis',
    },
    {
      id: 'sports_baseball_1',
      name: 'Baseball',
      cover: '/images/sports/baseball-zh.avif',
      providerLogo: '/providers/betby.png',
      providerName: 'Betby',
      category: 'sports',
      subCategory: 'Baseball',
    },
    {
      id: 'sports_volleyball_1',
      name: 'Volleyball',
      cover: '/images/sports/volleyball-zh.avif',
      providerLogo: '/providers/betby.png',
      providerName: 'Betby',
      category: 'sports',
      subCategory: 'Volleyball',
    },
    {
      id: 'sports_table_tennis_1',
      name: 'Table Tennis',
      cover: '/images/sports/table-tennis-zh.avif',
      providerLogo: '/providers/betby.png',
      providerName: 'Betby',
      category: 'sports',
      subCategory: 'Table Tennis',
    },
    {
      id: 'sports_mma_1',
      name: 'MMA',
      cover: '/images/sports/mma-zh.avif',
      providerLogo: '/providers/betby.png',
      providerName: 'Betby',
      category: 'sports',
      subCategory: 'MMA',
    },
    {
      id: 'sports_dota2_1',
      name: 'Dota 2',
      cover: '/images/sports/dota-2-zh.avif',
      providerLogo: '/providers/betby.png',
      providerName: 'Betby',
      category: 'sports',
      subCategory: 'Esports',
    },
    {
      id: 'sports_lol_1',
      name: 'League of Legends',
      cover: '/images/sports/league-of-legends-zh.avif',
      providerLogo: '/providers/betby.png',
      providerName: 'Betby',
      category: 'sports',
      subCategory: 'Esports',
    },
    {
      id: 'sports_cs_1',
      name: 'Counter-Strike',
      cover: '/images/sports/counter-strike-zh.avif',
      providerLogo: '/providers/betby.png',
      providerName: 'Betby',
      category: 'sports',
      subCategory: 'Esports',
    },
  ],

  // Poker - 扑克游戏（基于OneTouch实际扑克游戏）
  'poker': [
    {
      id: 'poker_onetouch_1',
      name: 'Texas Hold\'em Poker',
      cover: '/games/OneTouch/Texas_Hold_em_Poker.jpg',
      providerLogo: '/providers/OneTouch.svg',
      providerName: 'OneTouch',
      category: 'poker',
    },
    {
      id: 'poker_onetouch_2',
      name: 'Texas Hold\'em Pro',
      cover: '/games/OneTouch/Texas_Hold_em_Pro.jpg',
      providerLogo: '/providers/OneTouch.svg',
      providerName: 'OneTouch',
      category: 'poker',
    },
    {
      id: 'poker_onetouch_3',
      name: 'Texas Hold\'em Poker High Roller',
      cover: '/games/OneTouch/Texas_Hold_em_Poker_High_Roller.jpg',
      providerLogo: '/providers/OneTouch.svg',
      providerName: 'OneTouch',
      category: 'poker',
    },
    {
      id: 'poker_onetouch_4',
      name: 'High Hand Hold\'em Poker',
      cover: '/games/OneTouch/High_Hand_Holdem_Poker.jpg',
      providerLogo: '/providers/OneTouch.svg',
      providerName: 'OneTouch',
      category: 'poker',
    },
    {
      id: 'poker_onetouch_5',
      name: 'High Hand Hold\'em Poker Pro',
      cover: '/games/OneTouch/High_Hand_Holdem_Poker_Pro.jpg',
      providerLogo: '/providers/OneTouch.svg',
      providerName: 'OneTouch',
      category: 'poker',
    },
    {
      id: 'poker_onetouch_6',
      name: 'High Hand Hold\'em Poker High',
      cover: '/games/OneTouch/High_Hand_Holdem_Poker_High.jpg',
      providerLogo: '/providers/OneTouch.svg',
      providerName: 'OneTouch',
      category: 'poker',
    },
    {
      id: 'poker_onetouch_7',
      name: 'Russian Poker',
      cover: '/games/OneTouch/Russian_Poker.jpg',
      providerLogo: '/providers/OneTouch.svg',
      providerName: 'OneTouch',
      category: 'poker',
    },
    {
      id: 'poker_onetouch_8',
      name: 'In Between Poker',
      cover: '/games/OneTouch/In_Between_Poker.jpg',
      providerLogo: '/providers/OneTouch.svg',
      providerName: 'OneTouch',
      category: 'poker',
    },
    {
      id: 'poker_onetouch_9',
      name: 'Teen Patti',
      cover: '/games/OneTouch/Teen_Patti.jpg',
      providerLogo: '/providers/OneTouch.svg',
      providerName: 'OneTouch',
      category: 'poker',
    },
    {
      id: 'poker_onetouch_10',
      name: 'Teen Patti 20-20',
      cover: '/games/OneTouch/Teen_Patti_20_20.jpg',
      providerLogo: '/providers/OneTouch.svg',
      providerName: 'OneTouch',
      category: 'poker',
    },
    {
      id: 'poker_onetouch_11',
      name: 'Texas Hold\'em Bitcoin',
      cover: '/games/OneTouch/Texas_Holdem_Bitcoin.jpg',
      providerLogo: '/providers/OneTouch.svg',
      providerName: 'OneTouch',
      category: 'poker',
    },
  ],

  // Bingo - 宾果游戏（基于Caleta实际Bingo游戏）
  'bingo': [
    {
      id: 'bingo_caleta_1',
      name: 'Baile Funk Bingo',
      cover: '/games/Caleta/_Baile_Funk_Bingo.jpg',
      providerLogo: '/providers/Caleta.svg',
      providerName: 'Caleta',
      category: 'bingo',
    },
    {
      id: 'bingo_caleta_2',
      name: 'Grandma Bingo',
      cover: '/games/Caleta/Grandma_Bingo.jpg',
      providerLogo: '/providers/Caleta.svg',
      providerName: 'Caleta',
      category: 'bingo',
    },
    {
      id: 'bingo_caleta_3',
      name: 'Bichos da Amazonia Bingo',
      cover: '/games/Caleta/Bichos_da_Amazonia_Bingo.jpg',
      providerLogo: '/providers/Caleta.svg',
      providerName: 'Caleta',
      category: 'bingo',
    },
    {
      id: 'bingo_caleta_4',
      name: 'Bingo Valhalla',
      cover: '/games/Caleta/Bingo_Valhalla.jpg',
      providerLogo: '/providers/Caleta.svg',
      providerName: 'Caleta',
      category: 'bingo',
    },
    {
      id: 'bingo_caleta_5',
      name: 'Fashion TV Aqua Boutique Bingo',
      cover: '/games/Caleta/Fashion_TV_Aqua_Boutique_Bingo.jpg',
      providerLogo: '/providers/Caleta.svg',
      providerName: 'Caleta',
      category: 'bingo',
    },
    {
      id: 'bingo_caleta_6',
      name: 'Crazy Clover Bingo',
      cover: '/games/Caleta/Crazy_Clover_Bingo.jpg',
      providerLogo: '/providers/Caleta.svg',
      providerName: 'Caleta',
      category: 'bingo',
    },
    {
      id: 'bingo_caleta_7',
      name: 'Golden Dragon Bingo',
      cover: '/games/Caleta/Golden_Dragon_Bingo.jpg',
      providerLogo: '/providers/Caleta.svg',
      providerName: 'Caleta',
      category: 'bingo',
    },
    {
      id: 'bingo_caleta_8',
      name: 'Beto Bingo',
      cover: '/games/Caleta/Beto_Bingo.jpg',
      providerLogo: '/providers/Caleta.svg',
      providerName: 'Caleta',
      category: 'bingo',
    },
    {
      id: 'bingo_caleta_9',
      name: 'Whale Bingo',
      cover: '/games/Caleta/Whale_Bingo.jpg',
      providerLogo: '/providers/Caleta.svg',
      providerName: 'Caleta',
      category: 'bingo',
    },
    {
      id: 'bingo_caleta_10',
      name: 'Bingo Tesoro Maya',
      cover: '/games/Caleta/Bingo_Tesoro_Maya.jpg',
      providerLogo: '/providers/Caleta.svg',
      providerName: 'Caleta',
      category: 'bingo',
    },
    {
      id: 'bingo_caleta_11',
      name: 'Piggy Show Bingo',
      cover: '/games/Caleta/Piggy_Show_Bingo.jpg',
      providerLogo: '/providers/Caleta.svg',
      providerName: 'Caleta',
      category: 'bingo',
    },
    {
      id: 'bingo_caleta_12',
      name: 'Bingo Pescaria',
      cover: '/games/Caleta/Bingo_Pescaria.jpg',
      providerLogo: '/providers/Caleta.svg',
      providerName: 'Caleta',
      category: 'bingo',
    },
    {
      id: 'bingo_caleta_13',
      name: 'Paradise Trippies Bingo',
      cover: '/games/Caleta/Paradise_Trippies_Bingo.jpg',
      providerLogo: '/providers/Caleta.svg',
      providerName: 'Caleta',
      category: 'bingo',
    },
    {
      id: 'bingo_caleta_14',
      name: 'Bingo Billion Llama',
      cover: '/games/Caleta/Bingo_Billion_Llama.jpg',
      providerLogo: '/providers/Caleta.svg',
      providerName: 'Caleta',
      category: 'bingo',
    },
    {
      id: 'bingo_caleta_15',
      name: 'Bingo Halloween',
      cover: '/games/Caleta/Bingo_Halloween.jpg',
      providerLogo: '/providers/Caleta.svg',
      providerName: 'Caleta',
      category: 'bingo',
    },
    {
      id: 'bingo_caleta_16',
      name: 'Bingo Tornado',
      cover: '/games/Caleta/Bingo_Tornado.jpg',
      providerLogo: '/providers/Caleta.svg',
      providerName: 'Caleta',
      category: 'bingo',
    },
    {
      id: 'bingo_caleta_17',
      name: 'Bingo Fada da Fortuna',
      cover: '/games/Caleta/Bingo_Fada_da_Fortuna.jpg',
      providerLogo: '/providers/Caleta.svg',
      providerName: 'Caleta',
      category: 'bingo',
    },
    {
      id: 'bingo_caleta_18',
      name: 'Betina Bingo',
      cover: '/games/Caleta/Betina_Bingo.jpg',
      providerLogo: '/providers/Caleta.svg',
      providerName: 'Caleta',
      category: 'bingo',
    },
    {
      id: 'bingo_caleta_19',
      name: 'Bingolaco',
      cover: '/games/Caleta/Bingolaco.jpg',
      providerLogo: '/providers/Caleta.svg',
      providerName: 'Caleta',
      category: 'bingo',
    },
    {
      id: 'bingo_caleta_20',
      name: 'Bingo Senorita Calavera',
      cover: '/games/Caleta/Bingo_Senorita_Calavera.jpg',
      providerLogo: '/providers/Caleta.svg',
      providerName: 'Caleta',
      category: 'bingo',
    },
    {
      id: 'bingo_caleta_21',
      name: 'Bingo Saga Loca',
      cover: '/games/Caleta/Bingo_Saga_Loca.jpg',
      providerLogo: '/providers/Caleta.svg',
      providerName: 'Caleta',
      category: 'bingo',
    },
    {
      id: 'bingo_caleta_22',
      name: 'Bingo Senor Taco',
      cover: '/games/Caleta/Bingo_Senor_Taco.jpg',
      providerLogo: '/providers/Caleta.svg',
      providerName: 'Caleta',
      category: 'bingo',
    },
    {
      id: 'bingo_caleta_23',
      name: 'Bingo Samba Rio',
      cover: '/games/Caleta/Bingo_Samba_Rio.jpg',
      providerLogo: '/providers/Caleta.svg',
      providerName: 'Caleta',
      category: 'bingo',
    },
    {
      id: 'bingo_caleta_24',
      name: 'Bingo Genio',
      cover: '/games/Caleta/Bingo_Genio.jpg',
      providerLogo: '/providers/Caleta.svg',
      providerName: 'Caleta',
      category: 'bingo',
    },
    {
      id: 'bingo_caleta_25',
      name: 'Bingo Iglu',
      cover: '/games/Caleta/Bingo_Iglu.jpg',
      providerLogo: '/providers/Caleta.svg',
      providerName: 'Caleta',
      category: 'bingo',
    },
    {
      id: 'bingo_caleta_26',
      name: 'Bingo Pirata',
      cover: '/games/Caleta/Bingo_Pirata.jpg',
      providerLogo: '/providers/Caleta.svg',
      providerName: 'Caleta',
      category: 'bingo',
    },
    {
      id: 'bingo_caleta_27',
      name: 'Bingo Cientista Doidao',
      cover: '/games/Caleta/Bingo_Cientista_Doidao.jpg',
      providerLogo: '/providers/Caleta.svg',
      providerName: 'Caleta',
      category: 'bingo',
    },
    {
      id: 'bingo_caleta_28',
      name: 'Bingo Trevo da Sorte',
      cover: '/games/Caleta/Bingo_Trevo_da_Sorte.jpg',
      providerLogo: '/providers/Caleta.svg',
      providerName: 'Caleta',
      category: 'bingo',
    },
    {
      id: 'bingo_caleta_29',
      name: 'Circus Bingo',
      cover: '/games/Caleta/Circus_Bingo.jpg',
      providerLogo: '/providers/Caleta.svg',
      providerName: 'Caleta',
      category: 'bingo',
    },
    {
      id: 'bingo_caleta_30',
      name: 'Bingo Hortinha',
      cover: '/games/Caleta/Bingo_Hortinha.jpg',
      providerLogo: '/providers/Caleta.svg',
      providerName: 'Caleta',
      category: 'bingo',
    },
  ],

  // Arcade - 街机游戏（基于OneTouch等厂商）
  'arcade': [
    {
      id: 'arcade_onetouch_1',
      name: 'Mini Plinko',
      cover: '/games/OneTouch/Mini_Plinko.jpg',
      providerLogo: '/providers/OneTouch.svg',
      providerName: 'OneTouch',
      category: 'arcade',
    },
    {
      id: 'arcade_onetouch_2',
      name: 'Mini HiLo',
      cover: '/games/OneTouch/Mini_HiLo.jpg',
      providerLogo: '/providers/OneTouch.svg',
      providerName: 'OneTouch',
      category: 'arcade',
    },
    {
      id: 'arcade_onetouch_3',
      name: 'Mini Dice',
      cover: '/games/OneTouch/Mini_Dice.jpg',
      providerLogo: '/providers/OneTouch.svg',
      providerName: 'OneTouch',
      category: 'arcade',
    },
    {
      id: 'arcade_onetouch_4',
      name: 'Mini Lootbox',
      cover: '/games/OneTouch/Mini_Lootbox.jpg',
      providerLogo: '/providers/OneTouch.svg',
      providerName: 'OneTouch',
      category: 'arcade',
    },
    {
      id: 'arcade_onetouch_5',
      name: 'Wheel of Fortune',
      cover: '/games/OneTouch/Wheel_Of_Fortune.jpg',
      providerLogo: '/providers/OneTouch.svg',
      providerName: 'OneTouch',
      category: 'arcade',
    },
    {
      id: 'arcade_onetouch_6',
      name: 'Sic Bo',
      cover: '/games/OneTouch/Sic_Bo.jpg',
      providerLogo: '/providers/OneTouch.svg',
      providerName: 'OneTouch',
      category: 'arcade',
    },
    {
      id: 'arcade_onetouch_7',
      name: 'Sic Bo Pro',
      cover: '/games/OneTouch/Sic_Bo_Pro.jpg',
      providerLogo: '/providers/OneTouch.svg',
      providerName: 'OneTouch',
      category: 'arcade',
    },
    {
      id: 'arcade_onetouch_8',
      name: 'Sic Bo High Roller',
      cover: '/games/OneTouch/Sic_Bo_High_Roller_.jpg',
      providerLogo: '/providers/OneTouch.svg',
      providerName: 'OneTouch',
      category: 'arcade',
    },
    {
      id: 'arcade_onetouch_9',
      name: 'Bubbles Bonanza',
      cover: '/games/OneTouch/Bubbles_Bonanza.jpg',
      providerLogo: '/providers/OneTouch.svg',
      providerName: 'OneTouch',
      category: 'arcade',
    },
    {
      id: 'arcade_onetouch_10',
      name: 'Snack Blast',
      cover: '/games/OneTouch/Snack_Blast.jpg',
      providerLogo: '/providers/OneTouch.svg',
      providerName: 'OneTouch',
      category: 'arcade',
    },
    {
      id: 'arcade_onetouch_11',
      name: 'Grand Heist',
      cover: '/games/OneTouch/Grand_Heist.jpg',
      providerLogo: '/providers/OneTouch.svg',
      providerName: 'OneTouch',
      category: 'arcade',
    },
    {
      id: 'arcade_onetouch_12',
      name: 'MVP Hoops',
      cover: '/games/OneTouch/MVP_Hoops.jpg',
      providerLogo: '/providers/OneTouch.svg',
      providerName: 'OneTouch',
      category: 'arcade',
    },
    {
      id: 'arcade_onetouch_13',
      name: 'Wacky Wildlife',
      cover: '/games/OneTouch/Wacky_Wildlife.jpg',
      providerLogo: '/providers/OneTouch.svg',
      providerName: 'OneTouch',
      category: 'arcade',
    },
    {
      id: 'arcade_onetouch_14',
      name: 'Juicy 7',
      cover: '/games/OneTouch/Juicy_7.jpg',
      providerLogo: '/providers/OneTouch.svg',
      providerName: 'OneTouch',
      category: 'arcade',
    },
    {
      id: 'arcade_onetouch_15',
      name: 'Steam Vault',
      cover: '/games/OneTouch/Steam_Vault.jpg',
      providerLogo: '/providers/OneTouch.svg',
      providerName: 'OneTouch',
      category: 'arcade',
    },
  ],

  // Fishing - 捕鱼游戏（基于Pragmatic Play Big Bass系列）
  'fishing': [
    {
      id: 'fishing_pp_1',
      name: 'Big Bass Bonanza 1000',
      cover: '/games/Pragmatic_Play/Big_Bass_Bonanza_1000.jpg',
      providerLogo: '/providers/Pragmatic_Play.svg',
      providerName: 'Pragmatic Play',
      category: 'fishing',
    },
    {
      id: 'fishing_pp_2',
      name: 'Bigger Bass Splash',
      cover: '/games/Pragmatic_Play/Bigger_Bass_Splash.jpg',
      providerLogo: '/providers/Pragmatic_Play.svg',
      providerName: 'Pragmatic Play',
      category: 'fishing',
    },
    {
      id: 'fishing_pp_3',
      name: 'Big Bass Xmas Xtreme',
      cover: '/games/Pragmatic_Play/Big_Bass_Xmas_Xtreme.jpg',
      providerLogo: '/providers/Pragmatic_Play.svg',
      providerName: 'Pragmatic Play',
      category: 'fishing',
    },
    {
      id: 'fishing_pp_4',
      name: 'Big Bass Floats My Boat',
      cover: '/games/Pragmatic_Play/Big_Bass_Floats_My_Boat.jpg',
      providerLogo: '/providers/Pragmatic_Play.svg',
      providerName: 'Pragmatic Play',
      category: 'fishing',
    },
    {
      id: 'fishing_pp_5',
      name: 'Big Bass Day at the Races',
      cover: '/games/Pragmatic_Play/Big_Bass_Day_at_the_Races.jpg',
      providerLogo: '/providers/Pragmatic_Play.svg',
      providerName: 'Pragmatic Play',
      category: 'fishing',
    },
    {
      id: 'fishing_pp_6',
      name: 'Big Bass Bonanza Hold Spinner',
      cover: '/games/Pragmatic_Play/Big_Bass_Bonanza_Hold_Spinner.jpg',
      providerLogo: '/providers/Pragmatic_Play.svg',
      providerName: 'Pragmatic Play',
      category: 'fishing',
    },
    {
      id: 'fishing_pp_7',
      name: 'Big Bass Splash',
      cover: '/games/Pragmatic_Play/Big_Bass_Splash.jpg',
      providerLogo: '/providers/Pragmatic_Play.svg',
      providerName: 'Pragmatic Play',
      category: 'fishing',
    },
    {
      id: 'fishing_pp_8',
      name: 'Big Bass Vegas Double Down Deluxe',
      cover: '/games/Pragmatic_Play/Big_Bass_Vegas_Double_Down_Deluxe.jpg',
      providerLogo: '/providers/Pragmatic_Play.svg',
      providerName: 'Pragmatic Play',
      category: 'fishing',
    },
    {
      id: 'fishing_pp_9',
      name: 'Big Bass Christmas Bash',
      cover: '/games/Pragmatic_Play/Big_Bass_Christmas_Bash.jpg',
      providerLogo: '/providers/Pragmatic_Play.svg',
      providerName: 'Pragmatic Play',
      category: 'fishing',
    },
    {
      id: 'fishing_pp_10',
      name: 'Big Bass Keeping it Reel',
      cover: '/games/Pragmatic_Play/Big_Bass_Keeping_it_Reel.jpg',
      providerLogo: '/providers/Pragmatic_Play.svg',
      providerName: 'Pragmatic Play',
      category: 'fishing',
    },
    {
      id: 'fishing_pp_11',
      name: 'Big Bass Amazon Xtreme',
      cover: '/games/Pragmatic_Play/Big_Bass_Amazon_Xtreme.jpg',
      providerLogo: '/providers/Pragmatic_Play.svg',
      providerName: 'Pragmatic Play',
      category: 'fishing',
    },
    {
      id: 'fishing_pp_12',
      name: 'Big Bass Splash',
      cover: '/games/Pragmatic_Play/Big_Bass_Splash.jpg',
      providerLogo: '/providers/Pragmatic_Play.svg',
      providerName: 'Pragmatic Play',
      category: 'fishing',
    },
  ],
};

// 动态加载游戏数据
export async function loadGamesByProvider(providerName: string): Promise<Game[]> {
  try {
    const fileName = providerNameMap[providerName];
    if (!fileName) {
      console.warn(`Provider not found: ${providerName}`);
      return [];
    }

    // 动态导入游戏数据
    const response = await fetch(`/single-provider-games/${fileName}_games.json`);
    if (!response.ok) {
      console.warn(`Failed to load games for ${providerName}`);
      return [];
    }

    const gamesData: GameData[] = await response.json();
    
    // 转换为Game格式
    const games: Game[] = gamesData.map((game, index) => ({
      id: `${fileName}_${index}`,
      name: game.name,
      cover: `/games/${fileName}/${game.name.replace(/[^a-zA-Z0-9]/g, '_')}.jpg`,
      providerLogo: `/providers/${fileName}.svg`,
      providerName: providerName,
      category: 'slots' // 默认分类，可以根据需要调整
    }));

    return games;
  } catch (error) {
    console.error(`Error loading games for ${providerName}:`, error);
    return [];
  }
}

// 获取指定分类的游戏数据
export function getGamesByCategory(category: string): Game[] {
  const games = categoryGames[category] || [];
  console.log(`📊 getGamesByCategory(${category}):`, {
    count: games.length,
    hasData: games.length > 0,
    availableCategories: Object.keys(categoryGames)
  });
  return games;
}

// 获取指定子分类的游戏数据（用于Live Casino的Categories筛选）
export function getGamesBySubCategory(subCategory: string): Game[] {
  const casinoGames = categoryGames['casino'] || [];
  return casinoGames.filter(game => game.subCategory === subCategory);
}

// 获取所有游戏数据（用于"All Game Providers"）
export async function loadAllGames(): Promise<Game[]> {
  try {
    const allGames: Game[] = [];
    const providers = getAvailableProviders();
    
    // 限制加载的提供商数量，避免性能问题
    const limitedProviders = providers.slice(0, 10); // 先加载前10个提供商
    
    for (const provider of limitedProviders) {
      try {
        const providerGames = await loadGamesByProvider(provider);
        allGames.push(...providerGames);
      } catch (error) {
        console.warn(`Failed to load games for ${provider}:`, error);
        continue;
      }
    }
    
    return allGames;
  } catch (error) {
    console.error('Error loading all games:', error);
    return [];
  }
}

// 获取所有可用的提供商
export function getAvailableProviders(): string[] {
  return Object.keys(providerNameMap);
}

// 获取Live Casino对应的游戏厂商
export function getLiveCasinoProviders(): string[] {
  return [
    'Live88',           // 主要的Live Casino厂商，包含Baccarat, Roulette, Blackjack, Dragon Tiger等
    'Live_Solutions',   // 专业的Live Casino厂商，包含Classic Baccarat, Blackjack, Roulette
    'OneTouch',         // 包含Live Casino游戏如Bombay Blackjack, Bombay Roulette, Dragon Tiger
    'Betradar',         // 虚拟体育游戏，虽然不是传统Live Casino，但属于Live类游戏
    'Evolution Gaming', // 国际知名Live Casino厂商
    'Ezugi',           // Live Casino厂商
    'Vivo Gaming',     // Live Casino厂商
    'XPG Gaming',      // Live Casino厂商
    'Asia Gaming',     // 亚洲Live Casino厂商
    'Allbet',          // Live Casino厂商
    'Booongo',         // Live Casino厂商
    'Habanero',        // 部分Live Casino游戏
    'Microgaming',     // 部分Live Casino游戏
    'Playtech',        // 部分Live Casino游戏
    'Betsoft',         // 部分Live Casino游戏
    'NetEnt Live',     // NetEnt的Live分支
    'Authentic Gaming', // Live Casino厂商
    'Play\'n GO Live', // Play'n GO的Live分支
    'Red Tiger Live',  // Red Tiger的Live分支
    'Quickspin Live',  // Quickspin的Live分支
    'Yggdrasil Live'   // Yggdrasil的Live分支
  ];
}

// 获取指定分类对应的游戏厂商
export function getProvidersByCategory(category: string): string[] {
  const categoryProviderMap: { [key: string]: string[] } = {
    'Slots': getAvailableProviders(), // Slots显示所有厂商
    'Casino': getLiveCasinoProviders(), // Live Casino只显示Live厂商
    'Poker': ['OneTouch', 'Microgaming', 'Playtech', 'Betsoft'], // 主要基于OneTouch
    'Bingo': ['Caleta', 'Microgaming', 'Playtech'], // 主要基于Caleta
    'Arcade': ['OneTouch', 'Pragmatic Play', 'Microgaming', 'NetEnt'], // 主要基于OneTouch
    'Fishing': ['Pragmatic Play', 'Microgaming', 'NetEnt'], // 主要基于Pragmatic Play Big Bass系列
    'Perya': ['Spribe', 'Caleta', 'Pragmatic Play'] // 主要基于Spribe和Caleta
  };
  
  return categoryProviderMap[category] || getAvailableProviders();
}

// 模拟首屏游戏数据（12个游戏）
export const initialGames: Game[] = categoryGames['slots']; 

// 根据gameId获取游戏详情
export const getGameById = async (gameId: string): Promise<Game | null> => {
  try {
    // 首先从 categoryGames 中查找（优先级更高，因为这是预定义的分类数据）
    for (const category in categoryGames) {
      const games = categoryGames[category];
      const game = games.find(g => g.id === gameId);
      if (game) {
        console.log(`🎯 从 categoryGames 找到游戏: ${gameId} (${category})`);
        return game;
      }
    }
    
    // 如果 categoryGames 中找不到，再从提供商数据中查找
    const allProviders = await getAvailableProviders();
    
    for (const provider of allProviders) {
      try {
        const games = await loadGamesByProvider(provider);
        const game = games.find(g => g.id === gameId);
        if (game) {
          console.log(`🎯 从提供商数据找到游戏: ${gameId} (${provider})`);
          return game;
        }
      } catch (error) {
        console.warn(`Failed to load games for provider ${provider}:`, error);
      }
    }
    
    // 如果都找不到，返回null
    console.warn(`⚠️ 未找到游戏: ${gameId}`);
    return null;
  } catch (error) {
    console.error('Failed to get game by ID:', error);
    return null;
  }
};

// 游戏详情缓存
const gameDetailsCache = new Map<string, { details: GameDetails; timestamp: number }>();
const GAME_DETAILS_CACHE_DURATION = 10 * 60 * 1000; // 10分钟缓存

// 获取游戏详情（包含扩展信息）
export interface GameDetails extends Game {
  description: string;
  rtp: string;
  volatility: string;
  minBet: string;
  maxBet: string;
  maxWin: string;
  features: string[];
  theme: string;
  rating: number;
  players: number;
  isFavorite: boolean;
}

export const getGameDetailsById = async (gameId: string): Promise<GameDetails | null> => {
  try {
    // 检查缓存
    const cached = gameDetailsCache.get(gameId);
    if (cached && Date.now() - cached.timestamp < GAME_DETAILS_CACHE_DURATION) {
      console.log(`📦 使用缓存的游戏详情: ${gameId}`);
      return cached.details;
    }

    const game = await getGameById(gameId);
    if (!game) {
      return null;
    }

    // 这里应该从API获取详细的游戏信息
    // 暂时使用模拟数据
    const gameDetails: GameDetails = {
      ...game,
      description: `Experience the excitement of ${game.name}, a thrilling slot game from ${game.providerName}. With stunning graphics and engaging gameplay, this game offers players an immersive gaming experience with multiple bonus features and big win potential.`,
      rtp: "96.5%",
      volatility: "High",
      minBet: "₱0.20",
      maxBet: "₱100,000",
      maxWin: "5000x",
      features: ["Free Spins", "Multipliers", "Bonus Rounds", "Wild Symbols"],
      theme: "Adventure",
      rating: 4.8,
      players: Math.floor(Math.random() * 20000) + 5000, // 模拟活跃玩家数
      isFavorite: false
    };

    // 缓存结果
    gameDetailsCache.set(gameId, { details: gameDetails, timestamp: Date.now() });
    console.log(`💾 缓存游戏详情: ${gameId}`);

    return gameDetails;
  } catch (error) {
    console.error('Failed to get game details by ID:', error);
    return null;
  }
};

// 清理过期的游戏详情缓存
export const cleanupGameDetailsCache = () => {
  const now = Date.now();
  let cleanedCount = 0;
  
  for (const [id, data] of gameDetailsCache.entries()) {
    if (now - data.timestamp > GAME_DETAILS_CACHE_DURATION) {
      gameDetailsCache.delete(id);
      cleanedCount++;
    }
  }
  
  if (cleanedCount > 0) {
    console.log(`🧹 清理了 ${cleanedCount} 个过期的游戏详情缓存`);
  }
};

// 获取推荐游戏（同厂商或相似玩法）
export const getRecommendedGames = async (currentGame: Game, limit: number = 4): Promise<Game[]> => {
  try {
    const allProviders = await getAvailableProviders();
    const recommendedGames: Game[] = [];
    
    // 优先推荐同厂商的游戏
    for (const provider of allProviders) {
      if (recommendedGames.length >= limit) break;
      
      if (provider === currentGame.providerName) {
        try {
          const games = await loadGamesByProvider(provider);
          const sameProviderGames = games
            .filter(g => g.id !== currentGame.id)
            .slice(0, limit - recommendedGames.length);
          recommendedGames.push(...sameProviderGames);
        } catch (error) {
          console.warn(`Failed to load games for provider ${provider}:`, error);
        }
      }
    }
    
    // 如果同厂商游戏不够，添加其他厂商的相似游戏
    if (recommendedGames.length < limit) {
      for (const provider of allProviders) {
        if (recommendedGames.length >= limit) break;
        
        if (provider !== currentGame.providerName) {
          try {
            const games = await loadGamesByProvider(provider);
            const otherGames = games
              .filter(g => g.id !== currentGame.id && !recommendedGames.find(rg => rg.id === g.id))
              .slice(0, limit - recommendedGames.length);
            recommendedGames.push(...otherGames);
          } catch (error) {
            console.warn(`Failed to load games for provider ${provider}:`, error);
          }
        }
      }
    }
    
    return recommendedGames.slice(0, limit);
  } catch (error) {
    console.error('Failed to get recommended games:', error);
    return [];
  }
}; 