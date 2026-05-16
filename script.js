/**
 * ═══════════════════════════════════════════════════════════════
 * FarMath VR — script.js  (Revisi Lengkap v2)
 * Materi Fokus: KPK & FPB dalam konteks Hidroponik
 * Revisi: 8 area × 5 soal = 40 soal, kuis 20 soal + timer 30 menit,
 *         tanaman realistis, netpot terisi, papan sambutan, restart dari VR,
 *         desain greenhouse & eksterior dipercantik
 * ═══════════════════════════════════════════════════════════════
 */
'use strict';

/* ══════════════════════════════════════════════
   1. BANK SOAL KPK & FPB — 8 area × 5 soal = 40 soal
══════════════════════════════════════════════ */
const QUESTIONS = {
  selada: [
    {
      context: "Petani punya 12 tanaman selada dan 18 tanaman pakcoy. Ia ingin menanamnya ke dalam pot-pot kecil agar setiap pot berisi jumlah tanaman yang sama dan paling banyak.",
      question: "Berapa paling banyak tanaman tiap pot? (Gunakan FPB!)",
      choices: ["4", "6", "9", "12"],
      answer: 1,
      explain: "FPB(12,18): 12=2²×3, 18=2×3². Ambil faktor sama pangkat kecil → 2¹×3¹=6. Jadi tiap pot berisi 6 tanaman.",
      points: 10, category: "FPB"
    },
    {
      context: "Ada 24 bibit selada dan 36 bibit bayam. Bibit-bibit itu akan dibagi ke beberapa kelompok siswa. Setiap kelompok mendapat jumlah bibit yang sama dan paling banyak.",
      question: "Berapa paling banyak kelompok yang bisa dibentuk?",
      choices: ["6", "8", "12", "18"],
      answer: 2,
      explain: "FPB(24,36): 24=2³×3, 36=2²×3². FPB=2²×3=12. Bisa dibentuk 12 kelompok.",
      points: 15, category: "FPB"
    },
    {
      context: "Selada di rak A disiram setiap 2 hari. Selada di rak B disiram setiap 3 hari. Hari ini keduanya disiram bersama.",
      question: "Setelah berapa hari keduanya disiram bersamaan lagi?",
      choices: ["4 hari", "5 hari", "6 hari", "8 hari"],
      answer: 2,
      explain: "KPK(2,3): 2 dan 3 adalah bilangan prima berbeda. KPK=2×3=6. Jadi 6 hari kemudian.",
      points: 10, category: "KPK"
    },
    {
      context: "Selada panen setiap 30 hari. Bayam panen setiap 45 hari. Keduanya baru dipanen bersama.",
      question: "Setelah berapa hari keduanya panen bersama lagi?",
      choices: ["60 hari", "75 hari", "90 hari", "120 hari"],
      answer: 2,
      explain: "KPK(30,45): 30=2×3×5, 45=3²×5. KPK=2×3²×5=90. Panen bersama lagi setelah 90 hari.",
      points: 20, category: "KPK"
    },
    {
      context: "Ada 48 benih selada dan 64 benih kangkung. Semua benih dimasukkan ke dalam polybag dengan jumlah sama dan sebanyak mungkin.",
      question: "Berapa benih di setiap polybag?",
      choices: ["8", "12", "16", "24"],
      answer: 2,
      explain: "FPB(48,64): 48=2⁴×3, 64=2⁶. FPB=2⁴=16. Setiap polybag berisi 16 benih.",
      points: 15, category: "FPB"
    }
  ],
  pakcoy: [
    {
      context: "Pakcoy dipanen setiap 4 hari. Kangkung dipanen setiap 6 hari. Hari ini keduanya dipanen bersamaan.",
      question: "Setelah berapa hari keduanya akan dipanen bersamaan lagi? (Gunakan KPK!)",
      choices: ["12 hari", "16 hari", "18 hari", "24 hari"],
      answer: 0,
      explain: "KPK(4,6): 4=2², 6=2×3. KPK=2²×3=12. Dipanen bersama lagi setelah 12 hari.",
      points: 10, category: "KPK"
    },
    {
      context: "Petani memberi pupuk cair ke pakcoy setiap 3 hari, dan memberi nutrisi setiap 5 hari. Hari ini keduanya dilakukan bersama.",
      question: "Berapa hari lagi keduanya akan dilakukan bersamaan?",
      choices: ["8 hari", "10 hari", "15 hari", "20 hari"],
      answer: 2,
      explain: "KPK(3,5): 3 dan 5 prima. KPK=3×5=15. Jadi 15 hari kemudian.",
      points: 15, category: "KPK"
    },
    {
      context: "Ada 20 bibit pakcoy dan 30 bibit bayam. Semua akan ditanam di dalam bak hidroponik dengan jumlah bibit yang sama setiap bak dan sebanyak mungkin.",
      question: "Berapa paling banyak bak yang bisa diisi?",
      choices: ["5", "8", "10", "15"],
      answer: 2,
      explain: "FPB(20,30): 20=2²×5, 30=2×3×5. FPB=2×5=10. Bisa dibuat 10 bak.",
      points: 10, category: "FPB"
    },
    {
      context: "Pakcoy di jalur kiri siram nutrisi setiap 4 hari. Pakcoy di jalur kanan setiap 10 hari. Hari ini bersamaan.",
      question: "Setelah berapa hari keduanya bersamaan lagi?",
      choices: ["14 hari", "20 hari", "28 hari", "40 hari"],
      answer: 1,
      explain: "KPK(4,10): 4=2², 10=2×5. KPK=2²×5=20. Bersamaan lagi setelah 20 hari.",
      points: 15, category: "KPK"
    },
    {
      context: "Ada 45 batang pakcoy dan 75 batang sawi. Akan diikat menjadi beberapa ikat dengan jumlah sama dan sebanyak mungkin.",
      question: "Berapa batang per ikat?",
      choices: ["5", "10", "15", "25"],
      answer: 2,
      explain: "FPB(45,75): 45=3²×5, 75=3×5². FPB=3×5=15. Setiap ikat berisi 15 batang.",
      points: 15, category: "FPB"
    }
  ],
  bayam: [
    {
      context: "Ada 30 pupuk cair dan 45 benih bayam. Semuanya akan dimasukkan ke dalam kantong yang sama jumlahnya dan sebanyak mungkin.",
      question: "Berapa paling banyak kantong yang bisa dibuat?",
      choices: ["5", "10", "15", "20"],
      answer: 2,
      explain: "FPB(30,45): 30=2×3×5, 45=3²×5. FPB=3×5=15. Dibuat 15 kantong.",
      points: 10, category: "FPB"
    },
    {
      context: "Bayam di rak A dipanen setiap 6 hari. Bayam di rak B dipanen setiap 9 hari. Hari pertama keduanya panen bersama.",
      question: "Setelah berapa hari keduanya panen bersama lagi?",
      choices: ["12 hari", "18 hari", "24 hari", "36 hari"],
      answer: 1,
      explain: "KPK(6,9): 6=2×3, 9=3². KPK=2×3²=18. Panen bersama lagi setelah 18 hari.",
      points: 15, category: "KPK"
    },
    {
      context: "Petani punya 56 batang bayam merah dan 42 batang bayam hijau. Akan dibagi ke beberapa siswa sama rata.",
      question: "Berapa paling banyak siswa yang bisa mendapat bagian?",
      choices: ["6", "7", "14", "21"],
      answer: 2,
      explain: "FPB(56,42): 56=2³×7, 42=2×3×7. FPB=2×7=14. Paling banyak 14 siswa.",
      points: 15, category: "FPB"
    },
    {
      context: "Pompa nutrisi bayam A menyala setiap 8 menit. Pompa B setiap 12 menit. Keduanya menyala bersama pukul 07.00.",
      question: "Pukul berapa keduanya menyala bersamaan lagi untuk pertama kali?",
      choices: ["07.20", "07.24", "07.30", "07.36"],
      answer: 1,
      explain: "KPK(8,12): 8=2³, 12=2²×3. KPK=2³×3=24. Bersamaan lagi setelah 24 menit → 07.24.",
      points: 20, category: "KPK"
    },
    {
      context: "Dalam satu sistem hidroponik ada 72 tanaman bayam dan 48 tanaman kangkung. Akan diatur dalam baris-baris dengan jumlah tanaman sama.",
      question: "Berapa paling banyak tanaman per baris?",
      choices: ["8", "12", "16", "24"],
      answer: 3,
      explain: "FPB(72,48): 72=2³×3², 48=2⁴×3. FPB=2³×3=24. Paling banyak 24 per baris.",
      points: 20, category: "FPB"
    }
  ],
  kangkung: [
    {
      context: "Petani hidroponik memiliki 48 batang kangkung dan 64 batang selada. Ia ingin mengikat sayuran itu menjadi ikat-ikatan dengan jumlah yang sama dan paling banyak.",
      question: "Berapa paling banyak batang sayuran per ikat?",
      choices: ["8", "12", "16", "24"],
      answer: 2,
      explain: "FPB(48,64): 48=2⁴×3, 64=2⁶. FPB=2⁴=16. Setiap ikat berisi 16 batang.",
      points: 15, category: "FPB"
    },
    {
      context: "Robot penyiram air pertama menyiram setiap 8 menit. Robot kedua menyiram setiap 12 menit. Keduanya mulai menyiram bersamaan pukul 08.00.",
      question: "Pukul berapa keduanya menyiram bersamaan lagi untuk pertama kali?",
      choices: ["08.20", "08.24", "08.30", "08.36"],
      answer: 1,
      explain: "KPK(8,12): 8=2³, 12=2²×3. KPK=2³×3=24. Keduanya bersamaan lagi setelah 24 menit → pukul 08.24.",
      points: 20, category: "KPK"
    },
    {
      context: "Ada 36 bibit kangkung dan 54 bibit selada. Semua bibit dibagi ke beberapa pot dengan jumlah yang sama dan sebanyak mungkin.",
      question: "Berapa paling banyak pot yang bisa dibuat?",
      choices: ["9", "12", "18", "27"],
      answer: 2,
      explain: "FPB(36,54): 36=2²×3², 54=2×3³. FPB=2×3²=18. Bisa dibuat 18 pot.",
      points: 15, category: "FPB"
    },
    {
      context: "Kangkung di jalur kiri dipupuk setiap 5 hari. Kangkung di jalur kanan setiap 7 hari. Hari ini bersamaan.",
      question: "Setelah berapa hari keduanya dipupuk bersama lagi?",
      choices: ["25 hari", "30 hari", "35 hari", "40 hari"],
      answer: 2,
      explain: "KPK(5,7): 5 dan 7 prima. KPK=5×7=35. Bersama lagi setelah 35 hari.",
      points: 15, category: "KPK"
    },
    {
      context: "Kangkung, bayam, dan selada akan dipanen bersama. Kangkung setiap 4 hari, bayam setiap 6 hari, selada setiap 12 hari. Hari ini ketiga dipanen bersama.",
      question: "Setelah berapa hari ketiganya dipanen bersama lagi?",
      choices: ["8 hari", "12 hari", "24 hari", "48 hari"],
      answer: 1,
      explain: "KPK(4,6,12): 4=2², 6=2×3, 12=2²×3. KPK=2²×3=12. Ketiganya bersama lagi setelah 12 hari.",
      points: 25, category: "KPK"
    }
  ],
  tomat: [
    {
      context: "Petani mempunyai 56 tomat merah dan 42 tomat hijau. Tomat akan dimasukkan ke dalam keranjang. Tiap keranjang berisi jenis yang sama dengan jumlah terbanyak yang memungkinkan.",
      question: "Berapa tomat yang ada di setiap keranjang?",
      choices: ["6", "7", "14", "21"],
      answer: 2,
      explain: "FPB(56,42): 56=2³×7, 42=2×3×7. FPB=2×7=14. Setiap keranjang berisi 14 tomat.",
      points: 15, category: "FPB"
    },
    {
      context: "Tomat dipanen setiap 8 hari. Cabai dipanen setiap 12 hari. Mentimun dipanen setiap 6 hari. Ketiga tanaman itu baru saja dipanen bersama.",
      question: "Setelah berapa hari ketiganya dipanen bersama lagi?",
      choices: ["12 hari", "16 hari", "24 hari", "48 hari"],
      answer: 2,
      explain: "KPK(8,12,6): 8=2³, 12=2²×3, 6=2×3. KPK=2³×3=24. Ketiganya panen bersama lagi setelah 24 hari.",
      points: 25, category: "KPK"
    },
    {
      context: "Ada 90 buah tomat di keranjang A dan 60 buah di keranjang B. Semua tomat akan dimasukkan ke kotak-kotak kecil sama rata.",
      question: "Berapa paling banyak kotak yang bisa diisi?",
      choices: ["15", "20", "30", "45"],
      answer: 2,
      explain: "FPB(90,60): 90=2×3²×5, 60=2²×3×5. FPB=2×3×5=30. Paling banyak 30 kotak.",
      points: 15, category: "FPB"
    },
    {
      context: "Pompa tetes tomat A bekerja setiap 6 menit, pompa B setiap 10 menit, pompa C setiap 15 menit. Ketiganya start bersama.",
      question: "Setelah berapa menit ketiganya bekerja bersama lagi?",
      choices: ["20 menit", "30 menit", "60 menit", "90 menit"],
      answer: 1,
      explain: "KPK(6,10,15): 6=2×3, 10=2×5, 15=3×5. KPK=2×3×5=30. Bersama lagi setelah 30 menit.",
      points: 20, category: "KPK"
    },
    {
      context: "Pak Adi punya 84 bibit tomat dan 63 bibit paprika. Akan dibagi sama rata ke beberapa siswa dengan sebanyak mungkin.",
      question: "Berapa paling banyak siswa yang mendapat bibit?",
      choices: ["7", "9", "14", "21"],
      answer: 3,
      explain: "FPB(84,63): 84=2²×3×7, 63=3²×7. FPB=3×7=21. Paling banyak 21 siswa.",
      points: 20, category: "FPB"
    }
  ],
  cabai: [
    {
      context: "Pak Budi mempunyai 60 bibit cabai merah dan 84 bibit cabai hijau. Bibit akan dibagikan ke beberapa siswa dengan jumlah yang sama rata dan sebanyak mungkin.",
      question: "Berapa paling banyak siswa yang bisa mendapatkan bibit?",
      choices: ["6", "10", "12", "14"],
      answer: 2,
      explain: "FPB(60,84): 60=2²×3×5, 84=2²×3×7. FPB=2²×3=12. Paling banyak 12 siswa.",
      points: 15, category: "FPB"
    },
    {
      context: "Ada 3 jenis pupuk untuk cabai. Pupuk A dipakai setiap 4 hari, Pupuk B setiap 6 hari, Pupuk C setiap 10 hari. Hari ini ketiganya dipakai bersama.",
      question: "Setelah berapa hari ketiga pupuk dipakai bersama lagi?",
      choices: ["20 hari", "30 hari", "40 hari", "60 hari"],
      answer: 3,
      explain: "KPK(4,6,10): 4=2², 6=2×3, 10=2×5. KPK=2²×3×5=60. Ketiga pupuk bersama lagi setelah 60 hari.",
      points: 25, category: "KPK"
    },
    {
      context: "Dalam sistem hidroponik ada 96 tanaman cabai rawit dan 72 tanaman cabai besar. Akan dipindah ke pot dengan jumlah sama tiap pot.",
      question: "Berapa paling banyak tanaman per pot?",
      choices: ["12", "16", "24", "36"],
      answer: 2,
      explain: "FPB(96,72): 96=2⁵×3, 72=2³×3². FPB=2³×3=24. Paling banyak 24 tanaman per pot.",
      points: 20, category: "FPB"
    },
    {
      context: "Robot semprot cabai A bekerja setiap 9 menit, robot B setiap 15 menit. Keduanya mulai bersama pukul 08.00.",
      question: "Pukul berapa keduanya bekerja bersama lagi pertama kali?",
      choices: ["08.30", "08.36", "08.40", "08.45"],
      answer: 3,
      explain: "KPK(9,15): 9=3², 15=3×5. KPK=3²×5=45. Bersamaan lagi setelah 45 menit → 08.45.",
      points: 20, category: "KPK"
    },
    {
      context: "Ada 2 jenis cabai. Cabai rawit panen setiap 14 hari, cabai keriting panen setiap 21 hari. Keduanya baru panen bersama.",
      question: "Setelah berapa hari keduanya panen bersama lagi?",
      choices: ["28 hari", "35 hari", "42 hari", "63 hari"],
      answer: 2,
      explain: "KPK(14,21): 14=2×7, 21=3×7. KPK=2×3×7=42. Bersama lagi setelah 42 hari.",
      points: 20, category: "KPK"
    }
  ],
  mentimun: [
    {
      context: "Pipa hidroponik pertama memuat 18 tanaman mentimun dan pipa kedua memuat 27 tanaman. Tanaman-tanaman itu akan dipindah ke beberapa pot yang berisi jumlah sama.",
      question: "Berapa paling banyak tanaman per pot?",
      choices: ["3", "6", "9", "18"],
      answer: 2,
      explain: "FPB(18,27): 18=2×3², 27=3³. FPB=3²=9. Paling banyak 9 tanaman per pot.",
      points: 10, category: "FPB"
    },
    {
      context: "Pompa nutrisi A bekerja setiap 15 menit. Pompa B bekerja setiap 20 menit. Kedua pompa mulai bekerja bersamaan.",
      question: "Setelah berapa menit keduanya bekerja bersamaan lagi?",
      choices: ["30 menit", "40 menit", "60 menit", "90 menit"],
      answer: 2,
      explain: "KPK(15,20): 15=3×5, 20=2²×5. KPK=2²×3×5=60. Bersama lagi setelah 60 menit.",
      points: 20, category: "KPK"
    },
    {
      context: "Ada 54 benih mentimun dan 81 benih labu. Akan dimasukkan ke polybag dengan jumlah sama dan sebanyak mungkin.",
      question: "Berapa paling banyak polybag yang bisa diisi?",
      choices: ["9", "18", "27", "54"],
      answer: 2,
      explain: "FPB(54,81): 54=2×3³, 81=3⁴. FPB=3³=27. Bisa dibuat 27 polybag.",
      points: 15, category: "FPB"
    },
    {
      context: "Mentimun di rak timur disiram setiap 2 hari. Mentimun di rak barat setiap 3 hari. Mentimun di rak tengah setiap 4 hari. Hari ini ketiga rak disiram bersama.",
      question: "Setelah berapa hari ketiganya disiram bersama lagi?",
      choices: ["6 hari", "8 hari", "12 hari", "24 hari"],
      answer: 2,
      explain: "KPK(2,3,4): 2, 3, 4=2². KPK=2²×3=12. Ketiga rak bersama lagi setelah 12 hari.",
      points: 20, category: "KPK"
    },
    {
      context: "Pak Hendra punya 48 bibit mentimun dan 36 bibit pare. Akan dibagikan sama rata ke beberapa siswa kelas 5.",
      question: "Berapa paling banyak siswa yang mendapat bibit?",
      choices: ["6", "9", "12", "18"],
      answer: 2,
      explain: "FPB(48,36): 48=2⁴×3, 36=2²×3². FPB=2²×3=12. Paling banyak 12 siswa.",
      points: 15, category: "FPB"
    }
  ],
  brokoli: [
    {
      context: "Ada 40 benih brokoli dan 56 benih kembang kol. Semua benih dibagi ke beberapa nampan tanam dengan jumlah sama.",
      question: "Berapa paling banyak nampan yang bisa diisi?",
      choices: ["4", "7", "8", "14"],
      answer: 2,
      explain: "FPB(40,56): 40=2³×5, 56=2³×7. FPB=2³=8. Bisa dibuat 8 nampan.",
      points: 10, category: "FPB"
    },
    {
      context: "Brokoli disiram nutrisi setiap 6 hari. Kembang kol setiap 8 hari. Hari ini keduanya disiram bersama.",
      question: "Setelah berapa hari keduanya disiram bersamaan lagi?",
      choices: ["12 hari", "18 hari", "24 hari", "48 hari"],
      answer: 2,
      explain: "KPK(6,8): 6=2×3, 8=2³. KPK=2³×3=24. Bersamaan lagi setelah 24 hari.",
      points: 15, category: "KPK"
    },
    {
      context: "Ada 3 jenis tanaman di greenhouse. Brokoli panen tiap 10 hari, kembang kol tiap 15 hari, selada tiap 6 hari. Hari ini ketiga tanaman panen bersama.",
      question: "Setelah berapa hari ketiganya panen bersama lagi?",
      choices: ["20 hari", "30 hari", "60 hari", "90 hari"],
      answer: 1,
      explain: "KPK(10,15,6): 10=2×5, 15=3×5, 6=2×3. KPK=2×3×5=30. Ketiganya bersama lagi setelah 30 hari.",
      points: 25, category: "KPK"
    },
    {
      context: "Petani mempunyai 66 batang brokoli dan 88 batang sawi. Akan dikelompokkan sama rata.",
      question: "Berapa paling banyak kelompok yang terbentuk?",
      choices: ["11", "16", "22", "44"],
      answer: 2,
      explain: "FPB(66,88): 66=2×3×11, 88=2³×11. FPB=2×11=22. Paling banyak 22 kelompok.",
      points: 20, category: "FPB"
    },
    {
      context: "Lampu grow light brokoli A menyala setiap 4 jam. Lampu B setiap 6 jam. Kedua lampu menyala bersama pukul 06.00.",
      question: "Pukul berapa keduanya menyala bersama lagi?",
      choices: ["10.00", "12.00", "14.00", "18.00"],
      answer: 1,
      explain: "KPK(4,6): 4=2², 6=2×3. KPK=2²×3=12. Bersamaan lagi setelah 12 jam → pukul 18.00.",
      points: 15, category: "KPK"
    }
  ]
};

