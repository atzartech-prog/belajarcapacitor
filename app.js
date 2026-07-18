// State Management & Global Variables
let activeTab = 'belajar';
let cliState = 'idle';
let quizState = {
  questions: [
    {
      q: "Siapa tim di balik pengembangan runtime Capacitor?",
      options: [
        "Google Android Developer Team.",
        "Tim Pengembang Ionic.",
        "Apache Software Foundation.",
        "Facebook Open Source."
      ],
      correct: 1,
      hint: "Capacitor diciptakan dan dirawat secara resmi oleh tim Ionic sebagai penerus Cordova."
    },
    {
      q: "Bagaimana Capacitor memperlakukan folder proyek native (android/ & ios/)?",
      options: [
        "Sebagai aset sementara yang akan dihapus & ditimpa ulang setiap kali compile.",
        "Sebagai kode native tersembunyi yang tidak boleh diubah pengembang.",
        "Sebagai first-class citizen (kode utama) yang bebas diubah di Android Studio/Xcode.",
        "Diabaikan sepenuhnya oleh Capacitor CLI."
      ],
      correct: 2,
      hint: "Proyek native dipelihara permanen sebagai repositori kode utama Anda."
    },
    {
      q: "Apa nama file konfigurasi utama untuk proyek Capacitor?",
      options: [
        "config.xml",
        "capacitor.config.json atau capacitor.config.ts",
        "package.json",
        "manifest.json"
      ],
      correct: 1,
      hint: "Capacitor meninggalkan format XML dan menggunakan konfigurasi berbasis JSON atau TypeScript."
    },
    {
      q: "Perintah CLI Capacitor apa yang digunakan untuk menyalin berkas HTML/CSS/JS dari folder build web Anda menuju aset native Android/iOS?",
      options: [
        "npx cap copy",
        "npx cap init",
        "npx cap add android",
        "cordova build"
      ],
      correct: 0,
      hint: "'cap copy' melakukan penyalinan seluruh aset web ter-build menuju folder native assets."
    },
    {
      q: "Manakah gaya penulisan pemanggilan API plugin yang benar pada Capacitor?",
      options: [
        "Menggunakan callback bertingkat (nested callbacks) seperti Cordova.",
        "Berbasis ES6 modules dan Promise (Async/Await).",
        "Menggunakan sintaks PHP di sisi client.",
        "Memanggil file manifest secara berulang."
      ],
      correct: 1,
      hint: "Capacitor dirancang modern sehingga mendukung Promise secara penuh agar kode lebih bersih."
    },
    {
      q: "Apa kepanjangan atau arti perintah 'npx cap sync'?",
      options: [
        "Menghapus seluruh dependensi dan mengulang proyek.",
        "Singkronisasi ganda: Melakukan penyalinan aset (copy) sekaligus memperbarui plugin-plugin native (update) dari NPM.",
        "Mengunggah berkas APK ke hosting web.",
        "Mengonversi gambar JPEG menjadi format webp."
      ],
      correct: 1,
      hint: "'sync' adalah gabungan dari perintah 'copy' dan 'update' plugin."
    }
  ],
  currentIndex: 0,
  score: 0,
  timer: null,
  timeLeft: 30
};

// Learning progress items
let progress = {
  viewedIntro: false,
  viewedConfigJsonDetail: false,
  viewedAndroidDetail: false,
  viewedSyncDetail: false,
  cliSimulatorDone: false,
  configCopied: false,
  quizHighscore: 0,
  auditCompleted: false
};

// Available badges
const BADGES = {
  novice: { id: 'badge-novice', icon: '🌱', name: 'Capacitor Pioneer', desc: 'Memulai kuis pertama kali.' },
  expert: { id: 'badge-expert', icon: '⚡', name: 'Config Maestro', desc: 'Skor kuis >= 80%.' },
  guru: { id: 'badge-guru', icon: '🧙‍♂️', name: 'Runtime Expert', desc: 'Raih skor sempurna 100%.' }
};

