import { Button } from '@/components/Button';
import { HomeHeader, HomeHeaderProps } from '@/components/HomeHeader';
import { List } from '@/components/List';
import { Loading } from '@/components/Loading';
import { Target, TargetProps } from '@/components/Target';
import { useTargetDatabase } from '@/database/useTargetDatabase';
import { useTransactions } from '@/database/useTransactions';
import { numberToCurrency } from '@/utils/numberToCurrency';
import { router, useFocusEffect } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { Alert, StatusBar, View } from 'react-native';

export default function Index() {

    const [isFetching, setIsFetching] = useState(true)
    const [targets, setTargets] = useState<TargetProps[]>([])

    const [summaryDetails, setSummaryDetails] = useState<HomeHeaderProps>({
        total: numberToCurrency(0),
        input: { label: "Entradas", value: numberToCurrency(0) },
        output: { label: "Saídas", value: numberToCurrency(0) },
    })


    const { summary } = useTransactions()

    const { listBySavedValue } = useTargetDatabase()

    async function fetchTargets(): Promise<TargetProps[]> {
        try {
            const response = await listBySavedValue()

            return response.map((item) => ({
                id: String(item.id),
                name: item.name,
                current: numberToCurrency(item.current),
                percentage: item.percentage.toFixed(0) + "%",
                target: numberToCurrency(item.amount)
            }))

        } catch (error) {
            Alert.alert("Erro", "Não foi possível carregar as metas")
            console.log(error)
            return []
        }
    }

    async function fetchSummary(): Promise<HomeHeaderProps> {
        try {
            const response = await summary()
            const input = response?.input ?? 0
            const output = response?.output ?? 0

            return {
                total: numberToCurrency(input + output),
                input: {
                    label: "Entradas",
                    value: numberToCurrency(input)
                },
                output: {
                    label: "Saídas",
                    value: numberToCurrency(output)
                }
            }
        } catch (error) {
            Alert.alert("Erro", "Não foi possível carregar o resumo")
            console.log(error)
            return {
                total: numberToCurrency(0),
                input: { label: "Entradas", value: numberToCurrency(0) },
                output: { label: "Saídas", value: numberToCurrency(0) },
            }
        }
    }

    async function fetchData() {
        const targetDatePromise = fetchTargets()
        const dataSummaryPromise = fetchSummary()
        const [targetData, dataSummary] = await Promise.all([targetDatePromise, dataSummaryPromise])

        setTargets(targetData)
        setSummaryDetails(dataSummary)
        setIsFetching(false)
    }

    useFocusEffect(
        useCallback(() => {
            fetchData()
        }, [])
    )

    if (isFetching) {
        return (<Loading />)
    }

    return (
        <View style={{ flex: 1 }}>
            <StatusBar barStyle={'light-content'} />
            <HomeHeader data={summaryDetails} />

            <List
                title='Metas'
                data={targets}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => <Target data={item} onPress={() => router.navigate(`/in-progress/${item.id}`)} />}
                emptyMessage='Nenhuma meta cadastrada. Toque em "Nova meta" para criar.'
                containerStyle={{ paddingHorizontal: 24 }}
            />

            <View style={{ padding: 24, paddingBottom: 32 }}>
                <Button title='Nova meta' onPress={() => router.navigate("/target")} />
            </View>
        </View>
    );
}
