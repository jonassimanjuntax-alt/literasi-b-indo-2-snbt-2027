import type {
  EvaluationCategory,
  IrtEvaluationResult,
  OptionKey,
  QuestionItem,
  StimulusGroup,
  StimulusPerformance,
} from '../types/exam';

const MIN_SCORE = 200;
const MAX_SCORE = 800;

/**
 * Menghitung probabilitas menjawab benar berdasarkan model IRT 2-Parameter Logistic (2PL):
 * P(θ) = 1 / (1 + exp(-D * a * (θ - b)))
 * D = 1.702 menyelaraskan skala logistik dengan fungsi ogive normal.
 */
export function probability2PL(
  theta: number,
  a: number,
  b: number
): number {
  const D = 1.702;
  const exponent = -D * a * (theta - b);
  const safeExp = Math.exp(Math.max(-35, Math.min(35, exponent)));
  return 1 / (1 + safeExp);
}

/**
 * Probabilitas 3PL tetap disediakan untuk analisis/simulasi lanjutan.
 */
export function probability3PL(
  theta: number,
  a: number,
  b: number,
  c: number
): number {
  return c + (1 - c) * probability2PL(theta, a, b);
}

/**
 * Estimasi kemampuan laten (theta) secara deterministik menggunakan metode
 * Expected A Posteriori (EAP) pada grid kuadratur 81 titik dengan prior normal baku N(0, 1).
 * Menggunakan model 2PL sehingga menjawab soal berdaya beda (a) & kesulitan (b) lebih tinggi
 * secara konsisten menghasilkan estimasi kemampuan (theta) lebih tinggi.
 */
export function estimateThetaEAP(
  responses: Array<{ question: QuestionItem; isCorrect: boolean }>
): { theta: number; standardError: number } {
  const numPoints = 81;
  const minTheta = -4.0;
  const maxTheta = 4.0;
  const step = (maxTheta - minTheta) / (numPoints - 1);

  const logPosteriors: number[] = [];
  const thetas: number[] = [];

  for (let i = 0; i < numPoints; i++) {
    const theta = minTheta + i * step;
    thetas.push(theta);

    // Log prior N(0, 1)
    let logLik = -0.5 * theta * theta;

    for (const item of responses) {
      const { discrimination: a, difficulty: b } = item.question.irt;
      const p = Math.min(0.999999, Math.max(0.000001, probability2PL(theta, a, b)));
      logLik += item.isCorrect ? Math.log(p) : Math.log(1 - p);
    }

    logPosteriors.push(logLik);
  }

  // Stabilisasi numerik (log-sum-exp)
  const maxLog = Math.max(...logPosteriors);
  let sumWeight = 0;
  let weightedTheta = 0;
  const weights: number[] = [];

  for (let i = 0; i < numPoints; i++) {
    const w = Math.exp(logPosteriors[i] - maxLog);
    weights.push(w);
    sumWeight += w;
    weightedTheta += thetas[i] * w;
  }

  const thetaHat = weightedTheta / sumWeight;

  let variance = 0;
  for (let i = 0; i < numPoints; i++) {
    const diff = thetas[i] - thetaHat;
    variance += diff * diff * (weights[i] / sumWeight);
  }

  return {
    theta: Number(thetaHat.toFixed(4)),
    standardError: Number(Math.sqrt(variance).toFixed(4)),
  };
}

/**
 * Memetakan estimasi theta ke rentang skor 200–800 secara monoton & deterministik.
 * Tidak sekadar persentase × 800: skor merefleksikan bobot kesulitan dan diskriminasi soal.
 */
export function thetaToScaledScore(
  theta: number,
  correctCount: number,
  totalQuestions: number
): number {
  if (totalQuestions === 0 || correctCount === 0) {
    return MIN_SCORE;
  }
  if (correctCount === totalQuestions) {
    return MAX_SCORE;
  }
  const clampedTheta = Math.max(-2.5, Math.min(2.5, theta));
  const rawScore = 500 + clampedTheta * 120;
  return Math.round(Math.max(MIN_SCORE, Math.min(MAX_SCORE, rawScore)));
}

export function getEvaluationCategory(score: number): {
  category: EvaluationCategory;
  summary: string;
} {
  if (score >= 700) {
    return {
      category: 'Unggul',
      summary:
        'Penguasaan literasi kritis, inferensi tersirat, dan analisis struktur teks berada pada level sangat kompetitif untuk persaingan PTN favorit.',
    };
  }
  if (score >= 600) {
    return {
      category: 'Sangat Baik',
      summary:
        'Pemahaman bacaan panjang dan kemampuan membedakan fakta, opini, serta pengecoh sudah kuat. Pertahankan ketelitian pada soal pengecualian.',
    };
  }
  if (score >= 500) {
    return {
      category: 'Baik',
      summary:
        'Fondasi literasi cukup solid pada pertanyaan informasi tersurat. Perdalam strategi menelusuri hubungan antarparagraf dan simpulan tersirat.',
    };
  }
  if (score >= 380) {
    return {
      category: 'Berkembang',
      summary:
        'Sebagian besar gagasan pokok sudah mulai tertangkap, tetapi masih sering terkecoh opsi yang terdengar benar padahal tidak sesuai teks.',
    };
  }
  return {
    category: 'Perlu Peningkatan',
    summary:
      'Latih kebiasaan membaca aktif per paragraf, menandai kata kunci utama, dan selalu menguji setiap opsi langsung ke kalimat bukti dalam bacaan.',
  };
}

