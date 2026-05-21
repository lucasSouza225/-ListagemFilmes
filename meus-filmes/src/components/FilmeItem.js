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
    onDelete,
    onToggleAssistido
}) {

    return (
        <View style={[
            styles.filmeItem,
            filme.assistido && styles.filmeItemAssistido
        ]}>

            <TouchableOpacity 
                style={styles.checkboxContainer}
                onPress={() => onToggleAssistido(filme.id)}
                activeOpacity={0.7}
            >
                <View style={[
                    styles.checkbox,
                    filme.assistido && styles.checkboxChecked
                ]}>
                    {filme.assistido && (
                        <Feather name="check" size={16} color="#fff" />
                    )}
                </View>
            </TouchableOpacity>

            <View style={styles.filmeInfo}>
                <Text style={[
                    styles.filmeNome,
                    filme.assistido && styles.filmeNomeAssistido
                ]}>
                    {filme.nome}
                </Text>

                <Text style={styles.filmeGenero}>
                    {filme.genero}
                </Text>
            </View>

            <TouchableOpacity
                onPress={() => onDelete(filme.id)}
                style={styles.deleteButton}
            >
                <Feather name="trash-2" size={22} color="#FF6B6B" />
            </TouchableOpacity>

        </View>
    );
}