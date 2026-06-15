import React from "react";
import { View, Text, TouchableOpacity, SafeAreaView } from "react-native";
import styles from '../styles/styles';
import { getMediaClassificacao } from '../utils/mediaLogica';

export default function ResultMediaScreen({ navigation, route }) {
    const { media } = route.params;
    const classificacao = getMediaClassificacao(media);

    return (
        <SafeAreaView style={styles.container}>
           <View style={[styles.content2, { backgroundColor: classificacao.lightColor }]}>
                <View style={styles.cardnotas}>
                    <Text style={[styles.media, { color: classificacao.color }]}>Média: {media}</Text>
                    <Text style={[styles.resultadoMedia, { color: classificacao.color }]}>{classificacao.resultado}</Text>
                    <View style={styles.button}>
                        <TouchableOpacity
                            style={[styles.botaoVoltar, {backgroundColor: classificacao.color}]}   
                            onPress={() => navigation.navigate('Media')}                            
                        >
                            <Text style={styles.txtBotao}>Voltar</Text>
                        </TouchableOpacity>
                    </View>
                </View>
           </View>
        </SafeAreaView>
    )
}


