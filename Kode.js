/**
 * PORTAL SMA NEGERI 30 HALSEL — BACKEND (Code.gs)
 * -------------------------------------------------
 * Backend murni. TIDAK merender HTML — frontend 100% di GitHub Pages.
 * Semua komunikasi lewat JSONP: frontend memanggil
 *   {EXEC_URL}?action=...&callback=...&<param lain>
 * dan backend ini membalas: <callback>({...json...})
 *
 * Arsitektur ini meniru persis pola portal SMP LPM Mano yang sudah
 * terbukti aman dari blokir Chromebook/belajar.id (lihat catatan:
 * navigasi langsung ke exec URL yang menyebabkan blokir, JSONP fetch
 * dari GitHub Pages tidak kena blokir).
 */

const SPREADSHEET_ID = '11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg';

const CP_MAPEL = {
  'PAI': {
    E: 'Pada akhir Fase E, murid memiliki kemampuan sebagai berikut. 5.1. Al-Qur’an Hadis Memahami ayat Al-Qur’an dan hadis tentang perintah berlomba-lomba dalam kebaikan, larangan pergaulan bebas, dan zina. 5.2. Akidah Memahami beberapa cabang iman (syu‘ab al-īmān). 5.3. Akhlak Memahami manfaat menghindari penyakit hati. 5.4. Fikih Memahami sumber hukum Islam dan pentingnya menjaga lima prinsip dasar hukum Islam (al-kulliyāt al-khamsah). 5.5. Sejarah Peradaban Islam Memahami sejarah masuknya Islam ke Indonesia dan peran tokoh ulama dalam penyebarannya.',
    F: 'Pada akhir Fase F, murid memiliki kemampuan sebagai berikut. 6.1. Al-Qur’an Hadis Memahami ayat Al-Qur’an dan hadis tentang pentingnya berpikir kritis, ilmu pengetahuan dan teknologi, memelihara kehidupan manusia, dan moderasi beragama. 6.2. Akidah Memahami beberapa cabang iman (syu‘ab al-īmān), keterkaitan antara iman, Islam, dan ihsan. 6.3. Akhlak Memahami manfaat menghindari penyakit sosial; Memahami adab bermasyarakat dan etika digital dalam Islam. 6.4. Fikih Memahami ketentuan khotbah, tablig dan dakwah, muamalah, munakahat, dan mawāris. 6.5. Sejarah Peradaban Islam Memahami peran tokoh ulama dalam perkembangan peradaban Islam di dunia dan peran organisasi-organisasi Islam di Indonesia.',
  },
  'PPKn': {
    E: 'Pada akhir Fase E, murid memiliki kemampuan sebagai berikut: 5.1. Pancasila Menganalisis cara pandang para perumus Pancasila tentang dasar negara; menganalisis kedudukan Pancasila sebagai dasar negara, pandangan hidup bangsa, dan ideologi negara. 5.2. Undang-Undang Dasar Negara Republik Indonesia Tahun 1945 Menerapkan perilaku taat hukum berdasarkan peraturan yang berlaku untuk mewujudkan harmoni dengan sesama manusia dan lingkungan; menganalisis tata urutan peraturan perundang - undangan di Indonesia; menganalisis makna kedudukan Pancasila sebagai sumber dari segala sumber hukum negara. 5.3. Bhinneka Tunggal Ika Menyajikan makna semboyan Bhinneka Tunggal Ika sebagai modal sosial; dan memahami prinsip gotong royong sebagai perwujudan sistem ekonomi Pancasila yang inklusif dan berkeadilan. 5.4. Negara Kesatuan Republik Indonesia Memahami peran dan kedudukannya sebagai warga Negara Indonesia; memahami sistem pertahanan dan keamanan negara; menganalisis peran Indonesia dalam hubungan antarnegara; serta memahami nilai-nilai Pancasila dalam konteks pembangunan nasional.',
    F: 'Pada akhir Fase F, murid memiliki kemampuan sebagai berikut: 6.1. Pancasila Mendeskripsikan rumusan dan keterkaitan sila-sila dalam Pancasila; menganalisis peluang dan tantangan penerapan nilai-nilai Pancasila dalam kehidupan global dalam konteks Pancasila sebagai ideologi negara dan membiasakan perilaku yang sesuai dengan nilai-nilai Pancasila sebagai identitas nasional dalam kehidupan sehari-hari. 6.2. Undang-Undang Dasar Negara Republik Indonesia Tahun 1945 Menganalisis dinamika pemberlakuan Undang-Undang Dasar 1945; menunjukkan sikap demokratis berdasarkan Undang-Undang Dasar Negara Republik Indonesia Tahun 1945 dalam era keterbukaan informasi; menganalisis kasus pelanggaran hak dan pengingkaran kewajiban warga negara dan merumuskan solusi dari permasalahan tersebut sebagai upaya perlindungan hukum; menganalisis makna kesatuan Pancasila dengan Undang-Undang Dasar Negara Republik Indonesia Tahun 1945. 6.3. Bhinneka Tunggal Ika Menganalisis potensi konflik dan memberi solusi yang berkeadilan terhadap permasalahan keberagaman di masyarakat; merancang kegiatan bersama dengan prinsip gotong royong dalam praktik hidup sehari-hari. 6.4. Negara Kesatuan Republik Indonesia Mendemonstrasikan praktik demokrasi berlandaskan Pancasila dalam kehidupan berbangsa dan bernegara; menganalisis dan merumuskan solusi terkait ancaman, tantangan, hambatan, dan gangguan (ATHG) yang dihadapi Indonesia; menganalisis sistem pemerintahan Indonesia, dan peran lembaga-lembaga negara dalam bidang politik, ekonomi, sosial, budaya, pertahanan dan keamanan.',
  },
  'Bahasa Indonesia': {
    E: 'Pada akhir Fase E, murid memiliki kemampuan sebagai berikut. 5.1. Menyimak Mengevaluasi gagasan, pandangan, arahan, dan/atau pesan dari teks nonsastra berbentuk teks aural (teks yang dibacakan dan/atau didengarkan); dan mengevaluasi unsur intrinsik dan ekstrinsik teks sastra berbentuk teks aural. 5.2. Membaca dan Memirsa Mengevaluasi informasi berupa gagasan, pandangan, arahan, dan/atau pesan dari berbagai tipe teks berwujud visual dan/atau audiovisual untuk menemukan makna yang tersurat dan tersirat; menginterpretasi informasi untuk mengungkapkan gagasan dan perasaan (simpati, peduli, dan empati) dari berbagai tipe teks berwujud teks visual dan/atau audiovisual secara kreatif; mengevaluasi kualitas dan/atau kredibilitas dari berbagai tipe teks berwujud teks visual dan/atau audiovisual menggunakan sumber informasi lain; dan membandingkan isi teks. 5.3. Berbicara dan Mempresentasikan Mempresentasikan gagasan, pandangan, arahan, dan/atau pesan berbagai tipe teks berbentuk monolog, dialog, dan/atau gelar wicara secara sistematis, kritis, dan/atau kreatif; dan mengungkapkan kepedulian dari berbagai tipe teks dan/atau teks multimodal secara kreatif. 5.4. Menulis Menulis gagasan, pandangan, arahan, pesan, dan/atau imajinasi dalam berbagai tipe teks secara logis, kritis, dan kreatif; dan memublikasikan hasil karya di media cetak, elektronik, dan/atau digital.',
    F: 'Pada akhir Fase F, murid memiliki kemampuan sebagai berikut. 6.1. Menyimak Mengevaluasi gagasan, perasaan, pandangan, arahan, dan/atau pesan dari teks nonsastra berbentuk teks aural (teks yang dibacakan dan/atau didengarkan); dan mengapresiasi teks sastra berbentuk teks aural. 6.2. Membaca dan Memirsa Mengevaluasi informasi berupa gagasan, perasaan, pandangan, arahan, dan/atau pesan dari berbagai tipe teks berwujud teks visual dan/atau audiovisual untuk menemukan makna yang tersurat dan tersirat berdasarkan kaidah logika berpikir; merefleksi gagasan dan pandangan berdasarkan kaidah logika berpikir dari berbagai tipe teks berwujud teks visual dan/atau audiovisual; dan mengapresiasi berbagai tipe teks berwujud teks visual dan/atau audiovisual. 6.3. Berbicara dan Mempresentasikan Mempresentasikan gagasan, perasaan, pandangan, arahan, pesan, dan/atau kreativitas berbahasa dalam berbagai tipe teks berbentuk monolog, dialog, dan/atau gelar wicara dan/atau berbagai tipe teks secara logis, sistematis, kritis, dan kreatif sesuai dengan norma kesopanan dan budaya Indonesia; menyajikan karya sastra secara kreatif dan menarik; dan mempertahankan hasil penelitian dengan argumentasi. 6.4. Menulis Menulis gagasan, pandangan, imajinasi, dan/atau pengetahuan metakognisi dalam berbagai tipe teks secara logis, kritis, dan kreatif; dan mempublikasikan hasil karya di media cetak, elektronik, dan/atau digital.',
  },
  'Matematika': {
    E: 'Pada akhir Fase E, murid memiliki kemampuan sebagai berikut 5.1. Bilangan Menggeneralisasi sifat-sifat bilangan berpangkat (termasuk bilangan pangkat pecahan), dan menggunakannya untuk menyelesaikan masalah. 5.2. Aljabar dan Fungsi Menyelesaikan masalah yang berkaitan dengan sistem pertidaksamaan linear dua variabel; menyelesaikan masalah yang berkaitan dengan persamaan dan fungsi kuadrat (termasuk akar imajiner), serta persamaan eksponensial (berbasis/ bilangan pokok sama) dan fungsi eksponensial. 5.3. Geometri Mengaplikasikan perbandingan trigonometri (sinus, cosinus, tangen) dari sudut lancip. 5.4. Analisis Data dan Peluang Merepresentasikan dan menginterpretasi data dengan cara menentukan jangkauan kuartil dan interkuartil; membuat dan menginterpretasi diagram box plot dan menggunakannya untuk membandingkan himpunan data; menentukan dan menggunakan dari box plot, histogram dan dot plot sesuai dengan natur (karakteristik) data dan kebutuhan; menggunakan diagram pencar untuk menyelidiki dan menjelaskan hubungan antara dua variabel numerik/kuantitatif (termasuk salah satunya variabel bebas berupa waktu); serta mengevaluasi laporan statistika di media berdasarkan tampilan, statistika dan representasi data, termasuk yang disajikan dalam bentuk matriks.',
    F: 'Pada akhir Fase F, murid memiliki kemampuan sebagai berikut 6.1. Bilangan Menjelaskan barisan dan deret (aritmetika dan geometri), menerapkannya pada beragam masalah terutama masalah bunga tunggal dan majemuk, memodelkan pinjaman dan investasi dengan bunga majemuk dan anuitas, serta menyelidiki (secara numerik atau grafis) pengaruh masing-masing parameter (suku bunga, periode pembayaran) dalam model tersebut. 6.2. Aljabar dan Fungsi Menentukan fungsi invers, komposisi fungsi, dan transformasi fungsi untuk memodelkan situasi dunia nyata menggunakan fungsi yang sesuai (linear, kuadrat, eksponensial). 6.3. Geometri Menerapkan, mengidentifikasi dan menjelaskan hubungan antara unsur-unsur lingkaran untuk menyelesaikan masalah. 6.4. Analisis Data dan Peluang Melakukan proses penyelidikan statistika untuk mengidentifikasi dan menjelaskan asosiasi antara dua variabel kategorikal (kualitatif) dan antara dua variabel numerikal (kuantitatif); memperkirakan model linear terbaik (best fit linear) pada data numerikal (kuantitatif); membedakan hubungan asosiasi dan sebab-akibat; menjelaskan peluang dan menentukan frekuensi harapan dari kejadian majemuk; menyelidiki konsep dari kejadian saling bebas dan saling lepas, dan menentukan peluangnya; serta memahami konsep peluang bersyarat dan kejadian yang saling bebas menggunakan konsep permutasi dan kombinasi.',
  },
  'Bahasa Inggris': {
    E: 'Pada akhir fase E, murid memiliki kemampuan sebagai berikut 4.1. Menyimak - Berbicara (Listening - Speaking) Memahami alur informasi secara keseluruhan, gagasan utama dan detail dalam teks lisan fiksi dan non fiksi mengenai berbagai macam topik yang relevan dengan topik sehari-hari atau isu terkini; menggunakan bahasa Inggris untuk mengungkapkan pendapat dan mempertahankan argumen tentang topik yang dibahas. (Understand the entire flow of information, the main idea and details in fiction and nonfiction spoken texts about various topics relevant to everyday topics or current issues; using English to express their opinions and defend their arguments about the topics discussed) 4.2. Membaca - Memirsa (Reading - Viewing) Memahami alur informasi secara keseluruhan, menganalisis dan menyimpulkan informasi tersurat dan tersirat dari berbagai jenis teks fiksi dan non fiksi tertulis atau teks multimodal tentang topik sehari-hari atau isu terkini. (Understand the entire flow of information, analyze and infer explicit and implicit information in fiction and nonfiction from written and multimodal texts about everyday topics or current issues) 4.3. Menulis-Mempresentasikan (Writing - Presenting) Mengomunikasikan gagasan dan pengalaman mereka secara tertulis atau multimodal dalam berbagai jenis teks fiksi dan nonfiksi dengan menggunakan berbagai media presentasi (cetak atau digital) untuk mencapai tujuan tertentu dengan struktur teks dan unsur kebahasaan yang tepat; mengungkapkan pendapat dan mempertahankan argumen tentang topik sehari-hari atau isu terkini. (Communicate their ideas and experiences in written or multimodal texts in fiction and nonfiction texts using different media of presentation (print and digital) to achieve specific goals with appropriate text structures and language features; express their opinions and defend their arguments about everyday topics or current issues)',
    F: 'Pada akhir fase F, murid memiliki kemampuan sebagai berikut. 5.1. Menyimak-Berbicara (Listening-Speaking) Memahami alur informasi secara keseluruhan dari teks lisan fiksi dan non fiksi tentang isu terkini atau topik terkait mata pelajaran lain; menggunakan bahasa Inggris untuk mengungkapkan pendapat dan mempertahankan argumen tentang topik yang dibahas. (Understand the entire flow of information in fiction and nonfiction spoken texts about current issues or topics related to other subjects; students use English to express their opinions and defend their arguments about the topics discussed) 5.2. Membaca - Memirsa (Reading - Viewing) Mengevaluasi informasi tersurat dan tersirat dari berbagai jenis teks fiksi dan non fiksi tertulis atau teks multimodal tentang isu terkini atau topik yang terkait mata pelajaran lain. (Evaluate explicit and implicit information in fiction and nonfiction from written and multimodal texts about current issues or topics related to other subjects) 5.3. Menulis-Mempresentasikan (Writing-Presenting) Mengomunikasikan gagasan atau pengalaman secara tertulis atau multimodal dalam berbagai jenis teks fiksi dan nonfiksi dengan struktur teks dan unsur kebahasaan yang tepat dan kompleks dengan menggunakan berbagai media presentasi (cetak dan digital) untuk mencapai tujuan yang berbeda-beda; menunjukkan strategi koreksi dalam kaidah menulis baik dengan bantuan pendidik maupun mandiri; mengungkapkan pendapat dan mempertahankan argumen tentang isu terkini atau topik yang terkait mata pelajaran lain. (Communicate ideas or experiences in written or multimodal texts in fiction and nonfiction texts with appropriate and complex text structures and language features, using different media of presentation (print and digital) to achieve different purposes; demonstrate correction strategies in writing conventions with the help of a teacher or independently; express their opinions and defend their arguments on current issues or topics related to other subjects)',
  },
  'Fisika': {
    E: 'Pada akhir Fase E, murid memiliki kemampuan sebagai berikut. 2.1. Pemahaman IPA Menerapkan prinsip klasifikasi dan strategi pelestarian keanekaragaman hayati; mendeskripsikan peranan virus, bakteri, dan jamur dalam kehidupan; menganalisis interaksi antar komponen ekosistem dan pengaruhnya terhadap keseimbangan ekosistem; menggunakan sistem pengukuran dalam kerja ilmiah; menganalisis gerak dua dimensi; menganalisis pemanfaatan energi alternatif untuk mengatasi permasalahan ketersediaan energi; menganalisis partikel penyusun materi dan menerapkan konsep stoikiometri dalam berbagai aspek kuantitatif reaksi kimia; dan menerapkan konsep IPA untuk mengatasi permasalahan berkaitan dengan perubahan iklim. 2.2. Keterampilan Proses Mampu menerapkan keterampilan proses yang meliputi: ● Mengamati Melakukan pengamatan terhadap fenomena dan peristiwa di sekitarnya dan mencatat hasil pengamatannya dengan memperhatikan karakteristik objek yang diamati. ● Mempertanyakan dan Memprediksi Mengidentifikasi pertanyaan yang dapat diselidiki secara ilmiah dan membuat prediksinya. ● Merencanakan dan Melakukan Penyelidikan Merencanakan dan melakukan langkah-langkah operasional untuk menjawab pertanyaan; murid menggunakan alat bantu pengukuran untuk mendapatkan data yang akurat dan memahami adanya potensi kekeliruan dalam penyelidikan. ● Memproses, Menganalisis Data dan Informasi Mengolah data dalam bentuk tabel, grafik, dan model serta menjelaskan hasil pengamatan dan pola atau hubungan pada data; murid mengumpulkan data dari penyelidikan yang dilakukannya, serta menggunakan pemahaman sains untuk mengidentifikasi hubungan dan menarik kesimpulan berdasarkan bukti. ● Mengevaluasi dan Refleksi Mengidentifikasi sumber ketidakpastian dan kemungkinan penjelasan alternatif dalam rangka mengevaluasi kesimpulan, serta menjelaskan cara spesifik untuk meningkatkan kualitas data. ● Mengomunikasikan Hasil Mengomunikasikan hasil penyelidikan secara sistematis dan utuh yang ditunjang dengan argumen dan bahasa yang sesuai konteks penyelidikan.',
    F: 'Pada akhir Fase F, murid memiliki kemampuan sebagai berikut. 1. Pemahaman Fisika Menganalisis hubungan gerak dan gaya serta pemanfaatannya untuk menjelaskan fenomena alam, desain, atau rekayasa struktur; membuat karya yang menunjukkan penerapan hukum fluida dalam kehidupan sehari-hari; menganalisis konsep kalor dan termodinamika serta penerapannya untuk mengidentifikasi fenomena perubahan iklim; menganalisis gejala gelombang dan penerapannya dalam kehidupan sehari-hari; mengevaluasi rangkaian listrik; menganalisis fenomena elektromagnetik; menganalisis teori dasar fisika modern dan pengaruhnya terhadap perkembangan teknologi; serta menerapkan teori dasar digital dalam kehidupan sehari-hari. 2. Keterampilan Proses Menerapkan keterampilan proses yang mencakup: ● Mengamati Mengamati fenomena ilmiah dalam kehidupan sehari-hari maupun di laboratorium dan mencatat hasil pengamatannya dengan memperhatikan detail dari objek yang diamati untuk memunculkan pertanyaan yang akan diselidiki. ● Mempertanyakan dan Memprediksi Merumuskan pertanyaan ilmiah tentang hubungan antar variabel dan hipotesis yang dapat diselidiki secara ilmiah. ● Merencanakan dan Melakukan Penyelidikan Merencanakan dan memilih metode yang sesuai serta mengendalikan variabel berdasarkan referensi untuk mengumpulkan data yang dapat dipercaya; memilih dan menggunakan alat dan bahan, termasuk penggunaan teknologi digital yang sesuai untuk mengumpulkan serta mencatat data secara sistematis dan akurat. ● Memproses, Menganalisis Data dan Informasi Menafsirkan informasi yang diperoleh dengan jujur dan bertanggung jawab; menggunakan berbagai metode untuk menganalisa pola dan kecenderungan pada data; mendeskripsikan hubungan antar variabel serta mengidentifikasi inkonsistensi yang terjadi; menggunakan data dan rujukan untuk menarik kesimpulan yang konsisten dengan hasil penyelidikan. ● Mengevaluasi dan Refleksi Mengidentifikasi sumber ketidakpastian dan kemungkinan penjelasan alternatif dalam rangka mengevaluasi kesimpulan serta menjelaskan cara spesifik untuk meningkatkan kualitas data; menganalisis validitas informasi dari sumber primer dan sekunder serta mengevaluasi pendekatan yang digunakan untuk menyelesaikan masalah dalam penyelidikan. ● Mengomunikasikan Hasil Mengomunikasikan hasil penyelidikan secara sistematis dan utuh ditunjang dengan argumen ilmiah dan terbuka terhadap pendapat yang lebih relevan.',
  },
  'Kimia': {
    E: 'Pada akhir Fase E, murid memiliki kemampuan sebagai berikut. 2.1. Pemahaman IPA Menerapkan prinsip klasifikasi dan strategi pelestarian keanekaragaman hayati; mendeskripsikan peranan virus, bakteri, dan jamur dalam kehidupan; menganalisis interaksi antar komponen ekosistem dan pengaruhnya terhadap keseimbangan ekosistem; menggunakan sistem pengukuran dalam kerja ilmiah; menganalisis gerak dua dimensi; menganalisis pemanfaatan energi alternatif untuk mengatasi permasalahan ketersediaan energi; menganalisis partikel penyusun materi dan menerapkan konsep stoikiometri dalam berbagai aspek kuantitatif reaksi kimia; dan menerapkan konsep IPA untuk mengatasi permasalahan berkaitan dengan perubahan iklim. 2.2. Keterampilan Proses Mampu menerapkan keterampilan proses yang meliputi: ● Mengamati Melakukan pengamatan terhadap fenomena dan peristiwa di sekitarnya dan mencatat hasil pengamatannya dengan memperhatikan karakteristik objek yang diamati. ● Mempertanyakan dan Memprediksi Mengidentifikasi pertanyaan yang dapat diselidiki secara ilmiah dan membuat prediksinya. ● Merencanakan dan Melakukan Penyelidikan Merencanakan dan melakukan langkah-langkah operasional untuk menjawab pertanyaan; murid menggunakan alat bantu pengukuran untuk mendapatkan data yang akurat dan memahami adanya potensi kekeliruan dalam penyelidikan. ● Memproses, Menganalisis Data dan Informasi Mengolah data dalam bentuk tabel, grafik, dan model serta menjelaskan hasil pengamatan dan pola atau hubungan pada data; murid mengumpulkan data dari penyelidikan yang dilakukannya, serta menggunakan pemahaman sains untuk mengidentifikasi hubungan dan menarik kesimpulan berdasarkan bukti. ● Mengevaluasi dan Refleksi Mengidentifikasi sumber ketidakpastian dan kemungkinan penjelasan alternatif dalam rangka mengevaluasi kesimpulan, serta menjelaskan cara spesifik untuk meningkatkan kualitas data. ● Mengomunikasikan Hasil Mengomunikasikan hasil penyelidikan secara sistematis dan utuh yang ditunjang dengan argumen dan bahasa yang sesuai konteks penyelidikan.',
    F: 'Pada akhir fase F, murid memiliki kemampuan sebagai berikut. 1. Pemahaman Kimia Menganalisis hubungan struktur atom dengan sistem periodik unsur; membandingkan jenis ikatan kimia serta kaitannya dengan bentuk molekul dan gaya intermolekuler dalam memprediksi sifat fisik materi; mengaitkan perubahan entalpi standar dari suatu reaksi kimia dengan sumber energi yang ada di lingkungan sekitar; menganalisis faktor-faktor yang mempengaruhi laju reaksi; menganalisis kesetimbangan kimia dan penerapannya; menjelaskan daya hantar listrik dan sifat koligatif larutan; menjelaskan sel elektrokimia dalam kehidupan sehari-hari; dan menjelaskan senyawa karbon dan makromolekul. 2. Keterampilan Proses Menerapkan keterampilan proses yang mencakup: ● Mengamati Mengamati fenomena ilmiah dalam kehidupan sehari-hari maupun di laboratorium dan mencatat hasil pengamatannya dengan memperhatikan detail dari objek yang diamati untuk memunculkan pertanyaan yang akan diselidiki. ● Mempertanyakan dan Memprediksi Merumuskan pertanyaan ilmiah tentang hubungan antar variabel dan hipotesis yang dapat diselidiki secara ilmiah. ● Merencanakan dan Melakukan Penyelidikan Merencanakan dan memilih metode yang sesuai serta mengendalikan variabel berdasarkan referensi untuk mengumpulkan data yang dapat dipercaya; memilih dan menggunakan alat dan bahan, termasuk penggunaan teknologi digital yang sesuai untuk mengumpulkan serta mencatat data secara sistematis dan akurat. ● Memproses, Menganalisis Data dan Informasi Menafsirkan informasi yang diperoleh dengan jujur dan bertanggung jawab; menggunakan berbagai metode untuk menganalisa pola dan kecenderungan pada data; mendeskripsikan hubungan antar variabel serta mengidentifikasi inkonsistensi yang terjadi; menggunakan data dan rujukan untuk menarik kesimpulan yang konsisten dengan hasil penyelidikan. ● Mengevaluasi dan Refleksi Mengidentifikasi sumber ketidakpastian dan kemungkinan penjelasan alternatif dalam rangka mengevaluasi kesimpulan serta menjelaskan cara spesifik untuk meningkatkan kualitas data; menganalisis validitas informasi dari sumber primer dan sekunder serta mengevaluasi pendekatan yang digunakan untuk menyelesaikan masalah dalam penyelidikan. ● Mengomunikasikan Hasil Mengomunikasikan hasil penyelidikan secara sistematis dan utuh ditunjang dengan argumen ilmiah dan terbuka terhadap pendapat yang lebih relevan.',
  },
  'Biologi': {
    E: 'Pada akhir Fase E, murid memiliki kemampuan sebagai berikut. 2.1. Pemahaman IPA Menerapkan prinsip klasifikasi dan strategi pelestarian keanekaragaman hayati; mendeskripsikan peranan virus, bakteri, dan jamur dalam kehidupan; menganalisis interaksi antar komponen ekosistem dan pengaruhnya terhadap keseimbangan ekosistem; menggunakan sistem pengukuran dalam kerja ilmiah; menganalisis gerak dua dimensi; menganalisis pemanfaatan energi alternatif untuk mengatasi permasalahan ketersediaan energi; menganalisis partikel penyusun materi dan menerapkan konsep stoikiometri dalam berbagai aspek kuantitatif reaksi kimia; dan menerapkan konsep IPA untuk mengatasi permasalahan berkaitan dengan perubahan iklim. 2.2. Keterampilan Proses Mampu menerapkan keterampilan proses yang meliputi: ● Mengamati Melakukan pengamatan terhadap fenomena dan peristiwa di sekitarnya dan mencatat hasil pengamatannya dengan memperhatikan karakteristik objek yang diamati. ● Mempertanyakan dan Memprediksi Mengidentifikasi pertanyaan yang dapat diselidiki secara ilmiah dan membuat prediksinya. ● Merencanakan dan Melakukan Penyelidikan Merencanakan dan melakukan langkah-langkah operasional untuk menjawab pertanyaan; murid menggunakan alat bantu pengukuran untuk mendapatkan data yang akurat dan memahami adanya potensi kekeliruan dalam penyelidikan. ● Memproses, Menganalisis Data dan Informasi Mengolah data dalam bentuk tabel, grafik, dan model serta menjelaskan hasil pengamatan dan pola atau hubungan pada data; murid mengumpulkan data dari penyelidikan yang dilakukannya, serta menggunakan pemahaman sains untuk mengidentifikasi hubungan dan menarik kesimpulan berdasarkan bukti. ● Mengevaluasi dan Refleksi Mengidentifikasi sumber ketidakpastian dan kemungkinan penjelasan alternatif dalam rangka mengevaluasi kesimpulan, serta menjelaskan cara spesifik untuk meningkatkan kualitas data. ● Mengomunikasikan Hasil Mengomunikasikan hasil penyelidikan secara sistematis dan utuh yang ditunjang dengan argumen dan bahasa yang sesuai konteks penyelidikan.',
    F: 'Pada akhir Fase F, murid memiliki kemampuan sebagai berikut. 1. Pemahaman Biologi Mengaitkan hubungan antara struktur dan fungsi organel di dalam sel; menerapkan prinsip-prinsip bioproses yang terjadi di dalam sel; menganalisis keterkaitan antar sistem organ dalam tubuh untuk merespons stimulus internal dan eksternal; menerapkan prinsip pewarisan sifat; mengaitkan mekanisme evolusi dengan proses terjadi keanekaragaman dan kelangsungan hidup organisme; menerapkan prinsip pertumbuhan dan perkembangan; serta menganalisis proses bioteknologi modern. 2. Keterampilan Proses Menerapkan keterampilan proses yang mencakup: ● Mengamati Mengamati fenomena ilmiah dalam kehidupan sehari-hari maupun di laboratorium dan mencatat hasil pengamatannya dengan memperhatikan detail dari objek yang diamati untuk memunculkan pertanyaan yang akan diselidiki. ● Mempertanyakan dan Memprediksi Merumuskan pertanyaan ilmiah tentang hubungan antar variabel dan hipotesis yang dapat diselidiki secara ilmiah. ● Merencanakan dan Melakukan Penyelidikan Merencanakan dan memilih metode yang sesuai serta mengendalikan variabel berdasarkan referensi untuk mengumpulkan data yang dapat dipercaya; memilih dan menggunakan alat dan bahan, termasuk penggunaan teknologi digital yang sesuai untuk mengumpulkan serta mencatat data secara sistematis dan akurat. ● Memproses, Menganalisis Data dan Informasi Menafsirkan informasi yang diperoleh dengan jujur dan bertanggung jawab; menggunakan berbagai metode untuk menganalisa pola dan kecenderungan pada data; mendeskripsikan hubungan antar variabel serta mengidentifikasi inkonsistensi yang terjadi; menggunakan data dan rujukan untuk menarik kesimpulan yang konsisten dengan hasil penyelidikan. ● Mengevaluasi dan Refleksi Mengidentifikasi sumber ketidakpastian dan kemungkinan penjelasan alternatif dalam rangka mengevaluasi kesimpulan serta menjelaskan cara spesifik untuk meningkatkan kualitas data; menganalisis validitas informasi dari sumber primer dan sekunder serta mengevaluasi pendekatan yang digunakan untuk menyelesaikan masalah dalam penyelidikan. ● Mengomunikasikan Hasil Mengomunikasikan hasil penyelidikan secara sistematis dan utuh ditunjang dengan argumen ilmiah dan terbuka terhadap pendapat yang lebih relevan.',
  },
  'Informatika': {
    E: 'Pada akhir Fase E, murid memiliki kemampuan sebagai berikut: 2.1. Berpikir Komputasional Memahami konsep struktur data dan algoritma standar; menerapkan proses komputasi yang dilakukan manusia secara mandiri atau berkelompok untuk mendapatkan data yang berkualitas; menerapkan algoritma dan struktur data standar untuk menghasilkan berbagai solusi dalam menyelesaikan persoalan; menuliskan solusi rancangan program sederhana dalam format pseudocode yang dekat dengan bahasa komputer; memahami model dan menyimulasikan dinamika Input-Process-Output dalam sebuah komputer Von Neumann, serta memahami peran sistem operasi. 2.2. Literasi Digital Memahami penggunaan mesin pencari dengan variabel yang lebih banyak; mengetahui ekosistem periksa fakta untuk memilah fakta dan bukan; menggunakan cara membaca lateral untuk mengevaluasi berbagai informasi digital; memahami pemanfaatan perangkat teknologi yang lebih beragam untuk pengolah dokumen, lembar kerja, dan presentasi; memahami konsep dan penerapan serta konfigurasi keamanan dasar untuk konektivitas jaringan data lokal dan internet baik kabel maupun nirkabel; memahami pemanfaatan media digital untuk produksi dan diseminasi konten, partisipasi dan kolaborasi; menghargai hak atas kekayaan intelektual, mengenal profesi bidang Informatika, memahami penerapan digitalisasi budaya Indonesia, menyaring konten negatif di dunia digital; menerapkan pengelolaan kata sandi dengan manajer kata sandi, dan menerapkan autentikasi dua langkah secara sederhana, serta menerapkan konfigurasi privasi dan keamanan pada akun platform digital.',
    F: 'Pada akhir Fase E, murid memiliki kemampuan sebagai berikut: 3.1. Berpikir Komputasional Memahami alur proses pengembangan program atau produk teknologi digital; menganalisis persoalan yang bisa menghasilkan lebih dari satu solusi dengan pemahamannya terhadap beberapa strategi algoritmik untuk menghasilkan beberapa alternatif solusi dari satu persoalan dengan memberikan justifikasi efisiensi, kelebihan, dan keterbatasan dari setiap alternatif solusi; mampu memilih dan menerapkan solusi terbaik, paling efisien, dan optimal dengan merancang struktur data yang lebih kompleks dan abstrak; serta mengenali berbagai model jaringan komputer serta mampu melakukan pengiriman data antar perangkat dalam jaringan komputer dan troubleshooting permasalahan jaringan komputer. 3.2. Literasi Digital Memahami penggunaan mesin pencari untuk melakukan riset; mengevaluasi kebenaran konten menggunakan verifikasi teks, gambar, dan video; menggunakan cara membaca lateral untuk mengevaluasi informasi digital yang kompleks; merancang kebutuhan sistem komputer sesuai kebutuhan pengguna; memahami konsep dan penerapan serta konfigurasi keamanan lanjut untuk konektivitas jaringan data lokal dan internet baik kabel maupun nirkabel; mengkreasi konten digital dengan peralatan dan metode yang bervariasi; memahami hukum dan perundang-undangan terkait isu digital di Indonesia; memahami pemanfaatan teknologi digital dalam demokrasi; menerapkan pengelolaan kata sandi dengan manajer kata sandi dan autentikasi dua langkah dengan beragam moda; serta memahami pemanfaatan platform loka pasar, perbankan digital, dompet digital beserta aspek keamanannya. 3.3. Analisis Data Memanfaatkan sumber data yang terbuka, terpercaya, dan legal untuk mengolah data untuk pengambilan keputusan dan prediksi secara efektif, efisien, dan optimal tanpa atau dengan komputer. 3.4. Algoritma dan Pemrograman Memahami konsep strategi algoritmik; mengembangkan program komputer terstruktur dalam notasi algoritma atau notasi lain berdasarkan strategi algoritmik yang tepat; mengembangkan, melakukan pemeliharaan, dan penyempurnaan algoritma standar ke dalam kode sumber program dengan memperhatikan kualitasnya; merancang dan mengimplementasikan sebuah program yang menggunakan struktur data kompleks dan tepat menggunakan library atau perangkat yang tersedia.',
  },
  'Sejarah': {
    E: 'Pada akhir Fase E, murid memiliki kemampuan sebagai berikut. 2.1. Pemahaman Konsep Menjelaskan konsep dasar geografi, fenomena geografi fisik melalui litosfer, atmosfer, dan hidrosfer sebagai ruang hidup, serta mengimplementasikan teknologi geospasial berupa peta, penginderaan jauh dan Sistem Informasi Geografis (SIG); menelaah hakikat ilmu ekonomi sebagai ilmu yang mempelajari upaya manusia dalam memenuhi kebutuhan hidupnya; membedakan produk keuangan bank dan nonbank sebagai dasar dalam menggunakan produk dan layanan, risiko keuangan dan menyusun laporan keuangan pribadi; menjelaskan fungsi sosiologi sebagai ilmu yang secara kritis, analitis, kreatif, dan solutif mengkaji masyarakat; menelaah status dan peran individu dalam kelompok sosial dan memberikan contoh berbagai ragam gejala sosial yang ada di dalam masyarakat; menganalisis keragaman manusia dan budayanya sebagai bagian dari masyarakat multikultural; dan menelaah konsep dasar ilmu sejarah dan mengimplementasikan penelitian sejarah untuk merefleksikan keterhubungan antara masa lampau, masa kini, dan masa yang akan datang melalui berbagai peristiwa atau kejadian penting dalam lingkup lokal, nasional dan global mulai dari masa kerajaan Hindu-Buddha hingga masa kerajaan Islam. 2.2. Keterampilan Proses Mengamati fenomena kehidupan manusia dalam dimensi ruang dan waktu secara sistematis serta menemukan persamaan dan perbedaannya dan potensinya; membuat pertanyaan secara mandiri untuk menggali informasi tentang fenomena kehidupan manusia dalam dimensi ruang dan waktu secara sistematis; mengumpulkan informasi dari sumber primer dan/atau sekunder, melakukan observasi, dan mendokumentasikannya; menarik simpulan berdasarkan dari informasi yang diperoleh dari sumber primer dan/atau sekunder, hasil observasi dan hasil dokumentasi; mengomunikasikan hasil analisis informasi yang diperoleh dari sumber primer dan/atau sekunder, data hasil observasi, dan hasil dokumentasi dalam bentuk media digital dan/atau non digital; dan merefleksikan hasil analisis informasi yang diperoleh dari sumber primer dan/atau sekunder, hasil observasi, dan hasil dokumentasi serta menyusun rencana tindak lanjut.',
    F: 'Pada akhir Fase F, murid mampu memiliki kemampuan sebagai berikut: 1. Pemahaman Konsep Menjelaskan sejarah pada Masa Penjajahan Bangsa Barat, Perlawanan Rakyat Daerah Terhadap Penjajah, Pergerakan Kebangsaan Indonesia, Pendudukan Jepang, Proklamasi Kemerdekaan Indonesia, Mempertahankan Kemerdekaan Indonesia, Masa Pemerintahan Sukarno, Masa Pemerintahan Suharto, dan Reformasi; menerapkan proses berpikir sejarah, melakukan literasi sejarah, penelitian sejarah, dan menunjukkan kesadaran sejarah melalui proses inkuiri; dan mengevaluasi nilai-nilai yang terkandung dalam sejarah untuk dapat dikontekstualisasikan dalam kehidupan masa sekarang. 2. Keterampilan Proses Menerapkan secara spesifik keterampilan proses belajar sejarah mencakup keterampilan berpikir diakronis (kronologis) dan sinkronis, pemahaman sejarah, analisis dan interpretasi sejarah, kemampuan riset sejarah, literasi sejarah, analisis isu kesejarahan serta pengambilan keputusan, dan kebermaknaan peristiwa sejarah. Secara umum keterampilan proses pada mata pelajaran Sejarah dilakukan dengan cara berikut. ● Mengamati: murid mencermati fenomena sejarah terkait materi pelajaran. ● Menanya: murid menyusun pertanyaan tentang hal yang ingin diketahui dan masalah yang sedang diselidiki dengan rumus 5W 1H (apa, siapa, kapan, dimana, mengapa, dan bagaimana) dan memperkirakan jawaban atas pertanyaan. ● Mengumpulkan informasi (heuristik): murid mencari informasi dari sumber sejarah (sumber primer dan sekunder) melalui studi pustaka, studi dokumen/arsip, wawancara, observasi, kuesioner, dan lain-lain. ● Menganalisis informasi (kritik sumber): murid menyeleksi sumber, memverifikasi, triangulasi/cek silang akurasi data dan fakta sejarah, menginterpretasi/ menafsirkan data dan fakta sejarah. ● Menarik kesimpulan: murid menarasikan temuan hasil investigasi terhadap permasalahan terkait materi pelajaran Sejarah. ● Mengomunikasikan: murid menyajikan informasi sejarah secara lisan, tulisan, dan/atau media lain, dalam bentuk digital atau nondigital. ● Merefleksikan dan merencanakan projek lanjutan secara kolaboratif: murid mengevaluasi pengalaman belajar dan merencanakan projek lanjutan lintas mata pelajaran secara kolaboratif.',
  },
  'Sejarah Tingkat Lanjut': {
    F: 'Pada akhir fase F, murid memiliki kemampuan sebagai berikut. 1. Pemahaman Konsep Menunjukan kesadaran sejarah melalui proses berpikir sejarah, pemahaman yang empatik melalui kegiatan literasi sejarah, meneliti dan menulis sejarah, serta mengaplikasikan sejarah dunia berwawasan global dan dikaitkan dengan sejarah Indonesia yang menghasilkan projek sejarah dalam bentuk produk digital atau nondigital; merefleksikan sejarah dunia dalam kehidupan sehari-hari dan perkembangan informasi tentang kondisi dunia yang terus berubah. Kompetensi tersebut dikuasai setelah murid mempelajari berbagai peristiwa sejarah yang terjadi di dunia mulai dari asal usul manusia, peradaban-peradaban besar dunia, pemikiran-pemikiran besar dunia, revolusi-revolusi besar dunia, perang dunia I dan perang dunia II, perang dingin, dan peristiwa-peristiwa kontemporer dunia sampai abad-21. 2. Keterampilan Proses Menerapkan secara spesifik proses berpikir historis dikembangkan dengan kriteria signifikansi sejarah, pencarian sumber sejarah, perubahan, keberlanjutan dan keberulangan, Signifikansi sejarah, Pencarian sumber sejarah, perubahan, keberlanjutan dan keberulangan, Perkembangan dan keruntuhan, Keruangan sejarah, Empati dan keputusan moral, Pelaku sejarah. Secara umum keterampilan proses pada mata pelajaran Sejarah dilakukan dengan cara berikut. ● Mengamati: murid mencermati fenomena sejarah terkait materi pelajaran. ● Menanya: murid menyusun pertanyaan tentang hal yang ingin diketahui dan masalah yang sedang diselidiki dengan rumus 5W 1H (apa, siapa, kapan, dimana, mengapa, dan bagaimana) dan memperkirakan jawaban atas pertanyaan. ● Mengumpulkan informasi (heuristik): murid mencari informasi dari sumber sejarah (sumber primer dan sekunder) melalui studi pustaka, studi dokumen/arsip, wawancara, observasi, kuesioner, dan lain-lain. ● Menganalisis informasi (kritik sumber): murid menyeleksi sumber, memverifikasi, triangulasi/cek silang akurasi data dan fakta sejarah, menginterpretasi/menafsirkan data dan fakta sejarah. ● Menarik kesimpulan: murid menarasikan temuan hasil investigasi terhadap permasalahan terkait materi pelajaran Sejarah. ● Mengomunikasikan: murid menyajikan informasi sejarah secara lisan, tulisan, dan dan/atau media lain dalam bentuk digital atau nondigital. ● Merefleksikan dan merencanakan projek lanjutan secara kolaboratif: murid mengevaluasi pengalaman belajar dan merencanakan projek lanjutan lintas mata pelajaran secara kolaboratif.',
  },
  'Geografi': {
    E: 'Pada akhir Fase E, murid memiliki kemampuan sebagai berikut. 2.1. Pemahaman Konsep Menjelaskan konsep dasar geografi, fenomena geografi fisik melalui litosfer, atmosfer, dan hidrosfer sebagai ruang hidup, serta mengimplementasikan teknologi geospasial berupa peta, penginderaan jauh dan Sistem Informasi Geografis (SIG); menelaah hakikat ilmu ekonomi sebagai ilmu yang mempelajari upaya manusia dalam memenuhi kebutuhan hidupnya; membedakan produk keuangan bank dan nonbank sebagai dasar dalam menggunakan produk dan layanan, risiko keuangan dan menyusun laporan keuangan pribadi; menjelaskan fungsi sosiologi sebagai ilmu yang secara kritis, analitis, kreatif, dan solutif mengkaji masyarakat; menelaah status dan peran individu dalam kelompok sosial dan memberikan contoh berbagai ragam gejala sosial yang ada di dalam masyarakat; menganalisis keragaman manusia dan budayanya sebagai bagian dari masyarakat multikultural; dan menelaah konsep dasar ilmu sejarah dan mengimplementasikan penelitian sejarah untuk merefleksikan keterhubungan antara masa lampau, masa kini, dan masa yang akan datang melalui berbagai peristiwa atau kejadian penting dalam lingkup lokal, nasional dan global mulai dari masa kerajaan Hindu-Buddha hingga masa kerajaan Islam. 2.2. Keterampilan Proses Mengamati fenomena kehidupan manusia dalam dimensi ruang dan waktu secara sistematis serta menemukan persamaan dan perbedaannya dan potensinya; membuat pertanyaan secara mandiri untuk menggali informasi tentang fenomena kehidupan manusia dalam dimensi ruang dan waktu secara sistematis; mengumpulkan informasi dari sumber primer dan/atau sekunder, melakukan observasi, dan mendokumentasikannya; menarik simpulan berdasarkan dari informasi yang diperoleh dari sumber primer dan/atau sekunder, hasil observasi dan hasil dokumentasi; mengomunikasikan hasil analisis informasi yang diperoleh dari sumber primer dan/atau sekunder, data hasil observasi, dan hasil dokumentasi dalam bentuk media digital dan/atau non digital; dan merefleksikan hasil analisis informasi yang diperoleh dari sumber primer dan/atau sekunder, hasil observasi, dan hasil dokumentasi serta menyusun rencana tindak lanjut.',
    F: 'Pada akhir fase F, murid memiliki kemampuan sebagai berikut. 1. Pemahaman Konsep Menganalisis keuntungan dari posisi strategis wilayah Indonesia dari sisi astronomis, geografis, geologis dan pemanfaatan sumber daya alam yang ada; memahami pola keanekaragaman hayati Indonesia dan dunia; memahami karakteristik geografi penduduk di wilayah Indonesia; memahami perubahan iklim, kebencanaan, dan lingkungan hidup sebagai bagian yang tak terpisahkan dari kondisi alam Indonesia; dan memahami kewilayahan dan pembangunan serta kerja sama antarnegara. 2. Keterampilan Proses Mengamati fenomena di Indonesia dan/atau dunia untuk memahami pola dan karakteristik, serta membuat pertanyaan ilmiah guna menggali informasi secara mendalam; mengumpulkan data melalui observasi langsung dan/atau kajian pustaka, mendokumentasikan data secara sistematis, menganalisis data dengan pendekatan ilmiah, dan menyimpulkan hasil analisis untuk menjawab pertanyaan; mengomunikasikan hasil analisis dalam berbagai media, seperti peta, grafik, tabel, infografis, dan aplikasi digital, serta merefleksi proses serta hasil yang diperoleh untuk menyempurnakan pemahaman dan merencanakan pengembangan lebih lanjut; dan membuat projek kolaboratif tentang fenomena geografi di Indonesia dan/atau dunia menggunakan teknologi geospasial.',
  },
  'Ekonomi': {
    E: 'Pada akhir Fase E, murid memiliki kemampuan sebagai berikut. 2.1. Pemahaman Konsep Menjelaskan konsep dasar geografi, fenomena geografi fisik melalui litosfer, atmosfer, dan hidrosfer sebagai ruang hidup, serta mengimplementasikan teknologi geospasial berupa peta, penginderaan jauh dan Sistem Informasi Geografis (SIG); menelaah hakikat ilmu ekonomi sebagai ilmu yang mempelajari upaya manusia dalam memenuhi kebutuhan hidupnya; membedakan produk keuangan bank dan nonbank sebagai dasar dalam menggunakan produk dan layanan, risiko keuangan dan menyusun laporan keuangan pribadi; menjelaskan fungsi sosiologi sebagai ilmu yang secara kritis, analitis, kreatif, dan solutif mengkaji masyarakat; menelaah status dan peran individu dalam kelompok sosial dan memberikan contoh berbagai ragam gejala sosial yang ada di dalam masyarakat; menganalisis keragaman manusia dan budayanya sebagai bagian dari masyarakat multikultural; dan menelaah konsep dasar ilmu sejarah dan mengimplementasikan penelitian sejarah untuk merefleksikan keterhubungan antara masa lampau, masa kini, dan masa yang akan datang melalui berbagai peristiwa atau kejadian penting dalam lingkup lokal, nasional dan global mulai dari masa kerajaan Hindu-Buddha hingga masa kerajaan Islam. 2.2. Keterampilan Proses Mengamati fenomena kehidupan manusia dalam dimensi ruang dan waktu secara sistematis serta menemukan persamaan dan perbedaannya dan potensinya; membuat pertanyaan secara mandiri untuk menggali informasi tentang fenomena kehidupan manusia dalam dimensi ruang dan waktu secara sistematis; mengumpulkan informasi dari sumber primer dan/atau sekunder, melakukan observasi, dan mendokumentasikannya; menarik simpulan berdasarkan dari informasi yang diperoleh dari sumber primer dan/atau sekunder, hasil observasi dan hasil dokumentasi; mengomunikasikan hasil analisis informasi yang diperoleh dari sumber primer dan/atau sekunder, data hasil observasi, dan hasil dokumentasi dalam bentuk media digital dan/atau non digital; dan merefleksikan hasil analisis informasi yang diperoleh dari sumber primer dan/atau sekunder, hasil observasi, dan hasil dokumentasi serta menyusun rencana tindak lanjut.',
    F: 'Pada akhir Fase F, murid memiliki kemampuan sebagai berikut. 1. Pemahaman Konsep Menjelaskan berbagai konsep dasar ekonomi; Mengidentifikasi berbagai permasalahan ekonomi dan keuangan, termasuk keterkaitan permasalahan ekonomi dengan literasi ekonomi dan keuangan digital yang terjadi di lingkungan sekitar, serta menganalisis dampak dari permasalahan ekonomi dan keuangan yang sedang terjadi berdasarkan konsep yang sudah dipelajari; memahami konsep-konsep pendapatan nasional dan pertumbuhan ekonomi serta kaitannya dengan kemiskinan, kesenjangan ekonomi, serta solusi untuk mengatasinya; memahami konsep ketenagakerjaan dan masalahnya serta solusi untuk mengatasinya; memahami konsep uang dan peredaran uang serta kaitannya dengan inflasi dan kebijakan moneter; memahami konsep akuntansi keuangan dasar dalam konteks menilai kondisi keuangan unit usaha (persamaan dasar akuntansi, siklus akuntansi dan laporan keuangan); dan memahami konsep kebijakan fiskal, fungsi anggaran negara dan daerah, dan perpajakan; konsep ekonomi internasional dan masalahnya. 2. Keterampilan Proses Mengamati kondisi dan masalah ekonomi di lingkungan sekitar, regional, atau nasional; mempertanyakan dan memprediksi faktor penyebab, kondisi, dan masalah ekonomi di lingkungan sekitar, regional, atau nasional; mengumpulkan informasi berkaitan dengan kondisi dan permasalahan ekonomi di lingkungan sekitar, regional, atau nasional; memvalidasi dan menganalisis informasi yang telah dikumpulkan terkait dengan faktor penyebab kondisi dan permasalahan ekonomi di lingkungan sekitar, regional, atau nasional; menarik kesimpulan terkait faktor penyebab dan memberikan solusi atas kondisi dan permasalahan ekonomi di lingkungan sekitar, regional, atau nasional; mengomunikasikan hasil pengamatan terkait penarikan kesimpulan atas kondisi dan permasalahan ekonomi serta solusi mengatasinya; merefleksikan solusi atas permasalahan ekonomi untuk kepentingan lingkungan sekitar; dan merencanakan projek lanjutan secara kolaboratif dalam rangka mengurangi permasalahan ekonomi di lingkungan sekitar.',
  },
  'Sosiologi': {
    E: 'Pada akhir Fase E, murid memiliki kemampuan sebagai berikut. 2.1. Pemahaman Konsep Menjelaskan konsep dasar geografi, fenomena geografi fisik melalui litosfer, atmosfer, dan hidrosfer sebagai ruang hidup, serta mengimplementasikan teknologi geospasial berupa peta, penginderaan jauh dan Sistem Informasi Geografis (SIG); menelaah hakikat ilmu ekonomi sebagai ilmu yang mempelajari upaya manusia dalam memenuhi kebutuhan hidupnya; membedakan produk keuangan bank dan nonbank sebagai dasar dalam menggunakan produk dan layanan, risiko keuangan dan menyusun laporan keuangan pribadi; menjelaskan fungsi sosiologi sebagai ilmu yang secara kritis, analitis, kreatif, dan solutif mengkaji masyarakat; menelaah status dan peran individu dalam kelompok sosial dan memberikan contoh berbagai ragam gejala sosial yang ada di dalam masyarakat; menganalisis keragaman manusia dan budayanya sebagai bagian dari masyarakat multikultural; dan menelaah konsep dasar ilmu sejarah dan mengimplementasikan penelitian sejarah untuk merefleksikan keterhubungan antara masa lampau, masa kini, dan masa yang akan datang melalui berbagai peristiwa atau kejadian penting dalam lingkup lokal, nasional dan global mulai dari masa kerajaan Hindu-Buddha hingga masa kerajaan Islam. 2.2. Keterampilan Proses Mengamati fenomena kehidupan manusia dalam dimensi ruang dan waktu secara sistematis serta menemukan persamaan dan perbedaannya dan potensinya; membuat pertanyaan secara mandiri untuk menggali informasi tentang fenomena kehidupan manusia dalam dimensi ruang dan waktu secara sistematis; mengumpulkan informasi dari sumber primer dan/atau sekunder, melakukan observasi, dan mendokumentasikannya; menarik simpulan berdasarkan dari informasi yang diperoleh dari sumber primer dan/atau sekunder, hasil observasi dan hasil dokumentasi; mengomunikasikan hasil analisis informasi yang diperoleh dari sumber primer dan/atau sekunder, data hasil observasi, dan hasil dokumentasi dalam bentuk media digital dan/atau non digital; dan merefleksikan hasil analisis informasi yang diperoleh dari sumber primer dan/atau sekunder, hasil observasi, dan hasil dokumentasi serta menyusun rencana tindak lanjut.',
    F: 'Pada akhir Fase F, murid memiliki kemampuan sebagai berikut. 1. Pemahaman Konsep Menguasai sejumlah kompetensi, yakni murid mampu berpikir kritis dan kreatif; melakukan kajian literasi atas fenomena Sosiologi, menganalisis, menyajikan, melaporkan dan mengomunikasikan hasil kajian; mampu menunjukkan sikap berkesadaran sebagai warga yang baik, dan menghasilkan projek inovatif atas fenomena Sosiologi dalam bentuk digital maupun nondigital. Kompetensi tersebut terbentuk setelah murid menganalisis berbagai permasalahan sosial, konflik, dan integrasi sosial yang terjadi di masyarakat; dan murid juga mampu menyusun pemecahan masalah sosial dalam perspektif pemberdayaan, menerapkan prinsip kesetaraan dalam perbedaan sosial yang digunakan untuk mewujudkan masyarakat multikultural, serta menganalisis hubungan perubahan sosial pada kelompok atau komunitas dan globalisasi. 2. Keterampilan Proses Mengamati, mendokumentasikan, mengumpulkan, mengolah, menyajikan, melaporkan, dan mengomunikasikan fenomena sosial di Indonesia dan/atau dunia baik dari realitas sosial maupun dari media digital sebagai respon atas perubahan yang disajikan secara logis dan sistematis dengan pendekatan pembelajaran mendalam; Atas pemahaman dan refleksi yang dilakukan, murid mampu merancang projek kolaboratif yang solutif atas masalah sosial, konflik sosial dan kekerasan akibat perbedaan, integrasi sosial, perubahan sosial budaya, dan hubungannya dengan globalisasi dalam pendekatan pemberdayaan; dan hasil kerja kolaboratif dalam mengkaji objek Sosiologi murid mampu melahirkan pengalaman bermakna dan berkesadaran kolektif dalam membangun masyarakat yang harmonis.',
  },
  'Seni Musik': {
    E: 'Pada akhir Fase E, murid memiliki kemampuan sebagai berikut: 5.1. Mengalami (Experiencing) Mengidentifikasi dan menjelaskan unsur-unsur musik berupa nada, irama, melodi, harmoni, timbre, tempo, dan dinamika menggunakan alat musik dengan teknologi yang sesuai dengan kondisi setempat, serta menganalisis musik dari berbagai genre, era, dan instrumen yang digunakan. 5.2. Merefleksikan (Reflecting) Menjelaskan hasil analisis kemampuan bermain musik dan karya musik diri sendiri atau orang lain, sesuai dengan teknik dan genre menggunakan istilah musik yang tepat 5.3. Berpikir dan Bekerja Artistik (Thinking and Working Artistically) Menjalani proses praktik musik dengan penuh kesadaran untuk perbaikan dan perkembangan keterampilan bermusik; menyajikan musik nusantara dengan penuh ekspresi; dan menyajikan karya-karya musik modern Indonesia dengan interpretasi dan ekspresi yang tepat, baik secara individu maupun berkelompok. 5.4. Menciptakan (Creating) Menciptakan, menyajikan dan mendokumentasikan karya musik kreasi sendiri untuk mengekspresikan pengalaman pribadi maupun persoalan di masyarakat. 5.5. Berdampak (Impacting) Menerapkan dampak positif dari kegiatan bermusik dalam perilaku di kehidupan sehari-hari.',
    F: 'Pada akhir Fase F, murid memiliki kemampuan sebagai berikut: 6.1. Mengalami (Experiencing) Menyimak dan mengeksplorasi unsur-unsur musik (nada, irama, melodi, harmoni, timbre, tempo, dan dinamika) menggunakan alat musik dengan teknologi yang sesuai dengan kondisi setempat; murid mampu mengevaluasi karya-karya musik secara musikal dan bertanggung jawab. 6.2. Merefleksikan (Reflecting) Menerapkan hasil evaluasi praktik bermain musik baik sendiri maupun kelompok. 6.3. Berpikir dan Bekerja Artistik (Thinking and Working Artistically) Menjalani dan mendokumentasikan kebiasaan bermusik secara mandiri atau berkolaborasi dengan baik dan cermat; murid mampu menunjukkan penguasaan unsur-unsur musik, pemahaman dan keterampilan bermusik, serta keberagaman konteks dalam praktik musik; murid mampu menyajikan ansambel musik remaja menggunakan karya musik mancanegara dengan teknologi yang sesuai kondisi setempat. 6.4. Menciptakan (Creating) Menciptakan, menyajikan dan mendokumentasikan karya kolaborasi dengan menerapkan manajemen pementasan. 6.5. Berdampak (Impacting) Menghayati kegiatan bermusik yang kolaboratif dan kompleks, memperluas pengalaman, meningkatkan keterampilan bermain musik, serta penerapannya dalam kehidupan sehari-hari.',
  },
  'Seni Rupa': {
    E: 'Pada akhir Fase E, murid memiliki kemampuan sebagai berikut. 5.1. Mengalami (Experiencing) Mengeksplorasi unsur rupa dan prinsip desain dalam benda-benda di sekitar/karya seni rupa. 5.2. Merefleksikan (Reflecting) Merefleksikan penggunaan unsur rupa, prinsip desain, dan fungsi dalam karya diri sendiri dan teman sekelas menggunakan kosa kata seni rupa yang sesuai. 5.3. Berpikir dan Bekerja Artistik (Thinking and Working Artistically) Mengeksplorasi alternatif/potensi alat dan bahan yang ada di lingkungan sekitar dan menghubungkan seni dengan kelompok atau bidang keilmuan lain dalam berkarya seni rupa. 5.4. Menciptakan (Making/Creating) Membuat karya seni rupa berdasarkan pengalaman dan/atau hasil pengamatan terhadap lingkungan sekitar, dengan mempertimbangkan fungsi, menggunakan gaya atau teknik yang dipilih. 5.5. Berdampak (Impacting) Menghasilkan karya seni rupa untuk mengajak orang lain, merespon pengalaman sehari-hari, dan mengekspresikan perasaan atau minat.',
    F: 'Pada akhir Fase F, murid memiliki kemampuan sebagai berikut. 6.1. Mengalami (Experiencing) Mengeksplorasi penggunaan unsur rupa dan prinsip desain dalam benda-benda di sekitar/karya seni rupa. 6.2. Merefleksikan (Reflecting) Merefleksikan penggunaan unsur rupa, prinsip desain, dan fungsi dalam karya diri sendiri dan teman sekelas menggunakan kosa kata seni rupa yang sesuai. 6.3. Berpikir dan Bekerja Artistik (Thinking and Working Artistically) Menganalisis potensi alat dan bahan yang ada di lingkungan sekitar dan keterhubungan seni rupa dengan kelompok atau bidang keilmuan lain dalam berkarya. 6.4. Menciptakan (Making/Creating) Membuat karya seni rupa berdasarkan pengalaman dan/atau hasil pengamatan terhadap lingkungan sekitar, dengan mempertimbangkan fungsi, menggunakan gaya atau teknik yang dikuasai. 6.5. Berdampak (Impacting) Menghasilkan karya seni rupa untuk mengajak orang lain, merespon pengalaman sehari-hari, mengekspresikan perasaan, minat, dan/atau isu sosial dalam masyarakat.',
  },
  'Prakarya': {
    E: 'Pada akhir Fase E, murid memiliki kemampuan sebagai berikut. 2.1. Eksplorasi dan Observasi Menganalisis keragaman teknik budi daya tanaman, jamur, ternak, atau ikan yang bernilai ekonomis. 2.2. Desain/Perencanaan Menyusun rencana kegiatan budi daya dan kelayakannya berdasarkan analisis kebutuhan pasar dan/atau potensi sumber daya yang tersedia. 2.3. Produksi Melakukan kegiatan budi daya berbasis nilai ekonomi produk/ kebutuhan pasar dan/atau sumber daya yang tersedia dan pengemasan yang menarik. 2.4. Evaluasi dan Refleksi Mengevaluasi dan merefleksi proses serta produk budi daya bernilai ekonomis yang dihasilkan.',
    F: 'Pada akhir Fase F, murid memiliki kemampuan sebagai berikut. 1. Observasi dan Eksplorasi Menganalisis peluang usaha produk kerajinan berdasarkan potensi internal dan eksternal. 2. Desain/ Perencanaan Menyusun perencanaan produk kerajinan dan strategi pemasarannya dalam bentuk proposal usaha. 3. Produksi Membuat produk kerajinan dan pengemasannya, serta melakukan pemasaran produk sesuai dengan proposal usaha. 4. Refleksi dan Evaluasi Mengevaluasi produk kerajinan serta merefleksikan proses perencanaan, produksi, dan pemasaran dalam kegiatan wirausaha.',
  },
  'PJOK': {
    E: 'Pada akhir Fase E, murid memiliki kemampuan sebagai berikut. 5.1. Terampil Bergerak Menerapkan keterampilan gerak spesifik di dalam berbagai situasi gerak yang menantang; mengembangkan strategi gerak untuk mendapatkan keberhasilan capaian keterampilan gerak melintasi berbagai situasi gerak yang menantang. 5.2. Belajar Melalui Gerak Merefleksikan transfer strategi gerak yang telah dikuasai dalam situasi gerak yang berbeda; memperagakan fair play dan mengevaluasi pengaruh perilaku etis terhadap capaian aktivitas jasmani bagi individu dan kelompok; serta menerapkan strategi pengambilan keputusan dalam kerja tim yang mempertunjukkan keterampilan kepemimpinan dan kolaborasi. 5.3. Bergaya Hidup Aktif Berpartisipasi dalam aktivitas kebugaran dan menginvestigasi dampak partisipasi yang teratur terhadap kesehatan; merancang strategi peningkatan aktivitas kebugaran untuk kesehatan. 5.4. Memilih Hidup yang Menyehatkan Mengevaluasi risiko kesehatan akibat gaya hidup dan tindakan pencegahan melalui aktivitas jasmani serta mempromosikannya menggunakan berbagai media; mengevaluasi pola makan sehat berdasarkan analisis kandungan gizi sesuai kebutuhan aktivitas jasmani. murid mempraktikkan pertolongan pertama.',
    F: 'Pada akhir Fase F, murid memiliki kemampuan sebagai berikut. 6.1. Terampil Bergerak Mengevaluasi keterampilan gerak spesifik di dalam berbagai situasi gerak yang menantang untuk meningkatkan kinerja gerak; mengevaluasi strategi gerak untuk mendapatkan keberhasilan capaian keterampilan gerak melintasi berbagai situasi gerak yang menantang 6.2. Belajar Melalui Gerak Mengevaluasi strategi gerak yang telah dikuasai dalam situasi gerak baru yang menantang; mengevaluasi fair play dan merefleksikan pengaruh perilaku etis terhadap capaian aktivitas jasmani bagi individu dan kelompok; dan mengevaluasi strategi pengambilan keputusan dalam kerja tim yang mempertunjukkan keterampilan kepemimpinan dan kolaborasi. 6.3. Bergaya Hidup Aktif Berpartisipasi dalam aktivitas kebugaran dan mengevaluasi dampak partisipasi yang teratur terhadap kesehatan; mengevaluasi efektivitas strategi peningkatan aktivitas kebugaran untuk kesehatan. 6.4. Memilih Hidup yang Menyehatkan Mengadvokasi gaya hidup aktif dan sehat melalui aktivitas jasmani menggunakan berbagai media; mengadvokasi pola makan sehat dan bergizi seimbang kepada orang lain sesuai kebutuhan aktivitas jasmaninya; dan mempraktikkan tindakan penyelamatan hidup sesuai prosedur operasional standar (POS).',
  },
  'Koding dan Kecerdasan Artifisial': {
    E: 'Pada akhir Fase E, murid memiliki kemampuan sebagai berikut. 3.1. Berpikir Komputasional Menerapkan berpikir komputasional untuk memecahkan permasalahan sehari-hari yang kompleks. 3.2. Literasi Digital Menerapkan produksi dan diseminasi konten digital dalam bentuk sajian multimedia. 3.3. Algoritma Pemrograman Membandingkan beberapa algoritma dan menerapkan algoritma pemrograman untuk menghasilkan aplikasi. 3.4. Analisis Data Memahami konsep dasar basis data dan menerapkan pengolahan data pada basis data. 3.5. Literasi dan Etika Kecerdasan Artifisial Memahami bagaimana KA mengenali pola citra dan suara, dan memahami profesi di bidang KA; memahami bahwa manusia harus memikul tanggung jawab etika dan hukum atas penggunaan KA sehingga pada kondisi tertentu pengambilan keputusan tidak sepenuhnya diserahkan pada KA. 3.6. Pemanfaatan dan Pengembangan Kecerdasan Artifisial Menerapkan prompt engineering pada KA generatif, mengevaluasi konten berbasis KA, dan memahami AI system design melalui proses design thinking.',
    F: 'Pada akhir Fase E, murid memiliki kemampuan sebagai berikut. 4.1. Berpikir Komputasional Menerapkan berpikir komputasional untuk memecahkan permasalahan kompleks di kehidupan masyarakat dan melakukan prediksi. 4.2. Literasi Digital Menerapkan produksi dan diseminasi konten digital tingkat lanjut untuk mendukung pengembangan aplikasi dan KA. 4.3. Algoritma Pemrograman Memahami algoritma dan menerapkan pemrograman berorientasi objek, menerapkan engineering process, dan mengembangkan aplikasi untuk perangkat IoT atau aplikasi kompleks lainnya 4.4. Analisis Data Memahami data encoding, menerapkan basis data dalam pengembangan aplikasi, dan memahami mahadata. 4.5. Literasi dan Etika Kecerdasan Artifisial Memahami dampak KA terhadap ketenagakerjaan dan bidang lainnya. memahami bahwa pengembang KA harus bertanggung jawab dan mematuhi prinsip human-centered dan etika yang ada. 4.6. Pemanfaatan dan Pengembangan Kecerdasan Artifisial Memahami dasar-dasar algoritma Machine Learning, dasar-dasar Natural Language Processing, mengembangkan model KA sederhana, mengembangkan aplikasi dengan menggunakan model KA yang sudah ada, dan menyelesaikan permasalahan sederhana dalam kehidupan sehari-hari dengan menggunakan KA.KEPALA BADAN TTD. TONI TOHARUDIN Salinan sesuai dengan aslinya, NIP 197004011995121001 Kepala Bagian Keuangan dan Umum, ELLIS DARMAYANTI NIP 198002062010122002 SALINAN LAMPIRAN III KEPUTUSAN KEPALA BADAN STANDAR, KURIKULUM, DAN ASESMEN PENDIDIKAN KEMENTERIAN PENDIDIKAN DASAR DAN MENENGAH NOMOR 046/H/KR/2025 TENTANG',
  },
};

// Pemetaan strategi layanan resmi per nomor butir AKPD (1-50), dari dokumen AKPD asli.
// K = Bimbingan Klasikal (ditangani terpisah di menu Bimbingan Klasikal)
// BK = Bimbingan Kelompok, KI = Konseling Individu
const STRATEGI_PER_NOMOR = ['K','K','BK','KI','K','K','K','K','K','K','K','K','KI','BK','KI','KI','KI','KI','KI','KI','K','K','K','K','K','K','K','K','KI','BK','KI','K','K','K','KI','KI','KI','KI','KI','K','KI','BK','KI','KI','KI','KI','KI','KI','KI','K'];
const LABEL_STRATEGI = { 'BK': 'Bimbingan Kelompok', 'KI': 'Konseling Individu' };

// =====================================================
// ENTRY POINT
// =====================================================
function doGet(e) {
  // Pengaman: jika dijalankan manual dari editor (tombol Run), e bernilai undefined.
  // doGet hanya menerima e yang valid saat dipanggil lewat URL web (browser atau JSONP).
  if (!e || !e.parameter) {
    return ContentService.createTextOutput('doGet harus diakses lewat URL web (setelah deploy), bukan tombol Run di editor.');
  }

  const action = e.parameter.action;
  const callback = e.parameter.callback;

  if (!action || !callback) {
    return ContentService.createTextOutput('Portal SMA backend aktif. Gunakan parameter action & callback.');
  }

  let result;
  try {
    result = routeAction(action, e.parameter);
  } catch (err) {
    result = { success: false, error: err.message };
  }
  cadanganHarianJikaPerlu_();

  const jsonp = callback + '(' + JSON.stringify(result) + ')';
  return ContentService.createTextOutput(jsonp).setMimeType(ContentService.MimeType.JAVASCRIPT);
}

// =====================================================
// CADANGAN OTOMATIS — salinan spreadsheet maksimal 1x per 24 jam, disimpan di folder Drive
// "Cadangan Portal SMA" (14 salinan terakhir). Dijalankan lewat permintaan masuk, tanpa trigger.
// =====================================================
const CADANGAN_MAKS = 14;
function cadanganHarianJikaPerlu_() {
  try {
    const props = PropertiesService.getScriptProperties();
    const terakhir = parseInt(props.getProperty('CADANGAN_TERAKHIR') || '0', 10);
    if (Date.now() - terakhir < 24 * 3600 * 1000) return;
    props.setProperty('CADANGAN_TERAKHIR', String(Date.now())); // tandai dulu agar tidak dobel
    buatCadangan_();
  } catch (err) { /* cadangan tidak boleh mengganggu portal */ }
}
function buatCadangan_() {
  const NAMA_FOLDER = 'Cadangan Portal SMA';
  const it = DriveApp.getFoldersByName(NAMA_FOLDER);
  const folder = it.hasNext() ? it.next() : DriveApp.createFolder(NAMA_FOLDER);
  const stempel = Utilities.formatDate(new Date(), 'Asia/Jayapura', 'yyyy-MM-dd HH.mm');
  DriveApp.getFileById(SPREADSHEET_ID).makeCopy('Cadangan DATABASE PORTAL SMA ' + stempel, folder);
  const files = [];
  const fi = folder.getFiles();
  while (fi.hasNext()) { const f = fi.next(); files.push({ f: f, t: f.getDateCreated().getTime() }); }
  files.sort(function(a, b) { return b.t - a.t; });
  files.slice(CADANGAN_MAKS).forEach(function(x) { x.f.setTrashed(true); });
  return stempel;
}

// =====================================================
// ROUTER — tambahkan case baru di sini sesuai menu tiap role
// =====================================================
function routeAction(action, params) {
  switch (action) {
    // --- AUTH (semua role) ---
    case 'login': return login(params.username, params.password);
    case 'admin_legerNilai': return adminLegerNilai(params);
    case 'admin_nilaiSimpan': return adminNilaiSimpan(params);
    case 'admin_nilaiHapus': return adminNilaiHapus(params);
    case 'admin_cadanganSekarang': return { success: true, message: 'Cadangan dibuat: ' + buatCadangan_() };
    case 'siswa_profil': return siswaProfil(params.refID);

    // --- ADMIN ---
    case 'kelolaAkun_list': return kelolaAkunList();
    case 'kelolaAkun_save': return kelolaAkunSave(params);
    case 'siswa_list': return siswaList(params.kelas);
    case 'siswa_save': return siswaSave(params);
    case 'siswa_biodata_save': return siswaBiodataSave(params);
    case 'jadwal_list': return jadwalList();
    case 'guru_list': return guruList();
    case 'lampiran_v_guru_wali': return lampiranVGuruWaliSiswa();
    case 'jadwal_save': return jadwalSave(params);
    case 'pengaturan_list': return pengaturanList();
    case 'pengaturan_save': return pengaturanSave(params);
    case 'semesterAktif_get': return semesterAktifGet();
    case 'pengumuman_list': return pengumumanList(params.role);
    case 'pengumuman_listSemua': return pengumumanListSemua();
    case 'pengumuman_save': return pengumumanSimpan(params);
    case 'pengumuman_hapus': return pengumumanHapus(params.id);
    case 'statistik_dashboard': return statistikDashboard();
    case 'suratOtomatis_generate': return suratOtomatisGenerate(params);

    // --- GURU ---
    case 'absensi_input': return absensiInput(params);
    case 'absensi_input_bulk': return absensiInputBulk(params);
    case 'absensi_rekap': return absensiRekap(params);
    case 'nilai_input': return nilaiInput(params);
    case 'nilai_input_bulk': return nilaiInputBulk(params);
    case 'nilai_rekap': return nilaiRekap(params);
    case 'jadwal_mengajar': return jadwalMengajar(params.nip);
    case 'rpp_generate': return rppGenerate(params);
    case 'rpp_generate_dokumen': return generateDocRPP(params);
    case 'rpp_list': return rppList(params.nip);
    case 'cp_ambil': return cpAmbil(params.mapel, params.fase);
    case 'kalenderEfektif_list': return kalenderEfektifList(params.tahunAjaran);
    case 'prota_list': return protaList(params);
    case 'prota_simpan': return protaSimpan(params);
    case 'prota_hapus': return protaHapus(params.id);
    case 'prosem_list': return prosemList(params.protaId);
    case 'prosem_simpan': return prosemSimpan(params);
    case 'prosemGrid_get': return prosemGrid(params);
    case 'perangkatAjar_list': return perangkatAjarList(params);
    case 'perangkatAjar_simpan': return perangkatAjarSimpan(params);
    case 'perangkatAjar_hapus': return perangkatAjarHapus(params.id);
    case 'catatanWaliKelas_list': return catatanWaliKelasList(params);
    case 'catatanWaliKelas_simpan': return catatanWaliKelasSimpan(params);
    case 'capaianTP_list': return capaianTPList(params);
    case 'rapor_siswa': return raporSiswa(params);
    case 'cuti_ajukan': return cutiAjukan(params);
    case 'cuti_list': return cutiList(params.nip);
    case 'presensiDiri_input': return presensiDiriInput(params);
    case 'presensiDiri_rekap': return presensiDiriRekap(params.nip);
    case 'presensiGuru_tendikCatat': return presensiGuruTendikCatat(params);
    case 'presensiGuru_semua': return presensiGuruSemua(params);
    case 'siswaAsuh_list': return siswaAsuhList(params.nip);
    case 'catatanPerkembangan_save': return catatanPerkembanganSave(params);
    case 'catatanPerkembangan_list': return catatanPerkembanganList(params.nisn);
    case 'jurnal_save': return jurnalSave(params);
    case 'jurnal_list': return jurnalList(params.nip);
    case 'materi_save': return materiSave(params);
    case 'materi_list': return materiList(params.nip);

    // --- BK ---
    case 'konseling_list': return konselingList({ parameter: params });
    case 'konseling_simpan': return konselingSimpan({ parameter: params });
    case 'konseling_hapus': return konselingHapus({ parameter: params });
    case 'rujukan_list': return rujukanList({ parameter: params });
    case 'rujukan_simpan': return rujukanSimpan({ parameter: params });
    case 'rujukan_hapus': return rujukanHapus({ parameter: params });
    case 'jadwalbk_list': return jadwalBKList({ parameter: params });
    case 'jadwalbk_simpan': return jadwalSimpan({ parameter: params });
    case 'jadwalbk_hapus': return jadwalHapus({ parameter: params });
    case 'akpd_list': return akpdList({ parameter: params });
    case 'akpd_simpan': return akpdSimpan({ parameter: params });
    case 'akpd_hapus': return akpdHapus({ parameter: params });
    case 'presensi_rekap_bk': return presensiRekapBK({ parameter: params });
    case 'surat_panggilan_list': return suratPanggilanList({ parameter: params });
    case 'surat_panggilan_simpan': return suratPanggilanSimpan({ parameter: params });
    case 'surat_panggilan_hapus': return suratPanggilanHapus({ parameter: params });
    case 'homevisit_list': return homevisitList({ parameter: params });
    case 'homevisit_simpan': return homevisitSimpan({ parameter: params });
    case 'homevisit_hapus': return homevisitHapus({ parameter: params });
    case 'siswabinaan_list': return siswaBinaanList({ parameter: params });
    case 'klasikal_list': return klasikalList({ parameter: params });
    case 'klasikal_simpan': return klasikalSimpan({ parameter: params });
    case 'klasikal_hapus': return klasikalHapus({ parameter: params });
    case 'klasikal_generate_x': return klasikalGenerateX({ parameter: params });
    case 'klasikal_topik_belum_terpakai': return klasikalTopikBelumTerpakai({ parameter: params });
    case 'klasikal_generate_xi_xii': return klasikalGenerateXIXII({ parameter: params });
    case 'jadwalbk_generate': return jadwalBKGenerate({ parameter: params });
    case 'klasikal_hapus_kelas': return klasikalHapusKelas({ parameter: params });
    case 'jadwalbk_hapus_generate': return jadwalBKHapusHasilGenerate({ parameter: params });
    case 'programbk_list': return programbkList({ parameter: params });
    case 'programbk_simpan': return programbkSimpan({ parameter: params });
    case 'programbk_hapus': return programbkHapus({ parameter: params });
    case 'pelanggaran_list': return pelanggaranList({ parameter: params });
    case 'pelanggaran_simpan': return pelanggaranSimpan({ parameter: params });
    case 'pelanggaran_hapus': return pelanggaranHapus({ parameter: params });
    case 'poin_list': return poinList({ parameter: params });
    case 'poin_rekap': return poinRekap({ parameter: params });
    case 'poin_simpan': return poinSimpan({ parameter: params });
    case 'poin_hapus': return poinHapus({ parameter: params });
    case 'psikotes_list': return psikotesList({ parameter: params });
    case 'psikotes_simpan': return psikotesSimpan({ parameter: params });
    case 'psikotes_hapus': return psikotesHapus({ parameter: params });
    case 'laporan_bk': return laporanBK({ parameter: params });

    // --- TENDIK (TU & Perpustakaan) ---
    case 'suratTU_save': return suratTUSave(params);
    case 'suratTU_list': return suratTUList(params.jenis);
    case 'buku_list': return bukuList();
    case 'buku_save': return bukuSave(params);
    case 'peminjaman_pinjam': return peminjamanPinjam(params);
    case 'peminjaman_kembalikan': return peminjamanKembalikan(params.id);
    case 'inventaris_list': return inventarisList();
    case 'agendasurat_list': return agendaSuratList({parameter: params});
    case 'agendasurat_simpan': return agendaSuratSimpan({parameter: params});
    case 'agendasurat_hapus': return agendaSuratHapus({parameter: params});
    case 'arsipsurat_list': return arsipSuratList({parameter: params});
    case 'arsipsurat_simpan': return arsipSuratSimpan({parameter: params});
    case 'arsipsurat_hapus': return arsipSuratHapus({parameter: params});
    case 'suratketsiswa_list': return suratKetSiswaList({parameter: params});
    case 'suratketsiswa_simpan': return suratKetSiswaSimpan({parameter: params});
    case 'suratketsiswa_hapus': return suratKetSiswaHapus({parameter: params});
    case 'presensistaf_list': return presensiStafList({parameter: params});
    case 'presensistaf_simpan': return presensiStafSimpan({parameter: params});
    case 'presensistaf_hapus': return presensiStafHapus({parameter: params});
    case 'inventaris_list': return inventarisList({parameter: params});
    case 'inventaris_simpan': return inventarisSimpan({parameter: params});
    case 'inventaris_hapus': return inventarisHapus({parameter: params});
    case 'bukutamu_list': return bukuTamuList({parameter: params});
    case 'bukutamu_simpan': return bukuTamuSimpan({parameter: params});
    case 'bukutamu_hapus': return bukuTamuHapus({parameter: params});
    case 'sksuratkeputusan_list': return skSuratKeputusanList({parameter: params});
    case 'sksuratkeputusan_simpan': return skSuratKeputusanSimpan({parameter: params});
    case 'sksuratkeputusan_hapus': return skSuratKeputusanHapus({parameter: params});
    case 'mutasisiswa_list': return mutasiSiswaList({parameter: params});
    case 'mutasisiswa_simpan': return mutasiSiswaSimpan({parameter: params});
    case 'mutasisiswa_hapus': return mutasiSiswaHapus({parameter: params});
    case 'legalisirdokumen_list': return legalisirDokumenList({parameter: params});
    case 'legalisirdokumen_simpan': return legalisirDokumenSimpan({parameter: params});
    case 'legalisirdokumen_hapus': return legalisirDokumenHapus({parameter: params});
    case 'kepegawaianringkas_list': return kepegawaianRingkasList({parameter: params});
    case 'kepegawaianringkas_simpan': return kepegawaianRingkasSimpan({parameter: params});
    case 'kepegawaianringkas_hapus': return kepegawaianRingkasHapus({parameter: params});
    case 'agendakegiatan_list': return agendaKegiatanList({parameter: params});
    case 'agendakegiatan_simpan': return agendaKegiatanSimpan({parameter: params});
    case 'agendakegiatan_hapus': return agendaKegiatanHapus({parameter: params});
    case 'pengajuanatk_list': return pengajuanAtkList({parameter: params});
    case 'pengajuanatk_simpan': return pengajuanAtkSimpan({parameter: params});
    case 'pengajuanatk_hapus': return pengajuanAtkHapus({parameter: params});
    case 'bukuperpus_list': return bukuPerpusList({parameter: params});
    case 'bukuperpus_simpan': return bukuPerpusSimpan({parameter: params});
    case 'bukuperpus_hapus': return bukuPerpusHapus({parameter: params});
    case 'peminjaman_list': return peminjamanList({parameter: params});
    case 'peminjaman_simpan': return peminjamanSimpan({parameter: params});
    case 'peminjaman_kembalikan': return peminjamanKembalikan({parameter: params});
    case 'peminjaman_hapus': return peminjamanHapus({parameter: params});
    case 'kunjunganperpus_list': return kunjunganPerpusList({parameter: params});
    case 'kunjunganperpus_simpan': return kunjunganPerpusSimpan({parameter: params});
    case 'kunjunganperpus_hapus': return kunjunganPerpusHapus({parameter: params});
    case 'laporanperpus_ringkasan': return laporanPerpusRingkasan({parameter: params});
    case 'usulanbuku_list': return usulanBukuList({parameter: params});
    case 'usulanbuku_simpan': return usulanBukuSimpan({parameter: params});
    case 'usulanbuku_hapus': return usulanBukuHapus({parameter: params});
    case 'bukurusak_list': return bukuRusakList({parameter: params});
    case 'bukurusak_simpan': return bukuRusakSimpan({parameter: params});
    case 'bukurusak_hapus': return bukuRusakHapus({parameter: params});
    case 'kategoribuku_list': return kategoriBukuList({parameter: params});
    case 'statistikminatbaca_ringkasan': return statistikMinatBacaRingkasan({parameter: params});
    case 'surat_nomor_otomatis': return suratNomorOtomatis({parameter: params});
    case 'surat_preview_sks': return suratPreviewSKS({parameter: params});
    case 'surat_generate_sks': return suratGenerateSKS({parameter: params});
    case 'surat_preview_sps': return suratPreviewSPS({parameter: params});
    case 'surat_generate_sps': return suratGenerateSPS({parameter: params});
    case 'siswa_cari_surat': return siswaCariUntukSurat({parameter: params});
    case 'surat_preview_lainnya': return suratPreviewLainnya({parameter: params});
    case 'surat_generate_lainnya': return suratGenerateLainnya({parameter: params});
    case 'surat_preview_su': return suratPreviewSU({parameter: params});
    case 'surat_generate_su': return suratGenerateSU({parameter: params});
    case 'surat_preview_panggilan_ortu': return suratPreviewPanggilanOrtu({parameter: params});
    case 'surat_generate_panggilan_ortu': return suratGeneratePanggilanOrtu({parameter: params});
    case 'surat_preview_se': return suratPreviewSE({parameter: params});
    case 'surat_generate_se': return suratGenerateSE({parameter: params});
    case 'surat_preview_sk_st': return suratPreviewSKST({parameter: params});
    case 'surat_generate_sk_st': return suratGenerateSKST({parameter: params});
    case 'surat_preview_sk_pembagian_tugas': return suratPreviewSKPembagianTugas({parameter: params});
    case 'surat_generate_sk_pembagian_tugas': return suratGenerateSKPembagianTugas({parameter: params});


    // --- SISWA (read-only sebagian besar) ---
    case 'siswa_nilai': return nilaiByNISN(params.nisn);
    case 'siswa_absensi': return absensiByNISN(params.nisn);
    case 'siswa_jadwal': return jadwalByKelas(params.kelas);
    case 'akun_ubahPassword': return akunUbahPassword(params);
    case 'poin_siswaByNISN': return poinSiswaByNISN(params.nisn);
    case 'pengajuanIzin_simpan': return pengajuanIzinSimpan(params);
    case 'apel_daftarKelas': return apelDaftarKelas();
    case 'piket_hariIni': return piketHariIni();
    case 'piket_semua': return piketSemua();
    case 'apel_ceklisHariIni': return apelCeklisHariIni({ parameter: params });
    case 'apel_simpanPagi': return apelSimpanPagi(params);
    case 'apel_simpanIstirahat': return apelSimpanIstirahat(params);
    case 'pengajuanIzin_listSiswa': return pengajuanIzinListSiswa(params.nisn);

    // --- ORANG TUA (read-only, difilter via OrtuSiswa) ---
    case 'ortu_anak': return anakByUsername(params.username);
    case 'ortu_nilaiAnak': return nilaiByNISN(params.nisn);
    case 'ortu_absensiAnak': return absensiByNISN(params.nisn);

    // --- BERSAMA ---
    case 'kalender_list': return kalenderList();
    case 'angketSesi_list': return angketSesiList(params);
    case 'angketSesi_simpan': return angketSesiSimpan(params);
    case 'angketSesi_tutup': return angketSesiTutup(params.id);
    case 'angketButirSoal': return angketButirSoal(params);
    case 'angketRespon_simpan': return angketResponSimpan(params);
    case 'angketSudahIsi': return angketSudahIsi(params.sesiId, params.nisn);
    case 'angketRekap_sesi': return angketRekapSesi(params.sesiId);

    default: return { success: false, error: 'Action tidak dikenal: ' + action };
  }
}

// =====================================================
// SETUP AWAL — jalankan SEKALI dari editor untuk membuat
// semua 19 tab + header secara otomatis. Setelah itu bisa
// dihapus atau dibiarkan (tidak akan menghapus data lama;
// tab yang sudah ada akan dilewati, bukan ditimpa).
// =====================================================
function setupSemuaSheet() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const skema = {
    'Akun': ['Username', 'PasswordHash', 'Role', 'NamaLengkap', 'RefID', 'StatusAktif'],
    'OrtuSiswa': ['UsernameOrtu', 'NISNAnak'],
    'Siswa': ['NISN', 'Nama', 'Kelas', 'JenisKelamin', 'TahunMasuk', 'TempatLahir', 'TanggalLahir', 'NamaOrangTuaWali',
      'NIS', 'Agama', 'AsalSekolah', 'Alamat', 'NamaAyah', 'PekerjaanAyah', 'NamaIbu', 'PekerjaanIbu', 'NamaWali', 'PekerjaanWali'],
    'Guru': ['NIP', 'Nama', 'MataPelajaran', 'JenisTugas', 'KelasWali', 'HariPiket'],
    'Nilai': ['NISN', 'Mapel', 'Semester', 'TahunAjaran', 'TP1', 'TP2', 'TP3', 'TP4', 'TP5', 'SLM1', 'SLM2', 'SLM3', 'SLM4', 'SLM5', 'STS', 'SAS', 'NilaiAkhir', 'DiinputOleh',
      'TP1_2', 'TP1_3', 'TP2_2', 'TP2_3', 'TP3_2', 'TP3_3', 'TP4_2', 'TP4_3', 'TP5_2', 'TP5_3'],
    'Absensi': ['NISN', 'Tanggal', 'Mapel', 'Status', 'DiinputOleh'],
    'Jadwal': ['Kelas', 'Hari', 'JamKe', 'Mapel', 'NIPGuru'],
    'KalenderEfektif': ['TahunAjaran', 'Semester', 'Bulan', 'MingguEfektif', 'HariEfektif'],
    'Prota': ['ID', 'NIPGuru', 'Mapel', 'Kelas', 'TahunAjaran', 'NoUrut', 'MateriPokok', 'AlokasiJP', 'Keterangan'],
    'Prosem': ['ID', 'ProtaID', 'Semester', 'Bulan', 'JPRencana', 'Keterangan'],
    'PerangkatAjar': ['ID', 'NIPGuru', 'Mapel', 'Kelas', 'TahunAjaran', 'Semester', 'Elemen', 'CP', 'ATP', 'KKTP', 'TP', 'Pertemuan', 'KKTPAngka'],
    'CatatanWaliKelas': ['ID', 'NISN', 'Kelas', 'Semester', 'TahunAjaran', 'Catatan', 'NIPGuru', 'Ekstrakurikuler', 'MapelPilihan'],
    'Pengumuman': ['ID', 'Judul', 'Isi', 'Tanggal', 'DibuatOleh', 'TargetRole', 'BerlakuSampai'],
    'Surat': ['ID', 'Jenis', 'DataJSON', 'TanggalBuat', 'DibuatOleh'],
    'Konseling': ['ID', 'NISN', 'TanggalSesi', 'Catatan', 'NIPGuruBK', 'Kategori'],
    'Angket': ['NISN', 'JenisAngket', 'JawabanJSON', 'TanggalIsi'],
    'RPP': ['ID', 'NIPGuru', 'Mapel', 'Kelas', 'Semester', 'AlokasiWaktu', 'ModelPembelajaran', 'Topik',
      'Tujuan', 'IdentifikasiPD', 'Materi', 'LintasDisiplin', 'Lingkungan', 'Kemitraan', 'PraktikPedagogis', 'PemanfaatanDigital',
      'LangkahAwal', 'LangkahMemahami', 'LangkahMengaplikasi', 'LangkahMerefleksi', 'LangkahPenutup',
      'AsesmenAwal', 'AsesmenProses', 'AsesmenAkhir', 'DimensiProfilLulusan', 'TanggalBuat'],
    'Cuti': ['NIP', 'TanggalMulai', 'TanggalSelesai', 'Alasan', 'Status'],
    'PresensiGuru': ['NIP', 'Tanggal', 'Status', 'DicatatOleh', 'Lat', 'Lng', 'JarakMeter'],
    'GuruWaliSiswa': ['NIPGuru', 'NISN'],
    'CatatanPerkembangan': ['ID', 'NISN', 'NIPGuru', 'Tanggal', 'Catatan'],
    'JurnalMengajar': ['ID', 'NIPGuru', 'Tanggal', 'Kelas', 'Mapel', 'JamKe', 'Materi', 'Kegiatan', 'SiswaTidakHadir', 'Catatan'],
    'BankMateri': ['ID', 'NIPGuru', 'Mapel', 'Kelas', 'Judul', 'Link', 'Tanggal'],
    'SuratTU': ['ID', 'Nomor', 'Perihal', 'Tanggal', 'Jenis', 'PengirimTujuan'],
    'Buku': ['IDBuku', 'Judul', 'Pengarang', 'Kategori', 'Stok'],
    'Peminjaman': ['ID', 'IDBuku', 'Peminjam', 'TanggalPinjam', 'TanggalKembali', 'Status'],
    'Inventaris': ['ID', 'NamaBarang', 'Kategori', 'Jumlah', 'Kondisi'],
    'Kalender': ['Tanggal', 'Keterangan', 'Jenis'],
    'Pengaturan': ['Key', 'Value']
  };

  Object.keys(skema).forEach(namaSheet => {
    let sheet = ss.getSheetByName(namaSheet);
    if (!sheet) {
      sheet = ss.insertSheet(namaSheet);
      sheet.appendRow(skema[namaSheet]);
      sheet.getRange(1, 1, 1, skema[namaSheet].length).setFontWeight('bold');
      sheet.setFrozenRows(1);
      Logger.log('Dibuat: ' + namaSheet);
    } else {
      Logger.log('Dilewati (sudah ada): ' + namaSheet);
    }
  });

  // Hapus sheet default "Sheet1" jika masih kosong dan belum dipakai
  const default1 = ss.getSheetByName('Sheet1');
  if (default1 && default1.getLastRow() === 0 && ss.getSheets().length > 1) {
    ss.deleteSheet(default1);
  }

  Logger.log('Setup selesai. Total sheet: ' + ss.getSheets().length);
}

function setupSheetBK() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID); // pastikan pakai variabel SPREADSHEET_ID yang sudah ada

  const sheetsBK = {
    'CatatanKonseling': ['ID','NISN','NamaSiswa','Kelas','TanggalKonseling','JenisKonseling','KategoriMasalah','UraianMasalah','TindakLanjut','Status','GuruBK','Lampiran','TanggalInput'],
    'RujukanKasus': ['ID','NISN','NamaSiswa','Kelas','TanggalRujukan','AsalRujukan','DirujukKe','AlasanRujukan','StatusRujukan','HasilRujukan','GuruBK','TanggalInput'],
    'JadwalBK': ['ID','NISN','NamaSiswa','Kelas','TanggalJadwal','JamJadwal','JenisLayanan','Tempat','Status','Keterangan','GuruBK','RefCatatanID'],
    'AngketAKPD': ['ID','NISN','NamaSiswa','Kelas','TanggalIsi','JenisAngket','JawabanJSON','Catatan'],
    'SuratPanggilan': ['ID','NISN','NamaSiswa','Kelas','NamaOrangTua','TanggalPanggilan','JamPanggilan','Perihal','PerihalLainnya','GuruBK','Status','Keterangan','TanggalInput'],
    'HomeVisit': ['ID','NISN','NamaSiswa','Kelas','TanggalKunjungan','AlamatDikunjungi','TujuanKunjungan','HasilKunjungan','YangDitemui','GuruBK','TanggalInput'],
    'BimbinganKlasikal': ['ID','TanggalLayanan','Kelas','JamKe','Topik','TujuanLayanan','MetodeLayanan','HasilEvaluasi','GuruBK','TanggalInput'],
    'ProgramBK': ['ID','TahunAjaran','Semester','BidangLayanan','JenisLayanan','Tujuan','SasaranKelas','WaktuPelaksanaan','Keterangan','GuruBK'],
    'KasusPelanggaran': ['ID','NISN','NamaSiswa','Kelas','TanggalKejadian','JenisPelanggaran','KategoriPelanggaran','Kronologi','TindakanDiberikan','Saksi','GuruBK','Status','TanggalInput'],
    'PoinSiswa': ['ID','NISN','NamaSiswa','Kelas','Tanggal','Jenis','Keterangan','Poin','RefKasusID','GuruBK'],
    'TesPsikotes': ['ID','NISN','NamaSiswa','Kelas','TanggalTes','JenisTes','Penyelenggara','HasilRingkas','FileHasil','Catatan','GuruBK','TanggalInput']
  };

  Object.keys(sheetsBK).forEach(function(nama) {
    let sheet = ss.getSheetByName(nama);
    if (!sheet) {
      sheet = ss.insertSheet(nama);
      sheet.appendRow(sheetsBK[nama]);
      sheet.setFrozenRows(1);
    }
  });

  Logger.log('Setup sheet BK selesai: ' + Object.keys(sheetsBK).join(', '));
}


function getSheet(namaSheet) {
  return SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(namaSheet);
}

function sheetToObjects(namaSheet) {
  const sheet = getSheet(namaSheet);
  const data = sheet.getDataRange().getValues();
  const headers = data.shift();
  return data.map(row => {
    const obj = {};
    headers.forEach((h, i) => obj[h] = row[i]);
    return obj;
  });
}

/**
 * Simpan (buat baru atau perbarui) satu baris berdasarkan kolom kunci.
 * Kalau nilai kunci sudah ada, baris itu di-update; kalau belum, baris baru ditambahkan.
 * dataObj hanya perlu berisi kolom yang ingin diisi/diubah.
 */
function upsertByColumn(namaSheet, kolomKunci, nilaiKunci, dataObj) {
  const sheet = getSheet(namaSheet);
  const data = sheet.getDataRange().getValues();
  const headers = data[0];
  const colIndex = headers.indexOf(kolomKunci);

  for (let i = 1; i < data.length; i++) {
    if (String(data[i][colIndex]) === String(nilaiKunci)) {
      headers.forEach((h, idx) => {
        if (dataObj.hasOwnProperty(h)) {
          sheet.getRange(i + 1, idx + 1).setValue(dataObj[h]);
        }
      });
      return { updated: true };
    }
  }

  const newRow = headers.map(h => dataObj.hasOwnProperty(h) ? dataObj[h] : '');
  sheet.appendRow(newRow);
  return { updated: false };
}

// =====================================================
// BANTUAN — jalankan manual dari editor untuk dapat hash
// password sebelum diisi ke sheet Akun kolom PasswordHash.
// Ganti isi 'PASSWORD_DI_SINI' lalu Run, lihat hasilnya di
// menu Executions / Log (Ctrl+Enter di editor).
// =====================================================
function buatHashUntukTest() {
  const password = 'PASSWORD_DI_SINI';
  const hash = hashPassword(password);
  Logger.log('Password: ' + password);
  Logger.log('Hash: ' + hash);
  return hash;
}


function hashPassword(plain) {
  const bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, plain);
  return bytes.map(b => (b < 0 ? b + 256 : b).toString(16).padStart(2, '0')).join('');
}

function siswaProfil(refID) {
  const siswa = sheetToObjects('Siswa').find(s => s.NISN === refID);
  if (!siswa) return { success: false, error: 'Data siswa tidak ditemukan' };
  return {
    success: true,
    nisn: siswa.NISN,
    nama: siswa.Nama,
    kelas: siswa.Kelas,
    jenisKelamin: siswa.JenisKelamin,
    tahunMasuk: siswa.TahunMasuk || '',
    tempatLahir: siswa.TempatLahir || '',
    tanggalLahir: siswa.TanggalLahir || '',
    namaOrangTuaWali: siswa.NamaOrangTuaWali || ''
  };
}

/**
 * Ganti password akun sendiri. Wajib cocokkan password lama dulu.
 * params: username, passwordLama, passwordBaru
 */
function akunUbahPassword(params) {
  if (!params.username || !params.passwordLama || !params.passwordBaru) {
    return { success: false, error: 'Data tidak lengkap' };
  }
  const sheet = getSheet('Akun');
  const data = sheet.getDataRange().getValues();
  const headers = data[0];
  const idxUsername = headers.indexOf('Username');
  const idxHash = headers.indexOf('PasswordHash');
  for (let i = 1; i < data.length; i++) {
    if (data[i][idxUsername] === params.username) {
      if (data[i][idxHash] !== hashPassword(params.passwordLama)) {
        return { success: false, error: 'Password lama salah' };
      }
      sheet.getRange(i + 1, idxHash + 1).setValue(hashPassword(params.passwordBaru));
      return { success: true, message: 'Password berhasil diubah' };
    }
  }
  return { success: false, error: 'Akun tidak ditemukan' };
}

/**
 * Rekap poin pelanggaran/reward satu siswa (read-only, dipakai Portal Siswa).
 */
function poinSiswaByNISN(nisn) {
  const data = sheetToObjects('PoinSiswa').filter(p => p.NISN === nisn);
  data.sort((a, b) => new Date(b.Tanggal) - new Date(a.Tanggal));
  const total = data.reduce((sum, p) => sum + (Number(p.Poin) || 0), 0);
  return { success: true, data, total };
}

/**
 * Pengajuan izin/sakit oleh siswa sendiri. Status awal selalu "Menunggu".
 * params: nisn, namaSiswa, kelas, tanggalMulai, tanggalSelesai, jenis, keterangan
 */
function pengajuanIzinSimpan(params) {
  if (!params.nisn || !params.tanggalMulai || !params.tanggalSelesai || !params.jenis) {
    return { success: false, error: 'Data pengajuan tidak lengkap' };
  }
  setupSheetPengajuanIzin();
  const sheet = getSheet('PengajuanIzin');
  const id = 'IZN' + new Date().getTime();
  sheet.appendRow([
    id, params.nisn, params.namaSiswa || '', params.kelas || '',
    params.tanggalMulai, params.tanggalSelesai, params.jenis,
    params.keterangan || '', 'Menunggu', new Date()
  ]);
  return { success: true, message: 'Pengajuan berhasil dikirim', id: id };
}

/**
 * Daftar pengajuan izin/sakit milik satu siswa (read-only, Portal Siswa).
 */
function pengajuanIzinListSiswa(nisn) {
  if (!getSheet('PengajuanIzin')) return { success: true, data: [] };
  const data = sheetToObjects('PengajuanIzin').filter(p => p.NISN === nisn);
  data.sort((a, b) => new Date(b.TanggalPengajuan) - new Date(a.TanggalPengajuan));
  return { success: true, data };
}

function setupSheetPengajuanIzin() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName('PengajuanIzin');
  if (!sheet) {
    sheet = ss.insertSheet('PengajuanIzin');
    sheet.appendRow(['ID','NISN','NamaSiswa','Kelas','TanggalMulai','TanggalSelesai','Jenis','Keterangan','Status','TanggalPengajuan']);
    sheet.setFrozenRows(1);
  }
  Logger.log('Setup sheet PengajuanIzin selesai.');
}

// ===================== ABSENSI APEL (ceklis kehadiran harian, khusus Wali Kelas) =====================
// Pola: 2 tahap ceklis per hari — Apel Pagi (datang) dan ceklis setelah istirahat (final).
// Siswa yang dicentang pagi tapi tidak dicentang lagi setelah istirahat otomatis dianggap Bolos.
// Siswa dengan PengajuanIzin yang mencakup tanggal tsb otomatis berstatus Izin/Sakit (tidak perlu dicentang).

function setupSheetAbsensiApel() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName('AbsensiApel');
  if (!sheet) {
    sheet = ss.insertSheet('AbsensiApel');
    sheet.appendRow(['ID', 'NISN', 'NamaSiswa', 'Kelas', 'Tanggal', 'StatusPagi', 'StatusIstirahat', 'StatusAkhir', 'Keterangan', 'DiinputOleh', 'TanggalInput']);
    sheet.setFrozenRows(1);
  }
  Logger.log('Setup sheet AbsensiApel selesai.');
}

/**
 * Jadwal Piket, disimpan di kolom HariPiket pada sheet Guru (bukan sheet terpisah).
 * Hanya info tampilan, tidak mengunci akses menu manapun.
 */
const HARI_INDO = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
function piketHariIni() {
  const hari = HARI_INDO[new Date().getDay()];
  const guru = sheetToObjects('Guru').filter(function(g) { return (g.HariPiket || '') === hari; }).map(function(g) { return g.Nama; });
  return { success: true, hari: hari, guru: guru };
}
function piketSemua() {
  const semua = sheetToObjects('Guru').filter(function(g) { return g.HariPiket; });
  const peta = {};
  HARI_INDO.forEach(function(h) { peta[h] = []; });
  semua.forEach(function(g) { if (peta[g.HariPiket]) peta[g.HariPiket].push(g.Nama); });
  return { success: true, data: peta };
}

/**
 * Daftar semua kelas yang punya siswa, untuk dipilih Guru Piket saat mengisi Absensi Apel.
 * Menu ini terbuka untuk semua Guru (tidak dibatasi Wali Kelas), karena yang mengisi
 * adalah Guru Piket hari itu dan perlu mengecek semua kelas, sama seperti pola di Portal SMP.
 */
function apelDaftarKelas() {
  const set = {};
  sheetToObjects('Siswa').forEach(function(s) { if (s.Kelas) set[s.Kelas] = true; });
  const daftar = Object.keys(set).sort();
  return { success: true, data: daftar };
}

/**
 * Peta NISN -> info izin/sakit aktif pada tanggal tertentu, diambil dari PengajuanIzin
 * (tidak digate oleh Status "Menunggu"/"Disetujui" karena saat ini belum ada alur approval terpisah —
 * pengajuan yang sudah masuk langsung dianggap berlaku untuk tanggal yang diajukan).
 */
function apelPetaIzinAktif(kelas, tanggal) {
  const peta = {};
  if (!getSheet('PengajuanIzin')) return peta;
  const tgl = new Date(tanggal);
  sheetToObjects('PengajuanIzin').forEach(function(p) {
    if (p.Kelas !== kelas) return;
    const mulai = new Date(p.TanggalMulai);
    const selesai = new Date(p.TanggalSelesai);
    if (tgl >= mulai && tgl <= selesai) {
      peta[p.NISN] = { jenis: p.Jenis, keterangan: p.Keterangan || '' };
    }
  });
  return peta;
}

/**
 * Status ceklis hari ini untuk satu kelas — dipakai untuk menampilkan daftar siswa
 * sebelum maupun sesudah ceklis dilakukan (merge data AbsensiApel + PengajuanIzin).
 */
function apelCeklisHariIni(e) {
  const kelas = e.parameter.kelas;
  const tanggal = e.parameter.tanggal;
  if (!kelas || !tanggal) return { success: false, error: 'Kelas/tanggal tidak lengkap' };

  const siswaKelas = sheetToObjects('Siswa').filter(function(s) { return s.Kelas === kelas; })
    .sort(function(a, b) { return (a.Nama || '').localeCompare(b.Nama || ''); });

  const petaIzin = apelPetaIzinAktif(kelas, tanggal);
  const baris = getSheet('AbsensiApel') ? sheetToObjects('AbsensiApel').filter(function(r) {
    return r.Kelas === kelas && String(r.Tanggal).slice(0, 10) === String(tanggal).slice(0, 10);
  }) : [];
  const petaBaris = {};
  baris.forEach(function(r) { petaBaris[r.NISN] = r; });

  const data = siswaKelas.map(function(s) {
    const izin = petaIzin[s.NISN];
    const row = petaBaris[s.NISN];
    if (izin) {
      return { nisn: s.NISN, nama: s.Nama, statusPagi: izin.jenis, statusIstirahat: izin.jenis, statusAkhir: izin.jenis, keterangan: izin.keterangan, sumber: 'PengajuanIzin' };
    }
    if (row) {
      return { nisn: s.NISN, nama: s.Nama, statusPagi: row.StatusPagi || '-', statusIstirahat: row.StatusIstirahat || '-', statusAkhir: row.StatusAkhir || '-', keterangan: row.Keterangan || '', sumber: 'AbsensiApel' };
    }
    return { nisn: s.NISN, nama: s.Nama, statusPagi: '-', statusIstirahat: '-', statusAkhir: '-', keterangan: '', sumber: '' };
  });

  return { success: true, data: data };
}

/**
 * Simpan ceklis Apel Pagi. params.hadirNISN = JSON array string NISN yang hadir pagi ini.
 * Siswa di kelas yang tidak masuk daftar hadir dan tidak punya izin aktif -> langsung Alpa (final).
 * Siswa yang hadir -> StatusAkhir masih '-' (menunggu ceklis setelah istirahat).
 */
function apelSimpanPagi(params) {
  const kelas = params.kelas;
  const tanggal = params.tanggal;
  if (!kelas || !tanggal) return { success: false, error: 'Kelas/tanggal tidak lengkap' };
  let hadirNISN = [];
  try { hadirNISN = JSON.parse(params.hadirNISN || '[]'); } catch (e) { hadirNISN = []; }

  setupSheetAbsensiApel();
  const sheet = getSheet('AbsensiApel');
  const data = sheet.getDataRange().getValues();
  const petaIzin = apelPetaIzinAktif(kelas, tanggal);
  const siswaKelas = sheetToObjects('Siswa').filter(function(s) { return s.Kelas === kelas; });

  siswaKelas.forEach(function(s) {
    if (petaIzin[s.NISN]) return; // tidak perlu baris AbsensiApel, status diambil langsung dari PengajuanIzin

    let statusPagi, statusAkhir;
    if (hadirNISN.indexOf(s.NISN) !== -1) {
      statusPagi = 'Hadir';
      statusAkhir = '-';
    } else {
      statusPagi = 'Alpa';
      statusAkhir = 'Alpa';
    }

    let ditemukan = false;
    for (let i = 1; i < data.length; i++) {
      if (String(data[i][1]) === String(s.NISN) && String(data[i][4]).slice(0, 10) === String(tanggal).slice(0, 10)) {
        sheet.getRange(i + 1, 6, 1, 3).setValues([[statusPagi, '-', statusAkhir]]); // F:StatusPagi G:StatusIstirahat H:StatusAkhir
        ditemukan = true;
        break;
      }
    }
    if (!ditemukan) {
      const id = 'APL' + new Date().getTime() + Math.floor(Math.random() * 1000);
      sheet.appendRow([id, s.NISN, s.Nama, kelas, tanggal, statusPagi, '-', statusAkhir, '', params.diinputOleh || '', new Date()]);
    }
  });

  return { success: true, message: 'Ceklis Apel Pagi tersimpan' };
}

/**
 * Simpan ceklis setelah istirahat (final). params.hadirNISN = NISN yang masih hadir.
 * Siswa yang Alpa sejak pagi dilewati (sudah final). Siswa hadir pagi tapi tidak ada di daftar ini -> Bolos.
 */
function apelSimpanIstirahat(params) {
  const kelas = params.kelas;
  const tanggal = params.tanggal;
  if (!kelas || !tanggal) return { success: false, error: 'Kelas/tanggal tidak lengkap' };
  let hadirNISN = [];
  try { hadirNISN = JSON.parse(params.hadirNISN || '[]'); } catch (e) { hadirNISN = []; }

  setupSheetAbsensiApel();
  const sheet = getSheet('AbsensiApel');
  const data = sheet.getDataRange().getValues();

  for (let i = 1; i < data.length; i++) {
    if (data[i][3] !== kelas || String(data[i][4]).slice(0, 10) !== String(tanggal).slice(0, 10)) continue;
    const nisn = data[i][1];
    const statusPagi = data[i][5];
    if (statusPagi !== 'Hadir') continue; // sudah Alpa sejak pagi, tidak diubah

    const statusIstirahat = hadirNISN.indexOf(nisn) !== -1 ? 'Hadir' : 'Bolos';
    const statusAkhir = statusIstirahat === 'Hadir' ? 'Hadir' : 'Bolos';
    sheet.getRange(i + 1, 7, 1, 2).setValues([[statusIstirahat, statusAkhir]]); // G:StatusIstirahat H:StatusAkhir
  }

  return { success: true, message: 'Ceklis setelah istirahat tersimpan' };
}

function login(username, password) {
  const akun = sheetToObjects('Akun').find(a => a.Username === username);
  if (!akun) return { success: false, error: 'Akun tidak ditemukan' };
  if (akun.PasswordHash !== hashPassword(password)) return { success: false, error: 'Password salah' };
  if (akun.StatusAktif !== true && akun.StatusAktif !== 'TRUE') return { success: false, error: 'Akun nonaktif' };

  return {
    success: true,
    role: akun.Role,
    namaLengkap: akun.NamaLengkap,
    refID: akun.RefID
  };
}

// =====================================================
// TAHUN AJARAN / SEMESTER AKTIF — terpusat, sama seperti portal SMP
// =====================================================
/**
 * Semester & Tahun Ajaran aktif saat ini. Default OTOMATIS berdasarkan tanggal kalender:
 * Juli-Desember = Semester 1 (Ganjil), Tahun Ajaran tahunIni/tahunIni+1.
 * Januari-Juni = Semester 2 (Genap), Tahun Ajaran (tahunIni-1)/tahunIni.
 * Admin bisa override ke MANUAL lewat menu Pengaturan (key Pengaturan: TahunAjaranMode = "manual",
 * TahunAjaranManual = cth. "2026/2027", SemesterManual = "1" atau "2").
 * Return: { tahun: "2026/2027", semester: "1", mode: "otomatis" | "manual" }
 */
function getSemesterTahunAktif() {
  const pengaturan = sheetToObjects('Pengaturan');
  const cari = (key) => { const p = pengaturan.find(x => x.Key === key); return p ? String(p.Value).trim() : ''; };
  const mode = cari('TahunAjaranMode').toLowerCase();

  if (mode === 'manual') {
    const tahunManual = cari('TahunAjaranManual');
    const semesterManual = normSemesterNilai_(cari('SemesterManual')) || '1';
    if (tahunManual) return { tahun: tahunManual, semester: semesterManual, mode: 'manual' };
    // Kalau mode manual tapi belum diisi, jatuh ke otomatis supaya tidak mengembalikan kosong.
  }

  const sekarang = new Date();
  const bulan = sekarang.getMonth() + 1; // 1-12
  const tahunIni = sekarang.getFullYear();
  if (bulan >= 7) {
    return { tahun: tahunIni + '/' + (tahunIni + 1), semester: '1', mode: 'otomatis' };
  }
  return { tahun: (tahunIni - 1) + '/' + tahunIni, semester: '2', mode: 'otomatis' };
}

/** Dipanggil frontend (semua portal) untuk ambil & tampilkan Tahun Ajaran/Semester aktif saat ini. */
function semesterAktifGet() {
  return { success: true, data: getSemesterTahunAktif() };
}

// =====================================================
// STUB FUNGSI PER MENU
// Rangka kosong dulu — diisi bertahap per role, satu per satu,
// supaya mudah ditest dan tidak numpuk debugging di akhir.
// =====================================================

// --- ADMIN ---
function kelolaAkunList() { return { success: true, data: sheetToObjects('Akun') }; }
/**
 * Simpan akun baru atau perbarui akun yang sudah ada (berdasarkan Username).
 * Password wajib diisi (akan di-hash otomatis) — form frontend selalu minta password.
 */
function kelolaAkunSave(params) {
  if (!params.username || !params.role || !params.namaLengkap || !params.password) {
    return { success: false, error: 'Data akun tidak lengkap (username, role, nama, password wajib diisi)' };
  }
  const dataObj = {
    Username: params.username,
    PasswordHash: hashPassword(params.password),
    Role: params.role,
    NamaLengkap: params.namaLengkap,
    RefID: params.refID || '',
    StatusAktif: true
  };
  const hasil = upsertByColumn('Akun', 'Username', params.username, dataObj);
  return { success: true, message: hasil.updated ? 'Akun diperbarui' : 'Akun baru dibuat' };
}

// --- KESISWAAN ---
function siswaList(kelas) {
  let data = sheetToObjects('Siswa');
  if (kelas) data = data.filter(s => String(s.Kelas) === String(kelas));
  return { success: true, data };
}
function siswaSave(params) {
  if (!params.nisn || !params.nama || !params.kelas) {
    return { success: false, error: 'NISN, Nama, dan Kelas wajib diisi' };
  }
  const dataObj = {
    NISN: params.nisn, Nama: params.nama, Kelas: params.kelas,
    JenisKelamin: params.jenisKelamin || '', TahunMasuk: params.tahunMasuk || ''
  };
  const hasil = upsertByColumn('Siswa', 'NISN', params.nisn, dataObj);
  return { success: true, message: hasil.updated ? 'Data siswa diperbarui' : 'Siswa baru ditambahkan' };
}

/** Biodata lengkap siswa untuk keperluan rapor (dipakai di popup Data Siswa Admin). */
function siswaBiodataSave(params) {
  if (!params.nisn) {
    return { success: false, error: 'NISN wajib diisi' };
  }
  const dataObj = {
    TempatLahir: params.tempatLahir || '', TanggalLahir: params.tanggalLahir || '',
    NIS: params.nis || '', Agama: params.agama || '', AsalSekolah: params.asalSekolah || '',
    Alamat: params.alamat || '',
    NamaAyah: params.namaAyah || '', PekerjaanAyah: params.pekerjaanAyah || '',
    NamaIbu: params.namaIbu || '', PekerjaanIbu: params.pekerjaanIbu || '',
    NamaWali: params.namaWali || '', PekerjaanWali: params.pekerjaanWali || ''
  };
  const hasil = upsertByColumn('Siswa', 'NISN', params.nisn, dataObj);
  if (!hasil.updated) {
    return { success: false, error: 'Siswa dengan NISN ini tidak ditemukan. Tambahkan dulu lewat form Data Siswa biasa.' };
  }
  return { success: true, message: 'Biodata siswa tersimpan' };
}

// --- JADWAL PELAJARAN (kelola oleh Admin) ---
function jadwalList() {
  return { success: true, data: sheetToObjects('Jadwal') };
}
function guruList() {
  const data = sheetToObjects('Guru').map(function(g) {
    return { NIP: g.NIP, Nama: g.Nama, MataPelajaran: g.MataPelajaran, KelasWali: g.KelasWali || '' };
  });
  return { success: true, data: data };
}

/** Lampiran V SK Pembagian Tugas: tiap Guru Wali/Pembimbing BK + daftar siswa binaannya (dari GuruWaliSiswa). */
function lampiranVGuruWaliSiswa() {
  const guru = sheetToObjects('Guru');
  const siswa = sheetToObjects('Siswa');
  const relasi = sheetToObjects('GuruWaliSiswa');
  const perGuru = {};
  relasi.forEach(function(r) {
    const nip = String(r.NIPGuru);
    if (!perGuru[nip]) perGuru[nip] = [];
    const s = siswa.find(function(x) { return String(x.NISN) === String(r.NISN); });
    perGuru[nip].push({ nisn: r.NISN, nama: s ? s.Nama : '(tidak ditemukan: ' + r.NISN + ')', kelas: s ? s.Kelas : '' });
  });
  const data = Object.keys(perGuru).map(function(nip) {
    const g = guru.find(function(x) { return String(x.NIP) === nip; });
    return { nip: nip, namaGuru: g ? g.Nama : nip, siswa: perGuru[nip] };
  });
  data.sort(function(a, b) { return a.namaGuru.localeCompare(b.namaGuru); });
  return { success: true, data: data };
}
function jadwalSave(params) {
  if (!params.kelas || !params.hari || !params.jamKe || !params.mapel || !params.nipGuru) {
    return { success: false, error: 'Data jadwal tidak lengkap' };
  }
  const sheet = getSheet('Jadwal');
  sheet.appendRow([params.kelas, params.hari, params.jamKe, params.mapel, params.nipGuru]);
  return { success: true, message: 'Jadwal tersimpan' };
}

// --- PENGATURAN (key-value) ---
function pengaturanList() {
  return { success: true, data: sheetToObjects('Pengaturan') };
}
function pengaturanSave(params) {
  if (!params.key) {
    return { success: false, error: 'Key tidak boleh kosong' };
  }
  const dataObj = { Key: params.key, Value: params.value || '' };
  const hasil = upsertByColumn('Pengaturan', 'Key', params.key, dataObj);
  return { success: true, message: 'Pengaturan tersimpan' };
}
/**
 * Ringkasan statistik untuk Beranda Admin: total kelas, siswa, guru & staf,
 * dan jumlah pengumuman aktif (7 hari terakhir).
 */
function statistikDashboard() {
  const siswa = sheetToObjects('Siswa');
  const guru = sheetToObjects('Guru');
  const pengumuman = sheetToObjects('Pengumuman');

  const totalKelas = [...new Set(siswa.map(s => s.Kelas).filter(k => k))].length;
  const totalSiswa = siswa.length;
  const totalGuruStaf = guru.length;

  const seminggu = new Date();
  seminggu.setDate(seminggu.getDate() - 7);
  const pengumumanAktif = pengumuman.filter(p => new Date(p.Tanggal) >= seminggu).length;

  return {
    success: true,
    data: { totalKelas, totalSiswa, totalGuruStaf, pengumumanAktif }
  };
}

// ===== PENGUMUMAN (dibuat Admin, ditarget ke peran tertentu) =====
function pengumumanMasihBerlaku(p) {
  if (!p.BerlakuSampai) return true; // tanpa batas waktu = selalu tampil
  const batas = new Date(p.BerlakuSampai);
  batas.setHours(23, 59, 59, 999); // tetap tampil penuh sampai akhir hari tanggal batas
  return new Date() <= batas;
}
function pengumumanList(role) {
  let data = sheetToObjects('Pengumuman');
  if (role && role !== 'Admin') {
    data = data.filter(pengumumanMasihBerlaku); // Admin tetap lihat yang sudah lewat, untuk kelola/hapus
    data = data.filter(function(p) {
      const target = (p.TargetRole || '').toString();
      if (target === 'Semua') return true;
      return target.split(',').map(function(s) { return s.trim(); }).indexOf(role) !== -1;
    });
  }
  data.sort(function(a, b) { return new Date(b.Tanggal) - new Date(a.Tanggal); });
  return { success: true, data: data.slice(0, 5) };
}

function pengumumanListSemua() {
  // Versi tanpa batas 5 — dipakai di tabel "Daftar Pengumuman" Admin supaya semua histori kelihatan
  // (termasuk yang sudah kedaluwarsa, ditandai lewat field StatusTampil)
  let data = sheetToObjects('Pengumuman');
  data.forEach(function(p) { p.StatusTampil = pengumumanMasihBerlaku(p) ? 'Aktif' : 'Sudah Lewat'; });
  data.sort(function(a, b) { return new Date(b.Tanggal) - new Date(a.Tanggal); });
  return { success: true, data: data };
}

function pengumumanSimpan(params) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName('Pengumuman');
  if (!sheet) {
    sheet = ss.insertSheet('Pengumuman');
    sheet.appendRow(['ID', 'Judul', 'Isi', 'Tanggal', 'DibuatOleh', 'TargetRole', 'BerlakuSampai']);
    sheet.setFrozenRows(1);
  }
  const id = 'PGM' + new Date().getTime();
  const tanggal = new Date();
  sheet.appendRow([id, params.judul, params.isi, tanggal, params.dibuatOleh || '', params.targetRole || 'Semua', params.berlakuSampai || '']);
  return { success: true, message: 'Pengumuman berhasil diterbitkan', id: id };
}

function pengumumanHapus(id) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('Pengumuman');
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] == id) {
      sheet.deleteRow(i + 1);
      return { success: true, message: 'Pengumuman berhasil dihapus' };
    }
  }
  return { success: false, message: 'Data tidak ditemukan' };
}

// ===== SESI ANGKET (dibuat BK, punya waktu mulai & batas waktu) =====
function angketSesiList(params) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName('AngketSesi');
  if (!sheet) return { success: true, data: [] };
  const data = sheet.getDataRange().getValues();
  const header = data[0];
  let rows = data.slice(1).map(function(r) {
    let obj = {}; header.forEach(function(h, i) { obj[h] = r[i]; }); return obj;
  });
  if (params.kelas) {
    rows = rows.filter(function(r) { return r.SasaranKelas == params.kelas || r.SasaranKelas == 'Semua'; });
  }
  rows.sort(function(a, b) { return new Date(b.TanggalMulai) - new Date(a.TanggalMulai); });
  return { success: true, data: rows };
}

function angketSesiSimpan(params) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName('AngketSesi');
  if (!sheet) {
    sheet = ss.insertSheet('AngketSesi');
    sheet.appendRow(['ID','Judul','JenisAngket','SasaranKelas','TanggalMulai','BatasWaktu','Status','DibuatOleh']);
    sheet.setFrozenRows(1);
  }
  const id = 'SES' + new Date().getTime();
  sheet.appendRow([id, params.judul, params.jenisAngket || 'AKPD', params.sasaranKelas, params.tanggalMulai, params.batasWaktu, 'Aktif', params.dibuatOleh]);
  return { success: true, message: 'Sesi angket berhasil dibuat', id: id };
}

function angketSesiTutup(id) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('AngketSesi');
  const data = sheet.getDataRange().getValues();
  const idxStatus = data[0].indexOf('Status');
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] == id) {
      sheet.getRange(i + 1, idxStatus + 1).setValue('Ditutup');
      return { success: true, message: 'Sesi angket ditutup' };
    }
  }
  return { success: false, message: 'Sesi tidak ditemukan' };
}

function angketButirSoal(params) {
  const jenis = (params && params.jenisAngket) || 'AKPD';
  const namaSheet = jenis === 'Minat Bakat' ? 'SoalMinatBakat' : 'SoalAKPD';
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(namaSheet);
  if (!sheet) return { success: true, data: [] };

  const data = sheet.getDataRange().getValues();
  const header = data[0];
  let rows = data.slice(1).map(function(r) {
    let obj = {}; header.forEach(function(h, i) { obj[h] = r[i]; }); return obj;
  });

  // Kelas di sheet soal ditulis angka (10/11/12), sasaran sesi bisa ditulis romawi (X/XI/XII) — samakan dulu
  const KELAS_ROMAWI = { '10': 'X', '11': 'XI', '12': 'XII' };
  if (params && params.kelas) {
    rows = rows.filter(function(r) {
      return String(r.kelas) == String(params.kelas) || KELAS_ROMAWI[String(r.kelas)] == params.kelas;
    });
  }

  // Samakan nama kolom pengelompokan: bidang (AKPD) atau kategori (Minat Bakat) -> "kelompok"
  rows = rows.map(function(r) { r.kelompok = r.bidang || r.kategori; return r; });
  rows.sort(function(a, b) { return a.no - b.no; });

  return { success: true, data: rows };
}

// ===== HITUNG HASIL MINAT BAKAT (dipanggil dari angketResponSimpan) =====
function hitungHasilMinatBakat(jawaban) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const soalData = ss.getSheetByName('SoalMinatBakat').getDataRange().getValues();
  const soalHeader = soalData[0];
  const idxId = soalHeader.indexOf('id');
  const idxKategori = soalHeader.indexOf('kategori');

  const skorKategori = {};
  for (let i = 1; i < soalData.length; i++) {
    const kategori = soalData[i][idxKategori];
    if (!skorKategori.hasOwnProperty(kategori)) skorKategori[kategori] = 0;
    if (jawaban[soalData[i][idxId]] === true) skorKategori[kategori]++;
  }

  const skorMaks = Math.max.apply(null, Object.values(skorKategori));
  const kategoriDominan = Object.keys(skorKategori).filter(function(k) { return skorKategori[k] === skorMaks; });

  const DESKRIPSI = {
    'Linguistik': 'kekuatan di bidang bahasa, membaca, menulis, dan komunikasi verbal',
    'Logis-Matematis': 'kekuatan di bidang berpikir logis, menghitung, dan memecahkan masalah secara sistematis',
    'Naturalis': 'kepekaan yang baik terhadap alam, tumbuhan, hewan, dan lingkungan sekitar',
    'Visual-Spasial': 'kekuatan dalam membayangkan bentuk, ruang, warna, dan desain visual',
    'Kinestetik': 'kekuatan di bidang gerak tubuh, koordinasi, dan aktivitas fisik',
    'Musikal': 'kepekaan yang baik terhadap nada, irama, dan musik',
    'Interpersonal': 'kekuatan dalam bergaul, bekerja sama, dan memahami orang lain',
    'Intrapersonal': 'kesadaran diri yang baik serta kemampuan mengelola emosi dan motivasi diri sendiri'
  };

  const refData = ss.getSheetByName('RefEkstrakurikuler').getDataRange().getValues();
  const refHeader = refData[0];
  const idxRefKategori = refHeader.indexOf('kategori_kecerdasan');
  const idxRefNama = refHeader.indexOf('nama');
  const idxRefStatus = refHeader.indexOf('status');
  const prioritas = { 'rutin': 1, 'per-event': 2, 'segera-aktif': 3, 'belum-ada': 4 };

  const teksPerKategori = kategoriDominan.map(function(kategori) {
    let opsi = [];
    for (let i = 1; i < refData.length; i++) {
      if (refData[i][idxRefKategori] === kategori) {
        opsi.push({ nama: refData[i][idxRefNama], status: refData[i][idxRefStatus] });
      }
    }
    opsi.sort(function(a, b) { return prioritas[a.status] - prioritas[b.status]; });

    const deskripsi = DESKRIPSI[kategori] || '';
    if (!opsi.length) {
      return 'Kecerdasan dominanmu: ' + kategori + '. Kamu punya ' + deskripsi + '.';
    }

    const statusTerbaik = opsi[0].status;
    const namaKegiatan = opsi.filter(function(o) { return o.status === statusTerbaik; })
      .map(function(o) { return o.nama; }).join(' / ');

    let lanjutan;
    if (statusTerbaik === 'rutin') {
      lanjutan = 'Cocok banget dikembangkan lewat ' + namaKegiatan + ' yang rutin latihan di sekolah — yuk gabung!';
    } else if (statusTerbaik === 'per-event') {
      lanjutan = 'Saat ini wadah pengembangannya masih aktif di momen tertentu lewat ' + namaKegiatan + ' — ikuti terus informasinya.';
    } else if (statusTerbaik === 'segera-aktif') {
      lanjutan = 'Wadahnya lewat ' + namaKegiatan + ' yang akan segera aktif di sekolah — siap-siap ikut ya!';
    } else {
      lanjutan = 'Idealnya bidang ini dikembangkan lewat ' + namaKegiatan + ', namun sekolah belum punya wadah khusus. Kamu tetap bisa mengembangkannya sendiri atau minta bimbingan ke guru BK.';
    }

    return 'Kecerdasan dominanmu: ' + kategori + '. Kamu punya ' + deskripsi + '. ' + lanjutan;
  });

  return { kategoriDominan: kategoriDominan, teks: teksPerKategori.join('\n\n') };
}

// ===== RESPON SISWA =====
function angketResponSimpan(params) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName('AngketRespon');
  if (!sheet) {
    sheet = ss.insertSheet('AngketRespon');
    sheet.appendRow(['ID','SesiID','NISN','NamaSiswa','Kelas','JumlahYa','PersenKebutuhan','JawabanJSON','TanggalIsi','KecerdasanDominan','HasilTeks']);
    sheet.setFrozenRows(1);
  }
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][1] == params.sesiId && data[i][2] == params.nisn) {
      return { success: false, message: 'Kamu sudah pernah mengisi angket ini' };
    }
  }
  const sesiSheet = ss.getSheetByName('AngketSesi');
  const sesiData = sesiSheet.getDataRange().getValues();
  const sesiHeader = sesiData[0];
  const idxId = sesiHeader.indexOf('ID');
  const idxMulai = sesiHeader.indexOf('TanggalMulai');
  const idxBatas = sesiHeader.indexOf('BatasWaktu');
  const idxStatus = sesiHeader.indexOf('Status');
  let sesiValid = false;
  for (let i = 1; i < sesiData.length; i++) {
    if (sesiData[i][idxId] == params.sesiId) {
      const mulai = new Date(sesiData[i][idxMulai]);
      const batas = new Date(sesiData[i][idxBatas]);
      const status = sesiData[i][idxStatus];
      if (status === 'Aktif' && new Date() >= mulai && new Date() <= batas) sesiValid = true;
    }
  }
  if (!sesiValid) return { success: false, message: 'Sesi angket belum dibuka atau waktunya sudah berakhir' };

  const jawaban = JSON.parse(params.jawabanJSON);
  const jumlahYa = Object.values(jawaban).filter(function(v) { return v === true; }).length;
  const jumlahSoal = Object.keys(jawaban).length;
  const persen = jumlahSoal > 0 ? Math.round((jumlahYa / jumlahSoal) * 100) : 0;

  let kecerdasanDominan = '';
  let hasilTeks = '';
  if (params.jenisAngket === 'Minat Bakat') {
    const hasil = hitungHasilMinatBakat(jawaban);
    kecerdasanDominan = hasil.kategoriDominan.join(', ');
    hasilTeks = hasil.teks;
  }

  const id = 'RSP' + new Date().getTime();
  sheet.appendRow([id, params.sesiId, params.nisn, params.namaSiswa, params.kelas, jumlahYa, persen, params.jawabanJSON, new Date(), kecerdasanDominan, hasilTeks]);
  return { success: true, message: 'Angket berhasil dikirim', id: id, kecerdasanDominan: kecerdasanDominan, hasilTeks: hasilTeks };
}

function angketSudahIsi(sesiId, nisn) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('AngketRespon');
  if (!sheet) return { success: true, sudahIsi: false };
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][1] == sesiId && data[i][2] == nisn) {
      return { success: true, sudahIsi: true };
    }
  }
  return { success: true, sudahIsi: false };
}

function angketRekapSesi(sesiId) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = ss.getSheetByName('AngketRespon');
  if (!sheet) return { success: true, data: [] };
  const data = sheet.getDataRange().getValues();
  const header = data[0];
  let rows = data.slice(1).map(function(r) {
    let obj = {}; header.forEach(function(h, i) { obj[h] = r[i]; }); return obj;
  });
  rows = rows.filter(function(r) { return r.SesiID == sesiId; });
  rows.sort(function(a, b) { return b.PersenKebutuhan - a.PersenKebutuhan; });
  return { success: true, data: rows };
}

function suratOtomatisGenerate(params) { /* TODO: adopsi generateSurat() dari portal SMP */ return { success: false, error: 'Belum diimplementasi' }; }

// --- GURU ---
/**
 * Simpan satu baris absensi baru ke sheet Absensi.
 * Parameter wajib dari frontend: nisn, tanggal, mapel, status, nip
 */
function absensiInput(params) {
  if (!params.nisn || !params.tanggal || !params.mapel || !params.status || !params.nip) {
    return { success: false, error: 'Data absensi tidak lengkap' };
  }
  const sheet = getSheet('Absensi');
  sheet.appendRow([params.nisn, params.tanggal, params.mapel, params.status, params.nip]);
  return { success: true, message: 'Absensi tersimpan' };
}

/**
 * Simpan absensi satu kelas sekaligus (kolektif).
 * params.data = string JSON array, contoh: [{"nisn":"123","status":"Hadir"}, ...]
 * params.tanggal, params.mapel, params.nip berlaku untuk semua siswa di daftar itu.
 */
function absensiInputBulk(params) {
  if (!params.tanggal || !params.mapel || !params.nip || !params.data) {
    return { success: false, error: 'Data absensi tidak lengkap' };
  }
  let daftar;
  try {
    daftar = JSON.parse(params.data);
  } catch (e) {
    return { success: false, error: 'Format data siswa tidak valid' };
  }
  if (!Array.isArray(daftar) || !daftar.length) {
    return { success: false, error: 'Tidak ada siswa untuk disimpan' };
  }
  const sheet = getSheet('Absensi');
  daftar.forEach(d => {
    sheet.appendRow([d.nisn, params.tanggal, params.mapel, d.status, params.nip]);
  });
  return { success: true, message: 'Absensi ' + daftar.length + ' siswa tersimpan' };
}

/**
 * Rekap absensi dengan filter opsional: kelas, mapel, tanggalMulai, tanggalSelesai, nip
 * Kelas didapat via join manual ke sheet Siswa (karena Absensi hanya simpan NISN).
 */
function absensiRekap(params) {
  let data = sheetToObjects('Absensi');

  if (params.nip) {
    data = data.filter(a => a.DiinputOleh === params.nip);
  }
  if (params.mapel) {
    data = data.filter(a => a.Mapel === params.mapel);
  }
  if (params.tanggalMulai) {
    data = data.filter(a => new Date(a.Tanggal) >= new Date(params.tanggalMulai));
  }
  if (params.tanggalSelesai) {
    data = data.filter(a => new Date(a.Tanggal) <= new Date(params.tanggalSelesai));
  }
  if (params.kelas) {
    const siswaKelas = sheetToObjects('Siswa').filter(s => s.Kelas === params.kelas).map(s => s.NISN);
    data = data.filter(a => siswaKelas.includes(a.NISN));
  }

  // Ringkasan cepat per status
  const ringkasan = { Hadir: 0, Sakit: 0, Izin: 0, Alpa: 0 };
  data.forEach(a => { if (ringkasan.hasOwnProperty(a.Status)) ringkasan[a.Status]++; });

  return { success: true, data, ringkasan };
}

/**
 * Simpan satu baris nilai baru ke sheet Nilai.
 * Parameter wajib: nisn, mapel, semester, tahunAjaran, jenis, nilai, nip
 */
function nilaiInput(params) {
  if (!params.nisn || !params.mapel || !params.jenis || params.nilai === undefined || !params.nip) {
    return { success: false, error: 'Data nilai tidak lengkap' };
  }
  const tahunAjaran = params.tahunAjaran || getSemesterTahunAktif().tahun;
  const sheet = getSheet('Nilai');
  sheet.appendRow([
    params.nisn, params.mapel, params.semester || '', tahunAjaran,
    params.jenis, Number(params.nilai), params.nip
  ]);
  return { success: true, message: 'Nilai tersimpan' };
}

function nilaiInput(params) {
  if (!params.nisn || !params.mapel || !params.semester || !params.komponen || params.nilai === undefined || !params.nip) {
    return { success: false, error: 'Data nilai tidak lengkap' };
  }
  const tahunAjaran = params.tahunAjaran || getSemesterTahunAktif().tahun;
  return simpanKomponenNilai(params.nisn, params.mapel, params.semester, tahunAjaran, params.komponen, params.nilai, params.nip);
}

function nilaiInputBulk(params) {
  if (!params.mapel || !params.semester || !params.komponen || !params.nip || !params.data) {
    return { success: false, error: 'Data nilai tidak lengkap' };
  }
  let daftar;
  try { daftar = JSON.parse(params.data); } catch (e) { return { success: false, error: 'Format data tidak valid' }; }
  if (!Array.isArray(daftar) || !daftar.length) {
    return { success: false, error: 'Tidak ada siswa untuk disimpan' };
  }
  const tahunAjaran = params.tahunAjaran || getSemesterTahunAktif().tahun;
  if (nilaiTerkunci_(params.semester, tahunAjaran)) return { success: false, error: PESAN_NILAI_TERKUNCI };
  daftar.forEach(d => {
    simpanKomponenNilai(d.nisn, params.mapel, params.semester, tahunAjaran, params.komponen, d.nilai, params.nip);
  });
  return { success: true, message: 'Nilai ' + params.komponen + ' untuk ' + daftar.length + ' siswa tersimpan' };
}

/** Rentang tanggal satu semester dari TahunAjaran (cth. "2026/2027"): Ganjil = Jul-Des tahun pertama, Genap = Jan-Jun tahun kedua. */
function rentangSemester_(semester, tahunAjaran) {
  const thn = String(tahunAjaran || '').split('/').map(function(x){ return parseInt(x, 10); });
  const y1 = thn[0], y2 = thn[1] || (y1 + 1);
  if (String(semester) === '1') {
    return { mulai: new Date(y1, 6, 1), selesai: new Date(y1, 11, 31, 23, 59, 59) };
  }
  return { mulai: new Date(y2, 0, 1), selesai: new Date(y2, 5, 30, 23, 59, 59) };
}

/** Nilai kehadiran (0-100) = persentase status "Hadir" dari semua absensi NISN pada mapel & semester tsb. null kalau belum ada data absensi. */
function nilaiKehadiranMapel_(nisn, mapel, semester, tahunAjaran) {
  const rentang = rentangSemester_(semester, tahunAjaran);
  const rows = sheetToObjects('Absensi').filter(function(a) {
    if (String(a.NISN) !== String(nisn) || a.Mapel !== mapel) return false;
    const tgl = (a.Tanggal instanceof Date) ? a.Tanggal : new Date(a.Tanggal);
    if (isNaN(tgl.getTime())) return false;
    return tgl >= rentang.mulai && tgl <= rentang.selesai;
  });
  if (!rows.length) return null;
  const hadir = rows.filter(function(r) { return String(r.Status).toLowerCase() === 'hadir'; }).length;
  return Number(((hadir / rows.length) * 100).toFixed(1));
}

// Tiap TP (Formatif) punya 3 sub-kolom (maks. 3 pertemuan per TP): TPn = pertemuan 1, TPn_2 = pertemuan 2, TPn_3 = pertemuan 3.
// Nilai TP yang dipakai di Rekap/Capaian TP/Rapor adalah rata-rata dari sub-kolom yang terisi saja (lihat rataTP_()).
const KOMPONEN_FORMATIF = ['TP1', 'TP1_2', 'TP1_3', 'TP2', 'TP2_2', 'TP2_3', 'TP3', 'TP3_2', 'TP3_3', 'TP4', 'TP4_2', 'TP4_3', 'TP5', 'TP5_2', 'TP5_3'];
const KOMPONEN_SLM = ['SLM1', 'SLM2', 'SLM3', 'SLM4', 'SLM5'];
const KOMPONEN_VALID = KOMPONEN_FORMATIF.concat(KOMPONEN_SLM, ['STS', 'SAS']);

/** Rata-rata sub-kolom pertemuan satu TP (mis. TP1, TP1_2, TP1_3) dari row objek hasil sheetToObjects('Nilai'). null kalau belum ada isian. */
function rataTP_(rowObj, tpKolom) {
  if (!rowObj) return null;
  const terisi = [tpKolom, tpKolom + '_2', tpKolom + '_3']
    .map(function(k) { return rowObj[k]; })
    .filter(function(v) { return v !== '' && v !== null && v !== undefined; })
    .map(Number)
    .filter(function(v) { return !isNaN(v); });
  return terisi.length ? Number((terisi.reduce(function(a, b) { return a + b; }, 0) / terisi.length).toFixed(1)) : null;
}

/** Semester disimpan sebagai '1' (Ganjil) / '2' (Genap). */
function normSemesterNilai_(sem) {
  const t = String(sem || '').trim().toLowerCase();
  if (t === 'ganjil' || t === '1') return '1';
  if (t === 'genap' || t === '2') return '2';
  return String(sem || '');
}
/** Nilai dikunci per semester lewat Pengaturan: Key=KunciNilai, Value cth. "1|2026/2027" (pisahkan dengan koma untuk beberapa). */
function nilaiTerkunci_(semester, tahunAjaran) {
  const p = sheetToObjects('Pengaturan').find(x => x.Key === 'KunciNilai');
  if (!p || !p.Value) return false;
  const target = normSemesterNilai_(semester) + '|' + String(tahunAjaran || '').trim();
  return String(p.Value).split(',').some(v => {
    const a = v.trim().split('|');
    return a.length === 2 && (normSemesterNilai_(a[0]) + '|' + a[1].trim()) === target;
  });
}
const PESAN_NILAI_TERKUNCI = 'Nilai semester ini sudah dikunci (arsip). Hubungi Admin jika perlu perubahan.';
function simpanKomponenNilai(nisn, mapel, semester, tahunAjaran, komponen, nilai, nip) {
  semester = normSemesterNilai_(semester);
  if (nilaiTerkunci_(semester, tahunAjaran)) return { success: false, error: PESAN_NILAI_TERKUNCI };
  if (KOMPONEN_VALID.indexOf(komponen) === -1) {
    return { success: false, error: 'Komponen nilai tidak dikenal: ' + komponen };
  }
  const sheet = getSheet('Nilai');
  const data = sheet.getDataRange().getValues();
  const headers = data[0];
  const idx = {};
  headers.forEach((h, i) => idx[h] = i);

  let rowIndex = -1;
  for (let i = 1; i < data.length; i++) {
    if (String(data[i][idx.NISN]) === String(nisn) && data[i][idx.Mapel] === mapel &&
        String(data[i][idx.Semester]) === String(semester) && String(data[i][idx.TahunAjaran]) === String(tahunAjaran)) {
      rowIndex = i;
      break;
    }
  }

  let rowValues;
  if (rowIndex === -1) {
    rowValues = headers.map(() => '');
    rowValues[idx.NISN] = nisn;
    rowValues[idx.Mapel] = mapel;
    rowValues[idx.Semester] = semester;
    rowValues[idx.TahunAjaran] = tahunAjaran;
    data.push(rowValues);
    rowIndex = data.length - 1;
    sheet.appendRow(rowValues);
  } else {
    rowValues = data[rowIndex];
  }

  rowValues[idx[komponen]] = nilai;
  rowValues[idx.DiinputOleh] = nip;

  const ambilAngka = (kolom) => {
    const v = rowValues[idx[kolom]];
    return (v !== '' && v !== null && v !== undefined) ? Number(v) : null;
  };
  const rataDari = (daftarKolom) => {
    const nilaiTerisi = daftarKolom.map(ambilAngka).filter(v => v !== null);
    return nilaiTerisi.length ? nilaiTerisi.reduce((a, b) => a + b, 0) / nilaiTerisi.length : null;
  };

  // Catatan: TP/Formatif SENGAJA TIDAK ikut dihitung ke Nilai Akhir (standar Kurmer: TP jadi
  // deskripsi/capaian kompetensi saja, lihat menu Capaian TP Otomatis & Rapor). Nilai Akhir angka
  // dihitung murni dari komponen Sumatif (SLM, STS, SAS) + Kehadiran per mapel.
  const rataSLM = rataDari(KOMPONEN_SLM);
  const sts = ambilAngka('STS');
  const sas = ambilAngka('SAS');
  const nilaiKehadiran = nilaiKehadiranMapel_(nisn, mapel, semester, tahunAjaran);
  const komponenAkhir = [rataSLM, sts, sas, nilaiKehadiran].filter(v => v !== null);
  rowValues[idx.NilaiAkhir] = komponenAkhir.length
    ? Number((komponenAkhir.reduce((a, b) => a + b, 0) / komponenAkhir.length).toFixed(1))
    : '';

  sheet.getRange(rowIndex + 1, 1, 1, headers.length).setValues([rowValues]);
  return { success: true, message: 'Nilai tersimpan' };
}

function nilaiRekap(params) {
  let data = sheetToObjects('Nilai');

  if (params.nip) data = data.filter(n => n.DiinputOleh === params.nip);
  if (params.mapel) data = data.filter(n => n.Mapel === params.mapel);
  if (params.semester) data = data.filter(n => n.Semester === params.semester);
  if (params.tahunAjaran) data = data.filter(n => n.TahunAjaran === params.tahunAjaran);
  if (params.kelas) {
    const siswaKelas = sheetToObjects('Siswa').filter(s => s.Kelas === params.kelas).map(s => s.NISN);
    data = data.filter(n => siswaKelas.includes(n.NISN));
  }

  // Tampilkan TP1-5 sebagai rata-rata sub-kolom pertemuan yang terisi (lihat rataTP_()), bukan nilai pertemuan 1 saja.
  data = data.map(n => {
    const out = Object.assign({}, n);
    ['TP1', 'TP2', 'TP3', 'TP4', 'TP5'].forEach(kolom => {
      const r = rataTP_(n, kolom);
      out[kolom] = (r === null) ? '' : r;
    });
    return out;
  });

  return { success: true, data };
}

function konselingList(e) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('CatatanKonseling');
  const data = sheet.getDataRange().getValues();
  const header = data[0];
  let rows = data.slice(1).map(function(r) {
    let obj = {};
    header.forEach(function(h, i) { obj[h] = r[i]; });
    return obj;
  });

  // Filter opsional: kelas, NISN, guruBK, rentang tanggal
  if (e.parameter.kelas) {
    rows = rows.filter(function(r) { return r.Kelas == e.parameter.kelas; });
  }
  if (e.parameter.nisn) {
    rows = rows.filter(function(r) { return r.NISN == e.parameter.nisn; });
  }
  if (e.parameter.status) {
    rows = rows.filter(function(r) { return r.Status == e.parameter.status; });
  }

  rows.sort(function(a, b) { return new Date(b.TanggalKonseling) - new Date(a.TanggalKonseling); });

  return { success: true, data: rows };
}

function konselingSimpan(e) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('CatatanKonseling');
  const p = e.parameter;

  if (p.id) {
    // Mode update
    const data = sheet.getDataRange().getValues();
    for (let i = 1; i < data.length; i++) {
      if (data[i][0] == p.id) {
        sheet.getRange(i + 1, 1, 1, 13).setValues([[
          p.id, p.nisn, p.namaSiswa, p.kelas, p.tanggalKonseling, p.jenisKonseling,
          p.kategoriMasalah, p.uraianMasalah, p.tindakLanjut, p.status, p.guruBK,
          p.lampiran || '', data[i][12] // TanggalInput asli tidak berubah
        ]]);
        return { success: true, message: 'Catatan konseling berhasil diperbarui' };
      }
    }
    return { success: false, message: 'Data tidak ditemukan' };
  } else {
    // Mode tambah baru
    const id = 'KSL' + new Date().getTime();
    sheet.appendRow([
      id, p.nisn, p.namaSiswa, p.kelas, p.tanggalKonseling, p.jenisKonseling,
      p.kategoriMasalah, p.uraianMasalah, p.tindakLanjut, p.status, p.guruBK,
      p.lampiran || '', new Date()
    ]);
    return { success: true, message: 'Catatan konseling berhasil disimpan', id: id };
  }
}

function konselingHapus(e) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('CatatanKonseling');
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] == e.parameter.id) {
      sheet.deleteRow(i + 1);
      return { success: true, message: 'Catatan konseling berhasil dihapus' };
    }
  }
  return { success: false, message: 'Data tidak ditemukan' };
}

function rujukanList(e) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('RujukanKasus');
  const data = sheet.getDataRange().getValues();
  const header = data[0];
  let rows = data.slice(1).map(function(r) {
    let obj = {};
    header.forEach(function(h, i) { obj[h] = r[i]; });
    return obj;
  });

  if (e.parameter.kelas) {
    rows = rows.filter(function(r) { return r.Kelas == e.parameter.kelas; });
  }
  if (e.parameter.status) {
    rows = rows.filter(function(r) { return r.StatusRujukan == e.parameter.status; });
  }

  rows.sort(function(a, b) { return new Date(b.TanggalRujukan) - new Date(a.TanggalRujukan); });

  return { success: true, data: rows };
}

function rujukanSimpan(e) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('RujukanKasus');
  const p = e.parameter;

  if (p.id) {
    const data = sheet.getDataRange().getValues();
    for (let i = 1; i < data.length; i++) {
      if (data[i][0] == p.id) {
        sheet.getRange(i + 1, 1, 1, 12).setValues([[
          p.id, p.nisn, p.namaSiswa, p.kelas, p.tanggalRujukan, p.asalRujukan,
          p.dirujukKe, p.alasanRujukan, p.statusRujukan, p.hasilRujukan || '',
          p.guruBK, data[i][11]
        ]]);
        return { success: true, message: 'Rujukan kasus berhasil diperbarui' };
      }
    }
    return { success: false, message: 'Data tidak ditemukan' };
  } else {
    const id = 'RJK' + new Date().getTime();
    sheet.appendRow([
      id, p.nisn, p.namaSiswa, p.kelas, p.tanggalRujukan, p.asalRujukan,
      p.dirujukKe, p.alasanRujukan, p.statusRujukan, p.hasilRujukan || '',
      p.guruBK, new Date()
    ]);
    return { success: true, message: 'Rujukan kasus berhasil disimpan', id: id };
  }
}

function rujukanHapus(e) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('RujukanKasus');
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] == e.parameter.id) {
      sheet.deleteRow(i + 1);
      return { success: true, message: 'Rujukan kasus berhasil dihapus' };
    }
  }
  return { success: false, message: 'Data tidak ditemukan' };
}

function jadwalBKList(e) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('JadwalBK');
  const data = sheet.getDataRange().getValues();
  const header = data[0];
  let rows = data.slice(1).map(function(r) {
    let obj = {};
    header.forEach(function(h, i) { obj[h] = r[i]; });
    return obj;
  });

  if (e.parameter.kelas) {
    rows = rows.filter(function(r) { return r.Kelas == e.parameter.kelas; });
  }
  if (e.parameter.status) {
    rows = rows.filter(function(r) { return r.Status == e.parameter.status; });
  }

  rows.sort(function(a, b) { return new Date(a.TanggalJadwal) - new Date(b.TanggalJadwal); });

  return { success: true, data: rows };
}

function jadwalSimpan(e) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('JadwalBK');
  const p = e.parameter;

  if (p.id) {
    const data = sheet.getDataRange().getValues();
    for (let i = 1; i < data.length; i++) {
      if (data[i][0] == p.id) {
        sheet.getRange(i + 1, 1, 1, 12).setValues([[
          p.id, p.nisn, p.namaSiswa, p.kelas, p.tanggalJadwal, p.jamJadwal,
          p.jenisLayanan, p.tempat, p.status, p.keterangan || '', p.guruBK,
          p.refCatatanId || ''
        ]]);
        return { success: true, message: 'Jadwal berhasil diperbarui' };
      }
    }
    return { success: false, message: 'Data tidak ditemukan' };
  } else {
    const id = 'JDW' + new Date().getTime();
    sheet.appendRow([
      id, p.nisn, p.namaSiswa, p.kelas, p.tanggalJadwal, p.jamJadwal,
      p.jenisLayanan, p.tempat, p.status, p.keterangan || '', p.guruBK,
      p.refCatatanId || ''
    ]);
    return { success: true, message: 'Jadwal berhasil disimpan', id: id };
  }
}

function jadwalHapus(e) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('JadwalBK');
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] == e.parameter.id) {
      sheet.deleteRow(i + 1);
      return { success: true, message: 'Jadwal berhasil dihapus' };
    }
  }
  return { success: false, message: 'Data tidak ditemukan' };
}

// ===== ANGKET AKPD/MINAT BAKAT =====
function akpdList(e) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('AngketAKPD');
  const data = sheet.getDataRange().getValues();
  const header = data[0];
  let rows = data.slice(1).map(function(r) {
    let obj = {};
    header.forEach(function(h, i) { obj[h] = r[i]; });
    return obj;
  });

  if (e.parameter.kelas) {
    rows = rows.filter(function(r) { return r.Kelas == e.parameter.kelas; });
  }
  if (e.parameter.jenis) {
    rows = rows.filter(function(r) { return r.JenisAngket == e.parameter.jenis; });
  }

  rows.sort(function(a, b) { return new Date(b.TanggalIsi) - new Date(a.TanggalIsi); });

  return { success: true, data: rows };
}

function akpdSimpan(e) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('AngketAKPD');
  const p = e.parameter;

  if (p.id) {
    const data = sheet.getDataRange().getValues();
    for (let i = 1; i < data.length; i++) {
      if (data[i][0] == p.id) {
        sheet.getRange(i + 1, 1, 1, 8).setValues([[
          p.id, p.nisn, p.namaSiswa, p.kelas, p.tanggalIsi, p.jenisAngket,
          p.jawaban || '', p.catatan || ''
        ]]);
        return { success: true, message: 'Angket berhasil diperbarui' };
      }
    }
    return { success: false, message: 'Data tidak ditemukan' };
  } else {
    const id = 'AKPD' + new Date().getTime();
    sheet.appendRow([
      id, p.nisn, p.namaSiswa, p.kelas, p.tanggalIsi, p.jenisAngket,
      p.jawaban || '', p.catatan || ''
    ]);
    return { success: true, message: 'Angket berhasil disimpan', id: id };
  }
}

function akpdHapus(e) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('AngketAKPD');
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] == e.parameter.id) {
      sheet.deleteRow(i + 1);
      return { success: true, message: 'Angket berhasil dihapus' };
    }
  }
  return { success: false, message: 'Data tidak ditemukan' };
}

// ===== REKAP PRESENSI SISWA (read-only, tarik dari sheet Absensi) =====
function presensiRekapBK(e) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('Absensi');
  const data = sheet.getDataRange().getValues();
  const header = data[0];
  let rows = data.slice(1).map(function(r) {
    let obj = {};
    header.forEach(function(h, i) { obj[h] = r[i]; });
    return obj;
  });

  const kelas = e.parameter.kelas;
  const dari = e.parameter.dari; // yyyy-mm-dd
  const sampai = e.parameter.sampai; // yyyy-mm-dd

  if (kelas) rows = rows.filter(function(r) { return r.Kelas == kelas; });
  if (dari) rows = rows.filter(function(r) { return new Date(r.Tanggal) >= new Date(dari); });
  if (sampai) rows = rows.filter(function(r) { return new Date(r.Tanggal) <= new Date(sampai); });

  // Agregasi per siswa
  const rekap = {};
  rows.forEach(function(r) {
    const key = r.NISN;
    if (!rekap[key]) {
      rekap[key] = { NISN: r.NISN, NamaSiswa: r.NamaSiswa, Kelas: r.Kelas, Hadir: 0, Sakit: 0, Izin: 0, Alpa: 0 };
    }
    const status = (r.Status || '').toString();
    if (rekap[key][status] !== undefined) rekap[key][status]++;
  });

  const hasil = Object.values(rekap).sort(function(a, b) { return b.Alpa - a.Alpa; });

  return { success: true, data: hasil };
}

// ===== SURAT PANGGILAN ORANG TUA =====
function suratPanggilanList(e) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('SuratPanggilan');
  const data = sheet.getDataRange().getValues();
  const header = data[0];
  let rows = data.slice(1).map(function(r) {
    let obj = {};
    header.forEach(function(h, i) { obj[h] = r[i]; });
    return obj;
  });

  if (e.parameter.status) {
    rows = rows.filter(function(r) { return r.Status == e.parameter.status; });
  }

  rows.sort(function(a, b) { return new Date(b.TanggalPanggilan) - new Date(a.TanggalPanggilan); });

  return { success: true, data: rows };
}

function suratPanggilanSimpan(e) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('SuratPanggilan');
  const p = e.parameter;

  if (p.id) {
    const data = sheet.getDataRange().getValues();
    for (let i = 1; i < data.length; i++) {
      if (data[i][0] == p.id) {
        sheet.getRange(i + 1, 1, 1, 13).setValues([[
          p.id, p.nisn, p.namaSiswa, p.kelas, p.namaOrangTua, p.tanggalPanggilan,
          p.jamPanggilan, p.perihal, p.perihalLainnya || '', p.guruBK, p.status,
          p.keterangan || '', data[i][12]
        ]]);
        return { success: true, message: 'Surat panggilan berhasil diperbarui' };
      }
    }
    return { success: false, message: 'Data tidak ditemukan' };
  } else {
    const id = 'SPG' + new Date().getTime();
    sheet.appendRow([
      id, p.nisn, p.namaSiswa, p.kelas, p.namaOrangTua, p.tanggalPanggilan,
      p.jamPanggilan, p.perihal, p.perihalLainnya || '', p.guruBK, p.status,
      p.keterangan || '', new Date()
    ]);
    return { success: true, message: 'Surat panggilan berhasil disimpan', id: id };
  }
}

function suratPanggilanHapus(e) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('SuratPanggilan');
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] == e.parameter.id) {
      sheet.deleteRow(i + 1);
      return { success: true, message: 'Surat panggilan berhasil dihapus' };
    }
  }
  return { success: false, message: 'Data tidak ditemukan' };
}

// ===== HOME VISIT =====
function homevisitList(e) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('HomeVisit');
  const data = sheet.getDataRange().getValues();
  const header = data[0];
  let rows = data.slice(1).map(function(r) {
    let obj = {};
    header.forEach(function(h, i) { obj[h] = r[i]; });
    return obj;
  });

  if (e.parameter.kelas) {
    rows = rows.filter(function(r) { return r.Kelas == e.parameter.kelas; });
  }

  rows.sort(function(a, b) { return new Date(b.TanggalKunjungan) - new Date(a.TanggalKunjungan); });

  return { success: true, data: rows };
}

function homevisitSimpan(e) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('HomeVisit');
  const p = e.parameter;

  if (p.id) {
    const data = sheet.getDataRange().getValues();
    for (let i = 1; i < data.length; i++) {
      if (data[i][0] == p.id) {
        sheet.getRange(i + 1, 1, 1, 11).setValues([[
          p.id, p.nisn, p.namaSiswa, p.kelas, p.tanggalKunjungan, p.alamatDikunjungi,
          p.tujuanKunjungan, p.hasilKunjungan || '', p.yangDitemui || '', p.guruBK, data[i][10]
        ]]);
        return { success: true, message: 'Catatan Home Visit berhasil diperbarui' };
      }
    }
    return { success: false, message: 'Data tidak ditemukan' };
  } else {
    const id = 'HV' + new Date().getTime();
    sheet.appendRow([
      id, p.nisn, p.namaSiswa, p.kelas, p.tanggalKunjungan, p.alamatDikunjungi,
      p.tujuanKunjungan, p.hasilKunjungan || '', p.yangDitemui || '', p.guruBK, new Date()
    ]);
    return { success: true, message: 'Catatan Home Visit berhasil disimpan', id: id };
  }
}

function homevisitHapus(e) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('HomeVisit');
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] == e.parameter.id) {
      sheet.deleteRow(i + 1);
      return { success: true, message: 'Catatan Home Visit berhasil dihapus' };
    }
  }
  return { success: false, message: 'Data tidak ditemukan' };
}

// ===== DATA SISWA BINAAN (read-only, gabungan Siswa + ringkasan kasus) =====
function siswaBinaanList(e) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const siswaSheet = ss.getSheetByName('Siswa');
  const siswaData = siswaSheet.getDataRange().getValues();
  const siswaHeader = siswaData[0];
  let siswaRows = siswaData.slice(1).map(function(r) {
    let obj = {};
    siswaHeader.forEach(function(h, i) { obj[h] = r[i]; });
    return obj;
  });

  if (e.parameter.kelas) {
    siswaRows = siswaRows.filter(function(r) { return r.Kelas == e.parameter.kelas; });
  }

  function hitungPerNisn(namaSheet, kolomNisn) {
    const sh = ss.getSheetByName(namaSheet);
    if (!sh) return {};
    const d = sh.getDataRange().getValues();
    const h = d[0];
    const idxNisn = h.indexOf(kolomNisn);
    const hasil = {};
    for (let i = 1; i < d.length; i++) {
      const nisn = d[i][idxNisn];
      hasil[nisn] = (hasil[nisn] || 0) + 1;
    }
    return hasil;
  }

  const jumlahKonseling = hitungPerNisn('CatatanKonseling', 'NISN');
  const jumlahKasus = hitungPerNisn('KasusPelanggaran', 'NISN');

  // Ambil hasil Minat Bakat terbaru per siswa (join AngketRespon <-> AngketSesi)
  const hasilMinatPerNisn = {};
  const sesiSheet = ss.getSheetByName('AngketSesi');
  const responSheet = ss.getSheetByName('AngketRespon');
  if (sesiSheet && responSheet) {
    const sesiData = sesiSheet.getDataRange().getValues();
    const sesiHeader = sesiData[0];
    const idxSesiId = sesiHeader.indexOf('ID');
    const idxSesiJenis = sesiHeader.indexOf('JenisAngket');
    const sesiMinatBakatIds = {};
    for (let i = 1; i < sesiData.length; i++) {
      if (sesiData[i][idxSesiJenis] === 'Minat Bakat') sesiMinatBakatIds[sesiData[i][idxSesiId]] = true;
    }
    const responData = responSheet.getDataRange().getValues();
    const rHeader = responData[0];
    const idxNisnR = rHeader.indexOf('NISN');
    const idxSesiIdR = rHeader.indexOf('SesiID');
    const idxKecerdasan = rHeader.indexOf('KecerdasanDominan');
    const idxHasilTeks = rHeader.indexOf('HasilTeks');
    const idxTanggalR = rHeader.indexOf('TanggalIsi');
    for (let i = 1; i < responData.length; i++) {
      const row = responData[i];
      if (!sesiMinatBakatIds[row[idxSesiIdR]] || !row[idxKecerdasan]) continue;
      const nisn = row[idxNisnR];
      const tgl = new Date(row[idxTanggalR]);
      if (!hasilMinatPerNisn[nisn] || tgl > hasilMinatPerNisn[nisn].tanggal) {
        hasilMinatPerNisn[nisn] = { kecerdasan: row[idxKecerdasan], teks: row[idxHasilTeks], tanggal: tgl };
      }
    }
  }

  const hasil = siswaRows.map(function(s) {
    const minat = hasilMinatPerNisn[s.NISN];
    return {
      NISN: s.NISN,
      NamaLengkap: s.Nama,
      Kelas: s.Kelas,
      JumlahKonseling: jumlahKonseling[s.NISN] || 0,
      JumlahKasus: jumlahKasus[s.NISN] || 0,
      KecerdasanDominan: minat ? minat.kecerdasan : '',
      HasilTeksMinat: minat ? minat.teks : ''
    };
  });

  return { success: true, data: hasil };
}

// ===== BIMBINGAN KLASIKAL =====
function klasikalList(e) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('BimbinganKlasikal');
  const data = sheet.getDataRange().getValues();
  const header = data[0];
  let rows = data.slice(1).map(function(r) {
    let obj = {};
    header.forEach(function(h, i) { obj[h] = r[i]; });
    return obj;
  });

  if (e.parameter.kelas) {
    rows = rows.filter(function(r) { return r.Kelas == e.parameter.kelas; });
  }

  rows.sort(function(a, b) { return new Date(b.TanggalLayanan) - new Date(a.TanggalLayanan); });

  return { success: true, data: rows };
}

function klasikalSimpan(e) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('BimbinganKlasikal');
  const p = e.parameter;

  if (p.id) {
    const data = sheet.getDataRange().getValues();
    for (let i = 1; i < data.length; i++) {
      if (data[i][0] == p.id) {
        sheet.getRange(i + 1, 1, 1, 10).setValues([[
          p.id, p.tanggalLayanan, p.kelas, p.jamKe, p.topik, p.tujuanLayanan,
          p.metodeLayanan, p.hasilEvaluasi || '', p.guruBK, data[i][9]
        ]]);
        return { success: true, message: 'Bimbingan Klasikal berhasil diperbarui' };
      }
    }
    return { success: false, message: 'Data tidak ditemukan' };
  } else {
    const id = 'BKL' + new Date().getTime();
    sheet.appendRow([
      id, p.tanggalLayanan, p.kelas, p.jamKe, p.topik, p.tujuanLayanan,
      p.metodeLayanan, p.hasilEvaluasi || '', p.guruBK, new Date()
    ]);
    return { success: true, message: 'Bimbingan Klasikal berhasil disimpan', id: id };
  }
}

function klasikalHapus(e) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('BimbinganKlasikal');
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] == e.parameter.id) {
      sheet.deleteRow(i + 1);
      return { success: true, message: 'Bimbingan Klasikal berhasil dihapus' };
    }
  }
  return { success: false, message: 'Data tidak ditemukan' };
}

// ===== GENERATE JADWAL KLASIKAL KELAS X (otomatis, mingguan, prioritas kebutuhan AKPD) =====
function klasikalGenerateX(e) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);

  const sudahAdaX = sheetToObjects('BimbinganKlasikal').some(function(k) { return k.Kelas === 'X'; });
  if (sudahAdaX) {
    return { success: false, message: 'Jadwal Kelas X sudah pernah dibuat sebelumnya dan sengaja tidak diubah lagi, supaya tidak berantakan gara-gara ada siswa yang telat isi angket. Kalau memang perlu diulang total dari nol, hapus dulu semua baris Kelas X di sheet BimbinganKlasikal secara manual, baru generate ulang.' };
  }

  const tahun = new Date().getFullYear();

  let mulai = new Date(tahun, 7, 1);
  while (mulai.getDay() !== 1) mulai.setDate(mulai.getDate() + 1);

  let batasAkhir = new Date(tahun, 10, 30);
  while (batasAkhir.getDay() !== 1) batasAkhir.setDate(batasAkhir.getDate() - 1);

  const jumlahMinggu = Math.floor((batasAkhir - mulai) / (7 * 24 * 60 * 60 * 1000)) + 1;

  const programData = sheetToObjects('ProgramBK').filter(function(p) {
    return p.SasaranKelas == 'X' && String(p.JenisLayanan || '').toLowerCase().indexOf('klasikal') !== -1;
  });

  const soalAKPD = sheetToObjects('SoalAKPD').filter(function(s) { return String(s.kelas) === '10'; });
  const bidangPerSoal = {};
  soalAKPD.forEach(function(s) { bidangPerSoal[s.id] = s.bidang; });

  const sesiAKPDX = sheetToObjects('AngketSesi').filter(function(s) {
    return s.JenisAngket === 'AKPD' && (s.SasaranKelas === 'X' || s.SasaranKelas === '10');
  }).map(function(s) { return s.ID; });

  const skorBidang = {};
  sheetToObjects('AngketRespon').forEach(function(r) {
    if (sesiAKPDX.indexOf(r.SesiID) === -1) return;
    let jawaban;
    try { jawaban = JSON.parse(r.JawabanJSON); } catch (err) { return; }
    Object.keys(jawaban).forEach(function(idSoal) {
      if (jawaban[idSoal] === true && bidangPerSoal[idSoal]) {
        skorBidang[bidangPerSoal[idSoal]] = (skorBidang[bidangPerSoal[idSoal]] || 0) + 1;
      }
    });
  });

  const urutanAsli = {};
  programData.forEach(function(p, i) { urutanAsli[p.ID] = i; });
  const topikTerurut = programData.slice().sort(function(a, b) {
    const skorA = skorBidang[a.BidangLayanan] || 0;
    const skorB = skorBidang[b.BidangLayanan] || 0;
    if (skorB !== skorA) return skorB - skorA;
    return urutanAsli[a.ID] - urutanAsli[b.ID];
  });

  const dipakai = topikTerurut.slice(0, Math.min(jumlahMinggu, topikTerurut.length));

  const sheet = ss.getSheetByName('BimbinganKlasikal');
  let tanggal = new Date(mulai);
  dipakai.forEach(function(p) {
    const id = 'BKL' + new Date().getTime() + Math.floor(Math.random() * 1000);
    sheet.appendRow([id, Utilities.formatDate(tanggal, 'GMT+9', 'yyyy-MM-dd'), 'X', '', p.JenisLayanan, p.Tujuan, '', '', e.parameter.guruBK || '', new Date()]);
    tanggal = new Date(tanggal.getTime() + 7 * 24 * 60 * 60 * 1000);
  });

  return { success: true, message: jumlahMinggu + ' minggu (Agustus-November) terisi dengan ' + dipakai.length + ' topik, diurutkan sesuai kebutuhan hasil angket AKPD' };
}

// ===== TOPIK KELAS XI/XII YANG BELUM DIPAKAI (waktu menyesuaikan) =====
function klasikalTopikBelumTerpakai(e) {
  const kelas = e.parameter.kelas;
  const semuaTopik = sheetToObjects('ProgramBK').filter(function(p) { return p.SasaranKelas == kelas; });
  const sudahDipakai = sheetToObjects('BimbinganKlasikal').filter(function(k) { return k.Kelas == kelas; }).map(function(k) { return k.Topik; });
  const belum = semuaTopik.filter(function(p) { return sudahDipakai.indexOf(p.JenisLayanan) === -1; });
  return { success: true, data: belum };
}

// ===== GENERATE JADWAL KLASIKAL KELAS XI/XII (tanpa angket, tanggal kosong) =====
function klasikalGenerateXIXII(e) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const existing = sheetToObjects('BimbinganKlasikal');
  const sudahAda = {};
  existing.forEach(function(k) { sudahAda[k.Kelas + '|' + k.Topik] = true; });

  const sheet = ss.getSheetByName('BimbinganKlasikal');
  let jumlah = 0;
  ['XI', 'XII'].forEach(function(kelas) {
    const topikKlasikal = sheetToObjects('ProgramBK').filter(function(p) {
      return p.SasaranKelas == kelas && String(p.JenisLayanan || '').toLowerCase().indexOf('klasikal') !== -1;
    });
    topikKlasikal.forEach(function(p) {
      const key = kelas + '|' + p.JenisLayanan;
      if (sudahAda[key]) return;
      const id = 'BKL' + new Date().getTime() + Math.floor(Math.random() * 1000);
      sheet.appendRow([id, '', kelas, '', p.JenisLayanan, p.Tujuan, '', '', e.parameter.guruBK || '', new Date()]);
      jumlah++;
    });
  });

  return { success: true, message: jumlah + ' jadwal klasikal Kelas XI/XII dibuat (tanggal masih kosong, isi manual di tabel)' };
}

// ===== GENERATE JADWAL BIMBINGAN/KONSELING (Bimbingan Kelompok & Konseling Individu, dari AKPD) =====
function jadwalBKGenerate(e) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const soalAKPD = sheetToObjects('SoalAKPD');
  const pernyataanPerId = {};
  soalAKPD.forEach(function(s) { pernyataanPerId[s.id] = s.pernyataan; });

  const sesiAKPD = sheetToObjects('AngketSesi').filter(function(s) { return s.JenisAngket === 'AKPD'; }).map(function(s) { return s.ID; });
  const responAKPD = sheetToObjects('AngketRespon').filter(function(r) { return sesiAKPD.indexOf(r.SesiID) !== -1; });

  const kebutuhanPerSiswa = {};
  responAKPD.forEach(function(r) {
    let jawaban;
    try { jawaban = JSON.parse(r.JawabanJSON); } catch (err) { return; }
    Object.keys(jawaban).forEach(function(idSoal) {
      if (jawaban[idSoal] !== true) return;
      const bagian = idSoal.split('-');
      const no = parseInt(bagian[bagian.length - 1], 10);
      const kode = STRATEGI_PER_NOMOR[no - 1];
      if (!kode || kode === 'K') return;
      const strategi = LABEL_STRATEGI[kode];
      const key = r.NISN + '|' + strategi;
      if (!kebutuhanPerSiswa[key]) {
        kebutuhanPerSiswa[key] = { nisn: r.NISN, namaSiswa: r.NamaSiswa, kelas: r.Kelas, strategi: strategi, topik: [] };
      }
      kebutuhanPerSiswa[key].topik.push(pernyataanPerId[idSoal] || idSoal);
    });
  });

  const jadwalSheet = ss.getSheetByName('JadwalBK');
  const jadwalAda = sheetToObjects('JadwalBK');
  const sudahAda = {};
  jadwalAda.forEach(function(j) { sudahAda[j.NISN + '|' + j.JenisLayanan] = true; });

  let jumlahDibuat = 0;
  Object.keys(kebutuhanPerSiswa).forEach(function(key) {
    if (sudahAda[key]) return;
    const d = kebutuhanPerSiswa[key];
    const id = 'JDW' + new Date().getTime() + Math.floor(Math.random() * 1000);
    jadwalSheet.appendRow([
      id, d.nisn, d.namaSiswa, d.kelas, '', '', d.strategi, '',
      'Belum Dijadwalkan', 'Terdeteksi dari AKPD: ' + d.topik.slice(0, 3).join('; '),
      e.parameter.guruBK || '', ''
    ]);
    jumlahDibuat++;
  });

  return { success: true, message: jumlahDibuat + ' jadwal baru terdeteksi dan dibuat dari hasil AKPD' };
}

// ===== HAPUS JADWAL KLASIKAL PER KELAS (untuk reset sebelum generate ulang) =====
function klasikalHapusKelas(e) {
  const daftarKelas = String(e.parameter.kelas || '').split(',');
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('BimbinganKlasikal');
  const data = sheet.getDataRange().getValues();
  const header = data[0];
  const idxKelas = header.indexOf('Kelas');
  let jumlah = 0;
  for (let i = data.length - 1; i >= 1; i--) {
    if (daftarKelas.indexOf(String(data[i][idxKelas])) !== -1) {
      sheet.deleteRow(i + 1);
      jumlah++;
    }
  }
  return { success: true, message: jumlah + ' baris jadwal berhasil dihapus' };
}

// ===== HAPUS HASIL GENERATE JADWAL BIMBINGAN/KONSELING (tidak menyentuh yang diisi manual) =====
function jadwalBKHapusHasilGenerate(e) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('JadwalBK');
  const data = sheet.getDataRange().getValues();
  const header = data[0];
  const idxKet = header.indexOf('Keterangan');
  let jumlah = 0;
  for (let i = data.length - 1; i >= 1; i--) {
    const ket = String(data[i][idxKet] || '');
    if (ket.indexOf('Terdeteksi dari AKPD:') === 0) {
      sheet.deleteRow(i + 1);
      jumlah++;
    }
  }
  return { success: true, message: jumlah + ' jadwal hasil generate berhasil dihapus (catatan manual tidak disentuh)' };
}

// ===== PROGRAM TAHUNAN/SEMESTER BK =====
function programbkList(e) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('ProgramBK');
  const data = sheet.getDataRange().getValues();
  const header = data[0];
  let rows = data.slice(1).map(function(r) {
    let obj = {};
    header.forEach(function(h, i) { obj[h] = r[i]; });
    return obj;
  });

  if (e.parameter.tahunAjaran) {
    rows = rows.filter(function(r) { return r.TahunAjaran == e.parameter.tahunAjaran; });
  }
  if (e.parameter.semester) {
    rows = rows.filter(function(r) { return r.Semester == e.parameter.semester; });
  }

  return { success: true, data: rows };
}

function programbkSimpan(e) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('ProgramBK');
  const p = e.parameter;

  if (p.id) {
    const data = sheet.getDataRange().getValues();
    for (let i = 1; i < data.length; i++) {
      if (data[i][0] == p.id) {
        sheet.getRange(i + 1, 1, 1, 10).setValues([[
          p.id, p.tahunAjaran, p.semester, p.bidangLayanan, p.jenisLayanan,
          p.tujuan, p.sasaranKelas, p.waktuPelaksanaan, p.keterangan || '', p.guruBK
        ]]);
        return { success: true, message: 'Program BK berhasil diperbarui' };
      }
    }
    return { success: false, message: 'Data tidak ditemukan' };
  } else {
    const id = 'PRG' + new Date().getTime();
    sheet.appendRow([
      id, p.tahunAjaran, p.semester, p.bidangLayanan, p.jenisLayanan,
      p.tujuan, p.sasaranKelas, p.waktuPelaksanaan, p.keterangan || '', p.guruBK
    ]);
    return { success: true, message: 'Program BK berhasil disimpan', id: id };
  }
}

function programbkHapus(e) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('ProgramBK');
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] == e.parameter.id) {
      sheet.deleteRow(i + 1);
      return { success: true, message: 'Program BK berhasil dihapus' };
    }
  }
  return { success: false, message: 'Data tidak ditemukan' };
}

// ===== KASUS PELANGGARAN =====
function pelanggaranList(e) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('KasusPelanggaran');
  const data = sheet.getDataRange().getValues();
  const header = data[0];
  let rows = data.slice(1).map(function(r) {
    let obj = {};
    header.forEach(function(h, i) { obj[h] = r[i]; });
    return obj;
  });

  if (e.parameter.kelas) {
    rows = rows.filter(function(r) { return r.Kelas == e.parameter.kelas; });
  }
  if (e.parameter.status) {
    rows = rows.filter(function(r) { return r.Status == e.parameter.status; });
  }

  rows.sort(function(a, b) { return new Date(b.TanggalKejadian) - new Date(a.TanggalKejadian); });

  return { success: true, data: rows };
}

function pelanggaranSimpan(e) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('KasusPelanggaran');
  const p = e.parameter;

  if (p.id) {
    const data = sheet.getDataRange().getValues();
    for (let i = 1; i < data.length; i++) {
      if (data[i][0] == p.id) {
        sheet.getRange(i + 1, 1, 1, 12).setValues([[
          p.id, p.nisn, p.namaSiswa, p.kelas, p.tanggalKejadian, p.jenisPelanggaran,
          p.kategoriPelanggaran, p.kronologi, p.tindakanDiberikan, p.saksi || '',
          p.guruBK, p.status
        ]]);
        return { success: true, message: 'Kasus pelanggaran berhasil diperbarui' };
      }
    }
    return { success: false, message: 'Data tidak ditemukan' };
  } else {
    const id = 'PLG' + new Date().getTime();
    sheet.appendRow([
      id, p.nisn, p.namaSiswa, p.kelas, p.tanggalKejadian, p.jenisPelanggaran,
      p.kategoriPelanggaran, p.kronologi, p.tindakanDiberikan, p.saksi || '',
      p.guruBK, p.status, new Date()
    ]);
    return { success: true, message: 'Kasus pelanggaran berhasil disimpan', id: id };
  }
}

function pelanggaranHapus(e) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('KasusPelanggaran');
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] == e.parameter.id) {
      sheet.deleteRow(i + 1);
      return { success: true, message: 'Kasus pelanggaran berhasil dihapus' };
    }
  }
  return { success: false, message: 'Data tidak ditemukan' };
}

// ===== POIN PELANGGARAN/REWARD =====
function poinList(e) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('PoinSiswa');
  const data = sheet.getDataRange().getValues();
  const header = data[0];
  let rows = data.slice(1).map(function(r) {
    let obj = {};
    header.forEach(function(h, i) { obj[h] = r[i]; });
    return obj;
  });

  if (e.parameter.kelas) {
    rows = rows.filter(function(r) { return r.Kelas == e.parameter.kelas; });
  }
  if (e.parameter.nisn) {
    rows = rows.filter(function(r) { return r.NISN == e.parameter.nisn; });
  }

  rows.sort(function(a, b) { return new Date(b.Tanggal) - new Date(a.Tanggal); });

  return { success: true, data: rows };
}

function poinRekap(e) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('PoinSiswa');
  const data = sheet.getDataRange().getValues();
  const header = data[0];
  let rows = data.slice(1).map(function(r) {
    let obj = {};
    header.forEach(function(h, i) { obj[h] = r[i]; });
    return obj;
  });

  if (e.parameter.kelas) {
    rows = rows.filter(function(r) { return r.Kelas == e.parameter.kelas; });
  }

  const rekap = {};
  rows.forEach(function(r) {
    const key = r.NISN;
    if (!rekap[key]) {
      rekap[key] = { NISN: r.NISN, NamaSiswa: r.NamaSiswa, Kelas: r.Kelas, TotalPoin: 0 };
    }
    rekap[key].TotalPoin += Number(r.Poin) || 0;
  });

  const hasil = Object.values(rekap).sort(function(a, b) { return a.TotalPoin - b.TotalPoin; });

  return { success: true, data: hasil };
}

function poinSimpan(e) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('PoinSiswa');
  const p = e.parameter;

  if (p.id) {
    const data = sheet.getDataRange().getValues();
    for (let i = 1; i < data.length; i++) {
      if (data[i][0] == p.id) {
        sheet.getRange(i + 1, 1, 1, 9).setValues([[
          p.id, p.nisn, p.namaSiswa, p.kelas, p.tanggal, p.jenis,
          p.keterangan, p.poin, p.refKasusId || ''
        ]]);
        return { success: true, message: 'Poin berhasil diperbarui' };
      }
    }
    return { success: false, message: 'Data tidak ditemukan' };
  } else {
    const id = 'PON' + new Date().getTime();
    sheet.appendRow([
      id, p.nisn, p.namaSiswa, p.kelas, p.tanggal, p.jenis,
      p.keterangan, p.poin, p.refKasusId || '', p.guruBK
    ]);
    return { success: true, message: 'Poin berhasil disimpan', id: id };
  }
}

function poinHapus(e) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('PoinSiswa');
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] == e.parameter.id) {
      sheet.deleteRow(i + 1);
      return { success: true, message: 'Poin berhasil dihapus' };
    }
  }
  return { success: false, message: 'Data tidak ditemukan' };
}

// ===== TES/PSIKOTES =====
function psikotesList(e) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('TesPsikotes');
  const data = sheet.getDataRange().getValues();
  const header = data[0];
  let rows = data.slice(1).map(function(r) {
    let obj = {};
    header.forEach(function(h, i) { obj[h] = r[i]; });
    return obj;
  });

  if (e.parameter.kelas) {
    rows = rows.filter(function(r) { return r.Kelas == e.parameter.kelas; });
  }

  rows.sort(function(a, b) { return new Date(b.TanggalTes) - new Date(a.TanggalTes); });

  return { success: true, data: rows };
}

function psikotesSimpan(e) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('TesPsikotes');
  const p = e.parameter;

  if (p.id) {
    const data = sheet.getDataRange().getValues();
    for (let i = 1; i < data.length; i++) {
      if (data[i][0] == p.id) {
        sheet.getRange(i + 1, 1, 1, 11).setValues([[
          p.id, p.nisn, p.namaSiswa, p.kelas, p.tanggalTes, p.jenisTes,
          p.penyelenggara, p.hasilRingkas, p.fileHasil || '', p.catatan || '', p.guruBK
        ]]);
        return { success: true, message: 'Data tes berhasil diperbarui' };
      }
    }
    return { success: false, message: 'Data tidak ditemukan' };
  } else {
    const id = 'TES' + new Date().getTime();
    sheet.appendRow([
      id, p.nisn, p.namaSiswa, p.kelas, p.tanggalTes, p.jenisTes,
      p.penyelenggara, p.hasilRingkas, p.fileHasil || '', p.catatan || '',
      p.guruBK, new Date()
    ]);
    return { success: true, message: 'Data tes berhasil disimpan', id: id };
  }
}

function psikotesHapus(e) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('TesPsikotes');
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] == e.parameter.id) {
      sheet.deleteRow(i + 1);
      return { success: true, message: 'Data tes berhasil dihapus' };
    }
  }
  return { success: false, message: 'Data tidak ditemukan' };
}

function hitungRekapMinatBakat(dari, sampai) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sesiSheet = ss.getSheetByName('AngketSesi');
  const responSheet = ss.getSheetByName('AngketRespon');
  if (!sesiSheet || !responSheet) return [];

  const sesiData = sesiSheet.getDataRange().getValues();
  const sesiHeader = sesiData[0];
  const idxSesiId = sesiHeader.indexOf('ID');
  const idxSesiJenis = sesiHeader.indexOf('JenisAngket');
  const sesiMinatBakatIds = {};
  for (let i = 1; i < sesiData.length; i++) {
    if (sesiData[i][idxSesiJenis] === 'Minat Bakat') sesiMinatBakatIds[sesiData[i][idxSesiId]] = true;
  }

  const responData = responSheet.getDataRange().getValues();
  const responHeader = responData[0];
  const idxSesiIdR = responHeader.indexOf('SesiID');
  const idxKecerdasan = responHeader.indexOf('KecerdasanDominan');
  const idxTanggal = responHeader.indexOf('TanggalIsi');

  const jumlahPerKategori = {};
  for (let i = 1; i < responData.length; i++) {
    const row = responData[i];
    if (!sesiMinatBakatIds[row[idxSesiIdR]] || !row[idxKecerdasan]) continue;
    const tgl = new Date(row[idxTanggal]);
    if (dari && tgl < new Date(dari)) continue;
    if (sampai && tgl > new Date(sampai)) continue;
    String(row[idxKecerdasan]).split(',').map(function(s) { return s.trim(); }).filter(Boolean).forEach(function(k) {
      jumlahPerKategori[k] = (jumlahPerKategori[k] || 0) + 1;
    });
  }

  const refData = ss.getSheetByName('RefEkstrakurikuler').getDataRange().getValues();
  const refHeader = refData[0];
  const idxRefKategori = refHeader.indexOf('kategori_kecerdasan');
  const idxRefStatus = refHeader.indexOf('status');
  const prioritas = { 'rutin': 1, 'per-event': 2, 'segera-aktif': 3, 'belum-ada': 4 };
  function statusUtama(kategori) {
    let terbaik = null;
    for (let i = 1; i < refData.length; i++) {
      if (refData[i][idxRefKategori] === kategori) {
        const s = refData[i][idxRefStatus];
        if (!terbaik || prioritas[s] < prioritas[terbaik]) terbaik = s;
      }
    }
    return terbaik || 'belum-ada';
  }

  return Object.keys(jumlahPerKategori).map(function(kategori) {
    return { kategori: kategori, jumlahSiswa: jumlahPerKategori[kategori], statusWadah: statusUtama(kategori) };
  }).sort(function(a, b) { return b.jumlahSiswa - a.jumlahSiswa; });
}

// ===== LAPORAN BK (rekap gabungan semua sheet BK) =====
function laporanBK(e) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const dari = e.parameter.dari;   // yyyy-mm-dd
  const sampai = e.parameter.sampai; // yyyy-mm-dd

  function hitungDalamRentang(namaSheet, kolomTanggal) {
    const sh = ss.getSheetByName(namaSheet);
    if (!sh) return 0;
    const data = sh.getDataRange().getValues();
    const header = data[0];
    const idx = header.indexOf(kolomTanggal);
    if (idx === -1) return 0;
    let jumlah = 0;
    for (let i = 1; i < data.length; i++) {
      const tgl = new Date(data[i][idx]);
      if (dari && tgl < new Date(dari)) continue;
      if (sampai && tgl > new Date(sampai)) continue;
      jumlah++;
    }
    return jumlah;
  }

  const rekap = {
    catatanKonseling: hitungDalamRentang('CatatanKonseling', 'TanggalKonseling'),
    rujukanKasus: hitungDalamRentang('RujukanKasus', 'TanggalRujukan'),
    homeVisit: hitungDalamRentang('HomeVisit', 'TanggalKunjungan'),
    bimbinganKlasikal: hitungDalamRentang('BimbinganKlasikal', 'TanggalLayanan'),
    kasusPelanggaran: hitungDalamRentang('KasusPelanggaran', 'TanggalKejadian'),
    suratPanggilan: hitungDalamRentang('SuratPanggilan', 'TanggalPanggilan'),
    tesPsikotes: hitungDalamRentang('TesPsikotes', 'TanggalTes')
  };

  // Detail per kategori (untuk ditampilkan sebagai list, bukan cuma angka)
  function detailDalamRentang(namaSheet, kolomTanggal) {
    const sh = ss.getSheetByName(namaSheet);
    if (!sh) return [];
    const data = sh.getDataRange().getValues();
    const header = data[0];
    const idxTgl = header.indexOf(kolomTanggal);
    let rows = data.slice(1).map(function(r) {
      let obj = {};
      header.forEach(function(h, i) { obj[h] = r[i]; });
      return obj;
    });
    if (dari) rows = rows.filter(function(r) { return new Date(r[kolomTanggal]) >= new Date(dari); });
    if (sampai) rows = rows.filter(function(r) { return new Date(r[kolomTanggal]) <= new Date(sampai); });
    return rows;
  }

  const detail = {
    catatanKonseling: detailDalamRentang('CatatanKonseling', 'TanggalKonseling'),
    kasusPelanggaran: detailDalamRentang('KasusPelanggaran', 'TanggalKejadian')
  };

  const rekapMinatBakat = hitungRekapMinatBakat(dari, sampai);
  return { success: true, rekap: rekap, detail: detail, rekapMinatBakat: rekapMinatBakat };
}

/** Jadwal mengajar milik satu guru, difilter dari sheet Jadwal berdasarkan NIP. */
function jadwalMengajar(nip) {
  const data = sheetToObjects('Jadwal').filter(j => String(j.NIPGuru) === String(nip));
  return { success: true, data };
}

/**
 * Simpan RPP (dibuat manual dulu — generate otomatis via AI menyusul,
 * perlu API key terpisah). Parameter wajib: nip, mapel, kelas, kontenHTML
 */
function rppGenerate(params) {
  if (!params.nip || !params.mapel || !params.kelas || !params.semester || !params.topik) {
    return { success: false, error: 'Mapel, Kelas, Semester, dan Topik wajib diisi' };
  }
  const sheet = getSheet('RPP');
  const id = 'RPP-' + new Date().getTime();
  const tanggal = new Date().toISOString().slice(0, 10);
  const ambil = (key) => params[key] || '';
  sheet.appendRow([
    id, params.nip, params.mapel, params.kelas, params.semester,
    ambil('alokasiWaktu'), ambil('modelPembelajaran'), params.topik,
    ambil('tujuan'), ambil('identifikasiPD'), ambil('materi'), ambil('lintasDisiplin'),
    ambil('lingkungan'), ambil('kemitraan'), ambil('praktikPedagogis'), ambil('pemanfaatanDigital'),
    ambil('langkahAwal'), ambil('langkahMemahami'), ambil('langkahMengaplikasi'), ambil('langkahMerefleksi'), ambil('langkahPenutup'),
    ambil('asesmenAwal'), ambil('asesmenProses'), ambil('asesmenAkhir'),
    ambil('dimensiProfilLulusan'),
    tanggal
  ]);
  return { success: true, message: 'RPP tersimpan' };
}
function cpAmbil(mapel, fase) {
  const entri = CP_MAPEL[mapel];
  if (!entri) return { success: false, error: 'Mapel tidak ditemukan di data CP' };
  const teks = entri[fase];
  if (!teks) return { success: false, error: 'Fase ' + fase + ' tidak tersedia untuk mapel ini' };
  return { success: true, data: teks };
}

// ===== PERANGKAT AJAR: Kalender Efektif, Prota, Prosem, CP/ATP/KKTP/TP =====
function kalenderEfektifList(tahunAjaran) {
  let data = sheetToObjects('KalenderEfektif');
  if (tahunAjaran) data = data.filter(function(r) { return r.TahunAjaran === tahunAjaran; });
  return { success: true, data: data };
}

function protaList(params) {
  let data = sheetToObjects('Prota');
  data = data.filter(function(r) {
    return r.NIPGuru === params.nip && r.Mapel === params.mapel && r.Kelas === params.kelas && r.TahunAjaran === params.tahunAjaran;
  });
  data.sort(function(a, b) { return Number(a.NoUrut) - Number(b.NoUrut); });
  return { success: true, data: data };
}

function protaSimpan(params) {
  const sheet = getSheet('Prota') || setupSheetGeneric_('Prota', ['ID', 'NIPGuru', 'Mapel', 'Kelas', 'TahunAjaran', 'Semester', 'NoUrut', 'MateriPokok', 'AlokasiJP', 'Keterangan']);
  const id = 'PRT' + new Date().getTime();
  sheet.appendRow([id, params.nip, params.mapel, params.kelas, params.tahunAjaran, String(params.semester || '1'), params.noUrut || 1, params.materiPokok, params.alokasiJP || 0, params.keterangan || '']);
  return { success: true, message: 'Prota tersimpan', id: id };
}

function protaHapus(id) {
  const sheet = getSheet('Prota');
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] == id) { sheet.deleteRow(i + 1); return { success: true, message: 'Prota dihapus' }; }
  }
  return { success: false, error: 'Data tidak ditemukan' };
}

function prosemList(protaId) {
  const data = sheetToObjects('Prosem').filter(function(r) { return r.ProtaID === protaId; });
  return { success: true, data: data };
}

function prosemSimpan(params) {
  // Upsert per (ProtaID, Bulan, Minggu): tandai/batalkan centang minggu tersebut untuk materi ini.
  const sheet = getSheet('Prosem') || setupSheetGeneric_('Prosem', ['ID', 'ProtaID', 'Semester', 'Bulan', 'Minggu', 'Tercentang', 'Keterangan']);
  const data = sheet.getDataRange().getValues();
  const minggu = String(params.minggu);
  for (let i = 1; i < data.length; i++) {
    if (data[i][1] === params.protaId && data[i][3] === params.bulan && String(data[i][4]) === minggu) {
      sheet.getRange(i + 1, 6).setValue(params.tercentang ? 'v' : '');
      return { success: true, message: 'Prosem diperbarui' };
    }
  }
  const id = 'PSM' + new Date().getTime();
  sheet.appendRow([id, params.protaId, String(params.semester || ''), params.bulan, minggu, params.tercentang ? 'v' : '', params.keterangan || '']);
  return { success: true, message: 'Prosem tersimpan', id: id };
}

function prosemGrid(params) {
  // Menyusun tabel Prosem gaya "grid mingguan per bulan", mirip Dokumen 3 (Prosem) pada berkas Word:
  // baris = materi (dari Prota) untuk semester terpilih, kolom = minggu-minggu tiap bulan (dari KalenderEfektif).
  const kalender = sheetToObjects('KalenderEfektif').filter(function(r) {
    return r.TahunAjaran === params.tahunAjaran && String(r.Semester) === String(params.semester);
  });
  const bulanList = kalender.map(function(r) {
    return { bulan: r.Bulan, mingguEfektif: Number(r.MingguEfektif) || 0 };
  });

  const prota = sheetToObjects('Prota').filter(function(r) {
    return r.NIPGuru === params.nip && r.Mapel === params.mapel && r.Kelas === params.kelas &&
      r.TahunAjaran === params.tahunAjaran && String(r.Semester) === String(params.semester);
  });
  prota.sort(function(a, b) { return Number(a.NoUrut) - Number(b.NoUrut); });

  const idSet = {};
  prota.forEach(function(p) { idSet[p.ID] = true; });
  const prosemRows = sheetToObjects('Prosem').filter(function(r) { return idSet[r.ProtaID]; });
  const peta = {}; // key: ProtaID|Bulan|Minggu -> true kalau tercentang
  prosemRows.forEach(function(r) {
    if (String(r.Tercentang) === 'v' || r.Tercentang === true) {
      peta[r.ProtaID + '|' + r.Bulan + '|' + String(r.Minggu)] = true;
    }
  });

  const materi = prota.map(function(p) {
    const minggu = {};
    bulanList.forEach(function(b) {
      for (let m = 1; m <= b.mingguEfektif; m++) {
        minggu[b.bulan + '-' + m] = !!peta[p.ID + '|' + b.bulan + '|' + m];
      }
    });
    return { protaId: p.ID, materiPokok: p.MateriPokok, alokasiJP: p.AlokasiJP, keterangan: p.Keterangan || '', minggu: minggu };
  });

  return { success: true, data: { bulanList: bulanList, materi: materi } };
}

function perangkatAjarList(params) {
  let data = sheetToObjects('PerangkatAjar');
  data = data.filter(function(r) {
    return r.NIPGuru === params.nip && r.Mapel === params.mapel && r.Kelas === params.kelas &&
      r.TahunAjaran === params.tahunAjaran && (!params.semester || r.Semester === params.semester);
  });
  return { success: true, data: data };
}

function perangkatAjarSimpan(params) {
  const sheet = getSheet('PerangkatAjar') || setupSheetGeneric_('PerangkatAjar', ['ID', 'NIPGuru', 'Mapel', 'Kelas', 'TahunAjaran', 'Semester', 'Elemen', 'CP', 'ATP', 'KKTP', 'TP', 'Pertemuan', 'KKTPAngka']);
  const id = 'PA' + new Date().getTime();
  sheet.appendRow([id, params.nip, params.mapel, params.kelas, params.tahunAjaran, params.semester, params.elemen || '', params.cp || '', params.atp || '', params.kktp || '', params.tp || '', params.pertemuan || '', params.kktpAngka || '']);
  return { success: true, message: 'Data tersimpan', id: id };
}

function perangkatAjarHapus(id) {
  const sheet = getSheet('PerangkatAjar');
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] == id) { sheet.deleteRow(i + 1); return { success: true, message: 'Data dihapus' }; }
  }
  return { success: false, error: 'Data tidak ditemukan' };
}

// --- CATATAN WALI KELAS ---
function catatanWaliKelasList(params) {
  if (!params.kelas || !params.semester || !params.tahunAjaran) {
    return { success: false, error: 'Kelas/semester/tahun ajaran wajib diisi' };
  }
  const siswa = sheetToObjects('Siswa').filter(s => s.Kelas === params.kelas);
  const sheet = getSheet('CatatanWaliKelas') || setupSheetGeneric_('CatatanWaliKelas', ['ID', 'NISN', 'Kelas', 'Semester', 'TahunAjaran', 'Catatan', 'NIPGuru', 'Ekstrakurikuler', 'MapelPilihan']);
  const catatanSemua = sheetToObjects('CatatanWaliKelas').filter(c =>
    String(c.Semester) === String(params.semester) && String(c.TahunAjaran) === String(params.tahunAjaran)
  );
  const peta = {};
  catatanSemua.forEach(c => { peta[c.NISN] = c; });
  // Mapel Pilihan: kalau semester ini kosong, tampilkan yang sudah diisi di semester lain (tahun ajaran sama).
  const pilihanLain = {};
  sheetToObjects('CatatanWaliKelas').forEach(c => {
    if (String(c.TahunAjaran) === String(params.tahunAjaran) && String(c.MapelPilihan || '').trim() !== '') pilihanLain[c.NISN] = c.MapelPilihan;
  });
  const data = siswa.map(s => ({
    nisn: s.NISN, nama: s.Nama,
    catatan: (peta[s.NISN] && peta[s.NISN].Catatan) || '',
    ekstrakurikuler: (peta[s.NISN] && peta[s.NISN].Ekstrakurikuler) || '',
    mapelPilihan: (peta[s.NISN] && peta[s.NISN].MapelPilihan) || pilihanLain[s.NISN] || ''
  })).sort((a, b) => a.nama.localeCompare(b.nama));
  return { success: true, data: data };
}

function catatanWaliKelasSimpan(params) {
  if (!params.nisn || !params.kelas || !params.semester || !params.nip) {
    return { success: false, error: 'Data tidak lengkap' };
  }
  const tahunAjaran = params.tahunAjaran || getSemesterTahunAktif().tahun;
  const sheet = getSheet('CatatanWaliKelas') || setupSheetGeneric_('CatatanWaliKelas', ['ID', 'NISN', 'Kelas', 'Semester', 'TahunAjaran', 'Catatan', 'NIPGuru', 'Ekstrakurikuler', 'MapelPilihan']);
  const data = sheet.getDataRange().getValues();
  const headers = data[0];
  const idx = {};
  headers.forEach((h, i) => idx[h] = i);

  let rowIndex = -1;
  for (let i = 1; i < data.length; i++) {
    if (String(data[i][idx.NISN]) === String(params.nisn) &&
        String(data[i][idx.Semester]) === String(params.semester) &&
        String(data[i][idx.TahunAjaran]) === String(tahunAjaran)) {
      rowIndex = i; break;
    }
  }

  if (rowIndex === -1) {
    const id = 'CWK' + new Date().getTime() + Math.floor(Math.random() * 1000);
    sheet.appendRow([id, params.nisn, params.kelas, params.semester, tahunAjaran, params.catatan || '', params.nip, params.ekstrakurikuler || '', params.mapelPilihan || '']);
  } else {
    // Hanya menimpa kolom yang memang dikirim (supaya Admin yang hanya isi Mapel Pilihan
    // tidak menghapus Catatan/Ekstrakurikuler yang sudah diisi Wali Kelas, atau sebaliknya).
    if (params.catatan !== undefined) sheet.getRange(rowIndex + 1, idx.Catatan + 1).setValue(params.catatan || '');
    if (params.nip) sheet.getRange(rowIndex + 1, idx.NIPGuru + 1).setValue(params.nip);
    if (idx.Ekstrakurikuler !== undefined && params.ekstrakurikuler !== undefined) {
      sheet.getRange(rowIndex + 1, idx.Ekstrakurikuler + 1).setValue(params.ekstrakurikuler || '');
    }
    if (idx.MapelPilihan !== undefined && params.mapelPilihan !== undefined) {
      sheet.getRange(rowIndex + 1, idx.MapelPilihan + 1).setValue(params.mapelPilihan || '');
    }
  }
  return { success: true, message: 'Catatan tersimpan' };
}

// --- CAPAIAN TP OTOMATIS (bandingkan Nilai TP dengan KKTP di Perangkat Ajar) ---
function capaianTPList(params) {
  if (!params.kelas || !params.mapel || !params.semester || !params.tahunAjaran) {
    return { success: false, error: 'Mapel/kelas/semester/tahun ajaran wajib diisi' };
  }
  const paRows = sheetToObjects('PerangkatAjar').filter(p =>
    p.Mapel === params.mapel && p.Kelas === params.kelas &&
    String(p.Semester) === String(params.semester) && p.TahunAjaran === params.tahunAjaran &&
    String(p.TP || '').trim() !== ''
  );
  if (!paRows.length) {
    return { success: true, jumlahTP: 0, data: [] };
  }

  const siswa = sheetToObjects('Siswa').filter(s => s.Kelas === params.kelas);
  const nilaiSemua = sheetToObjects('Nilai').filter(n =>
    n.Mapel === params.mapel && String(n.Semester) === String(params.semester) && n.TahunAjaran === params.tahunAjaran
  );
  const petaNilai = {};
  nilaiSemua.forEach(n => { petaNilai[n.NISN] = n; });

  const data = siswa.map(s => {
    const n = petaNilai[s.NISN] || {};
    const tpList = paRows.map((p, i) => {
      const kolom = 'TP' + (i + 1);
      const rataKolom = rataTP_(n, kolom);
      const nilaiTP = (rataKolom === null) ? '' : rataKolom;
      const kktpNum = parseFloat(p.KKTPAngka);
      let nilaiNum = (rataKolom === null) ? NaN : rataKolom;
      // Kalau belum ada input nilai per-TP (mis. hasil import kolektif yang cuma punya NilaiAkhir),
      // pakai NilaiAkhir mapel itu sebagai acuan tercapai/belum tercapai untuk tiap TP-nya.
      if (isNaN(nilaiNum)) nilaiNum = parseFloat(n.NilaiAkhir);
      let status = '-';
      if (!isNaN(nilaiNum) && !isNaN(kktpNum)) {
        status = nilaiNum >= kktpNum ? 'Tercapai' : 'Belum Tercapai';
      }
      return { tp: p.TP, kktp: p.KKTPAngka, nilai: (nilaiTP === undefined || nilaiTP === '') ? '-' : nilaiTP, status: status };
    });
    return { nisn: s.NISN, nama: s.Nama, tpList: tpList };
  }).sort((a, b) => a.nama.localeCompare(b.nama));

  return { success: true, jumlahTP: paRows.length, data: data };
}

// --- RAPOR PESERTA DIDIK (dicetak oleh Wali Kelas) ---
/** Fase Kurikulum Merdeka dari tingkat kelas: X = E, XI/XII = F. */
function faseDariKelas_(kelas) {
  const tingkat = String(kelas || '').split('-')[0].trim().toUpperCase();
  if (tingkat === 'X') return 'E';
  if (tingkat === 'XI' || tingkat === 'XII') return 'F';
  return '';
}

/** Nomor semester romawi di rapor, berjalan 1-6 sesuai tingkat: X=I/II, XI=III/IV, XII=V/VI. */
function semesterRomawiRapor_(kelas, semester) {
  const tingkat = String(kelas || '').split('-')[0].trim().toUpperCase();
  const genap = String(semester) === '2';
  if (tingkat === 'X') return genap ? 'II' : 'I';
  if (tingkat === 'XI') return genap ? 'IV' : 'III';
  if (tingkat === 'XII') return genap ? 'VI' : 'V';
  return String(semester);
}

/** Urutan baku mata pelajaran di rapor resmi (sesuai contoh RAPOR_KELAS_X_1_SEMESTER_1). Dicocokkan longgar (kata kunci, tanpa pandang huruf besar/kecil). */
const MAPEL_URUTAN_BAKU = [
  ['pai', 'pendidikan agama', 'agama islam', 'agama kristen', 'agama katolik', 'agama hindu', 'agama budha'],
  ['pkn', 'pancasila', 'kewarganegaraan'],
  ['b. indonesia', 'b indonesia', 'bahasa indonesia'],
  ['b. inggris', 'b inggris', 'bahasa inggris'],
  ['matematika'],
  ['fisika'],
  ['biologi'],
  ['kimia'],
  ['ekonomi'],
  ['geografi'],
  ['sejarah'],
  ['sosiologi'],
  ['informatika'],
  ['koding'],
  ['seni budaya', 'seni'],
  ['prakarya', 'kewirausahaan'],
  ['pjok', 'jasmani', 'olahraga'],
  ['bta', 'baca tulis', "qur'an", 'quran']
];
function urutanBakuMapel_(mapel) {
  const m = String(mapel || '').toLowerCase().trim();
  for (let i = 0; i < MAPEL_URUTAN_BAKU.length; i++) {
    if (MAPEL_URUTAN_BAKU[i].some(function(k) { return m.indexOf(k) !== -1; })) return i + 1;
  }
  return 999;
}

/** Tanggal dari Pengaturan bisa terbaca sebagai Date (kalau Sheet mengubah teks jadi tanggal) -> tulis "19 Desember 2026". */
function tanggalIndo_(v) {
  if (!v) return '';
  if (Object.prototype.toString.call(v) === '[object Date]') {
    const bln = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
    const d = Utilities.formatDate(v, 'Asia/Jayapura', 'd-M-yyyy').split('-');
    return d[0] + ' ' + bln[parseInt(d[1], 10) - 1] + ' ' + d[2];
  }
  return String(v);
}

/** Samakan penulisan nama mapel yang sama (cth. "SEJARAH TINGKAT LANJUT" = "SEJARAH T.L" di Jadwal). */
function canonMapel_(m) {
  const t = String(m || '').trim();
  if (/^sejarah\s+(tingkat\s+lanjut|t\.?\s?l\.?)$/i.test(t)) return 'SEJARAH T.L';
  return t;
}

// =====================================================
// LEGER NILAI (Admin) — lihat, ubah, hapus nilai semua siswa per kelas
// =====================================================
function adminLegerNilai(params) {
  const kelas = String(params.kelas || '').trim();
  const semester = normSemesterNilai_(params.semester || '1');
  const ta = String(params.tahunAjaran || '').trim();
  if (!kelas) return { success: false, error: 'Pilih kelas dulu' };
  const siswa = sheetToObjects('Siswa').filter(x => String(x.Kelas) === kelas)
    .sort((x, y) => String(x.Nama).localeCompare(String(y.Nama)));
  const nisnSet = {}; siswa.forEach(x => { nisnSet[String(x.NISN)] = true; });
  const rows = sheetToObjects('Nilai').filter(n => nisnSet[String(n.NISN)] &&
    normSemesterNilai_(n.Semester) === semester && (!ta || String(n.TahunAjaran) === ta));
  const tingkatXI = /^XI/i.test(kelas);
  const mapelSet = {};
  const nilai = [];
  rows.forEach(n => {
    const mc = canonMapel_(n.Mapel);
    if (tingkatXI && String(mc).toUpperCase() === 'KODING') return; // Koding hanya Kelas X
    mapelSet[mc] = true;
    nilai.push({
      nisn: String(n.NISN), mapel: mc, mapelAsli: String(n.Mapel), nilaiAkhir: n.NilaiAkhir,
      tercapai: n.CapaianTercapai || '', belum: n.CapaianBelum || '', diinputOleh: n.DiinputOleh || ''
    });
  });
  const mapel = Object.keys(mapelSet).sort((x, y) => urutanBakuMapel_(x) - urutanBakuMapel_(y));
  return { success: true, siswa: siswa.map(x => ({ nisn: String(x.NISN), nama: x.Nama })), mapel: mapel, nilai: nilai };
}
function cariBarisNilai_(data, idx, nisn, mapel, semester, ta) {
  const mc = canonMapel_(mapel).toUpperCase();
  for (let i = 1; i < data.length; i++) {
    if (String(data[i][idx.NISN]) === String(nisn) &&
        canonMapel_(data[i][idx.Mapel]).toUpperCase() === mc &&
        normSemesterNilai_(data[i][idx.Semester]) === semester &&
        String(data[i][idx.TahunAjaran]) === String(ta)) return i;
  }
  return -1;
}
function adminNilaiSimpan(params) {
  const nisn = String(params.nisn || '').trim(), mapel = String(params.mapel || '').trim();
  const semester = normSemesterNilai_(params.semester), ta = String(params.tahunAjaran || '').trim();
  if (!nisn || !mapel || !ta) return { success: false, error: 'Data nilai tidak lengkap' };
  const nilaiAkhir = String(params.nilaiAkhir === undefined ? '' : params.nilaiAkhir).trim();
  if (nilaiAkhir !== '' && (isNaN(Number(nilaiAkhir)) || Number(nilaiAkhir) < 0 || Number(nilaiAkhir) > 100)) {
    return { success: false, error: 'Nilai harus angka 0-100' };
  }
  const sheet = getSheet('Nilai');
  const data = sheet.getDataRange().getValues();
  const headers = data[0]; const idx = {};
  headers.forEach((h, i) => idx[h] = i);
  const r = cariBarisNilai_(data, idx, nisn, mapel, semester, ta);
  const nilaiVal = nilaiAkhir === '' ? '' : Number(nilaiAkhir);
  if (r === -1) {
    const baris = headers.map(() => '');
    baris[idx.NISN] = nisn; baris[idx.Mapel] = mapel; baris[idx.Semester] = semester; baris[idx.TahunAjaran] = ta;
    baris[idx.NilaiAkhir] = nilaiVal; baris[idx.DiinputOleh] = 'ADMIN';
    baris[idx.CapaianTercapai] = params.tercapai || ''; baris[idx.CapaianBelum] = params.belum || '';
    const rowNum = sheet.getLastRow() + 1;
    sheet.getRange(rowNum, idx.NISN + 1).setNumberFormat('@');
    sheet.getRange(rowNum, 1, 1, headers.length).setValues([baris]);
  } else {
    sheet.getRange(r + 1, idx.NilaiAkhir + 1).setValue(nilaiVal);
    sheet.getRange(r + 1, idx.CapaianTercapai + 1).setValue(params.tercapai || '');
    sheet.getRange(r + 1, idx.CapaianBelum + 1).setValue(params.belum || '');
    sheet.getRange(r + 1, idx.DiinputOleh + 1).setValue('ADMIN');
  }
  return { success: true, message: 'Nilai tersimpan' };
}
function adminNilaiHapus(params) {
  const sheet = getSheet('Nilai');
  const data = sheet.getDataRange().getValues();
  const headers = data[0]; const idx = {};
  headers.forEach((h, i) => idx[h] = i);
  const r = cariBarisNilai_(data, idx, params.nisn, params.mapel, normSemesterNilai_(params.semester), params.tahunAjaran);
  if (r === -1) return { success: false, error: 'Data nilai tidak ditemukan' };
  sheet.deleteRow(r + 1);
  return { success: true, message: 'Nilai dihapus' };
}

/** Mapel non-rapor (tidak muncul di rapor): Literasi, Numerasi, BK Klasikal. Kecuali sudah punya nilai. */
function bukanMapelRapor_(mapel) {
  const m = String(mapel || '').toLowerCase().trim();
  return m === 'literasi' || m === 'numerasi' || m.indexOf('klasikal') !== -1;
}

/** Nama mapel lengkap untuk tampilan rapor (data di sheet tetap singkatan baku). */
function namaTampilMapel_(mapel) {
  const peta = {
    'PAI': 'Pendidikan Agama Islam dan Budi Pekerti',
    'PKN': 'Pendidikan Pancasila',
    'B. INDONESIA': 'Bahasa Indonesia',
    'B. INGGRIS': 'Bahasa Inggris',
    'PJOK': 'Pendidikan Jasmani, Olahraga, dan Kesehatan',
    'BTA': "Baca Tulis Al-Qur'an",
    'SEJARAH T.L': 'Sejarah Tingkat Lanjut',
    'SEJARAH TL': 'Sejarah Tingkat Lanjut'
  };
  const k = String(mapel || '').toUpperCase().trim();
  if (peta[k]) return peta[k];
  // Selain singkatan di atas: huruf awal kapital tiap kata (SENI BUDAYA -> Seni Budaya)
  return k.toLowerCase().replace(/(^|\s)([a-z])/g, function(_, a, b) { return a + b.toUpperCase(); });
}

function raporSiswa(params) {
  if (!params.nisn || !params.semester || !params.tahunAjaran) {
    return { success: false, error: 'Siswa/semester/tahun ajaran wajib diisi' };
  }
  const siswa = sheetToObjects('Siswa').find(s => String(s.NISN) === String(params.nisn));
  if (!siswa) {
    return { success: false, error: 'Data siswa tidak ditemukan' };
  }

  // --- Catatan Wali Kelas (diambil lebih awal karena juga menyimpan Mapel Pilihan siswa XI/XII) ---
  const catatanRow = sheetToObjects('CatatanWaliKelas').find(c =>
    String(c.NISN) === String(params.nisn) &&
    String(c.Semester) === String(params.semester) && c.TahunAjaran === params.tahunAjaran
  );

  // --- Daftar mapel siswa ini ---
  // Kalau Wali Kelas/Admin sudah mengisi "Mapel Pilihan" untuk siswa ini (penting untuk Kelas XI/XII yang
  // punya mapel pilihan, misal Fisika vs Geografi), pakai daftar itu. Kalau belum, pakai semua mapel di
  // Jadwal kelasnya (aman untuk Kelas X yang belum ada sistem peminatan).
  let urutanMapel;
  // Kalau semester ini belum diisi, pakai Mapel Pilihan siswa yang sama dari semester lain di tahun ajaran yang sama.
  let pilihanTeks = catatanRow ? String(catatanRow.MapelPilihan || '').trim() : '';
  if (!pilihanTeks) {
    const lain = sheetToObjects('CatatanWaliKelas').find(c =>
      String(c.NISN) === String(params.nisn) && c.TahunAjaran === params.tahunAjaran &&
      String(c.MapelPilihan || '').trim() !== '');
    if (lain) pilihanTeks = String(lain.MapelPilihan).trim();
  }
  if (pilihanTeks) {
    urutanMapel = pilihanTeks.split(',').map(function(m) { return canonMapel_(m); }).filter(Boolean);
  } else {
    const jadwalKelas = sheetToObjects('Jadwal').filter(j => j.Kelas === siswa.Kelas);
    urutanMapel = [];
    jadwalKelas.forEach(j => { const mc = canonMapel_(j.Mapel); if (mc && !bukanMapelRapor_(mc) && urutanMapel.indexOf(mc) === -1) urutanMapel.push(mc); });
  }
  // Urutan tampil pakai urutan BAKU rapor resmi (PAI, PKN, B.Indonesia, dst), bukan urutan asal datanya.
  // Mapel di luar daftar baku (elektif dll) ditaruh di akhir, urut sesuai kemunculan pertamanya.
  urutanMapel.sort((a, b) => urutanBakuMapel_(a) - urutanBakuMapel_(b));

  // --- Nilai + capaian TP (narasi per-TP) per mapel ---
  // Dasarnya daftar mapel di Jadwal kelas ini (supaya baris mapel SELALU tampil walau guru belum input nilai).
  // Mapel yang ada Nilai tapi tak ada di Jadwal tetap ditampilkan, ditaruh di urutan akhir.
  const nilaiRows = sheetToObjects('Nilai').filter(n =>
    String(n.NISN) === String(params.nisn) &&
    String(n.Semester) === String(params.semester) && n.TahunAjaran === params.tahunAjaran
  );
  const nilaiPerMapel = {};
  nilaiRows.forEach(n => { nilaiPerMapel[canonMapel_(n.Mapel)] = n; });
  const daftarMapel = urutanMapel.slice();
  nilaiRows.forEach(n => {
    const mc = canonMapel_(n.Mapel);
    // Siswa yang sudah punya daftar Mapel Pilihan: baris nilai kosong (mapel tidak diambil) tidak ditampilkan.
    if (pilihanTeks && String(n.NilaiAkhir === undefined ? '' : n.NilaiAkhir).trim() === '') return;
    if (daftarMapel.indexOf(mc) === -1) daftarMapel.push(mc);
  });
  // Koding hanya ada di Kelas X; di Kelas XI/XII tidak ditampilkan di rapor.
  if (/^XI/i.test(String(siswa.Kelas || '').trim())) {
    for (let i = daftarMapel.length - 1; i >= 0; i--) { if (String(daftarMapel[i]).trim().toUpperCase() === 'KODING') daftarMapel.splice(i, 1); }
  }
  daftarMapel.sort((a, b) => urutanBakuMapel_(a) - urutanBakuMapel_(b));

  const semuaPA = sheetToObjects('PerangkatAjar');
  let nilai = daftarMapel.map(mapel => {
    const n = nilaiPerMapel[mapel] || null;
    const paRows = semuaPA.filter(p =>
      p.Mapel === mapel && p.Kelas === siswa.Kelas &&
      String(p.Semester) === String(params.semester) && p.TahunAjaran === params.tahunAjaran &&
      String(p.TP || '').trim() !== ''
    );
    const baris = [];
    // Narasi hasil impor rapor (kolom CapaianTercapai/CapaianBelum di sheet Nilai) didahulukan.
    const narTercapai = n ? String(n.CapaianTercapai || '').trim() : '';
    const narBelum = n ? String(n.CapaianBelum || '').trim() : '';
    if (narTercapai || narBelum) {
      if (narTercapai) baris.push(narTercapai);
      if (narBelum) baris.push(narBelum);
    } else paRows.forEach((p, i) => {
      if (!n) return;
      const kolom = 'TP' + (i + 1);
      const rataKolom = rataTP_(n, kolom);
      let nilaiNum = (rataKolom === null) ? NaN : rataKolom;
      // Kalau belum ada input nilai per-TP (mis. hasil import kolektif yang cuma punya NilaiAkhir),
      // pakai NilaiAkhir mapel itu: di bawah KKTP berarti TP belum tercapai, di atas berarti sebaliknya.
      if (isNaN(nilaiNum)) nilaiNum = parseFloat(n.NilaiAkhir);
      const kktpNum = parseFloat(p.KKTPAngka);
      if (isNaN(nilaiNum) || isNaN(kktpNum)) return;
      const frasa = nilaiNum >= kktpNum ? 'menunjukkan pemahaman dalam' : 'membutuhkan bimbingan dalam';
      baris.push(siswa.Nama + ' ' + frasa + ' ' + String(p.TP).trim().replace(/[.,]+$/, '') + ',');
    });
    return {
      mapel: namaTampilMapel_(mapel),
      nilaiAkhir: n ? n.NilaiAkhir : '',
      capaianBaris: baris
    };
  });
  nilai.forEach((n, i) => { n.noMapel = i + 1; });

  // --- Absensi (dihitung dari rentang tanggal semester, karena sheet Absensi belum punya kolom semester) ---
  const rentang = rentangSemester_(params.semester, params.tahunAjaran);
  const absensiRows = sheetToObjects('Absensi').filter(function(a) {
    if (String(a.NISN) !== String(params.nisn)) return false;
    const tgl = (a.Tanggal instanceof Date) ? a.Tanggal : new Date(a.Tanggal);
    if (isNaN(tgl.getTime())) return false;
    return tgl >= rentang.mulai && tgl <= rentang.selesai;
  });
  const absensi = { sakit: 0, izin: 0, alpa: 0 };
  absensiRows.forEach(function(a) {
    const st = String(a.Status || '').toLowerCase();
    if (st.indexOf('sakit') !== -1) absensi.sakit++;
    else if (st.indexOf('izin') !== -1) absensi.izin++;
    else if (st.indexOf('alpa') !== -1 || st.indexOf('tanpa') !== -1) absensi.alpa++;
  });

  // --- Ekstrakurikuler (dari catatanRow yang sudah diambil di atas) ---
  const ekstrakurikuler = [];
  if (catatanRow && catatanRow.Ekstrakurikuler) {
    String(catatanRow.Ekstrakurikuler).split('\n').forEach(function(baris) {
      baris = baris.trim();
      if (!baris) return;
      const parts = baris.split(':');
      const nama = parts[0] ? parts[0].trim() : baris;
      const ket = parts.length > 1 ? parts.slice(1).join(':').trim() : 'Baik';
      ekstrakurikuler.push({ nama: nama, keterangan: ket || 'Baik' });
    });
  }

  // --- Wali Kelas & Kepala Sekolah (untuk tanda tangan) ---
  const semuaGuru = sheetToObjects('Guru');
  const waliKelasGuru = semuaGuru.find(g => g.KelasWali === siswa.Kelas);
  const kepsek = semuaGuru.find(g => String(g.JenisTugas || '').trim() === 'Kepala Sekolah');

  // --- Tempat & tanggal cetak rapor (Pengaturan Admin) ---
  const pengaturan = sheetToObjects('Pengaturan');
  const ambilPengaturan = (key) => { const p = pengaturan.find(x => x.Key === key); return p ? p.Value : ''; };

  return {
    success: true,
    siswa: siswa,
    fase: faseDariKelas_(siswa.Kelas),
    semester: params.semester,
    semesterRomawi: semesterRomawiRapor_(siswa.Kelas, params.semester),
    tahunAjaran: params.tahunAjaran,
    nilai: nilai,
    absensi: absensi,
    catatanWali: catatanRow ? catatanRow.Catatan : '',
    ekstrakurikuler: ekstrakurikuler,
    waliKelas: waliKelasGuru ? { nama: waliKelasGuru.Nama, nip: waliKelasGuru.NIP } : null,
    kepalaSekolah: kepsek ? { nama: kepsek.Nama, nip: kepsek.NIP } : null,
    tempatRapor: ambilPengaturan('TempatRapor') || 'Mano',
    tanggalRapor: tanggalIndo_(ambilPengaturan('TanggalRapor')),
    orangTuaNama: siswa.NamaAyah || siswa.NamaOrangTuaWali || siswa.NamaIbu || siswa.NamaWali || ''
  };
}

function setupSheetGeneric_(nama, header) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName(nama);
  if (!sheet) {
    sheet = ss.insertSheet(nama);
    sheet.appendRow(header);
    sheet.setFrozenRows(1);
  }
  return sheet;
}
/**
 * Bangun HTML RPP (mirip tampilan preview di guru.html) untuk dikonversi jadi Google Docs.
 */
function buildRPPHtml(p) {
  const isi = (v) => v ? String(v).replace(/\n/g, '<br>') : '-';
  const bagian = (judul, val) => val ? `<div style="margin-bottom:12px;"><h4 style="font-size:11pt;font-weight:bold;text-decoration:underline;margin-bottom:4px;">${judul}</h4><p style="font-size:11pt;text-align:justify;">${isi(val)}</p></div>` : '';

  const DPL_LABEL = { DPL1:'DPL 1 — Keimanan & Ketakwaan', DPL2:'DPL 2 — Kewargaan', DPL3:'DPL 3 — Penalaran Kritis', DPL4:'DPL 4 — Kreativitas', DPL5:'DPL 5 — Kolaborasi', DPL6:'DPL 6 — Kemandirian', DPL7:'DPL 7 — Kesehatan', DPL8:'DPL 8 — Komunikasi' };
  const dplList = (p.dimensiProfilLulusan || '').split(',').filter(Boolean);
  const dplHtml = dplList.length ? `<div style="margin-bottom:12px;"><h4 style="font-size:11pt;font-weight:bold;text-decoration:underline;">Dimensi Profil Lulusan</h4><p style="font-size:11pt;">${dplList.map(d => DPL_LABEL[d] || d).join(', ')}</p></div>` : '';

  const guru = sheetToObjects('Guru').find(g => String(g.NIP) === String(p.nip));
  const namaGuru = guru ? guru.Nama : '-';
  const tanggal = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

  return `<html><body style="font-family:'Arial Narrow',Arial,sans-serif;font-size:11pt;">
    <h2 style="text-align:center;font-size:14pt;font-weight:bold;margin-bottom:2px;">RENCANA PELAKSANAAN PEMBELAJARAN</h2>
    <p style="text-align:center;font-size:10pt;margin-bottom:16px;">SMA Negeri 30 Halmahera Selatan</p>
    <table style="width:100%;border-collapse:collapse;margin-bottom:14px;font-size:10.5pt;">
      <tr><td style="border:1px solid #999;padding:5px 8px;font-weight:bold;width:170px;">Mata Pelajaran</td><td style="border:1px solid #999;padding:5px 8px;">${isi(p.mapel)}</td></tr>
      <tr><td style="border:1px solid #999;padding:5px 8px;font-weight:bold;">Kelas / Semester</td><td style="border:1px solid #999;padding:5px 8px;">${isi(p.kelas)} / ${isi(p.semester)}</td></tr>
      <tr><td style="border:1px solid #999;padding:5px 8px;font-weight:bold;">Alokasi Waktu</td><td style="border:1px solid #999;padding:5px 8px;">${isi(p.alokasiWaktu)}</td></tr>
      <tr><td style="border:1px solid #999;padding:5px 8px;font-weight:bold;">Model Pembelajaran</td><td style="border:1px solid #999;padding:5px 8px;">${isi(p.modelPembelajaran)}</td></tr>
      <tr><td style="border:1px solid #999;padding:5px 8px;font-weight:bold;">Topik</td><td style="border:1px solid #999;padding:5px 8px;">${isi(p.topik)}</td></tr>
    </table>
    ${bagian('Capaian Pembelajaran', p.capaianPembelajaran)}
    ${bagian('Tujuan Pembelajaran', p.tujuan)}
    ${bagian('Identifikasi Peserta Didik', p.identifikasiPD)}
    ${bagian('Materi Pembelajaran', p.materi)}
    ${bagian('Lintas Disiplin Ilmu', p.lintasDisiplin)}
    ${bagian('Pemanfaatan Lingkungan sebagai Sumber Belajar', p.lingkungan)}
    ${bagian('Kemitraan Pembelajaran', p.kemitraan)}
    ${bagian('Praktik Pedagogis', p.praktikPedagogis)}
    ${bagian('Pemanfaatan Digital', p.pemanfaatanDigital)}
    ${dplHtml}
    ${bagian('A. Kegiatan Awal', p.langkahAwal)}
    ${bagian('B. Memahami', p.langkahMemahami)}
    ${bagian('C. Mengaplikasi', p.langkahMengaplikasi)}
    ${bagian('D. Merefleksi', p.langkahMerefleksi)}
    ${bagian('E. Kegiatan Penutup', p.langkahPenutup)}
    ${bagian('Asesmen Awal', p.asesmenAwal)}
    ${bagian('Asesmen Proses', p.asesmenProses)}
    ${bagian('Asesmen Akhir', p.asesmenAkhir)}
    <table style="width:100%;margin-top:24px;font-size:10.5pt;"><tr>
      <td style="width:50%;"></td>
      <td style="width:50%;text-align:center;">
        Mano, ${tanggal}<br>Guru Mata Pelajaran<br><br><br><br>
        <span style="font-weight:bold;text-decoration:underline;">${namaGuru}</span>
      </td>
    </tr></table>
  </body></html>`;
}

/**
 * Generate RPP jadi Google Docs asli (via Drive API), lalu kembalikan link Word & PDF.
 * File diset "siapa saja dengan link bisa lihat" karena akun guru di portal ini
 * bukan akun Google asli (login custom username/password).
 */
function generateDocRPP(params) {
  if (!params.mapel || !params.kelas || !params.topik) {
    return { success: false, error: 'Mapel, Kelas, dan Topik wajib diisi sebelum unduh dokumen' };
  }
  const html = buildRPPHtml(params);
  const blob = Utilities.newBlob(html, 'text/html', 'sementara.html');
  const resource = {
    name: 'RPP - ' + params.mapel + ' - ' + params.kelas + ' - ' + params.topik,
    mimeType: 'application/vnd.google-apps.document'
  };
  const file = Drive.Files.create(resource, blob, { fields: 'id' });
  const docId = file.id;

  const doc = DocumentApp.openById(docId);
  const body = doc.getBody();
  body.setMarginTop(56.7).setMarginBottom(56.7).setMarginLeft(56.7).setMarginRight(56.7);
  doc.saveAndClose();

  DriveApp.getFileById(docId).setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);

  return {
    success: true,
    urlDoc: 'https://docs.google.com/document/d/' + docId + '/edit',
    urlWord: 'https://docs.google.com/document/d/' + docId + '/export?format=docx',
    urlPdf: 'https://docs.google.com/document/d/' + docId + '/export?format=pdf'
  };
}
function rppList(nip) {
  const data = sheetToObjects('RPP').filter(r => String(r.NIPGuru) === String(nip));
  return { success: true, data };
}

/** Ajukan cuti — status awal selalu "Menunggu", disetujui/ditolak lewat Admin nanti. */
function cutiAjukan(params) {
  if (!params.nip || !params.tanggalMulai || !params.tanggalSelesai || !params.alasan) {
    return { success: false, error: 'Data cuti tidak lengkap' };
  }
  const sheet = getSheet('Cuti');
  sheet.appendRow([params.nip, params.tanggalMulai, params.tanggalSelesai, params.alasan, 'Menunggu']);
  return { success: true, message: 'Pengajuan cuti terkirim' };
}
function cutiList(nip) {
  const data = sheetToObjects('Cuti').filter(c => String(c.NIP) === String(nip));
  return { success: true, data };
}

/** Presensi harian guru sendiri (bukan presensi siswa — sheet terpisah: PresensiGuru). */
function tglPresensiStr_(v) {
  if (v instanceof Date) return Utilities.formatDate(v, 'Asia/Jayapura', 'yyyy-MM-dd');
  return String(v || '');
}
/** Jarak dua titik (meter) — rumus haversine. */
function jarakMeter_(lat1, lng1, lat2, lng2) {
  const R = 6371000, rad = Math.PI / 180;
  const dLat = (lat2 - lat1) * rad, dLng = (lng2 - lng1) * rad;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}
/** Ubah nilai jam dari Pengaturan ("06:30", atau Date jika Sheet mengubahnya jadi jam) menjadi menit sejak 00.00. */
function jamMenit_(v, bawaan) {
  let t = v;
  if (Object.prototype.toString.call(t) === '[object Date]') t = Utilities.formatDate(t, 'Asia/Jayapura', 'HH:mm');
  t = String(t === undefined || t === null || t === '' ? bawaan : t).trim().replace('.', ':');
  const m = t.match(/^(\d{1,2}):(\d{2})/);
  if (!m) return jamMenit_(bawaan, bawaan);
  return parseInt(m[1], 10) * 60 + parseInt(m[2], 10);
}
function presensiDiriInput(params) {
  // Tanggal selalu otomatis hari ini (waktu server, WIT) — tidak diisi manual.
  params.tanggal = Utilities.formatDate(new Date(), 'Asia/Jayapura', 'yyyy-MM-dd');
  if (!params.nip || !params.status) {
    return { success: false, error: 'Data presensi tidak lengkap' };
  }
  const sheet = getSheet('PresensiGuru');
  const sudah = sheetToObjects('PresensiGuru').some(p =>
    String(p.NIP) === String(params.nip) && tglPresensiStr_(p.Tanggal) === params.tanggal);
  if (sudah) return { success: false, error: 'Anda sudah melakukan presensi hari ini' };
  let lat = '', lng = '', jarak = '';
  const pgn = {}; sheetToObjects('Pengaturan').forEach(x => { pgn[x.Key] = x.Value; });
  if (params.status === 'Hadir') {
    // Absen Hadir hanya dibuka pada jam tertentu (waktu WIT). Atur di Pengaturan: JamAbsenMulai & JamAbsenSelesai.
    const mulai = jamMenit_(pgn.JamAbsenMulai, '06:30'), selesai = jamMenit_(pgn.JamAbsenSelesai, '12:30');
    const sekarang = Utilities.formatDate(new Date(), 'Asia/Jayapura', 'HH:mm');
    const menitSkrg = parseInt(sekarang.substr(0, 2), 10) * 60 + parseInt(sekarang.substr(3, 2), 10);
    const fmt = function(m) { return ('0' + Math.floor(m / 60)).slice(-2) + '.' + ('0' + (m % 60)).slice(-2); };
    if (menitSkrg < mulai) return { success: false, error: 'Absen Hadir belum dibuka. Dibuka pukul ' + fmt(mulai) + ' WIT.' };
    if (menitSkrg > selesai) return { success: false, error: 'Absen Hadir sudah ditutup (batas pukul ' + fmt(selesai) + ' WIT). Hubungi Tendik untuk dicatatkan.' };
    // Cek radius lokasi hanya jika diaktifkan: Pengaturan CekLokasi = TRUE (dan LatSekolah/LngSekolah terisi).
    if (String(pgn.CekLokasi || '').toUpperCase() === 'TRUE') {
      const latS = parseFloat(String(pgn.LatSekolah || '').replace(',', '.'));
      const lngS = parseFloat(String(pgn.LngSekolah || '').replace(',', '.'));
      const radius = parseFloat(pgn.RadiusMeter) || 200;
      if (!isNaN(latS) && !isNaN(lngS)) {
        lat = parseFloat(params.lat); lng = parseFloat(params.lng);
        if (isNaN(lat) || isNaN(lng)) return { success: false, error: 'Lokasi tidak terdeteksi. Aktifkan GPS/izin lokasi di browser lalu coba lagi.' };
        jarak = Math.round(jarakMeter_(latS, lngS, lat, lng));
        if (jarak > radius) return { success: false, error: 'Anda berada ' + jarak + ' m dari sekolah. Absen Hadir hanya bisa dalam radius ' + radius + ' m.' };
      }
    }
  }
  sheet.appendRow([params.nip, params.tanggal, params.status, 'Sendiri', lat, lng, jarak]);
  return { success: true, message: 'Presensi tersimpan' };
}
function presensiDiriRekap(nip) {
  const data = sheetToObjects('PresensiGuru').filter(p => String(p.NIP) === String(nip))
    .map(p => ({ Tanggal: tglPresensiStr_(p.Tanggal), Status: p.Status, DicatatOleh: p.DicatatOleh || 'Sendiri' }));
  return { success: true, data };
}
/** Tendik mencatatkan presensi guru yang lupa absen (boleh tanggal lampau). Kalau sudah ada, statusnya diperbarui. */
function presensiGuruTendikCatat(params) {
  if (!params.nip || !params.tanggal || !params.status) {
    return { success: false, error: 'Data presensi tidak lengkap' };
  }
  const sheet = getSheet('PresensiGuru');
  const data = sheet.getDataRange().getValues();
  for (let r = 1; r < data.length; r++) {
    if (String(data[r][0]) === String(params.nip) && tglPresensiStr_(data[r][1]) === params.tanggal) {
      sheet.getRange(r + 1, 3).setValue(params.status);
      sheet.getRange(r + 1, 4).setValue('Tendik');
      return { success: true, message: 'Presensi guru diperbarui' };
    }
  }
  sheet.appendRow([params.nip, params.tanggal, params.status, 'Tendik']);
  return { success: true, message: 'Presensi guru tersimpan' };
}
/** Rekap presensi semua guru (untuk Tendik), opsional rentang tanggal dari–sampai (yyyy-MM-dd). */
function presensiGuruSemua(params) {
  const namaByNip = {};
  sheetToObjects('Guru').forEach(g => { namaByNip[String(g.NIP)] = g.Nama; });
  const data = sheetToObjects('PresensiGuru').map(p => ({
    NIP: p.NIP, Nama: namaByNip[String(p.NIP)] || String(p.NIP),
    Tanggal: tglPresensiStr_(p.Tanggal), Status: p.Status, DicatatOleh: p.DicatatOleh || 'Sendiri'
  })).filter(p => (!params.dari || p.Tanggal >= params.dari) && (!params.sampai || p.Tanggal <= params.sampai))
    .sort((a, b) => a.Tanggal < b.Tanggal ? 1 : -1);
  return { success: true, data };
}

/** Daftar siswa asuh milik satu guru (relasi diatur lewat sheet GuruWaliSiswa). */
function siswaAsuhList(nip) {
  const relasi = sheetToObjects('GuruWaliSiswa').filter(r => String(r.NIPGuru) === String(nip));
  const nisnList = relasi.map(r => r.NISN);
  const siswa = sheetToObjects('Siswa').filter(s => nisnList.includes(s.NISN));
  return { success: true, data: siswa };
}

/** Simpan catatan perkembangan untuk satu siswa asuh. */
function catatanPerkembanganSave(params) {
  if (!params.nisn || !params.nip || !params.catatan) {
    return { success: false, error: 'Data catatan tidak lengkap' };
  }
  const sheet = getSheet('CatatanPerkembangan');
  const id = 'CP-' + new Date().getTime();
  const tanggal = new Date().toISOString().slice(0, 10);
  sheet.appendRow([id, params.nisn, params.nip, tanggal, params.catatan]);
  return { success: true, message: 'Catatan tersimpan' };
}

/** Riwayat catatan perkembangan satu siswa (dari guru manapun yang pernah menulis). */
function catatanPerkembanganList(nisn) {
  const data = sheetToObjects('CatatanPerkembangan').filter(c => String(c.NISN) === String(nisn));
  data.sort((a, b) => new Date(b.Tanggal) - new Date(a.Tanggal));
  return { success: true, data };
}

/** Simpan satu entri jurnal mengajar harian. */
function jurnalSave(params) {
  if (!params.nip || !params.tanggal || !params.kelas || !params.mapel || !params.materi) {
    return { success: false, error: 'Tanggal, Kelas, Mapel, dan Materi wajib diisi' };
  }
  const sheet = getSheet('JurnalMengajar');
  const id = 'JRN-' + new Date().getTime();
  sheet.appendRow([
    id, params.nip, params.tanggal, params.kelas, params.mapel,
    params.jamKe || '', params.materi, params.kegiatan || '', params.siswaTidakHadir || '', params.catatan || ''
  ]);
  return { success: true, message: 'Jurnal tersimpan' };
}

/** Riwayat jurnal mengajar milik satu guru, terbaru dulu. */
function jurnalList(nip) {
  const data = sheetToObjects('JurnalMengajar').filter(j => String(j.NIPGuru) === String(nip));
  data.sort((a, b) => new Date(b.Tanggal) - new Date(a.Tanggal));
  return { success: true, data };
}

/** Simpan satu link materi/tugas. */
function materiSave(params) {
  if (!params.nip || !params.mapel || !params.kelas || !params.judul || !params.link) {
    return { success: false, error: 'Mapel, Kelas, Judul, dan Link wajib diisi' };
  }
  const sheet = getSheet('BankMateri');
  const id = 'MTR-' + new Date().getTime();
  const tanggal = new Date().toISOString().slice(0, 10);
  sheet.appendRow([id, params.nip, params.mapel, params.kelas, params.judul, params.link, tanggal]);
  return { success: true, message: 'Materi tersimpan' };
}

/** Daftar materi milik satu guru, terbaru dulu. */
function materiList(nip) {
  const data = sheetToObjects('BankMateri').filter(m => String(m.NIPGuru) === String(nip));
  data.sort((a, b) => new Date(b.Tanggal) - new Date(a.Tanggal));
  return { success: true, data };
}

// --- TENDIK ---
function suratTUSave(params) { /* TODO */ return { success: false, error: 'Belum diimplementasi' }; }
function suratTUList(jenis) { /* TODO */ return { success: true, data: [] }; }
function bukuList() { return { success: true, data: sheetToObjects('Buku') }; }
function bukuSave(params) { /* TODO */ return { success: false, error: 'Belum diimplementasi' }; }
function peminjamanPinjam(params) { /* TODO */ return { success: false, error: 'Belum diimplementasi' }; }
function peminjamanKembalikan(id) { /* TODO */ return { success: false, error: 'Belum diimplementasi' }; }
function inventarisList() { return { success: true, data: sheetToObjects('Inventaris') }; }

// --- SISWA / ORANG TUA (read-only, filter by NISN) ---
function nilaiByNISN(nisn) {
  const data = sheetToObjects('Nilai').filter(n => n.NISN === nisn);
  return { success: true, data };
}
function absensiByNISN(nisn) {
  const data = sheetToObjects('Absensi').filter(a => a.NISN === nisn);
  return { success: true, data };
}
function jadwalByKelas(kelas) {
  const data = sheetToObjects('Jadwal').filter(j => j.Kelas === kelas);
  return { success: true, data };
}
function anakByUsername(username) {
  const relasi = sheetToObjects('OrtuSiswa').filter(r => r.UsernameOrtu === username);
  const nisnList = relasi.map(r => r.NISNAnak);
  const siswa = sheetToObjects('Siswa').filter(s => nisnList.includes(s.NISN));
  return { success: true, data: siswa };
}

// ===================== TENDIK: AGENDA SURAT =====================
function agendaSuratList(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('AgendaSurat');
  var data = sheet.getDataRange().getValues();
  var headers = data[0];
  var rows = [];
  for (var i = 1; i < data.length; i++) {
    var obj = {};
    for (var j = 0; j < headers.length; j++) { obj[headers[j]] = data[i][j]; }
    rows.push(obj);
  }
  var p = e.parameter;
  if (p.jenis) { rows = rows.filter(function(r) { return r.Jenis === p.jenis; }); }
  rows.sort(function(a, b) { return new Date(b.Tanggal) - new Date(a.Tanggal); });
  return { success: true, data: rows };
}

function agendaSuratSimpan(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('AgendaSurat');
  var p = e.parameter;
  if (p.id) {
    var data = sheet.getDataRange().getValues();
    for (var i = 1; i < data.length; i++) {
      if (String(data[i][0]) === String(p.id)) {
        sheet.getRange(i + 1, 1, 1, 9).setValues([[p.id, p.tanggal, p.jenis, p.nomorSurat, p.perihal, p.asalTujuan, p.sifat, p.keterangan, p.pic]]);
        return { success: true, message: 'Data berhasil diperbarui' };
      }
    }
  }
  var id = 'AS' + new Date().getTime();
  sheet.appendRow([id, p.tanggal, p.jenis, p.nomorSurat, p.perihal, p.asalTujuan, p.sifat, p.keterangan, p.pic]);
  return { success: true, message: 'Data berhasil disimpan' };
}

function agendaSuratHapus(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('AgendaSurat');
  var data = sheet.getDataRange().getValues();
  for (var i = 1; i < data.length; i++) {
    if (String(data[i][0]) === String(e.parameter.id)) {
      sheet.deleteRow(i + 1);
      return { success: true, message: 'Data berhasil dihapus' };
    }
  }
  return { success: false, error: 'Data tidak ditemukan' };
}

// ===================== TENDIK: ARSIP SURAT =====================
function arsipSuratList(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('ArsipSurat');
  var data = sheet.getDataRange().getValues();
  var headers = data[0];
  var rows = [];
  for (var i = 1; i < data.length; i++) {
    var obj = {};
    for (var j = 0; j < headers.length; j++) { obj[headers[j]] = data[i][j]; }
    rows.push(obj);
  }
  var p = e.parameter;
  if (p.kategori) { rows = rows.filter(function(r) { return r.Kategori === p.kategori; }); }
  if (p.tahun) { rows = rows.filter(function(r) { return String(r.TahunArsip) === String(p.tahun); }); }
  return { success: true, data: rows };
}

function arsipSuratSimpan(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('ArsipSurat');
  var p = e.parameter;
  if (p.id) {
    var data = sheet.getDataRange().getValues();
    for (var i = 1; i < data.length; i++) {
      if (String(data[i][0]) === String(p.id)) {
        sheet.getRange(i + 1, 1, 1, 6).setValues([[p.id, p.kategori, p.judul, p.tahunArsip, p.link, p.keterangan]]);
        return { success: true, message: 'Data berhasil diperbarui' };
      }
    }
  }
  var id = 'AR' + new Date().getTime();
  sheet.appendRow([id, p.kategori, p.judul, p.tahunArsip, p.link, p.keterangan]);
  return { success: true, message: 'Data berhasil disimpan' };
}

function arsipSuratHapus(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('ArsipSurat');
  var data = sheet.getDataRange().getValues();
  for (var i = 1; i < data.length; i++) {
    if (String(data[i][0]) === String(e.parameter.id)) {
      sheet.deleteRow(i + 1);
      return { success: true, message: 'Data berhasil dihapus' };
    }
  }
  return { success: false, error: 'Data tidak ditemukan' };
}

// ===================== TENDIK: SURAT KETERANGAN SISWA =====================
function suratKetSiswaList(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('SuratKetSiswa');
  var data = sheet.getDataRange().getValues();
  var headers = data[0];
  var rows = [];
  for (var i = 1; i < data.length; i++) {
    var obj = {};
    for (var j = 0; j < headers.length; j++) { obj[headers[j]] = data[i][j]; }
    rows.push(obj);
  }
  rows.sort(function(a, b) { return new Date(b.TanggalTerbit) - new Date(a.TanggalTerbit); });
  return { success: true, data: rows };
}

function suratKetSiswaSimpan(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('SuratKetSiswa');
  var p = e.parameter;
  if (p.id) {
    var data = sheet.getDataRange().getValues();
    for (var i = 1; i < data.length; i++) {
      if (String(data[i][0]) === String(p.id)) {
        sheet.getRange(i + 1, 1, 1, 9).setValues([[p.id, p.nisn, p.namaSiswa, p.kelas, p.jenisSurat, p.keperluan, p.tanggalTerbit, p.nomorSurat, p.keterangan]]);
        return { success: true, message: 'Data berhasil diperbarui' };
      }
    }
  }
  var id = 'SK' + new Date().getTime();
  sheet.appendRow([id, p.nisn, p.namaSiswa, p.kelas, p.jenisSurat, p.keperluan, p.tanggalTerbit, p.nomorSurat, p.keterangan]);
  return { success: true, message: 'Data berhasil disimpan' };
}

function suratKetSiswaHapus(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('SuratKetSiswa');
  var data = sheet.getDataRange().getValues();
  for (var i = 1; i < data.length; i++) {
    if (String(data[i][0]) === String(e.parameter.id)) {
      sheet.deleteRow(i + 1);
      return { success: true, message: 'Data berhasil dihapus' };
    }
  }
  return { success: false, error: 'Data tidak ditemukan' };
}

// ===================== TENDIK: PRESENSI STAF =====================
function presensiStafList(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('PresensiStaf');
  var data = sheet.getDataRange().getValues();
  var headers = data[0];
  var rows = [];
  for (var i = 1; i < data.length; i++) {
    var obj = {};
    for (var j = 0; j < headers.length; j++) { obj[headers[j]] = data[i][j]; }
    rows.push(obj);
  }
  var p = e.parameter;
  if (p.dari) { rows = rows.filter(function(r) { return new Date(r.Tanggal) >= new Date(p.dari); }); }
  if (p.sampai) { rows = rows.filter(function(r) { return new Date(r.Tanggal) <= new Date(p.sampai); }); }
  rows.sort(function(a, b) { return new Date(b.Tanggal) - new Date(a.Tanggal); });
  return { success: true, data: rows };
}

function presensiStafSimpan(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('PresensiStaf');
  var p = e.parameter;
  if (p.id) {
    var data = sheet.getDataRange().getValues();
    for (var i = 1; i < data.length; i++) {
      if (String(data[i][0]) === String(p.id)) {
        sheet.getRange(i + 1, 1, 1, 6).setValues([[p.id, p.tanggal, p.namaStaf, p.jabatan, p.status, p.keterangan]]);
        return { success: true, message: 'Data berhasil diperbarui' };
      }
    }
  }
  var id = 'PS' + new Date().getTime();
  sheet.appendRow([id, p.tanggal, p.namaStaf, p.jabatan, p.status, p.keterangan]);
  return { success: true, message: 'Data berhasil disimpan' };
}

function presensiStafHapus(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('PresensiStaf');
  var data = sheet.getDataRange().getValues();
  for (var i = 1; i < data.length; i++) {
    if (String(data[i][0]) === String(e.parameter.id)) {
      sheet.deleteRow(i + 1);
      return { success: true, message: 'Data berhasil dihapus' };
    }
  }
  return { success: false, error: 'Data tidak ditemukan' };
}

// ===================== TENDIK: DATA INVENTARIS =====================
function inventarisList(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('Inventaris');
  var data = sheet.getDataRange().getValues();
  var headers = data[0];
  var rows = [];
  for (var i = 1; i < data.length; i++) {
    var obj = {};
    for (var j = 0; j < headers.length; j++) { obj[headers[j]] = data[i][j]; }
    rows.push(obj);
  }
  var p = e.parameter;
  if (p.kategori) { rows = rows.filter(function(r) { return r.Kategori === p.kategori; }); }
  if (p.kondisi) { rows = rows.filter(function(r) { return r.Kondisi === p.kondisi; }); }
  return { success: true, data: rows };
}

function inventarisSimpan(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('Inventaris');
  var p = e.parameter;
  if (p.id) {
    var data = sheet.getDataRange().getValues();
    for (var i = 1; i < data.length; i++) {
      if (String(data[i][0]) === String(p.id)) {
        sheet.getRange(i + 1, 1, 1, 8).setValues([[p.id, p.namaBarang, p.kategori, p.jumlah, p.kondisi, p.lokasi, p.tanggalCatat, p.keterangan]]);
        return { success: true, message: 'Data berhasil diperbarui' };
      }
    }
  }
  var id = 'INV' + new Date().getTime();
  sheet.appendRow([id, p.namaBarang, p.kategori, p.jumlah, p.kondisi, p.lokasi, p.tanggalCatat, p.keterangan]);
  return { success: true, message: 'Data berhasil disimpan' };
}

function inventarisHapus(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('Inventaris');
  var data = sheet.getDataRange().getValues();
  for (var i = 1; i < data.length; i++) {
    if (String(data[i][0]) === String(e.parameter.id)) {
      sheet.deleteRow(i + 1);
      return { success: true, message: 'Data berhasil dihapus' };
    }
  }
  return { success: false, error: 'Data tidak ditemukan' };
}

// ===================== TENDIK: BUKU TAMU =====================
function bukuTamuList(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('BukuTamu');
  var data = sheet.getDataRange().getValues();
  var headers = data[0];
  var rows = [];
  for (var i = 1; i < data.length; i++) {
    var obj = {};
    for (var j = 0; j < headers.length; j++) { obj[headers[j]] = data[i][j]; }
    rows.push(obj);
  }
  rows.sort(function(a, b) { return new Date(b.Tanggal) - new Date(a.Tanggal); });
  return { success: true, data: rows };
}

function bukuTamuSimpan(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('BukuTamu');
  var p = e.parameter;
  if (p.id) {
    var data = sheet.getDataRange().getValues();
    for (var i = 1; i < data.length; i++) {
      if (String(data[i][0]) === String(p.id)) {
        sheet.getRange(i + 1, 1, 1, 8).setValues([[p.id, p.tanggal, p.namaTamu, p.instansi, p.keperluan, p.jamMasuk, p.jamKeluar, p.keterangan]]);
        return { success: true, message: 'Data berhasil diperbarui' };
      }
    }
  }
  var id = 'BT' + new Date().getTime();
  sheet.appendRow([id, p.tanggal, p.namaTamu, p.instansi, p.keperluan, p.jamMasuk, p.jamKeluar, p.keterangan]);
  return { success: true, message: 'Data berhasil disimpan' };
}

function bukuTamuHapus(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('BukuTamu');
  var data = sheet.getDataRange().getValues();
  for (var i = 1; i < data.length; i++) {
    if (String(data[i][0]) === String(e.parameter.id)) {
      sheet.deleteRow(i + 1);
      return { success: true, message: 'Data berhasil dihapus' };
    }
  }
  return { success: false, error: 'Data tidak ditemukan' };
}

// ===================== TENDIK: SK & SURAT KEPUTUSAN =====================
function skSuratKeputusanList(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('SKSuratKeputusan');
  var data = sheet.getDataRange().getValues();
  var headers = data[0];
  var rows = [];
  for (var i = 1; i < data.length; i++) {
    var obj = {};
    for (var j = 0; j < headers.length; j++) { obj[headers[j]] = data[i][j]; }
    rows.push(obj);
  }
  var p = e.parameter;
  if (p.jenis) { rows = rows.filter(function(r) { return r.JenisSK === p.jenis; }); }
  rows.sort(function(a, b) { return new Date(b.TanggalSK) - new Date(a.TanggalSK); });
  return { success: true, data: rows };
}

function skSuratKeputusanSimpan(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('SKSuratKeputusan');
  var p = e.parameter;
  if (p.id) {
    var data = sheet.getDataRange().getValues();
    for (var i = 1; i < data.length; i++) {
      if (String(data[i][0]) === String(p.id)) {
        sheet.getRange(i + 1, 1, 1, 8).setValues([[p.id, p.nomorSK, p.tentangSK, p.tanggalSK, p.jenisSK, p.pihakTerkait, p.link, p.keterangan]]);
        return { success: true, message: 'Data berhasil diperbarui' };
      }
    }
  }
  var id = 'SKP' + new Date().getTime();
  sheet.appendRow([id, p.nomorSK, p.tentangSK, p.tanggalSK, p.jenisSK, p.pihakTerkait, p.link, p.keterangan]);
  return { success: true, message: 'Data berhasil disimpan' };
}

function skSuratKeputusanHapus(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('SKSuratKeputusan');
  var data = sheet.getDataRange().getValues();
  for (var i = 1; i < data.length; i++) {
    if (String(data[i][0]) === String(e.parameter.id)) {
      sheet.deleteRow(i + 1);
      return { success: true, message: 'Data berhasil dihapus' };
    }
  }
  return { success: false, error: 'Data tidak ditemukan' };
}

// ===================== TENDIK: REKAP MUTASI SISWA =====================
function mutasiSiswaList(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('MutasiSiswa');
  var data = sheet.getDataRange().getValues();
  var headers = data[0];
  var rows = [];
  for (var i = 1; i < data.length; i++) {
    var obj = {};
    for (var j = 0; j < headers.length; j++) { obj[headers[j]] = data[i][j]; }
    rows.push(obj);
  }
  var p = e.parameter;
  if (p.jenis) { rows = rows.filter(function(r) { return r.JenisMutasi === p.jenis; }); }
  rows.sort(function(a, b) { return new Date(b.TanggalMutasi) - new Date(a.TanggalMutasi); });
  return { success: true, data: rows };
}

function mutasiSiswaSimpan(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('MutasiSiswa');
  var p = e.parameter;
  if (p.id) {
    var data = sheet.getDataRange().getValues();
    for (var i = 1; i < data.length; i++) {
      if (String(data[i][0]) === String(p.id)) {
        sheet.getRange(i + 1, 1, 1, 9).setValues([[p.id, p.nisn, p.namaSiswa, p.kelasAsal, p.jenisMutasi, p.tanggalMutasi, p.sekolahTujuanAsal, p.alasan, p.keterangan]]);
        return { success: true, message: 'Data berhasil diperbarui' };
      }
    }
  }
  var id = 'MUT' + new Date().getTime();
  sheet.appendRow([id, p.nisn, p.namaSiswa, p.kelasAsal, p.jenisMutasi, p.tanggalMutasi, p.sekolahTujuanAsal, p.alasan, p.keterangan]);
  return { success: true, message: 'Data berhasil disimpan' };
}

function mutasiSiswaHapus(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('MutasiSiswa');
  var data = sheet.getDataRange().getValues();
  for (var i = 1; i < data.length; i++) {
    if (String(data[i][0]) === String(e.parameter.id)) {
      sheet.deleteRow(i + 1);
      return { success: true, message: 'Data berhasil dihapus' };
    }
  }
  return { success: false, error: 'Data tidak ditemukan' };
}

// ===================== TENDIK: LEGALISIR DOKUMEN =====================
function legalisirDokumenList(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('LegalisirDokumen');
  var data = sheet.getDataRange().getValues();
  var headers = data[0];
  var rows = [];
  for (var i = 1; i < data.length; i++) {
    var obj = {};
    for (var j = 0; j < headers.length; j++) { obj[headers[j]] = data[i][j]; }
    rows.push(obj);
  }
  rows.sort(function(a, b) { return new Date(b.TanggalLegalisir) - new Date(a.TanggalLegalisir); });
  return { success: true, data: rows };
}

function legalisirDokumenSimpan(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('LegalisirDokumen');
  var p = e.parameter;
  if (p.id) {
    var data = sheet.getDataRange().getValues();
    for (var i = 1; i < data.length; i++) {
      if (String(data[i][0]) === String(p.id)) {
        sheet.getRange(i + 1, 1, 1, 8).setValues([[p.id, p.nisn, p.namaSiswa, p.jenisDokumen, p.jumlahLembar, p.tanggalLegalisir, p.pemohon, p.keterangan]]);
        return { success: true, message: 'Data berhasil diperbarui' };
      }
    }
  }
  var id = 'LEG' + new Date().getTime();
  sheet.appendRow([id, p.nisn, p.namaSiswa, p.jenisDokumen, p.jumlahLembar, p.tanggalLegalisir, p.pemohon, p.keterangan]);
  return { success: true, message: 'Data berhasil disimpan' };
}

function legalisirDokumenHapus(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('LegalisirDokumen');
  var data = sheet.getDataRange().getValues();
  for (var i = 1; i < data.length; i++) {
    if (String(data[i][0]) === String(e.parameter.id)) {
      sheet.deleteRow(i + 1);
      return { success: true, message: 'Data berhasil dihapus' };
    }
  }
  return { success: false, error: 'Data tidak ditemukan' };
}

// ===================== TENDIK: DATA KEPEGAWAIAN RINGKAS =====================
function kepegawaianRingkasList(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('KepegawaianRingkas');
  var data = sheet.getDataRange().getValues();
  var headers = data[0];
  var rows = [];
  for (var i = 1; i < data.length; i++) {
    var obj = {};
    for (var j = 0; j < headers.length; j++) { obj[headers[j]] = data[i][j]; }
    rows.push(obj);
  }
  var p = e.parameter;
  if (p.status) { rows = rows.filter(function(r) { return r.StatusKepegawaian === p.status; }); }
  return { success: true, data: rows };
}

function kepegawaianRingkasSimpan(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('KepegawaianRingkas');
  var p = e.parameter;
  if (p.id) {
    var data = sheet.getDataRange().getValues();
    for (var i = 1; i < data.length; i++) {
      if (String(data[i][0]) === String(p.id)) {
        sheet.getRange(i + 1, 1, 1, 8).setValues([[p.id, p.namaLengkap, p.jabatan, p.statusKepegawaian, p.pendidikan, p.nomorHp, p.tanggalMulaiTugas, p.keterangan]]);
        return { success: true, message: 'Data berhasil diperbarui' };
      }
    }
  }
  var id = 'KEP' + new Date().getTime();
  sheet.appendRow([id, p.namaLengkap, p.jabatan, p.statusKepegawaian, p.pendidikan, p.nomorHp, p.tanggalMulaiTugas, p.keterangan]);
  return { success: true, message: 'Data berhasil disimpan' };
}

function kepegawaianRingkasHapus(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('KepegawaianRingkas');
  var data = sheet.getDataRange().getValues();
  for (var i = 1; i < data.length; i++) {
    if (String(data[i][0]) === String(e.parameter.id)) {
      sheet.deleteRow(i + 1);
      return { success: true, message: 'Data berhasil dihapus' };
    }
  }
  return { success: false, error: 'Data tidak ditemukan' };
}

// ===================== TENDIK: AGENDA KEGIATAN SEKOLAH =====================
function agendaKegiatanList(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('AgendaKegiatan');
  var data = sheet.getDataRange().getValues();
  var headers = data[0];
  var rows = [];
  for (var i = 1; i < data.length; i++) {
    var obj = {};
    for (var j = 0; j < headers.length; j++) { obj[headers[j]] = data[i][j]; }
    rows.push(obj);
  }
  rows.sort(function(a, b) { return new Date(a.TanggalMulai) - new Date(b.TanggalMulai); });
  return { success: true, data: rows };
}

function agendaKegiatanSimpan(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('AgendaKegiatan');
  var p = e.parameter;
  if (p.id) {
    var data = sheet.getDataRange().getValues();
    for (var i = 1; i < data.length; i++) {
      if (String(data[i][0]) === String(p.id)) {
        sheet.getRange(i + 1, 1, 1, 7).setValues([[p.id, p.namaKegiatan, p.tanggalMulai, p.tanggalSelesai, p.lokasi, p.penanggungjawab, p.keterangan]]);
        return { success: true, message: 'Data berhasil diperbarui' };
      }
    }
  }
  var id = 'AGK' + new Date().getTime();
  sheet.appendRow([id, p.namaKegiatan, p.tanggalMulai, p.tanggalSelesai, p.lokasi, p.penanggungjawab, p.keterangan]);
  return { success: true, message: 'Data berhasil disimpan' };
}

function agendaKegiatanHapus(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('AgendaKegiatan');
  var data = sheet.getDataRange().getValues();
  for (var i = 1; i < data.length; i++) {
    if (String(data[i][0]) === String(e.parameter.id)) {
      sheet.deleteRow(i + 1);
      return { success: true, message: 'Data berhasil dihapus' };
    }
  }
  return { success: false, error: 'Data tidak ditemukan' };
}

// ===================== TENDIK: PENGAJUAN ATK/SARANA =====================
function pengajuanAtkList(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('PengajuanAtk');
  var data = sheet.getDataRange().getValues();
  var headers = data[0];
  var rows = [];
  for (var i = 1; i < data.length; i++) {
    var obj = {};
    for (var j = 0; j < headers.length; j++) { obj[headers[j]] = data[i][j]; }
    rows.push(obj);
  }
  var p = e.parameter;
  if (p.status) { rows = rows.filter(function(r) { return r.Status === p.status; }); }
  rows.sort(function(a, b) { return new Date(b.TanggalPengajuan) - new Date(a.TanggalPengajuan); });
  return { success: true, data: rows };
}

function pengajuanAtkSimpan(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('PengajuanAtk');
  var p = e.parameter;
  if (p.id) {
    var data = sheet.getDataRange().getValues();
    for (var i = 1; i < data.length; i++) {
      if (String(data[i][0]) === String(p.id)) {
        sheet.getRange(i + 1, 1, 1, 8).setValues([[p.id, p.tanggalPengajuan, p.namaBarang, p.jumlah, p.satuan, p.pemohon, p.status, p.keterangan]]);
        return { success: true, message: 'Data berhasil diperbarui' };
      }
    }
  }
  var id = 'ATK' + new Date().getTime();
  sheet.appendRow([id, p.tanggalPengajuan, p.namaBarang, p.jumlah, p.satuan, p.pemohon, p.status || 'Diajukan', p.keterangan]);
  return { success: true, message: 'Data berhasil disimpan' };
}

function pengajuanAtkHapus(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('PengajuanAtk');
  var data = sheet.getDataRange().getValues();
  for (var i = 1; i < data.length; i++) {
    if (String(data[i][0]) === String(e.parameter.id)) {
      sheet.deleteRow(i + 1);
      return { success: true, message: 'Data berhasil dihapus' };
    }
  }
  return { success: false, error: 'Data tidak ditemukan' };
}

// ===================== TENDIK: DATA BUKU =====================
function bukuPerpusList(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('BukuPerpus');
  var data = sheet.getDataRange().getValues();
  var headers = data[0];
  var rows = [];
  for (var i = 1; i < data.length; i++) {
    var obj = {};
    for (var j = 0; j < headers.length; j++) { obj[headers[j]] = data[i][j]; }
    rows.push(obj);
  }
  var p = e.parameter;
  if (p.kategori) { rows = rows.filter(function(r) { return r.Kategori === p.kategori; }); }
  return { success: true, data: rows };
}

function bukuPerpusSimpan(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('BukuPerpus');
  var p = e.parameter;
  if (p.id) {
    var data = sheet.getDataRange().getValues();
    for (var i = 1; i < data.length; i++) {
      if (String(data[i][0]) === String(p.id)) {
        var tersediaLama = Number(data[i][7]);
        var eksemplarLama = Number(data[i][6]);
        var eksemplarBaru = Number(p.jumlahEksemplar);
        var selisih = eksemplarBaru - eksemplarLama;
        var tersediaBaru = tersediaLama + selisih;
        sheet.getRange(i + 1, 1, 1, 9).setValues([[p.id, p.judul, p.penulis, p.penerbit, p.tahunTerbit, p.kategori, eksemplarBaru, tersediaBaru, p.keterangan]]);
        return { success: true, message: 'Data berhasil diperbarui' };
      }
    }
  }
  var id = 'BUK' + new Date().getTime();
  sheet.appendRow([id, p.judul, p.penulis, p.penerbit, p.tahunTerbit, p.kategori, p.jumlahEksemplar, p.jumlahEksemplar, p.keterangan]);
  return { success: true, message: 'Data berhasil disimpan' };
}

function bukuPerpusHapus(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('BukuPerpus');
  var data = sheet.getDataRange().getValues();
  for (var i = 1; i < data.length; i++) {
    if (String(data[i][0]) === String(e.parameter.id)) {
      sheet.deleteRow(i + 1);
      return { success: true, message: 'Data berhasil dihapus' };
    }
  }
  return { success: false, error: 'Data tidak ditemukan' };
}

// ===================== TENDIK: PEMINJAMAN & PENGEMBALIAN BUKU =====================
function peminjamanList(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('Peminjaman');
  var data = sheet.getDataRange().getValues();
  var headers = data[0];
  var rows = [];
  for (var i = 1; i < data.length; i++) {
    var obj = {};
    for (var j = 0; j < headers.length; j++) { obj[headers[j]] = data[i][j]; }
    rows.push(obj);
  }
  var p = e.parameter;
  if (p.status) { rows = rows.filter(function(r) { return r.Status === p.status; }); }
  rows.sort(function(a, b) { return new Date(b.TanggalPinjam) - new Date(a.TanggalPinjam); });
  return { success: true, data: rows };
}

function peminjamanSimpan(e) {
  var ss = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg');
  var sheet = ss.getSheetByName('Peminjaman');
  var sheetBuku = ss.getSheetByName('BukuPerpus');
  var p = e.parameter;

  if (p.id) {
    var data = sheet.getDataRange().getValues();
    for (var i = 1; i < data.length; i++) {
      if (String(data[i][0]) === String(p.id)) {
        sheet.getRange(i + 1, 1, 1, 10).setValues([[p.id, p.bukuId, p.judulBuku, p.namaPeminjam, p.jenisPeminjam, p.tanggalPinjam, p.tanggalRencanaKembali, data[i][7], data[i][8], p.keterangan]]);
        return { success: true, message: 'Data berhasil diperbarui' };
      }
    }
  }

  var dataBuku = sheetBuku.getDataRange().getValues();
  var barisBuku = -1;
  var tersedia = 0;
  for (var j = 1; j < dataBuku.length; j++) {
    if (String(dataBuku[j][0]) === String(p.bukuId)) { barisBuku = j; tersedia = Number(dataBuku[j][7]); break; }
  }
  if (barisBuku === -1) { return { success: false, error: 'Buku tidak ditemukan' }; }
  if (tersedia <= 0) { return { success: false, error: 'Stok buku ini sedang habis/semua sedang dipinjam' }; }

  sheetBuku.getRange(barisBuku + 1, 8).setValue(tersedia - 1);

  var id = 'PJM' + new Date().getTime();
  sheet.appendRow([id, p.bukuId, p.judulBuku, p.namaPeminjam, p.jenisPeminjam, p.tanggalPinjam, p.tanggalRencanaKembali, '', 'Dipinjam', p.keterangan]);
  return { success: true, message: 'Peminjaman berhasil dicatat' };
}

function peminjamanKembalikan(e) {
  var ss = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg');
  var sheet = ss.getSheetByName('Peminjaman');
  var sheetBuku = ss.getSheetByName('BukuPerpus');
  var data = sheet.getDataRange().getValues();

  for (var i = 1; i < data.length; i++) {
    if (String(data[i][0]) === String(e.parameter.id)) {
      if (data[i][8] === 'Dikembalikan') { return { success: false, error: 'Buku ini sudah tercatat dikembalikan' }; }
      sheet.getRange(i + 1, 8).setValue(new Date());
      sheet.getRange(i + 1, 9).setValue('Dikembalikan');

      var bukuId = data[i][1];
      var dataBuku = sheetBuku.getDataRange().getValues();
      for (var j = 1; j < dataBuku.length; j++) {
        if (String(dataBuku[j][0]) === String(bukuId)) {
          sheetBuku.getRange(j + 1, 8).setValue(Number(dataBuku[j][7]) + 1);
          break;
        }
      }
      return { success: true, message: 'Buku berhasil ditandai dikembalikan' };
    }
  }
  return { success: false, error: 'Data tidak ditemukan' };
}

function peminjamanHapus(e) {
  var ss = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg');
  var sheet = ss.getSheetByName('Peminjaman');
  var sheetBuku = ss.getSheetByName('BukuPerpus');
  var data = sheet.getDataRange().getValues();

  for (var i = 1; i < data.length; i++) {
    if (String(data[i][0]) === String(e.parameter.id)) {
      if (data[i][8] === 'Dipinjam') {
        var bukuId = data[i][1];
        var dataBuku = sheetBuku.getDataRange().getValues();
        for (var j = 1; j < dataBuku.length; j++) {
          if (String(dataBuku[j][0]) === String(bukuId)) {
            sheetBuku.getRange(j + 1, 8).setValue(Number(dataBuku[j][7]) + 1);
            break;
          }
        }
      }
      sheet.deleteRow(i + 1);
      return { success: true, message: 'Data berhasil dihapus' };
    }
  }
  return { success: false, error: 'Data tidak ditemukan' };
}

// ===================== TENDIK: KUNJUNGAN PERPUSTAKAAN =====================
function kunjunganPerpusList(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('KunjunganPerpus');
  var data = sheet.getDataRange().getValues();
  var headers = data[0];
  var rows = [];
  for (var i = 1; i < data.length; i++) {
    var obj = {};
    for (var j = 0; j < headers.length; j++) { obj[headers[j]] = data[i][j]; }
    rows.push(obj);
  }
  rows.sort(function(a, b) { return new Date(b.Tanggal) - new Date(a.Tanggal); });
  return { success: true, data: rows };
}

function kunjunganPerpusSimpan(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('KunjunganPerpus');
  var p = e.parameter;
  if (p.id) {
    var data = sheet.getDataRange().getValues();
    for (var i = 1; i < data.length; i++) {
      if (String(data[i][0]) === String(p.id)) {
        sheet.getRange(i + 1, 1, 1, 7).setValues([[p.id, p.tanggal, p.namaPengunjung, p.jenisPengunjung, p.kelas, p.keperluan, p.keterangan]]);
        return { success: true, message: 'Data berhasil diperbarui' };
      }
    }
  }
  var id = 'KJG' + new Date().getTime();
  sheet.appendRow([id, p.tanggal, p.namaPengunjung, p.jenisPengunjung, p.kelas, p.keperluan, p.keterangan]);
  return { success: true, message: 'Data berhasil disimpan' };
}

function kunjunganPerpusHapus(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('KunjunganPerpus');
  var data = sheet.getDataRange().getValues();
  for (var i = 1; i < data.length; i++) {
    if (String(data[i][0]) === String(e.parameter.id)) {
      sheet.deleteRow(i + 1);
      return { success: true, message: 'Data berhasil dihapus' };
    }
  }
  return { success: false, error: 'Data tidak ditemukan' };
}

// ===================== TENDIK: LAPORAN PERPUSTAKAAN =====================
function laporanPerpusRingkasan(e) {
  var ss = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg');

  var dataBuku = ss.getSheetByName('BukuPerpus').getDataRange().getValues();
  var headerBuku = dataBuku[0];
  var totalJudul = dataBuku.length - 1;
  var totalEksemplar = 0, totalTersedia = 0;
  for (var i = 1; i < dataBuku.length; i++) {
    totalEksemplar += Number(dataBuku[i][headerBuku.indexOf('JumlahEksemplar')]) || 0;
    totalTersedia += Number(dataBuku[i][headerBuku.indexOf('JumlahTersedia')]) || 0;
  }

  var dataPinjam = ss.getSheetByName('Peminjaman').getDataRange().getValues();
  var headerPinjam = dataPinjam[0];
  var sedangDipinjam = 0, totalTransaksi = dataPinjam.length - 1;
  var p = e.parameter;
  var dari = p.dari ? new Date(p.dari) : null;
  var sampai = p.sampai ? new Date(p.sampai) : null;
  var transaksiPeriode = 0;
  for (var j = 1; j < dataPinjam.length; j++) {
    var status = dataPinjam[j][headerPinjam.indexOf('Status')];
    if (status === 'Dipinjam') sedangDipinjam++;
    var tglPinjam = new Date(dataPinjam[j][headerPinjam.indexOf('TanggalPinjam')]);
    if ((!dari || tglPinjam >= dari) && (!sampai || tglPinjam <= sampai)) transaksiPeriode++;
  }

  var dataKunjungan = ss.getSheetByName('KunjunganPerpus').getDataRange().getValues();
  var headerKunjungan = dataKunjungan[0];
  var kunjunganPeriode = 0;
  for (var k = 1; k < dataKunjungan.length; k++) {
    var tglKunjung = new Date(dataKunjungan[k][headerKunjungan.indexOf('Tanggal')]);
    if ((!dari || tglKunjung >= dari) && (!sampai || tglKunjung <= sampai)) kunjunganPeriode++;
  }

  var bukuTerpopuler = {};
  for (var m = 1; m < dataPinjam.length; m++) {
    var judul = dataPinjam[m][headerPinjam.indexOf('JudulBuku')];
    bukuTerpopuler[judul] = (bukuTerpopuler[judul] || 0) + 1;
  }
  var daftarPopuler = Object.keys(bukuTerpopuler).map(function(judul) {
    return { judul: judul, jumlahDipinjam: bukuTerpopuler[judul] };
  }).sort(function(a, b) { return b.jumlahDipinjam - a.jumlahDipinjam; }).slice(0, 5);

  return {
    success: true,
    data: {
      totalJudul: totalJudul,
      totalEksemplar: totalEksemplar,
      totalTersedia: totalTersedia,
      sedangDipinjam: sedangDipinjam,
      totalTransaksi: totalTransaksi,
      transaksiPeriode: transaksiPeriode,
      kunjunganPeriode: kunjunganPeriode,
      bukuTerpopuler: daftarPopuler
    }
  };
}

// ===================== TENDIK: USULAN PENGADAAN BUKU =====================
function usulanBukuList(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('UsulanBuku');
  var data = sheet.getDataRange().getValues();
  var headers = data[0];
  var rows = [];
  for (var i = 1; i < data.length; i++) {
    var obj = {};
    for (var j = 0; j < headers.length; j++) { obj[headers[j]] = data[i][j]; }
    rows.push(obj);
  }
  var p = e.parameter;
  if (p.status) { rows = rows.filter(function(r) { return r.Status === p.status; }); }
  rows.sort(function(a, b) { return new Date(b.TanggalUsulan) - new Date(a.TanggalUsulan); });
  return { success: true, data: rows };
}

function usulanBukuSimpan(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('UsulanBuku');
  var p = e.parameter;
  if (p.id) {
    var data = sheet.getDataRange().getValues();
    for (var i = 1; i < data.length; i++) {
      if (String(data[i][0]) === String(p.id)) {
        sheet.getRange(i + 1, 1, 1, 7).setValues([[p.id, p.tanggalUsulan, p.judulDiusulkan, p.pengusul, p.alasan, p.status, p.keterangan]]);
        return { success: true, message: 'Data berhasil diperbarui' };
      }
    }
  }
  var id = 'USB' + new Date().getTime();
  sheet.appendRow([id, p.tanggalUsulan, p.judulDiusulkan, p.pengusul, p.alasan, p.status || 'Diajukan', p.keterangan]);
  return { success: true, message: 'Data berhasil disimpan' };
}

function usulanBukuHapus(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('UsulanBuku');
  var data = sheet.getDataRange().getValues();
  for (var i = 1; i < data.length; i++) {
    if (String(data[i][0]) === String(e.parameter.id)) {
      sheet.deleteRow(i + 1);
      return { success: true, message: 'Data berhasil dihapus' };
    }
  }
  return { success: false, error: 'Data tidak ditemukan' };
}

// ===================== TENDIK: BUKU RUSAK/HILANG =====================
function bukuRusakList(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('BukuRusak');
  var data = sheet.getDataRange().getValues();
  var headers = data[0];
  var rows = [];
  for (var i = 1; i < data.length; i++) {
    var obj = {};
    for (var j = 0; j < headers.length; j++) { obj[headers[j]] = data[i][j]; }
    rows.push(obj);
  }
  rows.sort(function(a, b) { return new Date(b.TanggalCatat) - new Date(a.TanggalCatat); });
  return { success: true, data: rows };
}

function bukuRusakSimpan(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('BukuRusak');
  var p = e.parameter;
  if (p.id) {
    var data = sheet.getDataRange().getValues();
    for (var i = 1; i < data.length; i++) {
      if (String(data[i][0]) === String(p.id)) {
        sheet.getRange(i + 1, 1, 1, 7).setValues([[p.id, p.judulBuku, p.tanggalCatat, p.kondisi, p.penyebab, p.tindakLanjut, p.keterangan]]);
        return { success: true, message: 'Data berhasil diperbarui' };
      }
    }
  }
  var id = 'RSK' + new Date().getTime();
  sheet.appendRow([id, p.judulBuku, p.tanggalCatat, p.kondisi, p.penyebab, p.tindakLanjut, p.keterangan]);
  return { success: true, message: 'Data berhasil disimpan' };
}

function bukuRusakHapus(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('BukuRusak');
  var data = sheet.getDataRange().getValues();
  for (var i = 1; i < data.length; i++) {
    if (String(data[i][0]) === String(e.parameter.id)) {
      sheet.deleteRow(i + 1);
      return { success: true, message: 'Data berhasil dihapus' };
    }
  }
  return { success: false, error: 'Data tidak ditemukan' };
}

// ===================== TENDIK: KATEGORI & RAK BUKU (rekap kategori) =====================
function kategoriBukuList(e) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('BukuPerpus');
  var data = sheet.getDataRange().getValues();
  var headers = data[0];
  var idxKategori = headers.indexOf('Kategori');
  var idxEksemplar = headers.indexOf('JumlahEksemplar');
  var idxTersedia = headers.indexOf('JumlahTersedia');

  var rekap = {};
  for (var i = 1; i < data.length; i++) {
    var kategori = data[i][idxKategori] || '(Tanpa Kategori)';
    if (!rekap[kategori]) { rekap[kategori] = { kategori: kategori, jumlahJudul: 0, totalEksemplar: 0, totalTersedia: 0 }; }
    rekap[kategori].jumlahJudul++;
    rekap[kategori].totalEksemplar += Number(data[i][idxEksemplar]) || 0;
    rekap[kategori].totalTersedia += Number(data[i][idxTersedia]) || 0;
  }

  var hasil = Object.keys(rekap).map(function(k) { return rekap[k]; })
    .sort(function(a, b) { return b.jumlahJudul - a.jumlahJudul; });

  return { success: true, data: hasil };
}

// ===================== TENDIK: STATISTIK MINAT BACA =====================
function statistikMinatBacaRingkasan(e) {
  var ss = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg');

  var dataBuku = ss.getSheetByName('BukuPerpus').getDataRange().getValues();
  var headerBuku = dataBuku[0];
  var idxJudulBuku = headerBuku.indexOf('Judul');
  var idxKategoriBuku = headerBuku.indexOf('Kategori');
  var petaKategoriBuku = {};
  for (var i = 1; i < dataBuku.length; i++) {
    petaKategoriBuku[dataBuku[i][idxJudulBuku]] = dataBuku[i][idxKategoriBuku] || '(Tanpa Kategori)';
  }

  var dataPinjam = ss.getSheetByName('Peminjaman').getDataRange().getValues();
  var headerPinjam = dataPinjam[0];
  var idxJudulPinjam = headerPinjam.indexOf('JudulBuku');
  var idxJenisPeminjam = headerPinjam.indexOf('JenisPeminjam');

  var perKategori = {};
  var perJenisPeminjam = { 'Siswa': 0, 'Guru/Staf': 0 };
  var totalPeminjaman = dataPinjam.length - 1;

  for (var j = 1; j < dataPinjam.length; j++) {
    var judul = dataPinjam[j][idxJudulPinjam];
    var kategori = petaKategoriBuku[judul] || '(Tanpa Kategori)';
    perKategori[kategori] = (perKategori[kategori] || 0) + 1;

    var jenis = dataPinjam[j][idxJenisPeminjam];
    if (perJenisPeminjam[jenis] !== undefined) { perJenisPeminjam[jenis]++; }
  }

  var kategoriTerfavorit = Object.keys(perKategori).map(function(k) {
    return { kategori: k, jumlahDipinjam: perKategori[k] };
  }).sort(function(a, b) { return b.jumlahDipinjam - a.jumlahDipinjam; });

  var dataKunjungan = ss.getSheetByName('KunjunganPerpus').getDataRange().getValues();
  var totalKunjungan = dataKunjungan.length - 1;

  return {
    success: true,
    data: {
      totalPeminjaman: totalPeminjaman,
      totalKunjungan: totalKunjungan,
      peminjamanSiswa: perJenisPeminjam['Siswa'],
      peminjamanGuruStaf: perJenisPeminjam['Guru/Staf'],
      kategoriTerfavorit: kategoriTerfavorit
    }
  };
}

// ===================== SURAT OTOMATIS: KONFIGURASI =====================
var SURAT_LOGO_PEMPROV = 'https://raw.githubusercontent.com/smplpmmano-gmm/portal-sma-v1/main/logo-pemprov-malut.png';
var SURAT_LOGO_SEKOLAH = 'https://raw.githubusercontent.com/smplpmmano-gmm/portal-sma-v1/main/logo-sekolah-badge.png';
var SURAT_LOGO_TUTWURI = 'https://raw.githubusercontent.com/smplpmmano-gmm/portal-sma-v1/main/logo-tutwuri.png';
var SURAT_KEPSEK_NAMA = 'Drs. La Besa La Taher';
var SURAT_KEPSEK_NIP = '19680827 199601 1 001';

function suratBulanRomawi(bulan) {
  var romawi = ['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'];
  return romawi[bulan - 1];
}

function suratFormatTanggalIndo(tglStr) {
  if (!tglStr) return '-';
  var d = new Date(tglStr);
  if (isNaN(d.getTime())) return tglStr;
  var bulan = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
  return d.getDate() + ' ' + bulan[d.getMonth()] + ' ' + d.getFullYear();
}

// Kode klasifikasi arsip (Permendagri 83/2022, Lampiran B) per jenis surat.
// Default per jenis — tetap bisa diedit manual langsung di field Nomor Surat
// saat membuat surat, sesuai isi surat yang sebenarnya.
var SURAT_KODE_KLASIFIKASI = {
  'SKS': '400.3.12.1',            // Surat keterangan siswa aktif
  'SPS': '400.3.12.1',            // Surat keterangan pindah sekolah
  'MUTASI_TERIMA': '400.3.12.1',  // Surat keterangan mutasi terima
  'LAINNYA': '400.3.12.1',        // Surat keterangan siswa lainnya
  'PANGGILAN_ORTU': '400.3.12.1', // Data dan berkas kasus siswa
  'SU': '000.1.5',                // Undangan dan notula rapat
  'SE': '400.14.4.3',             // Pengumuman/pemberitaan
  'SURAT_TUGAS': '800.1.11.1',    // Surat perintah/surat tugas
  'SK_KEPANITIAAN': '',           // Kode mengikuti kegiatan — isi manual
  'SK_PEMBAGIAN_TUGAS': '800.1.11.1' // Pengangkatan/pemberian tugas tambahan guru
};

// Nomor urut berjalan 1 Januari s.d. 31 Desember, satu urutan gabungan
// untuk SEMUA jenis surat keluar (bukan per jenis), kembali ke 001 di
// tahun berikutnya. Dihitung dari TanggalSurat tiap baris SuratOtomatisLog;
// bila kosong/tidak valid, pakai TanggalDibuat sebagai cadangan.
function suratNomorBerikutnya(tahunSekarang) {
  var sheet = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg').getSheetByName('SuratOtomatisLog');
  var data = sheet.getDataRange().getValues();
  var headers = data[0];
  var idxTglSurat = headers.indexOf('TanggalSurat');
  var idxTglDibuat = headers.indexOf('TanggalDibuat');
  var count = 0;
  for (var i = 1; i < data.length; i++) {
    var tgl = new Date(data[i][idxTglSurat]);
    if (isNaN(tgl.getTime())) tgl = new Date(data[i][idxTglDibuat]);
    if (!isNaN(tgl.getTime()) && tgl.getFullYear() === tahunSekarang) count++;
  }
  return count + 1;
}

function suratNomorOtomatis(e) {
  var jenis = e.parameter.jenis;
  var bulan = new Date().getMonth() + 1;
  var tahun = new Date().getFullYear();
  var urut = suratNomorBerikutnya(tahun);
  var kodeKlasifikasi = SURAT_KODE_KLASIFIKASI[jenis] || '000';
  var nomorStr = String(urut).length < 3 ? ('00' + urut).slice(-3) : String(urut);
  var nomor = kodeKlasifikasi + '/' + nomorStr + '/SMAN30HS/' + suratBulanRomawi(bulan) + '/' + tahun;
  return { success: true, nomor: nomor };
}

// Dipanggil oleh tiap suratGenerateXXX setelah dokumen dibuat di Drive.
// Mencatat otomatis ke SuratOtomatisLog (riwayat teknis) SEKALIGUS ke
// ArsipSurat (sheet yang sama dipakai menu "Arsip Surat" Tendik) supaya
// setiap surat yang dibuat lewat Surat Otomatis langsung terlihat di sana
// tanpa perlu diketik manual.
var SURAT_JENIS_LABEL = {
  'SKS': 'Surat Keterangan Siswa', 'SPS': 'Surat Keterangan Pindah Sekolah',
  'MUTASI_TERIMA': 'Surat Keterangan Mutasi Terima', 'LAINNYA': 'Surat Keterangan Lainnya',
  'SU': 'Surat Undangan', 'PANGGILAN_ORTU': 'Surat Panggilan Orang Tua',
  'SE': 'Surat Edaran', 'SURAT_TUGAS': 'Surat Tugas', 'SK_KEPANITIAAN': 'SK Kepanitiaan',
  'SK_PEMBAGIAN_TUGAS': 'SK Pembagian Tugas Mengajar'
};

function suratCatatOtomatis(params) {
  var ss = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg');
  var labelJenis = SURAT_JENIS_LABEL[params.jenisLog] || params.jenisLog;
  var tglSurat = params.tanggalSurat || Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd');

  var logSheet = ss.getSheetByName('SuratOtomatisLog');
  var idLog = 'SO' + new Date().getTime();
  logSheet.appendRow([idLog, params.nomorSurat, params.jenisLog, params.tanggalSurat, params.judul || '', params.dibuatOleh || '', params.linkDoc, new Date()]);

  var arsipSheet = ss.getSheetByName('ArsipSurat');
  if (arsipSheet) {
    var idArsip = 'AR' + new Date().getTime();
    var tglUntukTahun = params.tanggalSurat ? new Date(params.tanggalSurat) : new Date();
    var tahunArsip = isNaN(tglUntukTahun.getTime()) ? new Date().getFullYear() : tglUntukTahun.getFullYear();
    var judulArsip = params.nomorSurat + (params.judul ? ' - ' + params.judul : '');
    arsipSheet.appendRow([idArsip, params.jenisLog, judulArsip, tahunArsip, params.linkDoc, 'Dibuat otomatis via Surat Otomatis oleh ' + (params.dibuatOleh || '-')]);
  }

  var agendaSheet = ss.getSheetByName('AgendaSurat');
  if (agendaSheet) {
    var idAgenda = 'AS' + new Date().getTime();
    var perihalAgenda = labelJenis + (params.judul ? ' - ' + params.judul : '');
    agendaSheet.appendRow([idAgenda, tglSurat, 'Keluar', params.nomorSurat, perihalAgenda, params.judul || '-', 'Biasa', 'Dibuat otomatis via Surat Otomatis', params.dibuatOleh || '-']);
  }
}

// Kop HTML — SUMBER TUNGGAL, dipakai sama persis oleh preview & dokumen hasil generate
function suratBuildKop(kelompok) {
  var logoKanan = kelompok === 'sk' ? SURAT_LOGO_TUTWURI : SURAT_LOGO_SEKOLAH;
  var font = kelompok === 'sk' ? 'Rockwell' : 'Arial';
  return '' +
    '<table style="width:170mm; border:none; border-collapse:collapse; margin:0 0 5mm 0;">' +
    '<tr>' +
      '<td style="width:20mm; border:none; vertical-align:middle; text-align:left;"><img src="' + SURAT_LOGO_PEMPROV + '" style="width:18mm;"></td>' +
      '<td style="width:130mm; border:none; text-align:center; vertical-align:middle; font-family:' + font + ', Arial, sans-serif;">' +
        '<p style="font-size:14pt; font-weight:bold; margin:0; line-height:1;">PEMERINTAH PROVINSI MALUKU UTARA</p>' +
        '<p style="font-size:14pt; font-weight:bold; margin:0; line-height:1;">DINAS PENDIDIKAN DAN KEBUDAYAAN</p>' +
        '<p style="font-size:14pt; font-weight:bold; margin:0; line-height:1;">SMA NEGERI 30 HALMAHERA SELATAN</p>' +
        '<p style="font-size:9pt; font-weight:bold; margin:1mm 0 0 0; line-height:1;">Jln. Tuanane Desa Mano Kec. Obi Selatan Kode Pos 97792</p>' +
      '</td>' +
      '<td style="width:20mm; border:none; vertical-align:middle; text-align:right;"><img src="' + logoKanan + '" style="width:18mm;"></td>' +
    '</tr>' +
    '<tr><td colspan="3" style="border:none; border-top:4pt solid #000; padding-top:1mm;"></td></tr>' +
    '</table>';
}

function suratWrapDokumen(bodyHtml, font) {
  return '<html><head><meta charset="utf-8"></head><body style="font-family:' + font + ', Arial, sans-serif; font-size:12pt; color:#000; margin:0; padding:0;">' + bodyHtml + '</body></html>';
}

// ===================== SURAT KETERANGAN SISWA AKTIF (SKS) =====================
function suratBuildHtmlSKS(p) {
  var kop = suratBuildKop('umum');
  var tglSurat = p.tanggalSurat ? suratFormatTanggalIndo(p.tanggalSurat) : '...';
  var body = '' +
    kop +
    '<p style="text-align:center; font-weight:bold; font-size:12pt; text-decoration:underline; margin:0;">SURAT KETERANGAN SISWA AKTIF</p>' +
    '<p style="text-align:center; font-size:12pt; margin:0 0 5mm 0;">No. ' + (p.nomorSurat || '...') + '</p>' +
    '<p style="text-align:justify; margin:0 0 3mm;">Yang bertanda tangan di bawah ini Kepala SMA Negeri 30 Halmahera Selatan:</p>' +
    '<table style="border:none; border-collapse:collapse; margin:0 0 3mm 8mm;">' +
      '<tr><td style="border:none; width:190px; white-space:nowrap; vertical-align:top;">Nama</td><td style="border:none; width:10px; vertical-align:top;">:</td><td style="border:none; vertical-align:top;">' + SURAT_KEPSEK_NAMA + '</td></tr>' +
      '<tr><td style="border:none; white-space:nowrap; vertical-align:top;">NIP</td><td style="border:none; vertical-align:top;">:</td><td style="border:none; vertical-align:top;">' + SURAT_KEPSEK_NIP + '</td></tr>' +
      '<tr><td style="border:none; white-space:nowrap; vertical-align:top;">Jabatan</td><td style="border:none; vertical-align:top;">:</td><td style="border:none; vertical-align:top;">Kepala SMA Negeri 30 Halmahera Selatan</td></tr>' +
    '</table>' +
    '<p style="text-align:justify; margin:0 0 3mm;">Dengan ini menerangkan bahwa:</p>' +
    '<table style="border:none; border-collapse:collapse; margin:0 0 3mm 8mm;">' +
      '<tr><td style="border:none; width:190px; white-space:nowrap; vertical-align:top;">Nama</td><td style="border:none; width:10px; vertical-align:top;">:</td><td style="border:none; vertical-align:top;">' + (p.namaSiswa || '') + '</td></tr>' +
      '<tr><td style="border:none; white-space:nowrap; vertical-align:top;">NISN</td><td style="border:none; vertical-align:top;">:</td><td style="border:none; vertical-align:top;">' + (p.nisn || '') + '</td></tr>' +
      '<tr><td style="border:none; white-space:nowrap; vertical-align:top;">Tempat, Tanggal Lahir</td><td style="border:none; vertical-align:top;">:</td><td style="border:none; vertical-align:top;">' + (p.ttl || '') + '</td></tr>' +
      '<tr><td style="border:none; white-space:nowrap; vertical-align:top;">Kelas</td><td style="border:none; vertical-align:top;">:</td><td style="border:none; vertical-align:top;">' + (p.kelas || '') + '</td></tr>' +
      '<tr><td style="border:none; white-space:nowrap; vertical-align:top;">Tahun Pelajaran</td><td style="border:none; vertical-align:top;">:</td><td style="border:none; vertical-align:top;">' + (p.tahunPelajaran || '') + '</td></tr>' +
      '<tr><td style="border:none; white-space:nowrap; vertical-align:top;">Nama Orang Tua/Wali</td><td style="border:none; vertical-align:top;">:</td><td style="border:none; vertical-align:top;">' + (p.namaOrtu || '') + '</td></tr>' +
    '</table>' +
    '<p style="text-align:justify; margin:0 0 3mm;">Adalah benar terdaftar dan masih aktif sebagai peserta didik SMA Negeri 30 Halmahera Selatan pada tahun pelajaran tersebut di atas.</p>' +
    '<p style="text-align:justify; margin:0 0 3mm;">Surat keterangan ini dibuat untuk keperluan: ' + (p.keperluan || '') + '</p>' +
    '<p style="text-align:justify; margin:0 0 8mm;">Demikian surat keterangan ini dibuat untuk dapat dipergunakan sebagaimana mestinya.</p>' +
    '<table style="width:170mm; border:none; border-collapse:collapse;"><tr>' +
      '<td style="width:105mm; border:none;">&nbsp;</td>' +
      '<td style="width:65mm; border:none; vertical-align:top;">' +
        'Mano, ' + tglSurat + '<br>' +
        'Kepala Sekolah<br><br><br><br>' +
        '<span style="font-weight:bold; text-decoration:underline;">' + SURAT_KEPSEK_NAMA + '</span><br>' +
        'NIP. ' + SURAT_KEPSEK_NIP.replace(/ /g, '') +
      '</td>' +
    '</tr></table>';
  return suratWrapDokumen(body, 'Arial');
}

function suratPreviewSKS(e) {
  return { success: true, html: suratBuildHtmlSKS(e.parameter) };
}

function suratGenerateSKS(e) {
  var p = e.parameter;
  var html = suratBuildHtmlSKS(p);
  var blob = Utilities.newBlob(html, 'text/html', 'surat.html');
  var file = Drive.Files.create({
    name: 'SKS - ' + p.namaSiswa + ' - ' + p.nomorSurat,
    mimeType: 'application/vnd.google-apps.document'
  }, blob);

  var doc = DocumentApp.openById(file.id);
  doc.getBody().setMarginTop(56.7).setMarginBottom(56.7).setMarginLeft(56.7).setMarginRight(56.7);
  doc.saveAndClose();

  DriveApp.getFileById(file.id).setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);

  var linkDoc = 'https://docs.google.com/document/d/' + file.id + '/edit';
  var linkWord = 'https://docs.google.com/document/d/' + file.id + '/export?format=docx';
  var linkPdf = 'https://docs.google.com/document/d/' + file.id + '/export?format=pdf';
  suratCatatOtomatis({ jenisLog: 'SKS', nomorSurat: p.nomorSurat, judul: p.namaSiswa, tanggalSurat: p.tanggalSurat, linkDoc: linkDoc, dibuatOleh: p.dibuatOleh });

  return { success: true, linkDoc: linkDoc, linkWord: linkWord, linkPdf: linkPdf, message: 'Surat berhasil dibuat' };
}

// ===================== SURAT KETERANGAN PINDAH SEKOLAH (SPS) =====================
function suratBuildHtmlSPS(p) {
  var kop = suratBuildKop('umum');
  var tglSurat = p.tanggalSurat ? suratFormatTanggalIndo(p.tanggalSurat) : '...';
  var body = '' +
    kop +
    '<p style="text-align:center; font-weight:bold; font-size:12pt; text-decoration:underline; margin:0;">SURAT KETERANGAN PINDAH SEKOLAH</p>' +
    '<p style="text-align:center; font-size:12pt; margin:0 0 5mm 0;">No. ' + (p.nomorSurat || '...') + '</p>' +
    '<p style="text-align:justify; margin:0 0 3mm;">Yang bertanda tangan di bawah ini Kepala SMA Negeri 30 Halmahera Selatan Kecamatan Obi Selatan Kabupaten Halmahera Selatan:</p>' +
    '<table style="border:none; border-collapse:collapse; margin:0 0 3mm 8mm;">' +
      '<tr><td style="border:none; width:190px; white-space:nowrap; vertical-align:top;">Nama</td><td style="border:none; width:10px; vertical-align:top;">:</td><td style="border:none; vertical-align:top;">' + SURAT_KEPSEK_NAMA + '</td></tr>' +
      '<tr><td style="border:none; white-space:nowrap; vertical-align:top;">NIP</td><td style="border:none; vertical-align:top;">:</td><td style="border:none; vertical-align:top;">' + SURAT_KEPSEK_NIP + '</td></tr>' +
      '<tr><td style="border:none; white-space:nowrap; vertical-align:top;">Jabatan</td><td style="border:none; vertical-align:top;">:</td><td style="border:none; vertical-align:top;">Kepala SMA Negeri 30 Halmahera Selatan</td></tr>' +
    '</table>' +
    '<p style="text-align:justify; margin:0 0 3mm;">Dengan ini menerangkan bahwa siswa yang beridentitas:</p>' +
    '<table style="border:none; border-collapse:collapse; margin:0 0 3mm 8mm;">' +
      '<tr><td style="border:none; width:190px; white-space:nowrap; vertical-align:top;">Nama</td><td style="border:none; width:10px; vertical-align:top;">:</td><td style="border:none; vertical-align:top;">' + (p.namaSiswa || '') + '</td></tr>' +
      '<tr><td style="border:none; white-space:nowrap; vertical-align:top;">NISN</td><td style="border:none; vertical-align:top;">:</td><td style="border:none; vertical-align:top;">' + (p.nisn || '') + '</td></tr>' +
      '<tr><td style="border:none; white-space:nowrap; vertical-align:top;">Tempat, Tanggal Lahir</td><td style="border:none; vertical-align:top;">:</td><td style="border:none; vertical-align:top;">' + (p.ttl || '') + '</td></tr>' +
      '<tr><td style="border:none; white-space:nowrap; vertical-align:top;">Kelas/Semester</td><td style="border:none; vertical-align:top;">:</td><td style="border:none; vertical-align:top;">' + (p.kelasSemester || '') + '</td></tr>' +
      '<tr><td style="border:none; white-space:nowrap; vertical-align:top;">Nama Orang Tua/Wali</td><td style="border:none; vertical-align:top;">:</td><td style="border:none; vertical-align:top;">' + (p.namaOrtu || '') + '</td></tr>' +
      '<tr><td style="border:none; white-space:nowrap; vertical-align:top;">Alamat</td><td style="border:none; vertical-align:top;">:</td><td style="border:none; vertical-align:top;">' + (p.alamat || '') + '</td></tr>' +
    '</table>' +
    '<p style="text-align:justify; margin:0 0 3mm;">Bahwa siswa tersebut <b>benar terdaftar</b> sebagai peserta didik SMA Negeri 30 Halmahera Selatan pada Tahun Pelajaran <b>' + (p.tahunPelajaran || '') + '</b></p>' +
    '<p style="text-align:justify; margin:0 0 3mm;">Sehubungan dengan <b>' + (p.alasanPindah || '') + '</b>, siswa yang bersangkutan <b>diberikan izin pindah</b> ke:</p>' +
    '<table style="border:none; border-collapse:collapse; margin:0 0 3mm 8mm;">' +
      '<tr><td style="border:none; width:190px; white-space:nowrap; vertical-align:top;">Sekolah Tujuan</td><td style="border:none; width:10px; vertical-align:top;">:</td><td style="border:none; vertical-align:top;">' + (p.sekolahTujuan || '') + '</td></tr>' +
      '<tr><td style="border:none; white-space:nowrap; vertical-align:top;">Alamat Sekolah</td><td style="border:none; vertical-align:top;">:</td><td style="border:none; vertical-align:top;">' + (p.alamatSekolahTujuan || '') + '</td></tr>' +
    '</table>' +
    '<p style="text-align:justify; margin:0 0 8mm;">Demikian surat keterangan ini dibuat untuk dapat dipergunakan sebagaimana mestinya.</p>' +
    '<table style="width:170mm; border:none; border-collapse:collapse;"><tr>' +
      '<td style="width:105mm; border:none;">&nbsp;</td>' +
      '<td style="width:65mm; border:none; vertical-align:top;">' +
        'Mano, ' + tglSurat + '<br>' +
        'Kepala Sekolah<br><br><br><br>' +
        '<span style="font-weight:bold; text-decoration:underline;">' + SURAT_KEPSEK_NAMA + '</span><br>' +
        'NIP. ' + SURAT_KEPSEK_NIP.replace(/ /g, '') +
      '</td>' +
    '</tr></table>';
  return suratWrapDokumen(body, 'Arial');
}

function suratPreviewSPS(e) {
  return { success: true, html: suratBuildHtmlSPS(e.parameter) };
}

function suratGenerateSPS(e) {
  var p = e.parameter;
  var html = suratBuildHtmlSPS(p);
  var blob = Utilities.newBlob(html, 'text/html', 'surat.html');
  var file = Drive.Files.create({
    name: 'SPS - ' + p.namaSiswa + ' - ' + p.nomorSurat,
    mimeType: 'application/vnd.google-apps.document'
  }, blob);

  var doc = DocumentApp.openById(file.id);
  doc.getBody().setMarginTop(56.7).setMarginBottom(56.7).setMarginLeft(56.7).setMarginRight(56.7);
  doc.saveAndClose();

  DriveApp.getFileById(file.id).setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);

  var linkDoc = 'https://docs.google.com/document/d/' + file.id + '/edit';
  var linkWord = 'https://docs.google.com/document/d/' + file.id + '/export?format=docx';
  var linkPdf = 'https://docs.google.com/document/d/' + file.id + '/export?format=pdf';
  suratCatatOtomatis({ jenisLog: 'SPS', nomorSurat: p.nomorSurat, judul: p.namaSiswa, tanggalSurat: p.tanggalSurat, linkDoc: linkDoc, dibuatOleh: p.dibuatOleh });

  return { success: true, linkDoc: linkDoc, linkWord: linkWord, linkPdf: linkPdf, message: 'Surat berhasil dibuat' };
}

// ===================== SURAT KETERANGAN MUTASI TERIMA =====================
function suratBuildHtmlMutasiTerima(p) {
  var kop = suratBuildKop('umum');
  var tglSurat = p.tanggalSurat ? suratFormatTanggalIndo(p.tanggalSurat) : '...';
  var body = '' +
    kop +
    '<p style="text-align:center; font-weight:bold; font-size:12pt; text-decoration:underline; margin:0;">SURAT KETERANGAN PENERIMAAN PESERTA DIDIK</p>' +
    '<p style="text-align:center; font-size:12pt; margin:0 0 5mm 0;">NOMOR : ' + (p.nomorSurat || '...') + '</p>' +
    '<p style="text-align:justify; margin:0 0 3mm;">Yang bertanda tangan di bawah ini Kepala Sekolah SMA Negeri 30 Halmahera Selatan Desa Mano, Kecamatan Obi Selatan, Kabupaten Halmahera Selatan menerangkan bahwa :</p>' +
    '<table style="border:none; border-collapse:collapse; margin:0 0 3mm 8mm;">' +
      '<tr><td style="border:none; width:230px; white-space:nowrap; vertical-align:top;">1. Nama Peserta Didik</td><td style="border:none; width:10px; vertical-align:top;">:</td><td style="border:none; vertical-align:top;">' + (p.namaSiswa || '') + '</td></tr>' +
      '<tr><td style="border:none; white-space:nowrap; vertical-align:top;">2. Tempat/Tanggal Lahir</td><td style="border:none; vertical-align:top;">:</td><td style="border:none; vertical-align:top;">' + (p.ttl || '') + '</td></tr>' +
      '<tr><td style="border:none; white-space:nowrap; vertical-align:top;">3. Nomor Induk Siswa Nasional (NISN)</td><td style="border:none; vertical-align:top;">:</td><td style="border:none; vertical-align:top;">' + (p.nisn || '') + '</td></tr>' +
      '<tr><td style="border:none; white-space:nowrap; vertical-align:top;">4. Sekolah Asal</td><td style="border:none; vertical-align:top;">:</td><td style="border:none; vertical-align:top;">' + (p.sekolahAsal || '') + '</td></tr>' +
      '<tr><td style="border:none; white-space:nowrap; vertical-align:top;">5. Kelas/Rombel Saat ini</td><td style="border:none; vertical-align:top;">:</td><td style="border:none; vertical-align:top;">' + (p.kelasRombel || '') + '</td></tr>' +
      '<tr><td style="border:none; white-space:nowrap; vertical-align:top;">6. Anak Dari kedua orang tua</td><td style="border:none; vertical-align:top;"></td><td style="border:none; vertical-align:top;"></td></tr>' +
      '<tr><td style="border:none; white-space:nowrap; vertical-align:top;">&nbsp;&nbsp;&nbsp;&nbsp;a. Ayah</td><td style="border:none; vertical-align:top;">:</td><td style="border:none; vertical-align:top;">' + (p.namaAyah || '') + '</td></tr>' +
      '<tr><td style="border:none; white-space:nowrap; vertical-align:top;">&nbsp;&nbsp;&nbsp;&nbsp;b. Ibu</td><td style="border:none; vertical-align:top;">:</td><td style="border:none; vertical-align:top;">' + (p.namaIbu || '') + '</td></tr>' +
      '<tr><td style="border:none; white-space:nowrap; vertical-align:top;">&nbsp;&nbsp;&nbsp;&nbsp;c. Alamat</td><td style="border:none; vertical-align:top;">:</td><td style="border:none; vertical-align:top;">' + (p.alamat || '') + '</td></tr>' +
    '</table>' +
    '<p style="text-align:justify; margin:0 0 3mm;">Bersedia menerima peserta didik tersebut di SMA Negeri 30 Halmahera Selatan, Desa Mano Kec. Obi Selatan, Kab. Halmahera Selatan Prov. Maluku Utara, apabila memenuhi syarat sebagai berikut :</p>' +
    '<p style="margin:0 0 1mm 8mm;">1. Membawa surat keterangan Pindah dari sekolah asal.</p>' +
    '<p style="margin:0 0 1mm 8mm;">2. Menyerahkan fotocopy Ijazah SMP/MTs (2 lembar).</p>' +
    '<p style="margin:0 0 1mm 8mm;">3. Menyerahkan raport (hasil belajar) selama berada di sekolah asal.</p>' +
    '<p style="margin:0 0 1mm 8mm;">4. Menyerahkan fotocopy akte kelahiran (2 lembar).</p>' +
    '<p style="margin:0 0 1mm 8mm;">5. Menyerahkan fotocopy kartu keluarga (2 lembar).</p>' +
    '<p style="margin:0 0 1mm 8mm;">6. Menyerahkan foto hitam putih 3 x 4 (2 lembar).</p>' +
    '<p style="margin:0 0 3mm 8mm;">7. Memenuhi persyaratan lain yang ditetapkan oleh SMA Negeri 30 Halmahera Selatan.</p>' +
    '<p style="text-align:justify; margin:0 0 8mm;">Demikian Surat Keterangan ini dibuat, untuk diketahui dan dipergunakan sebagaimana mestinya.</p>' +
    '<table style="width:170mm; border:none; border-collapse:collapse;"><tr>' +
      '<td style="width:105mm; border:none;">&nbsp;</td>' +
      '<td style="width:65mm; border:none; vertical-align:top;">' +
        'Mano, ' + tglSurat + '<br>' +
        'Mengetahui,<br>Kepala Sekolah<br><br><br><br>' +
        '<span style="font-weight:bold; text-decoration:underline;">' + SURAT_KEPSEK_NAMA + '</span><br>' +
        'NIP. ' + SURAT_KEPSEK_NIP.replace(/ /g, '') +
      '</td>' +
    '</tr></table>';
  return suratWrapDokumen(body, 'Arial');
}

function suratPreviewMutasiTerima(e) {
  return { success: true, html: suratBuildHtmlMutasiTerima(e.parameter) };
}

function suratGenerateMutasiTerima(e) {
  var p = e.parameter;
  var html = suratBuildHtmlMutasiTerima(p);
  var blob = Utilities.newBlob(html, 'text/html', 'surat.html');
  var file = Drive.Files.create({
    name: 'Mutasi Terima - ' + p.namaSiswa + ' - ' + p.nomorSurat,
    mimeType: 'application/vnd.google-apps.document'
  }, blob);

  var doc = DocumentApp.openById(file.id);
  doc.getBody().setMarginTop(56.7).setMarginBottom(56.7).setMarginLeft(56.7).setMarginRight(56.7);
  doc.saveAndClose();

  DriveApp.getFileById(file.id).setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);

  var linkDoc = 'https://docs.google.com/document/d/' + file.id + '/edit';
  var linkWord = 'https://docs.google.com/document/d/' + file.id + '/export?format=docx';
  var linkPdf = 'https://docs.google.com/document/d/' + file.id + '/export?format=pdf';
  suratCatatOtomatis({ jenisLog: 'MUTASI_TERIMA', nomorSurat: p.nomorSurat, judul: p.namaSiswa, tanggalSurat: p.tanggalSurat, linkDoc: linkDoc, dibuatOleh: p.dibuatOleh });

  return { success: true, linkDoc: linkDoc, linkWord: linkWord, linkPdf: linkPdf, message: 'Surat berhasil dibuat' };
}

// ===================== SURAT KETERANGAN LAINNYA (fleksibel) =====================
function suratBuildHtmlLainnya(p) {
  var kop = suratBuildKop('umum');
  var tglSurat = p.tanggalSurat ? suratFormatTanggalIndo(p.tanggalSurat) : '...';
  var judul = (p.judulSurat || '').toUpperCase();
  var barisTambahan = (p.fieldTambahan || '').split('\n').filter(function(b) { return b.trim() !== ''; })
    .map(function(b) {
      var parts = b.split(':');
      var label = parts.shift().trim();
      var isi = parts.join(':').trim();
      return '<tr><td style="border:none; width:190px; white-space:nowrap; vertical-align:top;">' + label + '</td><td style="border:none; width:10px; vertical-align:top;">:</td><td style="border:none; vertical-align:top;">' + isi + '</td></tr>';
    }).join('');
  var body = '' +
    kop +
    '<p style="text-align:center; font-weight:bold; font-size:12pt; text-decoration:underline; margin:0;">SURAT KETERANGAN ' + judul + '</p>' +
    '<p style="text-align:center; font-size:12pt; margin:0 0 5mm 0;">No. ' + (p.nomorSurat || '...') + '</p>' +
    '<p style="text-align:justify; margin:0 0 3mm;">Yang bertanda tangan di bawah ini, Kepala SMA Negeri 30 Halmahera Selatan, Kabupaten Halmahera Selatan, Provinsi Maluku Utara, dengan ini menerangkan bahwa:</p>' +
    '<table style="border:none; border-collapse:collapse; margin:0 0 3mm 8mm;">' +
      '<tr><td style="border:none; width:190px; white-space:nowrap; vertical-align:top;">Nama</td><td style="border:none; width:10px; vertical-align:top;">:</td><td style="border:none; vertical-align:top;">' + SURAT_KEPSEK_NAMA + '</td></tr>' +
      '<tr><td style="border:none; white-space:nowrap; vertical-align:top;">NIP</td><td style="border:none; vertical-align:top;">:</td><td style="border:none; vertical-align:top;">' + SURAT_KEPSEK_NIP + '</td></tr>' +
      '<tr><td style="border:none; white-space:nowrap; vertical-align:top;">Jabatan</td><td style="border:none; vertical-align:top;">:</td><td style="border:none; vertical-align:top;">Kepala SMA Negeri 30 Halmahera Selatan</td></tr>' +
    '</table>' +
    '<p style="text-align:justify; margin:0 0 3mm;">Dengan ini menerangkan bahwa siswa/alumni yang beridentitas:</p>' +
    '<table style="border:none; border-collapse:collapse; margin:0 0 3mm 8mm;">' +
      '<tr><td style="border:none; width:190px; white-space:nowrap; vertical-align:top;">Nama</td><td style="border:none; width:10px; vertical-align:top;">:</td><td style="border:none; vertical-align:top;">' + (p.namaSiswa || '') + '</td></tr>' +
      '<tr><td style="border:none; white-space:nowrap; vertical-align:top;">Tempat, Tanggal Lahir</td><td style="border:none; vertical-align:top;">:</td><td style="border:none; vertical-align:top;">' + (p.ttl || '') + '</td></tr>' +
      barisTambahan +
    '</table>' +
    '<p style="text-align:justify; margin:5mm 0 3mm;">' + (p.isiParagraf || '') + '</p>' +
    '<p style="text-align:justify; margin:0 0 8mm;">Demikian surat keterangan ini dibuat untuk dapat dipergunakan sebagaimana mestinya.</p>' +
    '<table style="width:170mm; border:none; border-collapse:collapse;"><tr>' +
      '<td style="width:105mm; border:none;">&nbsp;</td>' +
      '<td style="width:65mm; border:none; vertical-align:top;">' +
        'Mano, ' + tglSurat + '<br>' +
        'Kepala Sekolah<br><br><br><br>' +
        '<span style="font-weight:bold; text-decoration:underline;">' + SURAT_KEPSEK_NAMA + '</span><br>' +
        'NIP. ' + SURAT_KEPSEK_NIP.replace(/ /g, '') +
      '</td>' +
    '</tr></table>';
  return suratWrapDokumen(body, 'Arial');
}

function suratPreviewLainnya(e) {
  return { success: true, html: suratBuildHtmlLainnya(e.parameter) };
}

function suratGenerateLainnya(e) {
  var p = e.parameter;
  var html = suratBuildHtmlLainnya(p);
  var blob = Utilities.newBlob(html, 'text/html', 'surat.html');
  var file = Drive.Files.create({
    name: 'Surat Keterangan ' + (p.judulSurat || 'Lainnya') + ' - ' + p.namaSiswa + ' - ' + p.nomorSurat,
    mimeType: 'application/vnd.google-apps.document'
  }, blob);

  var doc = DocumentApp.openById(file.id);
  doc.getBody().setMarginTop(56.7).setMarginBottom(56.7).setMarginLeft(56.7).setMarginRight(56.7);
  doc.saveAndClose();

  DriveApp.getFileById(file.id).setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);

  var linkDoc = 'https://docs.google.com/document/d/' + file.id + '/edit';
  var linkWord = 'https://docs.google.com/document/d/' + file.id + '/export?format=docx';
  var linkPdf = 'https://docs.google.com/document/d/' + file.id + '/export?format=pdf';
  suratCatatOtomatis({ jenisLog: 'LAINNYA', nomorSurat: p.nomorSurat, judul: p.namaSiswa, tanggalSurat: p.tanggalSurat, linkDoc: linkDoc, dibuatOleh: p.dibuatOleh });

  return { success: true, linkDoc: linkDoc, linkWord: linkWord, linkPdf: linkPdf, message: 'Surat berhasil dibuat' };
}

// ===================== SISWA: KOLOM TAMBAHAN UNTUK AUTOCOMPLETE SURAT =====================
function tambahKolomSiswaSurat() {
  var sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('Siswa');
  var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  var kolomBaru = ['TempatLahir', 'TanggalLahir', 'NamaOrangTuaWali'];
  var kolomDitambah = [];
  kolomBaru.forEach(function(nama) {
    if (headers.indexOf(nama) === -1) {
      sheet.getRange(1, sheet.getLastColumn() + 1).setValue(nama);
      kolomDitambah.push(nama);
    }
  });
  Logger.log(kolomDitambah.length ? 'Kolom ditambahkan: ' + kolomDitambah.join(', ') : 'Semua kolom sudah ada, tidak ada perubahan');
}

// ===================== PENCARIAN SISWA UNTUK AUTOCOMPLETE SURAT OTOMATIS =====================
function siswaCariUntukSurat(e) {
  var q = (e.parameter.q || '').toLowerCase().trim();
  if (q.length < 2) return { success: true, data: [] };

  var data = sheetToObjects('Siswa');
  var hasil = data.filter(function(s) {
    return String(s.Nama || '').toLowerCase().indexOf(q) !== -1;
  }).slice(0, 8).map(function(s) {
    var ttl = '';
    if (s.TempatLahir && s.TanggalLahir) {
      var d = new Date(s.TanggalLahir);
      if (!isNaN(d.getTime())) {
        var bulan = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
        ttl = s.TempatLahir + ', ' + d.getDate() + ' ' + bulan[d.getMonth()] + ' ' + d.getFullYear();
      } else {
        ttl = s.TempatLahir + ', ' + s.TanggalLahir;
      }
    }
    return {
      nisn: s.NISN,
      nama: s.Nama,
      kelas: s.Kelas,
      ttl: ttl,
      namaOrtu: s.NamaOrangTuaWali || ''
    };
  });

  return { success: true, data: hasil };
}

// ===================== SURAT UNDANGAN (SU) =====================
function suratBuildHtmlSU(p) {
  var kop = suratBuildKop('umum');
  var tglSurat = p.tanggalSurat ? suratFormatTanggalIndo(p.tanggalSurat) : '...';
  var penerima = p.namaSiswa
    ? 'Bapak/Ibu Orang Tua/Wali Peserta Didik ' + p.namaSiswa
    : (p.penerimaManual || '...');
  var body = '' +
    kop +
    '<p style="margin:0;"><b>Nomor</b> &nbsp;&nbsp;&nbsp;: ' + (p.nomorSurat || '...') + '</p>' +
    '<p style="margin:0;"><b>Lampiran</b> : -</p>' +
    '<p style="margin:0 0 5mm 0;"><b>Perihal</b> &nbsp;&nbsp;: Undangan ' + (p.perihal || '') + '</p>' +
    '<p style="margin:0 0 1mm 0;">Kepada Yth.</p>' +
    '<p style="margin:0 0 1mm 0;">' + penerima + '</p>' +
    '<p style="margin:0 0 5mm 0;">Di Tempat</p>' +
    '<p style="margin:0 0 3mm 0;"><b>Assalamu\'alaikum warahmatullahi wabarakatuh.</b></p>' +
    '<p style="text-align:justify; margin:0 0 3mm;">Segala puji bagi Allah SWT yang telah melimpahkan nikmat kepada kita, serta salam dan shalawat semoga selalu tercurah kepada baginda nabi Muhammad SAW, Aamiin...</p>' +
    '<p style="text-align:justify; margin:0 0 3mm;">' + (p.isiParagraf || '') + '</p>' +
    '<table style="border:none; border-collapse:collapse; margin:0 0 5mm 8mm;">' +
      '<tr><td style="border:none; width:110px; white-space:nowrap; vertical-align:top;">Hari/Tanggal</td><td style="border:none; width:10px; vertical-align:top;">:</td><td style="border:none; vertical-align:top;">' + (p.hariTanggal || '') + '</td></tr>' +
      '<tr><td style="border:none; white-space:nowrap; vertical-align:top;">Waktu</td><td style="border:none; vertical-align:top;">:</td><td style="border:none; vertical-align:top;">' + (p.waktu || '') + '</td></tr>' +
      '<tr><td style="border:none; white-space:nowrap; vertical-align:top;">Tempat</td><td style="border:none; vertical-align:top;">:</td><td style="border:none; vertical-align:top;">' + (p.tempat || 'Gedung SMA Negeri 30 Halmahera Selatan') + '</td></tr>' +
    '</table>' +
    '<p style="text-align:justify; margin:0 0 3mm;">Demikian informasi ini kami sampaikan, atas perhatian dan kerja sama Bapak/Ibu, kami ucapkan terimakasih.</p>' +
    '<p style="margin:0 0 8mm;"><b>Wassalamu\'alaikum warahmatullahi wabarakatuh.</b></p>' +
    '<table style="width:170mm; border:none; border-collapse:collapse;"><tr>' +
      '<td style="width:105mm; border:none;">&nbsp;</td>' +
      '<td style="width:65mm; border:none; vertical-align:top;">' +
        'Mano, ' + tglSurat + '<br>' +
        'Mengetahui<br>Kepala Sekolah<br><br><br><br>' +
        '<span style="font-weight:bold; text-decoration:underline;">' + SURAT_KEPSEK_NAMA + '</span><br>' +
        'NIP. ' + SURAT_KEPSEK_NIP.replace(/ /g, '') +
      '</td>' +
    '</tr></table>';
  return suratWrapDokumen(body, 'Arial');
}

function suratPreviewSU(e) {
  return { success: true, html: suratBuildHtmlSU(e.parameter) };
}

function suratGenerateSU(e) {
  var p = e.parameter;
  var html = suratBuildHtmlSU(p);
  var blob = Utilities.newBlob(html, 'text/html', 'surat.html');
  var namaFile = 'SU - ' + (p.perihal || 'Undangan') + ' - ' + p.nomorSurat;
  var file = Drive.Files.create({
    name: namaFile,
    mimeType: 'application/vnd.google-apps.document'
  }, blob);

  var doc = DocumentApp.openById(file.id);
  doc.getBody().setMarginTop(56.7).setMarginBottom(56.7).setMarginLeft(56.7).setMarginRight(56.7);
  doc.saveAndClose();

  DriveApp.getFileById(file.id).setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);

  var linkDoc = 'https://docs.google.com/document/d/' + file.id + '/edit';
  var linkWord = 'https://docs.google.com/document/d/' + file.id + '/export?format=docx';
  var linkPdf = 'https://docs.google.com/document/d/' + file.id + '/export?format=pdf';
  suratCatatOtomatis({ jenisLog: 'SU', nomorSurat: p.nomorSurat, judul: p.namaSiswa || '(institusi/umum)', tanggalSurat: p.tanggalSurat, linkDoc: linkDoc, dibuatOleh: p.dibuatOleh });

  return { success: true, linkDoc: linkDoc, linkWord: linkWord, linkPdf: linkPdf, message: 'Surat berhasil dibuat' };
}

// ===================== SURAT PANGGILAN ORANG TUA =====================
function suratBuildHtmlPanggilanOrtu(p) {
  var kop = suratBuildKop('umum');
  var tglSurat = p.tanggalSurat ? suratFormatTanggalIndo(p.tanggalSurat) : '...';
  var body = '' +
    kop +
    '<p style="margin:0;"><b>Nomor</b> : ' + (p.nomorSurat || '...') + '</p>' +
    '<p style="margin:0;"><b>Lamp</b> &nbsp;&nbsp;: -</p>' +
    '<p style="margin:0 0 5mm 0;"><b>Hal</b> &nbsp;&nbsp;&nbsp;&nbsp;: Panggilan Orang Tua/Wali Siswa</p>' +
    '<p style="margin:0 0 1mm 0;">Kepada Yth.</p>' +
    '<p style="margin:0 0 1mm 0;">Bapak/Ibu Orang Tua/Wali dari:</p>' +
    '<table style="border:none; border-collapse:collapse; margin:0 0 1mm 8mm;">' +
      '<tr><td style="border:none; width:90px; white-space:nowrap; vertical-align:top;">Nama Siswa</td><td style="border:none; width:10px; vertical-align:top;">:</td><td style="border:none; vertical-align:top;">' + (p.namaSiswa || '') + '</td></tr>' +
      '<tr><td style="border:none; white-space:nowrap; vertical-align:top;">Kelas</td><td style="border:none; vertical-align:top;">:</td><td style="border:none; vertical-align:top;">' + (p.kelas || '') + '</td></tr>' +
    '</table>' +
    '<p style="margin:0 0 5mm 0;">- &nbsp;&nbsp;Di Tempat</p>' +
    '<p style="margin:0 0 3mm 0;"><b>Assalamualaikum Wr. Wb.</b></p>' +
    '<p style="text-align:justify; margin:0 0 3mm;">Sehubungan dengan ' + (p.alasan || '') + ', maka pihak sekolah memandang perlu untuk melakukan pembinaan bersama antara sekolah dan orang tua/wali siswa.</p>' +
    '<p style="text-align:justify; margin:0 0 3mm;">Berkaitan dengan hal tersebut, kami mengundang Bapak/Ibu untuk hadir memenuhi panggilan sekolah pada:</p>' +
    '<table style="border:none; border-collapse:collapse; margin:0 0 5mm 8mm;">' +
      '<tr><td style="border:none; width:110px; white-space:nowrap; vertical-align:top;">Hari/Tanggal</td><td style="border:none; width:10px; vertical-align:top;">:</td><td style="border:none; vertical-align:top;">' + (p.hariTanggal || '') + '</td></tr>' +
      '<tr><td style="border:none; white-space:nowrap; vertical-align:top;">Waktu</td><td style="border:none; vertical-align:top;">:</td><td style="border:none; vertical-align:top;">' + (p.waktu || '') + '</td></tr>' +
      '<tr><td style="border:none; white-space:nowrap; vertical-align:top;">Tempat</td><td style="border:none; vertical-align:top;">:</td><td style="border:none; vertical-align:top;">Gedung SMA Negeri 30 Halmahera Selatan</td></tr>' +
      '<tr><td style="border:none; white-space:nowrap; vertical-align:top;">Agenda</td><td style="border:none; vertical-align:top;">:</td><td style="border:none; vertical-align:top;">' + (p.agenda || '') + '</td></tr>' +
    '</table>' +
    '<p style="text-align:justify; margin:0 0 3mm;">Demikian surat panggilan ini disampaikan. Mengingat pentingnya pertemuan ini, kami sangat mengharapkan kehadiran Bapak/Ibu tepat waktu.</p>' +
    '<p style="text-align:justify; margin:0 0 3mm;">Atas perhatian dan kehadiran Bapak/Ibu, kami ucapkan terima kasih.</p>' +
    '<p style="margin:0 0 8mm;"><b>Assalamualaikum Wr. Wb.</b></p>' +
    '<table style="width:170mm; border:none; border-collapse:collapse;"><tr>' +
      '<td style="width:105mm; border:none;">&nbsp;</td>' +
      '<td style="width:65mm; border:none; vertical-align:top;">' +
        'Mano, ' + tglSurat + '<br>' +
        'Mengetahui<br>Kepala Sekolah<br><br><br><br>' +
        '<span style="font-weight:bold; text-decoration:underline;">' + SURAT_KEPSEK_NAMA + '</span><br>' +
        'NIP. ' + SURAT_KEPSEK_NIP.replace(/ /g, '') +
      '</td>' +
    '</tr></table>';
  return suratWrapDokumen(body, 'Arial');
}

function suratPreviewPanggilanOrtu(e) {
  return { success: true, html: suratBuildHtmlPanggilanOrtu(e.parameter) };
}

function suratGeneratePanggilanOrtu(e) {
  var p = e.parameter;
  var html = suratBuildHtmlPanggilanOrtu(p);
  var blob = Utilities.newBlob(html, 'text/html', 'surat.html');
  var file = Drive.Files.create({
    name: 'Panggilan Ortu - ' + p.namaSiswa + ' - ' + p.nomorSurat,
    mimeType: 'application/vnd.google-apps.document'
  }, blob);

  var doc = DocumentApp.openById(file.id);
  doc.getBody().setMarginTop(56.7).setMarginBottom(56.7).setMarginLeft(56.7).setMarginRight(56.7);
  doc.saveAndClose();

  DriveApp.getFileById(file.id).setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);

  var linkDoc = 'https://docs.google.com/document/d/' + file.id + '/edit';
  var linkWord = 'https://docs.google.com/document/d/' + file.id + '/export?format=docx';
  var linkPdf = 'https://docs.google.com/document/d/' + file.id + '/export?format=pdf';
  suratCatatOtomatis({ jenisLog: 'PANGGILAN_ORTU', nomorSurat: p.nomorSurat, judul: p.namaSiswa, tanggalSurat: p.tanggalSurat, linkDoc: linkDoc, dibuatOleh: p.dibuatOleh });

  return { success: true, linkDoc: linkDoc, linkWord: linkWord, linkPdf: linkPdf, message: 'Surat berhasil dibuat' };
}

// ===================== SURAT EDARAN (SE) =====================
function suratBuildHtmlSE(p) {
  var kop = suratBuildKop('umum');
  var tglSurat = p.tanggalSurat ? suratFormatTanggalIndo(p.tanggalSurat) : '...';

  var daftarPoin = (p.poin || '').split('\n').map(function(s) { return s.trim(); }).filter(function(s) { return s.length > 0; });
  var poinHtml = daftarPoin.length
    ? '<ol style="margin:0 0 3mm 0; padding-left:5mm; text-align:justify;">' + daftarPoin.map(function(s) { return '<li style="margin-bottom:1.5mm;">' + s + '</li>'; }).join('') + '</ol>'
    : '';

  var body = '' +
    kop +
    '<p style="margin:0;"><b>Nomor</b> &nbsp;&nbsp;&nbsp;: ' + (p.nomorSurat || '...') + '</p>' +
    '<p style="margin:0;"><b>Lampiran</b> : -</p>' +
    '<p style="margin:0 0 5mm 0;"><b>Perihal</b> &nbsp;&nbsp;: Edaran tentang ' + (p.perihal || '') + '</p>' +
    '<p style="margin:0 0 1mm 0;">Kepada Yth.</p>' +
    '<p style="margin:0 0 5mm 0;">' + (p.tujuan || '') + '</p>' +
    '<p style="margin:0 0 3mm 0;"><b>Assalamu\'alaikum warahmatullahi wabarakatuh.</b></p>' +
    '<p style="text-align:justify; margin:0 0 3mm;">' + (p.isiPembuka || '') + '</p>' +
    poinHtml +
    '<p style="text-align:justify; margin:0 0 8mm;">' + (p.penutup || '') + '</p>' +
    '<table style="width:170mm; border:none; border-collapse:collapse;"><tr>' +
      '<td style="width:105mm; border:none;">&nbsp;</td>' +
      '<td style="width:65mm; border:none; vertical-align:top;">' +
        'Mano, ' + tglSurat + '<br>' +
        'Kepala Sekolah<br><br><br><br>' +
        '<span style="font-weight:bold; text-decoration:underline;">' + SURAT_KEPSEK_NAMA + '</span><br>' +
        'NIP. ' + SURAT_KEPSEK_NIP.replace(/ /g, '') +
      '</td>' +
    '</tr></table>';
  return suratWrapDokumen(body, 'Arial');
}

function suratPreviewSE(e) {
  return { success: true, html: suratBuildHtmlSE(e.parameter) };
}

function suratGenerateSE(e) {
  var p = e.parameter;
  var html = suratBuildHtmlSE(p);
  var blob = Utilities.newBlob(html, 'text/html', 'surat.html');
  var file = Drive.Files.create({
    name: 'SE - ' + (p.perihal || 'Edaran') + ' - ' + p.nomorSurat,
    mimeType: 'application/vnd.google-apps.document'
  }, blob);

  var doc = DocumentApp.openById(file.id);
  doc.getBody().setMarginTop(56.7).setMarginBottom(56.7).setMarginLeft(56.7).setMarginRight(56.7);
  doc.saveAndClose();

  DriveApp.getFileById(file.id).setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);

  var linkDoc = 'https://docs.google.com/document/d/' + file.id + '/edit';
  var linkWord = 'https://docs.google.com/document/d/' + file.id + '/export?format=docx';
  var linkPdf = 'https://docs.google.com/document/d/' + file.id + '/export?format=pdf';
  suratCatatOtomatis({ jenisLog: 'SE', nomorSurat: p.nomorSurat, judul: p.tujuan || '', tanggalSurat: p.tanggalSurat, linkDoc: linkDoc, dibuatOleh: p.dibuatOleh });

  return { success: true, linkDoc: linkDoc, linkWord: linkWord, linkPdf: linkPdf, message: 'Surat berhasil dibuat' };
}

// ===================== SK KEPANITIAAN / SURAT TUGAS =====================
function suratBuildHtmlSKST(p) {
  var isSK = p.tipeDokumen !== 'ST';
  var judulDokumen = isSK ? 'KEPUTUSAN KEPALA SEKOLAH' : 'SURAT TUGAS KEPALA SEKOLAH';
  var kop = suratBuildKop('sk');
  var tglSurat = p.tanggalSurat ? suratFormatTanggalIndo(p.tanggalSurat) : '...';

  var menimbangList = (p.menimbang || '').split('\n').map(function(s) { return s.trim(); }).filter(function(s) { return s.length > 0; });
  var mengingatList = (p.mengingat || '').split('\n').map(function(s) { return s.trim(); }).filter(function(s) { return s.length > 0; });
  var diktumList = (p.diktum || '').split('\n').map(function(s) { return s.trim(); }).filter(function(s) { return s.length > 0; });
  var hurufAbjad = ['a','b','c','d','e','f','g','h'];
  var diktumLabel = ['PERTAMA','KEDUA','KETIGA','KEEMPAT','KELIMA','KEENAM','KETUJUH'];
  var lampiran = [];
  try { lampiran = JSON.parse(p.lampiran || '[]'); } catch (e) { lampiran = []; }

  var menimbangHtml = menimbangList.length
    ? '<table style="border:none; border-collapse:collapse; margin:0 0 3mm;">' + menimbangList.map(function(s, i) {
        return '<tr><td style="border:none; width:18px; vertical-align:top;">' + (hurufAbjad[i] || (i + 1)) + '.</td><td style="border:none; text-align:justify; vertical-align:top;">' + s + '</td></tr>';
      }).join('') + '</table>'
    : '';
  var mengingatHtml = mengingatList.length
    ? '<table style="border:none; border-collapse:collapse; margin:0 0 3mm;">' + mengingatList.map(function(s, i) {
        return '<tr><td style="border:none; width:18px; vertical-align:top;">' + (i + 1) + '.</td><td style="border:none; text-align:justify; vertical-align:top;">' + s + '</td></tr>';
      }).join('') + '</table>'
    : '';
  var diktumHtml = diktumList.length
    ? '<table style="border:none; border-collapse:collapse; margin:0 0 5mm;">' + diktumList.map(function(s, i) {
        return '<tr><td style="border:none; width:70px; vertical-align:top;"><b>' + (diktumLabel[i] || ('DIKTUM ' + (i + 1))) + '</b> &nbsp;:</td><td style="border:none; text-align:justify; vertical-align:top;">' + s + '</td></tr>';
      }).join('') + '</table>'
    : '';
  var lampiranHtml = lampiran.length
    ? '<table style="width:100%; border-collapse:collapse; margin:5mm 0; font-size:11pt;" border="1">' +
        '<tr><th style="padding:4px; border:1px solid #000;">No</th><th style="padding:4px; border:1px solid #000;">Nama</th><th style="padding:4px; border:1px solid #000;">Jabatan dalam Panitia/Tugas</th><th style="padding:4px; border:1px solid #000;">Jabatan di Sekolah</th></tr>' +
        lampiran.map(function(r, i) {
          return '<tr><td style="padding:4px; border:1px solid #000; text-align:center;">' + (i + 1) + '</td><td style="padding:4px; border:1px solid #000;">' + (r.nama || '') + '</td><td style="padding:4px; border:1px solid #000;">' + (r.jabatanPanitia || '') + '</td><td style="padding:4px; border:1px solid #000;">' + (r.jabatanSekolah || '') + '</td></tr>';
        }).join('') +
      '</table>'
    : '';

  var body = '' + kop +
    '<p style="text-align:center; font-weight:bold; font-size:12pt; margin:0 0 1mm;">' + judulDokumen + '</p>' +
    '<p style="text-align:center; font-size:12pt; margin:0 0 1mm;">NOMOR: ' + (p.nomorSurat || '...') + '</p>' +
    '<p style="text-align:center; font-weight:bold; font-size:12pt; margin:0 0 5mm;">TENTANG<br>' + (p.tentang || '').toUpperCase() + '</p>' +
    '<p style="text-align:center; font-weight:bold; font-size:12pt; margin:0 0 5mm;">KEPALA SMA NEGERI 30 HALMAHERA SELATAN</p>' +
    '<p style="margin:0 0 2mm;"><b>Menimbang</b></p>' + menimbangHtml +
    '<p style="margin:0 0 2mm;"><b>Mengingat</b></p>' + mengingatHtml +
    '<p style="text-align:center; font-weight:bold; margin:0 0 3mm;">MEMUTUSKAN:</p>' +
    '<p style="margin:0 0 2mm;"><b>Menetapkan</b></p>' +
    diktumHtml +
    lampiranHtml +
    '<table style="width:170mm; border:none; border-collapse:collapse; margin-top:8mm;"><tr>' +
      '<td style="width:105mm; border:none;">&nbsp;</td>' +
      '<td style="width:65mm; border:none; vertical-align:top;">' +
        'Ditetapkan di Mano<br>Pada tanggal ' + tglSurat + '<br>Kepala Sekolah<br><br><br><br>' +
        '<span style="font-weight:bold; text-decoration:underline;">' + SURAT_KEPSEK_NAMA + '</span><br>' +
        'NIP. ' + SURAT_KEPSEK_NIP.replace(/ /g, '') +
      '</td>' +
    '</tr></table>';
  return suratWrapDokumen(body, 'Rockwell');
}

function suratPreviewSKST(e) {
  return { success: true, html: suratBuildHtmlSKST(e.parameter) };
}

function suratGenerateSKST(e) {
  var p = e.parameter;
  var html = suratBuildHtmlSKST(p);
  var blob = Utilities.newBlob(html, 'text/html', 'surat.html');
  var isSK = p.tipeDokumen !== 'ST';
  var jenisLog = isSK ? 'SK_KEPANITIAAN' : 'SURAT_TUGAS';
  var namaFile = (isSK ? 'SK - ' : 'ST - ') + (p.tentang || 'Tanpa Judul') + ' - ' + p.nomorSurat;
  var file = Drive.Files.create({
    name: namaFile,
    mimeType: 'application/vnd.google-apps.document'
  }, blob);

  var doc = DocumentApp.openById(file.id);
  doc.getBody().setMarginTop(56.7).setMarginBottom(56.7).setMarginLeft(56.7).setMarginRight(56.7);
  doc.saveAndClose();

  DriveApp.getFileById(file.id).setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);

  var linkDoc = 'https://docs.google.com/document/d/' + file.id + '/edit';
  var linkWord = 'https://docs.google.com/document/d/' + file.id + '/export?format=docx';
  var linkPdf = 'https://docs.google.com/document/d/' + file.id + '/export?format=pdf';
  suratCatatOtomatis({ jenisLog: jenisLog, nomorSurat: p.nomorSurat, judul: p.tentang || '', tanggalSurat: p.tanggalSurat, linkDoc: linkDoc, dibuatOleh: p.dibuatOleh });

  return { success: true, linkDoc: linkDoc, linkWord: linkWord, linkPdf: linkPdf, message: 'Surat berhasil dibuat' };
}

// ===================== SK PEMBAGIAN TUGAS MENGAJAR =====================
function suratLampiranHeaderHtml(nomorLampiran, judul, p) {
  var tglSurat = p.tanggalSurat ? suratFormatTanggalIndo(p.tanggalSurat) : '...';
  return '' +
    '<p style="text-align:right; margin:0 0 1mm;">LAMPIRAN ' + nomorLampiran + '</p>' +
    '<p style="text-align:right; margin:0 0 1mm;">KEPUTUSAN KEPALA SMA NEGERI 30 HALMAHERA SELATAN</p>' +
    '<p style="text-align:right; margin:0 0 5mm;">NOMOR: ' + (p.nomorSurat || '...') + ' TANGGAL ' + tglSurat + '</p>' +
    '<p style="text-align:center; font-weight:bold; margin:0 0 5mm;">' + judul + '</p>';
}

function suratBuildHtmlSKPembagianTugas(p) {
  var kop = suratBuildKop('sk');
  var tglSurat = p.tanggalSurat ? suratFormatTanggalIndo(p.tanggalSurat) : '...';

  var menimbangList = (p.menimbang || '').split('\n').map(function(s) { return s.trim(); }).filter(function(s) { return s.length > 0; });
  var mengingatList = (p.mengingat || '').split('\n').map(function(s) { return s.trim(); }).filter(function(s) { return s.length > 0; });
  var diktumList = (p.diktum || '').split('\n').map(function(s) { return s.trim(); }).filter(function(s) { return s.length > 0; });
  var hurufAbjad = ['a','b','c','d','e','f','g','h'];
  var diktumLabel = ['PERTAMA','KEDUA','KETIGA','KEEMPAT','KELIMA','KEENAM','KETUJUH'];

  var lamp1 = []; try { lamp1 = JSON.parse(p.lampiran1 || '[]'); } catch (e) {}
  var lamp2 = []; try { lamp2 = JSON.parse(p.lampiran2 || '[]'); } catch (e) {}
  var lamp3 = []; try { lamp3 = JSON.parse(p.lampiran3 || '[]'); } catch (e) {}
  var lamp4 = []; try { lamp4 = JSON.parse(p.lampiran4 || '[]'); } catch (e) {}
  var lamp5 = []; try { lamp5 = JSON.parse(p.lampiran5 || '[]'); } catch (e) {}

  var menimbangHtml = menimbangList.length
    ? '<table style="border:none; border-collapse:collapse; margin:0 0 3mm;">' + menimbangList.map(function(s, i) {
        return '<tr><td style="border:none; width:18px; vertical-align:top;">' + (hurufAbjad[i] || (i + 1)) + '.</td><td style="border:none; text-align:justify; vertical-align:top;">' + s + '</td></tr>';
      }).join('') + '</table>'
    : '';
  var mengingatHtml = mengingatList.length
    ? '<table style="border:none; border-collapse:collapse; margin:0 0 3mm;">' + mengingatList.map(function(s, i) {
        return '<tr><td style="border:none; width:18px; vertical-align:top;">' + (i + 1) + '.</td><td style="border:none; text-align:justify; vertical-align:top;">' + s + '</td></tr>';
      }).join('') + '</table>'
    : '';
  var diktumHtml = diktumList.length
    ? '<table style="border:none; border-collapse:collapse; margin:0 0 5mm;">' + diktumList.map(function(s, i) {
        return '<tr><td style="border:none; width:70px; vertical-align:top;"><b>' + (diktumLabel[i] || ('DIKTUM ' + (i + 1))) + '</b> &nbsp;:</td><td style="border:none; text-align:justify; vertical-align:top;">' + s + '</td></tr>';
      }).join('') + '</table>'
    : '';

  var halamanUtama = '' + kop +
    '<p style="text-align:center; font-weight:bold; font-size:12pt; margin:0 0 1mm;">KEPUTUSAN KEPALA SEKOLAH</p>' +
    '<p style="text-align:center; font-size:12pt; margin:0 0 1mm;">NOMOR: ' + (p.nomorSurat || '...') + '</p>' +
    '<p style="text-align:center; font-weight:bold; font-size:12pt; margin:0 0 5mm;">TENTANG<br>' + (p.tentang || '').toUpperCase() + '</p>' +
    '<p style="text-align:center; font-weight:bold; font-size:12pt; margin:0 0 5mm;">KEPALA SMA NEGERI 30 HALMAHERA SELATAN</p>' +
    '<p style="margin:0 0 2mm;"><b>Menimbang</b></p>' + menimbangHtml +
    '<p style="margin:0 0 2mm;"><b>Mengingat</b></p>' + mengingatHtml +
    '<p style="text-align:center; font-weight:bold; margin:0 0 3mm;">MEMUTUSKAN:</p>' +
    '<p style="margin:0 0 2mm;"><b>Menetapkan</b></p>' +
    diktumHtml +
    '<table style="width:170mm; border:none; border-collapse:collapse; margin-top:8mm;"><tr>' +
      '<td style="width:105mm; border:none;">&nbsp;</td>' +
      '<td style="width:65mm; border:none; vertical-align:top;">' +
        'Ditetapkan di Mano<br>Pada tanggal ' + tglSurat + '<br>Kepala Sekolah<br><br><br><br>' +
        '<span style="font-weight:bold; text-decoration:underline;">' + SURAT_KEPSEK_NAMA + '</span><br>' +
        'NIP. ' + SURAT_KEPSEK_NIP.replace(/ /g, '') +
      '</td>' +
    '</tr></table>';

  var pageBreak = '<div style="page-break-before:always;"></div>';

  var tabelSederhana = function(rows, kolom) {
    if (!rows.length) return '<p style="text-align:center; color:#666;">(belum ada data)</p>';
    var header = '<tr>' + kolom.map(function(k) { return '<th style="padding:4px; border:1px solid #000;">' + k.label + '</th>'; }).join('') + '</tr>';
    var body = rows.map(function(r, i) {
      return '<tr>' + kolom.map(function(k) {
        var val = k.key === 'no' ? (i + 1) : (r[k.key] || '');
        return '<td style="padding:4px; border:1px solid #000; ' + (k.center ? 'text-align:center;' : '') + '">' + val + '</td>';
      }).join('') + '</tr>';
    }).join('');
    return '<table style="width:100%; border-collapse:collapse; font-size:11pt;" border="1">' + header + body + '</table>';
  };

  var lampiran1Html = suratLampiranHeaderHtml('I', 'PEMBAGIAN TUGAS MENGAJAR GURU<br>TAHUN PELAJARAN ' + (p.tahunPelajaran || ''), p) +
    tabelSederhana(lamp1, [
      { key: 'no', label: 'No', center: true },
      { key: 'nama', label: 'Nama Guru' },
      { key: 'nip', label: 'NIP', center: true },
      { key: 'mapel', label: 'Mata Pelajaran' },
      { key: 'kelas', label: 'Kelas' },
      { key: 'jjm', label: 'JJM/Minggu', center: true }
    ]);

  var lampiran2Html = suratLampiranHeaderHtml('II', 'WAKIL KEPALA SEKOLAH<br>TAHUN PELAJARAN ' + (p.tahunPelajaran || ''), p) +
    tabelSederhana(lamp2, [
      { key: 'no', label: 'No', center: true },
      { key: 'nama', label: 'Nama Guru' },
      { key: 'nip', label: 'NIP', center: true },
      { key: 'jabatan', label: 'Bidang' }
    ]);

  var lampiran3Html = suratLampiranHeaderHtml('III', 'WALI KELAS<br>TAHUN PELAJARAN ' + (p.tahunPelajaran || ''), p) +
    tabelSederhana(lamp3, [
      { key: 'no', label: 'No', center: true },
      { key: 'nama', label: 'Nama Guru' },
      { key: 'nip', label: 'NIP', center: true },
      { key: 'kelas', label: 'Kelas yang Diampu' }
    ]);

  var lampiran4Html = suratLampiranHeaderHtml('IV', 'GURU PIKET<br>TAHUN PELAJARAN ' + (p.tahunPelajaran || ''), p) +
    tabelSederhana(lamp4, [
      { key: 'no', label: 'No', center: true },
      { key: 'nama', label: 'Nama Guru' },
      { key: 'nip', label: 'NIP', center: true },
      { key: 'hari', label: 'Hari Piket' }
    ]);

  var lampiran5Rows = [];
  lamp5.forEach(function(g) {
    (g.siswa || []).forEach(function(s, i) {
      lampiran5Rows.push({
        namaGuru: i === 0 ? g.namaGuru : '',
        namaSiswa: s.nama,
        kelasSiswa: s.kelas
      });
    });
  });
  var lampiran5Html = suratLampiranHeaderHtml('V', 'GURU WALI/GURU PEMBIMBING BK DAN SISWA BINAAN<br>TAHUN PELAJARAN ' + (p.tahunPelajaran || ''), p) +
    tabelSederhana(lampiran5Rows, [
      { key: 'no', label: 'No', center: true },
      { key: 'namaGuru', label: 'Guru Wali/Pembimbing BK' },
      { key: 'namaSiswa', label: 'Nama Siswa Binaan' },
      { key: 'kelasSiswa', label: 'Kelas', center: true }
    ]);

  var ttdLampiran = '<table style="width:170mm; border:none; border-collapse:collapse; margin-top:10mm;"><tr>' +
      '<td style="width:105mm; border:none;">&nbsp;</td>' +
      '<td style="width:65mm; border:none; vertical-align:top;">' +
        'Mano, ' + tglSurat + '<br>Kepala Sekolah<br><br><br><br>' +
        '<span style="font-weight:bold; text-decoration:underline;">' + SURAT_KEPSEK_NAMA + '</span><br>' +
        'NIP. ' + SURAT_KEPSEK_NIP.replace(/ /g, '') +
      '</td>' +
    '</tr></table>';

  var body = halamanUtama +
    pageBreak + lampiran1Html + ttdLampiran +
    pageBreak + lampiran2Html + ttdLampiran +
    pageBreak + lampiran3Html + ttdLampiran +
    pageBreak + lampiran4Html + ttdLampiran +
    pageBreak + lampiran5Html + ttdLampiran;

  return suratWrapDokumen(body, 'Rockwell');
}

function suratPreviewSKPembagianTugas(e) {
  return { success: true, html: suratBuildHtmlSKPembagianTugas(e.parameter) };
}

function suratGenerateSKPembagianTugas(e) {
  var p = e.parameter;
  var html = suratBuildHtmlSKPembagianTugas(p);
  var blob = Utilities.newBlob(html, 'text/html', 'surat.html');
  var namaFile = 'SK Pembagian Tugas Mengajar - ' + (p.tahunPelajaran || '') + ' - ' + p.nomorSurat;
  var file = Drive.Files.create({
    name: namaFile,
    mimeType: 'application/vnd.google-apps.document'
  }, blob);

  var doc = DocumentApp.openById(file.id);
  doc.getBody().setMarginTop(56.7).setMarginBottom(56.7).setMarginLeft(56.7).setMarginRight(56.7);
  doc.saveAndClose();

  DriveApp.getFileById(file.id).setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);

  var linkDoc = 'https://docs.google.com/document/d/' + file.id + '/edit';
  var linkWord = 'https://docs.google.com/document/d/' + file.id + '/export?format=docx';
  var linkPdf = 'https://docs.google.com/document/d/' + file.id + '/export?format=pdf';
  suratCatatOtomatis({ jenisLog: 'SK_PEMBAGIAN_TUGAS', nomorSurat: p.nomorSurat, judul: p.tentang || '', tanggalSurat: p.tanggalSurat, linkDoc: linkDoc, dibuatOleh: p.dibuatOleh });

  return { success: true, linkDoc: linkDoc, linkWord: linkWord, linkPdf: linkPdf, message: 'Surat berhasil dibuat' };
}

function setupSheetSuratOtomatis() {
  var ss = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg');
  var daftarSheet = {
    'SuratOtomatisLog': ['ID','NomorSurat','JenisSurat','TanggalSurat','NamaSiswa','DibuatOleh','LinkDokumen','TanggalDibuat']
  };
  for (var namaSheet in daftarSheet) {
    var sheet = ss.getSheetByName(namaSheet);
    if (!sheet) {
      sheet = ss.insertSheet(namaSheet);
      sheet.appendRow(daftarSheet[namaSheet]);
      sheet.getRange(1, 1, 1, daftarSheet[namaSheet].length).setFontWeight('bold');
      Logger.log('Sheet dibuat: ' + namaSheet);
    } else {
      Logger.log('Sheet sudah ada, dilewati: ' + namaSheet);
    }
  }
  Logger.log('Selesai!');
}

function setupSheetTendikBatch5() {
  var ss = SpreadsheetApp.openById('11bJx1vnWwHskUV3-_CE79ItGQXK0-O6keoDoyu-jwKg');
  var daftarSheet = {
    'UsulanBuku': ['ID','TanggalUsulan','JudulDiusulkan','Pengusul','Alasan','Status','Keterangan'],
    'BukuRusak': ['ID','JudulBuku','TanggalCatat','Kondisi','Penyebab','TindakLanjut','Keterangan']
  };

  for (var namaSheet in daftarSheet) {
    var sheet = ss.getSheetByName(namaSheet);
    if (!sheet) {
      sheet = ss.insertSheet(namaSheet);
      sheet.appendRow(daftarSheet[namaSheet]);
      sheet.getRange(1, 1, 1, daftarSheet[namaSheet].length).setFontWeight('bold');
      Logger.log('Sheet dibuat: ' + namaSheet);
    } else {
      Logger.log('Sheet sudah ada, dilewati: ' + namaSheet);
    }
  }
  Logger.log('Selesai!');
}

// --- BERSAMA ---
function kalenderList() { return { success: true, data: sheetToObjects('Kalender') }; }