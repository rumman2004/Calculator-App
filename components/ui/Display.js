import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';

export default function Display({ 
  value, 
  equation, 
  theme, 
  angleMode, 
  isScientific, 
  toggleScientific, 
  onHistoryPress 
}) {
  return (
    <View style={[styles.container, { 
        backgroundColor: theme.surface, 
        shadowColor: theme.shadowDark,
    }]}>
      
      {/* 1. Header Row (Icons Left, DEG Right) */}
      <View style={styles.headerRow}>
          {/* Icons Area */}
          <View style={styles.iconsLeft}>
              <Pressable onPress={onHistoryPress} style={styles.iconButton}>
                 <Text style={[styles.iconText, { color: theme.secondaryText }]}>🕒</Text>
              </Pressable>
              
              <Pressable onPress={toggleScientific} style={[styles.iconButton, { marginLeft: 15 }]}>
                 <Text style={[styles.iconText, { color: isScientific ? theme.accent : theme.secondaryText }]}>
                    ƒ(x)
                 </Text>
              </Pressable>
          </View>

          {/* Angle Badge */}
          {angleMode && (
             <View style={[styles.badge, { borderColor: theme.secondaryText }]}>
                <Text style={[styles.badgeText, { color: theme.secondaryText }]}>{angleMode}</Text>
             </View>
          )}
      </View>

      {/* 2. Content Area */}
      <View style={styles.content}>
          {/* Equation */}
          <Text 
            style={[styles.equation, { color: theme.secondaryText }]}
            numberOfLines={1}
          >
            {equation}
          </Text>
          
          {/* Result (Fixed: uses adjustsFontSizeToFit to prevent cut-off) */}
          <View style={styles.resultWrapper}>
            <Text 
                style={[styles.result, { color: theme.accent }]} 
                numberOfLines={1} 
                adjustsFontSizeToFit={true} 
                minimumFontScale={0.4}
            >
                {value}
            </Text>
          </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    padding: 24, 
    borderRadius: 32, // More rounded corners
    elevation: 10,
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    justifyContent: 'space-between',
  },
  headerRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
  },
  iconsLeft: {
      flexDirection: 'row',
  },
  iconButton: {
      padding: 5,
  },
  iconText: {
      fontSize: 20, 
      fontWeight: '600'
  },
  badge: {
      borderWidth: 1.5,
      borderRadius: 8,
      paddingHorizontal: 8,
      paddingVertical: 4,
  },
  badgeText: { fontSize: 12, fontWeight: '700' },
  content: {
      flex: 1,
      justifyContent: 'flex-end',
  },
  equation: {
    fontSize: 28,
    fontWeight: '400',
    marginBottom: 8,
    opacity: 0.6,
    textAlign: 'right',
  },
  resultWrapper: {
      height: 90, // Defines the max height for text
      justifyContent: 'flex-end',
  },
  result: {
    fontSize: 80, // Large starting size
    fontWeight: '600',
    textAlign: 'right',
    width: '100%',
  },
});