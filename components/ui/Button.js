import React, { useState } from 'react';
import { Pressable, Text, StyleSheet, Dimensions, View, Animated } from 'react-native';

const screenWidth = Dimensions.get('window').width;
// CHANGED: Increased the subtraction from 60 to 90 to make buttons smaller
const buttonSize = (screenWidth - 90) / 4;

export default function Button({
    text,
    onPress,
    theme,
    type = 'default',
    isTall = false,
    isWide = false,
    size = 'regular',
    icon = null
}) {
    const [isPressed, setIsPressed] = useState(false);
    const scaleAnim = useState(new Animated.Value(1))[0];

    const handlePressIn = () => {
        setIsPressed(true);
        Animated.spring(scaleAnim, {
            toValue: 0.93, // Slightly more squeeze for smaller buttons
            useNativeDriver: true,
        }).start();
    };

    const handlePressOut = () => {
        setIsPressed(false);
        Animated.spring(scaleAnim, {
            toValue: 1,
            friction: 3,
            tension: 40,
            useNativeDriver: true,
        }).start();
    };

    // Calculate dimensions
    const getButtonDimensions = () => {
        let width = buttonSize;
        let height = buttonSize;

        if (size === 'small') {
            width = buttonSize * 0.75; // Adjusted scale for scientific buttons
            height = buttonSize * 0.75;
        }

        if (isWide) {
            // CHANGED: Adjusted gap calculation to match new size (approx 12px gap)
            width = buttonSize * 2 + 12;
        }

        if (isTall) {
            // CHANGED: Adjusted gap calculation to match new size
            height = buttonSize * 2 + 12;
        }

        return { width, height };
    };

    const dimensions = getButtonDimensions();

    // Dynamic Styles
    const getContainerStyle = () => {
        const baseStyle = {
            ...styles.button,
            width: dimensions.width,
            height: dimensions.height,
            // CHANGED: Increased border radius for a rounder, softer look
            borderRadius: isTall || isWide ? 28 : dimensions.width / 2,
        };

        // Type-based colors
        let backgroundColor = theme.surface;
        let borderTopColor = theme.shadowLight;
        let borderBottomColor = theme.shadowDark;

        if (type === 'accent') {
            backgroundColor = theme.accent;
            borderTopColor = theme.accentDark;
            borderBottomColor = theme.accentDark;
        } else if (type === 'operator') {
            backgroundColor = theme.operatorSurface;
            borderTopColor = theme.shadowLight;
            borderBottomColor = theme.shadowDark;
        } else if (type === 'scientific') {
            backgroundColor = theme.scientificSurface;
            borderTopColor = theme.shadowLight;
            borderBottomColor = theme.shadowDark;
        }

        if (isPressed) {
            // Pressed State
            return {
                ...baseStyle,
                backgroundColor,
                shadowColor: 'transparent',
                elevation: 0,
                borderWidth: 2,
                borderTopColor: theme.shadowDark,
                borderLeftColor: theme.shadowDark,
                borderRightColor: theme.shadowLight,
                borderBottomColor: theme.shadowLight,
            };
        } else {
            // Unpressed State
            return {
                ...baseStyle,
                backgroundColor,
                shadowColor: type === 'accent' ? theme.accent : '#000',
                shadowOffset: { width: 3, height: 3 }, // Slightly tighter shadow
                shadowOpacity: type === 'accent' ? 0.3 : 0.1,
                shadowRadius: 5,
                elevation: 5,
                borderWidth: 1,
                borderTopColor: theme.highlight,
                borderLeftColor: theme.highlight,
                borderRightColor: 'transparent',
                borderBottomColor: 'transparent',
            };
        }
    };

    const getTextColor = () => {
        if (type === 'accent') return theme.accentText;
        if (type === 'operator') return theme.operator;
        if (type === 'scientific') return theme.scientific;
        return theme.text;
    };

    const getTextSize = () => {
        if (size === 'small') return 14;
        // CHANGED: Reduced font size slightly to fit smaller buttons
        if (text.length > 3) return 16;
        return 22;
    };

    return (
        <View style={styles.wrapper}>
            {!isPressed && (
                <View style={[
                    styles.shadowLayer,
                    {
                        width: dimensions.width,
                        height: dimensions.height,
                        borderRadius: isTall || isWide ? 28 : dimensions.width / 2,
                        backgroundColor: theme.shadowDark,
                        top: 3,
                        left: 3,
                    }
                ]} />
            )}

            <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
                <Pressable
                    onPress={onPress}
                    onPressIn={handlePressIn}
                    onPressOut={handlePressOut}
                    style={getContainerStyle()}
                >
                    {!isPressed && type === 'accent' && (
                        <View style={[
                            StyleSheet.absoluteFill,
                            {
                                borderRadius: isTall || isWide ? 28 : dimensions.width / 2,
                                backgroundColor: 'rgba(255, 255, 255, 0.15)',
                                top: 0,
                                height: dimensions.height / 2.2,
                            }
                        ]} />
                    )}

                    <Text style={[styles.text, {
                        color: getTextColor(),
                        fontSize: getTextSize(),
                        fontWeight: type === 'accent' ? '700' : '500' // Slightly lighter font weight
                    }]}>
                        {icon || text}
                    </Text>
                </Pressable>
            </Animated.View>
        </View>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        margin: 4, // Increased margin for better spacing
        position: 'relative',
    },
    button: {
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
    },
    shadowLayer: {
        position: 'absolute',
        opacity: 0.2,
    },
    text: {
        textAlign: 'center',
    },
});