import { movieApi } from "@/core/api/movie-api";
import { MovieDBResponse } from "@/infrastructure/interfaces/moviesdb-response";
import { MovieMapper } from "@/infrastructure/mappers/movie.mapper";

export const nowPlayingAction = async () => {

    try {


        const { data } = await movieApi.get<MovieDBResponse>('/now_playing');        

        // console.log( JSON.stringify( response.data, null, 2 ) );

        const movies = data.results.map( MovieMapper.resultToMovie );

        return movies;

    } catch( error ) {

        console.log('Se produjo un error');
        console.log( error );

        throw 'Cannot load now playing movies';

    }


}









