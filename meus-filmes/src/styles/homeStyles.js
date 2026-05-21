import { StyleSheet } from 'react-native';
import colors from './colors';

export default StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: colors.background
    },

    header: {
        width: '100%',
        height: 150,
        paddingTop: 40,
        paddingBottom: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },

    headerContent: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.3)', // Overlay escuro para contraste
        width: '100%',
        height: '100%',
        paddingTop: 40,
    },

    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: colors.white,
        marginBottom: 8,
        textShadowColor: 'rgba(0, 0, 0, 0.5)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 3,
    },

    statsContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 20,
        marginTop: 8,
    },

    statItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 20,
    },

    statText: {
        color: colors.white,
        fontSize: 12,
        fontWeight: 'bold',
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

    filmeItemAssistido: {
        backgroundColor: '#f0f9f0',
        opacity: 0.8,
    },

    checkboxContainer: {
        marginRight: 12,
    },

    checkbox: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.white,
    },

    checkboxChecked: {
        backgroundColor: colors.success,
        borderColor: colors.success,
    },

    filmeInfo: {
        flex: 1,
    },

    filmeNome: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 4,
    },

    filmeNomeAssistido: {
        textDecorationLine: 'line-through',
        color: colors.textLight,
    },

    filmeGenero: {
        color: colors.primary,
        fontSize: 14,
    },

    deleteButton: {
        padding: 8,
    },

    emptyText: {
        textAlign: 'center',
        marginTop: 50,
        color: colors.textLight
    },

    // Estilos do botão flutuante (FAB)
    fab: {
        position: 'absolute',
        bottom: 20,
        right: 20,
        backgroundColor: colors.primary,
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        zIndex: 999,
    },

    // Estilos do Modal
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },

    modalContainer: {
        backgroundColor: colors.white,
        borderRadius: 10,
        margin: 20,
        width: '90%',
        overflow: 'hidden',
    },

    modalHeader: {
        backgroundColor: colors.primary,
        padding: 15,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    modalTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.white,
    },

    modalBody: {
        padding: 20,
    },

    modalInput: {
        borderWidth: 1,
        borderColor: colors.border,
        padding: 10,
        borderRadius: 5,
        marginBottom: 15,
        fontSize: 16,
    },

    modalButton: {
        backgroundColor: colors.primary,
        padding: 12,
        borderRadius: 5,
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'center',
    },

    modalButtonText: {
        color: colors.white,
        fontWeight: 'bold',
        marginLeft: 8,
    }
});