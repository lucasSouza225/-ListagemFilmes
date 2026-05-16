import React from 'react';
import {
    View,
    Text,
    TouchableOpacity
} from 'react-native';

export default function FilmeItem({
    filme,
    onDelete,
}) {
    return (
        <View>
            <Text>{filme.nome}</Text>

            <Text>
                {filme.genero}
            </Text>

            <TouchableOpacity
                onPress={() =>
                    onDelete(filme.id)
                }
            >
                <Text>❌</Text>
            </TouchableOpacity>
        </View>
    );
}