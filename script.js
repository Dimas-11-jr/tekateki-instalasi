document.addEventListener('DOMContentLoaded', () => {
    // === DATA SOAL DAN PEMBAHASAN ===
    const quizData = [
        {
            question: "Otak dari sebuah komputer yang berfungsi memproses semua instruksi adalah...",
            answers: [
                { text: "RAM", correct: false },
                { text: "CPU (Central Processing Unit)", correct: true },
                { text: "Hard Disk", correct: false },
                { text: "Motherboard", correct: false }
            ],
            explanation: "CPU adalah komponen utama yang menjalankan instruksi dan memproses data dari perangkat lunak."
        },
        {
            question: "Komponen yang berfungsi sebagai memori sementara untuk menyimpan data yang sedang aktif digunakan adalah...",
            answers: [
                { text: "SSD", correct: false },
                { text: "Power Supply", correct: false },
                { text: "RAM (Random Access Memory)", correct: true },
                { text: "VGA Card", correct: false }
            ],
            explanation: "RAM bersifat 'volatile', artinya data akan hilang saat komputer dimatikan. Fungsinya untuk akses data super cepat bagi CPU."
        },
        {
            question: "Papan sirkuit utama tempat semua komponen seperti CPU, RAM, dan VGA terhubung disebut...",
            answers: [
                { text: "Sound Card", correct: false },
                { text: "Casing", correct: false },
                { text: "Heatsink", correct: false },
                { text: "Motherboard", correct: true }
            ],
            explanation: "Motherboard atau 'papan induk' adalah fondasi yang menyatukan semua komponen agar dapat berkomunikasi satu sama lain."
        },
        {
            question: "Untuk menyimpan data secara permanen, bahkan saat komputer mati, kita menggunakan...",
            answers: [
                { text: "HDD (Hard Disk Drive) / SSD (Solid State Drive)", correct: true },
                { text: "Cache CPU", correct: false },
                { text: "RAM", correct: false },
                { text: "BIOS", correct: false }
            ],
            explanation: "HDD dan SSD adalah media penyimpanan non-volatile yang menyimpan sistem operasi, aplikasi, dan file pengguna."
        },
        {
            question: "Komponen yang bertanggung jawab untuk mengolah dan menampilkan output grafis ke monitor adalah...",
            answers: [
                { text: "Power Supply Unit", correct: false },
                { text: "VGA Card (Video Graphics Array)", correct: true },
                { text: "LAN Card", correct: false },
                { text: "CPU", correct: false }
            ],
            explanation: "VGA Card (atau GPU) memiliki prosesor khusus untuk grafis, meringankan beban kerja CPU utama, terutama untuk game dan desain."
        },
        {
            question: "Perangkat yang menyuplai daya listrik ke semua komponen di dalam komputer adalah...",
            answers: [
                { text: "UPS", correct: false },
                { text: "Baterai CMOS", correct: false },
                { text: "PSU (Power Supply Unit)", correct: true },
                { text: "Kabel Power", correct: false }
            ],
            explanation: "PSU mengkonversi listrik AC dari stopkontak menjadi listrik DC dengan tegangan yang dibutuhkan oleh komponen komputer."
        },
        {
            question: "Proses awal yang dijalankan komputer saat pertama kali dinyalakan untuk mengecek semua hardware disebut...",
            answers: [
                { text: "Booting", correct: false },
                { text: "Formatting", correct: false },
                { text: "POST (Power-On Self-Test)", correct: true },
                { text: "Installing", correct: false }
            ],
            explanation: "POST dilakukan oleh BIOS/UEFI. Jika ada masalah hardware terdeteksi (misal RAM tidak terpasang), ia akan memberikan kode beep."
        },
        {
            question: "Sistem Operasi adalah contoh dari perangkat lunak kategori...",
            answers: [
                { text: "Software Aplikasi", correct: false },
                { text: "Freeware", correct: false },
                { text: "Firmware", correct: false },
                { text: "Software Sistem", correct: true }
            ],
            explanation: "Software Sistem (seperti Windows, macOS, Linux) berfungsi sebagai jembatan antara hardware dan software aplikasi (seperti browser, office)."
        },
        {
            question: "Perangkat lunak kecil yang berfungsi agar sistem operasi bisa 'berbicara' atau mengendalikan sebuah hardware adalah...",
            answers: [
                { text: "Antivirus", correct: false },
                { text: "Driver", correct: true },
                { text: "Aplikasi", correct: false },
                { text: "BIOS", correct: false }
            ],
            explanation: "Setiap perangkat keras (VGA, printer, mouse) memerlukan driver spesifik agar dapat dikenali dan digunakan oleh Sistem Operasi."
        },
        {
            question: "Apa singkatan dari BIOS?",
            answers: [
                { text: "Basic Input Output System", correct: true },
                { text: "Binary Input Output Software", correct: false },
                { text: "Basic Integrated Operating System", correct: false },
                { text: "Booting Initializing Operating System", correct: false }
            ],
            explanation: "BIOS adalah firmware yang tertanam di motherboard untuk menginisialisasi hardware saat booting dan memuat sistem operasi."
        },
        {
            question: "Partisi pada hard disk yang berisi file-file untuk memulai (boot) sistem operasi disebut...",
            answers: [
                { text: "Partisi Data", correct: false },
                { text: "Partisi Logis", correct: false },
                { text: "Partisi Primer Aktif (System Partition)", correct: true },
                { text: "Partisi Recovery", correct: false }
            ],
            explanation: "Pada instalasi Windows, partisi ini sering disebut 'System Reserved' dan ditandai sebagai 'Active' agar BIOS/UEFI tahu dari mana harus memulai."
        },
        {
            question: "Sistem file yang paling umum digunakan pada instalasi Windows modern (Windows 7 ke atas) adalah...",
            answers: [
                { text: "FAT32", correct: false },
                { text: "NTFS (New Technology File System)", correct: true },
                { text: "ext4", correct: false },
                { text: "HFS+", correct: false }
            ],
            explanation: "NTFS mendukung ukuran file yang lebih besar, keamanan (enkripsi & hak akses), dan fitur-fitur modern lainnya dibandingkan FAT32."
        },
        {
            question: "Saat menginstal Windows, pilihan 'Custom: Install Windows only (advanced)' digunakan untuk...",
            answers: [
                { text: "Memperbarui Windows versi lama", correct: false },
                { text: "Memperbaiki instalasi yang rusak", correct: false },
                { text: "Melakukan instalasi bersih (clean install)", correct: true },
                { text: "Menginstal aplikasi tambahan", correct: false }
            ],
            explanation: "Opsi 'Custom' memungkinkan Anda untuk memformat partisi, membuat partisi baru, dan menginstal Windows dari nol."
        },
        {
            question: "Pasta yang dioleskan di antara CPU dan Heatsink berfungsi untuk...",
            answers: [
                { text: "Menambah kecepatan CPU", correct: false },
                { text: "Sebagai perekat", correct: false },
                { text: "Menghantarkan panas dari CPU ke Heatsink", correct: true },
                { text: "Melindungi dari listrik statis", correct: false }
            ],
            explanation: "Thermal paste mengisi celah udara mikroskopis antara CPU dan heatsink, memastikan transfer panas yang maksimal agar CPU tidak overheat."
        },
        {
            question: "Microsoft Word, Google Chrome, dan Adobe Photoshop adalah contoh dari...",
            answers: [
                { text: "Software Sistem", correct: false },
                { text: "Software Aplikasi", correct: true },
                { text: "Driver", correct: false },
                { text: "Utility Software", correct: false }
            ],
            explanation: "Software Aplikasi adalah program yang dirancang untuk membantu pengguna melakukan tugas-tugas tertentu (mengetik, browsing, edit foto)."
        },
        {
            question: "Istilah untuk membagi sebuah hard disk fisik menjadi beberapa bagian logis adalah...",
            answers: [
                { text: "Formatting", correct: false },
                { text: "Defragmenting", correct: false },
                { text: "Partitioning (Partisi)", correct: true },
                { text: "Cloning", correct: false }
            ],
            explanation: "Partisi memungkinkan kita untuk memisahkan drive C: (sistem) dan D: (data) pada satu hard disk yang sama."
        },
        {
            question: "UEFI adalah penerus dari BIOS yang memiliki kelebihan, salah satunya...",
            answers: [
                { text: "Tampilan antarmuka grafis dan dukungan mouse", correct: true },
                { text: "Hanya mendukung keyboard", correct: false },
                { text: "Tidak bisa boot dari USB", correct: false },
                { text: "Lebih lambat dari BIOS", correct: false }
            ],
            explanation: "UEFI (Unified Extensible Firmware Interface) lebih modern, mendukung hard disk > 2TB, proses boot lebih cepat, dan antarmuka yang lebih ramah pengguna."
        },
        {
            question: "Apa fungsi dari 'Device Manager' di Windows?",
            answers: [
                { text: "Mengatur file dan folder", correct: false },
                { text: "Melihat, mengelola, dan update driver hardware", correct: true },
                { text: "Membersihkan file sampah", correct: false },
                { text: "Menginstal program baru", correct: false }
            ],
            explanation: "Device Manager menampilkan semua perangkat keras yang terhubung ke komputer. Jika ada tanda seru kuning, artinya driver bermasalah."
        },
        {
            question: "Software yang dapat digunakan gratis tanpa batasan waktu, namun kode sumbernya tertutup disebut...",
            answers: [
                { text: "Shareware", correct: false },
                { text: "Open Source", correct: false },
                { text: "Freeware", correct: true },
                { text: "Adware", correct: false }
            ],
            explanation: "Contoh Freeware adalah Google Chrome, VLC Media Player. Anda bebas menggunakannya, tapi tidak bisa memodifikasi kodenya."
        },
        {
            question: "Jenis memori RAM yang paling umum digunakan di komputer desktop modern adalah...",
            answers: [
                { text: "SDRAM", correct: false },
                { text: "DDR4 / DDR5", correct: true },
                { text: "VRAM", correct: false },
                { text: "ROM", correct: false }
            ],
            explanation: "DDR (Double Data Rate) adalah standar RAM saat ini. DDR5 adalah generasi terbaru yang menawarkan kecepatan lebih tinggi dari DDR4."
        },
        {
            question: "Proses 'formatting' sebuah partisi akan...",
            answers: [
                { text: "Menyalin semua data ke lokasi lain", correct: false },
                { text: "Menghapus semua data dan menyiapkan sistem file baru", correct: true },
                { text: "Menggabungkan dua partisi menjadi satu", correct: false },
                { text: "Memeriksa kerusakan pada hard disk", correct: false }
            ],
            explanation: "Formatting adalah proses yang menghapus semua isi partisi dan membangun struktur direktori (sistem file) baru seperti NTFS atau FAT32."
        },
        {
            question: "Konektor SATA pada motherboard digunakan untuk menghubungkan...",
            answers: [
                { text: "Keyboard dan Mouse lama", correct: false },
                { text: "Monitor", correct: false },
                { text: "Hard Disk (HDD) dan SSD", correct: true },
                { text: "Kabel Jaringan (LAN)", correct: false }
            ],
            explanation: "SATA (Serial AT Attachment) adalah antarmuka standar untuk menghubungkan perangkat penyimpanan seperti HDD, SSD, dan Optical Drive."
        },
        {
            question: "Untuk melindungi komputer dari program jahat seperti virus dan malware, kita perlu menginstal...",
            answers: [
                { text: "Firewall", correct: false },
                { text: "Antivirus", correct: true },
                { text: "Defragmenter", correct: false },
                { text: "WinRAR", correct: false }
            ],
            explanation: "Antivirus secara aktif memindai, mendeteksi, dan menghapus perangkat lunak berbahaya untuk menjaga keamanan sistem."
        },
        {
            question: "Istilah 'bootable USB' berarti...",
            answers: [
                { text: "USB yang tahan air", correct: false },
                { text: "USB yang berisi file installer sistem operasi dan bisa digunakan untuk booting", correct: true },
                { text: "USB dengan kecepatan transfer tinggi", correct: false },
                { text: "USB yang hanya bisa dibaca (read-only)", correct: false }
            ],
            explanation: "Membuat USB menjadi 'bootable' artinya mempersiapkannya agar bisa dikenali oleh BIOS/UEFI sebagai perangkat untuk memulai instalasi OS."
        },
        {
            question: "Apa fungsi dari 'Safe Mode' di Windows?",
            answers: [
                { text: "Mode hemat daya", correct: false },
                { text: "Menjalankan Windows dengan driver dan layanan minimal untuk troubleshooting", correct: true },
                { text: "Mode untuk bermain game", correct: false },
                { text: "Menghapus semua file sementara", correct: false }
            ],
            explanation: "Jika komputer tidak bisa start normal karena masalah driver atau software, Safe Mode membantu kita masuk ke sistem untuk memperbaikinya."
        },
        {
            question: "Slot pada motherboard yang digunakan untuk memasang kartu grafis (VGA Card) adalah...",
            answers: [
                { text: "Slot RAM", correct: false },
                { text: "Soket CPU", correct: false },
                { text: "Slot PCI Express (PCIe) x16", correct: true },
                { text: "Port USB", correct: false }
            ],
            explanation: "Slot PCIe x16 adalah yang terpanjang dan memiliki bandwidth tertinggi, dirancang khusus untuk kebutuhan transfer data masif dari kartu grafis."
        },
        {
            question: "Software yang kode sumbernya terbuka, bisa dimodifikasi, dan didistribusikan secara bebas disebut...",
            answers: [
                { text: "Open Source", correct: true },
                { text: "Freeware", correct: false },
                { text: "Shareware", correct: false },
                { text: "Proprietary", correct: false }
            ],
            explanation: "Contoh software Open Source adalah Linux, GIMP, dan LibreOffice. Komunitas bisa berkontribusi dalam pengembangannya."
        },
        {
            question: "Ketika merakit PC, kabel 24-pin dari Power Supply dihubungkan ke...",
            answers: [
                { text: "CPU", correct: false },
                { text: "Hard Disk", correct: false },
                { text: "VGA Card", correct: false },
                { text: "Motherboard (konektor ATX utama)", correct: true }
            ],
            explanation: "Konektor 24-pin ATX adalah sumber daya utama untuk motherboard dan sebagian besar komponen yang terpasang padanya."
        },
        {
            question: "Utilitas 'Disk Cleanup' di Windows berfungsi untuk...",
            answers: [
                { text: "Menggabungkan file yang terpecah-pecah", correct: false },
                { text: "Menghapus file-file yang tidak perlu untuk menghemat ruang", correct: true },
                { text: "Membuat partisi baru", correct: false },
                { text: "Memindai virus", correct: false }
            ],
            explanation: "Disk Cleanup aman digunakan untuk menghapus file seperti isi Recycle Bin, file temporary, dan file sisa update Windows."
        },
        {
            question: "Jika komputer berbunyi 'beep' berulang kali saat dinyalakan dan tidak ada tampilan di monitor, kemungkinan besar masalahnya ada pada...",
            answers: [
                { text: "RAM", correct: true },
                { text: "Hard Disk", correct: false },
                { text: "Power Supply", correct: false },
                { text: "Sistem Operasi", correct: false }
            ],
            explanation: "Kode beep adalah cara BIOS memberitahu adanya masalah hardware kritis. Beep berulang seringkali mengindikasikan masalah pada RAM (tidak terpasang dengan benar atau rusak)."
        }
    ];

    // === DOM ELEMENTS ===
    const startScreen = document.getElementById('start-screen');
    const quizScreen = document.getElementById('quiz-screen');
    const resultScreen = document.getElementById('result-screen');
    const reviewScreen = document.getElementById('review-screen');

    const startBtn = document.getElementById('start-btn');
    const nextBtn = document.getElementById('next-btn');
    const restartBtn = document.getElementById('restart-btn');
    const reviewBtn = document.getElementById('review-btn');
    const backToResultBtn = document.getElementById('back-to-result-btn');

    const questionCounter = document.getElementById('question-counter');
    const scoreText = document.getElementById('score');
    const questionText = document.getElementById('question-text');
    const answerButtons = document.getElementById('answer-buttons');
    const feedbackText = document.getElementById('feedback');
    const finalScoreText = document.getElementById('final-score-text');
    const reviewContent = document.getElementById('review-content');

    // === STATE VARIABLES ===
    let shuffledQuestions, currentQuestionIndex;
    let score = 0;

    // === EVENT LISTENERS ===
    startBtn.addEventListener('click', startQuiz);
    nextBtn.addEventListener('click', () => {
        currentQuestionIndex++;
        setNextQuestion();
    });
    restartBtn.addEventListener('click', startQuiz);
    reviewBtn.addEventListener('click', showReview);
    backToResultBtn.addEventListener('click', () => {
        reviewScreen.classList.remove('active');
        document.querySelector('.container').style.display = 'block';
    });

    // === FUNCTIONS ===
    function startQuiz() {
        score = 0;
        scoreText.innerText = score;
        shuffledQuestions = quizData.sort(() => Math.random() - 0.5);
        currentQuestionIndex = 0;
        
        startScreen.classList.remove('active');
        resultScreen.classList.remove('active');
        reviewScreen.classList.remove('active');
        quizScreen.classList.add('active');
        document.querySelector('.container').style.display = 'block';

        setNextQuestion();
    }

    function setNextQuestion() {
        resetState();
        showQuestion(shuffledQuestions[currentQuestionIndex]);
    }

    function showQuestion(question) {
        questionCounter.innerText = `Soal ${currentQuestionIndex + 1} dari ${quizData.length}`;
        questionText.innerText = question.question;
        question.answers.forEach(answer => {
            const button = document.createElement('button');
            button.innerText = answer.text;
            button.classList.add('btn', 'answer-btn');
            if (answer.correct) {
                button.dataset.correct = answer.correct;
            }
            button.addEventListener('click', selectAnswer);
            answerButtons.appendChild(button);
        });
    }

    function resetState() {
        nextBtn.classList.add('hidden');
        feedbackText.innerText = '';
        feedbackText.className = 'feedback-text';
        while (answerButtons.firstChild) {
            answerButtons.removeChild(answerButtons.firstChild);
        }
    }

    function selectAnswer(e) {
        const selectedBtn = e.target;
        const isCorrect = selectedBtn.dataset.correct === 'true';

        if (isCorrect) {
            score++;
            scoreText.innerText = score;
            feedbackText.innerText = 'Jawaban Benar!';
            feedbackText.classList.add('correct');
        } else {
            feedbackText.innerText = 'Jawaban Salah!';
            feedbackText.classList.add('incorrect');
        }
        
        // Tandai semua jawaban benar/salah
        Array.from(answerButtons.children).forEach(button => {
            setStatusClass(button, button.dataset.correct === 'true');
            button.disabled = true; // Nonaktifkan tombol setelah menjawab
        });

        if (shuffledQuestions.length > currentQuestionIndex + 1) {
            nextBtn.classList.remove('hidden');
        } else {
            // Kuis Selesai
            setTimeout(showResults, 1500);
        }
    }

    function setStatusClass(element, correct) {
        if (correct) {
            element.classList.add('correct');
        } else {
            element.classList.add('incorrect');
        }
    }
    
    function showResults() {
        quizScreen.classList.remove('active');
        resultScreen.classList.add('active');
        finalScoreText.innerText = `${score} / ${quizData.length}`;
    }

    function showReview() {
        reviewContent.innerHTML = ''; // Kosongkan konten sebelumnya
        quizData.forEach((item, index) => {
            const correctAnswer = item.answers.find(ans => ans.correct).text;
            const reviewItem = document.createElement('div');
            reviewItem.classList.add('review-item');
            reviewItem.innerHTML = `
                <h3>${index + 1}. ${item.question}</h3>
                <p>Jawaban Benar: <span class="correct-answer">${correctAnswer}</span></p>
                <p class="explanation"><strong>Pembahasan:</strong> ${item.explanation}</p>
            `;
            reviewContent.appendChild(reviewItem);
        });
        
        document.querySelector('.container').style.display = 'none';
        reviewScreen.classList.add('active');
    }
});