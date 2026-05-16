import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';

export const Header = ({ totalFilmes }) => {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>🎬 Meus Filmes Favoritos</Text>
      <Text style={styles.subtitle}>
        {totalFilmes} {totalFilmes === 1 ? 'filme' : 'filmes'} na lista
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#6B46C1',
    paddingTop: Platform.OS === 'web' ? 20 : (Platform.OS === 'android' ? 20 : 10),
    paddingBottom: 20,
    paddingHorizontal: 20,
    alignItems: 'center',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    ...Platform.select({
      web: {
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      },
      default: {
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
      },
    }),
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: '#E9D8FD',
    marginTop: 5,
  },
});