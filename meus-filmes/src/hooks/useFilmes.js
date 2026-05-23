// src/hooks/useFilmes.js
import { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import { filmesIniciais } from '../dataBase/db';

export default function useFilmes() {
    const [filmes, setFilmes] = useState([]);

    useEffect(() => {
        carregarFilmesIniciais();
    }, []);

    const carregarFilmesIniciais = () => {

        setFilmes(filmesIniciais);
        

        // if (filmes.length === 0) {
        //     setFilmes(filmesIniciais);
        // }
    };

    const adicionarFilme = (nome, genero) => {
        if (!nome?.trim() || !genero?.trim()) {
            Alert.alert('Erro', 'Preencha todos os campos');
            return false;
        }

        const novoFilme = {
            id: Date.now().toString(),
            nome: nome.trim(),
            genero: genero.trim(),
            assistido: false,
            dataAdicionado: new Date().toISOString(),
        };

        setFilmes(prev => [novoFilme, ...prev]);
        return true;
    };

    const removerFilme = (id) => {
        Alert.alert(
            'Confirmar exclusão',
            'Tem certeza que deseja remover este filme?',
            [
                {
                    text: 'Cancelar',
                    style: 'cancel',
                },
                {
                    text: 'Remover',
                    style: 'destructive',
                    onPress: () => {
                        setFilmes(prev => prev.filter(filme => filme.id !== id));
                        Alert.alert('Sucesso', 'Filme removido com sucesso!');
                    }
                }
            ]
        );
    };

    const toggleAssistido = (id) => {
        setFilmes(prev => prev.map(filme => 
            filme.id === id 
                ? { ...filme, assistido: !filme.assistido }
                : filme
        ));
    };

    return {
        filmes,
        adicionarFilme,  
        removerFilme,
        toggleAssistido
    };
}