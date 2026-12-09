import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { FavouritesScreen } from '../features/favourites/screens/FavouritesScreen';
import { NoteEditorScreen } from '../features/notes/screens/NoteEditorScreen';
import { DetailsScreen } from '../features/recipes/screens/DetailsScreen';
import type { FavouritesStackParamList } from './types';

const Stack = createNativeStackNavigator<FavouritesStackParamList>();

export function FavouritesStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="FavouritesList" component={FavouritesScreen} />
      <Stack.Screen name="Details" component={DetailsScreen} />
      <Stack.Screen name="NoteEditor" component={NoteEditorScreen} />
    </Stack.Navigator>
  );
}
