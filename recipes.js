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
    "tagline": "Your recommended daily dose of cookies.",
    "status": "pending",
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
        "qty": 0.75,
        "label": "cup milk"
      },
      {
        "label": "Ice"
      },
      {
        "label": "Crushed Biscoff"
      }
    ],
    "steps": [
      "Stir espresso and syrup together, then add milk and ice. Top with crushed Biscoff."
    ],
    "parent": "cookie-butter",
    "tags": [
      "Latte",
      "Iced"
    ]
  },
  {
    "id": "cookie-butter-mocha",
    "name": "Cookie Butter Mocha",
    "tagline": "Combination therapy. No prior authorization required.",
    "status": "pending",
    "kind": "drink",
    "ingredients": [
      {
        "qty": 2,
        "label": "shots espresso"
      },
      {
        "qty": 1,
        "label": "tbsp syrup"
      },
      {
        "qty": 1,
        "label": "tbsp chocolate sauce"
      },
      {
        "qty": 0.75,
        "label": "cup steamed milk"
      }
    ],
    "steps": [
      "Stir the espresso, syrup and chocolate sauce together. Add steamed milk."
    ],
    "parent": "cookie-butter",
    "tags": [
      "Mocha",
      "Hot"
    ]
  },
  {
    "id": "biscoff-cold-brew",
    "name": "Biscoff Cold Brew",
    "tagline": "For those long days on your feet.",
    "status": "pending",
    "kind": "drink",
    "ingredients": [
      {
        "qty": 0.75,
        "label": "cup cold brew"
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
        "label": "A splash of cream"
      }
    ],
    "steps": [
      "Stir syrup into cold brew, pour over ice and add a splash of cream."
    ],
    "parent": "cookie-butter",
    "tags": [
      "Cold brew",
      "Iced"
    ]
  },
  {
    "id": "cookie-butter-chai",
    "name": "Cookie Butter Chai",
    "tagline": "An alternative treatment when coffee isn't indicated.",
    "status": "pending",
    "kind": "drink",
    "ingredients": [
      {
        "qty": 0.5,
        "label": "cup chai concentrate"
      },
      {
        "qty": 0.5,
        "label": "cup milk"
      },
      {
        "qty": 1,
        "label": "tbsp syrup"
      },
      {
        "label": "Ice"
      }
    ],
    "steps": [
      "Combine chai concentrate, milk and syrup over ice."
    ],
    "parent": "cookie-butter",
    "tags": [
      "Chai",
      "Iced",
      "No added coffee"
    ]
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
    "storage": "Refrigerate for up to 2 weeks. Shake well. Original cinnamon and vanilla amounts were uncertain; start with 1 teaspoon of each.\nStart with 1–2 tablespoons per coffee or latte. Discard if spoilage develops.",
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
    "tagline": "Pairs well with plantar fascia stretches.",
    "status": "pending",
    "kind": "drink",
    "ingredients": [
      {
        "qty": 2,
        "label": "shots espresso"
      },
      {
        "qty": 1,
        "max": 2,
        "label": "tablespoons Brown Sugar Cinnamon syrup"
      },
      {
        "qty": 0.75,
        "label": "cup milk"
      },
      {
        "label": "Ground cinnamon for topping"
      },
      {
        "label": "Ice (optional)"
      }
    ],
    "steps": [
      "Stir the Brown Sugar Cinnamon syrup into the espresso.",
      "Add steamed milk for a hot latte or cold milk and ice for an iced latte.",
      "Finish with a light dusting of cinnamon."
    ],
    "parent": "brown-sugar-cinnamon",
    "tags": [
      "Latte",
      "Iced",
      "Hot"
    ]
  },
  {
    "id": "brown-sugar-cold-brew",
    "name": "Brown Sugar Cold Brew",
    "tagline": "For mornings requiring a higher level of intervention.",
    "status": "pending",
    "kind": "drink",
    "ingredients": [
      {
        "qty": 0.75,
        "label": "cup cold brew"
      },
      {
        "qty": 1,
        "label": "tbsp syrup"
      },
      {
        "label": "Ice"
      },
      {
        "qty": 0.25,
        "label": "cup milk or cream"
      }
    ],
    "steps": [
      "Stir syrup into cold brew and pour over ice. Add milk or cream."
    ],
    "parent": "brown-sugar-cinnamon",
    "tags": [
      "Cold brew",
      "Iced"
    ]
  },
  {
    "id": "brown-sugar-matcha",
    "name": "Brown Sugar Matcha",
    "tagline": "An alternative therapy for espresso intolerance.",
    "status": "pending",
    "kind": "drink",
    "ingredients": [
      {
        "qty": 1,
        "label": "tsp matcha"
      },
      {
        "qty": 0.25,
        "label": "cup warm water"
      },
      {
        "qty": 1,
        "label": "tbsp syrup"
      },
      {
        "qty": 0.75,
        "label": "cup milk"
      },
      {
        "label": "Ice"
      }
    ],
    "steps": [
      "Whisk {0} with {1}; add {2}, {3} and ice."
    ],
    "parent": "brown-sugar-cinnamon",
    "tags": [
      "Matcha",
      "Iced",
      "No added coffee"
    ]
  },
  {
    "id": "frosted-cinnamon-roll-latte",
    "name": "Frosted Cinnamon Roll Latte",
    "tagline": "Adjunctive frosting therapy.",
    "status": "pending",
    "kind": "drink",
    "ingredients": [
      {
        "qty": 2,
        "label": "shots espresso"
      },
      {
        "qty": 2,
        "label": "tablespoons Brown Sugar Cinnamon syrup"
      },
      {
        "qty": 0.75,
        "label": "cup milk"
      },
      {
        "label": "Ice"
      },
      {
        "qty": 2,
        "label": "tablespoons heavy whipping cream"
      },
      {
        "qty": 2,
        "label": "tablespoons milk"
      },
      {
        "qty": 1,
        "label": "tablespoon homemade Sugar Cookie syrup"
      },
      {
        "qty": 0.25,
        "label": "teaspoon vanilla extract"
      }
    ],
    "steps": [
      "Stir the Brown Sugar Cinnamon syrup into the espresso.",
      "Fill a glass with ice and milk.",
      "Pour the espresso mixture over the milk.",
      "Froth the cold foam ingredients together until thick and creamy.",
      "Pour the cold foam over the latte.",
      "Finish with a light dusting of cinnamon."
    ],
    "section": [
      4,
      "Sugar Cookie Frosting Cold Foam"
    ],
    "pearls": [
      "If you don't have the homemade Sugar Cookie syrup, substitute vanilla syrup. The Sugar Cookie syrup provides a more bakery-inspired frosting flavor."
    ],
    "parent": "brown-sugar-cinnamon",
    "tags": [
      "Latte",
      "Cold foam",
      "Iced"
    ]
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
    "tagline": "A little sugar for your sole.",
    "status": "pending",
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
        "qty": 0.75,
        "label": "cup almond milk"
      },
      {
        "label": "Ice"
      },
      {
        "label": "Sprinkles (optional)"
      }
    ],
    "steps": [
      "Combine espresso and syrup, then add almond milk and ice. Add sprinkles if desired."
    ],
    "parent": "sugar-cookie",
    "season": "Winter / Christmas",
    "tags": [
      "Latte",
      "Iced"
    ]
  },
  {
    "id": "sugar-cookie-white-mocha",
    "name": "Sugar Cookie White Mocha",
    "tagline": "Sweeter than a perfectly healed incision.",
    "status": "pending",
    "kind": "drink",
    "ingredients": [
      {
        "qty": 2,
        "label": "shots espresso"
      },
      {
        "qty": 1,
        "label": "tbsp syrup"
      },
      {
        "qty": 1,
        "label": "tbsp white chocolate sauce"
      },
      {
        "qty": 0.75,
        "label": "cup steamed milk"
      }
    ],
    "steps": [
      "Mix espresso with syrup and white chocolate sauce. Add steamed milk."
    ],
    "parent": "sugar-cookie",
    "season": "Winter / Christmas",
    "tags": [
      "Mocha",
      "Hot"
    ]
  },
  {
    "id": "sugar-cookie-cold-foam-cold-brew",
    "name": "Sugar Cookie Cold Foam Cold Brew",
    "tagline": "Adequate soft tissue coverage is essential.",
    "status": "pending",
    "kind": "drink",
    "ingredients": [
      {
        "qty": 0.75,
        "label": "cup cold brew"
      },
      {
        "label": "Ice"
      },
      {
        "qty": 2,
        "label": "tbsp heavy cream"
      },
      {
        "qty": 2,
        "label": "tbsp milk"
      },
      {
        "qty": 1,
        "label": "tbsp syrup"
      }
    ],
    "steps": [
      "Pour {0} over ice; froth {2}, {3} and {4}, then pour on top."
    ],
    "parent": "sugar-cookie",
    "season": "Winter / Christmas",
    "tags": [
      "Cold brew",
      "Cold foam",
      "Iced"
    ]
  },
  {
    "id": "sugar-cookie-steamer",
    "name": "Sugar Cookie Steamer",
    "tagline": "Caffeine-free. Weight-bearing as tolerated.",
    "status": "pending",
    "kind": "drink",
    "ingredients": [
      {
        "qty": 1,
        "label": "cup milk"
      },
      {
        "qty": 1,
        "max": 2,
        "label": "tbsp syrup"
      },
      {
        "label": "Sprinkles"
      }
    ],
    "steps": [
      "Warm {0} with {1}; froth and top with sprinkles for a caffeine-free treat."
    ],
    "parent": "sugar-cookie",
    "season": "Winter / Christmas",
    "tags": [
      "Steamer",
      "Hot",
      "No added coffee",
      "Caffeine-free"
    ]
  },
  {
    "id": "chocolate-hazelnut",
    "name": "Chocolate Hazelnut",
    "tagline": "Still in clinical trials. Weight-bearing status pending.",
    "status": "trial",
    "kind": "syrup",
    "ingredients": [
      {
        "qty": 0.75,
        "label": "cup cane sugar"
      },
      {
        "qty": 0.25,
        "label": "cup brown sugar"
      },
      {
        "qty": 1,
        "label": "cup water"
      },
      {
        "qty": 3,
        "label": "tablespoons unsweetened cocoa powder (preferably Dutch-process)"
      },
      {
        "qty": 0.5,
        "max": 1,
        "label": "teaspoon hazelnut extract"
      },
      {
        "qty": 1,
        "label": "teaspoon vanilla extract"
      },
      {
        "qty": 0.125,
        "label": "teaspoon salt"
      }
    ],
    "steps": [
      "Combine both sugars and cocoa powder in a saucepan.",
      "Gradually whisk in the water until smooth.",
      "Bring to a gentle simmer over medium heat.",
      "Simmer for 5 minutes, stirring frequently.",
      "Remove from heat and add the hazelnut extract, vanilla extract, and salt.",
      "Allow to cool before transferring to a clean, airtight bottle."
    ],
    "storage": "Refrigerate for up to 1 week as a conservative estimate. Shake well before using.",
    "pearls": [
      "Start with ½ teaspoon hazelnut extract and adjust to taste. Dutch-process cocoa powder is recommended for a smoother, richer chocolate flavor."
    ],
    "flavor": "Nutella inspired chocolate nutty"
  },
  {
    "id": "iced-chocolate-hazelnut-latte",
    "name": "Iced Chocolate Hazelnut Latte",
    "tagline": "Investigational treatment for Nutella deficiency.",
    "status": "trial",
    "kind": "drink",
    "ingredients": [
      {
        "qty": 2,
        "label": "shots espresso"
      },
      {
        "qty": 2,
        "label": "tablespoons chocolate hazelnut syrup"
      },
      {
        "qty": 0.75,
        "label": "cup milk"
      },
      {
        "label": "Ice"
      },
      {
        "label": "Chocolate drizzle (optional)"
      }
    ],
    "steps": [
      "Combine espresso and syrup before adding milk and ice."
    ],
    "parent": "chocolate-hazelnut",
    "tags": [
      "Latte",
      "Iced"
    ]
  },
  {
    "id": "salted-caramel-hazelnut-mocha",
    "name": "Salted Caramel Hazelnut Mocha",
    "tagline": "A controlled study in having no self-control.",
    "status": "trial",
    "kind": "drink",
    "ingredients": [
      {
        "qty": 2,
        "label": "shots espresso"
      },
      {
        "qty": 1.5,
        "label": "tablespoons chocolate hazelnut syrup"
      },
      {
        "qty": 1,
        "label": "tablespoon caramel sauce"
      },
      {
        "qty": 0.75,
        "label": "cup milk"
      },
      {
        "label": "Pinch of sea salt"
      }
    ],
    "steps": [
      "Combine the espresso, syrup, caramel, and salt. Add milk and serve hot or iced."
    ],
    "parent": "chocolate-hazelnut",
    "tags": [
      "Mocha",
      "Iced",
      "Hot"
    ]
  },
  {
    "id": "chocolate-hazelnut-cold-foam-cold-brew",
    "name": "Chocolate Hazelnut Cold Foam Cold Brew",
    "tagline": "Excellent foam coverage. No graft required.",
    "status": "trial",
    "kind": "drink",
    "ingredients": [
      {
        "qty": 1,
        "label": "cup cold brew"
      },
      {
        "qty": 2,
        "label": "tablespoons heavy cream"
      },
      {
        "qty": 2,
        "label": "tablespoons milk"
      },
      {
        "qty": 1,
        "label": "tablespoon chocolate hazelnut syrup"
      },
      {
        "label": "Ice"
      }
    ],
    "steps": [
      "Froth the cream, milk, and syrup together. Pour over iced cold brew."
    ],
    "parent": "chocolate-hazelnut",
    "tags": [
      "Cold brew",
      "Cold foam",
      "Iced"
    ]
  },
  {
    "id": "chocolate-hazelnut-hot-chocolate",
    "name": "Chocolate Hazelnut Hot Chocolate",
    "tagline": "Conservative management of cold feet.",
    "status": "trial",
    "kind": "drink",
    "ingredients": [
      {
        "qty": 1,
        "label": "cup milk"
      },
      {
        "qty": 2,
        "max": 3,
        "label": "tablespoons chocolate hazelnut syrup"
      },
      {
        "label": "Whipped cream (optional)"
      }
    ],
    "steps": [
      "Warm the milk and whisk in the syrup. Top with whipped cream."
    ],
    "parent": "chocolate-hazelnut",
    "tags": [
      "Hot chocolate",
      "Hot",
      "No added coffee"
    ]
  },
  {
    "id": "banana-bread",
    "name": "Banana Bread",
    "tagline": "Conservative management of overripe bananas.",
    "status": "flavor",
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
    "tagline": "Indicated for acute breakfast deprivation.",
    "status": "trial",
    "kind": "drink",
    "ingredients": [
      {
        "qty": 2,
        "label": "shots espresso"
      },
      {
        "qty": 2,
        "label": "tablespoons Banana Bread syrup"
      },
      {
        "qty": 0.75,
        "label": "cup milk"
      },
      {
        "label": "Cinnamon for topping"
      },
      {
        "label": "Ice, optional"
      }
    ],
    "steps": [
      "Combine espresso and syrup.",
      "Add steamed milk for a hot latte or cold milk and ice for an iced latte.",
      "Finish with a light dusting of cinnamon."
    ],
    "parent": "banana-bread",
    "tags": [
      "Latte",
      "Iced",
      "Hot"
    ]
  },
  {
    "id": "bananas-foster-shaken-espresso",
    "name": "Bananas Foster Shaken Espresso",
    "tagline": "Improving morning mobility through caramelized intervention.",
    "status": "trial",
    "kind": "drink",
    "ingredients": [
      {
        "qty": 2,
        "label": "shots espresso"
      },
      {
        "qty": 1.5,
        "label": "tablespoons Banana Bread syrup"
      },
      {
        "qty": 1,
        "label": "teaspoon brown sugar"
      },
      {
        "qty": 0.5,
        "label": "cup oat milk"
      },
      {
        "label": "Pinch of cinnamon"
      },
      {
        "label": "Ice"
      }
    ],
    "steps": [
      "Dissolve brown sugar and syrup in the espresso.",
      "Allow espresso to cool slightly.",
      "Shake with ice and cinnamon in a suitable shaker.",
      "Pour into a glass and top with oat milk."
    ],
    "parent": "banana-bread",
    "tags": [
      "Shaken espresso",
      "Iced"
    ]
  },
  {
    "id": "banana-bread-matcha",
    "name": "Banana Bread Matcha",
    "tagline": "Alternative therapy when espresso isn't indicated.",
    "status": "trial",
    "kind": "drink",
    "ingredients": [
      {
        "qty": 1,
        "label": "teaspoon matcha powder"
      },
      {
        "qty": 0.25,
        "label": "cup warm water"
      },
      {
        "qty": 1.5,
        "label": "tablespoons Banana Bread syrup"
      },
      {
        "qty": 0.75,
        "label": "cup milk"
      },
      {
        "label": "Ice"
      }
    ],
    "steps": [
      "Whisk matcha with warm water until smooth.",
      "Combine milk and syrup over ice.",
      "Pour matcha over the milk and stir before drinking."
    ],
    "parent": "banana-bread",
    "tags": [
      "Matcha",
      "Iced",
      "No added coffee"
    ]
  },
  {
    "id": "banana-bread-cold-brew",
    "name": "Banana Bread Cold Brew",
    "tagline": "Extended-release breakfast therapy.",
    "status": "trial",
    "kind": "drink",
    "ingredients": [
      {
        "qty": 1,
        "label": "cup ready-to-drink cold brew"
      },
      {
        "qty": 1,
        "label": "tablespoon Banana Bread syrup"
      },
      {
        "qty": 2,
        "label": "tablespoons heavy cream"
      },
      {
        "qty": 2,
        "label": "tablespoons milk"
      },
      {
        "qty": 1,
        "label": "additional teaspoon Banana Bread syrup"
      },
      {
        "label": "Ice"
      }
    ],
    "steps": [
      "Combine cold brew and {1} over ice.",
      "Froth the cream, milk, and additional syrup.",
      "Pour the cold foam over the cold brew."
    ],
    "parent": "banana-bread",
    "tags": [
      "Cold brew",
      "Cold foam",
      "Iced"
    ]
  },
  {
    "id": "peppermint-mocha",
    "name": "Peppermint Mocha",
    "tagline": "Side effects may include spontaneous Christmas music.",
    "status": "trial",
    "kind": "syrup",
    "ingredients": [
      {
        "qty": 0.75,
        "label": "cup cane sugar"
      },
      {
        "qty": 0.25,
        "label": "cup brown sugar"
      },
      {
        "qty": 1,
        "label": "cup water"
      },
      {
        "qty": 0.25,
        "label": "cup unsweetened Dutch-process cocoa powder"
      },
      {
        "qty": 0.25,
        "max": 0.5,
        "label": "teaspoon peppermint extract"
      },
      {
        "qty": 1,
        "label": "teaspoon vanilla extract"
      },
      {
        "label": "Pinch of salt"
      }
    ],
    "steps": [
      "Combine sugars and cocoa powder in a saucepan.",
      "Gradually whisk in water until smooth.",
      "Bring to a gentle simmer over medium heat.",
      "Simmer for 5 minutes, stirring frequently.",
      "Remove from heat.",
      "Add vanilla, salt, and ¼ teaspoon peppermint extract.",
      "Adjust peppermint extract to taste if necessary.",
      "Cool promptly and transfer to a clean, airtight container."
    ],
    "storage": "Refrigerate for up to 1 week as a conservative, unvalidated estimate.\n\nShake before using.\n\nRecommended starting dosage: 1–2 tablespoons per beverage.",
    "pearls": [
      "Start with less peppermint extract because its flavor can become overpowering.",
      "Dutch-process cocoa provides a smoother chocolate flavor.",
      "Add extracts after removing the syrup from heat."
    ],
    "flavor": "mint chocolate holiday",
    "season": "Winter / Christmas"
  },
  {
    "id": "peppermint-mocha-latte",
    "name": "Peppermint Mocha Latte",
    "tagline": "First-line treatment for seasonal spirit deficiency.",
    "status": "trial",
    "kind": "drink",
    "ingredients": [
      {
        "qty": 2,
        "label": "shots espresso"
      },
      {
        "qty": 2,
        "label": "tablespoons Peppermint Mocha syrup"
      },
      {
        "qty": 0.75,
        "label": "cup milk"
      },
      {
        "label": "Whipped cream, optional"
      },
      {
        "label": "Crushed peppermint candy, optional"
      }
    ],
    "steps": [
      "Stir syrup into espresso.",
      "Add steamed milk or serve iced.",
      "Top with whipped cream and crushed peppermint candy if desired."
    ],
    "parent": "peppermint-mocha",
    "season": "Winter / Christmas",
    "tags": [
      "Latte",
      "Mocha",
      "Hot",
      "Iced"
    ]
  },
  {
    "id": "peppermint-cold-foam-cold-brew",
    "name": "Peppermint Cold Foam Cold Brew",
    "tagline": "Excellent foam coverage. Seasonal reconstruction complete.",
    "status": "trial",
    "kind": "drink",
    "ingredients": [
      {
        "qty": 1,
        "label": "cup ready-to-drink cold brew"
      },
      {
        "qty": 2,
        "label": "tablespoons heavy cream"
      },
      {
        "qty": 2,
        "label": "tablespoons milk"
      },
      {
        "qty": 1,
        "label": "tablespoon Peppermint Mocha syrup"
      },
      {
        "label": "Ice"
      }
    ],
    "steps": [
      "Pour cold brew over ice.",
      "Froth cream, milk, and syrup.",
      "Pour the cold foam over the cold brew."
    ],
    "parent": "peppermint-mocha",
    "season": "Winter / Christmas",
    "tags": [
      "Cold brew",
      "Cold foam",
      "Iced"
    ]
  },
  {
    "id": "peppermint-hot-chocolate",
    "name": "Peppermint Hot Chocolate",
    "tagline": "Supportive care for cold feet and colder weather.",
    "status": "trial",
    "kind": "drink",
    "ingredients": [
      {
        "qty": 1,
        "label": "cup milk"
      },
      {
        "qty": 2,
        "max": 3,
        "label": "tablespoons Peppermint Mocha syrup"
      },
      {
        "label": "Whipped cream, optional"
      },
      {
        "label": "Crushed peppermint candy, optional"
      }
    ],
    "steps": [
      "Warm milk gently.",
      "Whisk in syrup until combined.",
      "Top with whipped cream or peppermint candy if desired."
    ],
    "pearls": [
      "Contains no added coffee, but cocoa naturally contains small amounts of caffeine."
    ],
    "parent": "peppermint-mocha",
    "season": "Winter / Christmas",
    "tags": [
      "Hot chocolate",
      "Hot",
      "No added coffee"
    ]
  },
  {
    "id": "peppermint-white-mocha",
    "name": "Peppermint White Mocha",
    "tagline": "Combination therapy for holiday-related chocolate cravings.",
    "status": "trial",
    "kind": "drink",
    "ingredients": [
      {
        "qty": 2,
        "label": "shots espresso"
      },
      {
        "qty": 1,
        "label": "tablespoon Peppermint Mocha syrup"
      },
      {
        "qty": 1,
        "label": "tablespoon white chocolate sauce"
      },
      {
        "qty": 0.75,
        "label": "cup milk"
      },
      {
        "label": "Ice, optional"
      }
    ],
    "steps": [
      "Stir syrup and white chocolate sauce into warm espresso.",
      "Add steamed milk or cold milk and ice.",
      "Garnish with peppermint candy if desired."
    ],
    "parent": "peppermint-mocha",
    "season": "Winter / Christmas",
    "tags": [
      "Mocha",
      "Iced",
      "Hot"
    ]
  },
  {
    "id": "salted-honey-cinnamon-shaken-espresso",
    "name": "Salted Honey Cinnamon Shaken Espresso",
    "tagline": "Conservative management of morning fatigue.",
    "status": "trial",
    "kind": "off",
    "ingredients": [
      {
        "qty": 2,
        "label": "shots espresso"
      },
      {
        "qty": 1,
        "label": "tablespoon honey"
      },
      {
        "qty": 0.25,
        "label": "teaspoon cinnamon"
      },
      {
        "label": "Small pinch of sea salt"
      },
      {
        "qty": 0.5,
        "label": "cup oat milk"
      },
      {
        "label": "Ice"
      }
    ],
    "steps": [
      "Dissolve honey, cinnamon, and salt in warm espresso.",
      "Allow espresso to cool slightly.",
      "Shake with ice for approximately 15 seconds.",
      "Pour into a glass and top with oat milk."
    ],
    "group": "Café Classics",
    "tags": [
      "Shaken espresso",
      "Iced"
    ]
  },
  {
    "id": "spanish-latte",
    "name": "Spanish Latte",
    "tagline": "Condensed milk. Expanded treatment options.",
    "status": "trial",
    "kind": "off",
    "ingredients": [
      {
        "qty": 2,
        "label": "shots espresso"
      },
      {
        "qty": 1,
        "max": 2,
        "label": "tablespoons sweetened condensed milk"
      },
      {
        "qty": 0.75,
        "label": "cup whole milk"
      },
      {
        "label": "Ice"
      }
    ],
    "steps": [
      "Stir condensed milk into espresso until dissolved.",
      "Pour over ice.",
      "Add milk and stir."
    ],
    "group": "Café Classics",
    "tags": [
      "Latte",
      "Iced"
    ]
  },
  {
    "id": "maple-sea-salt-latte",
    "name": "Maple Sea Salt Latte",
    "tagline": "Excellent prognosis with continued caffeine compliance.",
    "status": "trial",
    "kind": "off",
    "ingredients": [
      {
        "qty": 2,
        "label": "shots espresso"
      },
      {
        "qty": 1,
        "label": "tablespoon pure maple syrup"
      },
      {
        "qty": 0.25,
        "label": "teaspoon vanilla extract"
      },
      {
        "label": "Pinch of sea salt"
      },
      {
        "qty": 0.75,
        "label": "cup milk"
      },
      {
        "label": "Ice, optional"
      }
    ],
    "steps": [
      "Combine espresso, maple syrup, vanilla, and salt.",
      "Add steamed milk for a hot latte or cold milk and ice for an iced latte."
    ],
    "group": "Café Classics",
    "tags": [
      "Latte",
      "Iced",
      "Hot"
    ]
  },
  {
    "id": "freddo-cappuccino",
    "name": "Freddo Cappuccino",
    "tagline": "Full weight-bearing following caffeine administration.",
    "status": "trial",
    "kind": "off",
    "ingredients": [
      {
        "qty": 2,
        "label": "shots espresso"
      },
      {
        "qty": 1,
        "max": 2,
        "label": "teaspoons cane sugar"
      },
      {
        "qty": 0.25,
        "label": "cup cold skim milk"
      },
      {
        "label": "Ice"
      }
    ],
    "steps": [
      "Dissolve sugar in espresso.",
      "Froth espresso with an ice cube until chilled and foamy.",
      "Pour over fresh ice.",
      "Separately froth the cold skim milk.",
      "Layer the milk foam over the espresso."
    ],
    "pearls": [
      "A Greek-inspired iced coffee with a layer of cold milk foam."
    ],
    "group": "Café Classics",
    "tags": [
      "Cappuccino",
      "Iced"
    ]
  },
  {
    "id": "tiramisu-latte",
    "name": "Tiramisu Latte",
    "tagline": "Adjunctive mascarpone therapy.",
    "status": "trial",
    "kind": "off",
    "ingredients": [
      {
        "qty": 2,
        "label": "shots espresso"
      },
      {
        "qty": 0.75,
        "label": "cup milk"
      },
      {
        "qty": 1,
        "label": "tablespoon brown sugar"
      },
      {
        "qty": 0.25,
        "label": "teaspoon vanilla extract"
      },
      {
        "label": "Ice"
      },
      {
        "qty": 1,
        "label": "tablespoon mascarpone"
      },
      {
        "qty": 3,
        "label": "tablespoons heavy cream"
      },
      {
        "qty": 1,
        "label": "tablespoon milk"
      },
      {
        "qty": 1,
        "label": "teaspoon powdered sugar"
      },
      {
        "label": "Cocoa powder for topping"
      }
    ],
    "steps": [
      "Dissolve brown sugar and vanilla in espresso.",
      "Add milk and ice.",
      "Whisk mascarpone, cream, milk, and powdered sugar until smooth and creamy.",
      "Spoon over the latte.",
      "Dust with cocoa powder."
    ],
    "section": [
      4,
      "Mascarpone Cold Foam"
    ],
    "group": "Dessert Therapy",
    "tags": [
      "Latte",
      "Cold foam",
      "Iced"
    ]
  },
  {
    "id": "nutella-latte",
    "name": "Nutella Latte",
    "tagline": "Direct administration of chocolate hazelnut therapy.",
    "status": "trial",
    "kind": "off",
    "ingredients": [
      {
        "qty": 2,
        "label": "shots espresso"
      },
      {
        "qty": 1,
        "label": "tablespoon Nutella"
      },
      {
        "qty": 0.25,
        "label": "teaspoon vanilla extract"
      },
      {
        "qty": 0.75,
        "label": "cup milk"
      },
      {
        "label": "Pinch of salt"
      },
      {
        "label": "Ice"
      }
    ],
    "steps": [
      "Whisk Nutella, vanilla, and salt into warm espresso until smooth.",
      "Add milk and ice.",
      "Stir before drinking."
    ],
    "group": "Dessert Therapy",
    "tags": [
      "Latte",
      "Iced"
    ]
  },
  {
    "id": "peanut-butter-cup-mocha",
    "name": "Peanut Butter Cup Mocha",
    "tagline": "Combination therapy for chocolate and peanut butter deficiency.",
    "status": "trial",
    "kind": "off",
    "ingredients": [
      {
        "qty": 2,
        "label": "shots espresso"
      },
      {
        "qty": 1,
        "label": "tablespoon powdered peanut butter"
      },
      {
        "qty": 2,
        "label": "teaspoons unsweetened cocoa powder"
      },
      {
        "qty": 1,
        "label": "tablespoon brown sugar"
      },
      {
        "qty": 0.75,
        "label": "cup milk"
      },
      {
        "label": "Pinch of salt"
      },
      {
        "label": "Ice, optional"
      }
    ],
    "steps": [
      "Whisk peanut butter powder, cocoa, and brown sugar into warm espresso.",
      "Add salt.",
      "Add steamed milk or cold milk and ice.",
      "Stir well before drinking."
    ],
    "group": "Dessert Therapy",
    "tags": [
      "Mocha",
      "Iced",
      "Hot"
    ]
  },
  {
    "id": "brown-butter-maple-latte",
    "name": "Brown Butter Maple Latte",
    "tagline": "The benefits appear to outweigh the butter-related risks.",
    "status": "trial",
    "kind": "off",
    "ingredients": [
      {
        "qty": 2,
        "label": "shots espresso"
      },
      {
        "qty": 1,
        "label": "teaspoon unsalted butter"
      },
      {
        "qty": 1,
        "label": "tablespoon pure maple syrup"
      },
      {
        "qty": 0.75,
        "label": "cup milk"
      },
      {
        "qty": 0.25,
        "label": "teaspoon vanilla extract"
      },
      {
        "label": "Pinch of salt"
      }
    ],
    "steps": [
      "Brown the butter carefully in a small saucepan over low heat.",
      "Combine with maple syrup, espresso, vanilla, and salt.",
      "Use a suitable handheld frother or blender rated for warm liquids to briefly emulsify.",
      "Add steamed milk.",
      "Serve warm."
    ],
    "pearls": [
      "Serve hot. Butter may separate or solidify when chilled."
    ],
    "group": "Dessert Therapy",
    "tags": [
      "Latte",
      "Hot"
    ]
  },
  {
    "id": "banana-cream-latte",
    "name": "Banana Cream Latte",
    "tagline": "Creamy intervention for overripe bananas.",
    "status": "trial",
    "kind": "off",
    "ingredients": [
      {
        "qty": 2,
        "label": "shots espresso"
      },
      {
        "qty": 0.5,
        "label": "ripe banana"
      },
      {
        "qty": 0.75,
        "label": "cup milk"
      },
      {
        "qty": 1,
        "label": "teaspoon honey"
      },
      {
        "qty": 0.25,
        "label": "teaspoon vanilla extract"
      },
      {
        "label": "Pinch of cinnamon"
      },
      {
        "label": "Ice"
      }
    ],
    "steps": [
      "Blend banana, milk, honey, vanilla, and cinnamon until smooth.",
      "Pour over ice.",
      "Add espresso and stir."
    ],
    "group": "Alternative Treatment Protocols",
    "tags": [
      "Latte",
      "Iced"
    ]
  },
  {
    "id": "dalgona-coffee",
    "name": "Dalgona Coffee",
    "tagline": "Significant superficial foam involvement.",
    "status": "trial",
    "kind": "off",
    "ingredients": [
      {
        "qty": 1,
        "label": "tablespoon instant coffee"
      },
      {
        "qty": 1,
        "label": "tablespoon cane sugar"
      },
      {
        "qty": 1,
        "label": "tablespoon hot water"
      },
      {
        "qty": 0.75,
        "label": "cup milk"
      },
      {
        "label": "Ice"
      }
    ],
    "steps": [
      "Whip instant coffee, sugar, and hot water until thick and fluffy.",
      "Pour milk over ice.",
      "Spoon whipped coffee over the milk.",
      "Stir before drinking."
    ],
    "group": "Alternative Treatment Protocols",
    "tags": [
      "Iced"
    ]
  },
  {
    "id": "hot-honey-mocha",
    "name": "Hot Honey Mocha",
    "tagline": "A little inflammation never hurt the flavor profile.",
    "status": "trial",
    "kind": "off",
    "ingredients": [
      {
        "qty": 2,
        "label": "shots espresso"
      },
      {
        "qty": 2,
        "label": "teaspoons unsweetened cocoa powder"
      },
      {
        "qty": 1,
        "max": 2,
        "label": "teaspoons hot honey"
      },
      {
        "qty": 0.75,
        "label": "cup milk"
      },
      {
        "label": "Pinch of sea salt"
      }
    ],
    "steps": [
      "Whisk cocoa, hot honey, and salt into warm espresso.",
      "Add steamed milk.",
      "Adjust hot honey to taste."
    ],
    "pearls": [
      "Start with {2.min} and increase gradually."
    ],
    "group": "Alternative Treatment Protocols",
    "tags": [
      "Mocha",
      "Hot"
    ]
  },
  {
    "id": "salted-caramel",
    "name": "Salted Caramel",
    "tagline": "Establishing a new standard of care.",
    "status": "development"
  },
  {
    "id": "vanilla-bean",
    "name": "Vanilla Bean",
    "tagline": "The control group awaits.",
    "status": "development"
  },
  {
    "id": "french-toast",
    "name": "French Toast",
    "tagline": "Investigating breakfast in liquid form.",
    "status": "development"
  },
  {
    "id": "toasted-marshmallow",
    "name": "Toasted Marshmallow",
    "tagline": "Superficial thermal intervention.",
    "status": "development"
  },
  {
    "id": "roasted-pistachio",
    "name": "Roasted Pistachio",
    "tagline": "A little nutty, but within normal limits.",
    "status": "development"
  },
  {
    "id": "butter-pecan",
    "name": "Butter Pecan",
    "tagline": "Further butter studies required.",
    "status": "development"
  }
];
