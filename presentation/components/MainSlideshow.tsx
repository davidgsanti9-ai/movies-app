import { Movie } from '@/infrastructure/interfaces/movie.interface';

import { Text, View } from 'react-native';

interface Props {
    movies: Movie[]
}


const MainSlideshow = ({ movies }: Props) => {
    
    
    
    
    return (
        <View className='h-[250px] w-full justify-center items-center bg-blue-200' >

            <Text>Aqui ira el slide...</Text>

        </View>
    )
}


export default MainSlideshow
