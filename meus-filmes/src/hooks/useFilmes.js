import { useState } from 'react';
import { Alert } from 'react-native';

export default function useFilmes() {
    const [filmes, setFilmes] = useState([]);

    const adicionarFilme = (nome, genero) => {
        if (!nome?.trim() || !genero?.trim()) {
            Alert.alert('Erro', 'Preencha todos os campos');
            return false;
        }

        const novoFilme = {
            id: Date.now().toString(),
            nome: nome.trim(),
            genero: genero.trim(),
        };

        setFilmes(prev => [novoFilme, ...prev]);
        return true;
    };

    const removerFilme = (id) => {
        setFilmes(prev => prev.filter(filme => filme.id !== id));
    };

    return {
        filmes,
        adicionarFilme,  
        removerFilme      
    };
}