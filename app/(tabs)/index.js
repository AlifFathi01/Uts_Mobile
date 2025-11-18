import React, { useContext, useRef, useEffect, useState } from 'react';
import { 
  View, 
  FlatList, 
  StyleSheet, 
  Text, 
  Animated, 
  TextInput,
  Image // <-- Tambahkan Image untuk avatar
} from 'react-native';
import { BookContext } from '../../context/BookContext';
import BookItem from '../../components/BookItem';
import { Link } from 'expo-router';
// Import untuk ikon (jika ada, kalau tidak, pakai teks sementara)
import { Ionicons } from '@expo/vector-icons'; // Jika pakai Expo Vector Icons

// Palet Warna BARU
const COLORS = {
  primary: '#5C5470',    // Ungu tua (warna background header)
  secondary: '#C6B4A3',  // Coklat muda / Krem (warna aksen, background search)
  tertiary: '#FFFDF9',   // Putih gading / Off-white (background utama)
  text_dark: '#333333',  // Teks gelap
  text_light: '#F8F8F8', // Teks terang (di header)
  placeholder: '#A9A9A9',// Warna placeholder
  avatar_bg: '#E2D5CA',  // Background lingkaran avatar
  avatar_fg: '#8B7B8D',  // Warna avatar utama
  search_icon: '#808080',// Warna ikon search
};

export default function HomeScreen() {
  const { books, deleteBook } = useContext(BookContext);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredBooks, setFilteredBooks] = useState(books);

  const scaleAnim = useRef(new Animated.Value(1)).current; 
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, { toValue: 1.1, duration: 1000, useNativeDriver: true }),
        Animated.timing(scaleAnim, { toValue: 1, duration: 1000, useNativeDriver: true }),
      ])
    ).start();
  }, [scaleAnim]);
  
  useEffect(() => {
    if (searchQuery === '') {
      setFilteredBooks(books);
    } else {
      const filtered = books.filter((book) =>
        book.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredBooks(filtered);
    }
  }, [searchQuery, books]);

  const handleDelete = (id) => {
    deleteBook(id);
  };

  return (
    <View style={styles.fullContainer}> {/* Container utama, seluruh layar */}
      {/* --- HEADER KUSTOM --- */}
      <View style={styles.headerBackground}>
        {/* Lingkaran dekorasi */}
        <View style={styles.headerCircle1} />
        <View style={styles.headerCircle2} />

        <View style={styles.headerContent}>
          <Text style={styles.greetingText}>Hai, kamu yang sedang membaca</Text>
          <View style={styles.avatarContainer}>
            {/* Ini bisa diganti dengan Image dari assets Anda */}
            <Ionicons name="person-circle-outline" size={60} color={COLORS.avatar_fg} />
          </View>
        </View>
      </View>
      {/* --- AKHIR HEADER KUSTOM --- */}

      {/* --- SEARCH BAR --- */}
      <View style={styles.searchBarContainer}>
        <TextInput
          style={styles.searchBarInput}
          placeholder="search" // Sesuai gambar
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor={COLORS.placeholder}
        />
        <Ionicons name="search" size={24} color={COLORS.search_icon} style={styles.searchIcon} />
      </View>
      {/* --- AKHIR SEARCH BAR --- */}

      {/* --- DAFTAR BUKU --- */}
      <View style={styles.listSection}>
        <Text style={styles.listSectionTitle}>List Buku</Text> {/* Judul section list */}
        <FlatList
          data={filteredBooks}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            // Kita akan mengubah style BookItem nanti agar cocok
            <BookItem book={item} onDelete={handleDelete} /> 
          )}
          contentContainerStyle={{ paddingBottom: 100 }}
          showsVerticalScrollIndicator={false} // Sembunyikan scrollbar
        />
      </View>
      {/* --- AKHIR DAFTAR BUKU --- */}
      
      {/* Tombol '+' tidak berubah */}
      <Link href="/addBook"> 
        <Animated.View 
          style={[
            styles.floatingButton, 
            { transform: [{ scale: scaleAnim }] } 
          ]}
        >
          <Text style={styles.plusIcon}>+</Text>
        </Animated.View>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  fullContainer: {
    flex: 1,
    backgroundColor: COLORS.tertiary, // Background utama
  },
  headerBackground: {
    backgroundColor: COLORS.primary,
    height: 200, // Tinggi header
    borderBottomLeftRadius: 50, // Melengkung di kiri bawah
    paddingTop: 50, // Untuk isi status bar
    paddingHorizontal: 20,
    position: 'relative',
    overflow: 'hidden', // Potong lingkaran yang keluar
  },
  headerCircle1: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: 'rgba(255,255,255,0.1)', // Lingkaran transparan
    top: -50,
    left: -50,
  },
  headerCircle2: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255,255,255,0.08)',
    top: 50,
    left: 80,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
  },
  greetingText: {
    fontSize: 30,
    fontWeight: 'bold',
    color: COLORS.text_light,
  },
  avatarContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: COLORS.avatar_bg,
    justifyContent: 'center',
    alignItems: 'center',
    // Avatar inner circle (jika diperlukan)
  },

  // --- Search Bar ---
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.secondary, // Warna krem
    borderRadius: 25,
    marginHorizontal: 20,
    paddingHorizontal: 15,
    marginTop: -30, // Geser ke atas agar masuk ke header
    height: 50,
    // Bayangan
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  searchBarInput: {
    flex: 1,
    height: '100%',
    color: COLORS.text_dark,
    fontSize: 16,
    fontFamily: 'sans-serif', // Default font
    paddingRight: 10, // Ruang untuk ikon
  },
  searchIcon: {
    marginLeft: 10,
  },

  // --- List Section ---
  listSection: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  listSectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.text_dark,
    marginBottom: 15,
  },

  // --- Floating Button (Tidak berubah banyak) ---
  floatingButton: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.primary, // Ganti warna '+' agar serasi
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 8,
  },
  plusIcon: {
    fontSize: 30,
    color: COLORS.text_light, // Warna '+' putih
    lineHeight: 32,
  },
});