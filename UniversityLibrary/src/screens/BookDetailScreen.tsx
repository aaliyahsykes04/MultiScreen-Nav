import React, { useContext } from 'react';
//importing react and useContext
//-useContext-  a hook that lets this component read from a Context object w/o needing to pass props down manually through parent components

import { View, Text, Button } from 'react-native';
//core react native ui components:
// view- thi basic layout container (like div in web)
//text - used to display any text on screen (all text must be wrapped in text)
//button - a  simple pressable button compnent w/ a built-in label

import { BookContext } from '../../src/context/BookContext';
//importing the bookcontext created - giving global access
//book list (state) and the dispatch function to trigger states changes



// BookDetailScreen - displays the detail of a single book
// The 'route' prop is automatically provided by React Navigation 
// Typed as 'any' here - would be use RootStackParamList for fill type safety
export default function BookDetailScreen({ route }: any) {
  // Extract the bookId that was passed as a navigation parameter
  // This was set when navigating here: natigation.navigate('Details, {bookId:'1'})
  const { bookId } = route.params;

  //access the global book state and dispatch function from bookContext
  const context = useContext(BookContext);

  //Guard clause - if the context is undefined (this component ws rendered)
  // outside of a BookProvider , render nothing to avoid a crash
  if (!context) return null;

  //Find the specific book in the state array that matches the bookId from the route 
  // use optional chaining (?.) below since find can() can return undefined if no match  
  const book = context.state.books.find((b) => b.id === bookId);

  return (
    <View style={{ padding: 20 }}>

      {/*Display the book's title - uses ?. in case the book wasn't found*/}
      <Text style={{ fontSize: 24 }}>{book?.title}</Text>

      {/*Display checkout status using a ternary:
      if is checkout is true -> show "Checked out", otherwise -> show "Available"*/}
      <Text>Status: {book?.isCheckedOut ? 'Checked Out' : 'Available'}</Text>

      {/*Todo - trigger the reducer in BookContext to flip isCheckedOut*/}
      <Button
        title="Toggle Status"
        onPress={() => context?.dispatch({ type: 'TOGGLE_CHECKOUT', payload: bookId })}
      />
    </View>
  );
}