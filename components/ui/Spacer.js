import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';

export default function Display({ value }) {
    return (
        <View style={styles.container}>
            <Text
                style={styles.text}
                numberOfLines={1}
                adjustsFontSizeToFit // Shrinks text if the number gets too long
            >
                {value}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'flex-end',
        alignItems: 'flex-end',
        padding: 10,
    },
    text: {
        color: colors.text || '#FFFFFF', // Fallback to white if theme fails
        fontSize: 80,
        fontWeight: '300',
    },
});