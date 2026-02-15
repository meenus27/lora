import React, { useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { SensorContext } from '../context/SensorContext';

const ConnectivityHub = () => {
  const { connectionStatus } = useContext(SensorContext);

  const StatusItem = ({ label, connected, icon }) => (
    <View style={styles.item}>
      <Icon name={icon} size={30} color={connected ? "#39FF14" : "#FF3131"} />
      <Text style={styles.itemLabel}>{label}</Text>
      <Text style={[styles.status, { color: connected ? "#39FF14" : "#FF3131" }]}>
        {connected ? "CONNECTED" : "DISCONNECTED"}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusItem label="LoRa Pod (Bluetooth)" connected={connectionStatus.bluetooth} icon="bluetooth" />
      <StatusItem label="GPS Satellites" connected={connectionStatus.gps} icon="satellite-variant" />
      <View style={styles.infoBox}>
        <Text style={styles.infoText}>Pod Name: LoRa-Pod-Aegis</Text>
        <Text style={styles.infoText}>Mesh Frequency: 868 MHz</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 20 },
  item: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1E1E1E', padding: 20, borderRadius: 15, marginBottom: 15 },
  itemLabel: { flex: 1, color: '#FFF', marginLeft: 15, fontWeight: 'bold' },
  status: { fontWeight: '900', fontSize: 10 },
  infoBox: { marginTop: 20, padding: 15, borderTopWidth: 1, borderColor: '#333' },
  infoText: { color: '#666', fontSize: 12, marginBottom: 5 }
});

export default ConnectivityHub;