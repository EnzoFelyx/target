import { List } from "@/components/List";
import { PageHeader } from "@/components/PageHeader";
import { Progress } from "@/components/Progress";
import { Transaction, TransctionProps } from "@/components/Transaction";
import { colors } from "@/theme/colors";
import { router, useLocalSearchParams } from "expo-router";
import { View } from "react-native";

import { TransactionTypes } from "@/utils/TransactionTypes";
import { Button } from "@/components/Button";

const Details = {
    current: "R$ 1.500,00",
    target: "R$ 5.000,00",
    percentage: 30
}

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

    const params = useLocalSearchParams<{ id: string }>()

    return (
        <View style={{ flex: 1, backgroundColor: colors.white, padding: 24, gap: 32, }}>
            <PageHeader
                title="Apple Watch"
                rightButton={{ icon: "edit", onPress: () => { } }}
            />

            <Progress data={Details} />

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