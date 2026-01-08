import { movieApi } from "@/core/api/movie-api";
import { MovieDBResponse } from "@/infrastructure/interfaces/moviesdb-response";
import { MovieMapper } from "@/infrastructure/mappers/movie.mapper";



interface Options {
    page?: number;
    limit?: number;
}



export const topRatedMoviesAction = async ( { page = 1, limit = 10 }: Options ) => {

    try {


        const { data } = await movieApi.get<MovieDBResponse>(
            '/top_rated',
            {
                params: {
                    page,
                    // limit
                }
            }
            
        );        

        // console.log( JSON.stringify( response.data, null, 2 ) );

        const movies = data.results.map( MovieMapper.resultToMovie );

        return movies;

    } catch( error ) {

        console.log('Se produjo un error');
        console.log( error );

        throw 'Cannot load top rated movies';

    }


}

