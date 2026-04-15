import { Button } from "@/components/Button";
import { CurrencyInput } from "@/components/CurrencyInput";
import { Input } from "@/components/Input";
import { PageHeader } from "@/components/PageHeader";
import { useTargetDatabase } from "@/database/useTargetDatabase";
import { colors } from "@/theme/colors";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, StatusBar, View } from "react-native";

export default function Target() {

    const [isProcessing, setIsProcessing] = useState(false);
    const [name, setName] = useState("");
    const [amount, setAmount] = useState<number | null>(0);

    const params = useLocalSearchParams<{ id: string }>();
    const {
        createTarget,
        showTarget,
        updateTarget,
        removeTarget
    } = useTargetDatabase();

    function handleSave() {
        if (!name.trim() || amount === null || amount <= 0) {
            return Alert.alert("Atenção", "Preencha o nome e informe um valor maior que zero.");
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
            Alert.alert("Sucesso", "Meta atualizada com sucesso!", [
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

    function handleRemove() {
        if (!params.id) {
            return
        }
        Alert.alert("Remover", "Deseja realmente remover essa meta?", [
            { text: "Cancelar", style: "cancel" },
            { text: "Sim", onPress: deleteTarget },

        ])
    }

    async function deleteTarget() {
        try {
            setIsProcessing(true)
            await removeTarget(Number(params.id))
            Alert.alert("Meta", "Meta removida!", [
                { text: "Ok", onPress: () => router.replace("/") }
            ])
        } catch (error) {
            Alert.alert("Erro", "Não foi possível remover a meta.")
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
            <StatusBar barStyle={'dark-content'} />
            <PageHeader
                title='Meta'
                subtitle='Economize para alcançar sua meta financeira'
                rightButton={params.id ? {
                    icon: "delete",
                    onPress: handleRemove
                } : undefined}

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