// Capacitor APIs Database
const PLUGINS = {
  camera: {
    name: '@capacitor/camera',
    title: 'Kamera Modern API',
    cmd: 'npm install @capacitor/camera && npx cap sync',
    desc: 'Menyediakan akses mudah untuk mengambil foto dengan kamera perangkat, merekam klip video pendek, atau mengimpor file gambar dari galeri HP.',
    usage: `import { Camera, CameraResultType } from '@capacitor/camera';

// Mengambil foto dengan async/await yang modern
const takePicture = async () => {
  const image = await Camera.getPhoto({
    quality: 90,
    allowEditing: true,
    resultType: CameraResultType.Uri
  });

  // Ambil URL gambar untuk elemen img
  var imageUrl = image.webPath;
  document.getElementById('myImage').src = imageUrl;
};`
  },
  geolocation: {
    name: '@capacitor/geolocation',
    title: 'Geolokasi (GPS)',
    cmd: 'npm install @capacitor/geolocation && npx cap sync',
    desc: 'Melacak posisi koordinat garis lintang & garis bujur perangkat secara akurat menggunakan satelit GPS native.',
    usage: `import { Geolocation } from '@capacitor/geolocation';

const printCurrentPosition = async () => {
  const coordinates = await Geolocation.getCurrentPosition();

  console.log('Posisi Saat Ini:', coordinates);
  alert('Latitude: ' + coordinates.coords.latitude + 
        '\\nLongitude: ' + coordinates.coords.longitude);
};`
  },
  share: {
    name: '@capacitor/share',
    title: 'Dialog Share Native',
    cmd: 'npm install @capacitor/share && npx cap sync',
    desc: 'Memicu widget menu berbagi (share sheet) native dari sistem operasi Android/iOS untuk mengirim tautan, file gambar, atau pesan singkat ke aplikasi chat lain.',
    usage: `import { Share } from '@capacitor/share';

const shareApp = async () => {
  await Share.share({
    title: 'Lihat Aplikasi Ini!',
    text: 'Saya sedang belajar Capacitor Academy.',
    url: 'https://atzartech.com/capacitor',
    dialogTitle: 'Bagikan ke Teman Anda',
  });
};`
  },
  toast: {
    name: '@capacitor/toast',
    title: 'Toast Notification',
    cmd: 'npm install @capacitor/toast && npx cap sync',
    desc: 'Menampilkan pesan umpan balik melayang ringkas (Toast popup) di bagian bawah layar secara native layaknya aplikasi Android asli.',
    usage: `import { Toast } from '@capacitor/toast';

const showToast = async () => {
  await Toast.show({
    text: 'Data berhasil disimpan!',
    duration: 'short',
    position: 'bottom'
  });
};`
  },
  device: {
    name: '@capacitor/device',
    title: 'Detail Informasi Hardware',
    cmd: 'npm install @capacitor/device && npx cap sync',
    desc: 'Mendapatkan info detail mengenai status baterai saat ini, model fisik handphone, sistem operasi, status koneksi internet, dll.',
    usage: `import { Device } from '@capacitor/device';

const logDeviceInfo = async () => {
  const info = await Device.getInfo();
  const battery = await Device.getBatteryInfo();
  
  console.log('Model HP:', info.model);
  console.log('Versi OS:', info.osVersion);
  console.log('Daya Baterai:', battery.batteryLevel * 100 + '%');
};`
  }
};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  initRouting();
  initProgress();
  initCliSimulator();
  initConfigGenerator();
  initPlugins();
  initQuiz();
  initAudit();
});

// 1. ROUTING & TAB NAVIGATION
function initRouting() {
  const navItems = document.querySelectorAll('.nav-menu .nav-item');
  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const tabId = item.getAttribute('data-tab');
      navigateToTab(tabId);
    });
  });

  const hash = window.location.hash.substring(1);
  const validTabs = ['belajar', 'cli', 'config', 'apis', 'kuis', 'audit'];
  if (validTabs.includes(hash)) {
    navigateToTab(hash);
  } else {
    navigateToTab('belajar');
  }
}

function navigateToTab(tabId) {
  activeTab = tabId;
  window.location.hash = tabId;

  document.querySelectorAll('.nav-menu .nav-item').forEach(item => {
    if (item.getAttribute('data-tab') === tabId) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });

  document.querySelectorAll('.tab-content').forEach(section => {
    if (section.id === `tab-${tabId}`) {
      section.classList.add('active');
    } else {
      section.classList.remove('active');
    }
  });

  if (tabId === 'belajar') {
    progress.viewedIntro = true;
    updateProgress();
  }
}

