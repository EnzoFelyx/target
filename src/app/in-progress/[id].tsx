import { List } from "@/components/List";
import { PageHeader } from "@/components/PageHeader";
import { Progress } from "@/components/Progress";
import { Transaction, TransctionProps } from "@/components/Transaction";
import { colors } from "@/theme/colors";
import { router, useFocusEffect, useLocalSearchParams } from "expo-router";
import { Alert, View } from "react-native";

import { Button } from "@/components/Button";
import { Loading } from "@/components/Loading";
import { useTargetDatabase } from "@/database/useTargetDatabase";
import { numberToCurrency } from "@/utils/numberToCurrency";
import { TransactionTypes } from "@/utils/TransactionTypes";
import { useCallback, useState } from "react";

const transactions: TransctionProps[] = [
    {
        id: "1",
        value: "R$ 1.500,00",
        date: "10/06/25",
        description: "Salário",
        type: TransactionTypes.INPUT
    },
    {
        id: "2",
        value: "R$ 200,00",
        date: "12/06/25",
        description: "Conta de luz",
        type: TransactionTypes.OUTPUT
    },
    {
        id: "3",
        value: "R$ 300,00",
        date: "15/06/25",
        description: "Freelance",
        type: TransactionTypes.INPUT
    }
]

export default function InProgress() {

    const [details, setDetails] = useState({
        name: "",
        current: "R$ 0,00",
        target: "R$ 0,00",
        percentage: 0,
    })

    const [isFetching, setIsFetching] = useState(true)

    const params = useLocalSearchParams<{ id: string }>()

    const { showTarget } = useTargetDatabase()

    async function fetchDetails() {
        try {
            const response = await showTarget(Number(params.id))
            if (!response) {
                return Alert.alert("Erro", "Meta não encontrada")
            }
            setDetails({
                name: response.name,
                target: numberToCurrency(response.amount),
                current: numberToCurrency(response.current),
                percentage: response.percentage

            })
        } catch (error) {
            Alert.alert("Erro", "Não foi possível carregar os detalhes da meta")
            console.log(error)
        }
    }

    async function fetchData() {
        const fetchDetailsPromise = fetchDetails()

        await Promise.all([fetchDetailsPromise])
        setIsFetching(false)
    }

    useFocusEffect(
        useCallback(() => {
            fetchData()
        }, [])
    )

    if (isFetching) {
        return <Loading />
    }

    return (
        <View style={{ flex: 1, backgroundColor: colors.white, padding: 24, gap: 32, }}>

            <PageHeader
                title={details.name}
                rightButton={{ icon: "edit", onPress: () => router.navigate(`/target?id=${params.id}`) }}
            />

            <Progress data={details} />

            <List
                title="Transações"
                data={transactions}
                renderItem={({ item }) => <Transaction data={item} onRemove={() => { }} />}
                emptyMessage="Nenhuma transação. Toque em nova transação para guardar seu primeiro dinheiro aqui."
            />

            <Button title="Nova Transação" onPress={() => router.navigate(`/transaction/${params.id}`)} />

        </View>
    )
}