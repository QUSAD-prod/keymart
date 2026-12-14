export const platforms = [
  { id: 'steam', name: 'Steam', logo: '/assets/platforms/steam_logo.png' },
  { id: 'epic', name: 'Epic Games', logo: '/assets/platforms/epic_games_logo.png' },
  { id: 'gog', name: 'GOG', logo: '/assets/platforms/gog_logo.png' },
  { id: 'xbox', name: 'Xbox', logo: '/assets/platforms/xbox_logo.png' },
  { id: 'ps', name: 'PS Store', logo: '/assets/platforms/ps_logo.png' }
]

export function getPlatform(id) {
  return platforms.find(platform => platform.id === id)
}
