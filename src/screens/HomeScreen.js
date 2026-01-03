import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Alert, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { auth } from '../firebaseConfig';
import * as Location from 'expo-location';
import MapView, { Marker } from 'react-native-maps';
import axios from 'axios';
import { Ionicons, FontAwesome5 } from '@expo/vector-icons';

export default function HomeScreen({ navigation }) {
  const [userEmail, setUserEmail] = useState('');
  const [location, setLocation] = useState(null);
  const [riskLevel, setRiskLevel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [log, setLog] = useState([]);

  const API_URL = 'https://safetourist-risk-api.onrender.com/predict';

  useEffect(() => {
    // Get logged-in user email
    const user = auth.currentUser;
    if (user) {
      setUserEmail(user.email);
    }

    const fetchEverything = async () => {
      try {
        let { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          Alert.alert("Permission denied", "Location access is needed for accurate tracking.");
          setLoading(false);
          return;
        }

        let { coords } = await Location.getCurrentPositionAsync({});
        const now = new Date();
        const hour = now.getHours();

        const response = await axios.get(API_URL, {
          params: {
            lat: coords.latitude,
            lng: coords.longitude,
            hour: hour,
          },
        });

        setLocation(coords);
        setRiskLevel(response.data.risk_score);

        setLog([
          { text: `AI check completed at hour ${hour} – Result: ${response.data.risk_score?.toUpperCase()}`, id: 1 },
          { text: "Live location fetched successfully", id: 2 }
        ]);
      } catch (error) {
        Alert.alert("Error", error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchEverything();
  }, []);

  const getBannerColor = () => {
    switch (riskLevel) {
      case 'high':
        return ['#FF4B2B', '#FF416C'];
      case 'medium':
        return ['#FFA726', '#FFCA28'];
      case 'low':
        return ['#66BB6A', '#43A047'];
      default:
        return ['#E0E0E0', '#BDBDBD'];
    }
  };

  if (loading || !location) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={{ marginTop: 10 }}>Loading your data...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView style={{ flex: 1 }}>

        {/* Welcome */}
        <Text style={styles.welcome}>👋 Welcome, {userEmail}</Text>

        {/* Risk Card */}
        <View style={[styles.riskCard, {
          backgroundColor:
            riskLevel === 'high' ? '#FF5252' :
            riskLevel === 'medium' ? '#FFA726' : '#66BB6A'
        }]}>
          <Ionicons
            name={riskLevel === 'high' ? 'alert-circle' :
                  riskLevel === 'medium' ? 'warning' : 'checkmark-circle'}
            size={28}
            color="#fff"
          />
          <Text style={styles.riskText}>RISK LEVEL: {riskLevel?.toUpperCase()}</Text>
        </View>

        {/* Live Location Map */}
        <Text style={styles.sectionTitle}>📍 Current Location</Text>
        <View style={styles.mapBox}>
          <MapView
            style={styles.map}
            region={{
              latitude: location.latitude,
              longitude: location.longitude,
              latitudeDelta: 0.01,
              longitudeDelta: 0.01
            }}
          >
            <Marker coordinate={location} title="You" />
          </MapView>
        </View>

        {/* Action Buttons */}
        <View style={styles.actions}>
          <TouchableOpacity style={styles.actionBtn} onPress={() => navigation.navigate('Map')}>
            <FontAwesome5 name="map-marked-alt" size={20} color="#007AFF" />
            <Text style={styles.actionText}>View Map</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionBtn} onPress={() => navigation.navigate('Panic')}>
            <FontAwesome5 name="exclamation-triangle" size={20} color="red" />
            <Text style={styles.actionText}>Panic!</Text>
          </TouchableOpacity>
        </View>

        {/* Activity Log */}
        <View style={styles.logBox}>
          <Text style={styles.sectionTitle}>📜 Activity Log</Text>
          {log.map(item => (
            <Text style={styles.logText} key={item.id}>• {item.text}</Text>
          ))}
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F6F6', padding: 16 },
  loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  welcome: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  riskCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20
  },
  riskText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  sectionTitle: { fontSize: 16, fontWeight: '600', marginBottom: 10 },
  mapBox: {
    height: 200,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 20
  },
  map: { flex: 1 },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 12,
    width: '48%',
    justifyContent: 'center',
    elevation: 2
  },
  actionText: { marginLeft: 10, fontWeight: '600', color: '#333' },
  logBox: { padding: 15, backgroundColor: '#fff', borderRadius: 12 },
  logText: { fontSize: 14, color: '#444', marginBottom: 6 },
});