import React, { useState } from 'react';
import { View, StyleSheet, SafeAreaView, StatusBar, useColorScheme, Pressable, Text, Modal } from 'react-native';
import { Stack } from 'expo-router';
import { colors } from '../theme/colors';
import Display from '../components/ui/Display';
import Button from '../components/ui/Button';
import History from '../components/ui/History';
import useCalculator from '../hooks/useCalculator';

export default function Home() {
    const {
        displayValue,
        equation,
        handlePress,
        history,
        clearHistory,
        isScientific,
        toggleScientific,
        angleMode,
        toggleAngleMode,
        memory,
    } = useCalculator();

    const systemScheme = useColorScheme();
    const theme = colors[systemScheme === 'dark' ? 'dark' : 'light'];
    const [showHistory, setShowHistory] = useState(false);

    const handleHistorySelect = (entry) => {
        handlePress('AC');
        setShowHistory(false);
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
            <StatusBar barStyle={systemScheme === 'dark' ? "light-content" : "dark-content"} />
            <Stack.Screen options={{ headerShown: false }} />

            {/* Display Area */}
            <View style={styles.displayContainer}>
                <Display
                    value={displayValue}
                    equation={equation}
                    theme={theme}
                    angleMode={angleMode}
                    memory={memory}
                    isScientific={isScientific}
                    toggleScientific={toggleScientific}
                    onHistoryPress={() => setShowHistory(true)}
                />
            </View>

            {/* Keypad Area */}
            <View style={styles.keypadContainer}>
                {isScientific ? (
                    <ScientificKeypad
                        handlePress={handlePress}
                        theme={theme}
                        angleMode={angleMode}
                        toggleAngleMode={toggleAngleMode}
                    />
                ) : (
                    <BasicKeypad handlePress={handlePress} theme={theme} />
                )}
            </View>

            {/* History Modal */}
            <Modal
                visible={showHistory}
                animationType="slide"
                transparent={true}
                onRequestClose={() => setShowHistory(false)}
            >
                <View style={styles.modalContainer}>
                    {/* Backdrop (Click to close) */}
                    <Pressable
                        style={styles.modalBackdrop}
                        onPress={() => setShowHistory(false)}
                    />

                    {/* FIXED: Wrapper to limit height to 70% of screen */}
                    <View style={styles.historyWrapper}>
                        <History
                            history={history}
                            theme={theme}
                            onClose={() => setShowHistory(false)}
                            onSelectEntry={handleHistorySelect}
                            onClearHistory={clearHistory}
                        />
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
}

// --- BASIC KEYPAD ---
function BasicKeypad({ handlePress, theme }) {
    return (
        <View style={styles.basicKeypad}>
            {/* Left Side: Numbers */}
            <View style={styles.leftPad}>
                <View style={styles.row}>
                    <Button text="AC" onPress={() => handlePress('AC')} theme={theme} type="operator" />
                    <Button text="⌫" onPress={() => handlePress('⌫')} theme={theme} type="operator" />
                    <Button text="%" onPress={() => handlePress('%')} theme={theme} type="operator" />
                </View>
                <View style={styles.row}>
                    <Button text="7" onPress={() => handlePress('7')} theme={theme} />
                    <Button text="8" onPress={() => handlePress('8')} theme={theme} />
                    <Button text="9" onPress={() => handlePress('9')} theme={theme} />
                </View>
                <View style={styles.row}>
                    <Button text="4" onPress={() => handlePress('4')} theme={theme} />
                    <Button text="5" onPress={() => handlePress('5')} theme={theme} />
                    <Button text="6" onPress={() => handlePress('6')} theme={theme} />
                </View>
                <View style={styles.row}>
                    <Button text="1" onPress={() => handlePress('1')} theme={theme} />
                    <Button text="2" onPress={() => handlePress('2')} theme={theme} />
                    <Button text="3" onPress={() => handlePress('3')} theme={theme} />
                </View>
                <View style={styles.row}>
                    <Button text="0" onPress={() => handlePress('0')} theme={theme} isWide />
                    <Button text="." onPress={() => handlePress('.')} theme={theme} />
                </View>
            </View>

            {/* Right Side: Operators */}
            <View style={styles.rightPad}>
                <Button text="÷" onPress={() => handlePress('/')} theme={theme} type="operator" />
                <Button text="×" onPress={() => handlePress('x')} theme={theme} type="operator" />
                <Button text="−" onPress={() => handlePress('-')} theme={theme} type="operator" />
                <Button text="+" onPress={() => handlePress('+')} theme={theme} type="operator" />
                <Button text="=" onPress={() => handlePress('=')} theme={theme} type="accent" />
            </View>
        </View>
    );
}

// --- SCIENTIFIC KEYPAD ---
function ScientificKeypad({ handlePress, theme, angleMode, toggleAngleMode }) {
    return (
        <View style={styles.scientificKeypad}>
            <View style={styles.scientificRow}>
                <Button text="MC" onPress={() => handlePress('MC')} theme={theme} type="scientific" size="small" />
                <Button text="MR" onPress={() => handlePress('MR')} theme={theme} type="scientific" size="small" />
                <Button text={angleMode} onPress={toggleAngleMode} theme={theme} type="scientific" size="small" />
                <Button text="π" onPress={() => handlePress('π')} theme={theme} type="scientific" size="small" />
                <Button text="e" onPress={() => handlePress('e')} theme={theme} type="scientific" size="small" />
            </View>
            <View style={styles.scientificRow}>
                <Button text="sin" onPress={() => handlePress('sin')} theme={theme} type="scientific" size="small" />
                <Button text="cos" onPress={() => handlePress('cos')} theme={theme} type="scientific" size="small" />
                <Button text="tan" onPress={() => handlePress('tan')} theme={theme} type="scientific" size="small" />
                <Button text="ln" onPress={() => handlePress('ln')} theme={theme} type="scientific" size="small" />
                <Button text="√" onPress={() => handlePress('√')} theme={theme} type="scientific" size="small" />
            </View>
            <View style={styles.scientificRow}>
                <Button text="x²" onPress={() => handlePress('x²')} theme={theme} type="scientific" size="small" />
                <Button text="^" onPress={() => handlePress('^')} theme={theme} type="scientific" size="small" />
                <Button text="1/x" onPress={() => handlePress('1/x')} theme={theme} type="scientific" size="small" />
                <Button text="AC" onPress={() => handlePress('AC')} theme={theme} type="operator" size="small" />
                <Button text="⌫" onPress={() => handlePress('⌫')} theme={theme} type="operator" size="small" />
            </View>
            <View style={styles.scientificRow}>
                <Button text="7" onPress={() => handlePress('7')} theme={theme} size="small" />
                <Button text="8" onPress={() => handlePress('8')} theme={theme} size="small" />
                <Button text="9" onPress={() => handlePress('9')} theme={theme} size="small" />
                <Button text="÷" onPress={() => handlePress('/')} theme={theme} type="operator" size="small" />
                <Button text="%" onPress={() => handlePress('%')} theme={theme} type="operator" size="small" />
            </View>
            <View style={styles.scientificRow}>
                <Button text="4" onPress={() => handlePress('4')} theme={theme} size="small" />
                <Button text="5" onPress={() => handlePress('5')} theme={theme} size="small" />
                <Button text="6" onPress={() => handlePress('6')} theme={theme} size="small" />
                <Button text="×" onPress={() => handlePress('x')} theme={theme} type="operator" size="small" />
                <Button text="−" onPress={() => handlePress('-')} theme={theme} type="operator" size="small" />
            </View>
            <View style={styles.scientificRow}>
                <Button text="1" onPress={() => handlePress('1')} theme={theme} size="small" />
                <Button text="2" onPress={() => handlePress('2')} theme={theme} size="small" />
                <Button text="3" onPress={() => handlePress('3')} theme={theme} size="small" />
                <Button text="+" onPress={() => handlePress('+')} theme={theme} type="operator" size="small" />
                <Button text="=" onPress={() => handlePress('=')} theme={theme} type="accent" size="small" />
            </View>
            <View style={styles.scientificRow}>
                <Button text="0" onPress={() => handlePress('0')} theme={theme} size="small" />
                <Button text="00" onPress={() => { handlePress('0'); handlePress('0'); }} theme={theme} size="small" />
                <Button text="." onPress={() => handlePress('.')} theme={theme} size="small" />
                <Button text="log" onPress={() => handlePress('log')} theme={theme} type="scientific" size="small" />
                <Button text="mod" onPress={() => handlePress('mod')} theme={theme} type="scientific" size="small" />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    displayContainer: {
        flex: 0.35,
        padding: 16,
        paddingTop: 50,
        justifyContent: 'flex-end',
    },
    keypadContainer: {
        flex: 0.65,
        paddingHorizontal: 12,
        paddingBottom: 20,
    },
    basicKeypad: {
        flex: 1,
        flexDirection: 'row',
        gap: 12,
    },
    scientificKeypad: {
        flex: 1,
        justifyContent: 'space-between',
    },
    scientificRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 4,
        flex: 1,
    },
    leftPad: {
        flex: 3,
        justifyContent: 'space-between',
        gap: 10,
    },
    rightPad: {
        flex: 1,
        justifyContent: 'space-between',
        gap: 10,
        alignItems: 'center',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 10,
    },
    modalContainer: {
        flex: 1,
        justifyContent: 'flex-end', // Keeps it at the bottom
    },
    modalBackdrop: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    historyWrapper: {
        height: '70%', // THIS IS THE FIX: Limits height so top bar is visible
        width: '100%',
        borderTopLeftRadius: 25,
        borderTopRightRadius: 25,
        overflow: 'hidden',
    }
});