// 2. DETAILED MODALS FOR CORE CONCEPTS
function showCapDetail(type) {
  const modal = document.getElementById('detail-modal');
  const bodyContent = document.getElementById('modal-body-content');
  let html = '';

  if (type === 'config') {
    progress.viewedConfigJsonDetail = true;
    html = `
      <div class="modal-body">
        <h3>capacitor.config.json / .ts</h3>
        <p>File JSON ini menggantikan config.xml Cordova. File ini digunakan untuk mengonfigurasi properti global runtime Capacitor Anda.</p>
        <h4>Daftar properti krusial:</h4>
        <ul>
          <li><strong>appId:</strong> ID bundle paket Android (contoh: <code>"com.perusahaan.myapp"</code>).</li>
          <li><strong>appName:</strong> Nama utama aplikasi native.</li>
          <li><strong>webDir:</strong> Menentukan folder asal aset web hasil build Anda (contoh: <code>"www"</code> atau <code>"dist"</code>).</li>
          <li><strong>bundledWebRuntime:</strong> Bila diset <code>false</code>, Capacitor akan mengasumsikan Anda menyatukan dependensi runtime JavaScript menggunakan bundler modern (seperti Webpack, Vite, Rollup).</li>
        </ul>
      </div>
    `;
  } else if (type === 'android') {
    progress.viewedAndroidDetail = true;
    html = `
      <div class="modal-body">
        <h3>android/ (Proyek Native First-Class)</h3>
        <p>Capacitor memperlakukan folder platform native (Android & iOS) sebagai source code utama proyek. Artinya, folder ini disimpan permanen dalam repositori Git Anda.</p>
        <h4>Mengapa metode ini sangat disukai developer?</h4>
        <ul>
          <li>Anda dapat langsung membuka folder <code>android/</code> menggunakan Android Studio murni.</li>
          <li>Mengonfigurasi perizinan (*permissions*) di file <code>AndroidManifest.xml</code> secara langsung tanpa kode perantara XML Cordova.</li>
          <li>Menambahkan dependensi modul Java murni menggunakan sistem Gradle bawaan Android.</li>
          <li>Menghindari error platform ter-overwrite atau terhapus secara tidak sengaja.</li>
        </ul>
      </div>
    `;
  } else if (type === 'sync') {
    progress.viewedSyncDetail = true;
    html = `
      <div class="modal-body">
        <h3>Sinkronisasi Aset (Copy vs Sync)</h3>
        <p>Alur kerja di Capacitor memisahkan proses penulisan kode web dengan proses update native.</p>
        <h4>Penjelasan Perintah Sinkronisasi:</h4>
        <ul>
          <li><strong>npx cap copy:</strong> Menyalin isi folder web hasil compile Anda (misal <code>www/</code>) ke aset internal platform native. Cepat dijalankan jika hanya ada perubahan pada HTML/JS/CSS.</li>
          <li><strong>npx cap update:</strong> Memasang/memperbarui plugin native dari NPM (misal setelah menginstal plugin kamera baru) ke dalam file Gradle Android/Pods iOS.</li>
          <li><strong>npx cap sync:</strong> Menjalankan perintah <code>copy</code> sekaligus <code>update</code> secara bersamaan. Paling direkomendasikan setelah melakukan build web.</li>
        </ul>
      </div>
    `;
  }

  bodyContent.innerHTML = html;
  modal.classList.add('open');
  updateProgress();
}

function closeModal() {
  document.getElementById('detail-modal').classList.remove('open');
}

window.addEventListener('click', (e) => {
  const modal = document.getElementById('detail-modal');
  if (e.target === modal) {
    closeModal();
  }
});

// 3. PROGRESS TRACKER & BADGES
function initProgress() {
  const saved = localStorage.getItem('capacitor_academy_progress');
  if (saved) {
    try {
      progress = { ...progress, ...JSON.parse(saved) };
    } catch (e) {
      console.error(e);
    }
  }
  updateProgressUI();
}

function updateProgress() {
  localStorage.setItem('capacitor_academy_progress', JSON.stringify(progress));
  updateProgressUI();
}

