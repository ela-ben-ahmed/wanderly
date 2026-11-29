// كل الوجهات في مكان واحد. الصور من Unsplash (تحتاج اتصال إنترنت)
const img = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`

export default [
  {
    title: 'Santorini',
    country: 'Greece',
    price: 1200,
    image: img('photo-1533105079780-92b9be482077'),
    text: 'White houses, blue domes and the most beautiful sunsets in the Aegean.',
    link: 'https://en.wikipedia.org/wiki/Santorini',
  },
  {
    title: 'Paris',
    country: 'France',
    price: 950,
    image: img('photo-1502602898657-3e91760cbb34'),
    text: 'The city of lights: museums, cafés and the Eiffel Tower.',
    link: 'https://en.wikipedia.org/wiki/Paris',
  },
  {
    title: 'Bali',
    country: 'Indonesia',
    price: 1100,
    image: img('photo-1537996194471-e657df975ab4'),
    text: 'Rice terraces, temples and calm tropical beaches.',
    link: 'https://en.wikipedia.org/wiki/Bali',
  },
  {
    title: 'Venice',
    country: 'Italy',
    price: 880,
    image: img('photo-1523906834658-6e24ef2386f9'),
    text: 'Float through romantic canals and centuries of history.',
    link: 'https://en.wikipedia.org/wiki/Venice',
  },
  {
    title: 'London',
    country: 'United Kingdom',
    price: 800,
    image: img('photo-1513635269975-59663e0ac1ad'),
    text: 'Royal heritage, big-city energy and world-class theatre.',
    link: 'https://en.wikipedia.org/wiki/London',
  },
  {
    title: 'Swiss Alps',
    country: 'Switzerland',
    price: 1500,
    image: img('photo-1506905925346-21bda4d32df4'),
    text: 'Snowy peaks, scenic trains and cozy mountain villages.',
    link: 'https://en.wikipedia.org/wiki/Swiss_Alps',
  },
  {
    title: 'Maldives',
    country: 'Maldives',
    price: 2000,
    image: img('photo-1507525428034-b723cf961d3e'),
    text: 'Turquoise water and overwater villas for a perfect escape.',
    link: 'https://en.wikipedia.org/wiki/Maldives',
  },
  {
    title: 'Road Trip USA',
    country: 'United States',
    price: 1300,
    image: img('photo-1469854523086-cc02fe5d8800'),
    text: 'Open roads, national parks and unforgettable landscapes.',
    link: 'https://en.wikipedia.org/wiki/National_Park_Service',
  },
]
