import { Button } from "@/components/Button";
import { CurrencyInput } from "@/components/CurrencyInput";
import { Input } from "@/components/Input";
import { PageHeader } from "@/components/PageHeader";
import { colors } from "@/theme/colors";
import { router } from "expo-router";
import { View } from "react-native";

export default function Target() {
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
                <Input label="Nome da meta" placeholder="Ex: Viagem para praia, Apple Watch" />
                <CurrencyInput label="Valor alvo (R$)" value={24000.23} placeholder="Ex: Viagem para praia, Apple Watch" />
                
                <Button title="Salvar" />
            </View>

        </View>
    )
}