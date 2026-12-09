import type { NavigatorScreenParams } from '@react-navigation/native';

export type AuthStackParamList = {
  Login: { registeredMessage?: string } | undefined;
  Register: undefined;
};

export type RecipeSharedParamList = {
  Details: { mealId: string };
  NoteEditor: { mealId: string; mealName?: string };
};

export type HomeStackParamList = RecipeSharedParamList & {
  HomeList: undefined;
};

export type FavouritesStackParamList = RecipeSharedParamList & {
  FavouritesList: undefined;
};

export type MainTabParamList = {
  Home: NavigatorScreenParams<HomeStackParamList>;
  Favourites: NavigatorScreenParams<FavouritesStackParamList>;
  Profile: undefined;
};

export type RootParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<MainTabParamList>;
};
