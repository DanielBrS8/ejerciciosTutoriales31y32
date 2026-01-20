import { View, Text } from 'react-native'
import React from 'react'
import { Emisora } from '@/model/Types'
import { Avatar, Card, Chip } from 'react-native-paper'

type EmisoraCardProps={
    emisora: Emisora
    setEmisora: React.Dispatch<React.SetStateAction<Emisora | undefined>>
}

export default function EmisoraCard({ emisora, setEmisora }: EmisoraCardProps) {
  return (
    <View className='flex-1 justify-center px-4'>
      <Card mode="elevated" onPress={() => setEmisora(emisora)}>
        <Card.Title title={emisora.nombre} subtitle={`${emisora.pais} (${emisora.idioma})`} left={() => <Avatar.Image size={40} source={{ uri: emisora.icono }} />} />
        <Card.Content>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {emisora.tags.map((tag, index) => (
                <Chip key={index}>{tag}</Chip>
              ))}
            </View>
        </Card.Content>
      </Card>

    
    </View>
  )
}