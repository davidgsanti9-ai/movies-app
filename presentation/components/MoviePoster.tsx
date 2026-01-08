import { router } from 'expo-router';
import { Image, Pressable } from 'react-native';

interface Props {
    movieId: number;
    posterUrl: string;
    smallPoster?: boolean;
    className?: string;

}


const MoviePoster = ({ movieId, posterUrl, smallPoster = false, className }: Props) => {
    return (
        <Pressable
            className={`active: opacity-90 px-2 ${className}`}
            onPress={ 
                () => router.push({ 
                    pathname: '/movie/[id]', 
                    params: { id: movieId }
                })
            }
        >
            <Image
                source={{ uri: posterUrl }}
                className='shadow-lg rounded-2xl w-full h-full'

                style={{
                    width: smallPoster ? 85 : 150,
                    height: smallPoster ? 130 : 250
                }}

                resizeMode='cover'

            />
        </Pressable>
    )
}

export default MoviePoster

