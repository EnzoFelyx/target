import { Button } from "@/components/Button";
import { CurrencyInput } from "@/components/CurrencyInput";
import { Input } from "@/components/Input";
import { PageHeader } from "@/components/PageHeader";
import { useTargetDatabase } from "@/database/useTargetDatabase";
import { colors } from "@/theme/colors";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, View } from "react-native";

export default function Target() {

    const [isProcessing, setIsProcessing] = useState(false);
    const [name, setName] = useState("");
    const [amount, setAmount] = useState<number | null>(0);

    const params = useLocalSearchParams<{ id: string }>();
    const { createTarget, showTarget, updateTarget } = useTargetDatabase();

    function handleSave() {
        if (!name.trim() || amount === null || amount <= 0) {
            return Alert.alert("Atenção", "Preencha nome e o valor precisar ser maior que zero.");
        }

        setIsProcessing(true);

        if (params.id) {
            update()
        }
        else {
            creatNewMeta()
        }
    }

    async function creatNewMeta() {
        try {
            await createTarget({
                name,
                amount: amount || 0,
            });
            Alert.alert("Nova meta", "Meta criada com sucesso!", [
                {
                    text: "OK",
                    onPress: () => router.back()
                }
            ]);
        } catch (error) {
            Alert.alert("Erro", "Não foi possível criar a meta. Tente novamente.");
        } finally {
            setIsProcessing(false);
        }
    }

    async function update() {
        try {
            await updateTarget({
                id: Number(params.id),
                name,
                amount: amount || 0,
            });
            Alert.alert("Sucesso!", "Meta atualizada com sucesso!", [
                {
                    text: "OK",
                    onPress: () => router.back()
                }
            ]);
        } catch (error) {
            Alert.alert("Erro", "Não foi possível atualizar a meta. Tente novamente.");
            console.log(error)
            setIsProcessing(false);
        }
    }

    async function fetchDetails(id: number) {
        try {
            const response = await showTarget(id);
            setName(response?.name || "");
            setAmount(response?.amount || 0);
        } catch (error) {
            Alert.alert("Erro", "Não foi possível carregar os detalhes da meta. Tente novamente.");
            console.log(error)
        }
    }

    useEffect(() => {
        if (params.id) {
            fetchDetails(Number(params.id));
        }
    }, [params.id])

    return (
        <View style={{ flex: 1, padding: 24, backgroundColor: colors.white }}>

            <PageHeader
                title='Meta'
                subtitle='Economize para alcançar sua meta financeira'
                rightButton={{
                    icon: "edit",
                    onPress: () => console.log("Edit pressed")
                }}
            />

            <View style={{ marginTop: 32, gap: 24 }}>
                <Input
                    label="Nome da meta"
                    placeholder="Ex: Viagem para praia, Apple Watch"
                    onChangeText={setName}
                    value={name}
                />
                <CurrencyInput
                    label="Valor alvo (R$)"
                    value={amount}
                    onChangeValue={setAmount}
                />

                <Button
                    title="Salvar"
                    onPress={handleSave}
                    isProcessing={isProcessing}
                />
            </View>

        </View>
    )
}