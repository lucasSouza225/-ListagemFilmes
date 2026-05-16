import React from 'react';
import {
    View,
    Text,
    StyleSheet
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import colors from '../styles/colors';

export default function EmptyState() {
    return (
        <View style={styles.container}>
            <Feather name="film" size={64} color={colors.gray} />
            <Text style={styles.title}>Nenhum filme cadastrado</Text>
            <Text style={styles.subtitle}>
                Toque no botão abaixo para adicionar!
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        padding: 40,
        marginTop: 40,
    },
    title: {
        fontSize: 18,
        color: colors.gray,
        textAlign: 'center',
        fontWeight: '500',
        marginTop: 16,
    },
    subtitle: {
        fontSize: 14,
        color: '#bbb',
        marginTop: 8,
        textAlign: 'center',
    },
});