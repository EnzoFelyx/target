import { Button } from '@/components/Button';
import { HomeHeader } from '@/components/HomeHeader';
import { List } from '@/components/List';
import { Target } from '@/components/Target';
import { router } from 'expo-router';
import React from 'react';
import { StatusBar, View } from 'react-native';

const summary = {
    total: "R$ 2.680,50",
    input: { label: "Entradas", value: "R$ 6,184.70" },
    output: { label: "Saídas", value: "-R$ 858.13" }
}

const targets = [
    {
        id: "1",
        name: "Comprar um monitor de 24 polegadas",
        percentage: "60%",
        current: "R$ 1.608,00",
        target: "R$ 2.680,50"
    },
    {
        id: "2",
        name: "Comprar uma macbook m2 Pro",
        percentage: "40%",
        current: "R$ 3.512,00",
        target: "R$ 5.750,50"
    },
    {
        id: "3",
        name: "Fazer uma eurotrip",
        percentage: "75%",
        current: "R$ 5.312,00",
        target: "R$ 7.000,00"
    }
]

export default function Index() {

    return (
        <View style={{ flex: 1 }}>
            <StatusBar barStyle={'light-content'} />
            <HomeHeader data={summary} />

            <List
                title='Metas'
                data={targets}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => <Target data={item} onPress={() => router.navigate(`/in-progress/${item.id}`)} />}
                emptyMessage="Nenhuma meta. Toque em uma nova meta para criar"
                containerStyle={{ paddingHorizontal: 24 }}
            />

            <View style={{ padding: 24, paddingBottom: 32 }}>
                <Button title='Nova meta' onPress={() => router.navigate("/target")} />
            </View>
        </View>
    );
}
