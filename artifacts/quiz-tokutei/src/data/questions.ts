export type QuestionType = "true-false" | "multiple-choice";

export interface Option {
  key: string;
  text: string;
}

export interface Question {
  id: number;
  type: QuestionType;
  section: "gakka" | "jitsugi";
  questionJa: string;
  questionNote?: string; // extra note or context in JP
  imagePath?: string;   // optional image from PDF (path relative to public/)
  correctAnswer: string;
  options: Option[];
  explanationJa: string;
  translationId: string;   // Indonesian translation of the question
  explanationId: string;   // Indonesian explanation / why this is correct
}

export const questions: Question[] = [
  // ===== 学科試験 (Academic / True-False Section) =====
  {
    id: 1,
    type: "true-false",
    section: "gakka",
    questionJa: "油火災が発生した場合は、水で消火するとよい。",
    correctAnswer: "B",
    options: [
      { key: "A", text: "正しい (Benar)" },
      { key: "B", text: "間違っている (Salah)" },
    ],
    explanationJa:
      "油火災に水をかけると、油が飛散して火災が拡大する危険がある。油火災には粉末消火器や二酸化炭素消火器を使用する。",
    translationId:
      "Jika terjadi kebakaran minyak (oli), sebaiknya dipadamkan dengan air.",
    explanationId:
      "❌ SALAH. Kebakaran minyak/oli TIDAK boleh dipadamkan dengan air. Air justru akan membuat minyak menyebar dan memperbesar api (ledakan/semburan api). Kebakaran minyak harus dipadamkan dengan APAR serbuk (powder) atau CO₂, atau dengan pasir.",
  },
  {
    id: 2,
    type: "true-false",
    section: "gakka",
    questionJa:
      "日本産業規格（ＪＩＳ）に定められた下の図記号は、「天井に注意」のマークである。",
    imagePath: "images/q02_symbol.png",
    correctAnswer: "A",
    options: [
      { key: "A", text: "正しい (Benar)" },
      { key: "B", text: "間違っている (Salah)" },
    ],
    explanationJa:
      "JIS Z 9103で定められた安全標識で、頭上注意（天井に注意）を示す標識である。",
    translationId:
      "Simbol gambar yang ditetapkan dalam Standar Industri Jepang (JIS) berikut adalah tanda 'Hati-hati langit-langit (atap)'.",
    explanationId:
      "✅ BENAR. Simbol ini adalah tanda peringatan standar JIS yang berarti 'Hati-hati terhadap langit-langit/atap' (天井に注意, Tenjō ni chūi). Simbol ini dipasang di tempat yang langit-langitnya rendah atau ada bahaya terbentur.",
  },
  {
    id: 3,
    type: "true-false",
    section: "gakka",
    questionJa: "品質管理は、会社全体で進めるのがよい。",
    correctAnswer: "A",
    options: [
      { key: "A", text: "正しい (Benar)" },
      { key: "B", text: "間違っている (Salah)" },
    ],
    explanationJa:
      "品質管理（QC）は全社的に取り組む活動であり、TQC（全社的品質管理）やTQM（総合的品質管理）の考え方に基づいている。",
    translationId: "Manajemen kualitas sebaiknya dilakukan oleh seluruh perusahaan.",
    explanationId:
      "✅ BENAR. Manajemen kualitas (品質管理, Hinshitsu Kanri) adalah tanggung jawab seluruh perusahaan, bukan hanya bagian QC saja. Konsep ini dikenal sebagai TQC (Total Quality Control) atau TQM (Total Quality Management) — setiap departemen dan karyawan ikut bertanggung jawab terhadap kualitas produk.",
  },
  {
    id: 4,
    type: "true-false",
    section: "gakka",
    questionJa: "下の図は、度数分布図（ヒストグラム）である。",
    imagePath: "images/q04_chart.png",
    correctAnswer: "B",
    options: [
      { key: "A", text: "正しい (Benar)" },
      { key: "B", text: "間違っている (Salah)" },
    ],
    explanationJa:
      "図はパレート図（Pareto chart）である。度数分布図（ヒストグラム）は棒グラフで各区間の度数を示すもので、折れ線グラフ（累積比率）を伴うパレート図とは異なる。",
    translationId: "Gambar di bawah adalah diagram distribusi frekuensi (Histogram).",
    explanationId:
      "❌ SALAH. Gambar tersebut adalah Diagram Pareto (パレート図, Pareto-zu), bukan Histogram. Histogram menampilkan distribusi frekuensi dalam bentuk batang tanpa garis kumulatif. Diagram Pareto memiliki batang (masalah dari terbesar ke terkecil) PLUS garis kumulatif persentase di atasnya.",
  },
  {
    id: 5,
    type: "true-false",
    section: "gakka",
    questionJa:
      "４Ｓとは、「整理（ＳＥＩＲＩ）」、「整頓（ＳＥＩＴＯＮ）」、「清掃（ＳＥＩＳＯＵ）」、「清潔（ＳＥＩＫＥＴＳＵ）」、の頭文字をとった安全衛生活動のことである。",
    correctAnswer: "A",
    options: [
      { key: "A", text: "正しい (Benar)" },
      { key: "B", text: "間違っている (Salah)" },
    ],
    explanationJa:
      "4Sは職場の安全衛生活動の基本。整理・整頓・清掃・清潔の4つの頭文字S。さらに「躾（SHITSUKE）」を加えて5Sと呼ぶこともある。",
    translationId:
      "4S adalah singkatan dari 'Seiri (整理)', 'Seiton (整頓)', 'Seisou (清掃)', 'Seiketsu (清潔)', yang merupakan kegiatan keselamatan dan kesehatan kerja.",
    explanationId:
      "✅ BENAR. 4S adalah program kebersihan dan kerapian tempat kerja:\n• 整理 (Seiri) = Pemilahan — pisahkan barang yang perlu dan tidak perlu\n• 整頓 (Seiton) = Penataan — atur barang di tempat yang mudah dijangkau\n• 清掃 (Seisou) = Pembersihan — bersihkan area kerja setiap hari\n• 清潔 (Seiketsu) = Pemeliharaan — pertahankan kondisi bersih dan rapi\nKadang ditambah 躾 (Shitsuke) = Kedisiplinan → menjadi 5S.",
  },
  {
    id: 6,
    type: "true-false",
    section: "gakka",
    questionJa: "ｐＨ７の水溶液は、酸性である。",
    correctAnswer: "B",
    options: [
      { key: "A", text: "正しい (Benar)" },
      { key: "B", text: "間違っている (Salah)" },
    ],
    explanationJa:
      "pH7は中性である。pH7未満が酸性、pH7超が塩基性（アルカリ性）。pH7の代表例は純水。",
    translationId: "Larutan berair dengan pH 7 bersifat asam.",
    explanationId:
      "❌ SALAH. pH 7 adalah NETRAL, bukan asam. Skala pH:\n• pH < 7 = Asam (酸性, Sansei) → cuka, jus lemon\n• pH = 7 = Netral (中性, Chusei) → air murni\n• pH > 7 = Basa/Alkali (塩基性, Enkisei) → sabun, soda kue",
  },
  {
    id: 7,
    type: "true-false",
    section: "gakka",
    questionJa: "水は、水素と酸素の化合物である。",
    correctAnswer: "A",
    options: [
      { key: "A", text: "正しい (Benar)" },
      { key: "B", text: "間違っている (Salah)" },
    ],
    explanationJa:
      "水（H₂O）は水素原子2個と酸素原子1個が結合した化合物である。",
    translationId: "Air adalah senyawa dari hidrogen dan oksigen.",
    explanationId:
      "✅ BENAR. Air (H₂O) adalah senyawa kimia yang terdiri dari 2 atom hidrogen (H) dan 1 atom oksigen (O). Ini adalah kimia dasar — air bukan campuran (mixture) tapi senyawa (compound) karena atom-atomnya terikat secara kimia.",
  },
  {
    id: 8,
    type: "true-false",
    section: "gakka",
    questionJa:
      "労働者は、労働災害を防止するために、安全衛生の決まりを守らなければならないと法令で定められている。",
    correctAnswer: "A",
    options: [
      { key: "A", text: "正しい (Benar)" },
      { key: "B", text: "間違っている (Salah)" },
    ],
    explanationJa:
      "労働安全衛生法第4条に、労働者は安全衛生に関する措置に従わなければならないと定められている。",
    translationId:
      "Ditetapkan dalam peraturan perundang-undangan bahwa pekerja harus mematuhi peraturan keselamatan dan kesehatan kerja untuk mencegah kecelakaan kerja.",
    explanationId:
      "✅ BENAR. Di Jepang, Undang-Undang Keselamatan dan Kesehatan Kerja (労働安全衛生法, Rōdō Anzen Eisei Hō) Pasal 4 mewajibkan setiap pekerja untuk mematuhi aturan K3. Pekerja BUKAN hanya pasif — mereka secara hukum diwajibkan aktif mengikuti prosedur keselamatan.",
  },
  {
    id: 9,
    type: "true-false",
    section: "gakka",
    questionJa:
      "日本産業規格（ＪＩＳ）に定められた下の図記号は、「禁煙」のマークである。",
    imagePath: "images/q09_symbol.png",
    correctAnswer: "B",
    options: [
      { key: "A", text: "正しい (Benar)" },
      { key: "B", text: "間違っている (Salah)" },
    ],
    explanationJa:
      "図記号は「非常口」または「緊急避難方向」を示す標識である。禁煙マークは煙草に斜線が入った標識である。",
    translationId:
      "Simbol gambar yang ditetapkan dalam Standar Industri Jepang (JIS) berikut adalah tanda 'Dilarang Merokok'.",
    explanationId:
      "❌ SALAH. Simbol yang dimaksud adalah tanda arah keluar darurat (非常口, Hijōguchi) atau tanda lainnya, BUKAN tanda dilarang merokok. Tanda dilarang merokok (禁煙, Kin-en) menampilkan gambar rokok/sigaret dengan garis silang merah.",
  },
  {
    id: 10,
    type: "true-false",
    section: "gakka",
    questionJa:
      "ＪＩＳマークが付いた測定器は、日本産業規格の品質を満たしている。",
    correctAnswer: "A",
    options: [
      { key: "A", text: "正しい (Benar)" },
      { key: "B", text: "間違っている (Salah)" },
    ],
    explanationJa:
      "JISマークは、製品がJIS規格の基準を満たしていることを示す認証マーク。測定器にJISマークが付いていれば、JIS規格の精度・品質を満たしていることを意味する。",
    translationId:
      "Alat ukur yang memiliki tanda JIS telah memenuhi standar kualitas Standar Industri Jepang.",
    explanationId:
      "✅ BENAR. Tanda JIS (JISマーク) adalah sertifikasi resmi yang menunjukkan bahwa produk telah memenuhi standar kualitas Standar Industri Jepang (JIS). Alat ukur dengan tanda JIS dijamin memenuhi syarat akurasi dan keandalan yang ditetapkan.",
  },
  {
    id: 11,
    type: "true-false",
    section: "gakka",
    questionJa:
      "ブレーカーや主電源のＯＮ・ＯＦＦは、必ず左手で行う。",
    correctAnswer: "B",
    options: [
      { key: "A", text: "正しい (Benar)" },
      { key: "B", text: "間違っている (Salah)" },
    ],
    explanationJa:
      "ブレーカーや主電源のON・OFFは、右手で行うのが安全作業の原則。左手を使うと、もし感電した場合に電流が心臓を通りやすくなるため危険。",
    translationId:
      "Menghidupkan/mematikan breaker dan sumber daya utama harus dilakukan dengan tangan kiri.",
    explanationId:
      "❌ SALAH. Breaker dan sumber listrik utama harus dioperasikan dengan TANGAN KANAN. Alasannya: jika menggunakan tangan kiri dan terjadi sengatan listrik, arus listrik akan mengalir melewati jantung (tangan kiri → jantung → keluar) yang sangat berbahaya dan bisa fatal. Tangan kanan lebih aman karena arus listrik melewati lengan saja.",
  },
  {
    id: 12,
    type: "true-false",
    section: "gakka",
    questionJa:
      "日本産業規格（ＪＩＳ）によれば、「日常点検」とは、設備劣化防止のために、始業時や終業時、ロット切換時などに実施する設備の日常的な点検作業である。",
    correctAnswer: "A",
    options: [
      { key: "A", text: "正しい (Benar)" },
      { key: "B", text: "間違っている (Salah)" },
    ],
    explanationJa:
      "JIS B 9700シリーズや生産管理用語の定義に基づき、日常点検は設備劣化を防ぐために始業・終業・ロット切換時に行う定期的な点検作業である。",
    translationId:
      "Menurut JIS, 'Pemeriksaan Harian (Nichi-jō Tenken)' adalah kegiatan pemeriksaan peralatan sehari-hari yang dilakukan saat mulai kerja, selesai kerja, dan saat pergantian lot, untuk mencegah kerusakan peralatan.",
    explanationId:
      "✅ BENAR. Pemeriksaan Harian (日常点検) menurut JIS dilakukan:\n• Saat mulai kerja (始業時, Shigyo-ji)\n• Saat selesai kerja (終業時, Shugyo-ji)\n• Saat pergantian lot produksi (ロット切換時)\nTujuannya adalah mendeteksi anomali lebih awal untuk mencegah kerusakan peralatan.",
  },
  {
    id: 13,
    type: "true-false",
    section: "gakka",
    questionJa:
      "日本産業規格（ＪＩＳ）によれば、下の図は、広域避難場所であることを表す。",
    imagePath: "images/q13_symbol.png",
    correctAnswer: "A",
    options: [
      { key: "A", text: "正しい (Benar)" },
      { key: "B", text: "間違っている (Salah)" },
    ],
    explanationJa:
      "JIS Z 9103の安全標識で、広域避難場所（大規模災害時に広域から避難する場所）を示す標識である。",
    translationId:
      "Menurut JIS, gambar di bawah menunjukkan 'Tempat Evakuasi Luas (広域避難場所)'.",
    explanationId:
      "✅ BENAR. Simbol ini adalah tanda tempat evakuasi luas (広域避難場所, Kōiki Hinan Basho) sesuai standar JIS Z 9103. Tempat ini digunakan saat bencana besar seperti gempa bumi atau kebakaran berskala besar, di mana orang-orang dari area luas berkumpul untuk evakuasi.",
  },
  {
    id: 14,
    type: "true-false",
    section: "gakka",
    questionJa:
      "３０Ω の抵抗３個を並列に接続すると、合成抵抗の値は１０Ω となる。",
    correctAnswer: "A",
    options: [
      { key: "A", text: "正しい (Benar)" },
      { key: "B", text: "間違っている (Salah)" },
    ],
    explanationJa:
      "並列接続の合成抵抗: 1/R = 1/30 + 1/30 + 1/30 = 3/30 = 1/10、よってR = 10Ω。",
    translationId:
      "Jika 3 buah resistor 30Ω dihubungkan secara paralel, nilai resistansi gabungannya adalah 10Ω.",
    explanationId:
      "✅ BENAR. Rumus resistor paralel: 1/R_total = 1/R₁ + 1/R₂ + 1/R₃\n1/R = 1/30 + 1/30 + 1/30 = 3/30 = 1/10\nR_total = 10Ω ✓\nProses: n buah resistor R yang sama nilainya dalam paralel → R_total = R/n = 30/3 = 10Ω.",
  },
  {
    id: 15,
    type: "true-false",
    section: "gakka",
    questionJa:
      "下の図のように磁界中に導線を置き、電流を流すと、導線には矢印の方向の電磁力が生じる。",
    imagePath: "images/q15_diagram.png",
    correctAnswer: "A",
    options: [
      { key: "A", text: "正しい (Benar)" },
      { key: "B", text: "間違っている (Salah)" },
    ],
    explanationJa:
      "フレミングの左手の法則により、磁界(B)、電流(I)、力(F)の方向が決定される。図の矢印方向に電磁力が生じる。",
    translationId:
      "Seperti gambar di bawah, jika kawat penghantar diletakkan dalam medan magnet dan dialiri listrik, maka kawat tersebut mengalami gaya elektromagnetik ke arah panah.",
    explanationId:
      "✅ BENAR. Sesuai Hukum Tangan Kiri Fleming (フレミングの左手の法則):\n• Jari tengah = arah arus listrik (I)\n• Jari telunjuk = arah medan magnet (B)\n• Ibu jari = arah gaya/resultan (F)\nGaya elektromagnetik pada kawat berarus dalam medan magnet disebut Gaya Lorentz.",
  },
  {
    id: 16,
    type: "true-false",
    section: "gakka",
    questionJa:
      "日本産業規格（ＪＩＳ）によれば、「抵抗」とは、物体の電流の流れやすさを表す量である。",
    correctAnswer: "B",
    options: [
      { key: "A", text: "正しい (Benar)" },
      { key: "B", text: "間違っている (Salah)" },
    ],
    explanationJa:
      "「抵抗」は電流の流れにくさ（阻害する大きさ）を表す量。電流の流れやすさを表す量は「コンダクタンス（G）」または「電気伝導度」と呼ぶ。",
    translationId:
      "Menurut JIS, 'Resistansi (抵抗)' adalah besaran yang menyatakan kemudahan aliran arus listrik melalui suatu benda.",
    explanationId:
      "❌ SALAH. Resistansi (抵抗, Teikō) adalah besaran yang menyatakan KESULITAN/HAMBATAN aliran arus listrik, bukan kemudahannya. Semakin besar resistansi, semakin sulit arus mengalir.\n• Kemudahan aliran arus = Konduktansi (コンダクタンス, G = 1/R) dalam satuan Siemens (S)\n• Resistansi diukur dalam satuan Ohm (Ω)",
  },
  {
    id: 17,
    type: "true-false",
    section: "gakka",
    questionJa: "角度寸法の寸法値は、下の図のように表す。",
    imagePath: "images/q17_drawing.png",
    correctAnswer: "B",
    options: [
      { key: "A", text: "正しい (Benar)" },
      { key: "B", text: "間違っている (Salah)" },
    ],
    explanationJa:
      "JIS B 0001の製図規格によれば、角度寸法の寸法値は寸法線の中央、円弧の外側（または上部）に記入する。図の表記方法は規格外の書き方である。",
    translationId:
      "Nilai dimensi ukuran sudut dinyatakan seperti pada gambar di bawah.",
    explanationId:
      "❌ SALAH. Menurut standar JIS B 0001 (Gambar Teknik), nilai dimensi sudut harus ditulis di tengah busur dimensi, mengikuti arah busur (di luar atau di atas busur). Cara penulisan pada gambar tidak sesuai dengan standar JIS.",
  },
  {
    id: 18,
    type: "true-false",
    section: "gakka",
    questionJa:
      "日本産業規格（ＪＩＳ）によれば、「部品表」とは、組立品を構成する部品のリストのことである。",
    correctAnswer: "A",
    options: [
      { key: "A", text: "正しい (Benar)" },
      { key: "B", text: "間違っている (Salah)" },
    ],
    explanationJa:
      "JIS Z 8114によれば、部品表（Bill of Materials: BOM）とは組立品を構成するすべての部品の一覧表のことである。",
    translationId:
      "Menurut JIS, 'Daftar Komponen (部品表, Buhin-hyō)' adalah daftar komponen yang membentuk suatu produk rakitan.",
    explanationId:
      "✅ BENAR. Daftar Komponen (部品表, Buhin-hyō) atau dikenal sebagai BOM (Bill of Materials) adalah dokumen yang berisi daftar lengkap semua komponen yang diperlukan untuk merakit suatu produk. Informasinya meliputi nama komponen, nomor bagian, jumlah yang dibutuhkan, dan material.",
  },
  {
    id: 19,
    type: "true-false",
    section: "gakka",
    questionJa: "スケールやノギスなどの目盛は、斜め方向から見てもよい。",
    correctAnswer: "B",
    options: [
      { key: "A", text: "正しい (Benar)" },
      { key: "B", text: "間違っている (Salah)" },
    ],
    explanationJa:
      "視差誤差（パララックス）が生じるため、目盛は真正面（垂直方向）から読み取らなければならない。斜め方向から読むと測定誤差が発生する。",
    translationId:
      "Skala pada penggaris, jangka sorong, dan sejenisnya boleh dibaca dari arah miring.",
    explanationId:
      "❌ SALAH. Skala alat ukur HARUS dibaca dari arah TEGAK LURUS (lurus dari depan). Membaca dari sudut miring akan menyebabkan kesalahan paralaks (parallax error/視差誤差) — mata melihat skala dari sudut yang salah sehingga pembacaan menjadi tidak akurat.",
  },
  {
    id: 20,
    type: "true-false",
    section: "gakka",
    questionJa:
      "はんだごては、はんだ付けにおいて、はんだと接合部を加熱するための工具である。",
    correctAnswer: "A",
    options: [
      { key: "A", text: "正しい (Benar)" },
      { key: "B", text: "間違っている (Salah)" },
    ],
    explanationJa:
      "はんだごて（soldering iron）は、はんだと接合部（パッドや端子）を同時に加熱し、はんだを溶かして接合するための工具である。",
    translationId:
      "Solder (はんだごて) adalah alat yang digunakan dalam proses penyolderan untuk memanaskan solder dan bagian sambungan.",
    explanationId:
      "✅ BENAR. Solder (はんだごて, Handa-gote) adalah alat pemanas listrik yang digunakan untuk:\n1. Memanaskan bagian yang akan disambung (pad PCB, terminal, kabel)\n2. Melelehkan kawat solder (timah/tin)\nKeduanya dipanaskan secara bersamaan agar solder meleleh dan mengalir dengan baik ke sambungan.",
  },
  {
    id: 21,
    type: "true-false",
    section: "gakka",
    questionJa: "ニッパーは、金属線やプラスチックなどを切断するための工具である。",
    correctAnswer: "A",
    options: [
      { key: "A", text: "正しい (Benar)" },
      { key: "B", text: "間違っている (Salah)" },
    ],
    explanationJa:
      "ニッパー（nippers/diagonal pliers）は、電線、ケーブル、プラスチックなどを切断するための工具である。電子部品のリードカットにも使用される。",
    translationId:
      "Nipper (tang potong) adalah alat untuk memotong kawat logam, plastik, dan sejenisnya.",
    explanationId:
      "✅ BENAR. Nipper (ニッパー) atau tang potong adalah alat yang digunakan untuk memotong:\n• Kawat logam (kabel listrik, kawat tembaga)\n• Plastik (runner pada komponen elektronik)\n• Kaki/lead komponen elektronik setelah disolder\nBerbeda dengan gunting, nipper menggunakan gerakan menjepit untuk memotong.",
  },
  {
    id: 22,
    type: "true-false",
    section: "gakka",
    questionJa:
      "台形ネジは、摩耗が少なく送り量が正確なため、旋盤や工作機械の送り用ネジに使われる。",
    correctAnswer: "A",
    options: [
      { key: "A", text: "正しい (Benar)" },
      { key: "B", text: "間違っている (Salah)" },
    ],
    explanationJa:
      "台形ネジ（Acmeねじ・Trapezoidal screw）は摩耗が少なく、精密な送り量制御ができるため、旋盤の親ねじや工作機械の送りねじに広く使用される。",
    translationId:
      "Ulir trapesium digunakan sebagai ulir pengumpan pada mesin bubut dan mesin perkakas karena keausannya sedikit dan jumlah pengumpanannya akurat.",
    explanationId:
      "✅ BENAR. Ulir trapesium (台形ネジ, Daiei Neji) memiliki profil berbentuk trapesoid yang memberikan:\n• Keausan minimal karena area kontak yang lebih luas\n• Akurasi perpindahan (feed) yang tinggi\n• Kemampuan menahan beban aksial yang baik\nKarena itu digunakan pada ulir utama (親ねじ) mesin bubut dan mesin CNC.",
  },
  {
    id: 23,
    type: "true-false",
    section: "gakka",
    questionJa: "グリスの「ちょう度番号」とは、グリスの硬さを表す数値である。",
    correctAnswer: "A",
    options: [
      { key: "A", text: "正しい (Benar)" },
      { key: "B", text: "間違っている (Salah)" },
    ],
    explanationJa:
      "ちょう度番号（NLGI番号）はグリースの硬さ（稠度）を示す指標。番号が大きいほど硬く、小さいほど軟らかい。000（半流動体）〜6（ブロック状）まである。",
    translationId:
      "Nomor Konsistensi (Chōdo Bangō) pada gemuk/grease adalah angka yang menyatakan tingkat kekerasan gemuk.",
    explanationId:
      "✅ BENAR. Nomor konsistensi gemuk (ちょう度番号, Chōdo Bangō) — juga dikenal sebagai NLGI Grade:\n• Semakin BESAR nomor → gemuk semakin KERAS\n• Semakin KECIL nomor → gemuk semakin LUNAK\nContoh: NLGI 0 = semi-cair, NLGI 2 = gemuk umum (paling banyak digunakan), NLGI 6 = keras seperti blok.",
  },
  {
    id: 24,
    type: "true-false",
    section: "gakka",
    questionJa:
      "トランジスタのコレクタとエミッタ間の電圧を一定に保ったときのベース電流とコレクタ電流の比を、直流電流増幅率という。",
    correctAnswer: "A",
    options: [
      { key: "A", text: "正しい (Benar)" },
      { key: "B", text: "間違っている (Salah)" },
    ],
    explanationJa:
      "直流電流増幅率（hFEまたはβ）= コレクタ電流(IC) / ベース電流(IB)。コレクタ-エミッタ間電圧VCEを一定に保った条件での測定値。",
    translationId:
      "Perbandingan arus basis (IB) dengan arus kolektor (IC) pada transistor saat tegangan antara kolektor dan emitor dijaga konstan disebut laju penguatan arus DC.",
    explanationId:
      "✅ BENAR. Laju Penguatan Arus DC (直流電流増幅率, hFE atau β):\nhFE = IC / IB (saat VCE = konstan)\n• IC = arus kolektor\n• IB = arus basis\nIni adalah parameter penting transistor yang menunjukkan seberapa besar sinyal arus kecil di basis dapat mengendalikan arus yang lebih besar di kolektor.",
  },
  {
    id: 25,
    type: "true-false",
    section: "gakka",
    questionJa:
      "日本産業規格（ＪＩＳ）によれば、「プリント回路」とは、プリント配線のことである。",
    correctAnswer: "B",
    options: [
      { key: "A", text: "正しい (Benar)" },
      { key: "B", text: "間違っている (Salah)" },
    ],
    explanationJa:
      "JIS C 5603によれば、「プリント回路」とはプリント配線板に部品を実装した状態を指す。「プリント配線（Printed wiring）」はパターン（導体）のみを指す。両者は異なる概念。",
    translationId:
      "Menurut JIS, 'Sirkuit Cetak (プリント回路)' adalah sama dengan 'Kabel Cetak (プリント配線)'.",
    explanationId:
      "❌ SALAH. Menurut JIS C 5603, keduanya berbeda:\n• プリント配線 (Printed Wiring) = hanya pola konduktor/jalur tembaga pada papan\n• プリント回路 (Printed Circuit) = pola konduktor PLUS komponen elektronik yang sudah terpasang di atasnya\nJadi 'Printed Circuit' adalah 'Printed Wiring' yang sudah dilengkapi komponen.",
  },
  {
    id: 26,
    type: "true-false",
    section: "gakka",
    questionJa:
      "電気モーターの主な機能は、電気エネルギーを機械エネルギーに変換することである。",
    correctAnswer: "A",
    options: [
      { key: "A", text: "正しい (Benar)" },
      { key: "B", text: "間違っている (Salah)" },
    ],
    explanationJa:
      "電気モーター（電動機）は電気エネルギーを機械エネルギー（回転運動）に変換する装置。逆に機械エネルギーを電気エネルギーに変換するものは発電機（ジェネレーター）。",
    translationId:
      "Fungsi utama motor listrik adalah mengubah energi listrik menjadi energi mekanik.",
    explanationId:
      "✅ BENAR. Motor listrik (電気モーター/電動機) mengubah energi listrik → energi mekanik (gerak putar).\nKebalikannya:\n• Generator = energi mekanik → energi listrik\n\nHal ini berdasarkan prinsip elektromagnetisme (gaya Lorentz pada kawat berarus dalam medan magnet).",
  },
  {
    id: 27,
    type: "true-false",
    section: "gakka",
    questionJa:
      "プリント配線板の製造において、「エッチング」とは、導体パターンを作るために、絶縁基板上の導体の不要部分を化学的又は電気化学的に除去することである。",
    correctAnswer: "A",
    options: [
      { key: "A", text: "正しい (Benar)" },
      { key: "B", text: "間違っている (Salah)" },
    ],
    explanationJa:
      "エッチング（Etching）は化学薬品（塩化第二鉄など）や電気分解を用いて、不要な銅箔部分を溶解・除去してパターンを形成するプロセス。",
    translationId:
      "Dalam pembuatan papan kabel cetak (PCB), 'Etching (エッチング)' adalah proses menghilangkan bagian konduktor yang tidak diperlukan pada papan insulasi secara kimiawi atau elektrokimiawi untuk membuat pola konduktor.",
    explanationId:
      "✅ BENAR. Proses Etching pada pembuatan PCB:\n1. Papan tembaga dilapisi resist foto (photoresist)\n2. Pola rangkaian diekspos dan resist dikembangkan\n3. Bagian tembaga yang tidak terlindungi resist dilarutkan dengan larutan etching (biasanya FeCl₃/ferric chloride atau CuCl₂)\n4. Hasilnya adalah pola jalur tembaga yang diinginkan",
  },
  {
    id: 28,
    type: "true-false",
    section: "gakka",
    questionJa: "射出成型では、ランナー部を自然落下させる構造もある。",
    correctAnswer: "A",
    options: [
      { key: "A", text: "正しい (Benar)" },
      { key: "B", text: "間違っている (Salah)" },
    ],
    explanationJa:
      "射出成型（Injection molding）の3プレート金型やホットランナー金型では、ランナーが自然落下（重力で自動排出）する構造が採用されている。自動化生産に有利。",
    translationId:
      "Dalam injection molding (cetak injeksi), ada juga struktur yang memungkinkan bagian runner jatuh secara alami.",
    explanationId:
      "✅ BENAR. Dalam injection molding:\n• 3-plate mold (3プレート金型) → runner terpisah dari produk dan jatuh secara otomatis karena gravitasi saat cetakan dibuka\n• Hot runner mold → tidak ada runner sama sekali (plastik tetap cair di saluran)\nStruktur runner jatuh alami ini memungkinkan proses produksi yang lebih otomatis dan efisien.",
  },
  {
    id: 29,
    type: "true-false",
    section: "gakka",
    questionJa:
      "熱硬化性プラスチックを使って製造する場合は、加熱によって柔らかくして形をつくった後、冷却によって固体化させる。",
    correctAnswer: "B",
    options: [
      { key: "A", text: "正しい (Benar)" },
      { key: "B", text: "間違っている (Salah)" },
    ],
    explanationJa:
      "これは熱可塑性プラスチックの説明。熱硬化性プラスチックは、加熱・加圧によって化学反応（架橋反応）が起こり硬化する。一度硬化すると再加熱しても溶けない。",
    translationId:
      "Dalam pembuatan menggunakan plastik termoset (熱硬化性プラスチック), plastik dipanaskan untuk melunak dan dibentuk, kemudian didinginkan untuk mengeras.",
    explanationId:
      "❌ SALAH. Deskripsi tersebut adalah proses TERMOPLASTIK (熱可塑性), bukan termoset.\n\nPerbedaan:\n• Termoplastik (熱可塑性): Dipanaskan → lunak → dibentuk → didinginkan → mengeras. Bisa diulang berkali-kali.\n• Termoset (熱硬化性): Dipanaskan + ditekan → terjadi reaksi kimia (cross-linking) → mengeras PERMANEN. Setelah keras, tidak bisa dilelehkan kembali. Contoh: epoxy, bakelite.",
  },
  {
    id: 30,
    type: "true-false",
    section: "gakka",
    questionJa:
      "日本産業規格（ＪＩＳ）によれば、下の図の場合、黒色の箱の上に置ける同じ箱の数は１段である。",
    imagePath: "images/q30_symbol.png",
    correctAnswer: "B",
    options: [
      { key: "A", text: "正しい (Benar)" },
      { key: "B", text: "間違っている (Salah)" },
    ],
    explanationJa:
      "荷積み制限の表示によれば、矢印の数（または図示された段数）が積み重ね可能な最大段数を示す。図では2段以上積み重ね可能であることを示しており、1段のみという記述は誤り。",
    translationId:
      "Menurut JIS, pada gambar di bawah, jumlah kotak yang sama yang dapat diletakkan di atas kotak hitam adalah 1 tumpuk.",
    explanationId:
      "❌ SALAH. Simbol tumpukan JIS pada kemasan menunjukkan batas maksimum tumpukan. Berdasarkan gambar yang dimaksud, kotak dapat ditumpuk lebih dari 1 tingkat. Simbol ini biasanya menunjukkan angka yang lebih dari 1 (misalnya 2 atau lebih) sebagai batas maksimum tumpukan.",
  },

  // ===== 実技試験 (Practical / Multiple Choice Section) =====
  {
    id: 31,
    type: "multiple-choice",
    section: "jitsugi",
    questionJa:
      "リスクアセスメント実施の手順において最初に実施することは何か。正しいものを、選択肢Ａ～Ｄの中から一つ選びなさい。",
    correctAnswer: "D",
    options: [
      { key: "A", text: "リスク低減措置の検討 (Pemikiran tindakan pengurangan risiko)" },
      { key: "B", text: "優先度に対応したリスク低減措置の実施 (Pelaksanaan tindakan pengurangan risiko sesuai prioritas)" },
      { key: "C", text: "危険源ごとのリスクの見積もり (Perkiraan risiko per sumber bahaya)" },
      { key: "D", text: "危険性または有害性の特定 (Identifikasi bahaya atau hazard)" },
    ],
    explanationJa:
      "リスクアセスメントの手順: ①危険性・有害性の特定 → ②リスクの見積もり → ③リスク低減措置の検討 → ④リスク低減措置の実施。",
    translationId:
      "Apa yang pertama kali dilakukan dalam prosedur pelaksanaan Risk Assessment? Pilih satu jawaban yang benar dari pilihan A sampai D.",
    explanationId:
      "✅ Jawaban: D — Identifikasi Bahaya atau Hazard (危険性または有害性の特定)\n\nUrutan langkah Risk Assessment:\n1️⃣ Identifikasi bahaya/hazard (危険性・有害性の特定) ← PERTAMA\n2️⃣ Perkiraan/penilaian risiko (リスクの見積もり)\n3️⃣ Perencanaan tindakan pengurangan risiko (リスク低減措置の検討)\n4️⃣ Pelaksanaan tindakan pengurangan risiko (リスク低減措置の実施)\n\nTidak mungkin menilai risiko sebelum tahu apa bahayanya.",
  },
  {
    id: 32,
    type: "multiple-choice",
    section: "jitsugi",
    questionJa:
      "故障強度率の内容として正しいものを、選択肢Ａ～Ｄの中から一つ選びなさい。",
    correctAnswer: "A",
    options: [
      { key: "A", text: "動作時間（負荷時間）の合計に対する故障停止時間の合計の割合 (Rasio total waktu henti akibat kerusakan terhadap total waktu operasi/beban)" },
      { key: "B", text: "故障から次の故障までの動作時間の平均値 (Nilai rata-rata waktu operasi dari satu kerusakan ke kerusakan berikutnya)" },
      { key: "C", text: "故障発生時の保全に要する停止時間の平均値 (Nilai rata-rata waktu henti untuk perawatan saat terjadi kerusakan)" },
      { key: "D", text: "使い始めてから故障するまでの動作時間の平均値 (Nilai rata-rata waktu operasi dari mulai digunakan hingga terjadi kerusakan)" },
    ],
    explanationJa:
      "故障強度率 = 故障停止時間の合計 ÷ 動作時間（負荷時間）の合計 × 100%。設備の稼動効率を示す指標の一つ。",
    translationId:
      "Mana yang benar sebagai isi dari 'Tingkat Intensitas Kerusakan (故障強度率)'? Pilih satu dari pilihan A sampai D.",
    explanationId:
      "✅ Jawaban: A — Rasio total waktu henti akibat kerusakan terhadap total waktu operasi\n\nRumus: 故障強度率 = (Total Waktu Henti Kerusakan ÷ Total Waktu Operasi) × 100%\n\nIndikator lain yang penting:\n• B → MTBF (Mean Time Between Failures) = 平均故障間隔\n• C → MTTR (Mean Time To Repair) = 平均修理時間\n• D → MTTF (Mean Time To Failure) = 平均故障時間（untuk komponen sekali pakai)",
  },
  {
    id: 33,
    type: "multiple-choice",
    section: "jitsugi",
    questionJa:
      "4極の200V三相誘導電動機を60Hzで使用した場合の回転数として正しいものを、選択肢Ａ～Ｄの中から一つ選びなさい。",
    correctAnswer: "B",
    options: [
      { key: "A", text: "1200 min⁻¹" },
      { key: "B", text: "1800 min⁻¹" },
      { key: "C", text: "1500 min⁻¹" },
      { key: "D", text: "3600 min⁻¹" },
    ],
    explanationJa:
      "同期回転数 Ns = 120×f / P = 120×60 / 4 = 1800 min⁻¹。ただしこれは同期速度。実際の誘導電動機の回転数はスリップ分だけ遅いが、問題は理論値を聞いている。",
    translationId:
      "Motor induksi 3 fase 200V dengan 4 kutub (pole) yang digunakan pada frekuensi 60Hz, berapa putarannya? Pilih satu jawaban yang benar dari pilihan A sampai D.",
    explanationId:
      "✅ Jawaban: B — 1800 min⁻¹\n\nRumus kecepatan sinkron:\nNs = (120 × f) / P\nNs = (120 × 60) / 4 = 7200 / 4 = 1800 min⁻¹\n\nKeterangan:\n• f = frekuensi (60 Hz)\n• P = jumlah kutub (4 pole)\n• Ns = kecepatan sinkron\n\nCatatan: Frekuensi Jepang ada dua zona:\n• 50 Hz (Jepang Timur, termasuk Tokyo): Ns = (120×50)/4 = 1500 min⁻¹ → pilihan C\n• 60 Hz (Jepang Barat, termasuk Osaka): Ns = 1800 min⁻¹ → BENAR",
  },
  {
    id: 34,
    type: "multiple-choice",
    section: "jitsugi",
    questionJa:
      "ＬＥＤ（発光ダイオード）を点灯させる回路図として正しいものを、選択肢Ａ～Ｄの中から一つ選びなさい。",
    imagePath: "images/q34_circuits.png",
    correctAnswer: "C",
    options: [
      { key: "A", text: "LED dengan katoda di + dan anoda di −, dengan resistor (Polaritas terbalik, LED tidak menyala)" },
      { key: "B", text: "LED dengan anoda di − dan katoda di +, dengan resistor di posisi berbeda (Polaritas terbalik)" },
      { key: "C", text: "LED dengan anoda (+) dan katoda (−) benar, resistor seri, polaritas sumber benar ✓" },
      { key: "D", text: "LED dengan anoda dan katoda benar, tetapi polaritas sumber terbalik (Tidak menyala)" },
    ],
    explanationJa:
      "LEDはアノード(+)にプラス電圧、カソード(-)にマイナス電圧を印加することで点灯。選択肢Cは正しい向きで電源に接続され、直列に抵抗が入っている正しい回路。",
    translationId:
      "Manakah diagram rangkaian yang benar untuk menyalakan LED? Pilih satu jawaban yang benar dari pilihan A sampai D.",
    explanationId:
      "✅ Jawaban: C — LED terhubung dengan polaritas benar dan resistor seri\n\nSyarat LED menyala:\n1. Anoda (アノード, kaki panjang/+) → dihubungkan ke kutub POSITIF (+) sumber\n2. Katoda (カソード, kaki pendek/−) → dihubungkan ke kutub NEGATIF (−) sumber\n3. Harus ada RESISTOR seri untuk membatasi arus (LED tidak punya resistansi internal yang cukup)\n\nFormula resistor: R = (V_sumber - V_LED) / I_LED",
  },
  {
    id: 35,
    type: "multiple-choice",
    section: "jitsugi",
    questionJa:
      "下に示す電気用図記号は何か。正しい組み合わせを、選択肢Ａ～Ｄの中から一つ選びなさい。",
    imagePath: "images/q35_symbols.png",
    correctAnswer: "A",
    options: [
      { key: "A", text: "リミットスイッチ a接点 / リミットスイッチ b接点 / 電磁接触器 a接点 / 電磁接触器 b接点\n(Limit switch a-contact / Limit switch b-contact / Magnetic contactor a-contact / Magnetic contactor b-contact)" },
      { key: "B", text: "リミットスイッチ b接点 / リミットスイッチ a接点 / 電磁接触器 b接点 / 電磁接触器 a接点" },
      { key: "C", text: "電磁接触器 a接点 / 電磁接触器 b接点 / リミットスイッチ a接点 / リミットスイッチ b接点" },
      { key: "D", text: "電磁接触器 b接点 / 電磁接触器 a接点 / リミットスイッチ b接点 / リミットスイッチ a接点" },
    ],
    explanationJa:
      "JIS C 0617の電気用図記号: リミットスイッチのa接点（常開）・b接点（常閉）と、電磁接触器のa接点・b接点を正しく識別する問題。",
    translationId:
      "Simbol gambar kelistrikan yang ditunjukkan di bawah adalah apa? Pilih kombinasi yang benar dari pilihan A sampai D.",
    explanationId:
      "✅ Jawaban: A\n\nPanduan simbol kelistrikan JIS (JIS C 0617):\n• a接点 (a-contact / NO) = Normally Open = terbuka saat tidak diaktifkan\n• b接点 (b-contact / NC) = Normally Closed = tertutup saat tidak diaktifkan\n\nPerbedaan simbol:\n• Limit Switch (リミットスイッチ) = diaktifkan secara mekanik oleh benda yang melewatinya\n• Magnetic Contactor (電磁接触器) = diaktifkan secara elektromagnetik oleh coil",
  },
  {
    id: 36,
    type: "multiple-choice",
    section: "jitsugi",
    questionJa:
      "下の写真のマイクロメータの読み値として正しいものを、選択肢Ａ～Ｄの中から一つ選びなさい。",
    imagePath: "images/q36_micrometer.png",
    correctAnswer: "A",
    options: [
      { key: "A", text: "8.94 mm ✓" },
      { key: "B", text: "5.44 mm" },
      { key: "C", text: "8.44 mm" },
      { key: "D", text: "5.94 mm" },
    ],
    explanationJa:
      "マイクロメータの読み方: スリーブの目盛り（基準線より上：1mm単位、基準線より下：0.5mm単位）＋シンブルの目盛り（0.01mm単位）を合計する。",
    translationId:
      "Nilai pembacaan mikrometer pada foto di bawah yang benar adalah? Pilih satu jawaban yang benar dari pilihan A sampai D.",
    explanationId:
      "✅ Jawaban: A — 8.94 mm\n\nCara membaca mikrometer:\n1. Baca skala di atas garis referensi sleeve → kelipatan 1 mm (mis: 8 mm)\n2. Baca skala di bawah garis referensi sleeve → 0 atau 0.5 mm\n3. Baca skala thimble (drum putar) → kelipatan 0.01 mm (mis: 44 divisi = 0.44 mm)\n4. Tambahkan semua: 8 mm + 0.5 mm + 0.44 mm = 8.94 mm\n\nCatatan: 1 putaran penuh thimble = 0.5 mm perpindahan.",
  },
  {
    id: 37,
    type: "multiple-choice",
    section: "jitsugi",
    questionJa:
      "下の写真の電気部品の名称は何か。正しい組み合わせを、選択肢Ａ～Ｄの中から一つ選びなさい。（①リレー、②電磁開閉器、③リミットスイッチ）",
    imagePath: "images/q37_components.png",
    correctAnswer: "A",
    options: [
      { key: "A", text: "①リレー (Relay) / ②電磁開閉器 (Magnetic contactor/switch) / ③リミットスイッチ (Limit switch)" },
      { key: "B", text: "①電磁開閉器 / ②リミットスイッチ / ③リレー" },
      { key: "C", text: "①リミットスイッチ / ②電磁開閉器 / ③リレー" },
      { key: "D", text: "①リミットスイッチ / ②リレー / ③電磁開閉器" },
    ],
    explanationJa:
      "電気部品の識別: ①リレー（小型電磁スイッチ）、②電磁開閉器（マグネットスイッチ、大電流制御用）、③リミットスイッチ（機械的作動の位置検出スイッチ）。",
    translationId:
      "Nama komponen listrik pada foto di bawah adalah apa? Pilih kombinasi yang benar dari pilihan A sampai D.",
    explanationId:
      "✅ Jawaban: A — ①Relay / ②Magnetic Contactor / ③Limit Switch\n\nPerbedaan komponen:\n• Relay (リレー): Saklar elektromagnetik kecil untuk sinyal kontrol, arus kecil (mA)\n• Magnetic Contactor/電磁開閉器: Saklar elektromagnetik besar untuk mengontrol motor dan beban besar (A), dilengkapi thermal overload relay\n• Limit Switch (リミットスイッチ): Saklar mekanik yang diaktifkan ketika benda fisik menekan/menyentuh tuas atau plunger-nya",
  },
  {
    id: 38,
    type: "multiple-choice",
    section: "jitsugi",
    questionJa:
      "①〜④で説明する加工機の名称は何か。正しい組み合わせを、選択肢Ａ～Ｄの中から一つ選びなさい。\n①上下方向に動かして穴あけなどを行う加工機\n②高速回転させた砥石によって研削する加工機\n③加工物を回転させながら切削加工を行う加工機\n④多数の工具を自動的に交換する機能を備えたNC加工機",
    correctAnswer: "D",
    options: [
      { key: "A", text: "①旋盤 ②研削盤 ③ボール盤 ④マシニングセンタ" },
      { key: "B", text: "①マシニングセンタ ②研削盤 ③ボール盤 ④旋盤" },
      { key: "C", text: "①ボール盤 ②旋盤 ③研削盤 ④マシニングセンタ" },
      { key: "D", text: "①ボール盤 (Drilling machine) ②研削盤 (Grinding machine) ③旋盤 (Lathe) ④マシニングセンタ (Machining center)" },
    ],
    explanationJa:
      "①ボール盤（穴あけ）、②研削盤（砥石で研削）、③旋盤（ワーク回転・切削）、④マシニングセンタ（ATC付きNC工作機械）。",
    translationId:
      "Nama mesin pemrosesan yang dijelaskan dalam ①～④ adalah apa? Pilih kombinasi yang benar dari A sampai D.",
    explanationId:
      "✅ Jawaban: D\n\n① ボール盤 (Drilling Machine) — Gerakan naik-turun, untuk melubangi, reaming, boring\n② 研削盤 (Grinding Machine) — Batu gerinda berputar cepat untuk mengasah/menghaluskan permukaan\n③ 旋盤 (Lathe / Mesin Bubut) — Benda kerja berputar, pahat bergerak → memotong dan membentuk\n④ マシニングセンタ (Machining Center) — Mesin CNC dengan ATC (Automatic Tool Changer) → bisa drilling, boring, milling, tapping dalam satu setup",
  },
  {
    id: 39,
    type: "multiple-choice",
    section: "jitsugi",
    questionJa:
      "シーケンスプログラムの説明の組み合わせとして正しいものを、選択肢Ａ～Ｄの中から一つ選びなさい。\na) ラダー回路でX1とX2が直列（AND回路）\nb) ラダー回路でX3とX4が並列（OR回路）",
    imagePath: "images/q39_ladder.png",
    correctAnswer: "C",
    options: [
      { key: "A", text: "a) X1とX2が両方OFFした条件でY10がON / b) X3かX4どちらかOFFした条件でY20がON" },
      { key: "B", text: "a) X1かX2どちらかONした条件でY10がON / b) X3とX4が両方ONした条件でY20がON" },
      { key: "C", text: "a) X1とX2が両方ONした条件でY10がON / b) X3かX4どちらかONした条件でY20がON ✓" },
      { key: "D", text: "a) X1かX2どちらかOFFした条件でY10がON / b) X3とX4が両方OFFした条件でY20がON" },
    ],
    explanationJa:
      "ラダー図の読み方: a)直列接続(AND)→両方ONでON。b)並列接続(OR)→どちらかONでON。",
    translationId:
      "Pilih kombinasi penjelasan program sequence (PLC Ladder Diagram) yang benar dari pilihan A sampai D.",
    explanationId:
      "✅ Jawaban: C\n\nCara membaca Ladder Diagram PLC:\n\na) X1 — X2 (seri/AND circuit):\n→ Y10 ON hanya jika X1 DAN X2 keduanya ON\n\nb) X3 paralel X4 (parallel/OR circuit):\n→ Y20 ON jika X3 ATAU X4 (salah satu) ON\n\nLogika dasar:\n• Kontak seri = AND (semua harus ON)\n• Kontak paralel = OR (cukup satu yang ON)",
  },
  {
    id: 40,
    type: "multiple-choice",
    section: "jitsugi",
    questionJa:
      "下の回路図のタイムチャートとして正しいものを、選択肢Ａ～Ｄの中から一つ選びなさい。\n回路: PB1(N.O.)とPB2(N.C.)が直列、RAリレー、L1ランプ",
    imagePath: "images/q40_circuit_timechart.png",
    correctAnswer: "B",
    options: [
      { key: "A", text: "PB1 ON→RAがON、その後PB2 OFFでもRAとL1が継続 (Kurang tepat)" },
      { key: "B", text: "PB1 ON→RA ON→L1 ON。PB2はN.C.なので常時ONで変化なし。PB1 OFF→RA OFF→L1 OFF ✓" },
      { key: "C", text: "PB1 ONですぐL1 ON（RAなし）" },
      { key: "D", text: "PB2 OFFでRA ON" },
    ],
    explanationJa:
      "PB1(N.O.)を押すとON、PB2(N.C.)は常時閉。直列回路なのでPB1 ONでRA通電→L1点灯。PB1を離すとRA消磁→L1消灯。",
    translationId:
      "Manakah time chart yang benar untuk rangkaian di bawah ini? Rangkaian: PB1 (N.O.) dan PB2 (N.C.) seri dengan relay RA dan lampu L1.",
    explanationId:
      "✅ Jawaban: B\n\nAnalisis rangkaian:\n• PB1 = Normally Open (N.O.) → biasanya terbuka, tertutup saat ditekan\n• PB2 = Normally Closed (N.C.) → biasanya tertutup, terbuka saat ditekan\n• RA = Relay, L1 = Lampu\n\nUrutan kejadian:\n1. Awal: PB1=OFF, PB2=ON(NC), RA=OFF, L1=OFF\n2. Tekan PB1: PB1=ON → rangkaian seri tertutup → RA=ON → L1=ON\n3. Lepas PB1: PB1=OFF → rangkaian terbuka → RA=OFF → L1=OFF\n4. PB2 tidak berubah selama tidak ditekan (tetap ON/tertutup)",
  },
];
