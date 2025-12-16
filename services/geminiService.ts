
// Versi Offline: Menggunakan data statis agar tidak perlu internet/API Key.

const OFFLINE_EXPLANATIONS: Record<string, string> = {
  'Kulit Semangka': "Kulit semangka itu bahan alami dari tumbuhan! Nanti dia bisa membusuk dan jadi pupuk tanaman lho! 🍉🌱",
  'Kertas Remuk': "Kertas ini terbuat dari serat pohon. Kalau didaur ulang, kita bisa menyelamatkan banyak pohon di hutan! 🌳📄",
  'Kantong Plastik': "Plastik butuh ratusan tahun untuk hancur di tanah. Yuk daur ulang biar tidak mencemari lingkungan! 🛍️🌍",
  'Botol Kaca': "Kaca bisa didaur ulang berkali-kali tanpa kehilangan kualitasnya. Hebat kan? 🍾✨",
  'Buku Bekas': "Buku bekas bisa jadi kertas baru lagi. Jangan lupa sumbangkan kalau masih layak baca ya! 📚❤️",
  'Bohlam': "Bohlam kaca harus dipisah hati-hati. Nanti kacanya bisa dilebur dan jadi barang baru lagi! 💡🔥",
  'Sisa Apel': "Sisa apel ini makanan enak buat bakteri pengurai di tanah. Nanti jadi kompos deh! 🍎🪱",
  'Pecahan Kaca': "Hati-hati ya! Pecahan kaca ini tajam. Kita pisahkan supaya aman dan bisa diolah kembali. 🍷⚠️",
  'Botol Plastik': "Botol plastik bisa diubah jadi biji plastik, lalu jadi baju atau mainan baru! Keren kan? 🧴👕",
  'Kulit Pisang': "Kulit pisang itu favoritnya tanaman sebagai pupuk alami. Cepat terurai di tanah! 🍌🌿",
  'Gelas Plastik': "Jangan buang sembarangan ya! Gelas plastik bisa menyumbat saluran air kalau tidak didaur ulang. 🥤🚫",
  'Tas Kertas': "Tas kertas ini ramah lingkungan, tapi lebih baik lagi kalau didaur ulang jadi kardus baru! 🥡📦"
};

const GENERIC_EXPLANATIONS: Record<string, string> = {
  'KERTAS': "Benda ini terbuat dari kertas. Daur ulang kertas bisa menghemat air dan energi lho! 🌳",
  'PLASTIK': "Sampah plastik susah hancur. Kita harus memisahnya supaya bisa diolah jadi barang berguna lagi! ♻️",
  'KACA': "Kaca adalah bahan yang kuat tapi mudah pecah. Kita kumpulkan biar bisa dilebur ulang! 🔥",
  'ORGANIK': "Ini berasal dari makhluk hidup. Nanti akan membusuk dan menyuburkan tanah! 🌱"
};

export const explainRecycling = async (itemName: string, binLabel: string): Promise<string> => {
  // Simulasi "berpikir" agar terasa interaktif (delay 500ms)
  await new Promise(resolve => setTimeout(resolve, 500));

  // 1. Coba cari penjelasan spesifik berdasarkan nama item
  if (OFFLINE_EXPLANATIONS[itemName]) {
    return OFFLINE_EXPLANATIONS[itemName];
  }

  // 2. Jika item baru tidak ada di kamus, gunakan penjelasan umum berdasarkan jenis tong sampah
  if (GENERIC_EXPLANATIONS[binLabel]) {
    return `Kamu benar memasukkannya ke ${binLabel}! ${GENERIC_EXPLANATIONS[binLabel]}`;
  }

  // 3. Fallback terakhir
  return "Hebat! Kamu memisahkan sampah dengan benar. Lingkungan jadi lebih bersih! 🌟";
};
