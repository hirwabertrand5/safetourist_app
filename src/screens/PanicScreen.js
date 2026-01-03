import React, { useState } from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, Alert } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';

export default function PanicScreen({ navigation }) {
  const [modalVisible, setModalVisible] = useState(false);

  const handleSOS = () => {
    // Optionally call your API here to log the SOS
    setModalVisible(true);

    // TODO: Send location, trigger alert to backend/FCM, etc.
  };

  const handleDismiss = () => {
    setModalVisible(false);
    navigation.navigate('Home');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Emergency SOS</Text>
      <Text style={styles.sub}>Tap the button below to alert authorities.</Text>

      <TouchableOpacity style={styles.sosButton} onPress={handleSOS}>
        <FontAwesome5 name="exclamation-triangle" size={40} color="#fff" />
        <Text style={styles.sosText}>SEND SOS</Text>
      </TouchableOpacity>

      <Text style={styles.footerNote}>Your location will be shared with responders.</Text>

      {/* Modal */}
      <Modal
        transparent
        visible={modalVisible}
        animationType="slide"
        onRequestClose={handleDismiss}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <FontAwesome5 name="check-circle" size={50} color="green" />
            <Text style={styles.modalHeading}>Alert Sent</Text>
            <Text style={styles.modalText}>Help is on the way. Stay calm.</Text>
            <TouchableOpacity style={styles.closeButton} onPress={handleDismiss}>
              <Text style={styles.closeText}>Dismiss</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  heading: { fontSize: 26, fontWeight: 'bold', color: 'red', marginBottom: 10 },
  sub: { textAlign: 'center', color: '#555', marginBottom: 30 },
  sosButton: {
    backgroundColor: 'red',
    paddingVertical: 40,
    paddingHorizontal: 60,
    borderRadius: 100,
    alignItems: 'center',
    marginBottom: 30,
    elevation: 5,
  },
  sosText: { color: '#fff', fontWeight: 'bold', fontSize: 18, marginTop: 10 },
  footerNote: { fontSize: 12, color: '#888', textAlign: 'center', marginTop: 10 },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBox: {
    backgroundColor: '#fff',
    padding: 30,
    borderRadius: 20,
    alignItems: 'center',
    width: '80%',
  },
  modalHeading: { fontSize: 22, fontWeight: 'bold', marginTop: 10, color: '#333' },
  modalText: { fontSize: 14, textAlign: 'center', marginVertical: 10, color: '#555' },
  closeButton: {
    marginTop: 15,
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: '#007AFF',
    borderRadius: 10,
  },
  closeText: { color: '#fff', fontWeight: '600' },
});