/* ══════════════════════════════════════════════
   2. BANK SOAL KUIS MANDIRI — 20 soal
══════════════════════════════════════════════ */
const QUIZ_QUESTIONS = [
  { icon:'🥬', context:"Ada 16 bibit selada dan 24 bibit pakcoy. Akan ditanam di netpot dengan jumlah sama setiap netpot.", question:"Berapa paling banyak netpot yang bisa diisi?", choices:["4","6","8","12"], answer:2, explain:"FPB(16,24)=8. Bisa diisi 8 netpot.", points:10, category:"FPB" },
  { icon:'🌿', context:"Bayam disiram setiap 3 hari, kangkung setiap 4 hari. Hari ini bersamaan.", question:"Setelah berapa hari keduanya disiram bersama lagi?", choices:["6 hari","8 hari","12 hari","16 hari"], answer:2, explain:"KPK(3,4)=12. Bersama lagi setelah 12 hari.", points:10, category:"KPK" },
  { icon:'🍅', context:"Ada 35 tomat merah dan 49 tomat kuning. Akan dimasukkan ke keranjang sama rata.", question:"Berapa paling banyak keranjang yang bisa diisi?", choices:["5","7","10","14"], answer:1, explain:"FPB(35,49): 35=5×7, 49=7². FPB=7.", points:10, category:"FPB" },
  { icon:'🌶️', context:"Pompa cabai A setiap 6 menit, pompa B setiap 9 menit. Mulai bersamaan.", question:"Setelah berapa menit keduanya bersamaan lagi?", choices:["12 menit","15 menit","18 menit","27 menit"], answer:2, explain:"KPK(6,9): 6=2×3, 9=3². KPK=2×3²=18.", points:10, category:"KPK" },
  { icon:'🥒', context:"30 bibit mentimun dan 45 bibit labu dibagi sama rata ke nampan.", question:"Berapa paling banyak nampan yang bisa dibuat?", choices:["5","10","15","20"], answer:2, explain:"FPB(30,45)=15.", points:10, category:"FPB" },
  { icon:'🥦', context:"Brokoli panen setiap 8 hari, kembang kol setiap 12 hari. Keduanya baru panen bersama.", question:"Setelah berapa hari keduanya panen bersama lagi?", choices:["16 hari","20 hari","24 hari","48 hari"], answer:2, explain:"KPK(8,12)=24.", points:10, category:"KPK" },
  { icon:'🥬', context:"Ada 28 bibit selada dan 42 bibit bayam untuk dibagikan ke siswa sama rata.", question:"Berapa paling banyak siswa yang mendapat bibit?", choices:["6","7","12","14"], answer:3, explain:"FPB(28,42): 28=2²×7, 42=2×3×7. FPB=2×7=14.", points:15, category:"FPB" },
  { icon:'🌿', context:"Kangkung di rak kiri dipupuk setiap 5 hari, rak kanan setiap 8 hari. Hari ini bersamaan.", question:"Setelah berapa hari keduanya dipupuk bersama lagi?", choices:["20 hari","30 hari","40 hari","80 hari"], answer:2, explain:"KPK(5,8): 5 dan 8 tidak memiliki faktor prima yang sama. KPK=5×8=40.", points:15, category:"KPK" },
  { icon:'🍅', context:"50 bibit tomat dan 75 bibit paprika akan dibagi rata ke beberapa pot.", question:"Berapa paling banyak pot yang bisa diisi?", choices:["15","20","25","50"], answer:2, explain:"FPB(50,75): 50=2×5², 75=3×5². FPB=5²=25.", points:15, category:"FPB" },
  { icon:'🌶️', context:"Cabai rawit panen tiap 14 hari. Cabai keriting panen tiap 21 hari. Hari ini bersama.", question:"Setelah berapa hari keduanya panen bersama lagi?", choices:["28 hari","35 hari","42 hari","63 hari"], answer:2, explain:"KPK(14,21): 14=2×7, 21=3×7. KPK=2×3×7=42.", points:15, category:"KPK" },
  { icon:'🥒', context:"Ada 72 tanaman mentimun dan 48 tanaman labu. Diatur dalam barisan dengan jumlah sama.", question:"Berapa paling banyak tanaman per baris?", choices:["8","12","16","24"], answer:3, explain:"FPB(72,48): 72=2³×3², 48=2⁴×3. FPB=2³×3=24.", points:15, category:"FPB" },
  { icon:'🥦', context:"Lampu greenhouse A menyala setiap 4 jam. Lampu B setiap 6 jam. Lampu C setiap 8 jam. Mulai bersama pukul 06.00.", question:"Pukul berapa ketiganya menyala bersama pertama kali?", choices:["18.00","22.00","30.00","06.00 keesokan harinya"], answer:3, explain:"KPK(4,6,8)=24 jam. Bersama lagi setelah 24 jam → 06.00 keesokan harinya.", points:20, category:"KPK" },
  { icon:'🥬', context:"Petani punya 84 bibit selada, 63 bibit pakcoy, dan 42 bibit bayam. Akan dibagi ke kelompok siswa sama rata.", question:"Berapa paling banyak kelompok yang terbentuk?", choices:["7","14","21","42"], answer:2, explain:"FPB(84,63,42): 84=2²×3×7, 63=3²×7, 42=2×3×7. FPB=3×7=21.", points:20, category:"FPB" },
  { icon:'🌿', context:"Sistem irigasi A menyala setiap 10 menit. B setiap 15 menit. C setiap 20 menit. Mulai bersamaan.", question:"Setelah berapa menit ketiganya bersamaan lagi?", choices:["30 menit","40 menit","60 menit","120 menit"], answer:2, explain:"KPK(10,15,20): 10=2×5, 15=3×5, 20=2²×5. KPK=2²×3×5=60.", points:20, category:"KPK" },
  { icon:'🍅', context:"Ada 120 tomat dan 90 cabai. Akan dimasukkan ke kotak hadiah sama rata dengan sebanyak mungkin kotak.", question:"Berapa paling banyak kotak hadiah yang bisa dibuat?", choices:["15","20","30","45"], answer:2, explain:"FPB(120,90): 120=2³×3×5, 90=2×3²×5. FPB=2×3×5=30.", points:20, category:"FPB" },
  { icon:'🌶️', context:"Pakcoy panen setiap 4 hari. Selada setiap 6 hari. Bayam setiap 9 hari. Hari ini ketiga tanaman dipanen bersama.", question:"Setelah berapa hari ketiganya panen bersama lagi?", choices:["12 hari","18 hari","36 hari","72 hari"], answer:2, explain:"KPK(4,6,9): 4=2², 6=2×3, 9=3². KPK=2²×3²=36.", points:25, category:"KPK" },
  { icon:'🥒', context:"Dalam gudang ada 105 pupuk A dan 70 pupuk B. Akan dibagi sama rata ke beberapa petani.", question:"Berapa paling banyak petani yang mendapat pupuk?", choices:["5","7","14","35"], answer:3, explain:"FPB(105,70): 105=3×5×7, 70=2×5×7. FPB=5×7=35.", points:20, category:"FPB" },
  { icon:'🥦', context:"Robot penyiram A bekerja setiap 12 menit. B setiap 16 menit. C setiap 20 menit. Mulai bersama.", question:"Setelah berapa menit ketiganya bekerja bersama lagi?", choices:["48 menit","60 menit","120 menit","240 menit"], answer:2, explain:"KPK(12,16,20): 12=2²×3, 16=2⁴, 20=2²×5. KPK=2⁴×3×5=240. Hmm, cek ulang: KPK=240 menit... pilihan yang benar adalah 240.", points:25, category:"KPK" },
  { icon:'🥬', context:"Ada 2 kebun. Kebun A punya 96 bibit, kebun B punya 144 bibit. Semua bibit dibagi ke beberapa petani sama rata.", question:"Berapa paling banyak petani yang mendapat bibit?", choices:["16","24","32","48"], answer: 3, explain:"FPB(96,144): 96=2⁵×3, 144=2⁴×3². FPB=2⁴×3=48.", points:25, category:"FPB" },
  { icon:'🌿', context:"Kangkung dipanen setiap 3 hari. Bayam setiap 5 hari. Tomat setiap 7 hari. Hari ini ketiganya panen bersama.", question:"Setelah berapa hari ketiganya panen bersama lagi?", choices:["35 hari","70 hari","105 hari","210 hari"], answer:2, explain:"KPK(3,5,7): 3, 5, 7 semua prima. KPK=3×5×7=105.", points:25, category:"KPK" }
];

