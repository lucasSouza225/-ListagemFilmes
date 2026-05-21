import React, { useState } from 'react';

import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    FlatList,
    Modal,
    Animated,
    ImageBackground
} from 'react-native';

import { Feather, MaterialIcons } from '@expo/vector-icons';

import styles from '../styles/homeStyles';
import useFilmes from '../hooks/useFilmes';
import FilmeItem from '../components/FilmeItem';
import EmptyState from '../components/EmptyState';
import todayImage from '../../assets/img/top.jpg'

export default function Home() {

    const {
        filmes,
        adicionarFilme,
        removerFilme,
        toggleAssistido
    } = useFilmes();

    const [modalVisible, setModalVisible] = useState(false);
    const [nome, setNome] = useState('');
    const [genero, setGenero] = useState('');
    const [animacao] = useState(new Animated.Value(0));

    function handleAdd() {
        const success = adicionarFilme(nome, genero);
        if (success) {
            setNome('');
            setGenero('');
            fecharModal();
        }
    }

    function abrirModal() {
        setModalVisible(true);
        Animated.spring(animacao, {
            toValue: 1,
            useNativeDriver: true,
            tension: 50,
            friction: 7
        }).start();
    }

    function fecharModal() {
        Animated.timing(animacao, {
            toValue: 0,
            duration: 200,
            useNativeDriver: true
        }).start(() => {
            setModalVisible(false);
            setNome('');
            setGenero('');
        });
    }

    const scale = animacao.interpolate({
        inputRange: [0, 1],
        outputRange: [0.8, 1]
    });

    const totalFilmes = filmes.length;
    const assistidos = filmes.filter(f => f.assistido).length;
    const naoAssistidos = totalFilmes - assistidos;

    return (
        <View style={styles.container}>

            <ImageBackground 
                source={todayImage} 
                style={styles.header}
                imageStyle={{ borderBottomLeftRadius: 20, borderBottomRightRadius: 20 }}
            >
                <View style={styles.headerContent}>
                    <Text style={styles.title}>
                        Meus Filmes
                    </Text>
                    
                    <View style={styles.statsContainer}>
                        <View style={styles.statItem}>
                            <Feather name="film" size={14} color="#fff" />
                            <Text style={styles.statText}>
                                {totalFilmes}
                            </Text>
                        </View>

                        <View style={styles.statItem}>
                            <Feather name="check-circle" size={14} color="#4CAF50" />
                            <Text style={styles.statText}>
                                {assistidos}
                            </Text>
                        </View>

                        <View style={styles.statItem}>
                            <Feather name="clock" size={14} color="#FF9800" />
                            <Text style={styles.statText}>
                                {naoAssistidos}
                            </Text>
                        </View>
                    </View>
                </View>
            </ImageBackground>

            <FlatList
                data={filmes}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <FilmeItem
                        filme={item}
                        onDelete={removerFilme}
                        onToggleAssistido={toggleAssistido}
                    />
                )}
                ListEmptyComponent={<EmptyState />}
                style={styles.list}
                contentContainerStyle={{ paddingBottom: 80 }}
            />

            <TouchableOpacity
                style={styles.fab}
                onPress={abrirModal}
                activeOpacity={0.8}
            >
                <Feather name="plus" size={24} color="#fff" />
            </TouchableOpacity>

            <Modal
                transparent={true}
                visible={modalVisible}
                animationType="fade"
                onRequestClose={fecharModal}
            >
                <View style={styles.modalOverlay}>
                    <Animated.View style={[styles.modalContainer, { transform: [{ scale }] }]}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>Adicionar Filme</Text>
                            <TouchableOpacity onPress={fecharModal}>
                                <Feather name="x" size={24} color="#fff" />
                            </TouchableOpacity>
                        </View>

                        <View style={styles.modalBody}>
                            <TextInput
                                style={styles.modalInput}
                                placeholder="Nome do filme"
                                placeholderTextColor="#999"
                                value={nome}
                                onChangeText={setNome}
                                autoFocus={true}
                            />

                            <TextInput
                                style={styles.modalInput}
                                placeholder="Gênero"
                                placeholderTextColor="#999"
                                value={genero}
                                onChangeText={setGenero}
                            />

                            <TouchableOpacity
                                style={styles.modalButton}
                                onPress={handleAdd}
                                activeOpacity={0.8}
                            >
                                <Feather name="check" size={18} color="#fff" />
                                <Text style={styles.modalButtonText}>
                                    Adicionar Filme
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </Animated.View>
                </View>
            </Modal>

        </View>
    );
}