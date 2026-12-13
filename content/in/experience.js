// "From our work" callouts for the India site: first-hand experience (what we actually did, saw or learned on a real project). The callout stays HIDDEN on any page that has no item here.
// Add ONE object per callout. Only real, checkable experience taken from lib/portfolio.js: no invented clients, results or numbers, and no client name unless they are in the portfolio.
//   { for: '/services/web-development' | '/blog/<slug>' | '/website-design-muzaffarnagar', title: 'Short heading', body: 'One plain sentence about what we did.', source: 'Optional: project, e.g. "Delhi Dhamaka Sale"' }
// `for` is the page path it appears on. Several items may point at the same page (they stack). CommonJS so pages and node tests can load it.
module.exports = {
  items: [
    { for: '/blog/whatsapp-chatbot-for-small-business', title: 'From our work', body: 'We ran Meta click-to-WhatsApp ad campaigns for Delhi Dhamaka Sale, a gift and crockery store.', source: 'Delhi Dhamaka Sale' },
    { for: '/blog/website-vs-instagram-for-business', title: 'From our work', body: "We have worked on Honey Bagh's Shopify store.", source: 'Honey Bagh' },
  ],
};
