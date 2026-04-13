import { colors } from '@/theme/colors'
import { Stack } from 'expo-router'

import { Loading } from '@/components/Loading'
import { migrate } from '@/database/migrate'
import {
    Inter_400Regular,
    Inter_500Medium,
    Inter_700Bold,
    useFonts
} from '@expo-google-fonts/inter'
import { SQLiteProvider } from 'expo-sqlite'
import { Suspense } from 'react'
import { View } from 'react-native'

export default function Layout() {

    const [fontsLoaded] = useFonts({
        Inter_400Regular,
        Inter_500Medium,
        Inter_700Bold
    })

    if (!fontsLoaded) {
        return (
            <View style={{ flex: 1, backgroundColor: colors.white}}>
                <Loading />
            </View>
        )
    }

    return (
        <Suspense fallback={<Loading />}>
            <SQLiteProvider databaseName='target.db' onInit={migrate} useSuspense>
                <Stack
                    screenOptions={{
                        headerShown: false,
                        contentStyle: { backgroundColor: colors.white }
                    }}
                />
            </SQLiteProvider>
        </Suspense>
    )
}