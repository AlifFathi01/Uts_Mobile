import React, { useState, useContext } from 'react';
import { View, TextInput, StyleSheet, Text, Pressable, Platform } from 'react-native';
import { BookContext } from '../context/BookContext';
import { useRouter } from 'expo-router';
import * as DocumentPicker from 'expo-document-picker';
import { Ionicons } from '@expo/vector-icons'; 

// Palet Warna Vintage
const COLORS = {
  background: '#FFFDF9', 
  text: '#333333',       
  primary: '#5C5470',    
  secondary: '#C6B4A3',  
  gray: '#A9A9A9',
  card: '#FFFFFF',
  success: '#4CAF50',    
};

export default function AddBookScreen() {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [year, setYear] = useState('');
  const [coverKey, setCoverKey] = useState('');
  
  const [fileUri, setFileUri] = useState(null);
  const [fileName, setFileName] = useState('');

  const { addBook } = useContext(BookContext);
  const router = useRouter();

  // --- FUNGSI AMBIL FILE ---
  const handlePickDocument = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['application/pdf', 'application/epub+zip'], 
        copyToCacheDirectory: true,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const file = result.assets[0];
        setFileName(file.name);

        // LOGIKA KHUSUS WEB (Convert ke Base64)
        if (Platform.OS === 'web') {
          try {
            const response = await fetch(file.uri);
            const blob = await response.blob();
            
            const reader = new FileReader();
            reader.onloadend = () => {
              const base64data = reader.result; 
              setFileUri(base64data); // Simpan string Base64
            };
            reader.readAsDataURL(blob);
          } catch (e) {
            alert("Gagal memproses file di Web.");
            console.error(e);
          }
        } else {
          // LOGIKA HP (Android/iOS)
          setFileUri(file.uri);
        }
      }
    } catch (err) {
      console.log("Batal memilih file", err);
    }
  };

  const handleSave = () => {
    if (!title || !author || !year || !coverKey) {
      alert('Harap isi data buku (Judul, Penulis, Tahun, Cover)');
      return;
    }
    
    // Cek loading file di web
    if (Platform.OS === 'web' && fileName && !fileUri) {
      alert('Sedang memproses file, mohon tunggu sebentar...');
      return;
    }

    addBook(title, author, year, coverKey, fileUri);
    router.back();
  };

  return (
    <View style={styles.modalContainer}>
      <View style={styles.formContainer}> 
        
        <Pressable onPress={() => router.back()} style={styles.closeButton}>
          <Text style={styles.closeButtonText}>X</Text>
        </Pressable>

        <Text style={styles.headerTitle}>Tambah Buku Baru</Text>

        <Text style={styles.label}>Judul Buku:</Text>
        <TextInput 
          style={styles.input} 
          value={title} 
          onChangeText={setTitle} 
          placeholder="Mis: Laskar Pelangi"
          placeholderTextColor={COLORS.gray}
        />
        
        <Text style={styles.label}>Nama Penulis:</Text>
        <TextInput 
          style={styles.input} 
          value={author} 
          onChangeText={setAuthor} 
          placeholder="Mis: Andrea Hirata"
          placeholderTextColor={COLORS.gray}
        />
        
        <Text style={styles.label}>Tahun Terbit:</Text>
        <TextInput 
          style={styles.input} 
          value={year} 
          onChangeText={setYear} 
          placeholder="Mis: 2005"
          keyboardType="numeric"
          placeholderTextColor={COLORS.gray}
        />
        
        <Text style={styles.label}>Kunci Cover (dari assets/images.js):</Text>
        <TextInput 
          style={styles.input} 
          value={coverKey} 
          onChangeText={setCoverKey} 
          placeholder="Mis: react_native"
          placeholderTextColor={COLORS.gray}
        />
        
        {/* BAGIAN UPLOAD FILE */}
        <Text style={styles.label}>File E-Book (PDF/EPUB):</Text>
        <Pressable onPress={handlePickDocument} style={styles.uploadButton}>
          <Ionicons name="cloud-upload-outline" size={20} color="white" style={{marginRight: 8}} />
          <Text style={styles.uploadButtonText}>
            {fileName ? "Ganti File" : "Pilih File dari HP"}
          </Text>
        </Pressable>
        
        {fileName ? (
          <Text style={styles.fileInfo}>
            ✅ File: <Text style={{fontWeight:'bold'}}>{fileName}</Text>
          </Text>
        ) : (
          <Text style={styles.helperText}>*Opsional</Text>
        )}
        
        <Pressable 
          onPress={handleSave} 
          style={({ pressed }) => [
            styles.saveButton, 
            pressed && styles.buttonPressed
          ]}
        >
          <Text style={styles.saveButtonText}>Simpan Buku</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center', 
    alignItems: 'center',     
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  formContainer: { 
    width: '90%', 
    padding: 20, 
    backgroundColor: COLORS.background,
    borderRadius: 15, 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.primary,
    textAlign: 'center',
    marginBottom: 15,
  },
  closeButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#E0E0E0',
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  closeButtonText: {
    color: COLORS.text,
    fontWeight: 'bold',
    fontSize: 16,
  },
  label: { 
    fontSize: 14, 
    marginBottom: 5, 
    color: COLORS.text, 
    marginTop: 5,
  },
  input: {
    height: 45,
    backgroundColor: COLORS.card,
    borderColor: COLORS.secondary,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 16,
    color: COLORS.text,
    marginBottom: 10,
  },
  uploadButton: {
    flexDirection: 'row',
    backgroundColor: COLORS.primary,
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 5,
  },
  uploadButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  fileInfo: {
    fontSize: 12,
    color: COLORS.success,
    marginBottom: 10,
    textAlign: 'center',
  },
  helperText: {
    fontSize: 12,
    color: COLORS.gray,
    marginBottom: 10,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  saveButton: {
    backgroundColor: COLORS.secondary,
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  saveButtonText: {
    color: COLORS.primary,
    fontSize: 18,
    fontWeight: 'bold',
  },
  buttonPressed: {
    opacity: 0.8,
  },
});