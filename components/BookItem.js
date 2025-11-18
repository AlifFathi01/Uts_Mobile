import React from 'react';
import { View, Text, Image, StyleSheet, Pressable } from 'react-native';
import LocalImages from '../assets/images'; // <-- Pastikan ini di-import lagi
import { useRouter } from 'expo-router';

// Palet Warna
const COLORS = {
  text_dark: '#333333',
  gray: '#A9A9A9',
  card: '#FFFFFF',
  delete: '#D32F2F', 
  edit: '#1976D2', 
};

const BookItem = ({ book, onDelete }) => {
  const router = useRouter();

  const handleEdit = () => {
    router.push({ pathname: '/editBook', params: { bookId: book.id } });
  };

  const handleRead = () => {
    if (book.fileUri) {
      router.push({ 
        pathname: '/readBook', 
        params: { fileUri: book.fileUri, title: book.title } 
      });
    } else {
      alert("Buku ini belum memiliki file PDF/EPUB.");
    }
  };

  // Cek apakah gambar ada di LocalImages, jika tidak pakai gambar default (opsional)
  // atau biarkan kosong.
  const coverSource = LocalImages[book.coverKey];

  return (
    <View style={styles.listItemContainer}>
      
      {/* --- BAGIAN GAMBAR COVER (Thumbnail) --- */}
      {/* Jika kunci cover valid, tampilkan gambar. Jika tidak, kotak abu-abu */}
      {coverSource ? (
        <Image source={coverSource} style={styles.coverThumbnail} />
      ) : (
        <View style={[styles.coverThumbnail, { backgroundColor: '#ccc' }]} />
      )}
      {/* --------------------------------------- */}

      <Pressable style={styles.info} onPress={handleRead}>
        <Text style={styles.title}>{book.title}</Text>
        <Text style={styles.author}>de {book.author} ({book.year})</Text>
        {book.fileUri && <Text style={{fontSize: 10, color: 'green', marginTop: 2}}>📄 E-Book Tersedia</Text>}
      </Pressable>

      <View style={styles.buttonContainer}>
        <Pressable onPress={handleEdit} style={styles.button}>
          {/* Ikon Edit sederhana */}
          <Text style={{fontSize: 18}}>✏️</Text> 
        </Pressable>
        
        <Pressable onPress={() => onDelete(book.id)} style={styles.button}>
          {/* Ikon Hapus sederhana */}
          <Text style={{fontSize: 18}}>🗑️</Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  listItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: 15, // Lebih bulat agar modern
    padding: 10,
    marginVertical: 6, 
    // Sedikit bayangan agar pop-up
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  // --- Style Baru untuk Thumbnail ---
  coverThumbnail: {
    width: 50,   // Lebar kecil
    height: 75,  // Tinggi proporsional buku
    borderRadius: 5,
    marginRight: 15, // Jarak ke teks
    resizeMode: 'cover', // Agar gambar penuh
  },
  // --------------------------------
  info: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text_dark,
    marginBottom: 2,
  },
  author: {
    fontSize: 13,
    color: COLORS.gray,
  },
  buttonContainer: {
    flexDirection: 'row', // Tombol menyamping
    marginLeft: 5,
  },
  button: {
    padding: 8,
    marginLeft: 2,
  },
});

export default BookItem;