import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Button, TextInput } from 'react-native';

export default function PlantPalScreen() {
  const [soilMoisture, setSoilMoisture] = useState(50);
  const [lightLevel, setLightLevel] = useState(500);
  const [phoneNumber, setPhoneNumber] = useState('');

  useEffect(() => {
    const fetchSensorData = async () => {
      try {
        const response = await fetch('http://10.250.25.198:3000/get-latest-sensor');
        const data = await response.json();
        setSoilMoisture(data.soilMoisture);
        setLightLevel(data.lightLevel);

        // ✅ After fetching new sensor data, immediately check thresholds!
        checkThresholds(data.soilMoisture, data.lightLevel);
      } catch (error) {
        console.error('Failed to fetch sensor data:', error);
      }
    };

    const interval = setInterval(fetchSensorData, 10000); // every 10 seconds
    return () => clearInterval(interval);
  }, [phoneNumber]); // phoneNumber as dependency!

  const checkThresholds = (moisture: number, light: number) => {
    if (!phoneNumber) return; // Only send if phone number is entered

    if (moisture < 30) {
      sendSmsNotification('🚰 Soil too dry! Water your plant.');
    } else if (moisture > 80) {
      sendSmsNotification('🌊 Soil overwatered!');
    }

    if (light < 200) {
      sendSmsNotification('🌥 Not enough light! Move plant to a brighter spot.');
    } else if (light > 800) {
      sendSmsNotification('☀️ Too much sunlight! Move plant to shade.');
    }
  };

  const sendSmsNotification = async (message: string) => {
    try {
      await fetch('http://10.250.25.198:3000/send-sms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phoneNumber: phoneNumber,
          message: message,
        }),
      });
      console.log('✅ SMS sent:', message);
    } catch (error) {
      console.error('❌ Failed to send SMS:', error);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>🌿 Plant Pal Monitor</Text>

      <Text style={styles.sensorText}>Soil Moisture: {soilMoisture}%</Text>
      <Text style={styles.sensorText}>Light Level: {lightLevel} lux</Text>

      {/* Phone Number Input */}
      <TextInput
        placeholder="Enter your phone number"
        value={phoneNumber}
        onChangeText={setPhoneNumber}
        keyboardType="phone-pad"
        style={styles.phoneInput}
      />

      <View style={{ marginVertical: 20 }}>
        <Button title="Decrease Soil Moisture" onPress={() => setSoilMoisture(prev => prev - 10)} />
        <View style={{ marginVertical: 10 }} />
        <Button title="Increase Light" onPress={() => setLightLevel(prev => prev + 100)} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#fff', flexGrow: 1 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  sensorText: { fontSize: 18, marginBottom: 10 },
  phoneInput: {
    borderWidth: 1,
    borderColor: 'gray',
    padding: 10,
    marginVertical: 20,
    borderRadius: 8,
  },
});
