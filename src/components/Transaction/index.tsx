import { TransactionTypes } from "@/utils/TransactionTypes"
import { Text, TouchableOpacity, View } from "react-native"
import { styles } from "./styles"
import { MaterialIcons } from "@expo/vector-icons"
import { colors } from "@/theme"

export type TransctionProps = {
    id: string
    value: string
    date: string
    description?: string
    type: TransactionTypes
}

type Props = {
    data: TransctionProps
    onRemove: () => void
}

export function Transaction({ data, onRemove }: Props) {
    return (
        <View style={styles.container}>
            <MaterialIcons
                name={data.type === TransactionTypes.INPUT ? "arrow-upward" : "arrow-downward"}
                size={20}
                color={data.type === TransactionTypes.INPUT ? colors.blue[500] : colors.red[400]}
            />
            <View style={styles.info}>
                <Text style={styles.value}>{data.value}</Text>
                <Text numberOfLines={1} style={styles.description}>
                    {data.date} {data.description && `• ${data.description}`}
                </Text>
            </View>

            <TouchableOpacity activeOpacity={0.8} onPress={onRemove} style={{ padding: 4 }}>
                <MaterialIcons name="close" size={18} color={colors.gray[500]} />
            </TouchableOpacity>
        </View>
    )
}