function updateProgressUI() {
  let completed = 0;
  const total = 8;

  if (progress.viewedIntro) completed++;
  if (progress.viewedConfigJsonDetail) completed++;
  if (progress.viewedAndroidDetail) completed++;
  if (progress.viewedSyncDetail) completed++;
  if (progress.cliSimulatorDone) completed++;
  if (progress.configCopied) completed++;
  if (progress.quizHighscore >= 50) completed++;
  if (progress.auditCompleted) completed++;

  const pct = Math.round((completed / total) * 100);
  const bar = document.getElementById('overall-progress-bar');
  const text = document.getElementById('overall-progress-pct');

  if (bar) bar.style.width = `${pct}%`;
  if (text) text.textContent = `${pct}%`;

  // Draw badges in sidebar
  const sidebarBadges = document.getElementById('sidebar-badges');
  if (sidebarBadges) {
    sidebarBadges.innerHTML = '';
    const unlocked = getUnlockedBadges();
    
    unlocked.forEach(id => {
      const data = BADGES[id];
      if (data) {
        const span = document.createElement('span');
        span.className = 'badge-micro active';
        span.title = `${data.name}: ${data.desc}`;
        span.textContent = data.icon;
        sidebarBadges.appendChild(span);
      }
    });

    const totalBadges = Object.keys(BADGES).length;
    for (let i = unlocked.length; i < totalBadges; i++) {
      const span = document.createElement('span');
      span.className = 'badge-micro';
      span.textContent = '🔒';
      sidebarBadges.appendChild(span);
    }
  }

  updateBadgesTabUI();
}

function getUnlockedBadges() {
  const unlocked = [];
  if (progress.quizHighscore > 0) unlocked.push('novice');
  if (progress.quizHighscore >= 80) unlocked.push('expert');
  if (progress.quizHighscore === 100) unlocked.push('guru');
  return unlocked;
}

function updateBadgesTabUI() {
  const unlocked = getUnlockedBadges();
  Object.keys(BADGES).forEach(key => {
    const el = document.getElementById(BADGES[key].id);
    if (el) {
      if (unlocked.includes(key)) {
        el.classList.remove('locked');
      } else {
        el.classList.add('locked');
      }
    }
  });
}

