import React, { createContext, useReducer, ReactNode } from 'react';
//importing component from react 
//createContext: creates a Context object for sharing state across components w/o prop drilling 
//useReducer : a hook for managing complex state logic 
//ReactNode: a TypeScript type that represents anything React can render (elements, strings, etc.)




// defines the shape of  Book object ensuring that it has id, title, author, and if it is checked out 
//Shape: the structure of the object - the field it contains and the types of those fields 
export interface Book {
  id: string;
  title: string;
  author: string;
  isCheckedOut: boolean;
}



//Defines the shape of the global state managed by the reducer
//the state object will always have a books field that is an array of book objects 
interface State { books: Book[]; }

//Defines the possible actions that can be dispacted by the reducer
//payload: carries the id of the book to toggle 
type Action = { type: 'TOGGLE_CHECKOUT'; payload: string };


//Mockdata for the library 
const initialState: State = {
  books: [
    { id: '1', title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', isCheckedOut: false },
    { id: '2', title: '1984', author: 'George Orwell', isCheckedOut: false },
    { id: '3', title: 'The Hobbit', author: 'J.R.R. Tolkien', isCheckedOut: false },
  ],
};


/** Reducer Function 
 * The reducer handles state updates based on dispacted actions
 * Takes the current state and an action then returns a new state 
 * it never changes it directly 
 */

//When TOGGLE_CHECKOUT is dispatched find the book with the matching id
//flips its Checkout Value  
//All other books remain unchanged due to the spread operator
function bookReducer(state: State, action: Action): State {
  switch (action.type) {
    case 'TOGGLE_CHECKOUT':
      return {
        ...state,//copies all existing state fields
        books: state.books.map((b) =>
          b.id === action.payload ? { ...b, isCheckedOut: !b. isCheckedOut } : b
        ),//Toggle the matched books and leave the others 
      };

      //Any unrecognized action, return the current state unchanged 
    default: return state;
  }
}


//-- Content SetUp 

// Creates the BookConext with an inital value of undefined 
// The generic type tell TypeScript what shape the contect value will have 
// an object containing the current state and dispatch function 
export const BookContext = createContext<{ state: State; dispatch: React.Dispatch<Action> } | undefined>(undefined);


//BookProvider wraps parts of the app that need access to book state 
// any child component inside this provider can read state or dispatch actions via useContext
export const BookProvider = ({ children }: { children: ReactNode }) => {

    //useReducer wrires together our reducer funtion and inital state
    //returns the current state and a dispatch function to trigger
  const [state, dispatch] = useReducer(bookReducer, initialState);
  return (
    //Makes state and dispatch available to all descendants compononets 
    <BookContext.Provider value={{ state, dispatch }}>
      {children}
    </BookContext.Provider>
  );
};