import type { StimulusGroup } from '../types/exam';

export const stimuliPart1: StimulusGroup[] = [
  {
    id: 'teks-1',
    order: 1,
    label: 'Teks 1',
    title: 'Cahaya Biru di Ombak Malam: Fenomena Bioluminesensi Laut',
    subtitle: 'Sains Populer & Ekologi Bahari',
    sourceNote: 'Naskah asli disusun untuk Latihan Literasi SNBT 2027 (inspirasi kajian oseanografi modern).',
    questionRangeLabel: 'Soal 1 s.d. 5',
    introInstruction:
      'Bacalah teks di bawah ini dengan saksama untuk menjawab soal nomor 1 sampai dengan 5!',
    paragraphs: [
      'Bagi para penjelajah pesisir tropis, malam tanpa bulan sering menghadirkan tontonan alam yang menakjubkan ketika riak ombak mendadak berpendar biru elektrik. Fenomena ini dikenal sebagai bioluminesensi laut, yakni kemampuan organisme perairan menghasilkan dan memancarkan cahaya secara alami melalui reaksi biokimia. Secara etimologis, istilah tersebut berasal dari bahasa Yunani *bios* yang berarti "hidup" dan bahasa Latin *lumen* yang berarti "cahaya". Pemandangan gelombang yang berkilau ini kerap disebut sebagai salah satu pertunjukan alam paling memukau yang seakan membawa manusia memasuki ruang antariksa di permukaan bumi. Kajian modern mengenai cahaya hayati laut mulai berkembang pesat setelah ahli biologi laut asal Prancis, Raphaël Dubois, pada tahun 1885 berhasil memisahkan komponen kimia utama pemicu pendaran cahaya tersebut.',
      'Para peneliti menjelaskan bahwa sebagian besar cahaya biru di perairan dangkal berasal dari plankton mikroskopis bernama dinoflagelata, khususnya spesies *Noctiluca scintillans*. Ketika terjadi pergeseran arus, angin kencang, atau sentuhan dayung perahu, tekanan mekanis memicu reaksi berantai di dalam sel organisme tersebut. Reaksi ini melibatkan senyawa pigmen *luciferin* yang dioksidasi dengan bantuan enzim *luciferase* dan oksigen terlarut. Energi kimia yang terlepas kemudian diubah menjadi foton cahaya dingin (*cold light*) dengan efisiensi hampir 90 persen sehingga tidak merusak jaringan sel karena nyaris tanpa panas. Selain plankton, beberapa jenis ikan laut dalam dan cumi-cumi menghasilkan cahaya serupa melalui simbiosis bersama bakteri pemancar cahaya, terutama *Vibrio fischeri*, yang hidup di dalam organ khusus tubuh mereka.',
      'Berbeda dengan lampu buatan yang menyala terus-menerus, pendaran organisme laut berlangsung sangat selektif dan terukur. Komposisi energi cahaya biru mendominasi karena panjang gelombangnya (sekitar 470 nanometer) mampu menembus kedalaman air laut jauh lebih efektif dibandingkan cahaya merah atau kuning. Uniknya, sejumlah krustasea dan cumi-cumi laut dalam tidak hanya menggunakan pendaran untuk berburu, tetapi juga memanfaatkan kepekaan sensorik tubuhnya untuk **membaca** perubahan tekanan air serta keberadaan predator di kegelapan total. Rangsangan cahaya mendadak juga membantu mengacaukan pandangan pemangsa sehingga memberikan jeda berharga bagi organisme mangsa untuk meloloskan diri ke lapisan air yang lebih dalam.',
      'Lalu, mengapa evolusi mempertahankan kemampuan memancarkan cahaya yang tampak mencolok di lingkungan serba gelap tersebut? Sejumlah studi ekologi kelautan menunjukkan bahwa bioluminesensi berfungsi ganda sebagai mekanisme pertahanan diri sekaligus bahasa komunikasi bawah laut. Pada beberapa spesies cumi-cumi, cahaya lembut di bagian perut digunakan untuk menyamakan kecerahan tubuh dengan sinar redup dari permukaan laut sehingga bayangan mereka tersamarkan dari pemangsa di bawahnya—suatu strategi yang disebut *counter-illumination*. Sementara itu, ikan pemancing laut dalam menggunakan umpan bercahaya untuk memikat mangsa kecil di kedalaman lebih dari 1.000 meter. Dengan demikian, cahaya alami di samudra gelap menjadi bukti luar biasa bagaimana makhluk hidup mengoptimalkan hukum kimia demi bertahan hidup.',
    ],
    footerMotivation: 'Jangan takut bacaan panjang, takutlah kalau tidak dibaca sampai tuntas!',
    questions: [
      {
        number: 1,
        stimulusId: 'teks-1',
        competency: 'Simpulan Informasi Tersurat',
        type: 'multiple-choice',
        stem: 'Berdasarkan isi bacaan di atas, dapat disimpulkan bahwa cahaya bioluminesensi pada ekosistem laut dihasilkan melalui ...',
        options: [
          { key: 'A', text: 'pantulan sinar bulan pada permukaan ombak yang kaya akan garam mineral dan oksigen.' },
          { key: 'B', text: 'pemanasan air laut akibat gesekan arus dingin dengan dinding terumbu karang dangkal.' },
          { key: 'C', text: 'reaksi panas antara bakteri laut dalam, logam berat, dan cahaya merah berenergi tinggi.' },
          { key: 'D', text: 'reaksi oksidasi senyawa kimia pada plankton serta simbiosis organisme dengan bakteri bercahaya.' },
          { key: 'E', text: 'penyerapan gelombang cahaya kuning dari permukaan laut oleh ikan pemancing laut dalam.' },
        ],
        correctAnswer: 'D',
        irt: { discrimination: 1.05, difficulty: -0.95, guessing: 0.15 },
        explanation: {
          summary: 'Bioluminesensi berasal dari oksidasi senyawa kimia (luciferin + luciferase + oksigen) pada dinoflagelata dan simbiosis dengan bakteri pemancar cahaya seperti Vibrio fischeri.',
          formalExplanation:
            'Paragraf kedua secara eksplisit menjabarkan dua mekanisme utama penghasil cahaya bioluminesensi di laut. Pertama, reaksi biokimia pada dinoflagelata yang mengoksidasi senyawa luciferin dengan enzim luciferase dan oksigen terlarut akibat rangsangan mekanis. Kedua, hubungan simbiosis antara hewan laut (seperti ikan laut dalam dan cumi-cumi) dengan bakteri pemancar cahaya Vibrio fischeri. Dengan demikian, opsi D merangkum keseluruhan sumber bioluminesensi secara akurat.',
          stimulusAnalysis:
            'Fokus bukti berada pada kalimat ke-3 sampai ke-5 paragraf kedua yang merinci pelaku dan reaksi kimia penghasil cahaya biru.',
          reasoningSteps: [
            'Identifikasi kata kunci pertanyaan: "dihasilkan melalui".',
            'Telusuri paragraf kedua yang menjelaskan proses terbentuknya cahaya.',
            'Gabungkan dua mekanisme utama: reaksi oksidasi luciferin pada plankton dan simbiosis bakteri Vibrio fischeri.',
            'Eliminasi opsi yang mengandung unsur salah seperti pantulan bulan, pemanasan, reaksi panas, atau cahaya kuning.',
          ],
          whyCorrect:
            'Opsi D secara tepat memadukan kedua sumber biologis dan kimiawi yang dijelaskan dalam teks tanpa menambahkan informasi palsu.',
          optionAnalyses: [
            { key: 'A', reason: 'Salah. Paragraf pertama justru menyebut fenomena ini tampak jelas pada malam tanpa bulan.' },
            { key: 'B', reason: 'Salah. Cahaya bioluminesensi bersifat dingin (cold light), bukan berasal dari pemanasan gesekan karang.' },
            { key: 'C', reason: 'Salah. Tidak melibatkan logam berat maupun cahaya merah, dan efisiensinya nyaris tanpa panas.' },
            { key: 'D', reason: 'Benar. Merangkum oksidasi luciferin pada plankton serta simbiosis dengan bakteri bercahaya.' },
            { key: 'E', reason: 'Salah. Cahaya biru yang mendominasi karena menembus air lebih jauh, bukan penyerapan cahaya kuning.' },
          ],
          fastTrackStrategy:
            'Cari kalimat yang memuat kata "berasal dari" dan "melibatkan" di paragraf proses. Abaikan opsi yang menyebut "panas" atau "pantulan bulan".',
          snbtTips:
            'Pada soal simpulan sumber proses sains, jawaban benar hampir selalu mencakup seluruh cabang utama yang dijelaskan penulis, bukan hanya satu faktor parsial.',
        },
      },
      {
        number: 2,
        stimulusId: 'teks-1',
        competency: 'Makna Kata Ilmiah dalam Konteks',
        type: 'multiple-choice',
        stem: 'Istilah ilmiah yang paling tepat untuk menggantikan kata **membaca** yang dicetak tebal pada paragraf ketiga adalah ...',
        options: [
          { key: 'A', text: 'mendeteksi' },
          { key: 'B', text: 'memanipulasi' },
          { key: 'C', text: 'mereplikasi' },
          { key: 'D', text: 'mengkalibrasi' },
          { key: 'E', text: 'mengevaluasi' },
        ],
        correctAnswer: 'A',
        irt: { discrimination: 1.12, difficulty: -0.75, guessing: 0.15 },
        explanation: {
          summary: 'Dalam konteks sensorik organisme yang menangkap perubahan tekanan air dan keberadaan predator, makna kata "membaca" sepadan dengan "mendeteksi".',
          formalExplanation:
            'Kalimat pada paragraf ketiga berbunyi: "...memanfaatkan kepekaan sensorik tubuhnya untuk membaca perubahan tekanan air serta keberadaan predator di kegelapan total." Kata "membaca" di sini digunakan secara figuratif dalam konteks biologis untuk menyatakan kemampuan indra atau sensor dalam menangkap/mengenali sinyal lingkungan. Dalam ragam ilmiah, tindakan menangkap sinyal fisik atau keberadaan objek melalui sensor paling tepat dinyatakan dengan istilah "mendeteksi".',
          stimulusAnalysis:
            'Perhatikan pasangan kata di sekitar kata target: "kepekaan sensorik tubuhnya untuk [membaca] perubahan tekanan air serta keberadaan predator".',
          reasoningSteps: [
            'Substitusikan setiap opsi ke dalam kalimat utuh.',
            '"Kepekaan sensorik ... untuk mendeteksi perubahan tekanan air serta keberadaan predator" terdengar paling alami, logis, dan ilmiah.',
            'Opsi lain mengubah makna asli menjadi mengubah (memanipulasi), menggandakan (mereplikasi), menyetel (mengkalibrasi), atau menilai (mengevaluasi).',
          ],
          whyCorrect:
            '"Mendeteksi" secara presisi menerjemahkan fungsi reseptor biologis dalam mengenali perubahan tekanan dan keberadaan pemangsa.',
          optionAnalyses: [
            { key: 'A', reason: 'Benar. Sesuai dengan konteks pengenalan sinyal lingkungan oleh sistem sensorik hewan laut.' },
            { key: 'B', reason: 'Salah. Memanipulasi berarti mengubah atau merekayasa, bukan sekadar menangkap informasi tekanan.' },
            { key: 'C', reason: 'Salah. Mereplikasi berarti menyalin atau menggandakan struktur/proses.' },
            { key: 'D', reason: 'Salah. Mengkalibrasi merujuk pada penyesuaian standar alat ukur.' },
            { key: 'E', reason: 'Salah. Mengevaluasi berarti menilai hasil berdasarkan kriteria tertentu.' },
          ],
          fastTrackStrategy:
            'Jangan mengartikan kata secara harfiah (membaca huruf). Gunakan teknik uji substitusi langsung ke kalimat sebelum dan sesudah kata tebal.',
          snbtTips:
            'Jika kata kias berdampingan dengan "sensor", "sinyal", "getaran", atau "tekanan", sinonim ilmiahnya umumnya adalah mendeteksi atau mengidentifikasi.',
        },
      },
      {
        number: 3,
        stimulusId: 'teks-1',
        competency: 'Verifikasi Pernyataan Bernomor',
        type: 'numbered-statements',
        stem: 'Perhatikan pernyataan berikut!',
        numberedStatements: [
          {
            num: 1,
            text: 'Tekanan mekanis akibat arus atau sentuhan dayung memicu reaksi kimia berantai di dalam sel dinoflagelata.',
          },
          {
            num: 2,
            text: 'Oksidasi senyawa *luciferin* berlangsung sempurna tanpa memerlukan kehadiran oksigen terlarut di dalam air.',
          },
          {
            num: 3,
            text: 'Cahaya bioluminesensi termasuk cahaya dingin karena sebagian besar energinya menjadi foton cahaya, bukan panas.',
          },
          {
            num: 4,
            text: 'Panjang gelombang cahaya merah dan kuning menembus kedalaman laut jauh lebih efektif dibandingkan cahaya biru.',
          },
        ],
        stemAfterStatements:
          'Pernyataan yang **sesuai** dengan proses dan karakteristik bioluminesensi dalam bacaan ditunjukkan oleh nomor ...',
        options: [
          { key: 'A', text: '1, 2, dan 3' },
          { key: 'B', text: '1 dan 3' },
          { key: 'C', text: '2 dan 4' },
          { key: 'D', text: '4' },
          { key: 'E', text: 'Semua benar' },
        ],
        correctAnswer: 'B',
        irt: { discrimination: 1.32, difficulty: 0.25, guessing: 0.15 },
        explanation: {
          summary: 'Pernyataan (1) dan (3) benar sesuai paragraf 2, sedangkan pernyataan (2) dan (4) bertentangan dengan fakta teks.',
          formalExplanation:
            'Mari kita uji tiap pernyataan terhadap isi teks: (1) Benar — paragraf 2 menyatakan bahwa pergeseran arus, angin kencang, atau sentuhan dayung menghasilkan tekanan mekanis yang memicu reaksi berantai pada sel dinoflagelata. (2) Salah — teks tegas menyatakan oksidasi luciferin memerlukan bantuan enzim luciferase dan oksigen terlarut. (3) Benar — teks menyebut efisiensi menjadi foton cahaya dingin (cold light) hampir 90% sehingga nyaris tanpa panas. (4) Salah — paragraf 3 menyebut cahaya biru (470 nm) yang lebih efektif menembus kedalaman, bukan cahaya merah atau kuning.',
          stimulusAnalysis:
            'Soal menguji ketelitian membandingkan detail teknis di paragraf 2 dan paragraf 3 dengan pembalikan fakta halus (negasi dan pertukaran warna).',
          reasoningSteps: [
            'Periksa pernyataan (2): kata "tanpa memerlukan oksigen" bertolak belakang dengan frasa "dan oksigen terlarut".',
            'Karena (2) salah, eliminasi opsi A dan E secara instan.',
            'Periksa pernyataan (4): "merah dan kuning lebih efektif" membalik fakta paragraf 3 ("biru ... lebih efektif").',
            'Karena (4) salah, eliminasi opsi C dan D. Tersisa opsi B (1 dan 3).',
          ],
          whyCorrect:
            'Hanya pernyataan 1 dan 3 yang mempertahankan kesesuaian fakta 100% dengan isi paragraf kedua.',
          optionAnalyses: [
            { key: 'A', reason: 'Salah karena memuat pernyataan (2) yang meniadakan peran oksigen terlarut.' },
            { key: 'B', reason: 'Benar. Pernyataan (1) dan (3) tepat sesuai mekanisme yang dijelaskan pada paragraf 2.' },
            { key: 'C', reason: 'Salah karena baik pernyataan (2) maupun (4) bertentangan dengan teks.' },
            { key: 'D', reason: 'Salah karena cahaya biru yang menembus air lebih jauh, bukan merah/kuning.' },
            { key: 'E', reason: 'Salah karena pernyataan (2) dan (4) keliru.' },
          ],
          fastTrackStrategy:
            'Pada soal bernomor (1)-(4), mulailah mencari kata ekstrem seperti "tanpa", "bukan", atau perbandingan "lebih efektif". Satu pernyataan salah langsung mencoret banyak opsi.',
          snbtTips:
            'Trik cepat: begitu Anda yakin (2) salah, opsi A dan E langsung gugur tanpa perlu membuang waktu membaca ulang semuanya.',
        },
      },
      {
        number: 4,
        stimulusId: 'teks-1',
        competency: 'Membedakan Fakta dan Opini',
        type: 'multiple-choice',
        stem: 'Manakah pernyataan berikut yang menunjukkan **opini** penulis dalam bacaan di atas?',
        options: [
          {
            key: 'A',
            text: 'Kajian modern mengenai cahaya hayati laut mulai berkembang setelah Raphaël Dubois memisahkan komponen kimia pemicunya pada tahun 1885.',
          },
          {
            key: 'B',
            text: 'Pemandangan gelombang yang berkilau ini kerap disebut sebagai salah satu pertunjukan alam paling memukau yang seakan membawa manusia memasuki ruang antariksa.',
          },
          {
            key: 'C',
            text: 'Reaksi kimia tersebut melibatkan senyawa pigmen *luciferin* yang dioksidasi dengan bantuan enzim *luciferase* dan oksigen terlarut.',
          },
          {
            key: 'D',
            text: 'Panjang gelombang cahaya biru sekitar 470 nanometer mampu menembus kedalaman air laut lebih efektif dibandingkan cahaya merah atau kuning.',
          },
          {
            key: 'E',
            text: 'Ikan pemancing laut dalam menggunakan umpan bercahaya untuk memikat mangsa kecil di kedalaman lebih dari 1.000 meter.',
          },
        ],
        correctAnswer: 'B',
        irt: { discrimination: 1.25, difficulty: -0.2, guessing: 0.15 },
        explanation: {
          summary: 'Opsi B mengandung ungkapan penilaian estetis dan perumpamaan subjektif ("paling memukau", "seakan membawa manusia...").',
          formalExplanation:
            'Opini adalah pernyataan yang memuat penilaian subjektif, emosi, kesan pribadi, atau perbandingan nilai yang tidak dapat diverifikasi secara objektif di laboratorium. Opsi B menggunakan frasa evaluatif "paling memukau" dan kiasan subjektif "seakan membawa manusia memasuki ruang antariksa". Sebaliknya, opsi A, C, D, dan E seluruhnya berupa fakta sejarah, biokimia, fisika optik, atau ekologi yang terukur dan dapat dibuktikan kebenarannya.',
          stimulusAnalysis:
            'Kalimat opini tersebut terletak pada paragraf pertama kalimat keempat yang berfungsi membangun kesan imajinatif bagi pembaca.',
          reasoningSteps: [
            'Cari penanda kata sifat subjektif atau perbandingan emosional: "paling memukau", "seakan".',
            'Verifikasi apakah opsi lain bisa diuji atau diukur: tahun 1885 (A), senyawa kimia (C), 470 nm (D), 1.000 meter (E).',
            'Simpulkan bahwa opsi B merupakan satu-satunya pernyataan opini.',
          ],
          whyCorrect:
            'Indikator subjektivitas "paling memukau" dan majas "seakan memasuki ruang antariksa" merupakan ciri khas kalimat opini.',
          optionAnalyses: [
            { key: 'A', reason: 'Salah. Merupakan fakta historis sains yang terverifikasi tahun dan tokohnya.' },
            { key: 'B', reason: 'Benar. Memuat penilaian estetis dan perumpamaan subjektif yang tidak terukur secara objektif.' },
            { key: 'C', reason: 'Salah. Merupakan fakta biokimia mengenai mekanisme reaksi.' },
            { key: 'D', reason: 'Salah. Merupakan fakta fisika yang dilengkapi angka panjang gelombang (470 nm).' },
            { key: 'E', reason: 'Salah. Merupakan fakta pengamatan biologis di laut dalam (>1.000 m).' },
          ],
          fastTrackStrategy:
            'Coret cepat opsi yang memuat angka, tahun, satuan fisika, atau nama senyawa murni jika soal meminta "opini". Cari kata sifat rasa: indah, memukau, menakjubkan, seakan.',
          snbtTips:
            'Hati-hati dengan frasa "kerap disebut" — meski terkesan kutipan umum, penilaian "paling memukau" tetap bersifat subjektif/opini.',
        },
      },
      {
        number: 5,
        stimulusId: 'teks-1',
        competency: 'Penalaran Sebab-Akibat Paragraf',
        type: 'multiple-choice',
        stem: 'Mengapa evolusi tetap mempertahankan kemampuan bioluminesensi yang justru membuat organisme tampak mencolok di laut gelap?',
        options: [
          {
            key: 'A',
            text: 'Karena organisme laut dalam perlu menaikkan suhu tubuhnya secara berkala agar terhindar dari kebekuan ekstrem.',
          },
          {
            key: 'B',
            text: 'Karena cahaya biru membuat semua spesies predator takut dan langsung berpindah ke permukaan perairan dangkal.',
          },
          {
            key: 'C',
            text: 'Karena cahaya tersebut berfungsi ganda untuk pertahanan diri, kamuflase cahaya balik, komunikasi, serta memikat mangsa.',
          },
          {
            key: 'D',
            text: 'Karena setiap makhluk di bawah kedalaman 1.000 meter diwajibkan menyerap cahaya merah untuk proses fotosintesis.',
          },
          {
            key: 'E',
            text: 'Karena bakteri Vibrio fischeri hanya dapat berkembang biak jika tubuh inangnya terlihat oleh kapal penjelajah.',
          },
        ],
        correctAnswer: 'C',
        irt: { discrimination: 1.18, difficulty: -0.35, guessing: 0.15 },
        explanation: {
          summary: 'Paragraf terakhir menjelaskan fungsi adaptif bioluminesensi: pertahanan diri, kamuflase counter-illumination, komunikasi, dan memikat mangsa.',
          formalExplanation:
            'Pertanyaan ini langsung merujuk pada kalimat pembuka paragraf keempat: "Lalu, mengapa evolusi mempertahankan kemampuan memancarkan cahaya yang tampak mencolok di lingkungan serba gelap tersebut?" Jawaban eksplisitnya dijabarkan pada kalimat-kalimat berikutnya: (1) mekanisme pertahanan diri, (2) bahasa komunikasi bawah laut, (3) strategi kamuflase cahaya balik (counter-illumination) untuk menyamarkan bayangan, dan (4) memikat mangsa kecil seperti pada ikan pemancing laut dalam.',
          stimulusAnalysis:
            'Perhatikan kata tanya pada awal paragraf terakhir — dalam teks sains populer SNBT, kalimat jawaban selalu terletak tepat setelah pertanyaan retoris tersebut.',
          reasoningSteps: [
            'Lompat langsung ke paragraf keempat karena pertanyaannya sejajar dengan kalimat pertama paragraf tersebut.',
            'Catat daftar fungsi: pertahanan diri, komunikasi, counter-illumination, dan pemikat mangsa.',
            'Cocokkan dengan opsi jawaban yang mencakup fungsi-fungsi tersebut secara akurat.',
          ],
          whyCorrect:
            'Opsi C merangkum seluruh manfaat evolusioner yang disebutkan secara langsung pada paragraf keempat.',
          optionAnalyses: [
            { key: 'A', reason: 'Salah. Bioluminesensi adalah cahaya dingin tanpa panas sehingga tidak menaikkan suhu tubuh.' },
            { key: 'B', reason: 'Salah. Terlalu ekstrem dan tidak dinyatakan bahwa semua predator takut lalu naik ke permukaan.' },
            { key: 'C', reason: 'Benar. Sesuai rincian paragraf 4 mengenai fungsi bertahan hidup, kamuflase, komunikasi, dan berburu.' },
            { key: 'D', reason: 'Salah. Tidak ada informasi tentang fotosintesis cahaya merah di kedalaman 1.000 meter.' },
            { key: 'E', reason: 'Salah. Tidak ada kaitannya dengan kebutuhan terlihat oleh kapal penjelajah.' },
          ],
          fastTrackStrategy:
            'Bila soal memakai kalimat tanya yang sangat mirip dengan kalimat di awal suatu paragraf, baca dua kalimat berikutnya untuk menemukan jawaban eksaknya.',
          snbtTips:
            'Waspadai opsi dengan kata mutlak seperti "semua" atau alasan fiktif yang tidak muncul di paragraf terkait.',
        },
      },
    ],
  },
  {
    id: 'teks-2',
    order: 2,
    label: 'Teks 2',
    title: 'Uji Coba Dua Wahana Selam Otonom Laut Dalam Generasi Baru',
    subtitle: 'Teknologi Maritim & Pertahanan Bawah Laut',
    sourceNote: 'Naskah asli disusun untuk Latihan Literasi SNBT 2027 (tema rekayasa kelautan otonom).',
    questionRangeLabel: 'Soal 6 s.d. 10',
    introInstruction:
      'Bacalah teks di bawah ini dengan saksama untuk menjawab soal nomor 6 sampai dengan 10!',
    paragraphs: [
      'Menjelang pertengahan tahun, konsorsium riset kelautan di Asia Timur menguji coba dua kapal selam otonom nirawak (*Autonomous Underwater Vehicle*/AUV) laut dalam yang tampak revolusioner. Kedua wahana yang meluncur di perairan barat Samudra Pasifik itu diduga menjadi platform bawah laut tercanggih yang pernah dikembangkan kawasan tersebut. Dari dokumentasi udara terbatas yang beredar, kedua unit tersebut dikawal oleh kapal riset permukaan bertipe katamaran yang berfungsi sebagai pusat pemantau. Para analis maritim belum dapat memastikan spesifikasi teknis secara utuh karena belum ada rilis resmi terperinci. Hanya terlihat bahwa kedua wahana itu tidak dilengkapi sirip ekor vertikal konvensional. Artinya, keduanya kehilangan stabilisator mekanis belakang untuk membantu menjaga arah laju. Wahana semacam itu biasanya dikendalikan oleh komputer otonom yang mengolah koreksi arah secara real-time.',
      'Fitur paling mencolok dari kedua kapal selam tersebut adalah konfigurasi lambung pipih tanpa sirip ekor. Keduanya mengadopsi desain sayap manta yang menyatu dengan bodi utama. Bagian haluan wahana besar memiliki ruang sensor kembar yang dipasang berdampingan, meski belum dipastikan apakah kedua ruang tersebut hanya memuat sonar pemeta atau sekaligus modul pengintai optik. Laporan jurnal maritim menyebutkan bahwa salah satu unit berukuran besar memiliki penampang menyerupai belah ketupat dengan tiga saluran dorong air, dua di sisi lambung dan satu di punggung. Sementara itu, unit yang lebih kecil tetap memakai tata letak silinder konvensional, tetapi tanpa sirip ekor. Keduanya sama-sama tidak memiliki sudut lambung siku 90 derajat yang lazim memantulkan sinyal sonar. Rancangan tersebut secara khusus dibuat agar sulit terdeteksi radar akustik. Desain ini meningkatkan efisiensi hidrodinamis untuk pelayaran jarak jauh melalui penurunan hambatan arus. Namun, ketiadaan ekor dapat memperburuk kelincahan bermanuver di perairan sempit, sekalipun ditopang sistem kendali digital termutakhir.',
      'Sebelumnya, teknologi bawah laut telah mengenal kapal selam riset berawak seperti Alvin dan Triton maupun wahana nirawak legendaris Nereus yang sama-sama masih mengandalkan sirip penyeimbang. Di sisi lain, beberapa proyek militer juga mulai menguji torpedo pengintai tanpa ekor untuk operasi senyap. Generasi wahana bawah laut modern kerap memadukan inovasi desain ekstrem yang jarang diproduksi massal. Versi generasi terdahulu memang memiliki kemampuan menyelam ekstrem, tetapi daya tahannya terbatas dan sebagian sudah tidak aktif lagi. **Wahana perintis** terbaru ini diduga memadukan material komposit penyerap gelombang akustik serta navigasi mandiri tanpa ikatan kabel. Jika benar, pencapaian ini menjadi lompatan besar dalam rekayasa samudra.',
      'Meskipun rincian resminya masih tertutup, arah pengembangan wahana bawah laut ini memicu kekhawatiran strategis di kalangan negara maritim. Negara pengembangnya diduga tengah mengupayakan armada bawah laut yang tidak mudah terlacak, mampu menempuh jarak sangat jauh, serta bertahan di dasar samudra dalam waktu lama tanpa dukungan kapal pengawal. Selain proyek AUV tersebut, dilaporkan pula peluncuran kapal induk pendukung nirawak berbobot 35.000 ton dengan sistem peluncur elektromagnetik bawah air. Kapal ini dirancang memperluas jangkauan operasi riset maupun patroli di lautan lepas. Teknologi peluncurnya memungkinkan kapal tersebut melepaskan wahana bawah laut berukuran lebih besar dan lebih berat, sehingga mampu mengangkut cadangan daya baterai, sensor, serta muatan misi jauh lebih banyak.',
    ],
    footerMotivation: 'Otak boleh panas, tapi pilihan jawaban harus tetap dingin dan rasional!',
    questions: [
      {
        number: 6,
        stimulusId: 'teks-2',
        competency: 'Rujukan Frasa / Anafora',
        type: 'multiple-choice',
        stem: 'Kelompok kata **wahana perintis** yang dicetak tebal pada paragraf ketiga merujuk pada ...',
        options: [
          { key: 'A', text: 'kapal selam riset berawak Alvin dan Triton' },
          { key: 'B', text: 'kapal riset permukaan bertipe katamaran' },
          { key: 'C', text: 'dua kapal selam otonom nirawak baru yang diuji coba' },
          { key: 'D', text: 'proyek torpedo pengintai tanpa ekor generasi lama' },
          { key: 'E', text: 'kapal induk pendukung nirawak berbobot 35.000 ton' },
        ],
        correctAnswer: 'C',
        irt: { discrimination: 1.08, difficulty: -0.85, guessing: 0.15 },
        explanation: {
          summary: 'Frasa "wahana perintis terbaru ini" merujuk langsung pada dua kapal selam otonom nirawak (AUV) baru yang menjadi topik utama bacaan sejak paragraf 1.',
          formalExplanation:
            'Pada paragraf ketiga, penulis mula-mula membandingkan wahana terdahulu (Alvin, Triton, Nereus) dan proyek lama yang daya tahannya terbatas. Kalimat berikutnya berbunyi: "Wahana perintis terbaru ini diduga memadukan material komposit penyerap gelombang akustik serta navigasi mandiri tanpa ikatan kabel. Jika benar, pencapaian ini menjadi lompatan besar dalam rekayasa samudra." Kata penunjuk "terbaru ini" secara anaforis mengacu kembali pada subjek utama berita, yakni dua kapal selam otonom nirawak baru yang diuji coba di Pasifik barat.',
          stimulusAnalysis:
            'Perhatikan kata sifat pembeda tepat setelah frasa tebal: "terbaru ini" yang mengontraskannya dengan "generasi terdahulu" di kalimat sebelumnya.',
          reasoningSteps: [
            'Baca satu kalimat sebelum dan satu kalimat sesudah frasa "wahana perintis".',
            'Temukan kontras: "generasi terdahulu" vs "wahana perintis terbaru ini".',
            'Identifikasi wahana terbaru yang sedang dibahas sejak awal teks: dua AUV baru.',
          ],
          whyCorrect:
            'Dua kapal selam otonom baru adalah satu-satunya objek uji coba terbaru yang berspesifikasi serba tertutup dan diduga melompat jauh dibanding generasi sebelumnya.',
          optionAnalyses: [
            { key: 'A', reason: 'Salah. Alvin dan Triton disebut sebagai wahana terdahulu sebagai pembanding.' },
            { key: 'B', reason: 'Salah. Kapal katamaran hanya berperan sebagai pengawal pemantau di permukaan.' },
            { key: 'C', reason: 'Benar. Menjadi topik utama dan tepat berpasangan dengan frasa "terbaru ini".' },
            { key: 'D', reason: 'Salah. Torpedo pengintai hanya disinggung sekilas sebagai pembanding historis.' },
            { key: 'E', reason: 'Salah. Kapal induk pendukung baru diperkenalkan pada paragraf keempat.' },
          ],
          fastTrackStrategy:
            'Lihat kata penunjuk "ini" atau "terbaru" setelah frasa tebal, lalu hubungkan kembali dengan objek utama pada kalimat pertama paragraf 1.',
          snbtTips:
            'Dalam soal rujukan paragraf 3, jawaban yang benar hampir tidak pernah berada pada opsi yang baru muncul di paragraf 4.',
        },
      },
      {
        number: 7,
        stimulusId: 'teks-2',
        competency: 'Pemahaman Informasi Tersurat',
        type: 'multiple-choice',
        stem: 'Informasi yang **sesuai** dengan isi bacaan mengenai dua kapal selam otonom baru tersebut adalah ...',
        options: [
          {
            key: 'A',
            text: 'seluruh spesifikasi teknis dan misi operasionalnya telah diumumkan secara resmi kepada publik.',
          },
          {
            key: 'B',
            text: 'keduanya dirancang menyerupai belah ketupat dengan tiga saluran dorong air di punggung dan sisi.',
          },
          {
            key: 'C',
            text: 'unit yang berukuran lebih kecil memakai tata letak silinder konvensional tanpa sirip ekor.',
          },
          {
            key: 'D',
            text: 'ruang sensor kembar di haluan dipastikan hanya berfungsi sebagai modul pengintai optik bawah air.',
          },
          {
            key: 'E',
            text: 'keduanya merupakan kapal selam pertama dalam sejarah yang tidak memiliki sudut siku 90 derajat.',
          },
        ],
        correctAnswer: 'C',
        irt: { discrimination: 1.15, difficulty: -0.5, guessing: 0.15 },
        explanation: {
          summary: 'Paragraf 2 tegas menyebut unit lebih kecil memakai tata letak silinder konvensional, tetapi tetap tanpa sirip ekor.',
          formalExplanation:
            'Mari periksa kesesuaian tiap opsi dengan paragraf kedua: (A) Salah, teks menyebut belum ada rilis resmi terperinci. (B) Salah, hanya salah satu unit berukuran besar yang berbentuk belah ketupat, bukan keduanya. (C) Benar, tertulis persis "Sementara itu, unit yang lebih kecil tetap memakai tata letak silinder konvensional, tetapi tanpa sirip ekor." (D) Salah, belum dipastikan apakah ruang kembar hanya memuat sonar atau sekaligus optik. (E) Salah, teks tidak mengklaimnya sebagai yang pertama dalam sejarah.',
          stimulusAnalysis:
            'Kunci jawaban tertanam verbatim secara maknawi pada kalimat ke-5 paragraf kedua.',
          reasoningSteps: [
            'Periksa kata pembatas kuantitas: "seluruh" (A), "keduanya" (B), "dipastikan" (D), "pertama dalam sejarah" (E).',
            'Cocokkan opsi C dengan kalimat tentang unit yang berukuran lebih kecil di paragraf 2.',
            'Pastikan kedua sifat (silinder konvensional + tanpa sirip ekor) hadir tepat.',
          ],
          whyCorrect:
            'Opsi C tepat membedakan sifat unit kecil tanpa menggeneralisasi bentuk unit besar ke keduanya.',
          optionAnalyses: [
            { key: 'A', reason: 'Salah. Spesifikasi teknis justru masih tertutup dan belum dirilis resmi.' },
            { key: 'B', reason: 'Salah. Desain belah ketupat hanya dimiliki salah satu unit yang berukuran besar.' },
            { key: 'C', reason: 'Benar. Sesuai kalimat "unit yang lebih kecil tetap memakai tata letak silinder konvensional, tetapi tanpa sirip ekor".' },
            { key: 'D', reason: 'Salah. Teks secara eksplisit menyebut fungsinya "belum dipastikan".' },
            { key: 'E', reason: 'Salah. Tidak ada klaim "pertama dalam sejarah" mengenai penghilangan sudut 90 derajat.' },
          ],
          fastTrackStrategy:
            'Curigai kata generalisasi ("seluruh", "keduanya", "dipastikan", "pertama"). Bandingkan unit besar vs unit kecil dengan cermat.',
          snbtTips:
            'Pada teks yang membandingkan dua objek mirip, pengecoh paling sering menukar atribut objek pertama ke objek kedua.',
        },
      },
      {
        number: 8,
        stimulusId: 'teks-2',
        competency: 'Penalaran Tujuan-Cara Teknis',
        type: 'multiple-choice',
        stem: 'Berdasarkan penjelasan dalam bacaan, cara utama agar wahana bawah laut sulit terdeteksi oleh radar akustik (sonar) adalah ...',
        options: [
          { key: 'A', text: 'menghilangkan sudut lambung siku 90 derajat yang memantulkan sinyal sonar.' },
          { key: 'B', text: 'menempatkan tiga saluran dorong air di sisi lambung dan bagian punggung.' },
          { key: 'C', text: 'memasang dua ruang sensor kembar secara berdampingan di bagian haluan.' },
          { key: 'D', text: 'mengoperasikan wahana bersama kapal riset permukaan bertipe katamaran.' },
          { key: 'E', text: 'meluncurkannya menggunakan peluncur elektromagnetik dari kapal induk 35.000 ton.' },
        ],
        correctAnswer: 'A',
        irt: { discrimination: 1.02, difficulty: -0.9, guessing: 0.15 },
        explanation: {
          summary: 'Paragraf 2 menyebutkan bahwa lambung tanpa sudut siku 90 derajat dirancang khusus agar wahana sulit terdeteksi radar akustik.',
          formalExplanation:
            'Pada paragraf kedua terdapat dua kalimat yang saling berhubungan langsung: "Keduanya sama-sama tidak memiliki sudut lambung siku 90 derajat yang lazim memantulkan sinyal sonar. Rancangan tersebut secara khusus dibuat agar sulit terdeteksi radar akustik." Jadi, menghilangkan sudut 90 derajat merupakan metode rancangan utama untuk mencegah pantulan sinyal sonar.',
          stimulusAnalysis:
            'Kata kunci soal "sulit terdeteksi radar akustik" terhubung langsung ke kalimat sebelumnya melalui kata rujukan "Rancangan tersebut".',
          reasoningSteps: [
            'Temukan frasa "sulit terdeteksi radar akustik" di paragraf kedua.',
            'Baca tepat satu kalimat di belakangnya untuk mengetahui rancangan yang dimaksud.',
            'Ambil inti teknisnya: tidak memiliki sudut lambung siku 90 derajat.',
          ],
          whyCorrect:
            'Menghilangkan sudut 90 derajat langsung meminimalkan pantulan gelombang sonar sesuai penjelasan eksplisit bacaan.',
          optionAnalyses: [
            { key: 'A', reason: 'Benar. Secara langsung dinyatakan sebagai rancangan agar sulit terdeteksi radar akustik.' },
            { key: 'B', reason: 'Salah. Tiga saluran dorong merupakan fitur propulsi unit besar, bukan pencegah deteksi sonar.' },
            { key: 'C', reason: 'Salah. Ruang sensor kembar berfungsi untuk pemetaan atau pengintaian, bukan penyamaran sonar.' },
            { key: 'D', reason: 'Salah. Kapal katamaran bertugas sebagai pengawal pemantau di permukaan.' },
            { key: 'E', reason: 'Salah. Peluncur elektromagnetik bertujuan memperbesar kapasitas dan bobot wahana.' },
          ],
          fastTrackStrategy:
            'Pindai kata "radar akustik" atau "sonar", lalu tarik mundur satu kalimat untuk menangkap sebab utamanya.',
          snbtTips:
            'Frasa penghubung seperti "Rancangan tersebut" atau "Hal ini" adalah jembatan emas dalam soal sebab-akibat teknis.',
        },
      },
      {
        number: 9,
        stimulusId: 'teks-2',
        competency: 'Evaluasi Kausalitas Teknis',
        type: 'multiple-choice',
        stem: 'Konfigurasi kapal selam tanpa sirip ekor berpotensi memperburuk kelincahan bermanuver di perairan sempit karena ...',
        options: [
          { key: 'A', text: 'bobot kapal induk pendukung membuat tekanan arus di bawah laut meningkat tajam.' },
          { key: 'B', text: 'tidak memiliki stabilisator mekanis belakang untuk membantu menjaga arah laju secara fisik.' },
          { key: 'C', text: 'komputer otonom gagal mengolah koreksi arah ketika menyelam tanpa ikatan kabel.' },
          { key: 'D', text: 'efisiensi hidrodinamis untuk pelayaran jarak jauh sepenuhnya hilang tanpa sudut siku.' },
          { key: 'E', text: 'alasan teknisnya sama sekali tidak dapat disimpulkan dari informasi bacaan.' },
        ],
        correctAnswer: 'B',
        irt: { discrimination: 1.28, difficulty: 0.15, guessing: 0.15 },
        explanation: {
          summary: 'Paragraf 1 menegaskan bahwa ketiadaan sirip ekor vertikal berarti hilangnya stabilisator mekanis belakang yang membantu menjaga arah laju.',
          formalExplanation:
            'Soal ini menguji kemampuan menghubungkan dua paragraf berbeda (sintesis informasi). Pada paragraf kedua dinyatakan bahwa ketiadaan ekor dapat memperburuk kelincahan bermanuver di perairan sempit. Penyebab fisiknya dijelaskan di paragraf pertama: "Artinya, keduanya kehilangan stabilisator mekanis belakang untuk membantu menjaga arah laju." Walaupun ditopang komputer digital, ketiadaan perangkat kendali mekanis tersebut tetap menjadi kelemahan alami saat bermanuver.',
          stimulusAnalysis:
            'Gabungkan informasi akibat di akhir paragraf 2 dengan informasi sebab di akhir paragraf 1.',
          reasoningSteps: [
            'Cari pernyataan "memperburuk kelincahan bermanuver" pada akhir paragraf 2.',
            'Lacak arti teknis "tidak dilengkapi sirip ekor" pada paragraf 1.',
            'Hubungkan keduanya: kehilangan stabilisator mekanis belakang mengakibatkan penurunan kendali manuver.',
          ],
          whyCorrect:
            'Opsi B menautkan fakta paragraf 1 dan konsekuensinya pada paragraf 2 dengan logika teknis yang presisi.',
          optionAnalyses: [
            { key: 'A', reason: 'Salah. Kapal induk tidak menyebabkan tekanan arus yang mengganggu manuver.' },
            { key: 'B', reason: 'Benar. Ketiadaan sirip ekor berarti kehilangan stabilisator mekanis belakang penunjang kendali arah.' },
            { key: 'C', reason: 'Salah. Teks justru menyatakan sistem kendali digital termutakhir tetap menopang wahana.' },
            { key: 'D', reason: 'Salah. Desain tanpa ekor justru meningkatkan efisiensi hidrodinamis untuk jarak jauh.' },
            { key: 'E', reason: 'Salah. Alasannya secara logis tersirat dan dapat ditarik langsung dari paragraf pertama.' },
          ],
          fastTrackStrategy:
            'Jangan berhenti mencari di satu paragraf! Bila paragraf 2 menyebut dampak "tanpa ekor", cek definisi "tanpa ekor" di paragraf 1.',
          snbtTips:
            'Soal sintesis lintas paragraf seperti ini sering muncul dengan opsi jebakan "tidak disebutkan alasannya". Pastikan cek ulang seluruh teks sebelum memilih opsi tersebut.',
        },
      },
      {
        number: 10,
        stimulusId: 'teks-2',
        competency: 'Identifikasi Fokus Kekhawatiran',
        type: 'multiple-choice',
        stem: 'Hal utama yang memicu kekhawatiran strategis dalam bacaan di atas adalah ...',
        options: [
          {
            key: 'A',
            text: 'terbatasnya dokumentasi udara mengenai ukuran pasti dua wahana selam yang sedang diuji coba.',
          },
          {
            key: 'B',
            text: 'upaya pengembangan armada bawah laut yang sulit terlacak, berjarak tempuh jauh, dan tahan lama tanpa kapal pengawal.',
          },
          {
            key: 'C',
            text: 'berhentinya operasi wahana nirawak legendaris Nereus setelah gagal menyelam di perairan dalam.',
          },
          {
            key: 'D',
            text: 'penggunaan desain sayap manta yang tidak pernah diproduksi massal oleh industri maritim global.',
          },
          {
            key: 'E',
            text: 'pelarangan penggunaan sonar pemeta di seluruh wilayah perairan barat Samudra Pasifik.',
          },
        ],
        correctAnswer: 'B',
        irt: { discrimination: 1.1, difficulty: -0.6, guessing: 0.15 },
        explanation: {
          summary: 'Kalimat kedua paragraf keempat secara gamblang menjelaskan sumber kekhawatiran strategis negara maritim.',
          formalExplanation:
            'Paragraf keempat diawali pernyataan bahwa arah pengembangan wahana bawah laut ini memicu kekhawatiran strategis di kalangan negara maritim. Tepat pada kalimat berikutnya dijelaskan alasannya: "Negara pengembangnya diduga tengah mengupayakan armada bawah laut yang tidak mudah terlacak, mampu menempuh jarak sangat jauh, serta bertahan di dasar samudra dalam waktu lama tanpa dukungan kapal pengawal."',
          stimulusAnalysis:
            'Fokus bukti berada tepat di kalimat kedua paragraf terakhir.',
          reasoningSteps: [
            'Cari kata kunci "kekhawatiran strategis" di paragraf keempat.',
            'Baca kalimat penjelas tepat setelahnya.',
            'Cocokkan ketiga ciri ancaman: sulit terlacak, jarak sangat jauh, dan tahan lama tanpa pengawal.',
          ],
          whyCorrect:
            'Opsi B memuat seluruh elemen inti kekhawatiran strategis secara akurat dan lengkap.',
          optionAnalyses: [
            { key: 'A', reason: 'Salah. Keterbatasan dokumentasi hanya menghambat analis mengetahui spesifikasi awal, bukan inti kekhawatiran strategis.' },
            { key: 'B', reason: 'Benar. Persis merangkum tiga kapabilitas yang dikhawatirkan negara maritim pada paragraf keempat.' },
            { key: 'C', reason: 'Salah. Teks hanya menyebut sebagian wahana lama sudah tidak aktif, tanpa menyebut penyebab kegagalan Nereus.' },
            { key: 'D', reason: 'Salah. Tidak dinyatakan sebagai pemicu kekhawatiran strategis.' },
            { key: 'E', reason: 'Salah. Tidak ada informasi tentang pelarangan sonar pemeta.' },
          ],
          fastTrackStrategy:
            'Pindai kata "kekhawatiran", lalu ambil isi kalimat tepat sesudahnya.',
          snbtTips:
            'Bandingkan opsi yang hanya menjelaskan keterbatasan informasi (pengantar) dengan opsi yang memuat alasan strategis sesungguhnya.',
        },
      },
    ],
  },
  {
    id: 'teks-3',
    order: 3,
    label: 'Teks 3',
    title: 'Menambang Peluang di Balik Limbah Baterai Litium-Ion Indonesia',
    subtitle: 'Ekonomi Sirkular & Kebijakan Publik',
    sourceNote: 'Naskah asli disusun untuk Latihan Literasi SNBT 2027 (topik transisi energi & daur ulang).',
    questionRangeLabel: 'Soal 11 s.d. 15',
    introInstruction:
      'Bacalah teks di bawah ini dengan saksama untuk menjawab soal nomor 11 sampai dengan 15!',
    paragraphs: [
      'Lonjakan penggunaan gawai pintar dan kendaraan listrik membuat masyarakat makin akrab dengan baterai litium-ion. Namun, ketika masa pakainya habis, **baterai bekas** tersebut kerap disimpan menumpuk di laci atau bahkan dibuang ke tempat sampah umum. Padahal, limbah baterai mengandung logam berat dan elektrolit yang dapat memicu kebakaran serta mencemari air tanah. Masalah ini muncul **karena** tingkat literasi daur ulang di kalangan konsumen masih tergolong rendah. Survei Lembaga Riset Transisi Energi pada enam kota besar tahun 2025 menunjukkan hanya sekitar 14 persen responden rumah tangga yang memahami bahwa limbah baterai dapat didaur ulang menjadi bahan baku industri bernilai tinggi.',
      'Di panggung industri global, Indonesia merupakan produsen bijih nikel nomor satu di dunia sebagai bahan baku utama baterai. Idealnya, Indonesia **juga** mampu menjadi pusat daur ulang dan pemasok mineral sekunder baterai di tingkat internasional. Sayangnya, kapasitas daur ulang resmi di dalam negeri masih tertinggal sehingga ekspor material hasil olahan baterai bekas Indonesia baru bernilai 182,4 juta dolar AS pada tahun 2025. Sebagai perbandingan, Korea Selatan yang minim cadangan nikel alam justru berhasil mencatat nilai ekspor material baterai sekunder sebesar 864,7 juta dolar AS pada periode yang sama.',
      'Kementerian Perindustrian menyatakan bahwa kendala terbesar pembangunan pabrik daur ulang baterai berskala besar di Indonesia adalah kepastian pasokan bahan baku. Hingga kini, belum ada aturan tegas mengenai batas usia simpan serta kewajiban pengembalian baterai setelah kendaraan atau gawai rusak. Akibatnya, volume baterai bekas yang masuk ke industri resmi tidak dapat diproyeksikan secara akurat karena sangat bergantung pada inisiatif sukarela konsumen maupun bengkel informal.',
      'Selain persoalan regulasi, rantai pengumpulan limbah baterai pun belum efisien. Titik penampungan resmi masih minim dan belum ditempatkan di ruang publik yang mudah dijangkau seperti pusat perbelanjaan atau stasiun pengisian daya. Padahal, tanpa subsidi negara sekalipun, **namun** sejumlah pengepul swasta telah bersedia membeli baterai bekas layak olah dengan harga kompetitif hingga Rp18.000 per kilogram. Insentif pasar ini semestinya mampu menggerakkan partisipasi warga secara luas, tetapi sosialisasi ke masyarakat masih sangat terbatas.',
      'Terlepas dari berbagai hambatan tersebut, beberapa tahun terakhir Indonesia mulai mengirim serbuk mineral hitam hasil olahan awal baterai ke sejumlah negara di Asia Timur dan Eropa. Nilai jual ekspornya **pun** berfluktuasi cukup tajam antara 1,8 dolar hingga 4,6 dolar AS per kilogram. Pola volume dan harga yang tidak stabil ini mengindikasikan bahwa transaksi dagang masih didominasi skema jual-beli putus tanpa kontrak pasokan jangka panjang sehingga menyulitkan perencanaan investasi pelaku industri.',
    ],
    footerMotivation: 'Baca dulu, pahami kemudian, baru pilih jawaban tanpa ragu!',
    questions: [
      {
        number: 11,
        stimulusId: 'teks-3',
        competency: 'Implikasi / Indikasi Isi Paragraf',
        type: 'multiple-choice',
        stem: 'Isi yang terkandung dalam paragraf kedua bacaan di atas mengindikasikan bahwa ...',
        options: [
          {
            key: 'A',
            text: 'Indonesia belum memaksimalkan potensi besarnya untuk menjadi pemain utama daur ulang baterai dunia.',
          },
          {
            key: 'B',
            text: 'Indonesia telah kehilangan posisinya sebagai produsen bijih nikel terbesar di pasar global.',
          },
          {
            key: 'C',
            text: 'Korea Selatan memiliki cadangan bijih nikel alam yang jauh lebih melimpah dibandingkan Indonesia.',
          },
          {
            key: 'D',
            text: 'nilai ekspor mineral sekunder Indonesia telah melampaui pencapaian Korea Selatan pada tahun 2025.',
          },
          {
            key: 'E',
            text: 'seluruh kebutuhan nikel Korea Selatan dipasok secara cuma-cuma dari limbah baterai Indonesia.',
          },
        ],
        correctAnswer: 'A',
        irt: { discrimination: 1.08, difficulty: -0.7, guessing: 0.15 },
        explanation: {
          summary: 'Kontras antara peringkat 1 nikel alam dan rendahnya nilai ekspor material baterai sekunder (182,4 juta vs 864,7 juta dolar AS) menunjukkan potensi Indonesia belum dimaksimalkan.',
          formalExplanation:
            'Paragraf kedua memaparkan paradoks: Indonesia produsen nikel nomor satu dunia sehingga idealnya juga menjadi pusat daur ulang global. Namun realitasnya, ekspor material baterai sekunder Indonesia (182,4 juta dolar AS) masih jauh tertinggal dibandingkan Korea Selatan (864,7 juta dolar AS) yang justru minim cadangan nikel alam. Fakta perbandingan ini secara kuat mengindikasikan bahwa potensi besar Indonesia belum dikelola dan dimaksimalkan.',
          stimulusAnalysis:
            'Kunci pembacaan paragraf kedua berada pada kontras kata penghubung "Idealnya ... Sayangnya ... Sebagai perbandingan".',
          reasoningSteps: [
            'Catat keunggulan Indonesia: produsen bijih nikel nomor 1 dunia.',
            'Catat kesenjangan: ekspor material sekunder 182,4 juta dolar vs Korea Selatan 864,7 juta dolar.',
            'Tarik indikasi utamanya: ada potensi besar yang belum dimanfaatkan secara optimal.',
          ],
          whyCorrect:
            'Opsi A tepat menyimpulkan ketimpangan antara potensi sumber daya dan realisasi ekspor pada paragraf kedua.',
          optionAnalyses: [
            { key: 'A', reason: 'Benar. Merangkum esensi paradoks antara potensi nikel dan realisasi daur ulang.' },
            { key: 'B', reason: 'Salah. Indonesia masih berstatus produsen bijih nikel nomor satu dunia.' },
            { key: 'C', reason: 'Salah. Korea Selatan justru disebut "minim cadangan nikel alam".' },
            { key: 'D', reason: 'Salah. Angka 182,4 juta lebih rendah daripada 864,7 juta.' },
            { key: 'E', reason: 'Salah. Tidak ada pernyataan tentang pasokan cuma-cuma ke Korea Selatan.' },
          ],
          fastTrackStrategy:
            'Pada paragraf yang membandingkan dua negara dengan kontras "Sayangnya", indikasi utamanya hampir selalu berupa "potensi besar yang belum dimaksimalkan".',
          snbtTips:
            'Perhatikan kata pembanding angka agar tidak terbalik antara subjek pertama dan kedua.',
        },
      },
      {
        number: 12,
        stimulusId: 'teks-3',
        competency: 'Prediksi Dampak Logis',
        type: 'multiple-choice',
        stem: 'Apa yang paling mungkin terjadi apabila Indonesia berhasil mengelola rantai daur ulang limbah baterai litium-ion secara optimal?',
        options: [
          {
            key: 'A',
            text: 'Seluruh penduduk dunia dipastikan berhenti menambang bijih nikel alam selamanya.',
          },
          {
            key: 'B',
            text: 'Semua rumah tangga di Indonesia akan langsung menguasai teknologi perakitan sel baterai.',
          },
          {
            key: 'C',
            text: 'Indonesia berpeluang besar menjadi pelaku utama dalam pasar material baterai sekunder internasional.',
          },
          {
            key: 'D',
            text: 'Nilai ekspor bijih nikel mentah Indonesia otomatis turun hingga menjadi nol persen.',
          },
          {
            key: 'E',
            text: 'Korea Selatan tidak lagi diizinkan mengolah limbah elektronik dari negaranya sendiri.',
          },
        ],
        correctAnswer: 'C',
        irt: { discrimination: 1.05, difficulty: -0.8, guessing: 0.15 },
        explanation: {
          summary: 'Teks secara eksplisit menyebut Indonesia idealnya mampu menjadi pusat daur ulang dan pemasok mineral sekunder baterai tingkat internasional.',
          formalExplanation:
            'Dalam menjawab pertanyaan kemungkinan ("paling mungkin terjadi"), pilihlah prediksi yang realistis, proporsional, dan berakar langsung pada isi bacaan. Paragraf kedua menyatakan: "Idealnya, Indonesia juga mampu menjadi pusat daur ulang dan pemasok mineral sekunder baterai di tingkat internasional." Oleh karena itu, opsi C adalah proyeksi yang paling tepat. Opsi A, B, D, dan E terlalu ekstrem dan tidak didukung fakta teks.',
          stimulusAnalysis:
            'Cari pernyataan modalitas/potensi seperti "idealnya", "mampu menjadi", atau "seharusnya" dalam teks.',
          reasoningSteps: [
            'Eliminasi opsi bermakna mutlak: "Seluruh penduduk ... selamanya" (A), "Semua rumah tangga" (B), "nol persen" (D).',
            'Eliminasi opsi tidak masuk akal dan di luar wewenang teks (E).',
            'Verifikasi opsi C terhadap kalimat kedua paragraf kedua.',
          ],
          whyCorrect:
            'Opsi C menggunakan modalitas proporsional ("berpeluang besar") dan selaras persis dengan gagasan teks.',
          optionAnalyses: [
            { key: 'A', reason: 'Salah. Kata "seluruh" dan "selamanya" terlalu ekstrem dan tidak logis.' },
            { key: 'B', reason: 'Salah. Pengelolaan limbah tidak membuat semua rumah tangga otomatis menguasai perakitan sel.' },
            { key: 'C', reason: 'Benar. Selaras langsung dengan proyeksi ideal pada paragraf kedua.' },
            { key: 'D', reason: 'Salah. Tidak ada dasar bahwa ekspor nikel turun menjadi nol.' },
            { key: 'E', reason: 'Salah. Keberhasilan Indonesia tidak melarang negara lain mengolah limbahnya sendiri.' },
          ],
          fastTrackStrategy:
            'Untuk soal prediksi "apa yang mungkin terjadi", singkirkan opsi yang mengandung kata ekstrem ("dipastikan", "semua", "selamanya", "nol").',
          snbtTips:
            'Jawaban prediksi terbaik SNBT selalu memakai bahasa hati-hati: "berpeluang", "cenderung", atau "memungkinkan".',
        },
      },
      {
        number: 13,
        stimulusId: 'teks-3',
        competency: 'Evaluasi Kebijakan / Pengecualian',
        type: 'multiple-choice',
        stem: 'Berikut ini merupakan langkah yang seharusnya dilakukan pemerintah terkait pengelolaan limbah baterai litium-ion, **kecuali** ...',
        options: [
          {
            key: 'A',
            text: 'memasifkan sosialisasi kepada masyarakat tentang bahaya serta nilai ekonomi daur ulang baterai.',
          },
          {
            key: 'B',
            text: 'menetapkan regulasi tegas mengenai batas usia pakai dan kewajiban pengembalian baterai bekas.',
          },
          {
            key: 'C',
            text: 'memperluas titik penampungan resmi di ruang publik yang mudah diakses warga.',
          },
          {
            key: 'D',
            text: 'mengintervensi warga agar wajib menjual baterai bekas hanya kepada pengepul informal tanpa standar harga.',
          },
          {
            key: 'E',
            text: 'mendorong kestabilan kontrak pasokan jangka panjang guna mengurangi risiko fluktuasi bagi industri.',
          },
        ],
        correctAnswer: 'D',
        irt: { discrimination: 1.22, difficulty: -0.1, guessing: 0.15 },
        explanation: {
          summary: 'Mengintervensi warga menjual hanya ke pengepul informal tanpa standar justru bertolak belakang dengan upaya membangun industri daur ulang resmi yang stabil.',
          formalExplanation:
            'Teks menyoroti empat akar masalah: (1) rendahnya literasi warga (14%) -> perlu sosialisasi (opsi A benar); (2) ketiadaan regulasi batas usia & pengembalian baterai -> perlu aturan tegas (opsi B benar); (3) minimnya titik penampungan resmi di ruang publik -> perlu perluasan akses (opsi C benar); (4) skema jual-beli putus yang membuat harga/volume fluktuatif -> perlu kontrak jangka panjang (opsi E benar). Sebaliknya, opsi D justru memperburuk ketidakpastian pasokan resmi karena mengarahkan ke pengepul informal tanpa standar.',
          stimulusAnalysis:
            'Cocokkan setiap opsi terhadap solusi masalah yang dipetakan di paragraf 1, 3, 4, dan 5.',
          reasoningSteps: [
            'Perhatikan kata kunci negatif "kecuali".',
            'Petakan masalah teks: literasi rendah (A), belum ada regulasi (B), titik resmi minim (C), jual-beli putus tidak stabil (E).',
            'Pilih satu opsi yang justru bertentangan dengan semangat teks (D).',
          ],
          whyCorrect:
            'Opsi D justru bertentangan dengan tujuan teks karena mengarahkan limbah ke jalur informal yang tidak dapat diproyeksikan.',
          optionAnalyses: [
            { key: 'A', reason: 'Sesuai masalah paragraf 1 dan 4 (minimnya literasi & sosialisasi).' },
            { key: 'B', reason: 'Sesuai masalah paragraf 3 (belum adanya aturan batas usia dan kewajiban pengembalian).' },
            { key: 'C', reason: 'Sesuai masalah paragraf 4 (titik penampungan resmi belum di ruang publik strategis).' },
            { key: 'D', reason: 'Benar (pengecualian). Bertentangan dengan upaya menciptakan pasokan industri resmi yang terukur.' },
            { key: 'E', reason: 'Sesuai masalah paragraf 5 (ketidakpastian akibat skema jual-beli putus).' },
          ],
          fastTrackStrategy:
            'Pada soal "kecuali", cukup cari opsi yang bernada negatif atau merugikan dibanding empat opsi positif lainnya.',
          snbtTips:
            'Biasakan melingkari kata "kecuali", "bukan", atau "tidak" agar tidak terkecoh memilih opsi benar pertama.',
        },
      },
      {
        number: 14,
        stimulusId: 'teks-3',
        competency: 'Analisis Struktur Kalimat Efektif',
        type: 'multiple-choice',
        stem: 'Unsur yang dicetak tebal dalam bacaan di atas yang **tidak dapat dihilangkan** tanpa merusak struktur inti kalimatnya adalah ...',
        options: [
          { key: 'A', text: '**baterai bekas** (Paragraf 1)' },
          { key: 'B', text: '**karena** (Paragraf 1)' },
          { key: 'C', text: '**juga** (Paragraf 2)' },
          { key: 'D', text: '**namun** (Paragraf 4)' },
          { key: 'E', text: '**pun** (Paragraf 5)' },
        ],
        correctAnswer: 'A',
        irt: { discrimination: 1.55, difficulty: 1.1, guessing: 0.15 },
        explanation: {
          summary: 'Frasa "baterai bekas" berperan sebagai Subjek (unsur inti kalimat), sedangkan keempat lainnya dapat dihilangkan—bahkan "namun" di paragraf 4 justru tidak baku bersama "Padahal".',
          formalExplanation:
            'Uji setiap unsur dengan menghapusnya dari kalimat asli: (A) "Namun, ketika masa pakainya habis, [___] tersebut kerap disimpan menumpuk..." -> Kalimat kehilangan subjek sehingga menjadi rancu dan tidak gramatikal! (B) Penghapusan konjungsi "karena" masih dapat diganti tanda titik/koma atau tetap membentuk dua klausa berdiri sendiri. (C) "Idealnya, Indonesia [___] mampu menjadi..." -> Tanpa adverbia penegas "juga", kalimat tetap utuh (S-P-Pel). (D) "Padahal, tanpa subsidi negara sekalipun, [___] sejumlah pengepul swasta telah bersedia..." -> Penghapusan "namun" justru MEMPERBAIKI kalimat karena terjadi redundansi konjungsi pertentangan. (E) "Nilai jual ekspornya [___] berfluktuasi cukup tajam..." -> Tanpa partikel penegas "pun", kalimat tetap efektif.',
          stimulusAnalysis:
            'Soal ini menguji pemahaman fungsi sintaksis (Subjek-Predikat-Objek) dibandingkan kata tugas penegas atau konjungsi.',
          reasoningSteps: [
            'Lakukan uji penghapusan (lesap) pada masing-masing opsi dalam kalimat aslinya.',
            'Cek kalimat A: kata "tersebut" menjadi kehilangan rujukan subjek utamanya.',
            'Cek kalimat C, D, E: "juga", "namun" (malah redundan!), dan "pun" hanyalah kata tugas tambahan.',
            'Pastikan A adalah unsur inti nomina yang paling wajib hadir.',
          ],
          whyCorrect:
            '"Baterai bekas" merupakan inti subjek kalimat utama di paragraf pertama; tanpanya kalimat kehilangan kejelasan pokok bahasan.',
          optionAnalyses: [
            { key: 'A', reason: 'Benar. Merupakan inti subjek kalimat utama sehingga penghapusannya merusak struktur dan makna.' },
            { key: 'B', reason: 'Salah. Walau penghubung kausalitas, struktur kalimat tetap bisa dipisahkan menjadi dua klausa mandiri.' },
            { key: 'C', reason: 'Salah. Kata "juga" adalah keterangan tambahan/penegas yang opsional secara sintaksis.' },
            { key: 'D', reason: 'Salah. Di paragraf 4, kata "namun" justru berlebih (redundan) karena kalimat sudah diawali "Padahal".' },
            { key: 'E', reason: 'Salah. Partikel "pun" sekadar penegas makna sehingga boleh dihilangkan.' },
          ],
          fastTrackStrategy:
            'Antara 1 frasa benda (subjek/objek) dan 4 kata tugas kecil (karena, juga, namun, pun), unsur yang wajib hadir hampir pasti adalah frasa bendanya!',
          snbtTips:
            'Hafalkan uji lesap: jika dihapus lalu kalimat jadi bolong tanpa S/P/O ("... tersebut kerap disimpan"), itulah jawabannya.',
        },
      },
      {
        number: 15,
        stimulusId: 'teks-3',
        competency: 'Pemecahan Masalah Kontekstual',
        type: 'multiple-choice',
        stem: 'Jika terdapat investor yang ragu membangun pabrik daur ulang baterai di Indonesia setelah membaca kondisi pasar saat ini, hal paling krusial yang harus diyakinkan kepadanya adalah ...',
        options: [
          {
            key: 'A',
            text: 'jaminan kepastian dan kestabilan pasokan bahan baku baterai bekas melalui aturan yang jelas.',
          },
          {
            key: 'B',
            text: 'klaim bahwa seluruh masyarakat sudah terbiasa mengumpulkan baterai bekas secara mandiri.',
          },
          {
            key: 'C',
            text: 'penghapusan seluruh fasilitas ekspor serbuk mineral hitam ke negara Asia Timur dan Eropa.',
          },
          {
            key: 'D',
            text: 'fakta bahwa Korea Selatan sudah tidak lagi membutuhkan bahan baku baterai sekunder.',
          },
          {
            key: 'E',
            text: 'penurunan harga beli baterai bekas menjadi nol rupiah agar biaya produksi pabrik hilang.',
          },
        ],
        correctAnswer: 'A',
        irt: { discrimination: 1.26, difficulty: -0.05, guessing: 0.15 },
        explanation: {
          summary: 'Paragraf 3 tegas menyebut kendala terbesar pembangunan pabrik daur ulang berskala besar adalah kepastian pasokan bahan baku.',
          formalExplanation:
            'Paragraf ketiga dibuka dengan pernyataan langsung dari Kementerian Perindustrian: "kendala terbesar pembangunan pabrik daur ulang baterai berskala besar di Indonesia adalah kepastian pasokan bahan baku." Hal ini dipertegas di paragraf kelima yang menyebut pola transaksi jual-beli putus menyebabkan ketidakstabilan bagi pelaku industri. Oleh karena itu, kunci utama untuk meyakinkan investor pabrik daur ulang adalah jaminan kepastian serta kestabilan pasokan bahan baku.',
          stimulusAnalysis:
            'Perhatikan padanan langsung antara kata "pembangunan pabrik daur ulang" di soal dengan kalimat pertama paragraf ketiga.',
          reasoningSteps: [
            'Lacak hambatan langsung pembangunan pabrik pada paragraf 3 dan 5.',
            'Temukan isu sentral: kepastian & kestabilan pasokan bahan baku.',
            'Eliminasi opsi yang bertentangan dengan fakta (B) atau merugikan ekosistem insentif (C, D, E).',
          ],
          whyCorrect:
            'Opsi A langsung menjawab sumber keraguan terbesar investor sebagaimana dikemukakan Kementerian Perindustrian.',
          optionAnalyses: [
            { key: 'A', reason: 'Benar. Menjawab langsung kendala utama yang diidentifikasi pada paragraf 3 dan 5.' },
            { key: 'B', reason: 'Salah. Bertentangan dengan data survei bahwa baru 14% rumah tangga yang memahami daur ulang baterai.' },
            { key: 'C', reason: 'Salah. Menghapus akses ekspor tidak menyelesaikan pasokan bahan baku pabrik.' },
            { key: 'D', reason: 'Salah. Justru berlawanan dengan tren industri baterai global.' },
            { key: 'E', reason: 'Salah. Meniadakan harga beli menghilangkan insentif masyarakat dan pengepul.' },
          ],
          fastTrackStrategy:
            'Jika soal menanyakan "apa yang harus diyakinkan kepada investor", langsung cari kalimat yang memuat frasa "kendala terbesar" atau "tantangan terbesar".',
          snbtTips:
            'Solusi bisnis dalam bacaan ekonomi SNBT selalu menargetkan akar masalah struktural yang disebutkan oleh otoritas terkait.',
        },
      },
    ],
  },
];
