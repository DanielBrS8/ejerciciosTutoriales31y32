import { View, Text } from 'react-native'
import React, { useState, useEffect } from 'react'
import { MD3Theme, PaperProvider } from 'react-native-paper';
import { temaClaro } from './themes/TemaClaro';
import { temaOscuro } from './themes/TemaOscuro';
import AppRadio from './components/AppRadio';
import EmisoraCard from './components/EmisoraCard';
import { Emisora } from './model/Types';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {
  const [tema, setTema] = useState<MD3Theme | undefined>(undefined)

  async function cargarTemaInicial() {
    const valorTema = await AsyncStorage.getItem('tema')
    if (valorTema === null || valorTema === 'claro') {
      setTema(temaClaro)
    } else if (valorTema === 'oscuro') {
      setTema(temaOscuro)
    }
  }

  useEffect(() => {
    cargarTemaInicial()
  }, [])

  if (tema === undefined) {
    return <View />
  }

  return (
    <PaperProvider theme={tema}>
      <AppRadio tema={tema} setTema={setTema} />
    </PaperProvider>
  );
}