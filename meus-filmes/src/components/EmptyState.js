import React from 'react';
import { Text } from 'react-native';
import styles from '../styles/homeStyles';

export default function EmptyState() {

    return (
        <Text style={styles.emptyText}>
            Nenhum filme cadastrado
        </Text>
    );
}