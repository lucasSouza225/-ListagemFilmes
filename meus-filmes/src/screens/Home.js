import React, { useState } from 'react';



import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    FlatList
} from 'react-native';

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
        <View>

            <Text>
                🎬 Meus Filmes
            </Text>

            <TextInput
                placeholder='Nome'
                value={nome}
                onChangeText={setNome}
            />

            <TextInput
                placeholder='Gênero'
                value={genero}
                onChangeText={setGenero}
            />

            <TouchableOpacity
                onPress={handleAdd}
            >
                <Text>
                    Adicionar
                </Text>
            </TouchableOpacity>

            <FlatList
                data={filmes}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <FilmeItem
                        filme={item}
                        onDelete={removerFilme}
                    />
                )}
                ListEmptyComponent={
                    <EmptyState />
                }
            />

        </View>
    );
}