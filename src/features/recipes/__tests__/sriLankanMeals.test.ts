import {
  getSriLankanMealById,
  getSriLankanMealsByCategory,
  isSriLankanCategory,
  SRI_LANKAN_CATEGORIES,
  SRI_LANKAN_MEALS,
} from '../data/sriLankanMeals';
import { resolveMealImageSource } from '../mealThumbnails';

describe('Sri Lankan & Chinese recipes catalog', () => {
  it('exposes 4 Sri Lankan categories plus Chinese category', () => {
    expect(SRI_LANKAN_CATEGORIES.map((c) => c.name)).toEqual([
      'Rice & Curry',
      'Kottu & Roti',
      'Hoppers & Breakfast',
      'Desserts & Sweets',
      'Chinese',
    ]);
    expect(SRI_LANKAN_MEALS.length).toBeGreaterThanOrEqual(55);
    expect(isSriLankanCategory('Rice & Curry')).toBe(true);
    expect(isSriLankanCategory('Desserts & Sweets')).toBe(true);
    expect(isSriLankanCategory('Chinese')).toBe(true);
    expect(isSriLankanCategory('Beef')).toBe(false);
  });

  it('includes expanded Sri Lankan dishes and desserts', () => {
    const riceAndCurry = getSriLankanMealsByCategory('Rice & Curry').map((m) => m.id);
    expect(riceAndCurry).toEqual(
      expect.arrayContaining([
        'sl-rice-curry',
        'sl-polos-curry',
        'sl-wambatu-moju',
        'sl-crab-curry',
        'sl-devilled-chicken',
        'sl-biryani',
        'sl-mutton-curry',
        'sl-cashew-curry',
        'sl-beetroot-curry',
        'sl-pork-curry',
      ]),
    );

    const kottuAndRoti = getSriLankanMealsByCategory('Kottu & Roti').map((m) => m.id);
    expect(kottuAndRoti).toEqual(
      expect.arrayContaining([
        'sl-kottu',
        'sl-mutton-kottu',
        'sl-isso-wade',
        'sl-elawalu-roti',
        'sl-seeni-sambol-paan',
      ]),
    );

    const breakfast = getSriLankanMealsByCategory('Hoppers & Breakfast').map((m) => m.id);
    expect(breakfast).toEqual(
      expect.arrayContaining([
        'sl-pittu',
        'sl-milk-hoppers',
        'sl-thosai',
        'sl-ulundu-wade',
        'sl-kola-kenda',
      ]),
    );

    const desserts = getSriLankanMealsByCategory('Desserts & Sweets').map((m) => m.id);
    expect(desserts).toEqual(
      expect.arrayContaining([
        'sl-watalappan',
        'sl-kalu-dodol',
        'sl-kevum',
        'sl-aluwa',
        'sl-kiri-toffee',
        'sl-bibikkan',
        'sl-kokis',
        'sl-pani-pol',
        'sl-curd-treacle',
        'sl-thala-guli',
        'sl-sago-pudding',
        'sl-aasmi',
        'sl-aggala',
      ]),
    );
  });

  it('includes Chinese dishes under the Chinese category', () => {
    const chinese = getSriLankanMealsByCategory('Chinese');
    expect(chinese.length).toBe(8);
    expect(chinese.map((m) => m.id)).toEqual(
      expect.arrayContaining([
        'cn-fried-rice',
        'cn-sweet-sour-chicken',
        'cn-beef-broccoli',
        'cn-beef-lo-mein',
      ]),
    );
  });

  it('returns full recipe details and null for unknown ids', () => {
    const kottuDetail = getSriLankanMealById('sl-kottu');
    expect(kottuDetail?.area).toBe('Sri Lankan');
    expect(kottuDetail?.ingredients.length).toBeGreaterThan(0);

    const friedRice = getSriLankanMealById('cn-fried-rice');
    expect(friedRice?.area).toBe('Chinese');
    expect(friedRice?.ingredients.length).toBeGreaterThan(0);

    expect(getSriLankanMealById('non-existent-id')).toBeNull();
  });

  it('resolves local Sri Lankan thumbnails and remote URLs', () => {
    const localSrc = resolveMealImageSource('local:pittu.jpg');
    expect(localSrc).toBeDefined();

    const remoteSrc = resolveMealImageSource('https://www.themealdb.com/images/media/meals/test.jpg');
    expect(remoteSrc).toEqual({
      uri: 'https://www.themealdb.com/images/media/meals/test.jpg',
    });
  });
});
