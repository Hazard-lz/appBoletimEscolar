import React from "react";
import  { useState } from "react";
import { View, Text, TouchableOpacity, SafeAreaView, Alert, TextInput } from "react-native";
import styles from '../styles/styles';

export default function TelaMediaScreen({ navigation }) {

    const [n1, setN1] = useState('');
    const [n2, setN2] = useState('');
    const [n3, setN3] = useState('');
    const [n4, setN4] = useState('');

    const clear = () => {
        setN1("");
        setN2("");
        setN3("");
        setN4("");
    }

    function calcularMedia() {
        
        const nota1 = parseFloat(n1.replace(',', '.'));
        const nota2 = parseFloat(n2.replace(',', '.'));
        const nota3 = parseFloat(n3.replace(',', '.'));
        const nota4 = parseFloat(n4.replace(',', '.'));

        if (isNaN(nota1) || isNaN(nota2) || isNaN(nota3) || isNaN(nota4)) {
            Alert.alert('Erro', 'Preencha todas as notas');
            return;
        }

        const mediaCalculada = (nota1 + nota2 + nota3+ nota4) / 4;
        navigation.navigate('Result', { media: mediaCalculada });

    }
    
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.titulo}>Boletim Escolar</Text>
                <View style={styles.cardnotas}>
                    <Text style={styles.subtitulo}>Digite as 4 notas</Text>
                    <View style={styles.inputGroup}>
                        <TextInput
                            style={styles.input}
                            placeholder="Nota 1"
                            keyboardType="numeric"
                            value={n1}
                            onChangeText={setN1}
                        />
                        <TextInput
                            style={styles.input}
                            placeholder="Nota 2"
                            keyboardType="numeric"
                            value={n2}
                            onChangeText={setN2}
                        />
                        <TextInput
                            style={styles.input}
                            placeholder="Nota 3"
                            keyboardType="numeric"
                            value={n3}
                            onChangeText={setN3}
                        />
                        <TextInput
                            style={styles.input}
                            placeholder="Nota 4"
                            keyboardType="numeric"
                            value={n4}
                            onChangeText={setN4}
                        />
                    </View>
                    <View style={styles.button}>
                        <TouchableOpacity
                            style={styles.botaoCalcular}   
                            onPress={calcularMedia}                            
                        >
                            <Text style={styles.txtBotao}>Calcular média</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={styles.button}>
                        <TouchableOpacity
                            style={styles.botaoLimpar}   
                            onPress={clear}                            
                        >
                            <Text style={styles.txtBotao}>Limpar</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </SafeAreaView>
    )
}


