import MovieCast from '@/presentation/components/movie/MovieCastList';
import MovieDescription from '@/presentation/components/movie/MovieDescription';
import MovieHeader from '@/presentation/components/movie/MovieHeader';
import IndicadorCargando from '@/presentation/components/shared/IndicadorCargando';
import { useMovie } from '@/presentation/hooks/useMovie';
import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { ScrollView } from 'react-native';

const MovieScreen = () => {

    const { id } = useLocalSearchParams();

    const { movieQuery } = useMovie( +id );


    if ( movieQuery.isLoading || !movieQuery.data ) {
        return <IndicadorCargando />
    }


    return (
        <ScrollView showsVerticalScrollIndicator={ false } >
            
            <MovieHeader
                originalTitle={ movieQuery.data.originalTitle }
                poster={ movieQuery.data.poster }
                title={ movieQuery.data.title }
            />


            <MovieDescription  movie={ movieQuery.data } />

            <MovieCast movieId={ +id }  />

        </ScrollView>
    )
}

export default MovieScreen;




