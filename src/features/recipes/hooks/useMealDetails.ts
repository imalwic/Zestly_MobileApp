import { useAppSelector } from '../../../app/hooks';
import { selectIsFavourite } from '../../favourites/selectors';
import { useGetMealByIdQuery } from '../api/mealApi';

export function useMealDetails(mealId: string) {
  const query = useGetMealByIdQuery(mealId);
  const isFavourite = useAppSelector(selectIsFavourite(mealId));
  const note = useAppSelector((state) => state.notes.byMealId[mealId]);

  return {
    meal: query.data ?? null,
    isLoading: query.isLoading || query.isFetching,
    isError: query.isError,
    refetch: query.refetch,
    isFavourite,
    note,
  };
}
