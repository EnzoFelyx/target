import { Button } from '@/components/Button';
import { HomeHeader } from '@/components/HomeHeader';
import { List } from '@/components/List';
import { Target, TargetProps } from '@/components/Target';
import { useTargetDatabase } from '@/database/useTargetDatabase';
import { router, useFocusEffect } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { Alert, StatusBar, View } from 'react-native';

const summary = {
    total: "R$ 2.680,50",
    input: { label: "Entradas", value: "R$ 6,184.70" },
    output: { label: "Saídas", value: "-R$ 858.13" }
}

export default function Index() {

    const targetDatabase = useTargetDatabase()

    const [targets, setTargets] = useState<TargetProps[]>([])

    async function fetchTargets(): Promise<TargetProps[]> {
        try {
            const response = await (await targetDatabase).listBySavedValue()

            return response.map((item) => ({
                id: String(item.id),
                name: item.name,
                current: String(item.current),
                percentage: item.percentage.toFixed(0) + "%",
                target: String(item.amount)
            }))

        } catch (error) {
            Alert.alert("Erro", "Não foi possível carregar as metas")
            console.log(error)
            return []
        }
    }

    async function fetchData() {
        const targetDatePromise = fetchTargets()
        const [targetData] = await Promise.all([targetDatePromise])
        setTargets(targetData)
    }

    useFocusEffect(
        useCallback(() => {
            fetchData()
        }, [])
    )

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
