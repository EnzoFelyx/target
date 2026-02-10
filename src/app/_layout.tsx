import { colors } from '@/theme/colors'
import { Stack } from 'expo-router'

import {
    useFonts,
    Inter_400Regular,
    Inter_500Medium,
    Inter_700Bold
} from '@expo-google-fonts/inter'
import { Loading } from '@/components/Loading'
import { View } from 'react-native'

export default function Layout() {

    const [fontsLoaded] = useFonts({
        Inter_400Regular,
        Inter_500Medium,
        Inter_700Bold
    })

    if (!fontsLoaded) {
        return (
            <View style={{ flex: 1, backgroundColor: colors.white }}>
                <Loading />
            </View>
        )
    }

    return (
        <Stack
            screenOptions={{
                headerShown: false,
                contentStyle: { backgroundColor: colors.white }
            }}
        />
    )
}