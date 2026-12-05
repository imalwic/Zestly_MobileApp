import {
  getSriLankanMealById,
  getSriLankanMealsByCategory,
  isSriLankanCategory,
  SRI_LANKAN_CATEGORIES,
  SRI_LANKAN_MEALS,
} from '../data/sriLankanMeals';
import { resolveMealImageSource } from '../mealThumbnails';

describe('Sri Lankan recipes catalog', () => {
  it('exposes only Sri Lankan categories including Sri Lankan desserts', () => {
    expect(SRI_LANKAN_CATEGORIES.map((c) => c.name)).toEqual([
      'Rice & Curry',
      'Kottu & Roti',
      'Hoppers & Breakfast',
      'Desserts & Sweets',
    ]);
    expect(SRI_LANKAN_MEALS.length).toBeGreaterThanOrEqual(20);
    expect(SRI_LANKAN_MEALS.every((m) => m.area === 'Sri Lankan')).toBe(true);
    expect(isSriLankanCategory('Rice & Curry')).toBe(true);
    expect(isSriLankanCategory('Desserts & Sweets')).toBe(true);
    expect(isSriLankanCategory('Seafood')).toBe(false);
    expect(isSriLankanCategory('Beef')).toBe(false);
  });

  it('includes authentic Sri Lankan desserts under Desserts & Sweets', () => {
    const desserts = getSriLankanMealsByCategory('Desserts & Sweets');
    const ids = desserts.map((d) => d.id);
    expect(ids).toEqual(
      expect.arrayContaining([
        'sl-watalappan',
        'sl-kalu-dodol',
        'sl-kevum',
        'sl-aluwa',
        'sl-kiri-toffee',
        'sl-bibikkan',
        'sl-kokis',
      ]),
    );
  });

  it('returns full recipe details for Sri Lankan meals and null for unknown ids', () => {
    const kottuDetail = getSriLankanMealById('sl-kottu');
    expect(kottuDetail?.area).toBe('Sri Lankan');
    expect(kottuDetail?.ingredients.length).toBeGreaterThan(0);
    expect(kottuDetail?.instructions.length).toBeGreaterThan(20);

    expect(getSriLankanMealById('non-existent-id')).toBeNull();
  });

  it('resolves local Sri Lankan thumbnails and remote URLs', () => {
    const localSrc = resolveMealImageSource('local:watalappan.jpg');
    expect(localSrc).toBeDefined();

    const remoteSrc = resolveMealImageSource('https://www.themealdb.com/images/media/meals/test.jpg');
    expect(remoteSrc).toEqual({
      uri: 'https://www.themealdb.com/images/media/meals/test.jpg',
    });
  });
});
