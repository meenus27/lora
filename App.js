import React, { useState, useContext, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { View, Text, StyleSheet, TouchableOpacity, StatusBar } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// Components
import RadarMap from './src/components/RadarMap';
import ConnectivityHub from './src/components/ConnectivityHub';
import DashboardTile from './src/components/DashboardTile';
import { SensorProvider, SensorContext } from './src/context/SensorContext';

const Stack = createStackNavigator();

const DashboardScreen = ({ navigation }) => {
  const { vitals } = useContext(SensorContext);
  const [sosActive, setSosActive] = useState(false);

  useEffect(() => {
    if (vitals.bpm > 115 || vitals.gas > 65) setSosActive(true);
  }, [vitals.bpm, vitals.gas]);

  return (
    <SafeAreaView style={styles.dashboardContainer}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>AEGIS-LINK</Text>
          <Text style={styles.subtitle}>ACTIVE SAFETY MONITOR</Text>
        </View>
        <TouchableOpacity style={styles.sosIconButton} onPress={() => setSosActive(true)}>
          <Icon name="alert-octagon" size={32} color="#FF3131" />
        </TouchableOpacity>
      </View>
      
      <View style={styles.tileRow}>
        <DashboardTile title="HEART RATE" value={vitals.bpm} unit="BPM" icon={<Icon name="heart-pulse" size={28} color="#39FF14" />} warningThreshold={100} />
        <DashboardTile title="BODY TEMP" value={vitals.temp} unit="°C" icon={<Icon name="thermometer" size={28} color="#39FF14" />} warningThreshold={38} />
      </View>
      
      <View style={styles.tileRow}>
        <DashboardTile title="GAS SENSOR" value={vitals.gas} unit="PPM" icon={<Icon name="molecule" size={28} color="#39FF14" />} warningThreshold={60} />
        <DashboardTile title="HUMIDITY" value={vitals.humidity} unit="%" icon={<Icon name="water-percent" size={28} color="#39FF14" />} warningThreshold={80} />
      </View>
      
      <View style={styles.navButtons}>
        <TouchableOpacity style={styles.navButton} onPress={() => navigation.navigate('Radar')}>
          <Icon name="radar" size={30} color="#39FF14" />
          <Text style={styles.navButtonText}>MAP VIEW</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navButton} onPress={() => navigation.navigate('Connectivity')}>
          <Icon name="access-point-network" size={30} color="#39FF14" />
          <Text style={styles.navButtonText}>HARDWARE</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default function App() {
  return (
    <SafeAreaProvider>
      <SensorProvider>
        <NavigationContainer>
          <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: '#121212' }, headerTintColor: '#39FF14' }}>
            <Stack.Screen name="Dashboard" component={DashboardScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Radar" component={RadarMap} options={{ title: 'RADAR TRACKING' }} />
            <Stack.Screen name="Connectivity" component={ConnectivityHub} options={{ title: 'LINK STATUS' }} />
          </Stack.Navigator>
        </NavigationContainer>
      </SensorProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  dashboardContainer: { flex: 1, backgroundColor: '#121212', padding: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30 },
  title: { color: '#39FF14', fontSize: 28, fontWeight: '900', letterSpacing: 2 },
  subtitle: { color: '#666', fontSize: 10, fontWeight: '700' },
  sosIconButton: { backgroundColor: '#222', padding: 10, borderRadius: 50 },
  tileRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  navButtons: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 'auto' },
  navButton: { backgroundColor: '#1E1E1E', borderRadius: 20, padding: 20, width: '48%', alignItems: 'center', borderWidth: 1, borderColor: '#333' },
  navButtonText: { color: '#FFF', fontWeight: 'bold', marginTop: 8 }
});