// 4. CLI TERMINAL SIMULATOR
function initCliSimulator() {
  const btnInst = document.getElementById('btn-cli-install');
  const btnInit = document.getElementById('btn-cli-init');
  const btnAdd = document.getElementById('btn-cli-add');
  const btnCopy = document.getElementById('btn-cli-copy');
  const btnOpen = document.getElementById('btn-cli-open');
  const btnReset = document.getElementById('btn-cli-reset');
  const btnClear = document.getElementById('btn-clear-cli');

  btnInst.addEventListener('click', () => {
    cliState = 'installed';
    logCliConsole('$ npm install @capacitor/core @capacitor/cli', 'cmd');
    logCliConsole('[NPM] Mengunduh core library dan CLI Capacitor...', 'system');
    
    setTimeout(() => {
      logCliConsole('+ @capacitor/core@6.0.0', 'success');
      logCliConsole('+ @capacitor/cli@6.0.0', 'success');
      logCliConsole('Capacitor berhasil ditambahkan ke package.json.', 'success');
      document.getElementById('step-install').classList.add('completed');
      document.getElementById('step-init').classList.add('active');
      btnInst.disabled = true;
      btnInit.disabled = false;
    }, 1200);
  });

  btnInit.addEventListener('click', () => {
    cliState = 'initialized';
    logCliConsole('$ npx cap init', 'cmd');
    logCliConsole('[Capacitor] Memulai wizard inisialisasi...', 'system');
    logCliConsole('? App name: Belajar Capacitor', 'build');
    logCliConsole('? App Package ID: com.atzartech.capacitorapp', 'build');
    logCliConsole('? Web asset directory: www', 'build');

    setTimeout(() => {
      logCliConsole('[Capacitor] capacitor.config.json berhasil dibuat!', 'success');
      logCliConsole('Konfigurasi proyek siap digunakan.', 'success');
      document.getElementById('step-init').classList.replace('active', 'completed');
      document.getElementById('step-add').classList.add('active');
      btnInit.disabled = true;
      btnAdd.disabled = false;
    }, 1200);
  });

  btnAdd.addEventListener('click', () => {
    cliState = 'platform_added';
    logCliConsole('$ npm install @capacitor/android && npx cap add android', 'cmd');
    logCliConsole('[Capacitor] Memasang dependensi platform Android...', 'system');
    logCliConsole('[Capacitor] Menyiapkan modul Gradle native...', 'system');

    setTimeout(() => {
      logCliConsole('[Capacitor] Proyek platform "android" berhasil dibuat!', 'success');
      logCliConsole('Folder baru: android/ dibuat di root proyek.', 'success');
      document.getElementById('step-add').classList.replace('active', 'completed');
      document.getElementById('step-copy').classList.add('active');
      btnAdd.disabled = true;
      btnCopy.disabled = false;
    }, 1500);
  });

  btnCopy.addEventListener('click', () => {
    cliState = 'copied';
    logCliConsole('$ npx cap copy', 'cmd');
    logCliConsole('[Capacitor] Menyalin seluruh aset web (www/)...', 'system');

    setTimeout(() => {
      logCliConsole('Aset web index.html, JS, CSS berhasil disalin ke platform native android.', 'success');
      logCliConsole('Sinkronisasi file lokal selesai.', 'success');
      document.getElementById('step-copy').classList.replace('active', 'completed');
      document.getElementById('step-open').classList.add('active');
      btnCopy.disabled = true;
      btnOpen.disabled = false;
    }, 1200);
  });

  btnOpen.addEventListener('click', () => {
    cliState = 'opened';
    logCliConsole('$ npx cap open android', 'cmd');
    logCliConsole('[Capacitor] Membuka Android Studio IDE...', 'system');
    logCliConsole('[Sistem] Android Studio memuat proyek di folder android/...', 'system');

    setTimeout(() => {
      logCliConsole('Android Studio berhasil dibuka.', 'success');
      logCliConsole('[🎉 Sukses] Silakan klik tombol "Run App" (segitiga hijau) di Android Studio untuk build APK dan install ke emulator/HP!', 'success');
      document.getElementById('step-open').classList.replace('active', 'completed');
      btnOpen.disabled = true;

      progress.cliSimulatorDone = true;
      updateProgress();
    }, 1500);
  });

  btnReset.addEventListener('click', () => {
    cliState = 'idle';
    btnInst.disabled = false;
    btnInit.disabled = true;
    btnAdd.disabled = true;
    btnCopy.disabled = true;
    btnOpen.disabled = true;

    document.querySelectorAll('.step-card').forEach(card => {
      card.className = 'step-card';
    });

    logCliConsole('[Sistem] Terminal di-reset. Silakan mulai ulang dari langkah 1.', 'system');
  });

  btnClear.addEventListener('click', () => {
    document.getElementById('cli-console').innerHTML = '<div class="console-line system">[Sistem] Log dibersihkan.</div>';
  });
}

function logCliConsole(msg, type = 'system') {
  const body = document.getElementById('cli-console');
  if (!body) return;

  const div = document.createElement('div');
  div.className = `console-line ${type}`;
  div.textContent = msg;

  body.appendChild(div);
  body.scrollTop = body.scrollHeight;
}

// 5. CONFIG GENERATOR
function initConfigGenerator() {
  const fields = ['c-id', 'c-name', 'c-webdir', 'c-bundled', 'c-livereload'];

  fields.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', updateConfigJsonPreview);
      el.addEventListener('change', updateConfigJsonPreview);
    }
  });

  // Copy button
  document.getElementById('btn-copy-config').addEventListener('click', () => {
    const code = document.getElementById('config-json-code').textContent;
    navigator.clipboard.writeText(code).then(() => {
      const btn = document.getElementById('btn-copy-config');
      btn.textContent = 'Tersalin!';
      btn.classList.replace('btn-outline', 'btn-primary');

      progress.configCopied = true;
      updateProgress();

      setTimeout(() => {
        btn.textContent = 'Salin JSON';
        btn.classList.replace('btn-primary', 'btn-outline');
      }, 2000);
    });
  });

  updateConfigJsonPreview();
}