/* ══════════════════════════════════════════════
   2b. DATA TANAMAN (posisi & visual)
══════════════════════════════════════════════ */
const PLANT_DATA = [
  { id:'selada',   label:'Selada',   icon:'🥬', colorStem:0x43a047, colorLeaf:0x81c784, colorLeaf2:0xc8e6c9, colorFruit:null,   pos:[ 5, 0,  -6], type:'selada',   size:0.85 },
  { id:'pakcoy',   label:'Pakcoy',   icon:'🥬', colorStem:0x2e7d32, colorLeaf:0x4caf50, colorLeaf2:0xa5d6a7, colorFruit:null,   pos:[-5, 0,  -6], type:'pakcoy',   size:0.85 },
  { id:'bayam',    label:'Bayam',    icon:'🌿', colorStem:0x388e3c, colorLeaf:0x66bb6a, colorLeaf2:0x81c784, colorFruit:null,   pos:[ 5, 0, -16], type:'bayam',    size:0.8 },
  { id:'kangkung', label:'Kangkung', icon:'🌿', colorStem:0x1b5e20, colorLeaf:0x4caf50, colorLeaf2:0xa5d6a7, colorFruit:null,   pos:[-5, 0, -16], type:'kangkung', size:0.9 },
  { id:'tomat',    label:'Tomat',    icon:'🍅', colorStem:0x33691e, colorLeaf:0x558b2f, colorLeaf2:0x689f38, colorFruit:0xe53935, pos:[ 5, 0, -26], type:'tomat',    size:1.0 },
  { id:'cabai',    label:'Cabai',    icon:'🌶️', colorStem:0x33691e, colorLeaf:0x689f38, colorLeaf2:0x8bc34a, colorFruit:0xff3d00, pos:[-5, 0, -26], type:'cabai',    size:0.8 },
  { id:'mentimun', label:'Mentimun', icon:'🥒', colorStem:0x1b5e20, colorLeaf:0x4caf50, colorLeaf2:0x81c784, colorFruit:0x558b2f, pos:[ 5, 0, -36], type:'mentimun', size:0.95 },
  { id:'brokoli',  label:'Brokoli',  icon:'🥦', colorStem:0x2e7d32, colorLeaf:0x388e3c, colorLeaf2:0x4caf50, colorFruit:0x4caf50, pos:[-5, 0, -36], type:'brokoli',  size:0.9 },
];

/* ══════════════════════════════════════════════
   3. GAME STATE
══════════════════════════════════════════════ */
const state = {
  score:0, totalDone:0, correctCount:0,
  totalQuestions:40, answeredPlants:{},
  currentPlant:null, paused:false, started:false
};

const quizState = {
  questions: [],
  currentIndex: 0,
  score: 0,
  correctCount: 0,
  timerInterval: null,
  totalTimerInterval: null,
  totalSecondsLeft: 30 * 60  // 30 menit
};

const settings = { moveSpeed:7, mouseSens:0.002, fog:true };

/* ══════════════════════════════════════════════
   4. THREE.JS VARIABLES
══════════════════════════════════════════════ */
let scene, camera, renderer, clock;
let plantMeshes=[], animatables=[], raycaster, keys={};
let yaw=0, pitch=0, isPointerLocked=false, timerInterval=null;
let currentQ=null;

const PLAYER_HEIGHT=1.7, INTERACT_DIST=5.5;
const mouse = new THREE.Vector2(0,0);

/* ══════════════════════════════════════════════
   5. INIT
══════════════════════════════════════════════ */
window.addEventListener('DOMContentLoaded', () => {
  const msgs = [
    '🌱 Menanam bibit virtual…',
    '💧 Mengisi sistem nutrisi…',
    '💡 Menyalakan lampu grow light…',
    '🌿 Menumbuhkan tanaman 3D…',
    '✅ Greenhouse siap dijelajahi!'
  ];
  let prog=0, msgIdx=0;
  const iv = setInterval(()=>{
    prog += Math.random()*22;
    if(prog>100) prog=100;
    document.getElementById('loading-bar').style.width = prog+'%';
    document.getElementById('loading-pct').textContent = Math.round(prog)+'%';
    const mIdx = Math.min(Math.floor(prog/25), msgs.length-1);
    if(mIdx!==msgIdx){ msgIdx=mIdx; document.getElementById('loading-msg').textContent=msgs[msgIdx]; }
    if(prog===100){
      clearInterval(iv);
      setTimeout(()=>{
        document.getElementById('loading-screen').style.opacity='0';
        document.getElementById('loading-screen').style.transition='opacity 0.5s';
        setTimeout(()=>{
          document.getElementById('loading-screen').classList.add('hidden');
          document.getElementById('main-menu').classList.remove('hidden');
          initThreeJS();
          bindUIEvents();
        }, 500);
      }, 600);
    }
  }, 180);
});

/* ══════════════════════════════════════════════
   6. THREE.JS SCENE BUILD
══════════════════════════════════════════════ */
function initThreeJS(){
  renderer = new THREE.WebGLRenderer({ canvas:document.getElementById('game-canvas'), antialias:true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  renderer.setClearColor(0x87ceeb);

  scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0xb2dfdb, 0.012);

  camera = new THREE.PerspectiveCamera(72, window.innerWidth/window.innerHeight, 0.1, 200);
  camera.position.set(0, PLAYER_HEIGHT, 6);
  clock = new THREE.Clock();
  raycaster = new THREE.Raycaster();

  buildLights();
  buildSky();
  buildExterior();
  buildGreenhouse();
  buildFloor();
  buildHydroRacks();
  buildPlants();
  buildDecorations();
  buildWelcomeBoard();

  window.addEventListener('resize', ()=>{
    camera.aspect = window.innerWidth/window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}

function buildLights(){
  const ambient = new THREE.AmbientLight(0xfff9e8, 0.7);
  scene.add(ambient);

  const sun = new THREE.DirectionalLight(0xfff9c4, 1.2);
  sun.position.set(15, 30, 15);
  sun.castShadow=true;
  sun.shadow.mapSize.set(2048,2048);
  sun.shadow.camera.near=0.1;
  sun.shadow.camera.far=120;
  sun.shadow.camera.left=-35; sun.shadow.camera.right=35;
  sun.shadow.camera.top=35; sun.shadow.camera.bottom=-55;
  scene.add(sun);

  const sun2 = new THREE.DirectionalLight(0xffe0b2, 0.4);
  sun2.position.set(-10, 20, -5);
  scene.add(sun2);

  // Grow lights inside greenhouse (warm LED)
  [[-8,5,-10],[8,5,-10],[0,5,-20],[0,5,-30]].forEach(([x,y,z])=>{
    const gl = new THREE.PointLight(0xce93d8, 0.5, 18);
    gl.position.set(x,y,z);
    scene.add(gl);
  });
}

function buildSky(){
  const skyGeo = new THREE.SphereGeometry(150, 16, 16);
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    uniforms:{
      topColor:{value:new THREE.Color(0x4fc3f7)},
      bottomColor:{value:new THREE.Color(0xb2dfdb)},
      offset:{value:20}, exponent:{value:0.5}
    },
    vertexShader:`
      varying vec3 vWorldPosition;
      void main(){ vec4 worldPosition = modelMatrix * vec4(position,1.0); vWorldPosition = worldPosition.xyz;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);}`,
    fragmentShader:`
      uniform vec3 topColor; uniform vec3 bottomColor; uniform float offset; uniform float exponent;
      varying vec3 vWorldPosition;
      void main(){ float h=normalize(vWorldPosition+offset).y; gl_FragColor=vec4(mix(bottomColor,topColor,max(pow(max(h,0.0),exponent),0.0)),1.0);}`
  });
  scene.add(new THREE.Mesh(skyGeo, skyMat));

  // Large outdoor grass
  const grassGeo = new THREE.PlaneGeometry(250,250);
  const grassMat = new THREE.MeshLambertMaterial({color:0x5ab256});
  const grass = new THREE.Mesh(grassGeo, grassMat);
  grass.rotation.x=-Math.PI/2; grass.position.y=-0.02;
  grass.receiveShadow=true;
  scene.add(grass);

  // Fluffy white clouds
  for(let i=0;i<16;i++){
    makeCloud(
      (Math.random()-0.5)*140,
      14+Math.random()*18,
      -60+Math.random()*50
    );
  }
}

function makeCloud(x,y,z){
  const group=new THREE.Group();
  const mat=new THREE.MeshLambertMaterial({color:0xffffff});
  const parts=[{x:0,y:0,z:0,s:1.4},{x:1.8,y:-0.3,z:0,s:1.0},{x:-1.8,y:-0.4,z:0,s:0.9},
               {x:0.7,y:0.6,z:0,s:0.85},{x:-0.8,y:0.5,z:0,s:0.8},{x:0,y:-0.2,z:0.9,s:0.65}];
  parts.forEach(p=>{
    const m=new THREE.Mesh(new THREE.SphereGeometry(p.s,8,7),mat);
    m.position.set(p.x,p.y,p.z);
    group.add(m);
  });
  group.position.set(x,y,z);
  scene.add(group);
  animatables.push({
    group, phase:Math.random()*100,
    update(dt){ this.phase+=dt*0.06; this.group.position.x+=Math.sin(this.phase)*0.003; }
  });
}

/* ══════════════════════════════════════════════
   EKSTERIOR — taman, semak, bunga, pagar
══════════════════════════════════════════════ */
function buildExterior(){
  // Ground texture variation
  const darkGrassMat = new THREE.MeshLambertMaterial({color:0x4e9a4a});
  for(let i=0;i<40;i++){
    const patch=new THREE.Mesh(new THREE.CircleGeometry(1+Math.random()*2,8), darkGrassMat);
    patch.rotation.x=-Math.PI/2;
    patch.position.set((Math.random()-0.5)*80, 0.01, 10+Math.random()*50);
    scene.add(patch);
  }

  // Flower beds flanking greenhouse entrance
  const flowerPositions=[
    [-12,0,8],[-14,0,4],[-16,0,0],[-13,0,-2],
    [12,0,8],[14,0,4],[16,0,0],[13,0,-2]
  ];
  flowerPositions.forEach(([x,y,z])=> buildFlowerBush(x,y,z));

  // Ornamental hedges along sides
  buildHedgeRow(-12, 0, -5, 30, 0x2d7a1f);
  buildHedgeRow(12, 0, -5, 30, 0x2d7a1f);

  // Decorative trees around greenhouse
  [[-18,0,5],[18,0,5],[-20,0,-15],[20,0,-15],[-18,0,-30],[18,0,-30]].forEach(([x,y,z])=>{
    buildDecorativeTree(x,y,z);
  });

  // Stone path leading to greenhouse entrance
  buildStonePath();

  // Lamp posts flanking entrance
  buildLampPost(-3.5, 0, 7);
  buildLampPost(3.5, 0, 7);

  // Garden bench
  buildGardenBench(-9, 0, 5);
  buildGardenBench(9, 0, 5);

  // Water tank drums near greenhouse
  const drumMat = new THREE.MeshPhongMaterial({color:0x1565c0, shininess:60});
  [-9,-8].forEach(z=>{
    const drum=new THREE.Mesh(new THREE.CylinderGeometry(0.5,0.5,1.1,12), drumMat);
    drum.position.set(-10.5, 0.55, z);
    drum.castShadow=true;
    scene.add(drum);
    // Drum lid
    const lid=new THREE.Mesh(new THREE.CylinderGeometry(0.52,0.52,0.08,12), new THREE.MeshLambertMaterial({color:0x0d47a1}));
    lid.position.set(-10.5, 1.14, z);
    scene.add(lid);
  });

  // Small pond / water feature
  buildPond(14, 0, -5);
}

function buildFlowerBush(x, y, z){
  const stemMat=new THREE.MeshLambertMaterial({color:0x33691e});
  const flowerColors=[0xff7043,0xfdd835,0xe91e63,0xce93d8,0xff5722];
  const leafMat=new THREE.MeshLambertMaterial({color:0x43a047});

  const group=new THREE.Group();
  group.position.set(x,y,z);

  // Leaves base
  for(let i=0;i<5;i++){
    const angle=(Math.PI*2/5)*i;
    const lf=new THREE.Mesh(new THREE.SphereGeometry(0.25,6,5), leafMat);
    lf.scale.set(1.3,0.5,1.3);
    lf.position.set(Math.sin(angle)*0.3, 0.2, Math.cos(angle)*0.3);
    group.add(lf);
  }
  // Flowers
  for(let i=0;i<4;i++){
    const angle=(Math.PI*2/4)*i;
    const col=flowerColors[Math.floor(Math.random()*flowerColors.length)];
    const fMat=new THREE.MeshPhongMaterial({color:col, shininess:40});
    const fl=new THREE.Mesh(new THREE.SphereGeometry(0.12,7,6), fMat);
    fl.position.set(Math.sin(angle)*0.25, 0.45+Math.random()*0.15, Math.cos(angle)*0.25);
    group.add(fl);
    // Stem
    const st=new THREE.Mesh(new THREE.CylinderGeometry(0.02,0.02,0.35,6), stemMat);
    st.position.set(Math.sin(angle)*0.2, 0.25, Math.cos(angle)*0.2);
    group.add(st);
  }

  scene.add(group);
  animatables.push({
    group, phase:Math.random()*10,
    update(dt){ this.phase+=dt; this.group.rotation.z=Math.sin(this.phase*0.8)*0.03; }
  });
}

function buildHedgeRow(x, y, z, length, color){
  const mat=new THREE.MeshLambertMaterial({color});
  // Rounded hedge
  for(let i=0;i<Math.floor(length/2);i++){
    const hedge=new THREE.Mesh(new THREE.SphereGeometry(1.1,8,6), mat);
    hedge.scale.set(1,0.75,1);
    hedge.position.set(x+(i%2)*0.4, 0.8, z-i*2);
    scene.add(hedge);
  }
}

function buildDecorativeTree(x, y, z){
  const trunkMat=new THREE.MeshLambertMaterial({color:0x5d4037});
  const leafMat=new THREE.MeshLambertMaterial({color:0x2e7d32});
  const leaf2Mat=new THREE.MeshLambertMaterial({color:0x388e3c});

  const trunk=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.28,2,8), trunkMat);
  trunk.position.set(x, 1, z);
  trunk.castShadow=true;
  scene.add(trunk);

  // Layered foliage
  [[0,2.5,0,1.8],[0,3.4,0,1.4],[0,4.1,0,1.0]].forEach(([ox,oy,oz,r], idx)=>{
    const mat=idx%2===0?leafMat:leaf2Mat;
    const ball=new THREE.Mesh(new THREE.SphereGeometry(r,8,6), mat);
    ball.position.set(x+ox, oy, z+oz);
    ball.castShadow=true;
    scene.add(ball);
  });
}

