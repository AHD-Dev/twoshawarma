export const SHOP_CONFIG = {
  name: 'TWOSHWARMA',
  displayName: 'TwoShwarma',
  tagline: "FIRE-ROASTED.\nBATTICALOA'S FINEST.",
  yearsRunning: '4+ YEARS IN BATTICALOA',
  city: 'Batticaloa, Sri Lanka',
  corridor: 'Main Street Corridor • Batticaloa, Sri Lanka',
  deliveryAreas:
    'Covering Batticaloa town center, Kallady, Puliyantivu, and surrounding evening neighborhoods.',
  hoursText: '6:00 PM – 10:00 PM',
  openHour24: 18,
  closeHour24: 22,
  closedDay: 'Fri',
  phones: [
    { raw: '0772653437', formatted: '077 265 3437', primary: true },
    { raw: '0789976543', formatted: '078 997 6543', primary: false },
  ],
  tickerText:
    'DELIVERY AVAILABLE IN BATTICALOA • FRESH GRILL STARTS 6:00 PM • FRIDAY CLOSED',
};

export const MENU_ITEMS = [
  {
    id: '01',
    name: 'Mutton Shawarma',
    price: 400,
    category: 'wraps',
    description: 'Slow-roasted spiced mutton, garlic toum, warm flatbread',
    image: '/images/mutton-shawarma.jpg',
    featured: true,
  },
  {
    id: '02',
    name: 'Chicken Shawarma',
    price: 300,
    category: 'wraps',
    description: 'Char-grilled marinated chicken, crisp pickles, garlic sauce',
    image: '/images/chicken-shawarma.jpg',
    featured: false,
  },
  {
    id: '03',
    name: 'Burger',
    price: 300,
    category: 'burgers',
    description: 'Seared patty, house sauce, toasted bun',
    image: '/images/burger.jpg',
    featured: false,
  },
  {
    id: '04',
    name: 'Sandwich',
    price: 200,
    category: 'burgers',
    description: 'Crisp toasted layers, savory evening filling',
    image: '/images/sandwich.jpg',
    featured: false,
  },
  {
    id: '05',
    name: 'Chai',
    price: 150,
    category: 'chai',
    description: 'Hot brewed evening milk tea with whole cardamom',
    image: '/images/chai.jpg',
    featured: false,
  },
];

export const CRAFT_PILLARS = [
  {
    num: '01',
    title: 'Slow-Spit Marinated Meats',
    body: 'Spiced mutton and char-grilled chicken are marinated and stacked fresh daily before the grill lights up at 6:00 PM.',
  },
  {
    num: '02',
    title: 'House Toum & Warm Flatbread',
    body: 'Every wrap is finished to order with house-whipped garlic toum, crisp pickles, and bread toasted directly on the flat top.',
  },
  {
    num: '03',
    title: 'Trusted for 4+ Years',
    body: "Over four years serving Batticaloa's late-evening crowd with consistent portions, honest LKR pricing, and local doorstep delivery.",
  },
];

export const DELIVERY_STEPS = [
  {
    step: 'STEP 01',
    title: 'Choose Your Meal (6–10 PM)',
    body: 'Pick from our freshly grilled wraps, burgers, sandwiches, and hot chai between 6:00 PM and 10:00 PM.',
  },
  {
    step: 'STEP 02',
    title: 'Call 077 265 3437 or 078 997 6543',
    body: 'Speak directly with our evening counter—no app fees, no middleman delays, and instant order confirmation.',
  },
  {
    step: 'STEP 03',
    title: 'Hot Doorstep Delivery or Quick Pickup',
    body: 'Enjoy hot doorstep delivery across Batticaloa town or swing by for a fast counter pickup.',
  },
];

export const WEEKLY_SCHEDULE = [
  { day: 'Monday', hours: '6:00 PM – 10:00 PM', closed: false },
  { day: 'Tuesday', hours: '6:00 PM – 10:00 PM', closed: false },
  { day: 'Wednesday', hours: '6:00 PM – 10:00 PM', closed: false },
  { day: 'Thursday', hours: '6:00 PM – 10:00 PM', closed: false },
  { day: 'Friday', hours: 'CLOSED', closed: true },
  { day: 'Saturday', hours: '6:00 PM – 10:00 PM', closed: false },
  { day: 'Sunday', hours: '6:00 PM – 10:00 PM', closed: false },
];

