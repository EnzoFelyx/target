import { Button } from "@/components/Button";
import { CurrencyInput } from "@/components/CurrencyInput";
import { Input } from "@/components/Input";
import { PageHeader } from "@/components/PageHeader";
import { TransactionType } from "@/components/TransactionType";
import { useTransactions } from "@/database/useTransactions";
import { colors } from "@/theme/colors";
import { TransactionTypes } from "@/utils/TransactionTypes";
import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import { Alert, View } from "react-native";


export default function Transaction() {

    const [type, setType] = useState(TransactionTypes.INPUT)
    const [observation, setObservation] = useState("")
    const [amount, setAmount] = useState(0)

    const [isCreating, setIsCreating] = useState(false)

    const params = useLocalSearchParams<{ id: string }>()

    const { createTransaction } = useTransactions()

    async function handleCreate() {
        try {
            if (amount <= 0) {
                return Alert.alert("Atenção", "Preencha o valor. A transação deve ser maior que zero.")
            }
            setIsCreating(true)
            await createTransaction({
                target_id: Number(params.id),
                amount: type === TransactionTypes.OUTPUT ? amount * -1 : amount,
                observation
            })
            Alert.alert("Sucesso", "Transação salva com sucesso!", [
                {
                    text: "Ok",
                    onPress: () => router.back()
                }
            ])

        } catch (error) {
            Alert.alert("Erro", "Não foi possível salvar a transação")
            console.log(error)
        } finally {
            setIsCreating(false)
        }
    }

    return (
        <View style={{ flex: 1, backgroundColor: colors.white, padding: 24 }}>
            <PageHeader
                title="Nova transação"
                subtitle="A cada valor guardado você fica mais próximo da sua meta. Esforce-se para guardar e evite retirar."
            />

            <View style={{ marginTop: 32, gap: 24 }}>
                <TransactionType seleted={type} onChange={setType} />
                <CurrencyInput
                    label="Valor (R$)"
                    value={amount}
                    onChangeValue={(value) => setAmount(value ?? 0)}
                />
                <Input
                    label="Motivo (opcional)"
                    placeholder="Ex: Investir em CDB"
                    onChangeText={setObservation}
                    value={observation}
                />
                <Button title="Salvar" onPress={handleCreate} isProcessing={isCreating} />
            </View>
        </View>
    )
}