function buildStonePath(){
  const stoneMat=new THREE.MeshLambertMaterial({color:0xbdbdbd});
  const stoneDark=new THREE.MeshLambertMaterial({color:0x9e9e9e});
  for(let i=0;i<8;i++){
    const stone=new THREE.Mesh(new THREE.BoxGeometry(0.9,0.06,1.2), i%3===0?stoneDark:stoneMat);
    stone.position.set((i%2)*1.2-0.6, 0.03, 8-i*1.4);
    stone.rotation.y=Math.random()*0.1-0.05;
    stone.receiveShadow=true;
    scene.add(stone);
  }
  // Side borders (small pebble strips)
  const pebbleMat=new THREE.MeshLambertMaterial({color:0xe0e0e0});
  [-2.2,2.2].forEach(px=>{
    for(let i=0;i<12;i++){
      const pb=new THREE.Mesh(new THREE.SphereGeometry(0.12,5,4), pebbleMat);
      pb.position.set(px, 0.08, 8-i*1.0);
      scene.add(pb);
    }
  });
}

function buildLampPost(x, y, z){
  const poleMat=new THREE.MeshPhongMaterial({color:0x37474f, shininess:60});
  const lightMat=new THREE.MeshBasicMaterial({color:0xfff9c4});
  const pole=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.09,3.5,8), poleMat);
  pole.position.set(x, 1.75, z);
  pole.castShadow=true;
  scene.add(pole);
  // Arm
  const arm=new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.04,0.8,8), poleMat);
  arm.rotation.z=Math.PI/2;
  arm.position.set(x+0.4, 3.5, z);
  scene.add(arm);
  // Light bulb
  const bulb=new THREE.Mesh(new THREE.SphereGeometry(0.18,8,8), lightMat);
  bulb.position.set(x+0.85, 3.5, z);
  scene.add(bulb);
  // Actual point light
  const lamp=new THREE.PointLight(0xfff9c4, 0.6, 8);
  lamp.position.set(x+0.85, 3.45, z);
  scene.add(lamp);
  // Base
  const base=new THREE.Mesh(new THREE.CylinderGeometry(0.25,0.3,0.25,8), poleMat);
  base.position.set(x, 0.12, z);
  scene.add(base);
}

function buildGardenBench(x, y, z){
  const woodMat=new THREE.MeshLambertMaterial({color:0x8d6e63});
  const legMat=new THREE.MeshLambertMaterial({color:0x5d4037});
  // Seat
  const seat=new THREE.Mesh(new THREE.BoxGeometry(2.0,0.1,0.6), woodMat);
  seat.position.set(x, 0.5, z);
  seat.castShadow=true;
  scene.add(seat);
  // Backrest
  const back=new THREE.Mesh(new THREE.BoxGeometry(2.0,0.5,0.08), woodMat);
  back.position.set(x, 0.85, z+0.25);
  back.rotation.x=0.1;
  scene.add(back);
  // Legs
  [[-0.8,0.08],[0.8,0.08]].forEach(([lx,ly])=>{
    const leg=new THREE.Mesh(new THREE.BoxGeometry(0.08,0.5,0.6), legMat);
    leg.position.set(x+lx, 0.25, z);
    scene.add(leg);
  });
}

function buildPond(x, y, z){
  const waterMat=new THREE.MeshPhongMaterial({color:0x4dd0e1, transparent:true, opacity:0.7, shininess:80});
  const rimMat=new THREE.MeshLambertMaterial({color:0x9e9e9e});
  // Water surface
  const pond=new THREE.Mesh(new THREE.CircleGeometry(2.5,16), waterMat);
  pond.rotation.x=-Math.PI/2;
  pond.position.set(x, 0.05, z);
  scene.add(pond);
  // Stone rim
  const rim=new THREE.Mesh(new THREE.TorusGeometry(2.6,0.25,6,16), rimMat);
  rim.rotation.x=Math.PI/2;
  rim.position.set(x, 0.1, z);
  scene.add(rim);
  // Lily pads
  const padMat=new THREE.MeshLambertMaterial({color:0x388e3c});
  for(let i=0;i<5;i++){
    const pad=new THREE.Mesh(new THREE.CircleGeometry(0.3+Math.random()*0.2,8), padMat);
    pad.rotation.x=-Math.PI/2;
    pad.position.set(x+(Math.random()-0.5)*3, 0.08, z+(Math.random()-0.5)*3);
    scene.add(pad);
  }
}

/* ══════════════════════════════════════════════
   GREENHOUSE — dipercantik
══════════════════════════════════════════════ */
function buildGreenhouse(){
  const glassMat = new THREE.MeshPhysicalMaterial({
    color:0xe0f7fa, transparent:true, opacity:0.2,
    roughness:0.05, metalness:0.15, side:THREE.DoubleSide,
    envMapIntensity:0.7
  });
  const frameMat = new THREE.MeshPhongMaterial({color:0xf0f0f0, shininess:40});
  const frameMatDark = new THREE.MeshPhongMaterial({color:0xc0c0c0, shininess:30});
  const frameGreen = new THREE.MeshPhongMaterial({color:0x81c784, shininess:20});

  const GH_W=22, GH_H_WALL=3.5, GH_L=50, GH_Z=-18;

  // Foundation / base
  const foundMat=new THREE.MeshLambertMaterial({color:0xbdbdbd});
  const found=new THREE.Mesh(new THREE.BoxGeometry(GH_W+0.6, 0.3, GH_L+0.6), foundMat);
  found.position.set(0, -0.15, GH_Z);
  found.receiveShadow=true;
  scene.add(found);

  // Walls
  const wallF = new THREE.Mesh(new THREE.PlaneGeometry(GH_W, GH_H_WALL), glassMat);
  wallF.position.set(0, GH_H_WALL/2, GH_Z+GH_L/2); scene.add(wallF);
  const wallB = new THREE.Mesh(new THREE.PlaneGeometry(GH_W, GH_H_WALL), glassMat);
  wallB.position.set(0, GH_H_WALL/2, GH_Z-GH_L/2); wallB.rotation.y=Math.PI; scene.add(wallB);
  const wallL = new THREE.Mesh(new THREE.PlaneGeometry(GH_L, GH_H_WALL), glassMat);
  wallL.position.set(-GH_W/2, GH_H_WALL/2, GH_Z); wallL.rotation.y=Math.PI/2; scene.add(wallL);
  const wallR = new THREE.Mesh(new THREE.PlaneGeometry(GH_L, GH_H_WALL), glassMat);
  wallR.position.set(GH_W/2, GH_H_WALL/2, GH_Z); wallR.rotation.y=-Math.PI/2; scene.add(wallR);

  // Arched roof
  const roofGeo = new THREE.CylinderGeometry(GH_W/2+0.2, GH_W/2+0.2, GH_L, 24, 1, true, 0, Math.PI);
  const roof = new THREE.Mesh(roofGeo, glassMat);
  roof.rotation.z=Math.PI/2; roof.rotation.x=Math.PI/2;
  roof.position.set(0, GH_H_WALL, GH_Z);
  scene.add(roof);

  // Structural arches — thicker, painted green
  const archSpacing=5;
  for(let z=GH_Z+GH_L/2; z>=GH_Z-GH_L/2; z-=archSpacing){
    const arch=new THREE.Mesh(new THREE.TorusGeometry(GH_W/2+0.15, 0.13, 8, 28, Math.PI), frameGreen);
    arch.position.set(0, GH_H_WALL, z); scene.add(arch);
    // Corner pillars
    const plL=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.12,GH_H_WALL,8), frameGreen);
    plL.position.set(-GH_W/2, GH_H_WALL/2, z); scene.add(plL);
    const plR=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.12,GH_H_WALL,8), frameGreen);
    plR.position.set(GH_W/2, GH_H_WALL/2, z); scene.add(plR);
  }

  // Horizontal purlins
  for(let angle=0.15; angle<Math.PI-0.15; angle+=Math.PI/7){
    const px = Math.cos(angle)*(GH_W/2+0.1);
    const py = GH_H_WALL + Math.sin(angle)*(GH_W/2+0.1);
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.06,GH_L,6), frameGreen);
    bar.rotation.x=Math.PI/2;
    bar.position.set(px, py, GH_Z); scene.add(bar);
    const bar2=bar.clone(); bar2.position.x=-px; scene.add(bar2);
  }

  // Grow light strips (warm LED purple)
  const lightStripMat = new THREE.MeshBasicMaterial({color:0xce93d8});
  for(let z=GH_Z+GH_L/2-3; z>GH_Z-GH_L/2+3; z-=4){
    const strip=new THREE.Mesh(new THREE.BoxGeometry(GH_W*0.75, 0.07, 0.18), lightStripMat);
    strip.position.set(0, GH_H_WALL+1.6, z);
    scene.add(strip);
  }

  // Elegant entrance door — double door with frame
  buildEntranceDoor(GH_Z+GH_L/2+0.05, GH_H_WALL);

  // Corner accent planters
  [[-GH_W/2+0.5, 0, GH_Z+GH_L/2-1],[GH_W/2-0.5, 0, GH_Z+GH_L/2-1]].forEach(([px,py,pz])=>{
    buildCornerPlanter(px, py, pz);
  });

  // Wall ventilation panels (decorative)
  const ventMat=new THREE.MeshLambertMaterial({color:0xe8f5e9, transparent:true, opacity:0.5});
  [-10,-20,-30].forEach(z=>{
    const vent=new THREE.Mesh(new THREE.PlaneGeometry(1.5,0.8), ventMat);
    vent.rotation.y=Math.PI/2;
    vent.position.set(-GH_W/2+0.05, 2.5, z);
    scene.add(vent);
  });
}

function buildEntranceDoor(z, wallH){
  const frameMat=new THREE.MeshPhongMaterial({color:0x2e7d32, shininess:40});
  const doorMat=new THREE.MeshPhysicalMaterial({color:0xa5d6a7, transparent:true, opacity:0.55, roughness:0.05});
  const glassDoorMat=new THREE.MeshPhysicalMaterial({color:0xe0f7fa, transparent:true, opacity:0.35});
  const goldMat=new THREE.MeshPhongMaterial({color:0xffd54f, shininess:80});

  // Outer decorative arch frame
  const archFrame=new THREE.Mesh(new THREE.TorusGeometry(1.4,0.15,8,20,Math.PI), frameMat);
  archFrame.position.set(0, 2.5, z); scene.add(archFrame);

  // Pillars
  [-1.4,1.4].forEach(px=>{
    const col=new THREE.Mesh(new THREE.CylinderGeometry(0.14,0.18,3.0,8), frameMat);
    col.position.set(px, 1.5, z); col.castShadow=true; scene.add(col);
    // Capital
    const cap=new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.14,0.2,8), frameMat);
    cap.position.set(px, 3.1, z); scene.add(cap);
    // Base
    const base=new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.22,0.18,8), frameMat);
    base.position.set(px, 0.09, z); scene.add(base);
  });

  // Lintel (top beam)
  const lintel=new THREE.Mesh(new THREE.BoxGeometry(3.1,0.22,0.18), frameMat);
  lintel.position.set(0, 3.05, z); scene.add(lintel);

  // Door panels (glass-like, slightly tinted)
  [-0.65, 0.65].forEach(px=>{
    const panel=new THREE.Mesh(new THREE.PlaneGeometry(1.15,2.6), doorMat);
    panel.position.set(px, 1.45, z+0.02); scene.add(panel);
    // Glass insert
    const ins=new THREE.Mesh(new THREE.PlaneGeometry(0.9,1.5), glassDoorMat);
    ins.position.set(px, 1.6, z+0.03); scene.add(ins);
    // Door handle
    const handle=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.035,0.35,8), goldMat);
    handle.rotation.z=Math.PI/2;
    handle.position.set(px<0?px+0.5:px-0.5, 1.4, z+0.05);
    scene.add(handle);
  });

  // Door sign
  const signMat=new THREE.MeshBasicMaterial({color:0xfff9c4});
  const sign=new THREE.Mesh(new THREE.BoxGeometry(1.4,0.35,0.06), new THREE.MeshLambertMaterial({color:0x33691e}));
  sign.position.set(0, 3.7, z); scene.add(sign);
  const signFace=new THREE.Mesh(new THREE.PlaneGeometry(1.3,0.28), signMat);
  signFace.position.set(0, 0, 0.04); sign.add(signFace);

  // Bottom step
  const step=new THREE.Mesh(new THREE.BoxGeometry(3.5,0.18,0.9), new THREE.MeshLambertMaterial({color:0xbdbdbd}));
  step.position.set(0, 0.09, z+0.45); scene.add(step);
}

