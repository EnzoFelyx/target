import { colors } from '@/theme/colors';
import { fontFamily } from '@/theme/fontFamily';
import { router } from 'expo-router';
import React from 'react';
import { Button, Text, View } from 'react-native';

export default function Index() {

    return (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.white, gap: 12 }}>

            <Text style={{fontFamily: fontFamily.regular}}>Home</Text>

            <Button
                title='Nova meta'
                onPress={() => router.navigate("/target")}
            />

            <Button
                title='Transação'
                onPress={() => router.navigate("/transaction/131")}
            />

            <Button
                title='Progresso'
                onPress={() => router.navigate("/in-progress/11")}
            />
        </View>
    );
}
