import { colors } from "@/theme"
import { MaterialIcons } from "@expo/vector-icons"
import { ColorValue, Pressable, PressableProps, Text } from "react-native"
import { styles } from "./styles"

type Props = PressableProps & {
    isSelect: boolean
    title: string
    icon: keyof typeof MaterialIcons.glyphMap
    selectedColor: ColorValue
}


export function Option({
    isSelect,
    title,
    icon,
    selectedColor,
    ...rest
}: Props) {
    return (
        <Pressable style={[styles.option, isSelect && { backgroundColor: selectedColor }]} {...rest}>
            <MaterialIcons name={icon} size={24} color={isSelect ? colors.white : colors.gray[500]} />
            <Text style={[styles.title, isSelect && { color: colors.white }]}>{title}</Text>
        </Pressable>
    )
}