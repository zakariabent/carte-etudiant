import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      {/* En-tête : logo + nom école */}
      <View style={styles.header}>
        <Image
          source={require('./assets/emsi.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.schoolName}>EMSI CENTRE</Text>
      </View>

      {/* Carte étudiant */}
      <View style={styles.card}>
        <View style={styles.info}>
          <Text style={styles.label}>Nom : <Text style={styles.value}>Bentaleb</Text></Text>
          <Text style={styles.label}>Prénom : <Text style={styles.value}>Zakaria Abdellah</Text></Text>
          <Text style={styles.label}>Année universitaire : <Text style={styles.value}>2025 / 2026</Text></Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f6f7fb',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 40,
  },
  logo: {
    width: 100,
    height: 100,
    marginRight: 15,
  },
  schoolName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    width: '90%',
    alignItems: 'center',
    elevation: 5,
  },
  info: {
    alignItems: 'flex-start',
    gap: 8,
  },
  label: {
    fontSize: 16,
    color: '#6b7280',
    fontWeight: '500',
  },
  value: {
    fontSize: 17,
    color: '#111827',
    fontWeight: 'bold',
  },
});
