import React, { createContext, useState, useEffect } from 'react';
// 1. IMPORT ASYNC STORAGE
import AsyncStorage from '@react-native-async-storage/async-storage';

export const BookContext = createContext();

export const BookProvider = ({ children }) => {
  // Data Awal (hanya dipakai jika tidak ada data di penyimpanan)
  const initialData = [
    { id: '1', title: 'Belajar React Native', author: 'Budi', year: '2024', coverKey: 'react_native', fileUri: null },
    { id: '2', title: 'Ayo Belajar Koding', author: 'Ani', year: '2023', coverKey: 'ayo_belajar', fileUri: null },
  ];

  const [books, setBooks] = useState(initialData);

  // 2. FUNGSI LOAD: Dijalankan sekali saat aplikasi dibuka
  useEffect(() => {
    const loadBooksFromStorage = async () => {
      try {
        const storedBooks = await AsyncStorage.getItem('my_library_books');
        if (storedBooks !== null) {
          // Jika ada data simpanan, pakai data itu
          setBooks(JSON.parse(storedBooks));
        }
      } catch (error) {
        console.error("Gagal memuat data:", error);
      }
    };
    loadBooksFromStorage();
  }, []);

  // 3. FUNGSI SAVE: Helper untuk menyimpan ke Storage & State
  const saveToStorage = async (newBooksList) => {
    setBooks(newBooksList); // Update Tampilan (State)
    try {
      // Simpan ke Memori HP/Browser
      await AsyncStorage.setItem('my_library_books', JSON.stringify(newBooksList));
    } catch (error) {
      console.error("Gagal menyimpan data:", error);
    }
  };

  // --- FUNGSI CRUD (Dimodifikasi agar Auto-Save) ---

  // CREATE
  const addBook = (title, author, year, coverKey, fileUri) => {
    const newBook = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      author,
      year,
      coverKey,
      fileUri,
    };
    // Buat list baru, lalu simpan
    const newBooksList = [...books, newBook];
    saveToStorage(newBooksList); 
  };

  // UPDATE
  const updateBook = (id, newTitle, newAuthor, newYear, newCoverKey, newFileUri) => {
    const newBooksList = books.map((book) =>
      book.id === id
        ? { 
            ...book, 
            title: newTitle, 
            author: newAuthor, 
            year: newYear, 
            coverKey: newCoverKey,
            fileUri: newFileUri 
          }
        : book
    );
    // Simpan perubahan
    saveToStorage(newBooksList);
  };

  // DELETE
  const deleteBook = (id) => {
    const newBooksList = books.filter((book) => book.id !== id);
    // Simpan perubahan
    saveToStorage(newBooksList);
  };

  return (
    <BookContext.Provider value={{ books, addBook, deleteBook, updateBook }}>
      {children}
    </BookContext.Provider>
  );
};