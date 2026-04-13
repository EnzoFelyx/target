import { Button } from "@/components/Button";
import { CurrencyInput } from "@/components/CurrencyInput";
import { Input } from "@/components/Input";
import { PageHeader } from "@/components/PageHeader";
import { TransactionType } from "@/components/TransactionType";
import { colors } from "@/theme/colors";
import { TransactionTypes } from "@/utils/TransactionTypes";
import { useLocalSearchParams } from "expo-router";
import React from "react";
import { View } from "react-native";


export default function Transaction() {

    const [type, setType] = React.useState(TransactionTypes.INPUT)

    const params = useLocalSearchParams<{ id: string }>()

    return (
        <View style={{ flex: 1, backgroundColor: colors.white, padding: 24 }}>
            <PageHeader
                title="Nova transação"
                subtitle="A cada valor guardado você fica mais próximo da sua meta. Se esforce para guardar e evitar retirar"
            />

            <View style={{ marginTop: 32, gap: 24 }}>
                <TransactionType seleted={type} onChange={setType} />
                <CurrencyInput
                    label="Valor (R$)"
                    value={0}
                />
                <Input
                    label="Motivo (opcional)"
                    placeholder="Ex: Investir em CDB de 110% no banco XPTP"
                />
                <Button title="Salvar" />
            </View>
        </View>
    )
}