function buildRecommendations(
  perStimulus: StimulusPerformance[],
  unansweredCount: number,
  category: EvaluationCategory
): string[] {
  const recs: string[] = [];

  if (unansweredCount > 0) {
    recs.push(
      `Masih terdapat ${unansweredCount} soal belum terjawab. Biasakan membagi waktu sekitar 7 menit per kelompok teks (1 menit 25 detik per soal) agar seluruh nomor terselesaikan.`
    );
  }

  const sortedByAcc = [...perStimulus].sort((a, b) => a.accuracy - b.accuracy);
  const weakest = sortedByAcc[0];
  if (weakest && weakest.accuracy < 80) {
    recs.push(
      `Prioritaskan evaluasi ulang pada ${weakest.label} (${weakest.title}) dengan akurasi ${weakest.accuracy}%. Gunakan panel Pembahasan Formal dan Cara Cepat untuk memetakan pola pengecohnya.`
    );
  }

  const secondWeakest = sortedByAcc[1];
  if (secondWeakest && secondWeakest.accuracy < 60 && secondWeakest.stimulusId !== weakest?.stimulusId) {
    recs.push(
      `Tingkatkan ketelitian membaca detail tersurat dan istilah kunci pada ${secondWeakest.label} (${secondWeakest.title}), khususnya soal bernomor atau soal pengecualian ("kecuali").`
    );
  }

  if (category === 'Unggul' || category === 'Sangat Baik') {
    recs.push(
      'Pertahankan ritme membaca cepat tanpa mengorbankan verifikasi fakta. Tantang diri dengan menargetkan waktu pengerjaan di bawah 38 menit dengan akurasi di atas 90%.'
    );
  } else {
    recs.push(
      'Terapkan teknik membaca dua tahap: baca kalimat pertama-terakhir tiap paragraf untuk memetakan struktur ide, lalu pindai kata kunci soal sebelum menilai opsi A sampai E.'
    );
  }

  return recs;
}

/**
 * Menghitung evaluasi IRT penuh dari seluruh stimulus & jawaban pengguna.
 * Soal yang tidak dijawab diperlakukan sebagai respons salah (0) dalam model
 * penilaian ujian akhir, namun tetap dipisahkan secara transparan dalam statistik.
 */
export function evaluateTryOutIRT(
  stimuli: StimulusGroup[],
  answers: Record<number, OptionKey>
): IrtEvaluationResult {
  const allQuestions: QuestionItem[] = stimuli.flatMap((s) => s.questions);
  let correctCount = 0;
  let wrongCount = 0;
  let unansweredCount = 0;

  const responses: Array<{ question: QuestionItem; isCorrect: boolean }> = [];

  for (const q of allQuestions) {
    const picked = answers[q.number];
    if (!picked) {
      unansweredCount++;
      responses.push({ question: q, isCorrect: false });
    } else if (picked === q.correctAnswer) {
      correctCount++;
      responses.push({ question: q, isCorrect: true });
    } else {
      wrongCount++;
      responses.push({ question: q, isCorrect: false });
    }
  }

  const { theta, standardError } = estimateThetaEAP(responses);
  const score = thetaToScaledScore(theta, correctCount, allQuestions.length);
  const accuracyPercent =
    allQuestions.length > 0 ? Math.round((correctCount / allQuestions.length) * 100) : 0;

  const { category, summary: categorySummary } = getEvaluationCategory(score);

  const perStimulus: StimulusPerformance[] = stimuli.map((group) => {
    let correct = 0;
    let wrong = 0;
    let unanswered = 0;
    for (const q of group.questions) {
      const picked = answers[q.number];
      if (!picked) unanswered++;
      else if (picked === q.correctAnswer) correct++;
      else wrong++;
    }
    const total = group.questions.length;
    return {
      stimulusId: group.id,
      label: group.label,
      title: group.title,
      total,
      correct,
      wrong,
      unanswered,
      accuracy: total > 0 ? Math.round((correct / total) * 100) : 0,
    };
  });

  const recommendations = buildRecommendations(perStimulus, unansweredCount, category);

  return {
    score,
    theta,
    standardError,
    correctCount,
    wrongCount,
    unansweredCount,
    totalQuestions: allQuestions.length,
    accuracyPercent,
    category,
    categorySummary,
    recommendations,
    perStimulus,
    modelNote:
      'Estimasi skor ini menggunakan model simulasi IRT 2-Parameter Logistic (2PL) dengan metode Expected A Posteriori (EAP) berdasarkan parameter simulasi tingkat kesulitan (b) dan diskriminasi (a) tiap soal. Hasil ini bukan skor resmi UTBK-SNBT.',
  };
}
