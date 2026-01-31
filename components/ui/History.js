import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Animated } from 'react-native';

export default function History({ history, theme, onClose, onSelectEntry, onClearHistory }) {
    return (
        <View style={[styles.container, { backgroundColor: theme.historyBg }]}>
            {/* Header */}
            <View style={[styles.header, { borderBottomColor: theme.historyBorder }]}>
                <Text style={[styles.title, { color: theme.text }]}>History</Text>
                <View style={styles.headerButtons}>
                    {history.length > 0 && (
                        <Pressable
                            onPress={onClearHistory}
                            style={[styles.clearButton, { backgroundColor: theme.error }]}
                        >
                            <Text style={styles.clearButtonText}>Clear All</Text>
                        </Pressable>
                    )}
                    <Pressable
                        onPress={onClose}
                        style={[styles.closeButton, { backgroundColor: theme.surface }]}
                    >
                        <Text style={[styles.closeButtonText, { color: theme.text }]}>✕</Text>
                    </Pressable>
                </View>
            </View>

            {/* History List */}
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {history.length === 0 ? (
                    <View style={styles.emptyState}>
                        <Text style={[styles.emptyText, { color: theme.secondaryText }]}>
                            No calculations yet
                        </Text>
                        <Text style={[styles.emptySubtext, { color: theme.secondaryText }]}>
                            Your calculation history will appear here
                        </Text>
                    </View>
                ) : (
                    history.map((entry) => (
                        <HistoryEntry
                            key={entry.id}
                            entry={entry}
                            theme={theme}
                            onSelect={() => onSelectEntry(entry)}
                        />
                    ))
                )}
            </ScrollView>
        </View>
    );
}

function HistoryEntry({ entry, theme, onSelect }) {
    const [isPressed, setIsPressed] = React.useState(false);

    return (
        <Pressable
            onPress={onSelect}
            onPressIn={() => setIsPressed(true)}
            onPressOut={() => setIsPressed(false)}
            style={[
                styles.entry,
                {
                    backgroundColor: isPressed ? theme.historyHover : theme.historyBg,
                    borderColor: theme.historyBorder,
                }
            ]}
        >
            <View style={styles.entryContent}>
                <Text style={[styles.expression, { color: theme.secondaryText }]}>
                    {entry.expression}
                </Text>
                <Text style={[styles.result, { color: theme.accent }]}>
                    = {entry.result}
                </Text>
            </View>
            <Text style={[styles.timestamp, { color: theme.secondaryText }]}>
                {entry.timestamp}
            </Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        borderTopLeftRadius: 25,
        borderTopRightRadius: 25,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.25,
        shadowRadius: 12,
        elevation: 10,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
        borderBottomWidth: 1,
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
    },
    headerButtons: {
        flexDirection: 'row',
        gap: 10,
    },
    clearButton: {
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 15,
    },
    clearButtonText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '600',
    },
    closeButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
    },
    closeButtonText: {
        fontSize: 20,
        fontWeight: '600',
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        padding: 15,
    },
    emptyState: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 60,
    },
    emptyText: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 8,
    },
    emptySubtext: {
        fontSize: 14,
        opacity: 0.7,
    },
    entry: {
        padding: 15,
        borderRadius: 15,
        marginBottom: 10,
        borderWidth: 1,
    },
    entryContent: {
        marginBottom: 8,
    },
    expression: {
        fontSize: 16,
        marginBottom: 4,
    },
    result: {
        fontSize: 22,
        fontWeight: '700',
    },
    timestamp: {
        fontSize: 12,
        opacity: 0.6,
    },
});