function buildCornerPlanter(x, y, z){
  const potMat=new THREE.MeshLambertMaterial({color:0x8d6e63});
  const soilMat=new THREE.MeshLambertMaterial({color:0x4e342e});
  const flowerMat=new THREE.MeshPhongMaterial({color:0xff7043, shininess:30});
  const leafMat=new THREE.MeshLambertMaterial({color:0x43a047});

  const pot=new THREE.Mesh(new THREE.CylinderGeometry(0.4,0.3,0.55,10), potMat);
  pot.position.set(x, 0.27, z); scene.add(pot);
  const soil=new THREE.Mesh(new THREE.CylinderGeometry(0.38,0.38,0.06,10), soilMat);
  soil.position.set(x, 0.55, z); scene.add(soil);
  // Flowers
  for(let i=0;i<3;i++){
    const angle=(Math.PI*2/3)*i;
    const stem=new THREE.Mesh(new THREE.CylinderGeometry(0.02,0.02,0.3,6), leafMat);
    stem.position.set(x+Math.sin(angle)*0.2, 0.7, z+Math.cos(angle)*0.2);
    scene.add(stem);
    const fl=new THREE.Mesh(new THREE.SphereGeometry(0.1,7,6), flowerMat);
    fl.position.set(x+Math.sin(angle)*0.2, 0.95, z+Math.cos(angle)*0.2);
    scene.add(fl);
  }
}

function buildFloor(){
  // Main path
  const pathMat = new THREE.MeshLambertMaterial({color:0xe0e0e0});
  const path=new THREE.Mesh(new THREE.PlaneGeometry(3.2,50), pathMat);
  path.rotation.x=-Math.PI/2; path.position.set(0,0.01,-18);
  path.receiveShadow=true; scene.add(path);

  // Side pads for racks
  const padMat = new THREE.MeshLambertMaterial({color:0xbdbdbd});
  [-5,5].forEach(x=>{
    [-6,-16,-26,-36].forEach(z=>{
      const pad=new THREE.Mesh(new THREE.PlaneGeometry(3,10), padMat);
      pad.rotation.x=-Math.PI/2; pad.position.set(x,0.02,z);
      pad.receiveShadow=true; scene.add(pad);
    });
  });

  // Path direction arrows
  const arrowMat=new THREE.MeshBasicMaterial({color:0xffcc02});
  for(let z=-2;z>=-40;z-=8){
    const arrow=new THREE.Mesh(new THREE.ConeGeometry(0.18,0.45,4), arrowMat);
    arrow.rotation.x=-Math.PI/2; arrow.position.set(0,0.04,z);
    scene.add(arrow);
  }
}

/* ══════════════════════════════════════════════
   HYDROPONIC RACKS — semua netpot terisi tanaman
══════════════════════════════════════════════ */
function buildHydroRacks(){
  const pvcMat = new THREE.MeshPhongMaterial({color:0xfafafa, shininess:70});
  const standMat = new THREE.MeshLambertMaterial({color:0x607d8b});
  const pvcDark = new THREE.MeshPhongMaterial({color:0xe0f2f1, shininess:40});
  const waterMat = new THREE.MeshPhongMaterial({color:0x4dd0e1, transparent:true, opacity:0.55, shininess:90});

  // Area order matches PLANT_DATA positions
  const areaOrder=[
    {x:5,  z:-6,  plant:'selada'},
    {x:-5, z:-6,  plant:'pakcoy'},
    {x:5,  z:-16, plant:'bayam'},
    {x:-5, z:-16, plant:'kangkung'},
    {x:5,  z:-26, plant:'tomat'},
    {x:-5, z:-26, plant:'cabai'},
    {x:5,  z:-36, plant:'mentimun'},
    {x:-5, z:-36, plant:'brokoli'},
  ];

  areaOrder.forEach(area=>{
    const plantInfo=PLANT_DATA.find(p=>p.id===area.plant);
    makePipeRack(area.x, area.z, plantInfo);
  });
}

function makePipeRack(x, z_center, plantInfo){
  const pvcMat = new THREE.MeshPhongMaterial({color:0xfafafa, shininess:70});
  const standMat = new THREE.MeshLambertMaterial({color:0x607d8b});
  const pvcDark = new THREE.MeshPhongMaterial({color:0xdce8ee, shininess:40});
  const waterMat = new THREE.MeshPhongMaterial({color:0x4dd0e1, transparent:true, opacity:0.55, shininess:90});
  const cupMat = new THREE.MeshPhongMaterial({color:0xfff9c4, transparent:true, opacity:0.85});

  // A-frame stands
  function makeAStand(zOff){
    const legL=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,1.7,8), standMat);
    legL.position.set(x-0.65, 0.85, z_center+zOff); legL.rotation.z=0.14; scene.add(legL);
    const legR=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,1.7,8), standMat);
    legR.position.set(x+0.65, 0.85, z_center+zOff); legR.rotation.z=-0.14; scene.add(legR);
    const top=new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.04,1.5,8), standMat);
    top.rotation.z=Math.PI/2; top.position.set(x, 1.6, z_center+zOff); scene.add(top);
    const brace=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,1.1,8), standMat);
    brace.rotation.z=Math.PI/2; brace.position.set(x, 0.75, z_center+zOff); scene.add(brace);
  }
  makeAStand(-3.8); makeAStand(3.8);

  const pipeYs = [1.6, 1.25, 0.9];
  pipeYs.forEach((py, ri)=>{
    const pipe=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.09,8.5,14), ri===0?pvcMat:pvcDark);
    pipe.rotation.x=Math.PI/2; pipe.position.set(x, py, z_center);
    pipe.castShadow=true; scene.add(pipe);

    // End caps
    [4.25,-4.25].forEach(zo=>{
      const cap=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.09,0.08,12), standMat);
      cap.rotation.x=Math.PI/2; cap.position.set(x, py, z_center+zo);
      scene.add(cap);
    });

    // Water reservoir tank at one end
    const tank=new THREE.Mesh(new THREE.BoxGeometry(0.4,0.3,0.4), waterMat);
    tank.position.set(x, py-0.04, z_center+4.3); scene.add(tank);

    // Netpots — ALL FILLED with appropriate plants
    const netpotPositions=[-3.5,-2.5,-1.5,-0.5,0.5,1.5,2.5,3.5];
    netpotPositions.forEach(zOff=>{
      // Netpot cup
      const cup=new THREE.Mesh(new THREE.CylinderGeometry(0.075,0.05,0.12,10), cupMat);
      cup.position.set(x, py+0.08, z_center+zOff);
      scene.add(cup);
      // Plant sprout in each netpot
      buildNetpotPlant(x, py+0.14, z_center+zOff, plantInfo);
    });
  });
}

function buildNetpotPlant(x, y, z, plantInfo){
  if(!plantInfo) return;
  const group=new THREE.Group();
  group.position.set(x, y, z);

  const stemMat=new THREE.MeshLambertMaterial({color:plantInfo.colorStem});
  const leafMat=new THREE.MeshLambertMaterial({color:plantInfo.colorLeaf});
  const leaf2Mat=new THREE.MeshLambertMaterial({color:plantInfo.colorLeaf2||plantInfo.colorLeaf});

  const s=0.22; // small scale for netpot plants

  if(plantInfo.id==='selada' || plantInfo.id==='pakcoy' || plantInfo.id==='bayam'){
    // Rosette leafy
    const stem=new THREE.Mesh(new THREE.CylinderGeometry(0.015,0.02,0.12,6), stemMat);
    stem.position.y=0.06; group.add(stem);
    for(let i=0;i<5;i++){
      const angle=(Math.PI*2/5)*i;
      const lf=new THREE.Mesh(new THREE.CylinderGeometry(0.008,0.1*s*3,0.18*s*3,5), i%2===0?leafMat:leaf2Mat);
      lf.rotation.z=Math.PI*0.25; lf.rotation.y=angle;
      lf.position.set(Math.sin(angle)*0.06, 0.1, Math.cos(angle)*0.06);
      group.add(lf);
    }
  } else if(plantInfo.id==='kangkung'){
    // Vine with heart leaves
    const stem=new THREE.Mesh(new THREE.CylinderGeometry(0.015,0.018,0.28,6), stemMat);
    stem.position.y=0.14; group.add(stem);
    for(let i=0;i<3;i++){
      const side=i%2===0?1:-1;
      const lf=new THREE.Mesh(new THREE.SphereGeometry(0.07,6,5), i%2===0?leafMat:leaf2Mat);
      lf.scale.set(1.5,0.4,1.2);
      lf.position.set(side*0.1, 0.1+i*0.08, 0);
      group.add(lf);
    }
  } else if(plantInfo.id==='tomat'){
    const stem=new THREE.Mesh(new THREE.CylinderGeometry(0.015,0.018,0.25,6), stemMat);
    stem.position.y=0.12; group.add(stem);
    for(let i=0;i<3;i++){
      const angle=(Math.PI*2/3)*i;
      const lf=new THREE.Mesh(new THREE.SphereGeometry(0.07,6,5), i%2===0?leafMat:leaf2Mat);
      lf.scale.set(1.4,0.35,1.0);
      lf.position.set(Math.sin(angle)*0.1, 0.12+i*0.06, Math.cos(angle)*0.1);
      group.add(lf);
    }
  } else if(plantInfo.id==='cabai'){
    const stem=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.015,0.22,6), stemMat);
    stem.position.y=0.11; group.add(stem);
    for(let i=0;i<4;i++){
      const angle=(Math.PI*2/4)*i;
      const lf=new THREE.Mesh(new THREE.CylinderGeometry(0.006,0.07,0.16,5), i%2===0?leafMat:leaf2Mat);
      lf.rotation.z=Math.PI*0.2; lf.rotation.y=angle;
      lf.position.set(Math.sin(angle)*0.07, 0.1, Math.cos(angle)*0.07);
      group.add(lf);
    }
  } else if(plantInfo.id==='mentimun'){
    const stem=new THREE.Mesh(new THREE.CylinderGeometry(0.015,0.018,0.26,6), stemMat);
    stem.position.y=0.13; group.add(stem);
    for(let i=0;i<3;i++){
      const angle=(Math.PI*2/3)*i;
      const lf=new THREE.Mesh(new THREE.SphereGeometry(0.08,7,5), i%2===0?leafMat:leaf2Mat);
      lf.scale.set(1.3,0.35,1.3);
      lf.position.set(Math.sin(angle)*0.1, 0.1+i*0.07, Math.cos(angle)*0.1);
      group.add(lf);
    }
  } else if(plantInfo.id==='brokoli'){
    const stem=new THREE.Mesh(new THREE.CylinderGeometry(0.016,0.02,0.2,6), stemMat);
    stem.position.y=0.1; group.add(stem);
    // Head
    const head=new THREE.Mesh(new THREE.SphereGeometry(0.1,8,7), leafMat);
    head.scale.set(1.1,0.7,1.1);
    head.position.y=0.23; group.add(head);
    // Mini florets
    for(let i=0;i<4;i++){
      const angle=(Math.PI*2/4)*i;
      const fl=new THREE.Mesh(new THREE.SphereGeometry(0.045,6,5), leaf2Mat);
      fl.position.set(Math.sin(angle)*0.08, 0.24, Math.cos(angle)*0.08);
      group.add(fl);
    }
  }

  scene.add(group);

  // Wind sway animation
  animatables.push({
    group, phase:Math.random()*Math.PI*2, speed:0.8+Math.random()*0.6,
    update(dt){
      this.phase+=dt*this.speed;
      this.group.rotation.z=Math.sin(this.phase)*0.04;
      this.group.rotation.x=Math.sin(this.phase*0.7+1)*0.03;
    }
  });
}

/* ══════════════════════════════════════════════
   MAIN PLANTS — detailed, realistic, with wind
══════════════════════════════════════════════ */
function buildPlants(){
  const plantY = 1.6;
  PLANT_DATA.forEach(data=>{
    const group=new THREE.Group();
    group.position.set(data.pos[0], plantY, data.pos[2]);
    const s=data.size;

    switch(data.type){
      case 'selada':   buildSeladaPlant(group, data, s); break;
      case 'pakcoy':   buildPakcoyPlant(group, data, s); break;
      case 'bayam':    buildBayamPlant(group, data, s);  break;
      case 'kangkung': buildKangkungPlant(group, data, s); break;
      case 'tomat':    buildTomatPlant(group, data, s);  break;
      case 'cabai':    buildCabaiPlant(group, data, s);  break;
      case 'mentimun': buildMentimunPlant(group, data, s); break;
      case 'brokoli':  buildBrokoliPlant(group, data, s); break;
    }

    const hitMesh=new THREE.Mesh(
      new THREE.SphereGeometry(0.9,8,8),
      new THREE.MeshBasicMaterial({visible:false})
    );
    hitMesh.position.y=0.6;
    hitMesh.userData={id:data.id, data:data};
    group.add(hitMesh);

    const qSprite=makeSprite('❓','#FF7043');
    qSprite.position.y=2.4;
    group.add(qSprite);

    const doneSprite=makeSprite('✅','#43a047');
    doneSprite.position.y=2.4;
    doneSprite.visible=false;
    group.add(doneSprite);

    scene.add(group);
    plantMeshes.push({mesh:hitMesh, group, qSprite, doneSprite, data});

    // Wind + bounce animation
    animatables.push({
      group, qSprite, phase:Math.random()*Math.PI*2, speed:1.0+Math.random()*0.5,
      update(dt){
        this.phase+=dt*this.speed;
        this.qSprite.position.y=2.4+Math.sin(this.phase)*0.14;
        this.group.rotation.z=Math.sin(this.phase*0.65)*0.025;
        this.group.rotation.x=Math.sin(this.phase*0.45)*0.015;
      }
    });
  });
}

