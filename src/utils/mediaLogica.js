export const getMediaClassificacao = (media) => {
    if (media >= 7) {
        return {
            resultado: 'Aprovado',
            color: 'rgba(66, 200, 42, 1)',
            lightColor: 'rgba(199, 254, 189, 1)'
        }
    }
    else if (media >= 4) {
        return {
            resultado: 'Recuperação',
            color: 'rgba(255, 208, 0, 1)',
            lightColor: 'rgba(252, 235, 156, 1)'
        }
    }
    else {
        return {
            resultado: 'Reprovado',
            color: 'rgba(255, 49, 49, 1)',
            lightColor: 'rgba(255, 168, 168, 1)'
            
        }
    }
}