export const REVIEWS = [
  {
    quote:
      '“The Rs. 400 Mutton Shawarma has been our go-to Saturday night dinner for three years running. Consistent spice, warm wrap, never dry.”',
    author: 'Farhan R.',
    area: 'Kallady',
  },
  {
    quote:
      "“Nothing beats picking up a Chicken Shawarma and hot spiced Chai right after 7 PM. Four years in and the quality hasn't slipped once.”",
    author: 'Nirosha K.',
    area: 'Puliyantivu',
  },
  {
    quote:
      '“Fastest direct call delivery in town. One quick call to 077 265 3437 and hot wraps arrive at the gate before the chai cools down.”',
    author: 'Ashraf M.',
    area: 'Batticaloa Town',
  },
  {
    quote:
      '“Mutton shawarma split open with extra toum — that is the only correct way to start a weekend in this town.”',
    author: 'Ruzwan A.',
    area: 'Eravur',
  },
  {
    quote:
      '“I have sent every colleague from my office here. The 25-minute delivery promise has never once been broken.”',
    author: 'Tharindu P.',
    area: 'Chenkalady',
  },
  {
    quote:
      "“The chai tastes like my grandmother's — cardamom forward, never too sweet. I come for the chai and leave with two wraps.”",
    author: 'Fathima S.',
    area: 'Kattankudy',
  },
  {
    quote:
      '“Late night after the lagoon bridge walk, this place is still glowing. Warm bread, warm people.”',
    author: 'Jegatheesan V.',
    area: 'Kaluwanchikudy',
  },
  {
    quote:
      '“As a vegetarian married into a shawarma family, the sandwich and chai combo won me over completely.”',
    author: 'Anjali M.',
    area: 'Valaichchenai',
  },
  {
    quote:
      '“Four years, same owner, same handshake, same perfect char on the chicken. Consistency is rare here.”',
    author: 'Hameed L.',
    area: 'Oddamavadi',
  },
  {
    quote:
      '“My kids judge every burger in town. This is the only one that scores full marks twice in a row.”',
    author: 'Shirani D.',
    area: 'Aranthalawa',
  },
  {
    quote:
      '“Called at 9:40 PM hoping for leftovers — got a fresh spit carve instead. Never closing my tab here.”',
    author: 'Mohamed I.',
    area: 'Navatkuli',
  },
  {
    quote: '“The garlic toum is dangerous. I dream about it. Please never change the recipe.”',
    author: 'Kavin T.',
    area: 'Mandur',
  },
  {
    quote:
      '“Group order of 12 wraps for our cricket team — ready on time, boxed neatly, still hot at the ground.”',
    author: 'Suresh B.',
    area: 'Thalavupola',
  },
  {
    quote:
      '“Clean counter, clear pricing, no waiting games. You watch your wrap being built right in front of you.”',
    author: 'Dilakshi R.',
    area: 'Kurukkalmadam',
  },
  {
    quote:
      '“Friday closure respects their craft; every other night respects our hunger. Fair trade, beautifully done.”',
    author: 'Ahamed N.',
    area: 'Batticaloa Town',
  },
];

export const FAQS = [
  {
    question: 'Where in Batticaloa do you deliver?',
    answer:
      'We deliver across Batticaloa town center, Kallady, Puliyantivu, and nearby neighborhoods every open evening from 6:00 PM to 10:00 PM.',
    defaultOpen: true,
  },
  {
    question: 'Why are you closed on Fridays?',
    answer:
      'Friday is our weekly kitchen rest and deep-prep day. We reopen Saturday through Thursday at 6:00 PM sharp with fresh spit-roasted batches.',
    defaultOpen: false,
  },
  {
    question: 'How long does evening prep and delivery take?',
    answer:
      'Wraps and burgers are assembled fresh to order—most counter pickups are ready in 10–15 minutes, and local Batticaloa deliveries arrive within 25–35 minutes.',
    defaultOpen: false,
  },
  {
    question: 'Can we place group or family orders?',
    answer:
      'Yes—for family dinners or office gatherings of 6+ wraps, call 077 265 3437 or 078 997 6543 right around 6:00 PM so we can reserve your batch fresh off the spit.',
    defaultOpen: false,
  },
];