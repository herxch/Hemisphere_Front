// Single source of truth for brand-level copy and identity.
// Swapping this file (plus assets and CSS tokens) re-skins the whole site.
export const SITE = {
  name: "Hemisphere Tire",
  shortName: "Hemisphere",
  legalName: "Sutong China Tire Resources",
  tagline: "Tires for the World",
  domain: "hemispheretires.com",
  trademarkSince: 2013,

  hero: {
    kicker: "PCR · UHP · SUV/CUV · Light Truck · Winter",
    titleLines: ["Hemisphere", "Tires for", "the World."],
    accentLineIndex: 2,
    subtitle:
      "The most popular passenger, ultra-high-performance, SUV/CUV, light truck and winter fitments — brought together under one brand of quality products that meets your price point.",
  },

  intro: {
    kicker: "Who We Are",
    title: "First-Class Technology Without the First-Class Price Tag",
    paragraph:
      "Hemisphere Tire brings the most popular PCR, UHP, SUV, CUV, LT and winter fitments together under a single brand of quality products. Built on the same assembly lines as some of the most respected names in the industry — without the overhead of a global brand.",
  },

  // Dealer / partnership value propositions
  valueProps: {
    kicker: "Why Partner With Us",
    title: "Built for Dealers",
    items: [
      {
        title: "Exclusive Territory",
        description:
          "Dealers receive protected, exclusive territories so you can grow the brand in your market without channel conflict.",
      },
      {
        title: "Real-Time Logistics",
        description:
          "Real-time delivery updates and container tracking keep you informed from the factory floor to your door.",
      },
      {
        title: "Sales & Marketing Support",
        description:
          "Dedicated sales and marketing support helps you move product, from point-of-sale materials to program design.",
      },
    ],
  },

  about: {
    kicker: "About Us",
    heroTitle: "Tires for the World",
    lead:
      "Hemisphere Tire customers enjoy a high-quality tire built with first-class technology — without the first-class price tag.",
    sections: [
      {
        title: "One Brand, Every Segment",
        body: "Hemisphere brings the most popular PCR, UHP, SUV, CUV, LT and winter fitments together under a single brand of quality products. Whatever the vehicle or the budget, there is a Hemisphere tire built for it.",
      },
      {
        title: "The Same Lines, Less Overhead",
        body: "Hemisphere tires are manufactured on the same assembly lines as some of the most established names in the industry. By removing all the overhead associated with a global brand, we deliver first-class technology at a price your customers will appreciate.",
      },
      {
        title: "A Partner to Our Dealers",
        body: "Dealers receive exclusive territories, real-time delivery updates, marketing support, sales support and container tracking — everything you need to build the brand in your market with confidence.",
      },
      {
        title: "A Trademark You Can Trust",
        body: "Hemisphere Tire has been a registered U.S. trademark since 2013, backed by the global sourcing network of Sutong China Tire Resources.",
      },
    ],
  },

  social: {
    facebook: "https://www.facebook.com/pages/Hemisphere-Tire/994287783947377",
    twitter: "https://twitter.com/HemisphereTire",
    youtube: "https://www.youtube.com/channel/UClXFgtCUtfTk1NEIM0h6AzA",
  },

  contact: {
    categories: ["Sales", "Warranty", "Product Information", "New Dealer Request"],
    blurb:
      "Questions about the line, a warranty claim, or interested in becoming a dealer? Send us a note and the Hemisphere team will get back to you.",
  },

  productsPage: {
    kicker: "The Line-Up",
    title: "Hemisphere Tires",
    intro:
      "A complete range of passenger, ultra-high-performance, SUV/CUV and light-truck fitments — engineered with silica-infused compounds and backed by our limited tread-life warranty.",
    groups: [{ id: "consumer", label: "Passenger & Light Truck" }],
  },
};
