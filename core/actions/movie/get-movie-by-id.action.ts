import { movieApi } from "@/core/api/movie-api";
import { CompleteMovie } from "@/infrastructure/interfaces/movie.interface";
import { MovieDBMovieDetails } from "@/infrastructure/interfaces/moviedb-response";
import { MovieMapper } from "@/infrastructure/mappers/movie.mapper";


export const getMovieByIdAction = async( id: number | string ): Promise<CompleteMovie> => {

    try {

        const { data } = await movieApi.get<MovieDBMovieDetails>(`/${ id }`);

        console.log('PELICULA HTTP CARGADA');

        return MovieMapper.fromMovieDBMovieDetailsToCompleteMovie( data );


    } catch( error ) {

        console.log( error );
        throw 'Cannot load now playing movies';

    }

}