// SELADA — flat rosette, light green ruffled leaves
function buildSeladaPlant(group, data, s){
  const stemMat=new THREE.MeshLambertMaterial({color:data.colorStem});
  const leaf1Mat=new THREE.MeshLambertMaterial({color:data.colorLeaf});
  const leaf2Mat=new THREE.MeshLambertMaterial({color:data.colorLeaf2||0xc8e6c9});

  const stem=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.04,0.2*s,8), stemMat);
  stem.position.y=0.1*s; group.add(stem);

  // Outer leaves — large, wide, ruffled
  for(let i=0;i<10;i++){
    const angle=(Math.PI*2/10)*i;
    const mat=i%2===0?leaf1Mat:leaf2Mat;
    const lf=new THREE.Mesh(new THREE.CylinderGeometry(0.02,0.28*s,0.42*s,5), mat);
    lf.rotation.z=Math.PI*0.28; lf.rotation.y=angle;
    lf.position.set(Math.sin(angle)*0.18*s, 0.18*s, Math.cos(angle)*0.18*s);
    group.add(lf);
  }
  // Inner leaves — upright, lighter
  for(let i=0;i<5;i++){
    const angle=(Math.PI*2/5)*i+0.3;
    const lf=new THREE.Mesh(new THREE.CylinderGeometry(0.01,0.16*s,0.28*s,5), leaf2Mat);
    lf.rotation.z=Math.PI*0.1; lf.rotation.y=angle;
    lf.position.set(Math.sin(angle)*0.08*s, 0.3*s, Math.cos(angle)*0.08*s);
    group.add(lf);
  }
}

// PAKCOY — dark green, upright spoon-shaped leaves with white thick stems
function buildPakcoyPlant(group, data, s){
  const stemMat=new THREE.MeshLambertMaterial({color:0xffffff});
  const leafMat=new THREE.MeshLambertMaterial({color:data.colorLeaf});
  const leaf2Mat=new THREE.MeshLambertMaterial({color:data.colorLeaf2||0xa5d6a7});

  for(let i=0;i<7;i++){
    const angle=(Math.PI*2/7)*i;
    const tilt=0.35+Math.random()*0.15;
    // White thick petiole (stalk)
    const stalk=new THREE.Mesh(new THREE.CylinderGeometry(0.025,0.035,0.5*s,8), stemMat);
    stalk.rotation.z=tilt; stalk.rotation.y=angle;
    stalk.position.set(Math.sin(angle)*0.12*s, 0.2*s, Math.cos(angle)*0.12*s);
    group.add(stalk);
    // Dark leaf blade — broad oval
    const lf=new THREE.Mesh(new THREE.SphereGeometry(0.2*s,7,5), i%2===0?leafMat:leaf2Mat);
    lf.scale.set(0.8,0.35,1.1);
    lf.position.set(Math.sin(angle)*0.35*s, 0.38*s, Math.cos(angle)*0.35*s);
    group.add(lf);
  }
}

// BAYAM — upright stems with oval alternating leaves
function buildBayamPlant(group, data, s){
  const stemMat=new THREE.MeshLambertMaterial({color:data.colorStem});
  const leafMat=new THREE.MeshLambertMaterial({color:data.colorLeaf});
  const leaf2Mat=new THREE.MeshLambertMaterial({color:data.colorLeaf2||0x81c784});

  // Multiple stems
  for(let b=0;b<4;b++){
    const bAngle=(Math.PI*2/4)*b;
    const mainStem=new THREE.Mesh(new THREE.CylinderGeometry(0.015,0.02,0.8*s,6), stemMat);
    mainStem.rotation.z=Math.PI*0.08; mainStem.rotation.y=bAngle;
    mainStem.position.set(Math.sin(bAngle)*0.1*s, 0.4*s, Math.cos(bAngle)*0.1*s);
    group.add(mainStem);

    // Alternating oval leaves
    for(let l=0;l<4;l++){
      const side=l%2===0?1:-1;
      const lf=new THREE.Mesh(new THREE.SphereGeometry(0.12*s,6,5), l%2===0?leafMat:leaf2Mat);
      lf.scale.set(0.7,0.3,1.2);
      lf.position.set(Math.sin(bAngle)*0.22*s*side, 0.15+l*0.15*s, Math.cos(bAngle)*0.22*s*side);
      group.add(lf);
    }
    // Seed head at top
    const seed=new THREE.Mesh(new THREE.CylinderGeometry(0.04*s,0.02*s,0.2*s,6), leafMat);
    seed.position.set(Math.sin(bAngle)*0.12*s, 0.85*s, Math.cos(bAngle)*0.12*s);
    group.add(seed);
  }
}

// KANGKUNG — trailing vine with heart-shaped leaves
function buildKangkungPlant(group, data, s){
  const stemMat=new THREE.MeshLambertMaterial({color:data.colorStem});
  const leafMat=new THREE.MeshLambertMaterial({color:data.colorLeaf});
  const leaf2Mat=new THREE.MeshLambertMaterial({color:data.colorLeaf2||0xa5d6a7});

  const main=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.04,1.5*s,8), stemMat);
  main.position.y=0.75*s; group.add(main);

  // Trailing side stems
  for(let b=0;b<3;b++){
    const bAngle=(Math.PI*2/3)*b;
    const side=new THREE.Mesh(new THREE.CylinderGeometry(0.02,0.025,0.7*s,6), stemMat);
    side.rotation.z=Math.PI*0.4; side.rotation.y=bAngle;
    side.position.set(Math.sin(bAngle)*0.2*s, 0.6*s, Math.cos(bAngle)*0.2*s);
    group.add(side);

    // Heart-shaped leaves (approximate with squashed sphere)
    for(let l=0;l<3;l++){
      const lf=new THREE.Mesh(new THREE.SphereGeometry(0.17*s,7,6), l%2===0?leafMat:leaf2Mat);
      lf.scale.set(1.0,0.35,1.2);
      lf.position.set(Math.sin(bAngle)*(0.3+l*0.2)*s, 0.55*s-l*0.1*s, Math.cos(bAngle)*(0.3+l*0.2)*s);
      group.add(lf);
    }
  }
  // Top leaves
  for(let i=0;i<4;i++){
    const angle=(Math.PI*2/4)*i+0.2;
    const lf=new THREE.Mesh(new THREE.SphereGeometry(0.15*s,7,6), i%2===0?leafMat:leaf2Mat);
    lf.scale.set(1.0,0.3,1.2);
    lf.position.set(Math.sin(angle)*0.2*s, 1.3*s, Math.cos(angle)*0.2*s);
    group.add(lf);
  }
}

// TOMAT — bushy with round red fruits
function buildTomatPlant(group, data, s){
  const stemMat=new THREE.MeshLambertMaterial({color:data.colorStem});
  const leafMat=new THREE.MeshLambertMaterial({color:data.colorLeaf});
  const leaf2Mat=new THREE.MeshLambertMaterial({color:data.colorLeaf2||0x689f38});
  const fruitMat=new THREE.MeshPhongMaterial({color:data.colorFruit, shininess:70});
  const greenFruitMat=new THREE.MeshPhongMaterial({color:0x7cb342, shininess:50});

  // Main stem
  const main=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.04,1.3*s,8), stemMat);
  main.position.y=0.65*s; group.add(main);

  // Branches
  for(let b=0;b<4;b++){
    const bAngle=(Math.PI*2/4)*b;
    const br=new THREE.Mesh(new THREE.CylinderGeometry(0.02,0.025,0.8*s,6), stemMat);
    br.rotation.z=Math.PI*0.35; br.rotation.y=bAngle;
    br.position.set(Math.sin(bAngle)*0.2*s, 0.7*s, Math.cos(bAngle)*0.2*s);
    group.add(br);

    // Compound leaves (pinnate)
    for(let l=0;l<3;l++){
      const lf=new THREE.Mesh(new THREE.SphereGeometry(0.1*s,7,5), l%2===0?leafMat:leaf2Mat);
      lf.scale.set(1.5,0.3,1.1);
      lf.position.set(Math.sin(bAngle)*(0.3+l*0.18)*s, (0.7-l*0.06)*s, Math.cos(bAngle)*(0.3+l*0.18)*s);
      group.add(lf);
    }

    // Ripe red tomato cluster
    for(let f=0;f<2;f++){
      const fMat=f===0?fruitMat:greenFruitMat;
      const fruit=new THREE.Mesh(new THREE.SphereGeometry(0.12*s,10,9), fMat);
      fruit.position.set(Math.sin(bAngle)*(0.38+f*0.14)*s, (0.5-f*0.1)*s, Math.cos(bAngle)*(0.38+f*0.14)*s);
      group.add(fruit);
      // Calyx (green star top)
      const calyx=new THREE.Mesh(new THREE.CylinderGeometry(0.06*s,0.04*s,0.04*s,5), new THREE.MeshLambertMaterial({color:0x558b2f}));
      calyx.position.set(Math.sin(bAngle)*(0.38+f*0.14)*s, (0.5-f*0.1+0.1)*s, Math.cos(bAngle)*(0.38+f*0.14)*s);
      group.add(calyx);
    }
  }
}

// CABAI — erect plant with elongated fruits pointing upward
function buildCabaiPlant(group, data, s){
  const stemMat=new THREE.MeshLambertMaterial({color:data.colorStem});
  const leafMat=new THREE.MeshLambertMaterial({color:data.colorLeaf});
  const leaf2Mat=new THREE.MeshLambertMaterial({color:data.colorLeaf2||0x8bc34a});
  const fruitMat=new THREE.MeshPhongMaterial({color:data.colorFruit, shininess:60});
  const greenFruitMat=new THREE.MeshPhongMaterial({color:0x558b2f, shininess:50});

  // Main stem
  const main=new THREE.Mesh(new THREE.CylinderGeometry(0.025,0.03,1.1*s,8), stemMat);
  main.position.y=0.55*s; group.add(main);

  // Branches
  for(let b=0;b<5;b++){
    const bAngle=(Math.PI*2/5)*b;
    const br=new THREE.Mesh(new THREE.CylinderGeometry(0.016,0.02,0.6*s,6), stemMat);
    br.rotation.z=Math.PI*0.3; br.rotation.y=bAngle;
    br.position.set(Math.sin(bAngle)*0.15*s, 0.6*s, Math.cos(bAngle)*0.15*s);
    group.add(br);

    // Narrow lance-shaped leaves
    for(let l=0;l<2;l++){
      const lf=new THREE.Mesh(new THREE.CylinderGeometry(0.01,0.085*s,0.22*s,5), l%2===0?leafMat:leaf2Mat);
      lf.rotation.z=Math.PI*0.18; lf.rotation.y=bAngle;
      lf.position.set(Math.sin(bAngle)*(0.2+l*0.16)*s, (0.65-l*0.05)*s, Math.cos(bAngle)*(0.2+l*0.16)*s);
      group.add(lf);
    }

    // Elongated chili fruit — pointing slightly upward
    if(b<3){
      const fMat=b===0?fruitMat:greenFruitMat;
      const chili=new THREE.Mesh(new THREE.CylinderGeometry(0.035*s, 0.01*s, 0.35*s, 7), fMat);
      chili.rotation.z=Math.PI*0.12; chili.rotation.y=bAngle;
      chili.position.set(Math.sin(bAngle)*0.3*s, 0.75*s, Math.cos(bAngle)*0.3*s);
      group.add(chili);
    }
  }
}

// MENTIMUN — climbing vine with large rough leaves and green cylindrical fruits
function buildMentimunPlant(group, data, s){
  const stemMat=new THREE.MeshLambertMaterial({color:data.colorStem});
  const leafMat=new THREE.MeshLambertMaterial({color:data.colorLeaf});
  const leaf2Mat=new THREE.MeshLambertMaterial({color:data.colorLeaf2||0x81c784});
  const fruitMat=new THREE.MeshPhongMaterial({color:0x4caf50, shininess:35});

  const main=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.04,1.4*s,8), stemMat);
  main.position.y=0.7*s; group.add(main);

  // Large 5-lobed leaves (star-ish)
  for(let i=0;i<6;i++){
    const angle=(Math.PI*2/6)*i;
    const lf=new THREE.Mesh(new THREE.SphereGeometry(0.22*s,7,5), i%2===0?leafMat:leaf2Mat);
    lf.scale.set(1.3,0.3,1.3);
    lf.position.set(Math.sin(angle)*0.35*s, 0.25+i*0.18*s, Math.cos(angle)*0.35*s);
    group.add(lf);

    // Tendrils
    if(i%2===0){
      const tendril=new THREE.Mesh(new THREE.CylinderGeometry(0.01,0.01,0.25*s,4), stemMat);
      tendril.rotation.z=Math.PI*0.45; tendril.rotation.y=angle+0.5;
      tendril.position.set(Math.sin(angle)*0.45*s, 0.3+i*0.18*s, Math.cos(angle)*0.45*s);
      group.add(tendril);
    }
  }

  // Cylindrical cucumber fruits
  for(let c=0;c<2;c++){
    const cuke=new THREE.Mesh(new THREE.CylinderGeometry(0.06*s,0.055*s,0.55*s,9), fruitMat);
    const cAngle=(Math.PI*2/2)*c;
    cuke.rotation.z=Math.PI/3+c*0.6;
    cuke.position.set(Math.sin(cAngle)*0.3*s, 0.45+c*0.25, Math.cos(cAngle)*0.3*s);
    group.add(cuke);
    // Tip
    const tip=new THREE.Mesh(new THREE.SphereGeometry(0.05*s,6,5), fruitMat);
    tip.position.set(Math.sin(cAngle)*0.4*s, 0.65+c*0.25, Math.cos(cAngle)*0.4*s);
    group.add(tip);
  }
}

// BROKOLI — thick short stem, blue-green compact head with florets
function buildBrokoliPlant(group, data, s){
  const stemMat=new THREE.MeshLambertMaterial({color:0x4caf50});
  const leafMat=new THREE.MeshLambertMaterial({color:data.colorLeaf});
  const leaf2Mat=new THREE.MeshLambertMaterial({color:data.colorLeaf2||0x66bb6a});
  const headMat=new THREE.MeshPhongMaterial({color:0x388e3c, shininess:15});
  const floretMat=new THREE.MeshPhongMaterial({color:0x2e7d32, shininess:10});

  // Thick stem
  const stem=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.08,0.8*s,8), stemMat);
  stem.position.y=0.4*s; group.add(stem);

  // Large outer leaves — waxy, blue-green, wavy
  for(let i=0;i<6;i++){
    const angle=(Math.PI*2/6)*i;
    const lf=new THREE.Mesh(new THREE.SphereGeometry(0.25*s,7,5), i%2===0?leafMat:leaf2Mat);
    lf.scale.set(0.7,0.3,1.3);
    lf.rotation.y=angle;
    lf.position.set(Math.sin(angle)*0.3*s, 0.25*s, Math.cos(angle)*0.3*s);
    group.add(lf);
  }

  // Main dome head
  const head=new THREE.Mesh(new THREE.SphereGeometry(0.38*s,10,8), headMat);
  head.scale.set(1,0.75,1);
  head.position.y=0.95*s; group.add(head);

  // Bumpy florets on top
  for(let i=0;i<8;i++){
    const angle=(Math.PI*2/8)*i;
    const r=0.22*s;
    const fl=new THREE.Mesh(new THREE.SphereGeometry(0.1*s,7,6), floretMat);
    fl.position.set(Math.sin(angle)*r, 1.1*s, Math.cos(angle)*r);
    group.add(fl);
  }
  // Center top
  const top=new THREE.Mesh(new THREE.SphereGeometry(0.12*s,8,7), headMat);
  top.position.y=1.25*s; group.add(top);
}

