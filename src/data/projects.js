// Every project on the site. The order here is the order on the page.
// status: 'In progress' | 'Finished practice' | 'Concept'.  type: used by the filter.
// Leave a field out when there is nothing true to say; its section is then hidden.
// liveNote is shown beside every link to the live site.
const GITHUB = 'https://github.com/thapasamir1129-svg'

export const projects = [
  {
    slug: 'my-clothing', name: 'My Clothing', kind: 'Multi-vendor marketplace demo', status: 'In progress', type: 'full-stack', featured: true, date: 'Since December 2026',
    summary: 'A demo clothing marketplace with sample data, where many sellers share one shop and one checkout.',
    image: '/work/my-clothing-home.webp', alt: 'My Clothing home page with a winter collection banner and clothing categories',
    stack: ['React', 'Redux Toolkit', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB'],
    code: `${GITHUB}/my-clothing`, live: 'https://my-clothing-demo.vercel.app', liveLabel: 'Live demo',
    liveNote: 'The first load can take up to a minute, because the free server sleeps.',
    note: 'This is my own demo project, not client work. The shops, products and sales are sample data, and payment is Cash on Delivery only. The login page has shared demo accounts: the demo seller and admin can look at everything but change nothing.',
    problem: 'A small clothing seller should not need to build a website to sell online, and a shopper wants one bag and one checkout. Behind that checkout, each seller’s orders, stock and earnings have to stay separate.',
    contribution: 'I chose the features and the marketplace rules, and tested the buying, selling and admin flows. I used AI coding tools while building it.',
    roles: [
      ['For customers', ['Search and filter products from every shop', 'Order from several shops at once, with or without an account', 'Track, cancel, return or exchange an order']],
      ['For sellers', ['Apply to open a shop', 'Manage products, sizes, stock, coupons and orders', 'Follow sales and earnings, and ask for a payout']],
      ['For the admin', ['Approve or refuse new sellers', 'Look after orders, refunds and payouts', 'Answer messages and complaints']],
    ],
    technology: [
      ['Website', 'React, React Router, Redux Toolkit, Tailwind CSS and Vite'],
      ['Server', 'Node.js and Express'],
      ['Database', 'MongoDB with Mongoose'],
      ['Tests', 'Vitest for the server and website, and Playwright checks in a real browser'],
      ['Hosting', 'Website on Vercel, server on Render, database on MongoDB Atlas'],
    ],
    learned: [
      ['Never trust a price from the browser', 'The server looks up every price itself, and refuses an order when the total has changed.'],
      ['Save an order all at once', 'Taking the stock and saving the order happen in one database transaction. If an item has just been sold, nothing is saved.'],
      ['Count money in whole paisa', 'A coupon can then be shared between sellers without losing a paisa to rounding.'],
      ['Going online brings new problems', 'The free server sleeps when nobody visits. The website now says that it is waking up, and tries again by itself.'],
    ],
  },
  {
    slug: 'shopzone', name: 'ShopZone', kind: 'E-commerce practice app', status: 'Finished practice', type: 'frontend', featured: true, date: 'August 2026',
    summary: 'A small online shop I built to learn React with real features instead of single pages.',
    image: '/work/shopzone.jpg', alt: 'ShopZone product page with a phone, its price, stock and buttons to add it to the cart',
    stack: ['React', 'React Router', 'Tailwind CSS'],
    problem: 'A page layout does not show how a cart, a form and a product list work on the same data. ShopZone was my place to find out.',
    objectives: ['Share one set of products between many pages.', 'Keep the cart and wishlist after a refresh.', 'Try the seller’s side of a shop.'],
    features: ['Product list with search and categories', 'Cart, wishlist and a demo payment page', 'Seller registration, login and dashboard', 'Adding and editing products'],
    contribution: 'A personal practice project. All of its data is kept in the browser, so its logins and payments are for learning only.',
    challenges: [['Saved data and new data together', 'Products a seller had edited must not be replaced by the starting list after a refresh, so the two lists are merged when the app opens.']],
  },
  {
    slug: 'storly', name: 'Storly', kind: 'Shop home page', status: 'Finished practice', type: 'frontend', date: 'August 2026',
    summary: 'The home page of a general store, built as one complete page and put online.',
    image: '/work/storly.jpg', alt: 'Storly shop home page with a large bakery photo',
    stack: ['React', 'Tailwind CSS'], code: `${GITHUB}/safari`, live: 'https://safari-beta-sandy.vercel.app/', liveLabel: 'Open the page',
    objectives: ['Build a complete home page, not only one section.', 'Put the finished page online.'],
    contribution: 'A static practice page. The shop behind it does not exist.',
  },
  {
    slug: 'cyber', name: 'Cyber', kind: 'Electronics catalogue page', status: 'Finished practice', type: 'frontend', date: 'July 2026',
    summary: 'A phone catalogue with a filter sidebar and a product grid.',
    image: '/work/cyber.jpg', alt: 'Cyber electronics catalogue with filters and a grid of phones',
    stack: ['React', 'Tailwind CSS'], code: `${GITHUB}/E-commerce`,
    objectives: ['Practise a layout with a sidebar and a grid.', 'Get quicker with Tailwind CSS.'],
    contribution: 'A static practice page: the layout is the exercise, so the filters are not connected to data.',
  },
  {
    slug: 'gloreye', name: 'Gloreye', kind: 'Restaurant page', status: 'Finished practice', type: 'frontend', date: 'July 2026',
    summary: 'A burger restaurant page, rebuilt from an existing theme to practise Tailwind CSS.',
    image: '/work/gloreye.jpg', alt: 'Gloreye burger restaurant page with an orange header',
    stack: ['React', 'Tailwind CSS'], // its GitHub address answers 404, so there is no code link
    objectives: ['Copy a finished design closely.', 'Learn spacing, colour and responsive layout by comparison.'],
    contribution: 'I rebuilt the page in code. The design is an existing theme, not my own.',
  },
  {
    slug: 'bussathi', name: 'BusSathi', kind: 'Local bus tracker', status: 'Concept', type: 'concept', featured: true, date: 'Designed in 2026',
    summary: 'Waiting for a local bus often means not knowing when it will come. BusSathi would show passengers where it is.',
    cover: 'Where is my bus?', stack: ['Figma'],
    note: 'Designed in Figma. It has not been built.',
    problem: 'Local buses in Nepal rarely follow a timetable that passengers can see. People wait without knowing whether the bus is two minutes away or thirty.',
    planned: ['Live position of a bus for passengers', 'A driver’s screen to start and end a trip', 'Bus registration and an admin area', 'Seat reservation for longer routes'],
    contribution: 'I came up with the idea and designed the passenger, driver and admin screens.',
  },
  {
    slug: 'krishiconnect-nepal', name: 'KrishiConnect Nepal', kind: 'Agriculture platform', status: 'Concept', type: 'concept', date: 'Idea and research',
    summary: 'A way for farmers to sell directly to the hotels, companies and factories that buy in quantity.',
    cover: 'From the field to the buyer', stack: [],
    note: 'An idea in the research stage. Nothing has been built.',
    problem: 'Farmers and large buyers often have no direct way to find each other. I want to understand that gap properly before writing any code.',
    planned: ['Farmers list what they grow and when it is ready', 'Businesses post what they need', 'Information about modern farming resources'],
    contribution: 'The idea is mine. So far I have collected research on farming in Nepal and on projects that already exist.',
  },
  {
    slug: 'gloreya', name: 'Gloreya', kind: 'Clothing shop', status: 'Concept', type: 'concept', date: 'Idea',
    summary: 'A clothing shop where sellers publish and manage their own products.',
    cover: 'A rail for every seller', stack: [],
    note: 'An idea that has not been built. My Clothing explores the same problem in real code.',
    problem: 'Clothing sellers want to put new pieces online themselves, without asking a developer each time.',
    planned: ['Sellers add and publish their own products', 'A storefront for clothing'],
    contribution: 'The idea is mine.',
  },
]

export const filters = [['', 'All'], ['full-stack', 'Full-stack'], ['frontend', 'Frontend'], ['concept', 'Concepts']]
export const findProject = (slug) => projects.find((p) => p.slug === slug)

// Same type first, then the rest, always leaving out the project being viewed.
export function relatedProjects(project, count = 3) {
  const others = projects.filter((p) => p.slug !== project.slug)
  return [...others.filter((p) => p.type === project.type), ...others.filter((p) => p.type !== project.type)].slice(0, count)
}
