import React from 'react';
import { SafeAreaView, StyleSheet, Platform, StatusBar, KeyboardAvoidingView } from 'react-native';
import { Header } from './components/Header';


export default function App() {

  return (
    
        <Header totalFilmes={stats.total} />
        
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  keyboardView: {
    flex: 1,
  },
});