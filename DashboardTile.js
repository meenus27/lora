import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const DashboardTile = ({ title, value, unit, icon, warningThreshold }) => {
  const isWarning = value > warningThreshold;
  
  return (
    <View style={[styles.tile, isWarning && styles.warningTile]}>
      <View style={styles.iconContainer}>{icon}</View>
      <Text style={[styles.value, isWarning && styles.warningText]}>
        {value}<Text style={styles.unit}>{unit}</Text>
      </Text>
      <Text style={styles.label}>{title}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  tile: { backgroundColor: '#1A1A1A', borderRadius: 20, padding: 18, width: '48%', borderWidth: 1.5, borderColor: '#333' },
  warningTile: { borderColor: '#FF6B35', backgroundColor: '#2D160F' },
  iconContainer: { marginBottom: 10, backgroundColor: '#222', padding: 8, borderRadius: 10, alignSelf: 'flex-start' },
  value: { color: '#39FF14', fontSize: 26, fontWeight: '900', fontFamily: 'monospace' },
  unit: { fontSize: 14, color: '#888', marginLeft: 2 },
  warningText: { color: '#FF6B35' },
  label: { color: '#888', fontSize: 11, fontWeight: 'bold', marginTop: 4, letterSpacing: 1 }
});

export default DashboardTile;