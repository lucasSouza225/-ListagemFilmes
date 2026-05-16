import React from 'react';
import {
    View,
    Text,
    TouchableOpacity
} from 'react-native';

import { Feather } from '@expo/vector-icons';

import styles from '../styles/homeStyles';

export default function FilmeItem({
    filme,
    onDelete
}) {

    return (
        <View style={styles.filmeItem}>

            <View style={styles.filmeInfo}>
                <Text style={styles.filmeNome}>
                    {filme.nome}
                </Text>

                <Text style={styles.filmeGenero}>
                    {filme.genero}
                </Text>
            </View>

            <TouchableOpacity
                onPress={() => onDelete(filme.id)}
            >
                <Feather name="trash-2" size={22} color="#FF6B6B" />
            </TouchableOpacity>

        </View>
    );
}