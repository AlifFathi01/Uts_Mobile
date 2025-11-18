import React, { useState, useContext } from 'react';
import { View, TextInput, StyleSheet, Text, Pressable } from 'react-native';
import { BookContext } from '../context/BookContext';
import { useRouter, useLocalSearchParams } from 'expo-router'; 

// Palet Warna
const COLORS = {
  background: '#F5F5F0', 
  text: '#5D4037',
  terracotta: '#C67C4E',
  gray: '#A9A9A9',
  card: '#FFFFFF',
};

export default function EditBookScreen() {
  const { bookId } = useLocalSearchParams();
  const { books, updateBook } = useContext(BookContext);
  const router = useRouter();

  const bookToEdit = books.find(b => b.id === bookId);

  const [title, setTitle] = useState(bookToEdit.title);
  const [author, setAuthor] = useState(bookToEdit.author);
  const [year, setYear] = useState(bookToEdit.year);
  const [coverKey, setCoverKey] = useState(bookToEdit.coverKey);

  const handleSave = () => {
    if (!title || !author || !year || !coverKey) {
      alert('Harap isi semua field');
      return;
    }
    updateBook(bookId, title, author, year, coverKey);
    router.back();
  };

  if (!bookToEdit) {
    return (
      <View style={styles.modalContainer}>
        <View style={styles.formContainer}>
          {/* Tambahkan tombol close juga di sini */}
          <Pressable onPress={() => router.back()} style={styles.closeButton}>
            <Text style={styles.closeButtonText}>X</Text>
          </Pressable>
          <Text>Buku tidak ditemukan!</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.modalContainer}>
      <View style={styles.formContainer}> 
        
        {/* === TOMBOL CLOSE BARU DITAMBAHKAN DI SINI === */}
        <Pressable onPress={() => router.back()} style={styles.closeButton}>
          <Text style={styles.closeButtonText}>X</Text>
        </Pressable>
        {/* ========================================= */}
        
        <Text style={styles.label}>Judul Buku:</Text>
        <TextInput
          style={styles.input}
          value={title}
          onChangeText={setTitle}
          placeholderTextColor={COLORS.gray}
        />
        
        <Text style={styles.label}>Nama Penulis:</Text>
        <TextInput
          style={styles.input}
          value={author}
          onChangeText={setAuthor}
          placeholderTextColor={COLORS.gray}
        />
        
        <Text style={styles.label}>Tahun Terbit:</Text>
        <TextInput
          style={styles.input}
          value={year}
          onChangeText={setYear}
          keyboardType="numeric"
          placeholderTextColor={COLORS.gray}
        />
        
        <Text style={styles.label}>Kunci Cover (dari assets/images.js):</Text>
        <TextInput
          style={styles.input}
          value={coverKey}
          onChangeText={setCoverKey}
          placeholderTextColor={COLORS.gray}
        />
        
        <Pressable 
          onPress={handleSave} 
          style={({ pressed }) => [
            styles.saveButton, 
            pressed && styles.buttonPressed
          ]}
        >
          <Text style={styles.saveButtonText}>Update Buku</Text>
        </Pressable>
      </View>
    </View>
  );
}

// Styles BARU untuk tampilan Modal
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
  
  // --- STYLE UNTUK TOMBOL CLOSE BARU ---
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
  // ------------------------------------

  label: { 
    fontSize: 16, 
    marginBottom: 8, 
    color: COLORS.text, 
    fontFamily: 'serif',
    marginTop: 10, // Beri jarak dari tombol close
  },
  input: {
    height: 50,
    backgroundColor: COLORS.card,
    borderColor: COLORS.terracotta,
    borderWidth: 1.5,
    borderRadius: 8,
    marginBottom: 20,
    paddingHorizontal: 15,
    fontSize: 16,
    color: COLORS.text,
    fontFamily: 'serif',
  },
  saveButton: {
    backgroundColor: COLORS.terracotta,
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  saveButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  buttonPressed: {
    opacity: 0.8,
  },
});