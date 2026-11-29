// Glamorris Gems — shop settings and product list.
// This is the only file you need to edit to add earrings or change prices.

const SHOP = {
  singlePrice: 7,   // price of one pair of earrings, in dollars
  bundleSize: 3,    // how many pairs make a bundle
  bundlePrice: 18,  // price of one bundle, in dollars
  freeShippingOver: 20, // orders over this many dollars ship free
  orderEmail: "glamorris97@yahoo.com", // where order notices go (not shown on the site)
  checkoutReady: false // change to true once online payment is set up
};

// Add one entry per pair of earrings. Example of the format:
// { id: "short-name-with-dashes", name: "Design Name", image: "images/file-name.jpg", alt: "What the photo shows" }
// Earring photos go in the images folder.
const PRODUCTS = [
  { id: "peppermint-swirl", name: "Peppermint Swirl", image: "images/peppermint-swirl.jpg", alt: "Red and white swirl bead earrings with black and clear crystal accents" },
  { id: "green-stone-silver-leaf", name: "Green Stone & Silver Leaf", image: "images/green-stone-silver-leaf.jpg", alt: "Round green stone earrings with a silver leaf charm" },
  { id: "flower-cluster", name: "Flower Cluster", image: "images/flower-cluster.jpg", alt: "Coral and purple flower earrings with green leaves and a white bead" },
  { id: "red-crystal-swing", name: "Red Crystal Swing", image: "images/red-crystal-swing.jpg", alt: "Red crystal and bead earrings hanging from curved silver tubes" },
  { id: "rainbow-bicone-hoops", name: "Rainbow Bicone Hoops", image: "images/rainbow-bicone-hoops.jpg", alt: "Silver hoop earrings with multicolor bicone beads" },
  { id: "green-crystal-black-chain", name: "Green Crystal & Black Chain", image: "images/green-crystal-black-chain.jpg", alt: "Green and clear crystal earrings hanging from black chain" },
  { id: "autumn-maple-leaf", name: "Autumn Maple Leaf", image: "images/autumn-maple-leaf.jpg", alt: "Brown bead earrings with silver maple leaf charms" },
  { id: "silver-branch", name: "Silver Branch", image: "images/silver-branch.jpg", alt: "Silver branch earrings with a soft green bead" },
  { id: "aqua-silver-drop", name: "Aqua & Silver Drop", image: "images/aqua-silver-drop.jpg", alt: "Pale aqua bead earrings with a silver square and long silver tubes" }
];
