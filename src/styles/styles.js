import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F0F4F8',
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        padding: 20,
    },
    titulo: {
        fontSize: 35,
        fontWeight: 'bold',
        color: '#2196F3',
        textAlign: 'center',
        marginBottom: 30,
    },
    cardnotas: {
        backgroundColor: '#FFFFFF',
        borderRadius: 15,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 5,
    },
    subtitulo: {
        fontSize: 16,
        fontWeight: '400',
        color: '#000000ff',
        marginBottom: 15,
        textAlign: 'center',
    },
    inputGroup: {
        marginBottom: 20,
    },
    input: {
        backgroundColor: '#F9F9F9',
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: 8,
        padding: 12,
        marginBottom: 10,
        fontSize: 16,
    },
    button: {
        alignItems: 'center',
    },
    botaoCalcular: {
        backgroundColor: '#2196F3',
        width: '100%',
        paddingVertical: 15,
        borderRadius: 10,
        alignItems: 'center',
    },
    botaoLimpar: {
        backgroundColor: '#FF5252', 
        width: '100%',
        paddingVertical: 15,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 15, 
    },
    txtBotao: {
        color: '#FFF',
        fontSize: 20,
        fontWeight: 'bold',
    },
    content2: {
        flex: 1,
        justifyContent: 'center',
        padding: 20,
    },
    media: {
        fontSize: 35,
        fontWeight: 'bold',
        textAlign: 'center',
        marginTop: 10,
        marginBottom: 5,
    },
    resultadoMedia: {
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 30,
        textTransform: 'uppercase', 
    },
    botaoVoltar: {
        width: '100%',
        paddingVertical: 15,
        borderRadius: 10,
        alignItems: 'center',
    }
});

export default styles;