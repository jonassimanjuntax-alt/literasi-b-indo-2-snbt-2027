import type { StimulusGroup } from '../types/exam';

export const stimuliPart2: StimulusGroup[] = [
  {
    id: 'teks-4',
    order: 4,
    label: 'Teks 4',
    title: 'Di Balik Pagar Tertutup Lembah Boreal dan Rahasia Limbah Industri',
    subtitle: 'Investigasi Opini & Etika Lingkungan',
    sourceNote: 'Naskah asli disusun untuk Latihan Literasi SNBT 2027 (tema transparansi lingkungan & publik).',
    questionRangeLabel: 'Soal 16 s.d. 20',
    introInstruction:
      'Bacalah teks di bawah ini dengan saksama untuk menjawab soal nomor 16 sampai dengan 20!',
    paragraphs: [
      'Menyingkap misteri Stasiun Boreal-9, kompleks riset terlarang di dataran beku dekat Danau Karst utara, selalu terasa seperti misi yang hampir mustahil. Selama lebih dari dua dekade, berbagai rumor beredar bahwa pemerintah menyembunyikan penemuan benda langit misterius di dalam hanggar bawah tanah tersebut. Lokasi ini membentang seluas 95 kilometer persegi di zona terpencil dengan penjagaan ketat, pagar sensor elektronik, dan larangan penerbangan sipil di atasnya. Walaupun publik dilarang mendekat, garis landasan dan bangunannya tetap dapat terlihat dari citra satelit komersial.',
      'Belakangan ini, perbincangan tentang Stasiun Boreal-9 kembali meledak berkat gerakan petisi daring yang bermula dari unggahan humor seorang kreator muda. Kampanye tersebut mengajak warga berkumpul di batas luar pagar pada bulan Oktober untuk "membuktikan misteri langit". Lebih dari 1,4 juta pengguna media sosial menekan tombol dukungan. Kendati aksi itu hampir mustahil mengungkap rahasia ruang angkasa, dorongan publik tersebut menunjukkan bahwa masyarakat menaruh kecurigaan terhadap ketertutupan informasi pemerintah.',
      'Pada akhir tahun 2000-an, tim advokasi lingkungan kami mendampingi puluhan mantan pekerja pemeliharaan di Stasiun Boreal-9 yang jatuh sakit parah, bahkan sebagian kehilangan nyawa tanpa kejelasan penyebab medis. Selama bertahun-tahun, fasilitas tersebut berstatus "proyek hitam" sehingga pemerintah enggan mengakui keberadaannya secara hukum. Kekosongan pengawasan ini menjadi celah bagi pejabat tertentu untuk mengabaikan aturan keselamatan kerja dan pembuangan limbah. Di lokasi itu, sejumlah mantan teknisi mengaku diperintahkan membakar residu pelarut logam berat di parit terbuka setiap akhir bulan dengan siraman bahan bakar jet. Alih-alih mengelola limbah secara aman, pejabat fasilitas bersembunyi di balik dalih keamanan nasional ketika pekerja mulai mengalami gejala keracunan kronis.',
      'Gugatan hukum yang kami ajukan berhasil membuktikan bahwa fasilitas rahasia tersebut memang beroperasi dan berpotensi melanggar regulasi perlindungan lingkungan yang mewajibkan keterbukaan data bahan berbahaya. Kami berharap langkah litigasi ini membuka akses informasi medis bagi para pekerja, tetapi upaya tersebut menemui jalan buntu setelah pimpinan eksekutif menerbitkan pengecualian khusus atas nama kerahasiaan negara. Namun, ketika beberapa warga berhasil memotret bangunan kompleks dari puncak bukit terbuka di luar zona larangan serta lembaga pemantau luar negeri mengedarkan citra satelit beresolusi tinggi kepada jurnalis internasional, pemerintah akhirnya melunak dan mengakui keberadaan tempat itu sebagai "lokasi uji teknologi terpadu".',
      'Selama ini, rumor benda luar angkasa justru kerap menguntungkan pengelola fasilitas karena mengalihkan sorotan masyarakat dari persoalan kesehatan pekerja dan pencemaran tanah. Meskipun pengakuan resmi telah keluar dengan klaim bahwa tempat tersebut hanya menangani riset sistem propulsi generasi baru, pertanyaan mendasar mengenai dampak limbah terhadap para mantan teknisi tetap belum terjawab tuntas. Sungguh menyedihkan apabila tabir kerahasiaan negara dibiarkan menutupi penderitaan manusia yang bekerja di dalamnya.',
    ],
    footerMotivation: 'Jangan asal centang, masa depan bukan undian berhadiah!',
    questions: [
      {
        number: 16,
        stimulusId: 'teks-4',
        competency: 'Identifikasi Sikap & Perasaan Penulis',
        type: 'multiple-choice',
        stem: 'Sikap atau perasaan penulis yang paling menonjol dalam bacaan di atas adalah ...',
        options: [
          { key: 'A', text: 'antusias terhadap petisi daring jutaan warga' },
          { key: 'B', text: 'prihatin terhadap nasib pekerja dan ketertutupan penanganan limbah' },
          { key: 'C', text: 'bangga atas keberhasilan proyek uji teknologi terpadu pemerintah' },
          { key: 'D', text: 'takut menghadapi ancaman benda langit misterius di dalam hanggar' },
          { key: 'E', text: 'putus asa untuk melanjutkan advokasi bagi mantan pekerja' },
        ],
        correctAnswer: 'B',
        irt: { discrimination: 1.12, difficulty: -0.65, guessing: 0.15 },
        explanation: {
          summary: 'Penulis berfokus pada penderitaan para pekerja yang terpapar limbah beracun serta menyatakan "Sungguh menyedihkan apabila tabir kerahasiaan negara dibiarkan menutupi penderitaan manusia".',
          formalExplanation:
            'Seluruh nada bacaan—mulai dari pendampingan pekerja yang sakit dan meninggal di paragraf 3, perjuangan litigasi di paragraf 4, hingga kalimat penutup "Sungguh menyedihkan apabila tabir kerahasiaan negara dibiarkan menutupi penderitaan manusia yang bekerja di dalamnya"—memancarkan rasa keprihatinan mendalam terhadap masalah kemanusiaan dan lingkungan yang tertutup rumor.',
          stimulusAnalysis:
            'Perhatikan diksi emosional yang dipakai penulis: "kehilangan nyawa tanpa kejelasan", "bersembunyi di balik dalih", dan "sungguh menyedihkan".',
          reasoningSteps: [
            'Periksa kalimat terakhir paragraf kelima sebagai cermin sikap utama penulis.',
            'Cocokkan nada keseluruhan (fokus ke pekerja yang sakit akibat limbah).',
            'Singkirkan opsi yang tidak mencerminkan keberpihakan kemanusiaan penulis (A, C, D, E).',
          ],
          whyCorrect:
            '"Prihatin" secara akurat merangkum empati penulis terhadap nasib pekerja dan kekecewaannya atas ketertutupan penanganan limbah.',
          optionAnalyses: [
            { key: 'A', reason: 'Salah. Petisi daring hanya diangkat sepintas sebagai pemicu perhatian publik.' },
            { key: 'B', reason: 'Benar. Ditegaskan oleh fokus narasi pekerja sakit serta kalimat penutup "sungguh menyedihkan".' },
            { key: 'C', reason: 'Salah. Penulis justru mengkritik sikap pemerintah yang menggunakan dalih keamanan nasional.' },
            { key: 'D', reason: 'Salah. Penulis tidak meyakini rumor benda langit dan menganggapnya pengalih isu.' },
            { key: 'E', reason: 'Salah. Meski sempat menemui jalan buntu di pengadilan, penulis tidak menyatakan menyerah atau putus asa.' },
          ],
          fastTrackStrategy:
            'Untuk soal perasaan/sikap penulis, baca paragraf pertama dan terutama dua kalimat terakhir paragraf penutup.',
          snbtTips:
            'Cari kalimat bernilai rasa (menyedihkan, menggugah, mengkhawatirkan, ironis) — di sanalah sikap asli penulis bersemayam.',
        },
      },
      {
        number: 17,
        stimulusId: 'teks-4',
        competency: 'Pemahaman Respons Pihak Otoritas',
        type: 'multiple-choice',
        stem: 'Respons akhir pemerintah setelah keberadaan Stasiun Boreal-9 terungkap melalui dokumentasi publik dan citra satelit adalah ...',
        options: [
          {
            key: 'A',
            text: 'memberikan kompensasi penuh kepada seluruh mantan pekerja pemeliharaan.',
          },
          {
            key: 'B',
            text: 'membenarkan seluruh rumor mengenai penyimpanan benda langit misterius.',
          },
          {
            key: 'C',
            text: 'mengakui keberadaan lokasi itu dengan klaim sebagai tempat riset sistem propulsi generasi baru.',
          },
          {
            key: 'D',
            text: 'menutup total seluruh aktivitas di dalam kompleks dan membuka dokumen medis pekerja.',
          },
          {
            key: 'E',
            text: 'mengajak kreator petisi daring masuk ke hanggar untuk memeriksa proses pembuangan limbah.',
          },
        ],
        correctAnswer: 'C',
        irt: { discrimination: 1.05, difficulty: -0.75, guessing: 0.15 },
        explanation: {
          summary: 'Paragraf 4 dan 5 menjelaskan pemerintah akhirnya mengakui keberadaan lokasi itu sebagai "lokasi uji teknologi terpadu" yang menangani riset sistem propulsi generasi baru.',
          formalExplanation:
            'Perjalanan sikap pemerintah berubah dari enggan mengakui (paragraf 3) -> menerbitkan pengecualian rahasia negara (paragraf 4 awal) -> akhirnya melunak dan mengakui keberadaan lokasi setelah foto bukit & citra satelit beredar (paragraf 4 akhir) dengan klaim hanya menangani riset sistem propulsi generasi baru (paragraf 5). Karena soal menanyakan "respons akhir", opsi C adalah jawaban paling akurat.',
          stimulusAnalysis:
            'Pantau pergeseran sikap waktu: "Selama bertahun-tahun" vs "akhirnya melunak" vs "pengakuan resmi telah keluar dengan klaim".',
          reasoningSteps: [
            'Bedakan sikap awal (menolak mengakui) dan respons akhir (mengakui secara terbatas).',
            'Cek paragraf 5 kalimat kedua mengenai isi klaim resmi pemerintah.',
            'Cocokkan dengan opsi C.',
          ],
          whyCorrect:
            'Opsi C tepat menggambarkan pengakuan terbatas beserta klaim resmi pemerintah pada bagian akhir bacaan.',
          optionAnalyses: [
            { key: 'A', reason: 'Salah. Pertanyaan mengenai dampak limbah pekerja justru belum terjawab tuntas.' },
            { key: 'B', reason: 'Salah. Pemerintah tidak membenarkan rumor benda langit.' },
            { key: 'C', reason: 'Benar. Tepat menyatukan pengakuan paragraf 4 dan isi klaim paragraf 5.' },
            { key: 'D', reason: 'Salah. Data medis pekerja tidak dibuka karena ada pengecualian kerahasiaan negara.' },
            { key: 'E', reason: 'Salah. Tidak ada peristiwa mengundang kreator petisi daring ke dalam kompleks.' },
          ],
          fastTrackStrategy:
            'Jika ada perubahan sikap dari awal hingga akhir teks, pastikan memilih opsi yang merangkum tahap paling akhir.',
          snbtTips:
            'Perhatikan kata kerja "mengklaim" karena mencerminkan pernyataan resmi pihak otoritas yang tetap diragukan penulis.',
        },
      },
      {
        number: 18,
        stimulusId: 'teks-4',
        competency: 'Penalaran Tindakan Nyata',
        type: 'multiple-choice',
        stem: 'Berdasarkan pengalaman yang tercatat dalam bacaan, langkah legal yang dapat ditempuh masyarakat dalam membantu mengungkap keberadaan lokasi tertutup tersebut adalah ...',
        options: [
          { key: 'A', text: 'menembus paksa pagar sensor elektronik bersama pendukung petisi daring.' },
          { key: 'B', text: 'memotret bangunan kompleks dari puncak bukit terbuka di luar zona larangan.' },
          { key: 'C', text: 'menerbangkan pesawat pribadi secara diam-diam tepat di atas hanggar rahasia.' },
          { key: 'D', text: 'membakar residu bahan bakar jet di sekitar parit luar untuk menarik perhatian.' },
          { key: 'E', text: 'menyebarkan rumor baru tentang benda langit agar media asing segera datang.' },
        ],
        correctAnswer: 'B',
        irt: { discrimination: 1.06, difficulty: -0.7, guessing: 0.15 },
        explanation: {
          summary: 'Paragraf 4 mencatat keberhasilan warga memotret bangunan kompleks dari puncak bukit terbuka di luar zona larangan.',
          formalExplanation:
            'Paragraf keempat menuliskan fakta: "ketika beberapa warga berhasil memotret bangunan kompleks dari puncak bukit terbuka di luar zona larangan..." Langkah tersebut bersifat legal (berada di luar zona terlarang) dan secara nyata berkontribusi mendorong pemerintah mengakui keberadaan fasilitas. Opsi A dan C melanggar larangan zona/penerbangan, sedangkan opsi D dan E tidak masuk akal dan justru merugikan.',
          stimulusAnalysis:
            'Pindai kata "warga berhasil" pada paragraf keempat untuk menangkap tindakan konkret masyarakat.',
          reasoningSteps: [
            'Eliminasi tindakan ilegal: menembus pagar (A) dan terbang di zona larangan (C).',
            'Eliminasi tindakan tidak relevan/berbahaya (D dan E).',
            'Verifikasi opsi B dengan kalimat di paragraf keempat.',
          ],
          whyCorrect:
            'Opsi B secara persis menggambarkan tindakan nyata masyarakat yang aman dan tercatat berhasil dalam bacaan.',
          optionAnalyses: [
            { key: 'A', reason: 'Salah. Memasuki area terlarang adalah pelanggaran dan tidak didukung bacaan.' },
            { key: 'B', reason: 'Benar. Tercatat tegas pada paragraf 4 sebagai langkah yang berhasil dilakukan warga.' },
            { key: 'C', reason: 'Salah. Paragraf 1 menegaskan adanya larangan penerbangan sipil di atas area tersebut.' },
            { key: 'D', reason: 'Salah. Justru meniru pelanggaran lingkungan yang dikritik teks.' },
            { key: 'E', reason: 'Salah. Rumor benda langit justru mengalihkan isu limbah yang sebenarnya.' },
          ],
          fastTrackStrategy:
            'Cari subjek "beberapa warga" atau "masyarakat" dalam teks dan ambil kata kerja tindakan positif yang mengikutinya.',
          snbtTips:
            'Pada soal tindakan yang dapat dilakukan warga, selalu utamakan langkah yang sah dan tertulis sebagai bukti keberhasilan di teks.',
        },
      },
      {
        number: 19,
        stimulusId: 'teks-4',
        competency: 'Verifikasi Fakta Nyata',
        type: 'multiple-choice',
        stem: 'Fakta nyata mengenai Stasiun Boreal-9 yang dinyatakan secara jelas dalam bacaan adalah ...',
        options: [
          { key: 'A', text: 'benda langit misterius benar-benar disimpan di hanggar bawah tanah kompleks tersebut.' },
          { key: 'B', text: 'seluruh 1,4 juta pendukung petisi daring hadir berkumpul di pagar luar pada bulan Oktober.' },
          { key: 'C', text: 'luas zona kompleks mencapai 95 kilometer persegi dengan penjagaan ketat dan larangan penerbangan sipil.' },
          { key: 'D', text: 'pemerintah tidak pernah mengakui keberadaan lokasi tersebut hingga hari ini.' },
          { key: 'E', text: 'seluruh mantan pekerja dinyatakan sembuh total setelah pengadilan memutus perkara.' },
        ],
        correctAnswer: 'C',
        irt: { discrimination: 1.0, difficulty: -0.95, guessing: 0.15 },
        explanation: {
          summary: 'Paragraf 1 menyatakan fakta geografis dan keamanan: membentang seluas 95 kilometer persegi dengan penjagaan ketat dan larangan penerbangan sipil.',
          formalExplanation:
            'Fakta nyata harus tercantum sebagai pernyataan objektif, bukan rumor atau distorsi angka. (A) Salah — itu hanya rumor selama dua dekade. (B) Salah — 1,4 juta adalah jumlah penekan tombol dukungan daring, bukan yang hadir langsung. (C) Benar — tercantum tepat pada paragraf pertama kalimat ketiga. (D) Salah — pemerintah akhirnya mengakui keberadaan lokasi itu. (E) Salah — sebagian pekerja meninggal dan pertanyaan dampak limbah belum terjawab tuntas.',
          stimulusAnalysis:
            'Pindai angka objektif di paragraf 1 (95 kilometer persegi) dan bedakan dari rumor/dukungan daring.',
          reasoningSteps: [
            'Pisahkan rumor ("beredar rumor") dari fakta ("membentang seluas").',
            'Cek makna angka 1,4 juta (tombol dukungan daring, bukan hadir fisik).',
            'Pastikan opsi C selaras kata demi kata dengan paragraf pertama.',
          ],
          whyCorrect:
            'Opsi C mencantumkan data luas wilayah dan aturan akses yang dinyatakan tegas sebagai fakta.',
          optionAnalyses: [
            { key: 'A', reason: 'Salah. Hanya berstatus rumor yang beredar, bukan fakta.' },
            { key: 'B', reason: 'Salah. 1,4 juta hanya menekan tombol dukungan media sosial.' },
            { key: 'C', reason: 'Benar. Fakta geografis dan keamanan tertulis tegas di paragraf 1.' },
            { key: 'D', reason: 'Salah. Pemerintah akhirnya mengakui keberadaannya pada paragraf 4.' },
            { key: 'E', reason: 'Salah. Bertentangan dengan fakta sebagian pekerja kehilangan nyawa.' },
          ],
          fastTrackStrategy:
            'Bandingkan label "rumor" vs angka terukur ("95 km persegi"). Opsi fakta sejati tidak memakai manipulasi makna angka.',
          snbtTips:
            'Waspadai jebakan klasik SNBT: menyamakan jumlah "likes/tanda tangan daring" dengan jumlah "peserta yang hadir fisik".',
        },
      },
      {
        number: 20,
        stimulusId: 'teks-4',
        competency: 'Analisis Kepaduan & Gagasan Paragraf',
        type: 'multiple-choice',
        stem: 'Paragraf yang memiliki **dua gagasan berbeda** sehingga sangat tepat dipecah menjadi dua paragraf terpisah adalah paragraf ...',
        options: [
          { key: 'A', text: 'satu' },
          { key: 'B', text: 'dua' },
          { key: 'C', text: 'tiga' },
          { key: 'D', text: 'empat' },
          { key: 'E', text: 'lima' },
        ],
        correctAnswer: 'D',
        irt: { discrimination: 1.48, difficulty: 0.95, guessing: 0.15 },
        explanation: {
          summary: 'Paragraf empat memuat dua topik terpisah: (1) gugatan hukum lingkungan & pengecualian kerahasiaan negara, serta (2) pemotretan bukit/citra satelit yang memaksa pengakuan resmi pemerintah.',
          formalExplanation:
            'Mari periksa kesatuan ide tiap paragraf: Paragraf 1 fokus pada profil umum dan lokasi Boreal-9. Paragraf 2 fokus pada petisi daring viral dan maknanya. Paragraf 3 fokus pada kesaksian paparan limbah terhadap pekerja dan status proyek hitam. Paragraf 4 justru memiliki patahan topik yang jelas: bagian pertama (kalimat 1–2) membahas jalannya litigasi hukum dan pengecualian eksekutif yang menemui jalan buntu, sedangkan bagian kedua (kalimat 3, diawali kata "Namun") melompat ke aksi pemotretan dari bukit dan citra satelit asing yang berujung pada pengakuan pemerintah. Paragraf 5 kembali padu membahas fungsi rumor dan penutup empati penulis. Oleh karena itu, paragraf empat sangat tepat dipecah menjadi dua paragraf.',
          stimulusAnalysis:
            'Ciri khas paragraf bergagasan ganda dalam SNBT adalah adanya pergantian subjek, waktu, atau arah kejadian drastis di tengah paragraf yang dipisahkan konjungsi "Namun".',
          reasoningSteps: [
            'Catat inti topik setiap paragraf dalam 2–3 kata.',
            'Paragraf 1: Profil lokasi. Paragraf 2: Petisi daring. Paragraf 3: Pekerja & limbah. Paragraf 5: Rumor & penutup.',
            'Paragraf 4: [Litigasi hukum] + [Bukti foto/satelit & pengakuan pemerintah] -> dua gagasan terpisah!',
          ],
          whyCorrect:
            'Hanya paragraf empat yang menggabungkan dua episode tindakan berbeda (gugatan pengadilan vs pembuktian visual publik/satelit) yang masing-masing layak berdiri sebagai paragraf mandiri.',
          optionAnalyses: [
            { key: 'A', reason: 'Salah. Seluruh kalimat berfokus pada pengenalan profil & kerahasiaan lokasi.' },
            { key: 'B', reason: 'Salah. Seluruh kalimat berfokus pada dinamika kampanye petisi daring.' },
            { key: 'C', reason: 'Salah. Seluruh kalimat konsisten membahas kasus limbah pada mantan pekerja.' },
            { key: 'D', reason: 'Benar. Memuat dua gagasan berbeda: (1) gugatan hukum & hambatan eksekutif, (2) foto bukit/satelit & pengakuan resmi.' },
            { key: 'E', reason: 'Salah. Fokus pada dampak pengalihan isu oleh rumor dan refleksi penutup.' },
          ],
          fastTrackStrategy:
            'Cari paragraf yang di tengah-tengahnya memiliki pergeseran pelaku + lokasi + hasil (misalnya dari "pengadilan buntu" melompat ke "memotret dari bukit + satelit").',
          snbtTips:
            'Paragraf ideal hanya boleh memiliki 1 gagasan utama. Bila satu paragraf bisa diberi dua subjudul berbeda, itulah jawabannya.',
        },
      },
    ],
  },
  {
    id: 'teks-5',
    order: 5,
    label: 'Teks 5',
    title: 'Era Pembelajaran Mikro dan Kampus Hibrida Menuju 2027',
    subtitle: 'Transformasi Pendidikan & Karier Masa Depan',
    sourceNote: 'Naskah asli disusun untuk Latihan Literasi SNBT 2027 (tema pendidikan modular & industri).',
    questionRangeLabel: 'Soal 21 s.d. 25',
    introInstruction:
      'Bacalah teks di bawah ini dengan saksama untuk menjawab soal nomor 21 sampai dengan 25!',
    paragraphs: [
      'Pada era digital, cara manusia menempuh pendidikan tinggi mulai mengalami pergeseran besar. Jika sebelumnya gelar akademik identik dengan perkuliahan tatap muka selama empat tahun di ruang kelas tetap, kini model pembelajaran mikro (*micro-credential*) dan kampus hibrida makin diminati generasi muda. Belajar dari mana saja dengan ritme yang dapat disesuaikan terlihat seperti jawaban atas kebutuhan zaman. Skema modular ini memang menawarkan beragam keunggulan, antara lain peserta dapat memilih materi yang relevan dengan minat karier, menuntaskan proyek praktis secara mandiri, serta tetap mempertahankan pekerjaan paruh waktu. Bahkan, pekerja profesional pun memanfaatkan akhir pekan untuk menyelesaikan sertifikasi singkat tanpa harus meninggalkan tanggung jawab utamanya.',
      'Melihat kemudahan tersebut, tidak mengherankan apabila survei pendidikan tinggi mencatat peningkatan signifikan jumlah mahasiswa muda yang memadukan kuliah reguler dengan kursus modular. Perkembangan teknologi turut mempercepat arus perubahan ini. Sistem pembelajaran adaptif berbasis data, laboratorium awan, dan platform simulasi virtual menjadikan praktik jarak jauh lebih terjangkau serta efisien. Perguruan tinggi dan perusahaan pun mulai terbuka terhadap pendekatan ini karena menekan biaya operasional gedung sekaligus mempercepat pembaruan kurikulum. Dengan hadirnya berbagai platform lintas negara, kompetisi dan pertukaran pengetahuan global pun menjadi makin terbuka.',
      'Meskipun menjanjikan fleksibilitas tinggi, model ini bukannya tanpa risiko. Salah satu tantangan terbesarnya adalah belum meratanya pengakuan formal atas sertifikasi mikro oleh seluruh institusi dan perusahaan. Berbeda dengan ijazah konvensional, bobot nilai sertifikat modular kerap bergantung pada reputasi penyelenggara semata. Selain itu, minimnya pendampingan langsung dari pengajar dan berkurangnya interaksi sosial antarmahasiswa berpotensi memicu isolasi akademik serta melemahkan kemampuan kerja tim. Batas antara waktu belajar, bekerja, dan beristirahat yang kabur di ruang digital juga kerap menimbulkan kejenuhan layar serta kelelahan mental.',
      'Lebih jauh, perubahan kebutuhan industri global turut memperbesar tekanan tersebut. Memasuki tahun 2027, laju inovasi teknologi mendorong banyak perusahaan menuntut keterampilan spesifik yang siap pakai dalam waktu singkat, ketimbang sekadar mengandalkan gelar umum. Bagi pelajar, situasi ini membuka peluang luas sekaligus menuntut kewaspadaan. Kemahiran belajar mandiri dan literasi digital tingkat tinggi kini menjadi keharusan agar seseorang tetap relevan. Di sisi lain, saat makin banyak kampus beralih ke sistem modular, regulasi akreditasi dan perlindungan hak peserta didik masih sering tertinggal dibandingkan kecepatan inovasi platform belajar.',
      'Untuk menjawab tantangan tersebut, generasi pembelajar masa depan perlu membangun keterampilan kunci seperti manajemen waktu, daya adaptasi, serta etika belajar mandiri. Bergabung dalam komunitas diskusi profesi dan jejaring alumni dapat mengurangi rasa terisolasi sekaligus membuka akses kolaborasi baru. Pada saat yang sama, pemerintah, kampus, dan industri wajib bersinergi menciptakan ekosistem pendidikan yang sehat. Penyelarasan standar akreditasi, perluasan akses internet merata, serta skema verifikasi kompetensi transparan menjadi langkah krusial. Sebab, pembelajaran fleksibel pada era modern adalah peluang sekaligus ujian kedewasaan bagi generasi masa depan.',
    ],
    footerMotivation: 'Kalau bisa dianalisis dengan logika, mengapa harus ditebak?',
    questions: [
      {
        number: 21,
        stimulusId: 'teks-5',
        competency: 'Merangkum Keseluruhan Bacaan',
        type: 'multiple-choice',
        stem: 'Ringkasan yang paling tepat untuk mewakili keseluruhan isi bacaan di atas adalah ...',
        options: [
          {
            key: 'A',
            text: 'Selain menawarkan beragam keunggulan fleksibilitas, pembelajaran mikro dan kampus hibrida menghadapi sejumlah tantangan sehingga peserta didik serta pemangku kepentingan perlu membangun adaptasi, keterampilan kunci, dan ekosistem pendukung yang kuat.',
          },
          {
            key: 'B',
            text: 'Persaingan antarplatform belajar lintas negara membuat seluruh mahasiswa tidak lagi membutuhkan ijazah konvensional maupun ruang kelas tatap muka selama empat tahun.',
          },
          {
            key: 'C',
            text: 'Fleksibilitas kuliah daring justru lebih banyak mendatangkan kejenuhan layar dan isolasi akademik sehingga seluruh perguruan tinggi wajib menutup program modularnya.',
          },
          {
            key: 'D',
            text: 'Pemerintah dan perusahaan harus segera mengganti semua mata kuliah teori dengan simulasi virtual dan laboratorium awan tanpa memperhatikan kebutuhan interaksi sosial.',
          },
          {
            key: 'E',
            text: 'Meningkatnya minat mahasiswa terhadap kursus singkat semata-mata disebabkan oleh murahnya biaya operasional gedung bagi perguruan tinggi modern.',
          },
        ],
        correctAnswer: 'A',
        irt: { discrimination: 1.3, difficulty: 0.1, guessing: 0.15 },
        explanation: {
          summary: 'Ringkasan harus merangkum alur utuh teks: keunggulan (P1–P2) + tantangan/tekanan (P3–P4) + solusi adaptasi & kolaborasi ekosistem (P5).',
          formalExplanation:
            'Sebuah ringkasan yang baik wajib memuat benang merah dari seluruh paragraf secara seimbang tanpa menghilangkan bagian penting atau melebih-lebihkan salah satu sisi. Teks 5 tersusun atas tiga blok besar: (1) tren dan keunggulan pembelajaran mikro/hibrida beserta faktor pendorong teknologinya (paragraf 1–2); (2) risiko, ketidakmerataan pengakuan, dan tekanan industri 2027 (paragraf 3–4); serta (3) solusi keterampilan mandiri dan sinergi ekosistem pendukung (paragraf 5). Hanya opsi A yang mencakup ketiga blok tersebut secara proporsional.',
          stimulusAnalysis:
            'Cek kalimat pertama setiap paragraf untuk melihat peta struktur teks: Pergeseran + keunggulan -> pendorong teknologi -> risiko/tantangan -> tekanan industri -> solusi kolaboratif.',
          reasoningSteps: [
            'Pastikan ringkasan memuat 3 elemen: keunggulan, tantangan, dan solusi.',
            'Eliminasi opsi berat sebelah atau ekstrem: B ("tidak lagi membutuhkan"), C ("wajib menutup"), D ("mengganti semua"), E ("semata-mata").',
            'Verifikasi opsi A mencakup seluruh blok paragraf secara akurat.',
          ],
          whyCorrect:
            'Opsi A merangkum seluruh perkembangan gagasan dari paragraf pertama hingga kelima secara berimbang.',
          optionAnalyses: [
            { key: 'A', reason: 'Benar. Merangkum keunggulan, tantangan, dan solusi secara lengkap dan proporsional.' },
            { key: 'B', reason: 'Salah. Teks tidak menyatakan ijazah konvensional dan tatap muka tidak lagi dibutuhkan.' },
            { key: 'C', reason: 'Salah. Terlalu negatif dan tidak menganjurkan penutupan program modular.' },
            { key: 'D', reason: 'Salah. Teks justru menekankan pentingnya mengurangi isolasi dan menjaga interaksi sosial.' },
            { key: 'E', reason: 'Salah. Hanya mengambil satu detail dari paragraf 2 dan memakai kata ekstrem "semata-mata".' },
          ],
          fastTrackStrategy:
            'Ringkasan bacaan panjang yang benar hampir selalu berpola: "[Topik] memiliki keunggulan ..., tetapi juga tantangan ..., sehingga diperlukan solusi ...".',
          snbtTips:
            'Cepat buang opsi ringkasan yang hanya mewakili 1 paragraf atau memakai kata penyempit seperti "hanya", "semata-mata", dan "seluruh".',
        },
      },
      {
        number: 22,
        stimulusId: 'teks-5',
        competency: 'Prediksi Bersyarat (Inferensi)',
        type: 'multiple-choice',
        stem: 'Minat terhadap pembelajaran mikro dan kampus hibrida diprediksi akan semakin tinggi dan berkelanjutan di masa depan **jika** ...',
        options: [
          {
            key: 'A',
            text: 'seluruh ruang kelas fisik dihapuskan agar biaya operasional kampus turun sepenuhnya.',
          },
          {
            key: 'B',
            text: 'materi kursus sengaja diperpanjang agar melampaui masa studi empat tahun reguler.',
          },
          {
            key: 'C',
            text: 'pengakuan formal serta standar akreditasi sertifikasi mikro disetarakan secara adil oleh industri dan lembaga.',
          },
          {
            key: 'D',
            text: 'peserta didik diwajibkan belajar secara tertutup tanpa bergabung dalam komunitas diskusi.',
          },
          {
            key: 'E',
            text: 'batas antara waktu belajar, bekerja, dan istirahat dibuat makin kabur demi efisiensi.',
          },
        ],
        correctAnswer: 'C',
        irt: { discrimination: 1.2, difficulty: -0.15, guessing: 0.15 },
        explanation: {
          summary: 'Tantangan terbesar yang menghambat skema ini adalah belum meratanya pengakuan formal dan ketertinggalan regulasi akreditasi (P3–P4). Jika itu teratasi, minat akan makin kuat.',
          formalExplanation:
            'Untuk memprediksi kondisi yang mendorong minat makin besar, identifikasi terlebih dahulu penghambat terbesarnya dalam teks. Paragraf ketiga menyebutkan: "Salah satu tantangan terbesarnya adalah belum meratanya pengakuan formal atas sertifikasi mikro oleh seluruh institusi dan perusahaan." Paragraf kelima pun menegaskan perlunya penyelarasan standar akreditasi dan verifikasi kompetensi transparan. Maka, jaminan pengakuan formal & akreditasi yang adil adalah syarat paling logis.',
          stimulusAnalysis:
            'Ubah kalimat "tantangan terbesar" di paragraf 3 menjadi solusi kondisional ("jika teratasi").',
          reasoningSteps: [
            'Lacak hambatan utama di paragraf 3 (belum meratanya pengakuan formal sertifikasi mikro).',
            'Lacak solusi di paragraf 5 (penyelarasan standar akreditasi).',
            'Cocokkan dengan opsi C.',
          ],
          whyCorrect:
            'Menjawab hambatan terbesar secara langsung merupakan syarat paling realistis untuk meningkatkan adopsi jangka panjang.',
          optionAnalyses: [
            { key: 'A', reason: 'Salah. Penghapusan ruang kelas fisik mengabaikan pentingnya pendampingan tatap muka.' },
            { key: 'B', reason: 'Salah. Justru bertolak belakang dengan keunggulan kursus yang singkat dan modular.' },
            { key: 'C', reason: 'Benar. Langsung mengatasi kendala terbesar pada paragraf 3 dan 4.' },
            { key: 'D', reason: 'Salah. Bertentangan dengan saran bergabung dalam komunitas diskusi.' },
            { key: 'E', reason: 'Salah. Kaburnya batas waktu adalah masalah pemicu kelelahan mental, bukan pendorong minat.' },
          ],
          fastTrackStrategy:
            'Soal "diprediksi makin meningkat jika..." adalah kebalikan langsung dari "kelemahan/tantangan terbesarnya" di dalam teks.',
          snbtTips:
            'Abaikan opsi yang terdengar sarkastis atau mengubah sifat buruk teks menjadi syarat.',
        },
      },
      {
        number: 23,
        stimulusId: 'teks-5',
        competency: 'Hubungan Sebab-Akibat',
        type: 'multiple-choice',
        stem: 'Dampak langsung dari makin banyaknya perguruan tinggi dan platform lintas negara yang menerapkan sistem modular adalah ...',
        options: [
          {
            key: 'A',
            text: 'kompetisi dan pertukaran pengetahuan lintas negara menjadi makin terbuka.',
          },
          {
            key: 'B',
            text: 'regulasi akreditasi di semua negara otomatis langsung menyusul kecepatan inovasi teknologi.',
          },
          {
            key: 'C',
            text: 'risiko isolasi akademik serta kejenuhan layar hilang sepenuhnya dari pengalaman mahasiswa.',
          },
          {
            key: 'D',
            text: 'kemampuan kerja tim setiap lulusan otomatis meningkat tajam tanpa interaksi sosial.',
          },
          {
            key: 'E',
            text: 'pekerja profesional tidak perlu lagi membagi waktu belajar di akhir pekan.',
          },
        ],
        correctAnswer: 'A',
        irt: { discrimination: 1.05, difficulty: -0.75, guessing: 0.15 },
        explanation: {
          summary: 'Kalimat terakhir paragraf kedua menyatakan secara langsung bahwa hadirnya berbagai platform lintas negara membuat kompetisi dan pertukaran pengetahuan global makin terbuka.',
          formalExplanation:
            'Paragraf kedua ditutup dengan kalimat: "Dengan hadirnya berbagai platform lintas negara, kompetisi dan pertukaran pengetahuan global pun menjadi makin terbuka." Kalimat ini secara eksplisit menjawab dampak positif sekaligus dinamika yang ditimbulkan oleh adopsi sistem modular oleh kampus dan platform lintas negara.',
          stimulusAnalysis:
            'Fokus pada kalimat terakhir paragraf kedua yang mengandung pola sebab-akibat "Dengan hadirnya ..., [dampak]".',
          reasoningSteps: [
            'Pindai kata kunci "platform lintas negara" pada paragraf kedua.',
            'Ambil akibat langsung yang mengikuti koma.',
            'Pastikan opsi B, C, D, dan E semuanya bertentangan dengan fakta di paragraf 3–4.',
          ],
          whyCorrect:
            'Opsi A dikutip secara setia dari makna kalimat terakhir paragraf kedua.',
          optionAnalyses: [
            { key: 'A', reason: 'Benar. Sesuai kalimat penutup paragraf kedua.' },
            { key: 'B', reason: 'Salah. Paragraf 4 justru menyebut regulasi masih sering tertinggal.' },
            { key: 'C', reason: 'Salah. Isolasi dan kejenuhan layar tetap menjadi tantangan pada paragraf 3.' },
            { key: 'D', reason: 'Salah. Minim interaksi justru melemahkan kemampuan kerja tim.' },
            { key: 'E', reason: 'Salah. Teks menyebut pekerja memanfaatkan akhir pekan untuk sertifikasi singkat.' },
          ],
          fastTrackStrategy:
            'Cek kalimat penutup paragraf yang memuat pendorong teknologi (paragraf 2) — akibat langsungnya selalu dinyatakan tegas di sana.',
          snbtTips:
            'Berhati-hatilah dengan opsi yang memakai kata "otomatis" atau "sepenuhnya" karena jarang sekali mencerminkan hubungan sebab-akibat dalam teks akademik.',
        },
      },
      {
        number: 24,
        stimulusId: 'teks-5',
        competency: 'Identifikasi Profil Sasaran / Pengecualian',
        type: 'multiple-choice',
        stem: 'Model pembelajaran mikro dan kampus hibrida cenderung lebih diminati oleh kelompok berikut, **kecuali** ...',
        options: [
          {
            key: 'A',
            text: 'mahasiswa yang menginginkan ritme belajar fleksibel dan materi sesuai minat karier.',
          },
          {
            key: 'B',
            text: 'pelajar yang ingin menuntaskan proyek praktis sambil tetap bekerja paruh waktu.',
          },
          {
            key: 'C',
            text: 'pekerja profesional yang ingin mengambil sertifikasi singkat pada akhir pekan.',
          },
          {
            key: 'D',
            text: 'peserta didik yang mengutamakan pendampingan tatap muka penuh serta jadwal kelas tetap selama empat tahun.',
          },
          {
            key: 'E',
            text: 'individu yang siap membangun kemahiran belajar mandiri dan literasi digital.',
          },
        ],
        correctAnswer: 'D',
        irt: { discrimination: 1.08, difficulty: -0.7, guessing: 0.15 },
        explanation: {
          summary: 'Peserta yang mengutamakan tatap muka penuh dan jadwal kelas tetap empat tahun merupakan profil sistem konvensional, bukan peminat utama model modular/hibrida.',
          formalExplanation:
            'Paragraf pertama secara tegas membandingkan model lama ("perkuliahan tatap muka selama empat tahun di ruang kelas tetap") dengan model baru yang diminati: ritme fleksibel (A), proyek praktis sambil bekerja paruh waktu (B), dan pekerja profesional yang memanfaatkan akhir pekan (C). Paragraf keempat juga menekankan profil pembelajar mandiri dan melek digital (E). Dengan demikian, kelompok D adalah satu-satunya pengecualian.',
          stimulusAnalysis:
            'Cocokkan opsi D dengan definisi sistem pendidikan lama pada kalimat kedua paragraf pertama.',
          reasoningSteps: [
            'Perhatikan kata negatif "kecuali".',
            'Tandailah ciri sistem lama (tatap muka penuh, ruang kelas tetap, 4 tahun).',
            'Pilih opsi D yang jelas-jelas merujuk pada preferensi sistem lama.',
          ],
          whyCorrect:
            'Profil D bertolak belakang dengan karakteristik fleksibilitas waktu dan ruang yang menjadi daya tarik utama sistem hibrida.',
          optionAnalyses: [
            { key: 'A', reason: 'Sesuai paragraf 1: ritme dapat disesuaikan dan materi relevan minat karier.' },
            { key: 'B', reason: 'Sesuai paragraf 1: proyek praktis sambil mempertahankan pekerjaan paruh waktu.' },
            { key: 'C', reason: 'Sesuai paragraf 1: pekerja profesional mengambil sertifikasi di akhir pekan.' },
            { key: 'D', reason: 'Benar (pengecualian). Merupakan ciri sistem kuliah konvensional, bukan peminat model hibrida.' },
            { key: 'E', reason: 'Sesuai paragraf 4: kemahiran belajar mandiri dan literasi digital menjadi kunci sistem ini.' },
          ],
          fastTrackStrategy:
            'Dalam teks kontras "lama vs baru", pengecualian peminat tren baru hampir pasti mencerminkan sifat tren lama.',
          snbtTips:
            'Jangan lupa membaca kembali kalimat "kecuali" sebelum mengklik opsi terakhir Anda.',
        },
      },
      {
        number: 25,
        stimulusId: 'teks-5',
        competency: 'Amanat / Pesan Tersirat Teks',
        type: 'multiple-choice',
        stem: 'Maraknya model pembelajaran mikro dan kampus hibrida menyiratkan pesan penting bagi generasi pembelajar masa depan bahwa ...',
        options: [
          {
            key: 'A',
            text: 'hanya lulusan kursus komputer daring yang akan diterima bekerja oleh perusahaan besar pada 2027.',
          },
          {
            key: 'B',
            text: 'gelar sarjana reguler pasti tidak lagi bernilai sedikit pun sehingga sebaiknya segera ditinggalkan.',
          },
          {
            key: 'C',
            text: 'mereka harus terus beradaptasi, menjaga manajemen waktu, dan mengasah kompetensi relevan agar tidak tertinggal dalam perubahan dinamis.',
          },
          {
            key: 'D',
            text: 'tanggung jawab penjaminan mutu pendidikan sepenuhnya hanya dibebankan kepada mahasiswa secara pribadi.',
          },
          {
            key: 'E',
            text: 'generasi muda sebaiknya menghindari segala bentuk program belajar berbasis teknologi karena memicu kejenuhan.',
          },
        ],
        correctAnswer: 'C',
        irt: { discrimination: 1.24, difficulty: -0.1, guessing: 0.15 },
        explanation: {
          summary: 'Pesan tersirat teks mengajak generasi muda beradaptasi aktif, mengatur waktu secara disiplin, dan mengasah kompetensi yang relevan agar tetap kompetitif.',
          formalExplanation:
            'Pada paragraf keempat dan kelima, penulis menegaskan bahwa perubahan kebutuhan industri menuntut seseorang tetap relevan melalui adaptasi, manajemen waktu, etika belajar mandiri, dan keterlibatan dalam komunitas. Kalimat penutup berbunyi: "pembelajaran fleksibel pada era modern adalah peluang sekaligus ujian kedewasaan bagi generasi masa depan." Oleh sebab itu, pesan tersirat yang paling utuh dan membangun adalah opsi C.',
          stimulusAnalysis:
            'Sintesis amanat dari paragraf 4 ("agar seseorang tetap relevan") dan paragraf 5 ("manajemen waktu, daya adaptasi, etika belajar mandiri").',
          reasoningSteps: [
            'Eliminasi pesan ekstrem/pesimis: A ("hanya kursus komputer"), B ("tidak lagi bernilai sedikit pun"), E ("menghindari segala teknologi").',
            'Eliminasi opsi yang meniadakan peran pemerintah/kampus/industri (D).',
            'Pilih pesan konstruktif yang sejalan dengan teks (C).',
          ],
          whyCorrect:
            'Opsi C merangkum nilai utama paragraf 4–5 secara dewasa, inklusif, dan tepat sasaran.',
          optionAnalyses: [
            { key: 'A', reason: 'Salah. Menyempitkan pesan hanya pada kursus komputer dan memakai kata mutlak "hanya".' },
            { key: 'B', reason: 'Salah. Teks justru menyebut pengakuan formal ijazah konvensional masih kuat.' },
            { key: 'C', reason: 'Benar. Merangkum esensi adaptasi, disiplin waktu, dan pengembangan keterampilan relevan.' },
            { key: 'D', reason: 'Salah. Paragraf 5 menekankan sinergi pemerintah, kampus, dan industri.' },
            { key: 'E', reason: 'Salah. Menghindari teknologi justru membuat pembelajar tertinggal.' },
          ],
          fastTrackStrategy:
            'Pesan tersirat dalam artikel pendidikan SNBT selalu bernada solutif, seimbang, dan mendorong adaptasi.',
          snbtTips:
            'Hindari opsi yang memakai kata eksklusif ("hanya", "pasti tidak", "sepenuhnya hanya", "segala bentuk").',
        },
      },
    ],
  },
  {
    id: 'teks-6',
    order: 6,
    label: 'Teks 6',
    title: 'Sulawesi Selatan Menuju Episentrum Wisata Bahari dan Geopark 2027',
    subtitle: 'Laporan Ekonomi Daerah & Pariwisata Berbasis Data',
    sourceNote: 'Naskah asli disusun untuk Latihan Literasi SNBT 2027 (tema pengembangan wilayah & data wisata).',
    questionRangeLabel: 'Soal 26 s.d. 30',
    introInstruction:
      'Bacalah teks di bawah ini dengan saksama untuk menjawab soal nomor 26 sampai dengan 30!',
    paragraphs: [
      'Pada tahun 2027, Sulawesi Selatan diyakini menjadi episentrum baru pariwisata di kawasan timur Indonesia. Data tahun 2025 mencatat pergerakan wisatawan nusantara di provinsi ini mencapai 68.420.350 perjalanan—tertinggi di luar Pulau Jawa dan Bali. Menurut Ketua Badan Promosi Wisata Sulsel, Andi Firmansyah, potensi besar tersebut muncul karena wisatawan terus mencari destinasi alternatif yang otentik selain Bali dan Labuan Bajo. Keterbukaan akses menuju sejumlah kabupaten pun makin baik berkat beroperasinya bandara baru di Kabupaten Bone serta pengembangan jalur kereta api Makassar–Parepare yang terus diperluas menuju kawasan pegunungan utara (meski jalur tahap awalnya baru berakhir di Kota Parepare dan belum menjangkau Tana Toraja). "Daerah harus gesit membangun pusat kuliner, cendera mata, dan wisata tematik di sekitar stasiun serta bandara," ujarnya.',
      'Ragam destinasi Sulawesi Selatan terbilang sangat lengkap, membentang dari perbukitan karst purba Maros–Pangkep, wisata bahari pesisir, taman wisata buatan, hingga kekayaan kuliner dan adat istiadat. Kelengkapan ini dinilai menjadi magnet kuat bagi para investor perhotelan maupun jasa perjalanan. Dengan populasi mencapai sekitar 9,4 juta jiwa, pasar domestiknya juga sangat menjanjikan. Meski secara geografis posisinya kerap dinilai diapit oleh dua kutub wisata populer, yakni Bali dan Raja Ampat, Ketua Forum Industri Wisata Makassar, Ratna Puspitasari, menegaskan bahwa kelengkapan moda transportasi menjadi keunggulan tersendiri. "Akses udara tidak hanya bertumpu di Makassar, tetapi juga terhubung melalui bandara di Toraja, Luwu, dan Bone," tuturnya. "Keberadaan pelabuhan penumpang laut serta jalur kereta tahap awal hingga Parepare turut memperkaya pilihan rute pengunjung," lanjutnya.',
      'Kemudahan akses transportasi mendorong pertumbuhan pesat hotel, restoran tematik, dan kafe lokal di hampir 24 kabupaten/kota. Perguruan tinggi di daerah itu pun berlomba membuka program studi pariwisata, manajemen perhotelan, dan kuliner demi menyiapkan sumber daya manusia terampil. Kreativitas generasi muda daerah dianggap menjadi motor pendorong utama munculnya inovasi paket wisata baru, mulai dari tur edukasi geopark hingga penginapan ramah lingkungan di tepi pantai.',
      'Berdasarkan data Badan Pusat Statistik (BPS) Sulawesi Selatan, tercatat sebanyak 312 destinasi wisata alam, 224 wisata buatan, dan 612 objek wisata budaya serta kuliner. Angka ini meningkat signifikan sehingga total mencapai 1.148 destinasi aktif. Koordinator Komunitas Kriya dan Budaya Sulawesi Selatan, Hendra Wijaya, menegaskan bahwa sinergi kampus dengan pemerintah daerah menjadi faktor kunci keberhasilan promosi. Sebagai contoh, kolaborasi tahunan dengan Pemerintah Kabupaten Bulukumba sukses menggelar Festival Pinisi dan Maritim di pesisir Tanah Beru. "Setiap musim festival, kami tidak kesulitan menghadirkan wisatawan mancanegara yang antusias menyaksikan tradisi pembuatan perahu kayu bersejarah itu," ungkapnya.',
    ],
    footerMotivation: 'Satu soal ditaklukkan, satu langkah menuju PTN impian! Tetap fokus!',
    questions: [
      {
        number: 26,
        stimulusId: 'teks-6',
        competency: 'Identifikasi Alasan Utama Berbasis Fakta',
        type: 'multiple-choice',
        stem: 'Berdasarkan paragraf pertama bacaan, alasan utama yang mendukung keyakinan bahwa Sulawesi Selatan berpotensi menjadi episentrum baru pariwisata di kawasan timur Indonesia adalah ...',
        options: [
          {
            key: 'A',
            text: 'keberhasilannya mencatatkan pergerakan wisatawan nusantara tertinggi di luar Pulau Jawa dan Bali.',
          },
          {
            key: 'B',
            text: 'berakhirnya seluruh perjalanan wisata menuju Bali dan Labuan Bajo pada tahun 2025.',
          },
          {
            key: 'C',
            text: 'telah beroperasinya jalur kereta api cepat dari Makassar langsung hingga Tana Toraja.',
          },
          {
            key: 'D',
            text: 'seluruh pusat cendera mata sudah terpusat secara merata di dalam gedung bandara Bone.',
          },
          {
            key: 'E',
            text: 'statusnya sebagai satu-satunya provinsi yang memiliki objek wisata kuliner di Indonesia.',
          },
        ],
        correctAnswer: 'A',
        irt: { discrimination: 1.08, difficulty: -0.75, guessing: 0.15 },
        explanation: {
          summary: 'Data 68.420.350 pergerakan wisatawan nusantara—tertinggi di luar Jawa dan Bali—menjadi bukti utama yang dibuka pada paragraf pertama.',
          formalExplanation:
            'Kalimat kedua paragraf pertama langsung menyokong klaim pembuka ("diyakini menjadi episentrum baru") dengan bukti kuantitatif kuat: "Data tahun 2025 mencatat pergerakan wisatawan nusantara di provinsi ini mencapai 68.420.350 perjalanan—tertinggi di luar Pulau Jawa dan Bali." Sementara itu, opsi B, C, D, dan E seluruhnya memuat distorsi fakta teks.',
          stimulusAnalysis:
            'Perhatikan pasangan klaim pada kalimat 1 dan bukti angka langsung pada kalimat 2 paragraf pertama.',
          reasoningSteps: [
            'Periksa data pembuka di paragraf 1 (68.420.350 perjalanan).',
            'Singkirkan fakta palsu: wisata Bali berhenti (B), kereta sampai Toraja (C), sudah merata (D), satu-satunya kuliner (E).',
            'Pilih opsi A yang benar-benar bertumpu pada bukti teks.',
          ],
          whyCorrect:
            'Opsi A menyajikan fakta pembuktian paling akurat yang tertulis langsung pada paragraf pertama.',
          optionAnalyses: [
            { key: 'A', reason: 'Benar. Didukung data 68.420.350 perjalanan wisatawan nusantara.' },
            { key: 'B', reason: 'Salah. Tidak dinyatakan wisata Bali dan Labuan Bajo berakhir.' },
            { key: 'C', reason: 'Salah. Jalur kereta tahap awal baru berakhir di Kota Parepare, belum sampai Tana Toraja.' },
            { key: 'D', reason: 'Salah. Andi Firmansyah baru mengimbau agar daerah gesit membangunnya.' },
            { key: 'E', reason: 'Salah. Klaim "satu-satunya provinsi" tidak masuk akal dan tidak ada di teks.' },
          ],
          fastTrackStrategy:
            'Bila soal menanyakan alasan utama di paragraf pembuka, cek kalimat kedua yang memuat data pembanding atau angka rekor.',
          snbtTips:
            'Waspadai pernyataan imbauan ("harus membangun") yang disulap menjadi seolah-olah sudah selesai dibangun.',
        },
      },
      {
        number: 27,
        stimulusId: 'teks-6',
        competency: 'Evaluasi Faktor Investasi / Pengecualian',
        type: 'multiple-choice',
        stem: 'Berikut ini merupakan daya tarik yang mendorong investor melirik sektor pariwisata Sulawesi Selatan, **kecuali** ...',
        options: [
          {
            key: 'A',
            text: 'keberadaan bandara yang tersebar di Makassar, Toraja, Luwu, dan Bone.',
          },
          {
            key: 'B',
            text: 'kelengkapan pilihan transportasi mulai dari jalur udara, pelabuhan laut, hingga kereta tahap awal.',
          },
          {
            key: 'C',
            text: 'ragam objek wisata yang lengkap, meliputi wisata alam, bahari, buatan, kuliner, dan adat istiadat.',
          },
          {
            key: 'D',
            text: 'letaknya yang secara geografis diapit oleh dua kutub wisata populer, yakni Bali dan Raja Ampat.',
          },
          {
            key: 'E',
            text: 'dukungan pasar domestik yang besar dari sekitar 9,4 juta jiwa penduduk.',
          },
        ],
        correctAnswer: 'D',
        irt: { discrimination: 1.35, difficulty: 0.35, guessing: 0.15 },
        explanation: {
          summary: 'Posisi yang diapit oleh Bali dan Raja Ampat justru disajikan sebagai kalimat konsesif ("Meski secara geografis..."), bukan sebagai alasan positif penarik investor.',
          formalExplanation:
            'Baca kalimat keempat paragraf kedua dengan cermat: "Meski secara geografis posisinya kerap dinilai diapit oleh dua kutub wisata populer, yakni Bali dan Raja Ampat, Ketua Forum Industri Wisata Makassar, Ratna Puspitasari, menegaskan bahwa kelengkapan moda transportasi menjadi keunggulan tersendiri." Penggunaan kata hubung pertentangan "Meski" menandakan bahwa posisi geografis tersebut justru dianggap hambatan/tantangan bersaing, bukan daya tarik investasi. Sebaliknya, opsi A, B, C, dan E secara eksplisit dipuji sebagai keunggulan bagi investor.',
          stimulusAnalysis:
            'Perhatikan fungsi konjungsi konsesif "Meski" pada paragraf kedua yang membedakan faktor penghambat dari faktor pendukung.',
          reasoningSteps: [
            'Lacak setiap opsi di paragraf kedua.',
            'Periksa kata sambung tepat di depan kalimat letak geografis ("Meski secara geografis posisinya...").',
            'Simpulkan bahwa D bukan alasan positif penarik investor, melainkan tantangan pembanding.',
          ],
          whyCorrect:
            'Kata "Meski" secara gramatikal membuktikan bahwa diapit oleh dua kutub wisata lain bukan faktor keunggulan investasi.',
          optionAnalyses: [
            { key: 'A', reason: 'Merupakan daya tarik karena disebutkan sebagai bukti akses udara tidak bertumpu di satu titik.' },
            { key: 'B', reason: 'Merupakan keunggulan transportasi yang ditekankan Ratna Puspitasari.' },
            { key: 'C', reason: 'Disebut tegas sebagai "magnet kuat bagi para investor".' },
            { key: 'D', reason: 'Benar (pengecualian). Didahului konjungsi "Meski", sehingga berkedudukan sebagai tantangan geografis, bukan daya tarik.' },
            { key: 'E', reason: 'Disebut sebagai pasar domestik yang "sangat menjanjikan".' },
          ],
          fastTrackStrategy:
            'Untuk soal pengecualian alasan positif, cari opsi yang di dalam teks didahului kata "meski", "walaupun", atau "kendati".',
          snbtTips:
            'Membaca konjungsi lebih bernilai daripada sekadar mencocokkan frasa! Frasa yang persis sama dengan teks bisa jadi jebakan jika berada di dalam klausa "meski".',
        },
      },
      {
        number: 28,
        stimulusId: 'teks-6',
        competency: 'Rekomendasi Kebijakan Daerah',
        type: 'multiple-choice',
        stem: 'Untuk mendukung keberhasilan Sulawesi Selatan sebagai destinasi wisata unggulan pada 2027, langkah strategis yang sebaiknya ditempuh pemerintah daerah adalah ...',
        options: [
          {
            key: 'A',
            text: 'mempercepat pengembangan daya tarik wisata dan sentra ekonomi lokal di sekitar stasiun serta bandara.',
          },
          {
            key: 'B',
            text: 'menghentikan seluruh program studi perhotelan dan kuliner agar tidak terjadi kelebihan lulusan.',
          },
          {
            key: 'C',
            text: 'menutup akses penerbangan menuju Toraja, Luwu, dan Bone agar wisatawan terpusat di Makassar.',
          },
          {
            key: 'D',
            text: 'mengurangi kolaborasi festival budaya tahunan dengan perguruan tinggi di daerah.',
          },
          {
            key: 'E',
            text: 'membatasi pengembangan destinasi wisata buatan karena sudah melebihi jumlah wisata alam.',
          },
        ],
        correctAnswer: 'A',
        irt: { discrimination: 1.05, difficulty: -0.8, guessing: 0.15 },
        explanation: {
          summary: 'Andi Firmansyah secara langsung menyarankan daerah agar gesit membangun pusat kuliner, cendera mata, dan wisata tematik di sekitar stasiun serta bandara.',
          formalExplanation:
            'Pada akhir paragraf pertama terdapat imbauan eksplisit dari Ketua Badan Promosi Wisata Sulsel: "Daerah harus gesit membangun pusat kuliner, cendera mata, dan wisata tematik di sekitar stasiun serta bandara." Langkah tersebut memanfaatkan keterbukaan akses transportasi baru menjadi nilai tambah ekonomi langsung. Opsi B, C, dan D justru merusak faktor pendorong keberhasilan yang disebutkan teks, sedangkan opsi E memuat data keliru (224 wisata buatan < 312 wisata alam).',
          stimulusAnalysis:
            'Cek kalimat kutipan langsung pada akhir paragraf pertama serta data angka BPS di paragraf keempat.',
          reasoningSteps: [
            'Cocokkan opsi A dengan kutipan langsung Andi Firmansyah.',
            'Verifikasi opsi E: 224 (buatan) tidak melebihi 312 (alam).',
            'Eliminasi opsi regresif B, C, dan D.',
          ],
          whyCorrect:
            'Opsi A selaras langsung dengan rekomendasi pejabat promosi wisata di dalam teks.',
          optionAnalyses: [
            { key: 'A', reason: 'Benar. Secara langsung merefleksikan saran pengembangan sekitar simpul transportasi.' },
            { key: 'B', reason: 'Salah. Peran kampus justru vital dalam mencetak SDM terampil.' },
            { key: 'C', reason: 'Salah. Tersebarnya bandara di beberapa kabupaten justru menjadi keunggulan.' },
            { key: 'D', reason: 'Salah. Sinergi kampus dan pemerintah daerah disebut sebagai "faktor kunci keberhasilan".' },
            { key: 'E', reason: 'Salah. Data BPS menunjukkan wisata buatan (224) lebih sedikit dari wisata alam (312).' },
          ],
          fastTrackStrategy:
            'Bila soal menanyakan "sebaiknya pemerintah melakukan", cari kalimat kutipan yang mengandung kata "harus" atau "perlu".',
          snbtTips:
            'Cepat cek klaim perbandingan angka pada opsi pengecoh (224 vs 312) untuk menggugurkannya tanpa ragu.',
        },
      },
      {
        number: 29,
        stimulusId: 'teks-6',
        competency: 'Analisis Dampak Peristiwa',
        type: 'multiple-choice',
        stem: 'Penyelenggaraan rutin Festival Pinisi dan Maritim di pesisir Tanah Beru berdampak langsung pada ...',
        options: [
          {
            key: 'A',
            text: 'hadirnya wisatawan mancanegara yang tertarik menyaksikan tradisi pembuatan perahu kayu bersejarah.',
          },
          {
            key: 'B',
            text: 'selesainya pembangunan jalur kereta api Makassar hingga mencapai wilayah Bulukumba.',
          },
          {
            key: 'C',
            text: 'penurunan tajam jumlah objek wisata budaya dan kuliner dalam catatan BPS daerah.',
          },
          {
            key: 'D',
            text: 'berhentinya aktivitas penelitian geopark purba di kawasan perbukitan Maros–Pangkep.',
          },
          {
            key: 'E',
            text: 'terpisahnya peran pemerintah kabupaten dari keterlibatan perguruan tinggi setempat.',
          },
        ],
        correctAnswer: 'A',
        irt: { discrimination: 1.0, difficulty: -0.95, guessing: 0.15 },
        explanation: {
          summary: 'Kutipan penutup paragraf keempat menyatakan festival tersebut membuat penyelenggara tidak kesulitan menghadirkan wisatawan mancanegara.',
          formalExplanation:
            'Kalimat terakhir paragraf keempat secara gamblang menjelaskan dampak Festival Pinisi dan Maritim: "Setiap musim festival, kami tidak kesulitan menghadirkan wisatawan mancanegara yang antusias menyaksikan tradisi pembuatan perahu kayu bersejarah itu." Dengan demikian, opsi A merupakan dampak nyata yang terverifikasi langsung dalam bacaan.',
          stimulusAnalysis:
            'Fokus pada dua kalimat terakhir paragraf keempat.',
          reasoningSteps: [
            'Pindai nama "Festival Pinisi dan Maritim".',
            'Baca kalimat kutipan langsung tepat setelahnya.',
            'Cocokkan dengan opsi A.',
          ],
          whyCorrect:
            'Opsi A tepat menyatakan dampak kunjungan wisatawan mancanegara sebagaimana dikutip Hendra Wijaya.',
          optionAnalyses: [
            { key: 'A', reason: 'Benar. Dinyatakan langsung oleh kutipan Hendra Wijaya di akhir teks.' },
            { key: 'B', reason: 'Salah. Jalur kereta tahap awal tidak menuju Bulukumba.' },
            { key: 'C', reason: 'Salah. Total destinasi aktif justru meningkat signifikan menjadi 1.148.' },
            { key: 'D', reason: 'Salah. Tidak ada kaitan negatif dengan geopark Maros–Pangkep.' },
            { key: 'E', reason: 'Salah. Festival itu justru lahir dari kolaborasi tahunan kampus dan pemerintah kabupaten.' },
          ],
          fastTrackStrategy:
            'Untuk soal dampak sebuah acara spesifik, lompat langsung ke paragraf tempat nama acara tersebut ditulis huruf kapital.',
          snbtTips:
            'Perhatikan bahwa dampak festival dalam laporan wisata hampir selalu dihubungkan dengan daya tarik turis asing maupun pelestarian tradisi.',
        },
      },
      {
        number: 30,
        stimulusId: 'teks-6',
        competency: 'Ketelitian Detail Geografis & Teks',
        type: 'multiple-choice',
        stem: 'Fasilitas transportasi berikut yang **bukan** merupakan keunggulan nyata Sulawesi Selatan saat ini berdasarkan bacaan adalah ...',
        options: [
          { key: 'A', text: 'bandara di Kabupaten Bone' },
          { key: 'B', text: 'bandara di Toraja' },
          { key: 'C', text: 'bandara di Makassar' },
          { key: 'D', text: 'jalur kereta api hingga Tana Toraja' },
          { key: 'E', text: 'jalur kereta api tahap awal hingga Kota Parepare' },
        ],
        correctAnswer: 'D',
        irt: { discrimination: 1.42, difficulty: 0.72, guessing: 0.15 },
        explanation: {
          summary: 'Paragraf 1 secara eksplisit memberi catatan dalam tanda kurung bahwa jalur kereta api tahap awal baru berakhir di Kota Parepare dan belum menjangkau Tana Toraja.',
          formalExplanation:
            'Soal ini menguji ketelitian membaca informasi tambahan di dalam tanda kurung! Pada paragraf pertama tertulis: "...serta pengembangan jalur kereta api Makassar–Parepare yang terus diperluas menuju kawasan pegunungan utara (meski jalur tahap awalnya baru berakhir di Kota Parepare dan belum menjangkau Tana Toraja)." Pada paragraf kedua pun ditegaskan keberadaan "jalur kereta tahap awal hingga Parepare" serta bandara di Makassar, Toraja, Luwu, dan Bone. Oleh karena itu, "jalur kereta api hingga Tana Toraja" belum tersedia dan bukan merupakan keunggulan nyata saat ini.',
          stimulusAnalysis:
            'Cek isi keterangan di dalam tanda kurung pada paragraf pertama — informasi dalam kurung sering sekali menjadi kunci soal jebakan SNBT.',
          reasoningSteps: [
            'Periksa satu per satu ketersediaan bandara di paragraf 2: Makassar (ada), Toraja (ada), Luwu (ada), Bone (ada).',
            'Cek jalur kereta api pada keterangan kurung di paragraf 1: berakhir di Parepare, BELUM menjangkau Tana Toraja.',
            'Pilih opsi D sebagai fasilitas yang belum ada.',
          ],
          whyCorrect:
            'Opsi D secara tegas dibantah oleh keterangan "(... belum menjangkau Tana Toraja)" pada paragraf pertama.',
          optionAnalyses: [
            { key: 'A', reason: 'Merupakan keunggulan nyata (disebut di paragraf 1 dan 2).' },
            { key: 'B', reason: 'Merupakan keunggulan nyata (disebut oleh Ratna Puspitasari di paragraf 2).' },
            { key: 'C', reason: 'Merupakan keunggulan nyata sebagai bandara utama di Makassar.' },
            { key: 'D', reason: 'Benar (bukan keunggulan saat ini). Teks menegaskan jalur tahap awal belum menjangkau Tana Toraja.' },
            { key: 'E', reason: 'Merupakan keunggulan nyata yang telah melayani hingga Parepare.' },
          ],
          fastTrackStrategy:
            'Setiap kali melihat teks di dalam tanda kurung saat membaca soal SNBT, beri perhatian ekstra karena sangat sering dijadikan soal nomor terakhir yang mengecoh!',
          snbtTips:
            'Jangan menyamakan bandara di Toraja (sudah ada) dengan jalur kereta ke Toraja (belum ada). Baca jenis modanya satu per satu.',
        },
      },
    ],
  },
];
