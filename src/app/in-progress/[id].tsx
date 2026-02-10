import { colors } from "@/theme/colors";
import { router, useLocalSearchParams } from "expo-router";
import { Button, Text, View } from "react-native";

export default function InProgress() {

    const params = useLocalSearchParams<{ id: string }>()

    return (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.black, gap: 12, }}>
            <Text style={{ color: colors.white }}>Tela In-Progress ID: {params.id}</Text>

            <Button
                title='Voltar'
                onPress={() => router.back()}
            />
        </View>
    )
}