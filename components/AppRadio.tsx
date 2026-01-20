import { Alert, FlatList, Modal, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import React, { useEffect, useState } from 'react'
import { Emisora } from '@/model/Types'
import { MD3Theme, Searchbar, Text, Switch, Icon } from 'react-native-paper';
import { consultarEmisoras } from '@/helpers/RadioApi';
import EmisoraCard from './EmisoraCard';
import Reproductor from './Reproductor';
import { temaOscuro } from '@/themes/TemaOscuro';
import { temaClaro } from '@/themes/TemaClaro';
import AsyncStorage from '@react-native-async-storage/async-storage';

type AppRadioProps = {
    tema: MD3Theme
    setTema: React.Dispatch<React.SetStateAction<MD3Theme | undefined>>
}

export default function AppRadio({ tema, setTema }: AppRadioProps) {

    const [emisora,setEmisora]=useState<Emisora|undefined>(undefined)
    const [textoBusqueda,setTextoBusqueda] = useState("")
    const [listaEmisoras,setListaEmisoras]=useState<Array<Emisora>>([])
    const [temaOscuroActivado, setTemaOscuroActivado] = useState(tema.dark === true)

    async function cambiarTema() {
        if (temaOscuroActivado) {
            setTema(temaOscuro as MD3Theme)
            await AsyncStorage.setItem('tema', 'oscuro')
        } else {
            setTema(temaClaro as MD3Theme)
            await AsyncStorage.setItem('tema', 'claro')
        }
    }

    useEffect(() => {
        cambiarTema()
    }, [temaOscuroActivado])

    function accionConsultarBusquedas(){

        consultarEmisoras(textoBusqueda)
            .then(consulta=> console.log(consulta))
            .catch(error=> Alert.alert("Error", `Hubo un fallo al consultar la radio. ${error}`))

    }

    function accionConsltarEmisoras(){

        consultarEmisoras(textoBusqueda)
            .then(lista=> setListaEmisoras(lista))
            .catch(error=> Alert.alert("Error", `Hubo un fallo al consultar la radio.{} ${error}`))

    }


  return (
    <SafeAreaView className='flex-1 p-4'>
      <View style={{ alignItems: 'center', padding: 16 }}>
        <Text variant='titleLarge'>Radios del Mundo</Text>
      </View>
      <Searchbar
            value={textoBusqueda}
            onChangeText={setTextoBusqueda}
            onSubmitEditing={accionConsltarEmisoras}
            onIconPress={accionConsltarEmisoras}
            placeholder='Buscar Radio'/>

        <FlatList
            data={listaEmisoras}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
                <EmisoraCard emisora={item} setEmisora={setEmisora} />
            )}
        />

        {emisora && (
            <Modal
                visible={true}
                animationType="slide"
                transparent={true}
            >
                <Reproductor emisora={emisora} setEmisora={setEmisora} />
            </Modal>
        )}

        <View style={{ flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', padding: 8 }}>
            <Icon source='weather-sunny' size={20} color={temaOscuroActivado ? tema.colors.onSurfaceVariant : undefined} />
            <Switch value={temaOscuroActivado} onValueChange={setTemaOscuroActivado} />
            <Icon source='weather-night' size={20} color={!temaOscuroActivado ? tema.colors.onSurfaceVariant : undefined} />
        </View>

    </SafeAreaView>
  )
}