function updateConfigJsonPreview() {
  const id = document.getElementById('c-id').value || 'com.company.app';
  const name = document.getElementById('c-name').value || 'My App';
  const webdir = document.getElementById('c-webdir').value || 'www';
  const bundled = document.getElementById('c-bundled').value === 'true';
  const livereload = document.getElementById('c-livereload').value;

  const configObj = {
    appId: id,
    appName: name,
    webDir: webdir,
    bundledWebRuntime: bundled
  };

  if (livereload) {
    configObj.server = {
      url: livereload,
      cleartext: true
    };
  }

  document.getElementById('config-json-code').textContent = JSON.stringify(configObj, null, 2);
}

// 6. APIS EXPLORER
function initPlugins() {
  selectCapPlugin('camera');
}

function selectCapPlugin(key) {
  document.querySelectorAll('.plugin-card').forEach(card => {
    card.classList.remove('active');
  });

  const cards = Array.from(document.querySelectorAll('.plugin-card'));
  const targetCard = cards.find(card => card.innerHTML.includes(PLUGINS[key].name));
  if (targetCard) targetCard.classList.add('active');

  const container = document.getElementById('plugin-details-container');
  if (!container) return;

  const plugin = PLUGINS[key];
  container.innerHTML = `
    <h3>${plugin.title}</h3>
    <p><strong>Package NPM:</strong> <code>${plugin.name}</code></p>
    
    <h4>Perintah Instalasi & Sinkronisasi:</h4>
    <pre class="code-block"><code>${plugin.cmd}</code></pre>
    
    <h4>Deskripsi Plugin:</h4>
    <p>${plugin.desc}</p>
    
    <h4>Kode Implementasi ES6 (Async/Await):</h4>
    <pre class="code-block"><code style="white-space: pre-wrap;">${plugin.usage}</code></pre>
  `;
}

// 7. QUIZ CHALLENGE SYSTEM
function initQuiz() {
  const score = localStorage.getItem('capacitor_academy_highscore') || 0;
  progress.quizHighscore = parseInt(score);
  document.getElementById('high-score-val').textContent = score;
}

function startQuiz() {
  quizState.currentIndex = 0;
  quizState.score = 0;

  document.getElementById('quiz-start-screen').style.display = 'none';
  document.getElementById('quiz-result-screen').style.display = 'none';
  document.getElementById('quiz-play-screen').style.display = 'block';

  loadQuizQuestion();
}

function loadQuizQuestion() {
  if (quizState.timer) clearInterval(quizState.timer);

  const qData = quizState.questions[quizState.currentIndex];
  document.getElementById('quiz-current-num').textContent = quizState.currentIndex + 1;
  document.getElementById('quiz-total-num').textContent = quizState.questions.length;
  document.getElementById('quiz-question-text').textContent = qData.q;

  const progressPct = ((quizState.currentIndex) / quizState.questions.length) * 100;
  document.getElementById('quiz-progress-bar').style.width = `${progressPct}%`;

  const container = document.getElementById('quiz-options-container');
  container.innerHTML = '';

  qData.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-opt';
    btn.innerHTML = `<span>${opt}</span><span class="quiz-opt-icon"></span>`;
    btn.addEventListener('click', () => selectQuizOption(idx));
    container.appendChild(btn);
  });

  quizState.timeLeft = 30;
  document.getElementById('quiz-timer').textContent = `Sisa: ${quizState.timeLeft}s`;

  quizState.timer = setInterval(() => {
    quizState.timeLeft--;
    document.getElementById('quiz-timer').textContent = `Sisa: ${quizState.timeLeft}s`;

    if (quizState.timeLeft <= 0) {
      clearInterval(quizState.timer);
      selectQuizOption(-1);
    }
  }, 1000);
}

function selectQuizOption(selectedIdx) {
  clearInterval(quizState.timer);

  const qData = quizState.questions[quizState.currentIndex];
  const options = document.querySelectorAll('.quiz-opt');

  options.forEach(opt => opt.disabled = true);

  if (selectedIdx === qData.correct) {
    options[selectedIdx].classList.add('correct');
    options[selectedIdx].querySelector('.quiz-opt-icon').textContent = '✅';
    quizState.score++;
  } else {
    if (selectedIdx !== -1) {
      options[selectedIdx].classList.add('incorrect');
      options[selectedIdx].querySelector('.quiz-opt-icon').textContent = '❌';
    }
    options[qData.correct].classList.add('correct');
    options[qData.correct].querySelector('.quiz-opt-icon').textContent = '✅';
  }

  setTimeout(() => {
    quizState.currentIndex++;
    if (quizState.currentIndex < quizState.questions.length) {
      loadQuizQuestion();
    } else {
      showQuizResults();
    }
  }, 2000);
}

