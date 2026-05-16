import React, { useState } from 'react';

import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    FlatList
} from 'react-native';

import { Feather, MaterialIcons, Ionicons } from '@expo/vector-icons';

import styles from '../styles/homeStyles';
import useFilmes from '../hooks/useFilmes';
import FilmeItem from '../components/FilmeItem';
import EmptyState from '../components/EmptyState';

export default function Home() {

    const {
        filmes,
        adicionarFilme,
        removerFilme
    } = useFilmes();

    const [nome, setNome] = useState('');
    const [genero, setGenero] = useState('');

    function handleAdd() {

        adicionarFilme(
            nome,
            genero
        );

        setNome('');
        setGenero('');
    }

    return (
        <View style={styles.container}>

            <View style={styles.header}>
                <Text style={styles.title}>
                     Meus Filmes
                </Text>
            </View>

            <View style={styles.form}>

                <TextInput
                    style={styles.input}
                    placeholder="Nome do filme"
                    value={nome}
                    onChangeText={setNome}
                />

                <TextInput
                    style={styles.input}
                    placeholder="Gênero"
                    value={genero}
                    onChangeText={setGenero}
                />

                <TouchableOpacity
                    style={styles.button}
                    onPress={handleAdd}
                >
                    
                    <Text style={styles.buttonText}>
                        <Feather name="plus" size={18} color="#fff" />
                        Adicionar
                    </Text>
                </TouchableOpacity>

            </View>

            <FlatList
                data={filmes}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <FilmeItem
                        filme={item}
                        onDelete={removerFilme}
                    />
                )}
                ListEmptyComponent={<EmptyState />}
                style={styles.list}
            />

        </View>
    );
}