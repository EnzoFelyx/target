import { colors } from "@/theme/colors";
import { router, useLocalSearchParams } from "expo-router";
import { Button, Text, View } from "react-native";

export default function Transaction() {

    const params = useLocalSearchParams<{ id: string }>()

    return (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.white, gap: 12, }}>
            <Text style={{ color: colors.white }}>Tela transaction ID: {params.id}</Text>

            <Button
                title='Voltar'
                onPress={() => router.back()}
            />
        </View>
    )
}