import React, { createContext, useState, useEffect } from 'react';
import { Alert, PermissionsAndroid, Platform } from 'react-native';
import { BleManager } from 'react-native-ble-plx';
import * as Location from 'expo-location';
import { decode } from 'base-64'; 

export const SensorContext = createContext();
const manager = new BleManager();

export const SensorProvider = ({ children }) => {
  const [vitals, setVitals] = useState({ bpm: 75, temp: 36.6, gas: 42, humidity: 32 });
  const [location, setLocation] = useState({ 
    latitude: 10.108, 
    longitude: 76.351, 
    latitudeDelta: 0.005,
    longitudeDelta: 0.005,
  });
  const [connectionStatus, setConnectionStatus] = useState({ bluetooth: false, gps: false });
  const [nodes, setNodes] = useState([
    { id: 1, name: 'Node-Alpha', latitude: 10.1085, longitude: 76.3515, status: 'active', battery: 88 },
    { id: 2, name: 'Node-Beta', latitude: 10.1075, longitude: 76.3505, status: 'warning', battery: 45 }
  ]);

  useEffect(() => {
    const startServices = async () => {
      // 1. GPS Tracking
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        setConnectionStatus(prev => ({ ...prev, gps: true }));
        Location.watchPositionAsync(
          { accuracy: Location.Accuracy.High, distanceInterval: 5 },
          (newLoc) => {
            setLocation(prev => ({
              ...prev,
              latitude: newLoc.coords.latitude,
              longitude: newLoc.coords.longitude,
            }));
          }
        );
      }

      // 2. BLE Permissions for Android 12+
      if (Platform.OS === 'android' && Platform.Version >= 31) {
        await PermissionsAndroid.requestMultiple([
          PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
          PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
        ]);
      }
    };

    startServices();
    
    // Simulation logic (stops when real Bluetooth connects)
    const simInterval = setInterval(() => {
      if (!connectionStatus.bluetooth) {
        setVitals(prev => ({
          bpm: Math.floor(72 + Math.random() * 8),
          temp: Number((36.5 + Math.random() * 0.5).toFixed(1)),
          gas: Math.floor(40 + Math.random() * 10),
          humidity: 30 + Math.floor(Math.random() * 5)
        }));
      }
    }, 3000);

    return () => {
      clearInterval(simInterval);
      manager.stopDeviceScan();
    };
  }, [connectionStatus.bluetooth]);

  const connectToPod = (device) => {
    device.connect()
      .then((device) => device.discoverAllServicesAndCharacteristics())
      .then((device) => {
        setConnectionStatus(prev => ({ ...prev, bluetooth: true }));
        device.monitorCharacteristicForService('1234', '5678', (error, char) => {
          if (char?.value) {
            const decodedData = decode(char.value); 
            const [b, t, g] = decodedData.split(',');
            setVitals(prev => ({ ...prev, bpm: parseInt(b), temp: parseFloat(t), gas: parseInt(g) }));
          }
        });
      })
      .catch((err) => {
        console.error("Link Failed", err);
        setConnectionStatus(prev => ({ ...prev, bluetooth: false }));
      });
  };

  return (
    <SensorContext.Provider value={{ vitals, location, connectionStatus, nodes, manager, connectToPod }}>
      {children}
    </SensorContext.Provider>
  );
};