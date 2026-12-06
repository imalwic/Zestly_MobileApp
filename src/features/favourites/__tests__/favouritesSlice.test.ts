import {
  addFavourite,
  favouritesReducer,
  removeFavourite,
  toggleFavourite,
  type FavouritesState,
} from '../favouritesSlice';

const sampleMeal = {
  id: '52772',
  name: 'Teriyaki Chicken Casserole',
  thumbnail: 'https://www.themealdb.com/images/media/meals/wvpsxx1468256321.jpg',
  category: 'Chicken',
};

describe('favouritesSlice', () => {
  it('adds a meal to favourites', () => {
    const state = favouritesReducer(undefined, addFavourite(sampleMeal));
    expect(state.items['52772']).toEqual(sampleMeal);
  });

  it('removes a meal from favourites', () => {
    const initial: FavouritesState = { items: { '52772': sampleMeal } };
    const state = favouritesReducer(initial, removeFavourite('52772'));
    expect(state.items['52772']).toBeUndefined();
  });

  it('returns to the original state when toggled twice', () => {
    const initial: FavouritesState = { items: {} };
    const afterAdd = favouritesReducer(initial, toggleFavourite(sampleMeal));
    expect(afterAdd.items['52772']).toEqual(sampleMeal);

    const afterRemove = favouritesReducer(afterAdd, toggleFavourite(sampleMeal));
    expect(afterRemove).toEqual(initial);
  });
});
