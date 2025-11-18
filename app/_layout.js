import { Stack } from 'expo-router';
import { BookProvider } from '../context/BookContext';

export default function RootLayout() {
  return (
    // Bungkus semua dengan 'Database'
    <BookProvider>
      <Stack>
        {/* Halaman utama (tabs) */}
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        
        {/* Halaman AddBook (dibuat jadi modal transparan) */}
        <Stack.Screen 
          name="addBook" 
          options={{ 
            title: 'Tambah Buku Baru', 
            presentation: 'transparentModal', // Ini kuncinya
            headerShown: false // Sembunyikan header bawaan
          }} 
        />

        {/* Halaman EditBook (dibuat jadi modal transparan) */}
        <Stack.Screen 
          name="editBook" 
          options={{ 
            title: 'Edit Buku', 
            presentation: 'transparentModal', // Ini kuncinya
            headerShown: false // Sembunyikan header bawaan
          }} 
        />
      </Stack>
    </BookProvider>
  );
}