export const blogPosts = [
  {
    slug: "how-to-send-an-auto-filter-rfq",
    title: "How to Send an Auto Filter RFQ",
    description: "A practical RFQ checklist for automotive filter importers.",
    sections: [
      "List OE numbers, supplier references, and expected annual demand.",
      "Share photos, dimensions, and current packaging if the OE number is uncertain.",
      "State trial order quantity, destination port, packing preference, and target timeline.",
      "Ask suppliers to confirm MOQ, sample terms, lead time, and FOB port before discussing price.",
    ],
  },
  {
    slug: "oil-filter-vs-fuel-filter-sourcing-guide",
    title: "Oil Filter vs Fuel Filter Sourcing Guide",
    description: "Key differences buyers should confirm before ordering filter lines.",
    sections: [
      "Oil filters focus on engine lubrication circuits and require clear gasket and thread confirmation.",
      "Fuel filters vary by gasoline or diesel system and often need application checks.",
      "Both categories benefit from OE matching, photo checks, and sample verification.",
    ],
  },
  {
    slug: "how-to-match-oe-numbers-for-automotive-filters",
    title: "How to Match OE Numbers for Automotive Filters",
    description: "A simple workflow for cross-reference matching.",
    sections: [
      "Start with OE references from catalogs, old packaging, or customer demand lists.",
      "Compare dimensions, media type, sealing position, and vehicle application.",
      "Use cross references as a guide, then confirm with sample or supplier data before purchase.",
    ],
  },
  {
    slug: "wiper-blade-types-for-aftermarket-distributors",
    title: "Wiper Blade Types for Aftermarket Distributors",
    description: "Flat, hybrid, conventional, and rear wiper blade sourcing notes.",
    sections: [
      "Flat blades are popular for modern passenger vehicles and e-commerce ranges.",
      "Hybrid blades add a covered frame appearance and can suit mid-range retail programs.",
      "Conventional and rear blades remain useful for broad, value-focused line cards.",
    ],
  },
  {
    slug: "neutral-packing-vs-custom-packing-auto-parts",
    title: "Neutral Packing vs Custom Packing for Auto Parts",
    description: "How to choose packing for trial orders and private label programs.",
    sections: [
      "Neutral packing is useful for trial orders, faster sampling, and early market tests.",
      "Custom packing can strengthen brand presence but requires artwork, lead time, and MOQ planning.",
      "Carton labels, stickers, and barcode support should be confirmed before production.",
    ],
  },
  {
    slug: "how-importers-can-start-with-mixed-sku-trial-orders",
    title: "How Importers Can Start With Mixed-SKU Trial Orders",
    description: "A low-risk way to validate demand before building a full line card.",
    sections: [
      "Pick fast-moving OE references and keep the first RFQ focused.",
      "Confirm carton planning because mixed SKUs need clear labels and packing records.",
      "Use samples and pre-shipment photos before scaling into repeat orders.",
    ],
  },
];

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