function showQuizResults() {
  document.getElementById('quiz-play-screen').style.display = 'none';
  document.getElementById('quiz-result-screen').style.display = 'block';

  const scorePct = Math.round((quizState.score / quizState.questions.length) * 100);
  document.getElementById('quiz-score-num').textContent = scorePct;

  if (scorePct > progress.quizHighscore) {
    progress.quizHighscore = scorePct;
    localStorage.setItem('capacitor_academy_highscore', scorePct);
    document.getElementById('high-score-val').textContent = scorePct;
  }

  updateProgress();

  const title = document.getElementById('quiz-result-title');
  const message = document.getElementById('quiz-result-message');
  const icon = document.getElementById('quiz-result-icon');
  const alertBadge = document.getElementById('badge-unlocked-alert');

  alertBadge.style.display = 'none';

  if (scorePct === 100) {
    icon.textContent = '🏆';
    title.textContent = 'Sempurna!';
    message.textContent = 'Luar biasa! Anda memahami arsitektur sinkronisasi dan alur Capacitor CLI modern secara sempurna.';
    showBadgeUnlockNotification('guru');
  } else if (scorePct >= 80) {
    icon.textContent = '⚡';
    title.textContent = 'Hebat!';
    message.textContent = 'Pemahaman struktur file konfigurasi JSON & platform native Anda sangat baik. Anda adalah Config Maestro!';
    showBadgeUnlockNotification('expert');
  } else {
    icon.textContent = '🌱';
    title.textContent = 'Bagus!';
    message.textContent = 'Bagus sekali! Anda telah mempelajari konsep runtime Capacitor. Silakan coba kuis kembali untuk menyempurnakan nilai.';
    showBadgeUnlockNotification('novice');
  }
}

function showBadgeUnlockNotification(badgeId) {
  const prevHigh = parseInt(localStorage.getItem('capacitor_academy_highscore') || 0);

  let notify = false;
  if (badgeId === 'novice' && prevHigh === 0) notify = true;
  if (badgeId === 'expert' && prevHigh < 80) notify = true;
  if (badgeId === 'guru' && prevHigh < 100) notify = true;

  if (notify) {
    const alert = document.getElementById('badge-unlocked-alert');
    const icon = document.getElementById('unlocked-badge-icon');
    const name = document.getElementById('unlocked-badge-name');
    
    icon.textContent = BADGES[badgeId].icon;
    name.textContent = BADGES[badgeId].name;
    alert.style.display = 'flex';
  }
}

function resetQuizProgress() {
  if (confirm('Hapus seluruh lencana dan skor kuis terbaik?')) {
    localStorage.removeItem('capacitor_academy_highscore');
    localStorage.removeItem('capacitor_academy_progress');

    progress = {
      viewedIntro: false,
      viewedConfigJsonDetail: false,
      viewedAndroidDetail: false,
      viewedSyncDetail: false,
      cliSimulatorDone: false,
      configCopied: false,
      quizHighscore: 0,
      auditCompleted: false
    };

    initQuiz();
    updateProgress();

    document.getElementById('quiz-result-screen').style.display = 'none';
    document.getElementById('quiz-start-screen').style.display = 'block';
  }
}

// 8. LIGHTHOUSE AUDIT
function initAudit() {
  const btnRun = document.getElementById('btn-run-audit');
  const btnRe = document.getElementById('btn-re-audit');

  if (btnRun) btnRun.addEventListener('click', runAudit);
  if (btnRe) btnRe.addEventListener('click', runAudit);
}

function runAudit() {
  document.getElementById('audit-initial').style.display = 'none';
  document.getElementById('audit-results').style.display = 'none';
  document.getElementById('audit-running').style.display = 'block';

  setTimeout(() => {
    document.getElementById('audit-running').style.display = 'none';
    document.getElementById('audit-results').style.display = 'block';

    const points = 100;
    const path = document.getElementById('audit-score-path');
    const text = document.getElementById('audit-score-text');

    path.style.strokeDasharray = `${points}, 100`;
    text.textContent = points;

    progress.auditCompleted = true;
    updateProgress();
  }, 2500);
}
