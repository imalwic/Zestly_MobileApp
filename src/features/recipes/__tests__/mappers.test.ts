import { extractIngredients, mapMealDetail } from '../mappers';

describe('recipes mappers', () => {
  it('parses strIngredient1..20 and strMeasure1..20 while skipping blanks', () => {
    const ingredients = extractIngredients({
      strIngredient1: ' Salmon ',
      strMeasure1: ' 2 fillets ',
      strIngredient2: 'Lemon',
      strMeasure2: '1/2',
      strIngredient3: '   ',
      strMeasure3: '',
      strIngredient4: null,
      strMeasure4: null,
      strIngredient20: 'Sea Salt',
      strMeasure20: 'pinch',
    });

    expect(ingredients).toEqual([
      { name: 'Salmon', measure: '2 fillets' },
      { name: 'Lemon', measure: '1/2' },
      { name: 'Sea Salt', measure: 'pinch' },
    ]);
  });

  it('returns null when TheMealDB lookup returns meals: null', () => {
    expect(mapMealDetail({ meals: null })).toBeNull();
    expect(mapMealDetail({ meals: [] })).toBeNull();
  });
});
