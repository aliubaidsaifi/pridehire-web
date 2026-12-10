// Areas shown on the service pages' stylised map (docs/design/SERVICE-PAGE-BRIEF.md, S11). ONLY areas we actually serve (same cities as SERVICE_AREAS in lib/markets.js).
// lat / lon place the nodes relative to each other; the map is stylised (stretched to fill the frame), not a survey. `side` = which side of the node its label sits on.
// `local` = the city name in the local script. `remote` = the line for clients outside these cities.
export const AREA_MAPS = {
  global: {
    nodes: [
      { name: 'Muzaffarnagar', local: 'मुज़फ़्फ़रनगर', lang: 'hi', lat: 29.47, lon: 77.7, side: 'end' },
      { name: 'Meerut', local: 'मेरठ', lang: 'hi', lat: 28.98, lon: 77.7, side: 'end' },
      { name: 'Shamli', local: 'शामली', lang: 'hi', lat: 29.45, lon: 77.31, side: 'start' },
      { name: 'Saharanpur', local: 'सहारनपुर', lang: 'hi', lat: 29.97, lon: 77.55, side: 'end' },
    ],
    links: [[0, 1], [0, 2], [0, 3]],
    remote: 'and remote across India',
  },
  sa: {
    nodes: [
      { name: 'Al Khobar', local: 'الخبر', lang: 'ar', lat: 26.28, lon: 50.21, side: 'start' },
      { name: 'Dammam', local: 'الدمام', lang: 'ar', lat: 26.43, lon: 50.1, side: 'end' },
      { name: 'Dhahran', local: 'الظهران', lang: 'ar', lat: 26.29, lon: 50.11, side: 'end' },
    ],
    links: [[0, 1], [0, 2], [1, 2]],
    remote: null,
  },
};
export const areaMapFor = (market = 'global') => AREA_MAPS[market] || AREA_MAPS.global;
