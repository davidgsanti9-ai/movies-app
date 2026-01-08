import MainSlideshow from '@/presentation/components/MainSlideshow';
import MovieHorizontalList from '@/presentation/components/MovieHorizontalList';
import { useMovies } from '@/presentation/hooks/useMovies';
import { ActivityIndicator, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const HomeScreen = () => {

    const sageArea = useSafeAreaInsets();
    const { nowPlayingQuery, popularQuery, topRatedQuery, upcomingQuery } = useMovies();

    if (nowPlayingQuery.isLoading) {
        return (
            <View className='justify-center items-center flex-1' >
                <ActivityIndicator
                    color='purple'
                    size={50}
                />
            </View>
        )
    }

    return (
        // <SafeAreaView>
        //     <Text>HomeScreen</Text>
        // </SafeAreaView>

        <ScrollView showsVerticalScrollIndicator={false} >
            <View className='mt-2 pb-10' style={{ paddingTop: sageArea.top }} >
                <Text className='text-3xl font-bold font-Montserrat-Black px-4 mb-2' >MoviesApp</Text>


                <MainSlideshow movies={nowPlayingQuery.data ?? []} />


                <MovieHorizontalList
                    movies={popularQuery.data ?? []}
                    title='Populares'
                    className="mb-5"
                />




                <MovieHorizontalList
                    movies={topRatedQuery.data?.pages.flat() ?? []}
                    title='Mejores calificadas'
                    className="mb-5"
                    loadNextPage={ topRatedQuery.fetchNextPage }
                />




                <MovieHorizontalList
                    movies={upcomingQuery.data ?? []}
                    title='Próximamente'
                    className="mb-5"
                />

                <MovieHorizontalList
                    movies={upcomingQuery.data ?? []}
                    title='Próximamente'
                    className="mb-5"
                />



            </View>
        </ScrollView>



    )






}

export default HomeScreen