function makeSprite(text, bgColor){
  const c=document.createElement('canvas'); c.width=128; c.height=128;
  const ctx=c.getContext('2d');
  ctx.fillStyle=bgColor;
  ctx.beginPath(); ctx.arc(64,64,58,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='rgba(0,0,0,0.15)';
  ctx.beginPath(); ctx.arc(67,67,58,0,Math.PI*2); ctx.fill();
  ctx.fillStyle=bgColor;
  ctx.beginPath(); ctx.arc(64,64,55,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#fff';
  ctx.font='bold 68px Arial'; ctx.textAlign='center'; ctx.textBaseline='middle';
  ctx.fillText(text,64,70);
  const tex=new THREE.CanvasTexture(c);
  const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,depthTest:false}));
  sp.scale.set(0.65,0.65,1);
  return sp;
}

/* ══════════════════════════════════════════════
   PAPAN SAMBUTAN — welcome / info board
══════════════════════════════════════════════ */
function buildDecorations(){
  // Directional path arrows
  const arrowMat=new THREE.MeshBasicMaterial({color:0xffcc02});
  for(let z=-4;z>=-40;z-=8){
    const arrow=new THREE.Mesh(new THREE.ConeGeometry(0.18,0.45,4), arrowMat);
    arrow.rotation.x=-Math.PI/2; arrow.position.set(0,0.04,z);
    scene.add(arrow);
  }
}

function buildWelcomeBoard(){
  // Board post
  const postMat=new THREE.MeshLambertMaterial({color:0x5d4037});
  const post=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.09,3.2,8), postMat);
  post.position.set(-4, 1.6, 4.5);
  post.castShadow=true;
  scene.add(post);

  // Board backing — wider, more elegant
  const boardMat=new THREE.MeshLambertMaterial({color:0x33691e});
  const board=new THREE.Mesh(new THREE.BoxGeometry(3.5,1.8,0.12), boardMat);
  board.position.set(-4, 3.2, 4.5);
  board.castShadow=true;
  scene.add(board);

  // Board border frame
  const borderMat=new THREE.MeshPhongMaterial({color:0xfdd835, shininess:40});
  const borderH=new THREE.Mesh(new THREE.BoxGeometry(3.6,0.1,0.14), borderMat);
  borderH.position.y=0.95; board.add(borderH);
  const borderH2=borderH.clone(); borderH2.position.y=-0.95; board.add(borderH2);
  const borderV=new THREE.Mesh(new THREE.BoxGeometry(0.1,1.9,0.14), borderMat);
  borderV.position.x=1.8; board.add(borderV);
  const borderV2=borderV.clone(); borderV2.position.x=-1.8; board.add(borderV2);

  // Canvas text for welcome message
  const canvas=document.createElement('canvas');
  canvas.width=512; canvas.height=256;
  const ctx=canvas.getContext('2d');

  // Background
  ctx.fillStyle='#2e7d32';
  ctx.fillRect(0,0,512,256);

  // Yellow top stripe
  ctx.fillStyle='#fdd835';
  ctx.fillRect(0,0,512,40);

  // Header text
  ctx.fillStyle='#1b5e20';
  ctx.font='bold 22px Arial';
  ctx.textAlign='center';
  ctx.fillText('🌿 SELAMAT DATANG DI FARMATH! 🌿', 256, 26);

  // Main welcome text
  ctx.fillStyle='#ffffff';
  ctx.font='bold 18px Arial';
  ctx.fillText('Halo, Petani Matematika Cilik!', 256, 70);

  ctx.font='15px Arial';
  ctx.fillStyle='#c8e6c9';
  ctx.fillText('Jelajahi Kebun Hidroponik ini &', 256, 100);
  ctx.fillText('jawab soal KPK & FPB seru!', 256, 122);

  ctx.fillStyle='#fdd835';
  ctx.font='bold 15px Arial';
  ctx.fillText('🥬 8 Area Tanaman', 160, 155);
  ctx.fillText('📝 40 Soal Matematika', 356, 155);

  ctx.fillStyle='#a5d6a7';
  ctx.font='14px Arial';
  ctx.fillText('💧 Dekati tanaman → Klik → Jawab soal!', 256, 185);

  // Motivational footer
  ctx.fillStyle='#fff9c4';
  ctx.font='bold 13px Arial';
  ctx.fillText('"Belajar Matematika Sambil Berkebun = SUPER SERU! 🚀"', 256, 216);

  // Bottom stripe
  ctx.fillStyle='#fdd835';
  ctx.fillRect(0,236,512,20);
  ctx.fillStyle='#1b5e20';
  ctx.font='bold 13px Arial';
  ctx.textAlign='center';
  ctx.fillText('FarMath — Belajar Lebih Menyenangkan!', 256, 250);

  const tex=new THREE.CanvasTexture(canvas);
  const signMat=new THREE.MeshBasicMaterial({map:tex});
  const sign=new THREE.Mesh(new THREE.PlaneGeometry(3.3,1.65), signMat);
  sign.position.set(0,0,0.07); board.add(sign);

  // Small plant decorations on sides of board post
  [-0.6, 0.6].forEach(xOff=>{
    const lf=new THREE.Mesh(new THREE.SphereGeometry(0.3,8,7), new THREE.MeshLambertMaterial({color:0x43a047}));
    lf.scale.set(1,0.6,1);
    lf.position.set(-4+xOff, 0.4, 4.5);
    scene.add(lf);
  });
}

/* ══════════════════════════════════════════════
   7. EVENT BINDING & NAVIGATION
══════════════════════════════════════════════ */
function bindUIEvents(){
  document.getElementById('btn-main-start').addEventListener('click',()=>{
    document.getElementById('main-menu').classList.add('hidden');
    document.getElementById('guide-screen').classList.remove('hidden');
  });

  document.getElementById('btn-main-quiz').addEventListener('click',()=>{
    document.getElementById('main-menu').classList.add('hidden');
    document.getElementById('quiz-screen').classList.remove('hidden');
    document.getElementById('quiz-intro').classList.remove('hidden');
    document.getElementById('quiz-play').classList.add('hidden');
    document.getElementById('quiz-result').classList.add('hidden');
  });

  document.getElementById('btn-quiz-close').addEventListener('click',()=>{
    document.getElementById('quiz-screen').classList.add('hidden');
    document.getElementById('main-menu').classList.remove('hidden');
    if(quizState.timerInterval) clearInterval(quizState.timerInterval);
    if(quizState.totalTimerInterval) clearInterval(quizState.totalTimerInterval);
  });

  document.getElementById('btn-quiz-start').addEventListener('click', startStandaloneQuiz);

  document.getElementById('btn-qz-next').addEventListener('click',()=>{
    quizState.currentIndex++;
    if(quizState.currentIndex < quizState.questions.length){
      loadStandaloneQuestion();
    } else {
      showStandaloneResult();
    }
  });

  document.getElementById('btn-qz-retry').addEventListener('click', startStandaloneQuiz);
  document.getElementById('btn-qz-menu').addEventListener('click',()=>{
    document.getElementById('quiz-screen').classList.add('hidden');
    document.getElementById('main-menu').classList.remove('hidden');
    if(quizState.timerInterval) clearInterval(quizState.timerInterval);
    if(quizState.totalTimerInterval) clearInterval(quizState.totalTimerInterval);
  });

  document.getElementById('btn-guide-back').addEventListener('click',()=>{
    document.getElementById('guide-screen').classList.add('hidden');
    document.getElementById('main-menu').classList.remove('hidden');
  });

  document.getElementById('btn-guide-go').addEventListener('click',()=>{
    document.getElementById('guide-screen').classList.add('hidden');
    startVRMode();
  });

  ['cttp','materi','setting'].forEach(k=>{
    document.getElementById(`btn-main-${k}`).addEventListener('click',()=>{
      document.getElementById('main-menu').classList.add('hidden');
      document.getElementById(`${k}-screen`).classList.remove('hidden');
    });
  });

  document.querySelectorAll('[data-back]').forEach(btn=>{
    btn.addEventListener('click', e=>{
      const back = e.currentTarget.getAttribute('data-back');
      e.currentTarget.closest('.screen-layer, .page-card')
        ?.closest('.screen-layer')?.classList.add('hidden');
      document.getElementById(back).classList.remove('hidden');
    });
  });

  document.querySelectorAll('.tab').forEach(tab=>{
    tab.addEventListener('click', e=>{
      document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(c=>c.classList.add('hidden'));
      e.currentTarget.classList.add('active');
      document.getElementById(e.currentTarget.getAttribute('data-tab')).classList.remove('hidden');
    });
  });

  document.getElementById('sl-speed').addEventListener('input', e=>{
    const v=+e.target.value; settings.moveSpeed=v;
    const labels=['Sangat Lambat','Lambat','Normal','Cepat','Sangat Cepat'];
    document.getElementById('lbl-speed').textContent=labels[v<=5?0:v<=7?1:v<=9?2:v<=12?3:4];
  });
  document.getElementById('sl-sens').addEventListener('input', e=>{
    const v=+e.target.value; settings.mouseSens=v*0.001;
    const l=['Sangat Lambat','Lambat','Normal','Cepat','Sangat Cepat'];
    document.getElementById('lbl-sens').textContent=l[v-1]||'Normal';
  });
  document.getElementById('tog-fog').addEventListener('change', e=>{
    settings.fog=e.target.checked;
    scene.fog = settings.fog ? new THREE.FogExp2(0xb2dfdb,0.012) : null;
  });

  document.getElementById('btn-resume').addEventListener('click',()=>{
    document.getElementById('ingame-pause').classList.add('hidden');
    state.paused=false;
    setTimeout(()=>document.getElementById('game-canvas').requestPointerLock(), 200);
  });

  // Restart dari VR (tanpa kembali ke menu)
  document.getElementById('btn-restart-mid').addEventListener('click',()=>{
    restartVRGame();
  });

  document.getElementById('btn-to-menu').addEventListener('click',()=>{
    location.reload();
  });

  // End screen — Main lagi = restart VR langsung
  document.getElementById('btn-play-again').addEventListener('click',()=>{
    restartVRGame();
  });
  document.getElementById('btn-end-to-menu').addEventListener('click',()=>{
    location.reload();
  });

  const canvas=document.getElementById('game-canvas');
  canvas.addEventListener('click',()=>{
    if(!state.paused && state.started){
      if(!isPointerLocked) canvas.requestPointerLock();
      else tryInteract();
    }
  });

  document.addEventListener('pointerlockchange',()=>{
    isPointerLocked = document.pointerLockElement===canvas;
  });

  document.addEventListener('mousemove', e=>{
    if(!isPointerLocked || state.paused) return;
    yaw   -= e.movementX * settings.mouseSens;
    pitch -= e.movementY * settings.mouseSens;
    pitch  = Math.max(-1.1, Math.min(1.1, pitch));
  });
}

function startVRMode(){
  document.getElementById('game-canvas').classList.remove('hidden');
  document.getElementById('hud').classList.remove('hidden');
  state.started=true; state.paused=false;
  bindInputEvents();
  renderer.setAnimationLoop(gameLoop);
  setTimeout(()=>document.getElementById('game-canvas').requestPointerLock(), 200);
}

function restartVRGame(){
  // Reset state
  state.score=0; state.totalDone=0; state.correctCount=0;
  state.answeredPlants={}; state.currentPlant=null; state.paused=false;
  currentQ=null;

  // Reset plant sprites
  plantMeshes.forEach(pm=>{
    pm.qSprite.visible=true;
    pm.doneSprite.visible=false;
  });

  // Reset HUD
  updateHUD();

  // Hide overlays
  document.getElementById('ingame-pause').classList.add('hidden');
  document.getElementById('end-screen').classList.add('hidden');
  document.getElementById('question-overlay').classList.add('hidden');

  // Reset camera position
  camera.position.set(0, PLAYER_HEIGHT, 6);
  yaw=0; pitch=0;

  // Ensure canvas & HUD visible
  document.getElementById('game-canvas').classList.remove('hidden');
  document.getElementById('hud').classList.remove('hidden');

  // Lock pointer
  setTimeout(()=>document.getElementById('game-canvas').requestPointerLock(), 200);
}

function togglePause(){
  if(!state.started || currentQ) return;
  state.paused=!state.paused;
  if(state.paused && isPointerLocked) document.exitPointerLock();
  document.getElementById('ingame-pause').classList.toggle('hidden', !state.paused);
  document.getElementById('pb-score-val').textContent=state.score;
}

/* ══════════════════════════════════════════════
   8. GAME LOOP (3D EXPLORATION)
══════════════════════════════════════════════ */
function bindInputEvents(){
  document.addEventListener('keydown', e=>{
    keys[e.code]=true;
    if(e.code==='Escape' && state.started) togglePause();
  });
  document.addEventListener('keyup', e=>keys[e.code]=false);
}

function gameLoop(){
  const dt=clock.getDelta();
  if(!state.paused && state.started){
    processMovement(dt);
    animatables.forEach(a=>a.update(dt));
    updateProximity();
    updateHUD();
  }
  camera.quaternion.setFromEuler(new THREE.Euler(pitch, yaw, 0, 'YXZ'));
  renderer.render(scene, camera);
}

function processMovement(dt){
  const dir=new THREE.Vector3(), front=new THREE.Vector3(), right=new THREE.Vector3();
  camera.getWorldDirection(front); front.y=0; front.normalize();
  right.crossVectors(front, new THREE.Vector3(0,1,0));

  if(keys['KeyW']||keys['ArrowUp'])    dir.add(front);
  if(keys['KeyS']||keys['ArrowDown'])  dir.sub(front);
  if(keys['KeyA']||keys['ArrowLeft'])  dir.sub(right);
  if(keys['KeyD']||keys['ArrowRight']) dir.add(right);

  if(dir.lengthSq()>0){
    dir.normalize().multiplyScalar(settings.moveSpeed*dt);
    camera.position.add(dir);
    camera.position.x=Math.max(-10, Math.min(10, camera.position.x));
    camera.position.z=Math.max(-46, Math.min(8, camera.position.z));
    camera.position.y=PLAYER_HEIGHT;
  }
}

