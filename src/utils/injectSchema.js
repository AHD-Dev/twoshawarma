import { MENU_ITEMS, SHOP_CONFIG } from '../data/shopData';

export function injectRestaurantSchema() {
  const existing = document.getElementById('twoshwarma-schema');
  if (existing) return;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: SHOP_CONFIG.displayName,
    description:
      'Fire-roasted Mutton & Chicken Shawarma, Burgers, Sandwiches, and Spiced Chai running for 4+ years in Batticaloa, Sri Lanka.',
    servesCuisine: ['Shawarma', 'Middle Eastern', 'Burgers', 'Chai'],
    priceRange: 'Rs. 150 - Rs. 400',
    telephone: SHOP_CONFIG.phones.map((p) => p.raw),
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Batticaloa',
      addressRegion: 'Eastern Province',
      addressCountry: 'LK',
    },
    areaServed: {
      '@type': 'City',
      name: 'Batticaloa',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Saturday', 'Sunday'],
        opens: '18:00',
        closes: '22:00',
      },
    ],
    hasMenu: {
      '@type': 'Menu',
      hasMenuSection: {
        '@type': 'MenuSection',
        name: 'Nightly Menu',
        hasMenuItem: MENU_ITEMS.map((item) => ({
          '@type': 'MenuItem',
          name: item.name,
          description: item.description,
          offers: {
            '@type': 'Offer',
            price: String(item.price),
            priceCurrency: 'LKR',
          },
        })),
      },
    },
  };

  const script = document.createElement('script');
  script.id = 'twoshwarma-schema';
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(schema);
  document.head.appendChild(script);
}