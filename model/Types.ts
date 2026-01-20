export type Emisora={

    id:string,
    nombre:string,
    icono:string,
    tags:Array<string>,
    pais:string,
    codigoPais:string,
    idioma:string,
    url:string,

}

export type Emisoras=Array<Emisora>
