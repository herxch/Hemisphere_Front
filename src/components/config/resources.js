// Resource-page content (Warranty, Tire IQ, Dealer Locator, Registration),
// transcribed from the original brand site.

export const WARRANTY = {
  kicker: "Owner Confidence",
  title: "Passenger Tire Limited Warranty",
  intro:
    "Every Hemisphere passenger and light-truck tire is backed by a limited tread-life warranty plus a materials-and-workmanship warranty for the life of the original tread. The warranty extends to the original purchaser and original vehicle, is valid in the United States and Canada, and lasts two years from the date of purchase.",
  table: {
    title: "Limited Tread-Life Warranty",
    headers: ["Tire", "Warranted Mileage"],
    note: "Tires that wear evenly but fail to deliver the warranted mileage are eligible for a pro-rate adjustment based on the remaining usable tread (measured to 2/32\").",
    rows: [
      ["AETHON HP", "60,000 miles"],
      ["AETHON 4X4 HP", "60,000 miles"],
      ["AETHON HT", "60,000 miles"],
      ["AETHON UHP", "50,000 miles"],
      ["AETHON UHP II", "50,000 miles"],
    ],
  },
  sections: [
    {
      title: "Materials & Workmanship",
      body: "Tires are warranted free from defects in workmanship and material for the life of the original tread, down to 2/32\". During the first 1/32\" of wear, a tire found defective is replaced with a comparable new Hemisphere tire (owner pays applicable taxes, mounting and balancing). Beyond that, a credit is applied toward a comparable new tire, proportional to the remaining usable tread.",
    },
    {
      title: "What Is Not Covered",
      body: "The warranty does not cover blemished or previously adjusted tires, road hazards, punctures, cuts, collision damage, damage from misalignment or wheel imbalance, improper application, or tires that have been altered.",
    },
    {
      title: "How to Make a Claim",
      body: "Present the tire to an authorized Hemisphere dealer along with your proof of purchase. Your dealer will inspect the tire and process any eligible adjustment.",
    },
  ],
};

// Hemisphere sells passenger/LT only — no separate commercial warranty.
export const COMMERCIAL_WARRANTY = null;

export const TIRE_IQ = {
  kicker: "Tire IQ",
  title: "Get to Know Your Tires",
  intro:
    "A little tire knowledge goes a long way toward safety, performance and getting the most life out of your investment. Here are the essentials every driver should know.",
  topics: [
    {
      title: "Tire Pressure",
      body: "Check your pressure monthly and before long trips, always when the tires are cold. Under-inflation causes heat build-up and can lead to catastrophic failure; over-inflation increases the risk of road-hazard damage. Always follow the vehicle manufacturer's recommended pressure.",
    },
    {
      title: "Tread Depth",
      body: "Tread depth directly impacts braking, cornering and handling. Replace your tires when the tread falls below 2/32\". A quick check: insert a penny into the tread with Lincoln's head upside down — if you can see the top of his head, it is time for new tires.",
    },
    {
      title: "Tire Age",
      body: "Tires are a complex combination of rubber, steel and chemicals that degrade over time. We recommend replacing tires that are more than ten years old, regardless of tread. Determine age from the last four digits of the DOT number, which indicate the week and year of production.",
    },
    {
      title: "TPMS",
      body: "Since 2008, passenger vehicles sold in the U.S. have been required to include a Tire Pressure Monitoring System. TPMS provides advance warning of low pressure through a dashboard indicator, but it cannot predict a sudden loss of pressure — regular manual checks are still essential.",
    },
    {
      title: "Slow Leaks",
      body: "A tire normally loses about 2 psi every 30 days. If you find yourself adding air more frequently, you likely have a slow leak that should be professionally inspected.",
    },
    {
      title: "Tire Rotation",
      body: "Regular rotation maximizes tread life and maintains even wear — and it is required to keep your warranty valid. Follow the pattern and frequency recommended by your vehicle manufacturer.",
    },
    {
      title: "Balancing & Alignment",
      body: "Have your tires balanced and your wheels aligned according to your manufacturer's recommendations. Watch for irregular wear, vibration, off-center steering or the vehicle pulling to one side.",
    },
    {
      title: "Tire Repairs",
      body: "A proper repair requires removing the tire from the wheel for a complete inside-and-out inspection. Repairs are limited to punctures no larger than ¼\" in the tread area only, using a combination patch-plug method.",
    },
    {
      title: "Used Tires",
      body: "We do not recommend the purchase of used tires. There is no way to verify the service history of a used tire, and internal damage or improper prior repairs may go undetected — creating an unreasonable safety risk.",
    },
    {
      title: "Spare Tire Care",
      body: "Check your spare's pressure every 30 days along with your regular tires so it is ready when you need it most — this applies to both temporary and full-size spares.",
    },
  ],
};

export const DEALER = {
  kicker: "Find a Dealer",
  title: "Dealer Locator",
  intro:
    "Hemisphere tires are sold through a network of authorized independent dealers across the United States and Canada. Contact us with your location and we'll connect you with the nearest dealer carrying the Hemisphere line.",
  becomeDealer:
    "Interested in carrying Hemisphere? Dealers enjoy exclusive territory, real-time delivery updates, marketing support, sales support and container tracking. Reach out through our contact page to start the conversation.",
};

export const REGISTRATION = {
  kicker: "Protect Your Investment",
  title: "Tire Registration",
  intro:
    "Registering your new Hemisphere tires helps us reach you quickly in the unlikely event of a safety recall. Registration takes just a few minutes and is strongly recommended for every set.",
  url: "https://register.cimstireregistration.com/index.cfm?id=sutong",
  steps: [
    "Locate the DOT number on the sidewall of each tire (the string that begins with \"DOT\").",
    "Have your purchase date and dealer information handy.",
    "Complete the secure registration form with your tire identification numbers.",
  ],
};
