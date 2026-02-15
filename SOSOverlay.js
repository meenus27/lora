import React from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity, Vibration } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const SOSOverlay = ({ visible, onClose }) => {
  if (visible) Vibration.vibrate([500, 500, 500], true);

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.card}>
          <Icon name="alert-octagon" size={80} color="#FF0000" />
          <Text style={styles.alertTitle}>EMERGENCY ALERT</Text>
          <Text style={styles.alertSub}>Broadcasting location to Mesh...</Text>
          <TouchableOpacity style={styles.btn} onPress={() => { Vibration.cancel(); onClose(); }}>
            <Text style={styles.btnText}>CANCEL SOS</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.9)', justifyContent: 'center', alignItems: 'center' },
  card: { backgroundColor: '#1A1A1A', padding: 40, borderRadius: 30, alignItems: 'center', borderWidth: 2, borderColor: '#FF0000' },
  alertTitle: { color: '#FF0000', fontSize: 22, fontWeight: '900', marginTop: 15 },
  alertSub: { color: '#888', marginTop: 5 },
  btn: { marginTop: 30, paddingVertical: 12, paddingHorizontal: 30, borderRadius: 20, backgroundColor: '#333' },
  btnText: { color: '#FFF', fontWeight: 'bold' }
});

export default SOSOverlay;