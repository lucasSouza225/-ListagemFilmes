import { StyleSheet } from 'react-native';
import colors from './colors';

export default StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: colors.background
    },

    header: {
        backgroundColor: colors.primary,
        padding: 20,
        alignItems: 'center'
    },

    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: colors.white
    },

    form: {
        padding: 20,
        backgroundColor: colors.white,
        margin: 10,
        borderRadius: 10
    },

    input: {
        borderWidth: 1,
        borderColor: colors.border,
        padding: 10,
        borderRadius: 5,
        marginBottom: 10
    },

    button: {
        backgroundColor: colors.primary,
        padding: 12,
        borderRadius: 5,
        alignItems: 'center'
    },

    buttonText: {
        color: colors.white,
        fontWeight: 'bold'
    },

    list: {
        flex: 1,
        padding: 10
    },

    filmeItem: {
        backgroundColor: colors.white,
        padding: 15,
        borderRadius: 8,
        marginBottom: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },

    filmeNome: {
        fontSize: 16,
        fontWeight: 'bold'
    },

    filmeGenero: {
        color: colors.primary
    },

    emptyText: {
        textAlign: 'center',
        marginTop: 50,
        color: colors.textLight
    }
});