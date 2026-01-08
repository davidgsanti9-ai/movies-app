import { useMovie } from '@/presentation/hooks/useMovie';
import { FlatList, View } from 'react-native';
import IndicadorCargando from '../shared/IndicadorCargando';
import ActorCard from './ActorCard';

interface Props {
    movieId: (string | number);
}



const MovieCast = ({ movieId }: Props) => {


    const { castQuery } = useMovie(+movieId);


    if (castQuery.isLoading || !castQuery.data) {
        return <IndicadorCargando />;
    }



    return (

        <View className='pb-10 mt-5' >

            <FlatList
                showsHorizontalScrollIndicator={false}
                horizontal
                data={castQuery.data}
                keyExtractor={(item, i) => `${item.id}-${i}`}
                renderItem={({ item }) => <ActorCard actor={item} key={item.id} />}
            />

        </View>

    );



}

export default MovieCast;