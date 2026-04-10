import { colors } from "@/theme/colors";
import { router } from "expo-router";
import { Button, Text, View } from "react-native";

export default function Target() {
    return (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.white }}>
            <Text style={{ color: colors.white }}>Tela target</Text>
            <Button
                title='Voltar'
                onPress={() => router.back()}
            />
        </View>
    )
}