import { FALLBACK_MEALS } from './fallbackData';

export const WORST_CASE_TOTAL_INDEX_COUNT = 1284;

const BASE_THUMB_A = FALLBACK_MEALS[0].strMealThumb;
const BASE_THUMB_B = FALLBACK_MEALS[1].strMealThumb;
const BASE_THUMB_C = FALLBACK_MEALS[2].strMealThumb;
const BASE_THUMB_D = FALLBACK_MEALS[3].strMealThumb;

export const WORST_CASE_MEALS = [
  {
    idMeal: 'wc-01',
    strMeal:
      'Braised Caramelized Shallot & Wild Mushroom Bourguignon Over Saffron Polenta with Preserved Lemon Gremolata',
    strCategory: 'Beef',
    strArea: 'French',
    strMealThumb: BASE_THUMB_A,
    strTags:
      'SlowCooked,ultra-long-unbreakable-culinary-classification-token-2026,Winter',
    strYoutube: 'https://www.youtube.com/watch?v=4aZr5hZXP_s',
    strInstructions:
      'Pat the chuck beef completely dry before searing in small batches.\r\nDeglaze with red wine, add pearl onions, thyme sprigs, and braised mushrooms until glossy and deeply savory.',
  },
  {
    idMeal: 'wc-02',
    strMeal: 'Crème Brûlée à la Fleur d’Oranger & Agrumes Confits',
    strCategory: 'Dessert',
    strArea: 'French',
    strMealThumb: BASE_THUMB_D,
    strTags: 'Pastry,Custard',
    strYoutube: '',
    strInstructions:
      'Steep split vanilla pod in heavy cream.\r\nWhisk yolks with superfine sugar and orange blossom water before baking in a gentle water bath.',
  },
  {
    idMeal: 'wc-03',
    strMeal: '親子丼 (Oyakodon Chicken & Egg Rice Bowl)',
    strCategory: 'Chicken',
    strArea: 'Japanese',
    strMealThumb: BASE_THUMB_A,
    strTags: 'RiceBowl,ComfortFood',
    strYoutube: '',
    strInstructions:
      'Simmer sliced onion and chicken thigh in dashi, mirin, and soy sauce.\r\nPour beaten eggs gently around the pan and serve over hot steamed rice.',
  },
  {
    idMeal: 'wc-04',
    strMeal: 'Ö',
    strCategory: 'Vegetarian',
    strArea: 'Turkish',
    strMealThumb: BASE_THUMB_B,
    strTags: '',
    strYoutube: '',
    strInstructions: '',
  },
  {
    idMeal: 'wc-05',
    strMeal: 'Μουσακάς (Traditional Roasted Eggplant & Cinnamon Ragù Moussaka)',
    strCategory: 'Beef',
    strArea: 'Greek',
    strMealThumb: BASE_THUMB_B,
    strTags: 'Baked,Mediterranean',
    strYoutube: '',
    strInstructions:
      'Salt and roast thick eggplant slices until golden.\r\nLayer with cinnamon-spiced lamb ragu and silky nutmeg bechamel.',
  },
  {
    idMeal: 'wc-06',
    strMeal:
      'ultralongunbreakablecontinuousrecipenamewithoutspacesforstresswrappingverification2026edition',
    strCategory: 'Seafood',
    strArea: 'Portuguese',
    strMealThumb: BASE_THUMB_C,
    strTags: 'StressTest,Coastal',
    strYoutube: '',
    strInstructions:
      'Checks that unbreakable tokens wrap cleanly inside tight card headings without expanding mobile grids past 390px.',
  },
  ...Array.from({ length: 20 }, (_, index) => {
    const sample = FALLBACK_MEALS[index % FALLBACK_MEALS.length];
    return {
      ...sample,
      idMeal: `wc-${String(index + 7).padStart(2, '0')}`,
      strMeal: `${sample.strMeal} — Batch #${index + 7}`,
      strInstructions:
        index % 4 === 0
          ? ''
          : sample.strInstructions,
      strCategory: index % 5 === 0 ? '' : sample.strCategory,
      strArea: index % 6 === 0 ? '' : sample.strArea,
    };
  }),
];
