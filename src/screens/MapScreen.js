import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import MapView, { Marker, Circle } from 'react-native-maps';
import * as Location from 'expo-location';

export default function MapScreen() {
  const [location, setLocation] = useState(null);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission denied', 'Allow location to use the map');
        return;
      }

      let loc = await Location.getCurrentPositionAsync({});
      setLocation(loc.coords);
    })();
  }, []);

  if (!location) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <MapView
        style={styles.map}
        showsUserLocation
        region={{
          latitude: location.latitude,
          longitude: location.longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
      >
        {/* User Marker */}
        <Marker
          coordinate={{ latitude: location.latitude, longitude: location.longitude }}
          title="You"
          description="Your current location"
        />

        {/* Sample zone (safe) */}
        <Circle 
          center={{ latitude: location.latitude + 0.001, longitude: location.longitude + 0.001 }}
          radius={120}
          strokeColor="#00FF0088"
          fillColor="#00FF0033"
        />

        {/* Sample zone (danger) */}
        <Circle 
          center={{ latitude: location.latitude - 0.001, longitude: location.longitude - 0.001 }}
          radius={120}
          strokeColor="#FF000088"
          fillColor="#FF000033"
        />
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  loader: {
    flex: 1, justifyContent: 'center', alignItems: 'center',
  },
  map: {
    flex: 1,
  },
});