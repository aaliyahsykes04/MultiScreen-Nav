import React, { lazy } from 'react';
//Importing React and lazy 
//lazy - lets us defer loading a component until it's actually needed (code splittling)
// This improves performance by not loading every screen upfront 


import { createNativeStackNavigator } from '@react-navigation/native-stack';
//createNativeStackNevigator: create a stack-based navigator where screen are 
//layered on top of each other 
//Uses native platorm animations for smother transitons


//Defines the valid routes and their expected parametes for this navigator
//TypeScript uses this to catch mistakes --navigating to scrrens that don't exist , or forgetting to pass a required param

export type RootStackParamList = {
  Catalog: undefined; //The Catalog screen takes no parameters
  Details: { bookId: string }; //Detail screen requires a bookID string
   // Reminder: ONLY pass the ID here!
};


//-- Navigator & Screen Setup--

//Create a typed stack navigator using our RootStackParamList
//The generic type ensures navigation calls are type-safe throughout the app 
const Stack = createNativeStackNavigator<RootStackParamList>();

//lazy import screens= the won't be loaded until the user actually navigate to them 
//Keep the intial app bundle small and startup faster
const BookListScreen = lazy(() => import('../../src/screens/BookListScreen'));
const BookDetailScreen = lazy(() => import('../screens/BookDetailScreen'));


//RootNavigator defines the top-level navigation structure of the app 
//It should be rendered near the root of the component tree, inside a NavigationContainer
export function RootNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Catalog" component={BookListScreen} />
      <Stack.Screen name="Details" component={BookDetailScreen} />
    </Stack.Navigator>
  );
}