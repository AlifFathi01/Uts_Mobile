import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons'; // Untuk ikon tab
import { Text } from 'react-native'; // Untuk teks label tab

// Palet Warna BARU
const COLORS = {
  primary: '#5C5470',
  secondary: '#C6B4A3',
  tab_icon: '#808080', // Warna ikon tidak aktif
  tab_active_icon: '#5C5470', // Warna ikon aktif
  tab_label: '#808080', // Warna teks label
  tab_active_label: '#5C5470', // Warna teks label aktif
};

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarStyle: {
          backgroundColor: COLORS.secondary, // Background krem
          height: 70, // Tinggi tab bar
          paddingBottom: 5, // Sedikit padding bawah
          borderTopWidth: 0, // Hapus garis atas
          elevation: 0, // Hapus shadow di Android
          shadowOpacity: 0, // Hapus shadow di iOS
        },
        tabBarActiveTintColor: COLORS.tab_active_icon, // Warna ikon aktif
        tabBarInactiveTintColor: COLORS.tab_icon, // Warna ikon tidak aktif
        tabBarShowLabel: false, // Sembunyikan label bawaan jika ingin label kustom
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Perpustakaan',
          headerShown: false, // Sembunyikan header default (karena kita punya header kustom)
          tabBarIcon: ({ color }) => (
            <Ionicons name="home-outline" size={24} color={color} />
          ),
          // Jika ingin teks label custom (tidak wajib, gambar referensi tidak ada teks label)
          // tabBarLabel: ({ focused }) => (
          //   <Text style={{ color: focused ? COLORS.tab_active_label : COLORS.tab_label, fontSize: 12 }}>Home</Text>
          // ),
        }}
      />
      {/* Tambahkan tab lain jika ada, contoh: */}
      <Tabs.Screen
        name="addBookTab" // Contoh nama tab baru
        options={{
          title: 'Tambah',
          headerShown: false,
          tabBarIcon: ({ color }) => (
            <Ionicons name="add-circle-outline" size={24} color={color} />
          ),
          // tabBarLabel: ({ focused }) => (
          //   <Text style={{ color: focused ? COLORS.tab_active_label : COLORS.tab_label, fontSize: 12 }}>Tambah</Text>
          // ),
        }}
      />
      <Tabs.Screen
        name="profileTab" // Contoh nama tab baru
        options={{
          title: 'Profil',
          headerShown: false,
          tabBarIcon: ({ color }) => (
            <Ionicons name="person-outline" size={24} color={color} />
          ),
          // tabBarLabel: ({ focused }) => (
          //   <Text style={{ color: focused ? COLORS.tab_active_label : COLORS.tab_label, fontSize: 12 }}>Profil</Text>
          // ),
        }}
      />
      {/* Catatan: Tombol '+' di gambar referensi adalah di tengah bottom tab.
          Anda bisa mengubah 'addBook' menjadi tab terpisah atau tetap
          mempertahankan floating button seperti yang sudah ada.
          Jika ingin di tengah tab seperti gambar, Anda perlu sedikit
          konfigurasi lebih lanjut di Expo Router untuk tab tengah yang menonjol.
      */}
    </Tabs>
  );
}