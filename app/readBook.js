import React, { useEffect } from 'react';
import { View, StyleSheet, ActivityIndicator, Text, Pressable, Platform, Linking } from 'react-native';
import { useLocalSearchParams, useRouter, useNavigation } from 'expo-router';
import { WebView } from 'react-native-webview';

export default function ReadBookScreen() {
  const { fileUri, title } = useLocalSearchParams();
  const router = useRouter();
  const navigation = useNavigation();

  // Set Judul Header sesuai Judul Buku
  useEffect(() => {
    navigation.setOptions({ title: title || 'Membaca Buku' });
  }, [title]);

  // --- FUNGSI BUKA DI APLIKASI EKSTERNAL (Solusi Android) ---
  const openExternalApp = async () => {
    try {
      const supported = await Linking.canOpenURL(fileUri);
      if (supported) {
        await Linking.openURL(fileUri);
      } else {
        alert("Tidak ada aplikasi yang bisa membuka file ini.");
      }
    } catch (err) {
      // Fallback paksa buka
      await Linking.openURL(fileUri); 
    }
  };

  if (!fileUri) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>Tidak ada file buku yang dilampirkan.</Text>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.btnText}>Kembali</Text>
        </Pressable>
      </View>
    );
  }

  // --- TAMPILAN UNTUK WEB BROWSER ---
  if (Platform.OS === 'web') {
    return (
      <View style={styles.container}>
        {/* Di Web, kita pakai iframe HTML standar */}
        <iframe 
          src={fileUri} 
          style={{ width: '100%', height: '100%', border: 'none' }} 
          title="PDF Reader"
        />
      </View>
    );
  }

  // --- TAMPILAN UNTUK ANDROID & IOS ---
  return (
    <View style={styles.container}>
      
      {/* WebView Utama */}
      <WebView 
        source={{ uri: fileUri }} 
        style={{ flex: 1 }}
        originWhitelist={['*']}
        allowFileAccess={true}
        allowFileAccessFromFileURLs={true}
        allowUniversalAccessFromFileURLs={true}
        startInLoadingState={true}
        renderLoading={() => (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#C67C4E" />
            <Text style={{marginTop: 10, color: '#555'}}>Memuat Buku...</Text>
          </View>
        )}
        onError={(syntheticEvent) => {
          const { nativeEvent } = syntheticEvent;
          console.warn('WebView error: ', nativeEvent);
        }}
      />

      {/* TOMBOL FLOATING (DARURAT)
        Berguna banget di Android jika WebView cuma muncul putih/blank.
      */}
      <Pressable style={styles.externalButton} onPress={openExternalApp}>
        <Text style={styles.externalButtonText}>Buka di App PDF Lain ↗️</Text>
      </Pressable>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  loadingContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
  },
  errorText: {
    fontSize: 16,
    color: '#D32F2F',
    marginBottom: 20,
  },
  backButton: {
    padding: 10,
    backgroundColor: '#C67C4E',
    borderRadius: 5,
  },
  btnText: {
    color: 'white',
    fontWeight: 'bold',
  },
  
  // Style Tombol Floating di bawah
  externalButton: {
    position: 'absolute',
    bottom: 30,
    alignSelf: 'center',
    backgroundColor: '#5C5470', // Ungu tua sesuai tema
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    elevation: 5, // Shadow Android
    shadowColor: '#000', // Shadow iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
  externalButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
});