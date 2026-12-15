const recipes = [
  {
    "id": "cookie-butter",
    "name": "Cookie Butter",
    "tagline": "Prescribed for acute cookie cravings.",
    "status": "approved",
    "kind": "syrup",
    "ingredients": [
      {
        "qty": 0.5,
        "label": "cup brown sugar"
      },
      {
        "qty": 0.5,
        "label": "cup cane sugar"
      },
      {
        "qty": 1,
        "label": "cup water"
      },
      {
        "qty": 0.5,
        "label": "cup Biscoff cookie butter"
      },
      {
        "qty": 2,
        "label": "tablespoons vanilla extract"
      },
      {
        "label": "Pinch of salt"
      }
    ],
    "steps": [
      "Combine water and both sugars in a saucepan over medium heat; stir until dissolved.",
      "Whisk in Biscoff until smooth.",
      "Remove from heat and stir in vanilla and salt.",
      "Cool and transfer to a clean airtight container."
    ],
    "storage": "Refrigerate for up to 1 week. Shake well before using.\nStart with 1–2 tablespoons per coffee or latte. Discard if spoilage develops.",
    "pearls": [],
    "flavor": "Biscoff speculoos caramelized spiced cookie"
  },
  {
    "id": "iced-biscoff-latte",
    "name": "Iced Biscoff Latte",
    "kind": "drink",
    "parent": "cookie-butter",
    "tags": [
      "Latte",
      "Iced"
    ],
    "status": "pending"
  },
  {
    "id": "cookie-butter-mocha",
    "name": "Cookie Butter Mocha",
    "kind": "drink",
    "parent": "cookie-butter",
    "tags": [
      "Mocha",
      "Hot"
    ],
    "status": "pending"
  },
  {
    "id": "biscoff-cold-brew",
    "name": "Biscoff Cold Brew",
    "kind": "drink",
    "parent": "cookie-butter",
    "tags": [
      "Cold brew",
      "Iced"
    ],
    "status": "pending"
  },
  {
    "id": "cookie-butter-chai",
    "name": "Cookie Butter Chai",
    "kind": "drink",
    "parent": "cookie-butter",
    "tags": [
      "Chai",
      "Iced",
      "No added coffee"
    ],
    "status": "pending"
  },
  {
    "id": "brown-sugar-cinnamon",
    "name": "Brown Sugar Cinnamon",
    "tagline": "Providing arch support for your morning routine.",
    "status": "approved",
    "kind": "syrup",
    "ingredients": [
      {
        "qty": 1,
        "label": "cup brown sugar"
      },
      {
        "qty": 1,
        "label": "cup water"
      },
      {
        "qty": 1,
        "max": 2,
        "label": "teaspoons ground cinnamon"
      },
      {
        "qty": 1,
        "label": "teaspoon vanilla extract (suggested)"
      }
    ],
    "steps": [
      "Combine sugar, water and cinnamon over medium heat.",
      "Stir until dissolved, then gently simmer for 5 minutes.",
      "Remove from heat and add vanilla.",
      "Cool and transfer to a clean airtight container."
    ],
    "storage": "Refrigerate for up to 2 weeks. Shake well. Original cinnamon and vanilla amounts were uncertain; start with {3.unit} of each.\nStart with 1–2 tablespoons per coffee or latte. Discard if spoilage develops.",
    "pearls": [],
    "flavor": "warm spice cinnamon caramel"
  },
  {
    "id": "brown-sugar-shaken-espresso",
    "name": "Brown Sugar Shaken Espresso",
    "tagline": "Clinically proven to improve my mornings. Sample size: 1.",
    "status": "approved",
    "kind": "drink",
    "ingredients": [
      {
        "qty": 2,
        "label": "shots espresso"
      },
      {
        "qty": 1,
        "max": 2,
        "label": "tbsp syrup"
      },
      {
        "label": "Ice"
      },
      {
        "qty": 0.5,
        "label": "cup oat milk"
      }
    ],
    "steps": [
      "Shake {0}, {1} and ice; pour over ice and top with {3}."
    ],
    "signature": true,
    "standing": true,
    "parent": "brown-sugar-cinnamon",
    "tags": [
      "Shaken espresso",
      "Iced"
    ]
  },
  {
    "id": "classic-cinnamon-roll-latte",
    "name": "Classic Cinnamon Roll Latte",
    "kind": "drink",
    "parent": "brown-sugar-cinnamon",
    "tags": [
      "Latte",
      "Iced",
      "Hot"
    ],
    "status": "pending"
  },
  {
    "id": "brown-sugar-cold-brew",
    "name": "Brown Sugar Cold Brew",
    "kind": "drink",
    "parent": "brown-sugar-cinnamon",
    "tags": [
      "Cold brew",
      "Iced"
    ],
    "status": "pending"
  },
  {
    "id": "brown-sugar-matcha",
    "name": "Brown Sugar Matcha",
    "kind": "drink",
    "parent": "brown-sugar-cinnamon",
    "tags": [
      "Matcha",
      "Iced",
      "No added coffee"
    ],
    "status": "pending"
  },
  {
    "id": "frosted-cinnamon-roll-latte",
    "name": "Frosted Cinnamon Roll Latte",
    "kind": "drink",
    "parent": "brown-sugar-cinnamon",
    "tags": [
      "Latte",
      "Cold foam",
      "Iced"
    ],
    "status": "pending"
  },
  {
    "id": "sugar-cookie",
    "name": "Sugar Cookie",
    "tagline": "Side effects may include holiday nostalgia.",
    "status": "approved",
    "kind": "syrup",
    "ingredients": [
      {
        "qty": 1,
        "label": "cup cane sugar"
      },
      {
        "qty": 1,
        "label": "cup water"
      },
      {
        "qty": 2,
        "label": "teaspoons vanilla extract"
      },
      {
        "qty": 0.5,
        "label": "teaspoon almond extract"
      },
      {
        "qty": 0.5,
        "label": "teaspoon butter extract"
      },
      {
        "label": "Pinch of salt"
      }
    ],
    "steps": [
      "Combine cane sugar and water in a saucepan.",
      "Stir until dissolved and gently simmer for 5 minutes.",
      "Remove from heat and stir in extracts and salt.",
      "Cool and transfer to a clean airtight container."
    ],
    "storage": "Refrigerate for up to 2 weeks.\nStart with 1–2 tablespoons per coffee or latte. Discard if spoilage develops.",
    "pearls": [],
    "flavor": "vanilla almond buttery holiday",
    "season": "Winter / Christmas"
  },
  {
    "id": "iced-sugar-cookie-latte",
    "name": "Iced Sugar Cookie Latte",
    "kind": "drink",
    "parent": "sugar-cookie",
    "season": "Winter / Christmas",
    "tags": [
      "Latte",
      "Iced"
    ],
    "status": "pending"
  },
  {
    "id": "sugar-cookie-white-mocha",
    "name": "Sugar Cookie White Mocha",
    "kind": "drink",
    "parent": "sugar-cookie",
    "season": "Winter / Christmas",
    "tags": [
      "Mocha",
      "Hot"
    ],
    "status": "pending"
  },
  {
    "id": "sugar-cookie-cold-foam-cold-brew",
    "name": "Sugar Cookie Cold Foam Cold Brew",
    "kind": "drink",
    "parent": "sugar-cookie",
    "season": "Winter / Christmas",
    "tags": [
      "Cold brew",
      "Cold foam",
      "Iced"
    ],
    "status": "pending"
  },
  {
    "id": "sugar-cookie-steamer",
    "name": "Sugar Cookie Steamer",
    "kind": "drink",
    "parent": "sugar-cookie",
    "season": "Winter / Christmas",
    "tags": [
      "Steamer",
      "Hot",
      "No added coffee",
      "Caffeine-free"
    ],
    "status": "pending"
  },
  {
    "id": "chocolate-hazelnut",
    "name": "Chocolate Hazelnut",
    "kind": "syrup",
    "status": "trial"
  },
  {
    "id": "iced-chocolate-hazelnut-latte",
    "name": "Iced Chocolate Hazelnut Latte",
    "kind": "drink",
    "parent": "chocolate-hazelnut",
    "tags": [
      "Latte",
      "Iced"
    ],
    "status": "trial"
  },
  {
    "id": "salted-caramel-hazelnut-mocha",
    "name": "Salted Caramel Hazelnut Mocha",
    "kind": "drink",
    "parent": "chocolate-hazelnut",
    "tags": [
      "Mocha",
      "Iced",
      "Hot"
    ],
    "status": "trial"
  },
  {
    "id": "chocolate-hazelnut-cold-foam-cold-brew",
    "name": "Chocolate Hazelnut Cold Foam Cold Brew",
    "kind": "drink",
    "parent": "chocolate-hazelnut",
    "tags": [
      "Cold brew",
      "Cold foam",
      "Iced"
    ],
    "status": "trial"
  },
  {
    "id": "chocolate-hazelnut-hot-chocolate",
    "name": "Chocolate Hazelnut Hot Chocolate",
    "kind": "drink",
    "parent": "chocolate-hazelnut",
    "tags": [
      "Hot chocolate",
      "Hot",
      "No added coffee"
    ],
    "status": "trial"
  },
  {
    "id": "banana-bread",
    "name": "Banana Bread",
    "tagline": "Conservative management of overripe bananas.",
    "status": "approved",
    "kind": "syrup",
    "ingredients": [
      {
        "qty": 2,
        "label": "ripe bananas, sliced"
      },
      {
        "qty": 0.75,
        "label": "cup brown sugar"
      },
      {
        "qty": 0.25,
        "label": "cup cane sugar"
      },
      {
        "qty": 1,
        "label": "cup water"
      },
      {
        "qty": 0.5,
        "label": "teaspoon ground cinnamon"
      },
      {
        "qty": 0.125,
        "label": "teaspoon ground nutmeg"
      },
      {
        "qty": 2,
        "label": "teaspoons vanilla extract"
      },
      {
        "qty": 0.25,
        "label": "teaspoon butter extract"
      },
      {
        "label": "Pinch of salt"
      }
    ],
    "steps": [
      "Combine bananas, sugars, water, cinnamon, and nutmeg in a saucepan.",
      "Gently simmer for 10 minutes.",
      "Remove from heat and steep for 20 minutes.",
      "Strain through a fine-mesh sieve without pressing excessive banana pulp through the sieve.",
      "Stir in vanilla extract, butter extract, and salt.",
      "Cool promptly and transfer to a clean, airtight container.",
      "Refrigerate and shake before using."
    ],
    "storage": "Refrigerate for up to 3–4 days as a conservative, unvalidated storage estimate. Freeze extra portions if needed.\n\nRecommended starting dosage: 1–2 tablespoons per beverage.",
    "pearls": [
      "Use very ripe bananas for maximum flavor.",
      "Avoid excessive pulp to maintain a pourable consistency.",
      "Pairs particularly well with espresso, oat milk, vanilla, and cinnamon."
    ],
    "flavor": "fruity spiced bakery"
  },
  {
    "id": "banana-bread-latte",
    "name": "Banana Bread Latte",
    "kind": "drink",
    "parent": "banana-bread",
    "tags": [
      "Latte",
      "Iced",
      "Hot"
    ],
    "status": "trial"
  },
  {
    "id": "bananas-foster-shaken-espresso",
    "name": "Bananas Foster Shaken Espresso",
    "kind": "drink",
    "parent": "banana-bread",
    "tags": [
      "Shaken espresso",
      "Iced"
    ],
    "status": "trial"
  },
  {
    "id": "banana-bread-matcha",
    "name": "Banana Bread Matcha",
    "kind": "drink",
    "parent": "banana-bread",
    "tags": [
      "Matcha",
      "Iced",
      "No added coffee"
    ],
    "status": "trial"
  },
  {
    "id": "banana-bread-cold-brew",
    "name": "Banana Bread Cold Brew",
    "kind": "drink",
    "parent": "banana-bread",
    "tags": [
      "Cold brew",
      "Cold foam",
      "Iced"
    ],
    "status": "trial"
  },
  {
    "id": "peppermint-mocha",
    "name": "Peppermint Mocha",
    "kind": "syrup",
    "season": "Winter / Christmas",
    "status": "trial"
  },
  {
    "id": "peppermint-mocha-latte",
    "name": "Peppermint Mocha Latte",
    "kind": "drink",
    "parent": "peppermint-mocha",
    "season": "Winter / Christmas",
    "tags": [
      "Latte",
      "Mocha",
      "Hot",
      "Iced"
    ],
    "status": "trial"
  },
  {
    "id": "peppermint-cold-foam-cold-brew",
    "name": "Peppermint Cold Foam Cold Brew",
    "kind": "drink",
    "parent": "peppermint-mocha",
    "season": "Winter / Christmas",
    "tags": [
      "Cold brew",
      "Cold foam",
      "Iced"
    ],
    "status": "trial"
  },
  {
    "id": "peppermint-hot-chocolate",
    "name": "Peppermint Hot Chocolate",
    "kind": "drink",
    "parent": "peppermint-mocha",
    "season": "Winter / Christmas",
    "tags": [
      "Hot chocolate",
      "Hot",
      "No added coffee"
    ],
    "status": "trial"
  },
  {
    "id": "peppermint-white-mocha",
    "name": "Peppermint White Mocha",
    "kind": "drink",
    "parent": "peppermint-mocha",
    "season": "Winter / Christmas",
    "tags": [
      "Mocha",
      "Iced",
      "Hot"
    ],
    "status": "trial"
  },
  {
    "id": "salted-honey-cinnamon-shaken-espresso",
    "name": "Salted Honey Cinnamon Shaken Espresso",
    "kind": "off",
    "group": "Café Classics",
    "tags": [
      "Shaken espresso",
      "Iced"
    ],
    "status": "trial"
  },
  {
    "id": "spanish-latte",
    "name": "Spanish Latte",
    "kind": "off",
    "group": "Café Classics",
    "tags": [
      "Latte",
      "Iced"
    ],
    "status": "trial"
  },
  {
    "id": "maple-sea-salt-latte",
    "name": "Maple Sea Salt Latte",
    "kind": "off",
    "group": "Café Classics",
    "tags": [
      "Latte",
      "Iced",
      "Hot"
    ],
    "status": "trial"
  },
  {
    "id": "freddo-cappuccino",
    "name": "Freddo Cappuccino",
    "kind": "off",
    "group": "Café Classics",
    "tags": [
      "Cappuccino",
      "Iced"
    ],
    "status": "trial"
  },
  {
    "id": "tiramisu-latte",
    "name": "Tiramisu Latte",
    "kind": "off",
    "group": "Dessert Therapy",
    "tags": [
      "Latte",
      "Cold foam",
      "Iced"
    ],
    "status": "trial"
  },
  {
    "id": "nutella-latte",
    "name": "Nutella Latte",
    "kind": "off",
    "group": "Dessert Therapy",
    "tags": [
      "Latte",
      "Iced"
    ],
    "status": "trial"
  },
  {
    "id": "peanut-butter-cup-mocha",
    "name": "Peanut Butter Cup Mocha",
    "kind": "off",
    "group": "Dessert Therapy",
    "tags": [
      "Mocha",
      "Iced",
      "Hot"
    ],
    "status": "trial"
  },
  {
    "id": "brown-butter-maple-latte",
    "name": "Brown Butter Maple Latte",
    "kind": "off",
    "group": "Dessert Therapy",
    "tags": [
      "Latte",
      "Hot"
    ],
    "status": "trial"
  },
  {
    "id": "banana-cream-latte",
    "name": "Banana Cream Latte",
    "kind": "off",
    "group": "Alternative Treatment Protocols",
    "tags": [
      "Latte",
      "Iced"
    ],
    "status": "trial"
  },
  {
    "id": "dalgona-coffee",
    "name": "Dalgona Coffee",
    "kind": "off",
    "group": "Alternative Treatment Protocols",
    "tags": [
      "Iced"
    ],
    "status": "trial"
  },
  {
    "id": "hot-honey-mocha",
    "name": "Hot Honey Mocha",
    "kind": "off",
    "group": "Alternative Treatment Protocols",
    "tags": [
      "Mocha",
      "Hot"
    ],
    "status": "trial"
  },
  {
    "id": "salted-caramel",
    "name": "Salted Caramel",
    "status": "development"
  },
  {
    "id": "vanilla-bean",
    "name": "Vanilla Bean",
    "status": "development"
  },
  {
    "id": "french-toast",
    "name": "French Toast",
    "status": "development"
  },
  {
    "id": "toasted-marshmallow",
    "name": "Toasted Marshmallow",
    "status": "development"
  },
  {
    "id": "roasted-pistachio",
    "name": "Roasted Pistachio",
    "status": "development"
  },
  {
    "id": "butter-pecan",
    "name": "Butter Pecan",
    "status": "development"
  }
];
