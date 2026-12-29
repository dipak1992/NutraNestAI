export type GuideNote = { image: string; title: string; steps: string[] }
const notes: Record<string, GuideNote> = {
  'dinner-ideas-tonight': {
    image: '/tour/lemon-chicken.webp',
    title: 'Choose by the time you have',
    steps: [
      'Ten minutes buys you tomato toast. With twenty, try pea pasta. With thirty, make lemon chicken bowls.',
      'Check for one ingredient you want to use up first. If it is a cucumber, dice it over the chicken bowls or serve it alongside the toast.',
      'Leave the toppings separate so a late arrival can assemble a fresh plate.',
    ],
  },
  'weekly-meal-planner': {
    image: '/journal/sausage-peppers.webp',
    title: 'A week built around two pans',
    steps: [
      'Monday, roast sausage and peppers. Tuesday, use spare peppers in quesadillas. Wednesday, make lentil soup.',
      'Plan pasta for Thursday, rice bowls for Friday, potato tacos for Saturday and a fridge cleanout omelet for Sunday.',
      'Shop once for onions, peppers and garlic. Decide which vegetables you will need to buy fresh later in the week.',
    ],
  },
  'cheap-weekly-meal-plan': {
    image: '/journal/tomato-lentils.webp',
    title: 'Make a bag of lentils earn its space',
    steps: [
      'Simmer lentils with tomatoes for a thick stew. Reserve a portion before adding broth to the rest.',
      'Use the thick portion to fill tortillas. Serve the soup with bread and finish the week with egg fried rice.',
      'Compare the cost of a whole pack with the amount you will use. A cheap ingredient is expensive if most of it goes unused.',
    ],
  },
  'pantry-recipe-finder': {
    image: '/journal/produce.webp',
    title: 'Find a meal without a long search',
    steps: [
      'Look for one base, one filling and one flavor. A tortilla, canned beans and salsa already give you a starting point.',
      'If you find rice instead of tortillas, make a bowl. If the beans are gone, switch to eggs and keep the salsa.',
      'Use the ingredient guides below to check a specific combination before adding anything to your list.',
    ],
  },
  'leftover-recipe-ideas': {
    image: '/journal/chicken-wrap.webp',
    title: 'Choose the next meal by texture',
    steps: [
      'Shredded chicken works well in wraps. Soft vegetables can thicken soup. Crisp potatoes can fill tacos.',
      'Pick a new format before you add flavor. Chicken from a rice bowl becomes a wrap with crunchy cabbage and lime.',
      'Label the extra portion with its next use when you put it away.',
    ],
  },
  'ai-meal-planner': {
    image: '/tour/ingredients.webp',
    title: 'Test a planner on a real evening',
    steps: [
      'You have eggs, spinach and garlic, fifteen minutes to cook, and one person who wants plain eggs. Here’s how to get two plates from one pan.',
      'Start with the spinach and garlic. Set them aside, cook the eggs, then fold the greens into just one portion. The second plate stays plain.',
      'Now change one detail. If you have only two eggs for two people, try egg toast instead. Check for bread before you put anything on the shopping list.',
      'When you try a meal planner, look beyond the recipe. Can you see what’s missing, adjust a single plate and keep that preference for the next dinner?',
    ],
  },
  'meal-plan-for-family-of-4': {
    image: '/journal/corn-salsa.webp',
    title: 'Set out a taco bar for four',
    steps: [
      'Plan three dinners for four around beans, corn and tortillas. Start with tacos, turn the fillings into breakfast tacos the next evening, then finish with a corn salad.',
      'On Monday, set out one pan of warm beans and corn. Make two tacos with salsa, one mild taco with cheese and a bowl with the toppings on the side.',
      'On Tuesday, scramble eggs for four and offer the same toppings. If everyone wants a tortilla tonight, you’ll need seven tortillas across both nights, plus any extras.',
      'On Wednesday, toss corn and beans with lime and serve with toast. Before you shop, count the tortillas. If you have five, you need two more for the plan or you can serve two more bowls.',
    ],
  },
  'cheap-meal-plan-under-100': {
    image: '/journal/produce.webp',
    title: 'Give each dollar a job',
    steps: [
      'For a sample $100 dinner budget, reserve $35 for proteins, $30 for produce, $20 for grains and tortillas, and $15 for extras.',
      'Plan bean chili, rice bowls, chicken wraps, lentil soup, egg toast, potato tacos and a leftovers night. Check actual local prices before buying.',
      'If the basket goes over $100, substitute beans for one meat dinner or use an existing pantry grain. This is a spending target, not a price quote.',
    ],
  },
  'high-protein-weekly-meal-plan': {
    image: '/journal/salmon-rice.webp',
    title: 'Plan the protein first',
    steps: [
      'Start Monday with salmon and rice, Tuesday with lentil stew and Wednesday with tofu and broccoli.',
      'Continue with chicken wraps, bean tacos, eggs with greens and a chickpea bowl. Compare serving sizes against the labels on your ingredients.',
      'Choose a protein that fits each person. A shared rice base can take salmon on one plate and tofu on another.',
    ],
  },
  'dinner-ideas-for-toddlers': {
    image: '/journal/pea-pasta.webp',
    title: 'One family meal with familiar parts',
    steps: [
      'For pasta night, set aside a portion before adding lemon and herbs. Serve it alongside a familiar food.',
      'Try a second night with an omelet and a third with a rice bowl. Keep the family base the same and vary the toppings.',
      'Choose textures and portions appropriate for your child. A saved preference can be as simple as sauce on the side.',
    ],
  },
  'meal-plan-for-busy-couples': {
    image: '/journal/tofu-broccoli.webp',
    title: 'Two schedules, one meal',
    steps: [
      'Cook a shared base like rice. Keep tofu, broccoli and sauce separate so the first person can assemble dinner without finishing both portions.',
      'Plan a quick wrap for the evening you both arrive late. Save a longer recipe for a night you can cook together.',
      'Agree on one backup dinner and keep the ingredients together.',
    ],
  },
  'what-to-cook-with-chicken-and-rice': {
    image: '/tour/lemon-chicken.webp',
    title: 'Lemon chicken bowls',
    steps: [
      'Slice cooked chicken across the grain. Toss warm rice with lemon zest and a little olive oil.',
      'Arrange the chicken with cucumber and tomatoes. Spoon lemon yogurt over one bowl and leave the rest on the side.',
      'Set aside plain rice before dressing the bowls. Use it with avocado and cucumber for a different lunch.',
    ],
  },
  'what-to-cook-with-eggs-and-rice': {
    image: '/journal/egg-rice.webp',
    title: 'Scallion egg fried rice',
    steps: [
      'Break apart any clumps of cooked rice before it reaches the pan. Slice the scallion whites and greens separately.',
      'Scramble the eggs until set and set them aside. Stir the scallion whites and rice in a lightly oiled skillet, then fold the eggs back in.',
      'Finish with the green tops. Add any soy sauce to individual plates if people prefer different levels of seasoning.',
    ],
  },
  'what-to-cook-with-eggs-and-rice-and-chicken': {
    image: '/journal/chicken-egg-rice.webp',
    title: 'Glazed chicken and egg bowls',
    steps: [
      'Start with cooked chicken and rice. Cut the chicken into small strips and coat lightly with a ginger glaze.',
      'Spoon warm rice into bowls, add the chicken to one side and place fully set scrambled eggs on the other.',
      'If you have little chicken left, shred it finely and stir it through the rice so each bowl gets some.',
    ],
  },
  'what-to-cook-with-ground-beef-and-potatoes': {
    image: '/journal/beef-hash.webp',
    title: 'Crisp potato and beef hash',
    steps: [
      'Cut potatoes into even cubes. Cook until tender, drain and let the surfaces dry so the edges can brown.',
      'Crisp the cubes in a wide skillet. Add cooked ground beef, onion and paprika once the potatoes have a crust.',
      'For a different finish, spoon the hash into warm tortillas and add a squeeze of lime.',
    ],
  },
  'what-to-cook-with-pasta-and-spinach': {
    image: '/journal/spinach-penne.webp',
    title: 'Garlic spinach penne',
    steps: [
      'Put penne on to boil and reserve a mug of starchy water before draining. Let sliced garlic soften in olive oil.',
      'Wilt spinach in the garlic oil. Toss in the pasta and add cooking water a spoonful at a time until the sauce clings.',
      'Finish with grated cheese or toasted crumbs. Keep one scoop of pasta plain before tossing if needed.',
    ],
  },
  'what-to-cook-with-chickpeas-and-rice': {
    image: '/journal/chickpea-rice.webp',
    title: 'Paprika chickpea rice',
    steps: [
      'Drain the chickpeas and pat them dry. Warm cumin and paprika in oil, then add the chickpeas.',
      'Mash a few with a fork to help the spices coat the rice. Fold in the cooked rice and a splash of broth.',
      'Finish with lemon and herbs. Keep a small handful of crisp chickpeas aside for topping.',
    ],
  },
  'what-to-cook-with-tortillas-and-cheese': {
    image: '/journal/quesadilla.webp',
    title: 'A crisp folded quesadilla',
    steps: [
      'Grate the cheese so it melts evenly. Scatter a thin layer over half a tortilla and fold it closed.',
      'Toast in a dry skillet on medium heat. Flip as the underside browns and let the cheese melt through.',
      'Rest briefly before slicing. Keep wet salsa in a small bowl so the tortilla stays crisp.',
    ],
  },
  'what-to-cook-with-rotisserie-chicken-and-tortillas': {
    image: '/journal/chicken-wrap.webp',
    title: 'Crunchy rotisserie chicken wraps',
    steps: [
      'Shred the cooked chicken and toss it with a little lime. Pat shredded lettuce or cabbage dry.',
      'Warm each tortilla until flexible. Layer greens, chicken and a small spoonful of dressing across the lower third.',
      'Fold the sides inward and roll. Pack any extra dressing separately to protect the crunch.',
    ],
  },
  'what-to-cook-with-salmon-and-rice': {
    image: '/journal/salmon-rice.webp',
    title: 'Salmon and cucumber rice bowls',
    steps: [
      'Season warm rice with a little rice vinegar. Slice cucumber thinly and toss it with lemon.',
      'Flake cooked salmon over the rice and add cucumber along the edge. Offer sesame seeds or a yogurt dressing at the table.',
      'If you have one small fillet for two, flake it through the rice and add edamame.',
    ],
  },
  'what-to-cook-with-beans-and-corn': {
    image: '/journal/corn-salsa.webp',
    title: 'Black bean and corn salad',
    steps: [
      'Drain the beans. If you have frozen corn, cook it according to the package and let the excess water evaporate.',
      'Mix with lime, olive oil and diced tomato. Add the dressing a little at a time so the beans stay intact.',
      'Spoon it into tacos tonight or use it as a topping for a baked potato.',
    ],
  },
  'what-to-cook-with-canned-tuna-and-pasta': {
    image: '/journal/tuna-pasta.webp',
    title: 'Lemon tuna pasta',
    steps: [
      'Drain canned tuna and flake it gently. While the pasta cooks, mix lemon juice, olive oil and chopped parsley.',
      'Toss the drained pasta with the dressing first. Fold in the tuna last so it stays in large pieces.',
      'Add cucumber for crunch or frozen peas cooked with the pasta in the last few minutes.',
    ],
  },
  'what-to-cook-with-tofu-and-broccoli': {
    image: '/journal/tofu-broccoli.webp',
    title: 'Crisp tofu with broccoli',
    steps: [
      'Pat firm tofu dry, cut it into cubes and brown it in a wide pan. Give each side time to form a crust.',
      'Lift out the tofu. Cook the broccoli with a splash of water and let the pan dry again before returning the tofu.',
      'Toss briefly with ginger and soy sauce. Keep some cubes unsauced for people who like the crisp edges.',
    ],
  },
  'what-to-cook-with-sausage-and-peppers': {
    image: '/journal/sausage-peppers.webp',
    title: 'Sausage and pepper skillet',
    steps: [
      'Slice bell peppers into strips of similar width. Brown them with onion in a wide pan, working in batches if crowded.',
      'Add slices of fully cooked sausage and a spoonful of tomato sauce. Stir until hot and glossy.',
      'Serve in rolls for sandwiches or spoon over soft polenta for a bowl dinner.',
    ],
  },
  'what-to-cook-with-lentils-and-tomatoes': {
    image: '/journal/tomato-lentils.webp',
    title: 'Tomato lentil stew',
    steps: [
      'Soften onion in olive oil. Add rinsed lentils and water or broth, following the package directions for the variety you have.',
      'Once the lentils are tender, add crushed tomatoes and simmer until thick. Stir often near the end.',
      'Blend a ladleful and return it to the pot for a creamier texture without cream.',
    ],
  },
  'what-to-cook-with-chicken-and-broccoli': {
    image: '/journal/chicken-broccoli.webp',
    title: 'Chicken and broccoli with ginger',
    steps: [
      'Separate the broccoli florets and slice the peeled stalk into coins. Cook the coins first so both parts finish together.',
      'Add cooked chicken strips, grated ginger and a splash of broth. Toss until hot and finish with lemon.',
      'Offer rice alongside or put the chicken and broccoli into a warm pita.',
    ],
  },
  'what-to-cook-with-eggs-and-potatoes': {
    image: '/journal/egg-hash.webp',
    title: 'A skillet of potatoes and eggs',
    steps: [
      'Crisp diced cooked potatoes in a little oil. Add peppers or onions once the potatoes start to color.',
      'Make a hollow for each egg. Crack them in and cover the skillet until the whites and yolks are set.',
      'Serve straight from the pan with herbs. Put a spoonful of salsa beside each portion.',
    ],
  },
  'what-to-cook-with-rice-and-frozen-vegetables': {
    image: '/journal/vegetable-rice.webp',
    title: 'A fast mixed vegetable pilaf',
    steps: [
      'Use the package directions to cook the frozen vegetables. Drain any extra water before adding them to the skillet.',
      'Warm cooked rice with a little butter or olive oil. Fold in the vegetables and season with lemon zest.',
      'Turn the pilaf into a main dish with cooked beans or scrambled eggs.',
    ],
  },
  'what-to-cook-with-pasta-and-ground-turkey': {
    image: '/journal/turkey-pasta.webp',
    title: 'Turkey and tomato pasta',
    steps: [
      'Use cooked ground turkey for a quick sauce. Soften a little chopped onion and garlic in a saucepan.',
      'Stir in the turkey and crushed tomatoes. Let the sauce thicken while the pasta cooks.',
      'Finish the pasta in the sauce with a splash of its cooking water. Save some sauce for a flatbread topping.',
    ],
  },
  'what-to-cook-with-sweet-potatoes-and-black-beans': {
    image: '/journal/corn-salsa.webp',
    title: 'Sweet potato and black bean bowls',
    steps: [
      'Roast diced sweet potato until tender with browned edges. Season warm black beans with cumin and a little lime.',
      'Layer the sweet potatoes and beans in a bowl. Add a spoonful of corn salsa for acidity and crunch.',
      'Mash extra sweet potato onto a tortilla before adding the beans for a soft taco filling.',
    ],
  },
  'what-to-cook-with-cottage-cheese-and-eggs': {
    image: '/tour/dish.webp',
    title: 'Soft cottage cheese eggs',
    steps: [
      'Drain loose liquid from cottage cheese. Beat the eggs in a separate bowl so the curds stay distinct.',
      'Stir the eggs gently in a lightly greased skillet. Fold in cottage cheese and cook until the eggs are set.',
      'Top with chives or serve with sautéed spinach. Add toast if you want a heartier plate.',
    ],
  },
  'meal-plan-for-family-of-3': {
    image: '/journal/chickpea-rice.webp',
    title: 'Three plates from one pot',
    steps: [
      'Plan three shared bases for the week. Make chickpea rice on Monday, pasta with greens on Tuesday and tortillas with beans on Wednesday.',
      'Set out a small bowl of toppings instead of mixing the whole pot. Use the remaining chickpeas in wraps and the spare greens in an omelet.',
      'Check how many portions actually went onto plates before scaling the next batch.',
    ],
  },
  'meal-plan-for-family-of-5': {
    image: '/journal/turkey-pasta.webp',
    title: 'Feed five without a second main',
    steps: [
      'Make a large pot of turkey tomato sauce and divide it before adding pasta. Serve one portion with noodles and keep the rest for baked potatoes.',
      'Use a tray of roasted vegetables twice, first as a side and then folded into rice. Leave one night open for leftovers.',
      'If you also want two packed lunches, plan for seven portions and set the lunch servings aside first.',
    ],
  },
  'meal-plan-for-two-adults': {
    image: '/journal/salmon-rice.webp',
    title: 'Two dinners from one cucumber',
    steps: [
      'Pair salmon and rice with half a cucumber. Slice the other half for chickpea wraps the next evening.',
      'Choose a small bunch of herbs that works in both dishes and use any extra in scrambled eggs.',
      'If two people have different schedules, pack the second serving before adding dressing.',
    ],
  },
  'meal-plan-for-picky-eaters': {
    image: '/journal/pea-pasta.webp',
    title: 'Keep one part familiar',
    steps: [
      'Choose a base your household already eats. Start with plain pasta and put peas, cheese and lemon on the table.',
      'On taco night, set the beans, cheese and tortillas out separately. Offer a small portion of any new topping alongside what is familiar.',
      'Save the detail that mattered, such as peas served separately, instead of ruling out the whole dish.',
    ],
  },
  'meal-plan-for-busy-parents': {
    image: '/journal/chicken-wrap.webp',
    title: 'Plan around the busiest pickup',
    steps: [
      'Put a no-cook assembly meal on the busiest night. Cooked chicken, tortillas and slaw make a quick wrap.',
      'On the quieter evening, cook enough rice for bowls and prepare an extra vegetable for tomorrow. Leave a backup meal of eggs and toast.',
      'Write down who is making each dinner. A plan that needs one specific person every night is hard to keep.',
    ],
  },
  'healthy-dinner-ideas-tonight': {
    image: '/journal/tofu-broccoli.webp',
    title: 'Build a bowl in three parts',
    steps: [
      'Start with a grain such as rice, add a vegetable and choose a protein like tofu or beans.',
      'Try broccoli and tofu with ginger rice, chickpeas with tomatoes and couscous, or eggs with spinach on whole-grain toast.',
      'Adjust the amounts to appetite and personal needs. Let everyone finish their own plate with herbs, citrus or sauce.',
    ],
  },
  'easy-dinner-after-work': {
    image: '/journal/tomato-toast.webp',
    title: 'A ten-minute dinner with one board',
    steps: [
      'Toast bread while you drain canned white beans. Mash the beans with a fork, olive oil and lemon.',
      'Pile onto the toast and add sliced tomatoes. If the tomatoes are gone, use a spoonful of jarred peppers.',
      'For a more filling dinner, serve the rest of the beans as a side salad.',
    ],
  },
  '30-minute-dinner-ideas': {
    image: '/journal/spinach-penne.webp',
    title: 'One pasta dinner, three short tasks',
    steps: [
      'Minutes 0–10. Put water on to boil, wash spinach and slice garlic. Choose a pasta with a short cooking time.',
      'Minutes 10–20. Cook the pasta and soften the garlic in a second pan. Add spinach just long enough to wilt.',
      'Minutes 20–30. Combine everything with reserved pasta water and cheese. If you only have one pan, choose folded quesadillas instead.',
    ],
  },
  'family-dinner-ideas-tonight': {
    image: '/journal/rice-bowl.webp',
    title: 'One base, three finishes',
    steps: [
      'Make rice the shared base. Serve one bowl with avocado and cucumber, another with beans and salsa and a third with an egg.',
      'Let each person choose one topping. That keeps the number of dishes small and makes it clear what everyone actually likes.',
      'Use the same method for pasta night with two sauces and a bowl of grated cheese.',
    ],
  },
  'what-to-do-with-leftover-chicken': {
    image: '/journal/chicken-broccoli.webp',
    title: 'Give cooked chicken a different job',
    steps: [
      'If the chicken is in slices, toss it with broccoli and ginger. Shred smaller pieces for a tortilla filling.',
      'For a small amount, build a soup with beans, broth and vegetables. Add the chicken near the end so it keeps its texture.',
      'Match the existing seasoning. Lemon chicken suits a yogurt wrap, while smoky chicken works well in tacos.',
    ],
  },
  'leftover-rice-recipes': {
    image: '/journal/egg-rice.webp',
    title: 'Three ways to use cooked rice',
    steps: [
      'For fried rice, separate the grains and use a wide pan. Add cooked vegetables and fully set scrambled egg.',
      'For soup, spoon rice into individual bowls before adding broth. That keeps it from absorbing the whole pot.',
      'For a crisp base, press rice into a thin layer in an oiled skillet and let the bottom brown before adding toppings.',
    ],
  },
  'use-leftovers-for-lunch': {
    image: '/journal/chicken-wrap.webp',
    title: 'Pack lunch while dinner is out',
    steps: [
      'Reserve a portion of the filling before assembling dinner. Chicken, beans or roast vegetables all work in a wrap.',
      'Choose the container first. Put wet toppings in a separate cup and pack a tortilla or crisp bread alongside.',
      'Leave a short note on the container with the final step, such as add lime or spoon into pita.',
    ],
  },
  'family-meals-under-15': {
    image: '/journal/quesadilla.webp',
    title: 'A four-person dinner with a $15 ceiling',
    steps: [
      'For a sample basket, allow $3 for tortillas, $3 for beans, $4 for cheese, $3 for vegetables and $2 for salsa.',
      'Check your store prices and tax before buying. If the total passes $15, use a vegetable you already own or skip the jar of salsa.',
      'A $15 meal split four ways is $3.75 per serving. Include any pantry ingredients you want to count in the actual meal cost.',
    ],
  },
  '80-weekly-meal-plan': {
    image: '/journal/tomato-lentils.webp',
    title: 'A sample $80 plan for seven dinners',
    steps: [
      'Set grocery limits of $20 for grains and tortillas, $25 for proteins, $25 for produce and $10 for extras. Check against local prices.',
      'Plan lentil soup, bean tacos, vegetable rice, egg toast, pasta with greens, chickpea bowls and a cleanout skillet.',
      'This example covers dinner ingredients only. Decide how many servings you need before checking pack sizes and substitutions.',
    ],
  },
  'cheap-healthy-dinners': {
    image: '/journal/chickpea-rice.webp',
    title: 'Stretch the ingredients you buy often',
    steps: [
      'Pair canned chickpeas with rice and seasonal vegetables. Make a second dinner of lentils, tomatoes and toast.',
      'Compare frozen and fresh vegetables by the quantity you will actually use. A resealable bag can work well across several meals.',
      'Use lemon, vinegar or toasted spices to change the flavor without buying a separate sauce for every dinner.',
    ],
  },
  'meal-prep-for-busy-parents': {
    image: '/journal/sausage-peppers.webp',
    title: 'Prep components for two short evenings',
    steps: [
      'Slice peppers and onions for a sausage skillet. Reserve some of the vegetables for a second meal of quesadillas.',
      'Make a dressing that works on both a grain bowl and a wrap. Store it separately so people can add their own.',
      'Keep one evening free of prep commitments. An egg dinner or pantry pasta can cover a late change of plans.',
    ],
  },
  '7-day-dinner-planner': {
    image: '/journal/vegetable-rice.webp',
    title: 'A seven-night starting point',
    steps: [
      'Monday, lemon chicken and rice. Tuesday, chicken wraps. Wednesday, vegetable fried rice with eggs.',
      'Thursday, tomato lentils. Friday, lentil tacos. Saturday, broccoli pasta. Sunday, a skillet using the vegetables still on hand.',
      'Move the fastest dish to your busiest night. Cross off rice, pasta, spices and canned items you already own before shopping.',
    ],
  },
  'best-meal-planning-app-for-families': {
    image: '/tour/table.webp',
    title: 'Compare planners with a family test',
    steps: [
      'Ask each planner for one shared dinner with a smaller portion and sauce on the side. Check how many times you have to repeat those preferences.',
      'Change the number of diners and remove one ingredient. See whether the quantities and shopping list still make sense.',
      'Compare the free limits, the cost of a month and the work you still do by hand before choosing a plan.',
    ],
  },
  'mealease-vs-chatgpt-meal-planning': {
    image: '/tour/lemon-chicken.webp',
    title: 'Try the same dinner in both tools',
    steps: [
      'Ask for chicken and rice for two, sauce on the side for one, with an extra serving of rice for lunch. A chat is useful for exploring variations.',
      'In the MealEase example, change the sauce preference and save the rice. Then see how Tuesday’s lunch and Wednesday’s tacos change.',
      'If you only need occasional ideas, a recipe chat may be enough. For repeated decisions, compare the effort of keeping ingredients, servings and feedback together.',
    ],
  },
  'ai-meal-planner-for-budget-groceries': {
    image: '/journal/produce.webp',
    title: 'Give the planner a shopping limit',
    steps: [
      'Set a maximum spend and list what is already paid for. Ask for meals that share a protein, a vegetable and a grain.',
      'Check each suggestion against current pack prices. Count a full bag of rice in the shopping total even if tonight uses one cup.',
      'Switch expensive toppings first. Recalculate the whole basket before deciding whether the plan fits.',
    ],
  },
  'grocery-list-generator-for-meal-plans': {
    image: '/journal/corn-salsa.webp',
    title: 'Turn two dinners into one shopping list',
    steps: [
      'For taco bowls and corn salad, add the quantities together. If each needs a can of beans, start with two cans.',
      'Subtract the can already in the pantry. Your shopping list now needs one can, along with any missing corn, lime and tortillas.',
      'Review units before checking out. A recipe measured in cups may need a different number of packages than you expect.',
    ],
  },
  'dinner-cost-estimator-for-families': {
    image: '/journal/turkey-pasta.webp',
    title: 'Estimate the cost of the servings you eat',
    steps: [
      'Suppose a $6 pack of turkey, $2 of pasta, $3 of sauce and $1 of vegetables make four portions. That is $12 for the meal or $3 each.',
      'If you used half of a $6 pack, count $3 toward the dinner and $6 toward this week’s grocery receipt.',
      'Compare equal numbers of portions. Include delivery fees in the takeout total and subtract any monthly app cost from estimated savings.',
    ],
  },
  'leftover-rotisserie-chicken-ideas': {
    image: '/journal/chicken-wrap.webp',
    title: 'Divide a rotisserie chicken by texture',
    steps: [
      'Use larger slices for rice bowls. Pull smaller pieces into shreds for crisp wraps with lettuce and lemon yogurt.',
      'Stir the final pieces into a vegetable soup or a bean filling. Taste the existing seasoning before adding more.',
      'Decide how many lunches you want before putting the chicken on the table.',
    ],
  },
  'pantry-meals-no-shopping': {
    image: '/journal/tomato-toast.webp',
    title: 'Start with a can and a base',
    steps: [
      'Match beans with toast, tomatoes with pasta or chickpeas with rice. Check for a small amount of oil, herbs or vinegar.',
      'If you have no bread, flatten beans into a warm mash and top with a cooked egg. If you have no eggs, add corn and salsa.',
      'Write down the combination that worked so the next empty-fridge evening has a fallback.',
    ],
  },
  'fridge-cleanout-dinner-ideas': {
    image: '/journal/egg-hash.webp',
    title: 'Sort by texture before cooking',
    steps: [
      'Dice firm cooked potatoes for a hash. Slice the last peppers thinly so they cook quickly. Add delicate greens near the end.',
      'Put a cooked egg over the skillet or roll the vegetables into a tortilla. Keep soft herbs for a fresh finish.',
      'Check the smallest containers first. A spoonful of pesto or salsa can season the whole pan.',
    ],
  },
}
export function guideNote(slug: string) {
  if (!Object.hasOwn(notes, slug)) throw new Error('Missing guide copy for ' + slug)
  return notes[slug]
}
