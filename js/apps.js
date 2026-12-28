// The only file to edit when you add an app. See README.md.
// Check your change with: node js/apps.test.mjs

const mondelez = { bar: "#4f2170", ink: "#fff" };
const white = { bar: "#fff", ink: "#111" };

export const apps = [
  {
    name: "Loja Mondelez",
    size: "large",
    results: [
      { value: "$50M+", label: "generated through a B2B ordering app, led from scratch to launch." },
      { value: "200k+", label: "businesses served across Brazil." },
    ],
    text: "Team leadership, architecture, planning, code review and delivery for one of the world's largest snack companies.",
    link: { label: "App Store", url: "https://apps.apple.com/br/app/loja-mondelez/id6749076619" },
    screens: [
      { src: "images/apps/mondelez-splash.jpg", ...mondelez },
      { src: "images/apps/mondelez-home.jpg", ...mondelez },
      { src: "images/apps/mondelez-categories.jpg", ...mondelez },
      { src: "images/apps/mondelez-profile.jpg", ...mondelez },
    ],
  },
  {
    name: "Mi app Xtra",
    size: "large",
    text: "Architecture decisions, feature development and code quality for Panama's largest supermarket chain.",
    link: { label: "App Store", url: "https://apps.apple.com/pa/app/mi-app-xtra/id6717610751" },
    screens: [{ src: "images/apps/xtra-products.jpg", ...white }],
  },
  {
    name: "Drogaria Venancio",
    size: "large",
    device: "tablet",
    text: "Feature development across the full cycle for a pharmacy chain's shopping app.",
    link: { label: "App Store", url: "https://apps.apple.com/br/app/drogaria-venancio/id1459262586" },
    screens: [{ src: "images/apps/venancio-home.jpg" }, { src: "images/apps/venancio-cart.jpg" }],
  },
  {
    name: "Amobeleza",
    size: "large",
    text: "Development and delivery of a beauty retailer's shopping app.",
    link: { label: "App Store", url: "https://apps.apple.com/br/app/amobeleza/id1669526903" },
    screens: [
      { src: "images/apps/amobeleza-home.jpg", ...white },
      { src: "images/apps/amobeleza-product.jpg", ...white },
      { src: "images/apps/amobeleza-search.jpg", ...white },
      { src: "images/apps/amobeleza-cart.jpg", ...white },
    ],
  },
  {
    name: "Foodiary",
    size: "small",
    status: "In progress",
    text: "Diet app: photograph a meal and AI logs its calories.",
    stack: "API: TypeScript, AWS, OpenAI",
    link: { label: "API on GitHub", url: "https://github.com/engelzz/foodiary-api" },
    image: "images/apps/foodiary.jpg",
  },
  {
    name: "Fincheck",
    size: "small",
    text: "Personal finance app for expenses, income and investments.",
    stack: "React Native, React, NestJS",
    link: { label: "Code on GitHub", url: "https://github.com/engelzz/Fincheck" },
    colour: "#087f5b",
    screens: [
      { src: "images/apps/fincheck-home.jpg", bar: "#f8f9fa", ink: "#111" },
      { src: "images/apps/fincheck-login.jpg", bar: "#f8f9fa", ink: "#111" },
    ],
  },
  {
    name: "Waiter App",
    size: "small",
    text: "Waiters take orders on mobile and the kitchen sees them at once.",
    stack: "React Native, React, MongoDB",
    link: { label: "Code on GitHub", url: "https://github.com/engelzz/WaiterAPP" },
    colour: "#d73035",
    screens: [
      { src: "images/apps/waiter-home.jpg", bar: "#fafafa", ink: "#111" },
      { src: "images/apps/waiter-order.jpg", bar: "#fafafa", ink: "#111" },
    ],
  },
];
