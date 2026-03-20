import React, { useContext } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BookContext } from '../context/BookContext';
import { RootStackParamList } from '../navigation/RootNavigtion';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Catalog'>;

export default function BookListScreen() {
  const context = useContext(BookContext);
  const navigation = useNavigation<NavigationProp>();

  if (!context) return null;

  return (
    <View style={{ padding: 20 }}>
      {context.state.books.map((book) => (
        <TouchableOpacity
          key={book.id}
          onPress={() => navigation.navigate('Details', { bookId: book.id })}
        >
          <Text style={{ fontSize: 18, marginBottom: 10 }}>{book.title}</Text>
          <Text>{book.author}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}