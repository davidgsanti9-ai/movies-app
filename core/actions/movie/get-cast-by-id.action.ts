import { movieApi } from "@/core/api/movie-api";
import { CastResponse } from "@/infrastructure/interfaces/cast-response";
import { Cast } from "@/infrastructure/interfaces/cast.interface";
import { CastMapper } from "@/infrastructure/mappers/cast.mapper";


export const getCastByIdAction = async( id: number | string ): Promise<Cast[]> => {

    try {

        const { data } = await movieApi.get<CastResponse>(`/${ id }/credits`);

        console.log('ACTORES CARGADOS...');

        return data.cast.map( (actor) => { return CastMapper.fromCastMDBToCast( actor ) });


    } catch( error ) {

        console.log( error );
        throw 'Cannot load cast';

    }

}
