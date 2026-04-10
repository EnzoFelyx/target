import { colors } from "@/theme";
import { Text, TextInput, View } from "react-native";
import Input, { CurrencyInputProps } from "react-native-currency-input";
import { styles } from "./styles";

type Props = CurrencyInputProps & {
    label: string
}

export function CurrencyInput({ label, ...rest }: Props) {
    return (
        <View style={styles.container}>
            <Text style={styles.label}>{label}</Text>

            <Input
                placeholderTextColor={colors.gray[400]}
                prefix="R$ "
                delimiter="."
                separator=","
                precision={2}
                minValue={0}
                style={styles.input}
                {...rest}
            />
        </View>
    )
}