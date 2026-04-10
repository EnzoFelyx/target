import { colors } from "@/theme/colors";
import { LinearGradient } from "expo-linear-gradient";
import { Text, View } from "react-native";
import { Separator } from "../Separator";
import { styles } from "./styles";
import { Summary } from "../Summary";

export type HomeHeaderProps = {
    total: string
}

type Props = {
    data: HomeHeaderProps,
}

export function HomeHeader({ data }: Props) {
    return (
        <LinearGradient colors={[colors.blue[500], colors.blue[800]]} style={styles.container}>
            <View>
                <Text style={styles.label}>Total que você possui</Text>
                <Text style={styles.total}>{data.total}</Text>
            </View>

            <Separator color={colors.blue[400]} />

            <View style={styles.summary}>
                <Summary
                    data={{ label: "Entradas", value: "R$ 6,184.70" }}
                    icon={{ name: "arrow-upward", color: colors.green[500] }}
                />
                <Summary
                    data={{ label: "Saídas", value: "-R$ 888.43" }}
                    icon={{ name: "arrow-downward", color: colors.red[400] }}
                    isLeft
                />

            </View>

        </LinearGradient>
    )
}