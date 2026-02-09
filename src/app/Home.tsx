import { colors } from '@/theme/colors';
import React from 'react';
import { Text, View } from 'react-native';

export default function Home() {
    return (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.black }}>
            <Text style={{ color: colors.white }}>Olá mundo</Text>
        </View>
    );
}
