// lib/getAllGames.ts
import fs from 'fs';
import path from 'path';

export function getAllGames() {
  const gamesDir = path.join(process.cwd(), 'public/games');
  const providers = fs.readdirSync(gamesDir).filter((name) =>
    fs.statSync(path.join(gamesDir, name)).isDirectory()
  );

  const allGames: any[] = [];
  providers.forEach((provider) => {
    const dir = path.join(gamesDir, provider);
    const games = fs.readdirSync(dir)
      .filter((f) => f.endsWith('.jpg'))
      .map((f) => ({
        id: `${provider}-${f.replace(/\\.jpg$/, '').toLowerCase().replace(/_/g, '-')}`,
        name: f.replace(/\\.jpg$/, '').replace(/_/g, ' '),
        cover: `/games/${provider}/${f}`,
        providerLogo: `/providers/${provider}.svg`,
        providerName: provider.replace(/_/g, ' '),
        category: getRandomCategory(),
      }));
    allGames.push(...games);
  });

  return allGames;
}

function getRandomCategory() {
  const categories = ['Slots', 'Live', 'Table', 'Jackpot', 'New'];
  return categories[Math.floor(Math.random() * categories.length)];
}
