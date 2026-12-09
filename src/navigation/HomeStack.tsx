import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { NoteEditorScreen } from '../features/notes/screens/NoteEditorScreen';
import { DetailsScreen } from '../features/recipes/screens/DetailsScreen';
import { HomeScreen } from '../features/recipes/screens/HomeScreen';
import type { HomeStackParamList } from './types';

const Stack = createNativeStackNavigator<HomeStackParamList>();

export function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeList" component={HomeScreen} />
      <Stack.Screen name="Details" component={DetailsScreen} />
      <Stack.Screen name="NoteEditor" component={NoteEditorScreen} />
    </Stack.Navigator>
  );
}
