// Everything members see on members.html. Edit freely: add, remove or reword entries.
// strength is 1 (gentle) to 5 (very strong).
window.KUPPA_DATA = {
  coffees: [
    {
      name: 'Espresso',
      img: 'assets/svg/drinks/espresso.svg',
      tagline: 'Small, bold and topped with golden crema.',
      about: 'Hot water is pushed through finely ground coffee under high pressure for about 25 to 30 seconds. Every other café drink starts here.',
      strength: 5,
      facts: { 'Size': 'About 30 ml (a single shot)', 'Tastes': 'Rich, intense, a little sweet', 'Best for': 'A quick morning kick' }
    },
    {
      name: 'Cappuccino',
      img: 'assets/svg/drinks/cappuccino.svg',
      tagline: 'Espresso under a soft, airy cloud of foam.',
      about: 'Roughly equal parts espresso, steamed milk and thick milk foam, often dusted with cocoa. Lighter than a latte and foamier too.',
      strength: 3,
      facts: { 'Size': '150 to 180 ml', 'Tastes': 'Balanced, creamy, airy', 'Best for': 'A slow breakfast' }
    },
    {
      name: 'Latte',
      img: 'assets/svg/drinks/latte.svg',
      tagline: 'Mostly milk, gently coffee, endlessly comfy.',
      about: 'A shot or two of espresso with plenty of steamed milk and a thin layer of microfoam on top, which is where latte art happens.',
      strength: 2,
      facts: { 'Size': '240 ml and up', 'Tastes': 'Smooth, milky, mellow', 'Best for': 'Rainy afternoons' }
    },
    {
      name: 'Mocha',
      img: 'assets/svg/drinks/mocha.svg',
      tagline: 'Where coffee meets hot chocolate.',
      about: 'Espresso stirred with chocolate sauce and steamed milk, usually finished with whipped cream. Dessert you can drink.',
      strength: 2,
      facts: { 'Size': '240 ml and up', 'Tastes': 'Chocolatey, sweet, rich', 'Best for': 'A treat-yourself day' }
    },
    {
      name: 'Cold Brew',
      img: 'assets/svg/drinks/cold-brew.svg',
      tagline: 'Steeped slow and cold for a silky, low-acid sip.',
      about: 'Coarse grounds steep in cold water for 12 to 24 hours, then get strained. The result is smooth, naturally sweet and easy on the stomach.',
      strength: 4,
      facts: { 'Steep time': '12 to 24 hours', 'Tastes': 'Smooth, chocolatey, low acid', 'Best for': 'Hot summer days' }
    },
    {
      name: 'Americano',
      img: 'assets/svg/drinks/americano.svg',
      tagline: 'Espresso stretched long with hot water.',
      about: 'One or two shots of espresso topped up with hot water. It keeps the espresso flavour but drinks like a regular cup of black coffee.',
      strength: 3,
      facts: { 'Size': '180 to 240 ml', 'Tastes': 'Clean, bold, black', 'Best for': 'Long work sessions' }
    }
  ],

  beans: [
    {
      name: 'Arabica',
      img: 'assets/svg/beans/arabica.svg',
      tagline: 'The sweet, aromatic bean most of the world drinks.',
      about: 'Coffea arabica makes up roughly 60% or more of the world\'s coffee. It loves high, cool mountains and rewards that care with sweetness, fruit and bright acidity.',
      strength: 2,
      facts: { 'Grown in': 'Ethiopia, Colombia, Brazil, Central America', 'Tastes': 'Sweet, fruity, floral', 'Caffeine': 'About 1.2 to 1.5%' }
    },
    {
      name: 'Robusta',
      img: 'assets/svg/beans/robusta.svg',
      tagline: 'Tough, punchy and full of caffeine.',
      about: 'Coffea canephora grows in hotter, lower places and shrugs off pests. It brings body, bitterness and a thick crema, which is why espresso blends love it.',
      strength: 5,
      facts: { 'Grown in': 'Vietnam, Brazil, Indonesia, Uganda', 'Tastes': 'Earthy, nutty, bold', 'Caffeine': 'About 2.2 to 2.7%' }
    },
    {
      name: 'Liberica',
      img: 'assets/svg/beans/liberica.svg',
      tagline: 'A big, rare bean with a smoky, floral twist.',
      about: 'Coffea liberica has large, uneven beans and makes up only a tiny share of the world\'s coffee. In the Philippines it is famous as Kapeng Barako.',
      strength: 4,
      facts: { 'Grown in': 'Philippines, Malaysia, West Africa', 'Tastes': 'Smoky, woody, floral', 'Fun fact': 'Its beans can be twice the size of Arabica' }
    },
    {
      name: 'Excelsa',
      img: 'assets/svg/beans/excelsa.svg',
      tagline: 'Tart, fruity and a little mysterious.',
      about: 'Now classed as a variety of Liberica, Excelsa grows on tall trees in Southeast Asia. Roasters often blend it in to add a tart, fruity depth.',
      strength: 3,
      facts: { 'Grown in': 'Vietnam, Philippines, Southeast Asia', 'Tastes': 'Tart, dark fruit, complex', 'Fun fact': 'Its trees can grow up to about 15 m tall' }
    }
  ],

  machines: [
    {
      name: 'Espresso machine',
      img: 'assets/svg/machines/espresso-machine.svg',
      tagline: 'Café-style shots and steamed milk at home.',
      about: 'Builds about 9 bars of pressure to pull real espresso, with a steam wand for lattes and cappuccinos. It takes a little practice, and it is very rewarding.',
      strength: 5,
      facts: { 'Makes': 'Espresso, lattes, cappuccinos', 'Skill': 'Medium to high', 'Brew time': 'About 30 seconds a shot' },
      pick: 'Breville Barista Express, with a grinder built in.'
    },
    {
      name: 'Moka pot',
      img: 'assets/svg/machines/moka-pot.svg',
      tagline: 'The little stovetop pot that gurgles.',
      about: 'Steam pressure in the bottom chamber pushes water up through the coffee and into the top. Strong, espresso-like coffee with no electricity needed.',
      strength: 4,
      facts: { 'Makes': 'Strong, espresso-style coffee', 'Skill': 'Easy', 'Brew time': 'About 5 minutes' },
      pick: 'Bialetti Moka Express, the classic since 1933.'
    },
    {
      name: 'French press',
      img: 'assets/svg/machines/french-press.svg',
      tagline: 'Full-bodied coffee with one gentle plunge.',
      about: 'Coarse grounds steep in hot water for about four minutes, then a mesh plunger presses them down. Rich, heavy-bodied and wonderfully simple.',
      strength: 3,
      facts: { 'Makes': 'Rich, full-bodied coffee', 'Skill': 'Easy', 'Brew time': 'About 4 minutes' },
      pick: 'Bodum Chambord, a timeless glass-and-steel press.'
    },
    {
      name: 'Pour-over cone',
      img: 'assets/svg/machines/pour-over.svg',
      tagline: 'A slow, mindful pour for a clean, bright cup.',
      about: 'You pour hot water by hand in slow circles over grounds in a paper filter. It shows off the delicate fruity and floral notes of good beans.',
      strength: 2,
      facts: { 'Makes': 'Clean, bright, light-bodied coffee', 'Skill': 'Medium', 'Brew time': 'About 3 minutes' },
      pick: 'Hario V60, named for its 60° cone.'
    },
    {
      name: 'Drip coffee maker',
      img: 'assets/svg/machines/drip-machine.svg',
      tagline: 'Press a button, get a whole pot.',
      about: 'Heats water and showers it over the grounds, dripping coffee into a carafe. Perfect when you want several cups with almost no effort.',
      strength: 2,
      facts: { 'Makes': 'Several cups at once', 'Skill': 'Very easy', 'Brew time': '5 to 6 minutes a pot' },
      pick: 'Technivorm Moccamaster, hand-built in the Netherlands.'
    },
    {
      name: 'AeroPress',
      img: 'assets/svg/machines/aeropress.svg',
      tagline: 'A tiny, travel-ready press with big flavour.',
      about: 'You steep coffee briefly in a plastic chamber, then press it through a paper filter with air pressure. Fast, forgiving, and great for camping.',
      strength: 3,
      facts: { 'Makes': 'One smooth, rich cup', 'Skill': 'Easy', 'Brew time': 'About 2 minutes' },
      pick: 'The original AeroPress, invented by Alan Adler in 2005.'
    }
  ]
};
