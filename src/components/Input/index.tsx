import { colors } from "@/theme";
import { Text, TextInput, TextInputProps, View } from "react-native";
import { styles } from "./styles";

type Props = TextInputProps & {
    label: string
}

export function Input({ label, ...rest }: Props) {
    return (
        <View style={styles.container}>
            <Text style={styles.label}>{label}</Text>

            <TextInput
                placeholderTextColor={colors.gray[400]}
                style={styles.input}
                {...rest}
            />
        </View>
    )
}