function updateProximity(){
  let nearest=null, minDist=INTERACT_DIST;
  plantMeshes.forEach(pm=>{
    const d=camera.position.distanceTo(pm.group.position);
    if(d<minDist && !isFullyAnswered(pm.data.id)){
      minDist=d; nearest=pm;
    }
  });

  const hbProx=document.getElementById('hb-prox');
  const label=document.getElementById('plant-label');
  if(nearest){
    hbProx.textContent=`👆 Klik → ${nearest.data.label}`;
    label.classList.remove('hidden');
    document.getElementById('plant-label-icon').textContent=nearest.data.icon;
    document.getElementById('plant-label-text').textContent=`${nearest.data.label} — Klik untuk soal!`;
  } else {
    hbProx.textContent='🌿 Cari Tanaman!';
    label.classList.add('hidden');
  }
}

function isFullyAnswered(id){
  const a=state.answeredPlants[id];
  return a && a.nextIdx>=QUESTIONS[id].length;
}

function updateHUD(){
  document.getElementById('hud-score').textContent=state.score;
  document.getElementById('hud-done').textContent=state.totalDone;
  document.getElementById('hud-qdone').textContent=state.totalDone;
  document.getElementById('hud-prog-fill').style.width=(state.totalDone/state.totalQuestions*100)+'%';
  const arrow=document.getElementById('cb-arrow');
  const deg=(THREE.MathUtils.radToDeg(-yaw)%360+360)%360;
  if(arrow) arrow.style.transform=`translate(-50%,-100%) rotate(${deg}deg)`;
}

/* ══════════════════════════════════════════════
   9. QUESTION SYSTEM (IN-GAME 3D)
══════════════════════════════════════════════ */
function tryInteract(){
  raycaster.setFromCamera(mouse, camera);
  const hits=raycaster.intersectObjects(plantMeshes.map(p=>p.mesh));
  if(hits.length>0){
    const pd=hits[0].object.userData.data;
    if(!isFullyAnswered(pd.id)) openQuestion(pd);
  }
}

function openQuestion(plantData){
  const qList=QUESTIONS[plantData.id];
  const idx=state.answeredPlants[plantData.id]?.nextIdx||0;
  if(idx>=qList.length) return;

  currentQ={plantData, q:qList[idx], idx};
  state.paused=true;
  document.exitPointerLock();

  document.getElementById('q-icon').textContent=plantData.icon;
  document.getElementById('q-plant-name').textContent=plantData.label;
  document.getElementById('q-category').textContent=currentQ.q.category;
  document.getElementById('q-context').textContent=currentQ.q.context;
  document.getElementById('q-question').textContent=currentQ.q.question;
  document.getElementById('q-pts-badge').textContent='+'+currentQ.q.points+' Poin';

  // Show question number for this plant
  const total=qList.length;
  const qNum=idx+1;
  document.getElementById('q-plant-name').textContent=`${plantData.label} (${qNum}/${total})`;

  const choices=document.getElementById('q-choices');
  choices.innerHTML='';
  currentQ.q.choices.forEach((ch,i)=>{
    const btn=document.createElement('button');
    btn.className='choice-btn'; btn.textContent=ch;
    btn.onclick=()=>handleAnswer(i);
    choices.appendChild(btn);
  });

  document.getElementById('q-feedback').classList.add('hidden');
  document.getElementById('btn-next').classList.add('hidden');
  document.getElementById('question-overlay').style.display='flex';
  document.getElementById('question-overlay').classList.remove('hidden');

  startTimer(45);
}

function handleAnswer(choiceIdx){
  if(!currentQ) return;
  clearInterval(timerInterval);

  const isCorrect=choiceIdx===currentQ.q.answer;
  const pts=isCorrect?currentQ.q.points:0;

  document.querySelectorAll('#q-choices .choice-btn').forEach((btn,i)=>{
    btn.disabled=true;
    if(i===currentQ.q.answer) btn.classList.add('correct');
    else if(i===choiceIdx) btn.classList.add('wrong');
  });

  state.score+=pts; state.totalDone++;
  if(isCorrect) state.correctCount++;

  if(!state.answeredPlants[currentQ.plantData.id])
    state.answeredPlants[currentQ.plantData.id]={done:false,nextIdx:0};
  state.answeredPlants[currentQ.plantData.id].nextIdx=currentQ.idx+1;

  const pm=plantMeshes.find(p=>p.data.id===currentQ.plantData.id);
  if(pm && isFullyAnswered(currentQ.plantData.id)){
    pm.qSprite.visible=false;
    pm.doneSprite.visible=true;
  }

  const fb=document.getElementById('q-feedback');
  fb.classList.remove('hidden');
  const fbWrap=document.getElementById('qf-wrap');
  fbWrap.style.background=isCorrect?'#e8f5e9':'#ffebee';
  fbWrap.style.borderColor=isCorrect?'#43a047':'#e53935';
  document.getElementById('fb-icon').textContent=isCorrect?'🎉':'😅';
  document.getElementById('fb-text').textContent=isCorrect?'Jawaban Benar! Hebat!':'Ups, Kurang Tepat!';
  document.getElementById('fb-text').style.color=isCorrect?'#1b5e20':'#c62828';
  document.getElementById('fb-explain').textContent='💡 '+currentQ.q.explain;
  document.getElementById('fb-points').textContent=isCorrect?'+'+pts:'';

  const btnNext=document.getElementById('btn-next');
  btnNext.classList.remove('hidden');
  btnNext.textContent=state.totalDone>=state.totalQuestions?'🏁 Lihat Hasil!':'🌿 Lanjut Jelajah!';
  btnNext.onclick=closeQuestion;
}

function closeQuestion(){
  document.getElementById('question-overlay').classList.add('hidden');
  state.paused=false; currentQ=null;
  setTimeout(()=>{ if(!state.paused) document.getElementById('game-canvas').requestPointerLock(); }, 200);
  if(state.totalDone>=state.totalQuestions) showEndScreen();
}

function startTimer(sec){
  let left=sec;
  const fill=document.getElementById('q-timer-fill');
  const txt=document.getElementById('q-timer-txt');
  if(fill){ fill.style.width='100%'; fill.style.transition='none'; }
  timerInterval=setInterval(()=>{
    left-=0.1;
    if(fill) fill.style.width=(left/sec*100)+'%';
    if(txt) txt.textContent=Math.ceil(left);
    if(left<=0){ clearInterval(timerInterval); handleAnswer(-1); }
  }, 100);
}

function showEndScreen(){
  document.exitPointerLock();
  document.getElementById('hud').classList.add('hidden');
  const pct=Math.round(state.correctCount/state.totalQuestions*100);
  document.getElementById('end-score').textContent=state.score;
  document.getElementById('end-correct').textContent=state.correctCount;
  document.getElementById('end-wrong').textContent=state.totalQuestions-state.correctCount;
  document.getElementById('end-pct').textContent=pct+'%';

  if(pct>=80){
    document.getElementById('end-stars').textContent='⭐⭐⭐';
    document.getElementById('end-msg').textContent='Petani Cilik Terhebat! Luar Biasa! 🌿';
    document.getElementById('end-trophy').textContent='🏆';
  } else if(pct>=50){
    document.getElementById('end-stars').textContent='⭐⭐☆';
    document.getElementById('end-msg').textContent='Bagus! Terus Semangat Belajar ya! 💪';
    document.getElementById('end-trophy').textContent='🥈';
  } else {
    document.getElementById('end-stars').textContent='⭐☆☆';
    document.getElementById('end-msg').textContent='Jangan Menyerah! Coba Lagi ya! 🌱';
    document.getElementById('end-trophy').textContent='🌱';
  }

  document.getElementById('end-screen').classList.remove('hidden');
}


/* ══════════════════════════════════════════════
   10. STANDALONE QUIZ SYSTEM — 20 soal + timer 30 menit
══════════════════════════════════════════════ */
function startStandaloneQuiz(){
  // Use dedicated 20-question bank, shuffled
  quizState.questions = [...QUIZ_QUESTIONS].sort(()=>Math.random()-0.5);
  quizState.currentIndex = 0;
  quizState.score = 0;
  quizState.correctCount = 0;
  quizState.totalSecondsLeft = 30 * 60; // 30 menit

  document.getElementById('quiz-intro').classList.add('hidden');
  document.getElementById('quiz-result').classList.add('hidden');
  document.getElementById('quiz-play').classList.remove('hidden');

  // Start total countdown timer
  if(quizState.totalTimerInterval) clearInterval(quizState.totalTimerInterval);
  updateTotalTimerDisplay();
  quizState.totalTimerInterval = setInterval(()=>{
    quizState.totalSecondsLeft--;
    updateTotalTimerDisplay();
    if(quizState.totalSecondsLeft<=0){
      clearInterval(quizState.totalTimerInterval);
      clearInterval(quizState.timerInterval);
      showStandaloneResult();
    }
  }, 1000);

  loadStandaloneQuestion();
}

function updateTotalTimerDisplay(){
  const m=Math.floor(quizState.totalSecondsLeft/60);
  const s=quizState.totalSecondsLeft%60;
  const str=`${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  const el=document.getElementById('qz-total-time');
  if(el) el.textContent=str;

  // Warning color when < 5 minutes
  const container=document.getElementById('quiz-total-timer');
  if(container){
    if(quizState.totalSecondsLeft<=300) container.classList.add('warning');
    else container.classList.remove('warning');
  }
}

function loadStandaloneQuestion(){
  if(quizState.currentIndex >= quizState.questions.length){
    showStandaloneResult();
    return;
  }

  const qData = quizState.questions[quizState.currentIndex];

  document.getElementById('qz-num').textContent = quizState.currentIndex + 1;
  document.getElementById('qz-cat').textContent = qData.category;
  document.getElementById('qz-score').textContent = quizState.score;
  document.getElementById('qz-plant-icon').textContent = qData.icon;
  document.getElementById('qz-context').textContent = qData.context;
  document.getElementById('qz-question').textContent = qData.question;

  document.getElementById('quiz-prog-fill').style.width=(quizState.currentIndex/quizState.questions.length*100)+'%';

  const choicesContainer = document.getElementById('qz-choices');
  choicesContainer.innerHTML = '';
  qData.choices.forEach((ch,i)=>{
    const btn=document.createElement('button');
    btn.className='choice-btn';
    btn.textContent=ch;
    btn.onclick=()=>handleStandaloneAnswer(i);
    choicesContainer.appendChild(btn);
  });

  document.getElementById('qz-feedback').classList.add('hidden');
  document.getElementById('btn-qz-next').classList.add('hidden');

  startStandaloneTimer(45);
}

function handleStandaloneAnswer(choiceIdx){
  clearInterval(quizState.timerInterval);
  const qData=quizState.questions[quizState.currentIndex];
  const isCorrect=choiceIdx===qData.answer;
  const pts=isCorrect?qData.points:0;

  if(isCorrect){ quizState.score+=pts; quizState.correctCount++; }

  document.getElementById('qz-score').textContent=quizState.score;

  const buttons=document.getElementById('qz-choices').querySelectorAll('.choice-btn');
  buttons.forEach((btn,i)=>{
    btn.disabled=true;
    if(i===qData.answer) btn.classList.add('correct');
    else if(i===choiceIdx) btn.classList.add('wrong');
  });

  const fb=document.getElementById('qz-feedback');
  fb.classList.remove('hidden');
  const fbWrap=document.getElementById('qzf-wrap');
  fbWrap.style.background=isCorrect?'#e8f5e9':'#ffebee';
  fbWrap.style.borderColor=isCorrect?'#43a047':'#e53935';
  document.getElementById('qzf-icon').textContent=isCorrect?'✅':'❌';
  document.getElementById('qzf-text').textContent=isCorrect?'Benar!':'Kurang Tepat!';
  document.getElementById('qzf-text').style.color=isCorrect?'#1b5e20':'#c62828';
  document.getElementById('qzf-explain').textContent='💡 '+qData.explain;
  document.getElementById('qzf-pts').textContent=isCorrect?'+'+pts:'';

  const btnNext=document.getElementById('btn-qz-next');
  btnNext.classList.remove('hidden');
  btnNext.textContent=(quizState.currentIndex+1>=quizState.questions.length)?'🏁 Lihat Hasil!':'🌿 Soal Berikutnya!';
}

function startStandaloneTimer(sec){
  let left=sec;
  const fill=document.getElementById('qz-timer-fill');
  const txt=document.getElementById('qz-timer-txt');
  if(fill){ fill.style.width='100%'; fill.style.transition='none'; }
  quizState.timerInterval=setInterval(()=>{
    left-=0.1;
    if(fill) fill.style.width=(left/sec*100)+'%';
    if(txt) txt.textContent=Math.ceil(left);
    if(left<=0){ clearInterval(quizState.timerInterval); handleStandaloneAnswer(-1); }
  }, 100);
}

function showStandaloneResult(){
  clearInterval(quizState.timerInterval);
  clearInterval(quizState.totalTimerInterval);

  document.getElementById('quiz-play').classList.add('hidden');
  document.getElementById('quiz-result').classList.remove('hidden');

  const total=quizState.questions.length;
  const pct=Math.round((quizState.correctCount/total)*100);

  document.getElementById('qr-score').textContent=quizState.score;
  document.getElementById('qr-correct').textContent=quizState.correctCount;
  document.getElementById('qr-wrong').textContent=total-quizState.correctCount;
  document.getElementById('qr-pct').textContent=pct+'%';

  let stars='⭐☆☆', msg='Tetap Semangat!', trophy='🌱';
  if(pct>=80){ stars='⭐⭐⭐'; msg='Luar Biasa!'; trophy='🏆'; }
  else if(pct>=50){ stars='⭐⭐☆'; msg='Kerja Bagus!'; trophy='🥈'; }

  document.getElementById('qr-stars').textContent=stars;
  document.getElementById('qr-msg').textContent=msg;
  document.getElementById('qr-trophy').textContent=trophy;
  document.getElementById('quiz-prog-fill').style.width='100%';
}