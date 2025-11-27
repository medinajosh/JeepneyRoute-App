import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

type Props = {
  onFinish: () => void;
};

export default function SplashScreen({ onFinish }: Props) {
  useEffect(() => {
    const timer = setTimeout(onFinish, 2000); // 2s delay
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      {/* App Icon */}
      <Image source={require('../assets/logos.png')} style={styles.logo} />

      {/* App Title */}
      <Text style={styles.title}>Cebu Jeepney Route</Text>

      {/* Subtitle */}
      <Text style={styles.subtitle}>
        Find your <Text style={styles.subtitleAccent}>Way.</Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  logo: {
    width: 250,
    height: 250,
    marginBottom: 20,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#00A5A5', // Teal color
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    fontStyle: 'italic',
    color: '#000',
  },
  subtitleAccent: {
    color: '#00A5A5',
    fontStyle: 'italic',
    fontWeight: '600',
  },
});
