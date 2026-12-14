export const categories = [
  { id: 'games', name: 'Игры' },
  { id: 'subscriptions', name: 'Подписки' },
  { id: 'cards', name: 'Карты оплаты' },
  { id: 'accounts', name: 'Аккаунты' }
]

export const newProducts = [
  {
    id: 'cyberpunk-2077',
    title: 'CYBERPUNK 2077 — STEAM',
    image: '/assets/cards/cyberpunk-2077.png',
    rating: 4.5,
    price: 699,
    category: 'games',
    platform: 'steam',
    description: 'Ключ активации Cyberpunk 2077 для Steam. Регион активации — весь мир, ключ приходит на почту сразу после оплаты.'
  },
  {
    id: 'elden-ring',
    title: 'ELDEN RING — PS5',
    image: '/assets/cards/elden-ring.png',
    rating: 3.5,
    price: 499,
    oldPrice: 1200,
    category: 'games',
    platform: 'ps',
    description: 'Ключ Elden Ring для PlayStation 5. Активация через PS Store, инструкция прилагается к заказу.'
  },
  {
    id: 'starfield',
    title: 'STARFIELD — XBOX',
    image: '/assets/cards/starfield.png',
    rating: 4.5,
    price: 599,
    category: 'games',
    platform: 'xbox',
    description: 'Ключ Starfield для Xbox Series X|S и Windows. Работает в любом регионе, активация за пару минут.'
  },
  {
    id: 'baldurs-gate-3',
    title: "BALDUR'S GATE 3 — GOG",
    image: '/assets/cards/baldurs-gate-3.png',
    rating: 4.5,
    price: 599,
    oldPrice: 999,
    category: 'games',
    platform: 'gog',
    description: "Ключ Baldur's Gate 3 для GOG — без DRM и обязательного лаунчера. Полная версия со всеми патчами."
  },
  {
    id: 'tomb-raider-goty',
    title: 'TOMB RAIDER GOTY',
    image: '/assets/cards/tomb-raider-goty.png',
    rating: 4.5,
    price: 3499,
    category: 'games',
    platform: 'steam',
    description: 'Tomb Raider Game of the Year Edition для Steam — все DLC в комплекте. Ключ активации без ограничений по региону.'
  },
  {
    id: 'rise-of-the-tomb-raider',
    title: 'RISE OF THE TOMB RAIDER',
    image: '/assets/cards/rise-of-the-tomb-raider.png',
    rating: 3.5,
    price: 1900,
    oldPrice: 4000,
    category: 'games',
    platform: 'steam',
    description: 'Rise of the Tomb Raider для Steam, издание 20 Year Celebration. Ключ приходит на почту после оплаты.'
  },
  {
    id: 'shadow-of-the-tomb-raider',
    title: 'SHADOW OF THE TOMB RAIDER',
    image: '/assets/cards/shadow-of-the-tomb-raider.png',
    rating: 4.5,
    price: 5700,
    category: 'games',
    platform: 'steam',
    description: 'Shadow of the Tomb Raider Definitive Edition для Steam — финал трилогии со всеми дополнениями.'
  },
  {
    id: 'stray',
    title: 'STRAY',
    image: '/assets/cards/stray.png',
    rating: 4.5,
    price: 799,
    oldPrice: 1500,
    category: 'games',
    platform: 'steam',
    description: 'Приключение кота в киберпанк-городе для Steam. Ключ активации, регион — весь мир.'
  }
]

export const bestsellers = [
  {
    id: 'steam-wallet-50',
    title: 'Карта пополн. Steam - $50',
    image: '/assets/cards/steam-wallet.png',
    rating: 5,
    price: 549,
    category: 'cards',
    platform: 'steam',
    description: 'Код пополнения кошелька Steam на $50. Подходит для аккаунтов региона США, код приходит мгновенно.'
  },
  {
    id: 'ps-plus-12',
    title: 'PS PLUS - 12 Мес.',
    image: '/assets/cards/ps-plus.png',
    rating: 4,
    price: 10990,
    category: 'subscriptions',
    platform: 'ps',
    description: 'Подписка PS Plus Essential на 12 месяцев. Активация на вашем аккаунте PlayStation, турецкий регион.'
  },
  {
    id: 'xbox-game-pass-1',
    title: 'XBOX GAME PASS - 1 Мес.',
    image: '/assets/cards/xbox-game-pass.png',
    rating: 3,
    price: 600,
    category: 'subscriptions',
    platform: 'xbox',
    description: 'Xbox Game Pass Ultimate на 1 месяц — сотни игр на консоли и PC. Код активации без привязки к региону.'
  }
]

export const accounts = [
  {
    id: 'account-steam-cyberpunk',
    title: 'Аккаунт Steam — Cyberpunk 2077',
    image: '/assets/cards/cyberpunk-2077.png',
    rating: 4.5,
    price: 1499,
    oldPrice: 2100,
    category: 'accounts',
    platform: 'steam',
    description: 'Аккаунт Steam с Cyberpunk 2077 на балансе. Полный доступ к почте, смена всех данных после покупки.'
  },
  {
    id: 'account-ps5-elden-ring',
    title: 'Аккаунт PS5 — Elden Ring',
    image: '/assets/cards/elden-ring.png',
    rating: 4,
    price: 2499,
    category: 'accounts',
    platform: 'ps',
    description: 'Аккаунт PlayStation с Elden Ring. Активация как основной на вашей консоли, данные передаются полностью.'
  }
]

export const allProducts = [...newProducts, ...bestsellers, ...accounts]

export function getProduct(id) {
  return allProducts.find(product => product.id === id)
}
