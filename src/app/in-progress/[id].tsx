import { List } from "@/components/List";
import { PageHeader } from "@/components/PageHeader";
import { Progress } from "@/components/Progress";
import { Transaction, TransctionProps } from "@/components/Transaction";
import { colors } from "@/theme/colors";
import { router, useFocusEffect, useLocalSearchParams } from "expo-router";
import { Alert, StatusBar, View } from "react-native";

import { Button } from "@/components/Button";
import { Loading } from "@/components/Loading";
import { useTargetDatabase } from "@/database/useTargetDatabase";
import { useTransactions } from "@/database/useTransactions";
import { formatDateTime } from "@/utils/formatDateTime";
import { numberToCurrency } from "@/utils/numberToCurrency";
import { TransactionTypes } from "@/utils/TransactionTypes";
import { useCallback, useState } from "react";

export default function InProgress() {

    const [details, setDetails] = useState({
        name: "",
        current: "R$ 0,00",
        target: "R$ 0,00",
        percentage: 0,
    })

    const { listByTargetId, removeTargetId } = useTransactions()

    const [transactions, setTransactions] = useState<TransctionProps[]>([])

    const [isFetching, setIsFetching] = useState(true)

    const params = useLocalSearchParams<{ id: string }>()

    const { showTarget } = useTargetDatabase()

    async function fetchTargetDetails() {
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

    async function fetchTransactions() {
        try {
            const response = await listByTargetId(Number(params.id))
            setTransactions(response.map((item) => ({
                id: String(item.id),
                value: numberToCurrency(item.amount),
                date: formatDateTime(item.created_at),
                description: item.observation,
                type: item.amount < 0 ? TransactionTypes.OUTPUT : TransactionTypes.INPUT
            }))
            )

        } catch (error) {
            Alert.alert("Erro", "Não foi possível carregar as transações")
            console.log(error)
        }
    }

    async function fetchData() {
        const fetchDetailsPromise = fetchTargetDetails()
        const fetchTransactionsPromise = fetchTransactions()

        await Promise.all([fetchDetailsPromise, fetchTransactionsPromise])
        setIsFetching(false)
    }

    function handleTransactionRemove(id: string) {
        Alert.alert("Remover", "Deseja realmente remover essa transação?", [
            { text: "Cancelar", style: "cancel" },
            { text: "Sim", onPress: () => transactionRemove(id) },
        ])
    }

    async function transactionRemove(id: string) {
        try {
            await removeTargetId(Number(id))
            fetchData()
            Alert.alert("Sucesso", "Transação removida com sucesso")
        } catch (error) {
            Alert.alert("Erro", "Não foi possível remover a transação.")
            console.log(error)
        }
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
            <StatusBar barStyle={'dark-content'} />
            <PageHeader
                title={details.name}
                rightButton={{ icon: "edit", onPress: () => router.navigate(`/target?id=${params.id}`) }}
            />

            <Progress data={details} />

            <List
                title="Transações"
                data={transactions}
                renderItem={({ item }) => <Transaction data={item} onRemove={() => handleTransactionRemove(item.id)} />}
                emptyMessage='Nenhuma transação. Toque em "Nova transação" para guardar o primeiro valor.'
            />

            <Button title="Nova transação" onPress={() => router.navigate(`/transaction/${params.id}`)} />

        </View>
    )
}