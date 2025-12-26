// ============================================
// NUR KAŞİFLERİ - VARSAYILAN SORU BANKASI
// ============================================

const DEFAULT_QUESTIONS = [
  // LEVEL 1 - KOLAY SORULAR
  {
    id: "q1",
    question: "Risale-i Nur'un yazarı kimdir?",
    category: "risale",
    options: ["Bediüzzaman Said Nursi", "İmam Gazali", "İmam Rabbani", "Mevlana"],
    answer: 0,
    level: 1,
    difficulty: "easy",
    hints: ["20. yüzyılda yaşamıştır", "Doğuda doğmuştur"]
  },
  {
    id: "q2",
    question: "Kur'an-ı Kerim kaç sureden oluşur?",
    category: "tefsir",
    options: ["114", "100", "99", "120"],
    answer: 0,
    level: 1,
    difficulty: "easy",
    hints: ["100'den fazladır", "Fatiha ile başlar"]
  },
  {
    id: "q3",
    question: "İslam'ın beş şartından ilki nedir?",
    category: "akaid",
    options: ["Kelime-i Şehadet", "Namaz", "Oruç", "Zekat"],
    answer: 0,
    level: 1,
    difficulty: "easy",
    hints: ["İman etmekle başlar", "Dil ile söylenir"]
  },
  {
    id: "q4",
    question: "Peygamber Efendimiz (asm) hangi şehirde doğmuştur?",
    category: "siyer",
    options: ["Mekke", "Medine", "Taif", "Şam"],
    answer: 0,
    level: 1,
    difficulty: "easy",
    hints: ["Kabe bu şehirdedir", "Hicazda bulunur"]
  },
  {
    id: "q5",
    question: "Günde kaç vakit namaz kılınır?",
    category: "fıkıh",
    options: ["5", "3", "7", "4"],
    answer: 0,
    level: 1,
    difficulty: "easy",
    hints: ["Tek sayıdır", "7'den azdır"]
  },
  
  // LEVEL 2 - ORTA SORULAR
  {
    id: "q6",
    question: "Risale-i Nur'un ilk risalesi hangisidir?",
    category: "risale",
    options: ["Muhakemat", "Sözler", "Mektubat", "Lemalar"],
    answer: 0,
    level: 2,
    difficulty: "medium",
    hints: ["Mantık ve düşünce içerir", "M harfi ile başlar"]
  },
  {
    id: "q7",
    question: "Kur'an'ın ilk inen ayeti hangi sureden gelir?",
    category: "tefsir",
    options: ["Alak", "Fatiha", "Bakara", "Nas"],
    answer: 0,
    level: 2,
    difficulty: "medium",
    hints: ["'Oku' emriyle başlar", "Mağarada nazil oldu"]
  },
  {
    id: "q8",
    question: "İsra ve Miracın gerçekleştiği gece hangisidir?",
    category: "siyer",
    options: ["Recep ayının 27. gecesi", "Ramazan", "Şaban", "Zilhicce"],
    answer: 0,
    level: 2,
    difficulty: "medium",
    hints: ["Üç aylardan biridir", "Ramazandan öncedir"]
  },
  {
    id: "q9",
    question: "Zekâtın farz olduğu mal miktarı nedir?",
    category: "fıkıh",
    options: ["Nisap miktarı", "Yarısı", "Üçte biri", "Tamamı"],
    answer: 0,
    level: 2,
    difficulty: "medium",
    hints: ["Belirli bir sınır vardır", "Her malda farklı olabilir"]
  },
  {
    id: "q10",
    question: "İnsanın yaratılış gayesi nedir?",
    category: "akaid",
    options: ["Allah'ı tanımak ve kulluk etmek", "Dünyayı imar etmek", "Çalışmak", "Mutlu olmak"],
    answer: 0,
    level: 2,
    difficulty: "medium",
    hints: ["Zariyat suresinde geçer", "Kullukla ilgilidir"]
  },
  
  // LEVEL 3 - ZOR SORULAR
  {
    id: "q11",
    question: "Münazarat risalesinde hangi konu işlenir?",
    category: "risale",
    options: ["Tartışma ve münazara adabı", "Namaz", "Oruç", "Hac"],
    answer: 0,
    level: 3,
    difficulty: "hard",
    hints: ["İsmi konuyu açıklar", "İlmi tartışmayla ilgilidir"]
  },
  {
    id: "q12",
    question: "Kur'an'da en çok tekrar edilen peygamber kimdir?",
    category: "tefsir",
    options: ["Hz. Musa (as)", "Hz. İbrahim (as)", "Hz. Nuh (as)", "Hz. İsa (as)"],
    answer: 0,
    level: 3,
    difficulty: "hard",
    hints: ["İsrailoğulları peygamberidir", "Firavunla mücadele etmiştir"]
  },
  {
    id: "q13",
    question: "Sahabe-i Kiram'dan 'Ebu Turab' lakabıyla anılan kimdir?",
    category: "siyer",
    options: ["Hz. Ali (ra)", "Hz. Ebu Bekir (ra)", "Hz. Ömer (ra)", "Hz. Osman (ra)"],
    answer: 0,
    level: 3,
    difficulty: "hard",
    hints: ["Dördüncü halife", "Toprak babayla ilgili lakap"]
  },
  {
    id: "q14",
    question: "Hangi ibadet için 'İslamın direği' denilir?",
    category: "fıkıh",
    options: ["Namaz", "Oruç", "Zekat", "Hac"],
    answer: 0,
    level: 3,
    difficulty: "hard",
    hints: ["Günde 5 kez yapılır", "Kılınır"]
  },
  {
    id: "q15",
    question: "İmanın şartları kaç tanedir?",
    category: "akaid",
    options: ["6", "5", "7", "4"],
    answer: 0,
    level: 3,
    difficulty: "medium",
    hints: ["İslam şartlarından fazladır", "Tek sayıdır"]
  },
  
  // LEVEL 4 - UZMAN SORULAR
  {
    id: "q16",
    question: "İşaratü'l-İ'caz hangi sureye yazılmış tefsirdir?",
    category: "risale",
    options: ["Fatiha", "Bakara", "Al-i İmran", "Nisa"],
    answer: 0,
    level: 4,
    difficulty: "expert",
    hints: ["İlk suredir", "7 ayettir"]
  },
  {
    id: "q17",
    question: "Kur'an'da ismi geçmeyen hanım sahabe kimdir?",
    category: "siyer",
    options: ["Hz. Hatice (ra)", "Hz. Meryem (as)", "Hz. Asiye", "Firavunun karısı"],
    answer: 0,
    level: 4,
    difficulty: "expert",
    hints: ["Peygamberimizin eşidir", "İlk müslüman kadın"]
  },
  {
    id: "q18",
    question: "Tevhidin üç mertebesi nelerdir?",
    category: "akaid",
    options: ["Rububiyet, Uluhiyet, Esma ve Sıfat", "İman, İslam, İhsan", "Akıl, Nakil, Keşif", "Zahir, Batın, Hakikat"],
    answer: 0,
    level: 4,
    difficulty: "expert",
    hints: ["Kelime-i tevhidle ilgilidir", "Allah'ın birliği konularıdır"]
  },
  {
    id: "q19",
    question: "Aşere-i Mübeşşere kimlerdir?",
    category: "siyer",
    options: ["Cennetle müjdelenen 10 sahabe", "İlk müslümanlar", "Mekkeli müşrikler", "Ensar"],
    answer: 0,
    level: 4,
    difficulty: "expert",
    hints: ["10 kişidirler", "Cennetle müjdelenmiştir"]
  },
  {
    id: "q20",
    question: "Kabir azabına iman hangi iman şartı içindedir?",
    category: "akaid",
    options: ["Ahirete iman", "Meleklere iman", "Peygamberlere iman", "Kadere iman"],
    answer: 0,
    level: 4,
    difficulty: "hard",
    hints: ["Ölüm sonrasıyla ilgilidir", "Kıyametle bağlantılıdır"]
  }
];