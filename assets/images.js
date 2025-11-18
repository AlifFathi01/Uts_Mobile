// File ini akan "mendaftarkan" semua gambar di folder 'cover'

const images = {
  // Kunci 'react_native' akan memuat file 'react-logo.png'
  react_native: require('./cover/react-logo.png'), 

  // Kunci 'ayo_belajar' akan memuat file 'ayo_belajar.jpg'
  ayo_belajar: require('./cover/ayo_belajar.jpg'),
  
  // TODO: Tambahkan gambar baru di sini
  // laskar: require('./cover/laskar_pelangi.jpg'),
};

export default images;