import { View, Pressable, Image, Text, Alert } from 'react-native'
import React, { useState, useRef, useEffect } from 'react'
import { Emisora } from '@/model/Types'
import { useTheme, IconButton, Icon } from 'react-native-paper'
import Slider from '@react-native-community/slider'
import { Audio } from 'expo-av'

type ReproductorProps={
    emisora: Emisora
    setEmisora: React.Dispatch<React.SetStateAction<Emisora | undefined>>
}

export default function Reproductor({emisora,setEmisora}:ReproductorProps) {

    const theme = useTheme()
    const radio = useRef(new Audio.Sound())
    const [reproduciendo,setReproduciendo]=useState<boolean|undefined>(false)
    const [volumen, setVolumen] = useState(1)

    function reproducir(){
        radio.current.loadAsync(
            { uri: emisora.url },
            { shouldPlay: true }
        )
        .then(() => setReproduciendo(true))
        .catch(error => Alert.alert("Error", `Error al reproducir: ${error}`))
    }

    function detenerReproduccion(){
        radio.current.unloadAsync()
        setReproduciendo(false)
    }

    useEffect(() => {
        radio.current.setVolumeAsync(volumen)
    }, [volumen])

        function playPulsado(){

            if(reproduciendo===false){

                reproducir()

            }else if(reproduciendo===true){

                detenerReproduccion()

            }

        }

    return (
        <View style={{ flex: 1 }}>
            <Pressable
                style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.4)' }}
                onPress={() => {
                    detenerReproduccion()
                    setEmisora(undefined)
                }}
            />
            <View
                style={{
                    width: '100%',
                    position: 'absolute',
                    bottom: 0,
                    padding: 16,
                    borderTopLeftRadius: 16,
                    borderTopRightRadius: 16,
                    backgroundColor: theme.colors.elevation.level3,
                    alignItems: 'center'
                }}
            >
                <Image
                    source={{ uri: emisora.icono }}
                    style={{ width: '100%', aspectRatio: 1 }}
                    resizeMode='contain'
                />
                <Text style={{ fontSize: 20, fontWeight: 'bold', marginTop: 8, textAlign: 'center' }}>
                    {emisora.nombre}
                </Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
                    <Image
                        source={{ uri: `https://flagsapi.com/${emisora.codigoPais}/flat/32.png` }}
                        style={{ width: 24, height: 24 }}
                    />
                    <Text style={{ marginLeft: 8 }}>{emisora.pais}</Text>
                </View>
                <IconButton
                    icon={reproduciendo ? 'pause-circle' : 'play-circle'}
                    loading={reproduciendo === undefined}
                    iconColor={theme.colors.primary}
                    size={64}
                    onPress={playPulsado}
                />
                <View style={{ flexDirection: 'row', alignItems: 'center', width: '100%' }}>
                    <Icon source='volume-low' size={22} color={theme.colors.onSurfaceVariant} />
                    <Slider
                        style={{ flex: 1 }}
                        minimumValue={0}
                        maximumValue={1}
                        step={0.01}
                        value={volumen}
                        onValueChange={setVolumen}
                    />
                    <Icon source='volume-high' size={22} color={theme.colors.onSurfaceVariant} />
                </View>
            </View>
        </View>
    )
}