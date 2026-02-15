import React, { useContext } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import MapView, { Marker, Circle, PROVIDER_GOOGLE } from 'react-native-maps';
import { SensorContext } from '../context/SensorContext';

const RadarMap = () => {
  const { location, nodes } = useContext(SensorContext);

  if (!location) return (
    <View style={styles.loading}>
      <Text style={styles.loadingText}>SYNCING SENSORS...</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <MapView
        // Change to null if API key continues to fail for testing
        provider={PROVIDER_GOOGLE} 
        style={styles.map}
        initialRegion={{
          latitude: location.latitude,
          longitude: location.longitude,
          latitudeDelta: 0.005,
          longitudeDelta: 0.005,
        }}
        customMapStyle={mapStyle}
      >
        {/* Main User Marker */}
        <Marker 
          coordinate={{ 
            latitude: location.latitude, 
            longitude: location.longitude 
          }} 
          title="My Aegis-X" 
          pinColor="#39FF14" 
        />

        <Circle 
          center={{ 
            latitude: location.latitude, 
            longitude: location.longitude 
          }} 
          radius={150} 
          fillColor="rgba(57, 255, 20, 0.1)" 
          strokeColor="#39FF14" 
        />

        {/* Remote Pods */}
        {nodes?.map((node) => (
          <Marker 
            key={node.id} 
            tracksViewChanges={false}
            coordinate={{ 
              latitude: node.latitude || location.latitude, 
              longitude: node.longitude || location.longitude 
            }} 
            title={node.name}
            description={`Battery: ${node.battery}%`}
          >
            <View style={styles.meshMarker}>
              <View style={styles.markerInner} />
            </View>
          </Marker>
        ))}
      </MapView>
    </View>
  );
};

// ... mapStyle and styles remain the same
const mapStyle = [{ "elementType": "geometry", "stylers": [{ "color": "#121212" }] }, { "featureType": "water", "stylers": [{ "color": "#000000" }] }];

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  map: { ...StyleSheet.absoluteFillObject },
  loading: { flex: 1, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center' },
  loadingText: { color: '#39FF14', letterSpacing: 2 },
  meshMarker: { height: 20, width: 20, backgroundColor: 'rgba(57, 255, 20, 0.3)', borderRadius: 10, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#39FF14' },
  markerInner: { height: 8, width: 8, backgroundColor: '#39FF14', borderRadius: 4 }
});

export default RadarMap;