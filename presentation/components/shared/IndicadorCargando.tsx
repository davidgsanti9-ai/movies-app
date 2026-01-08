import { ActivityIndicator, Text, View } from 'react-native'


const IndicadorCargando = () => {
    return (
        <View className='flex flex-1 justify-center items-center' >
            <Text className='mb-4' >Espere por favor</Text>
            <ActivityIndicator color="purple" size={30} />
        </View>
    )
}

export default IndicadorCargando
