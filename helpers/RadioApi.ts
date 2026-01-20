import { Emisoras } from '../model/Types';

const IMAGEN_NO_DISPONIBLE = "https://cdn-icons-png.flaticon.com/512/2748/2748558.png";

export const consultarEmisoras = async (nombre: string): Promise<Emisoras> => {

    const nombreCodificado = encodeURIComponent(nombre);
    const urlEndpoint = `http://162.55.180.156/json/stations/byname/${nombreCodificado}`;

    try {
        const response = await fetch(urlEndpoint, {
            method: 'GET',
            headers: {
                'User-Agent': 'RadiosMundo/1.0'
            }
        });

        if (!response.ok) {
            throw new Error(`Error`);
        }

        const data = await response.json();


        const emisoras: Emisoras = data.map((apiData: any) => {
            return {
                id: apiData.stationuuid, // ID único de la API
                nombre: apiData.name,
                icono: (apiData.favicon && apiData.favicon.trim() !== '') ? apiData.favicon : IMAGEN_NO_DISPONIBLE,
                tags: apiData.tags ? apiData.tags.split(',').slice(0, 8) : [],
                pais: apiData.country,
                codigoPais: apiData.countrycode,
                idioma: apiData.language,
                url: apiData.url_resolved // Usamos url_resolved que es la dirección final del stream
            };
        });

        return emisoras;

    } catch (error) {
        console.error(error);
        return [];
    }
};
