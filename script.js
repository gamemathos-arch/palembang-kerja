const sidebar = document.getElementById('sidebar');
const toggleButton = document.getElementById('toggleSidebar');
const overlay = document.getElementById('overlay');
const mainContent = document.getElementById('mainContent');
const menu = document.getElementById('menuOptions');
const result = document.getElementById('result');
const searchInput = document.getElementById('searchInput');
const sliderTrack = document.getElementById('sliderTrack');
const prevSlide = document.getElementById('prevSlide');
const nextSlide = document.getElementById('nextSlide');
const sliderDots = document.getElementById('sliderDots');
const slides = Array.from(document.querySelectorAll('.slide'));
const pageContent = document.getElementById('pageContent');
let slidesToShow = 3;
let currentSlideIndex = 0;

const pageData = [
  {
    id: 'home',
    label: 'Beranda',
    title: 'Beranda',
    text: 'Selamat datang di halaman Beranda. Di sini Anda dapat menemukan ringkasan informasi utama dan pembaruan terbaru.',
  },
  {
    id: 'profil',
    label: 'Profil',
    title: 'Profil',
    text: 'Halaman Profil berisi informasi tentang organisasi, misi, dan nilai yang mendasari kegiatan kami.',
  },
  {
    id: 'layanan',
    label: 'Layanan',
    title: 'Layanan',
    text: 'Halaman Layanan menjelaskan fitur dan solusi yang tersedia untuk pengguna, termasuk dukungan dan manfaat utama.',
  },
  {
    id: 'kontak',
    label: 'Kontak',
    title: 'Kontak',
    text: 'Halaman Kontak menyediakan informasi bagaimana Anda dapat menghubungi tim untuk bantuan atau kerja sama.',
  },
  {
    id: 'job-detail',
    label: 'Lowongan',
    title: 'Detail Lowongan',
    text: 'Contoh halaman lowongan pekerjaan yang menampilkan perusahaan, deskripsi, formasi, syarat, dan kontak email.',
  },
];

const currentPageId = document.body.dataset.pageId || 'home';

const jobPreviewData = [
  {
    title: 'Marketing Specialist',
    description: 'PT Palembang Digital Solusi mencari Marketing Specialist untuk kampanye digital dan pengembangan UMKM.',
    href: 'job-detail.html',
  },
  {
    title: 'Marketing Specialist 1',
    description: 'Salinan halaman detail lowongan yang menampilkan tugas utama dan persyaratan pelamar.',
    href: 'job-detail-1.html',
  },
  {
    title: 'Social Media Specialist',
    description: 'Lowongan untuk Social Media Specialist yang mengelola akun dan kampanye di platform digital.',
    href: 'job-detail-2.html',
  },
  {
    title: 'UI/UX Designer',
    description: 'Posisi UI/UX Designer untuk merancang pengalaman digital yang intuitif dan menarik pengguna.',
    href: 'job-detail-3.html',
  },
  {
    title: 'Backend Developer',
    description: 'Lowongan Backend Developer untuk membangun API, sistem, dan integrasi backend yang andal.',
    href: 'job-detail-4.html',
  },
  {
    title: 'Data Analyst',
    description: 'Lowongan tambahan untuk Data Analyst yang menangani wawasan dan laporan bisnis.',
    href: '#',
  },
  {
    title: 'Customer Success',
    description: 'Lowongan tambahan untuk Customer Success yang membangun hubungan pelanggan dan dukungan akun.',
    href: '#',
  },
];

const previewsPerPage = 6;
let currentPreviewPage = 1;

const jobPreviewGrid = document.getElementById('jobPreviewGrid');
const previewPageInfo = document.getElementById('previewPageInfo');
const prevPreviewPageBtn = document.getElementById('prevPreviewPage');
const nextPreviewPageBtn = document.getElementById('nextPreviewPage');
const jobSearchInput = document.getElementById('jobSearchInput');
const jobSearchButton = document.getElementById('jobSearchButton');
let currentSearchQuery = '';

function renderPreviewPage() {
  if (!jobPreviewGrid || !previewPageInfo || !prevPreviewPageBtn || !nextPreviewPageBtn) return;

  const filteredJobs = jobPreviewData.filter((item) => {
    const query = currentSearchQuery.trim().toLowerCase();
    if (!query) return true;
    return item.title.toLowerCase().includes(query) || item.description.toLowerCase().includes(query);
  });

  const totalPages = Math.max(1, Math.ceil(filteredJobs.length / previewsPerPage));
  if (currentPreviewPage > totalPages) currentPreviewPage = totalPages;

  const startIndex = (currentPreviewPage - 1) * previewsPerPage;
  const selectedItems = filteredJobs.slice(startIndex, startIndex + previewsPerPage);

  if (selectedItems.length === 0) {
    jobPreviewGrid.innerHTML = '<div class="no-results">Tidak ditemukan lowongan yang cocok.</div>';
  } else {
    jobPreviewGrid.innerHTML = selectedItems.map((item) => `
      <article class="job-card">
        <a href="${item.href}" class="job-preview-title">${item.title}</a>
        <p>${item.description}</p>
      </article>
    `).join('');
  }

  previewPageInfo.textContent = `Halaman ${currentPreviewPage} dari ${totalPages}`;
  prevPreviewPageBtn.disabled = currentPreviewPage === 1;
  nextPreviewPageBtn.disabled = currentPreviewPage === totalPages;
}

if (prevPreviewPageBtn && nextPreviewPageBtn) {
  prevPreviewPageBtn.addEventListener('click', () => {
    if (currentPreviewPage > 1) {
      currentPreviewPage -= 1;
      renderPreviewPage();
    }
  });

  nextPreviewPageBtn.addEventListener('click', () => {
    const filteredJobs = jobPreviewData.filter((item) => {
      const query = currentSearchQuery.trim().toLowerCase();
      if (!query) return true;
      return item.title.toLowerCase().includes(query) || item.description.toLowerCase().includes(query);
    });
    const totalPages = Math.max(1, Math.ceil(filteredJobs.length / previewsPerPage));
    if (currentPreviewPage < totalPages) {
      currentPreviewPage += 1;
      renderPreviewPage();
    }
  });
}

if (jobSearchInput) {
  jobSearchInput.addEventListener('input', () => {
    currentSearchQuery = jobSearchInput.value;
    currentPreviewPage = 1;
    renderPreviewPage();
  });

  jobSearchInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
      currentSearchQuery = jobSearchInput.value;
      currentPreviewPage = 1;
      renderPreviewPage();
    }
  });
}

if (jobSearchButton) {
  jobSearchButton.addEventListener('click', () => {
    currentSearchQuery = jobSearchInput.value;
    currentPreviewPage = 1;
    renderPreviewPage();
  });
}

function renderMenu() {
  menu.innerHTML = '';
  pageData.forEach((page) => {
    const link = document.createElement('a');
    link.href = page.id === 'home' ? 'index.html' : `${page.id}.html`;
    link.textContent = page.label;
    link.dataset.value = page.id;
    if (page.id === currentPageId) {
      link.classList.add('active');
    }
    menu.appendChild(link);
  });
}

function loadPageContent(pageId) {
  const page = pageData.find((item) => item.id === pageId);
  if (!page) return;
  
  // Skip loading default content for pages with custom content
  if (pageId === 'kontak' || pageId === 'job-detail') {
    if (pageId === 'kontak') {
      result.textContent = `Formulir ${page.title} siap diisi.`;
    } else {
      result.textContent = `Detail ${page.title} ditampilkan.`;
    }
    return;
  }
  
  pageContent.innerHTML = `
    <h3>${page.title}</h3>
    <p>${page.text}</p>
  `;
  result.textContent = `Konten ${page.title} ditampilkan di atas slider.`;
}

function getSlidesToShow() {
  if (window.innerWidth <= 720) return 1;
  if (window.innerWidth <= 1024) return 2;
  return 3;
}

function openSidebar() {
  sidebar.classList.add('open');
  overlay.classList.add('show');
  mainContent.classList.add('shift');
  document.body.classList.add('sidebar-open');
}

function closeSidebar() {
  sidebar.classList.remove('open');
  overlay.classList.remove('show');
  mainContent.classList.remove('shift');
  document.body.classList.remove('sidebar-open');
}

function updateSlider() {
  slidesToShow = getSlidesToShow();
  const slideOffset = 100 / slidesToShow;
  sliderTrack.style.transform = `translateX(-${currentSlideIndex * slideOffset}%)`;
  document.querySelectorAll('.slider-dot').forEach((dot, index) => {
    dot.classList.toggle('active', index === currentSlideIndex);
  });
}

function goToSlide(index) {
  const maxIndex = Math.max(0, slides.length - slidesToShow);
  currentSlideIndex = Math.max(0, Math.min(index, maxIndex));
  updateSlider();
}

window.addEventListener('resize', () => {
  slidesToShow = getSlidesToShow();
  const maxIndex = Math.max(0, slides.length - slidesToShow);
  currentSlideIndex = Math.min(currentSlideIndex, maxIndex);
  updateSlider();
});

toggleButton.addEventListener('click', () => {
  if (sidebar.classList.contains('open')) {
    closeSidebar();
  } else {
    openSidebar();
  }
});

overlay.addEventListener('click', closeSidebar);

searchInput.addEventListener('input', () => {
  const query = searchInput.value.trim().toLowerCase();
  menu.querySelectorAll('a').forEach((link) => {
    const label = link.textContent.toLowerCase();
    link.style.display = label.includes(query) ? 'block' : 'none';
  });
});

sliderTrack.addEventListener('click', (event) => {
  const link = event.target.closest('.slide-link');
  if (!link) return;

  const href = link.getAttribute('href');
  if (href && !href.startsWith('#') && !link.classList.contains('force-content')) {
    return; // allow direct navigation for slide links to real pages
  }

  event.preventDefault();
  const slide = link.closest('.slide');
  const title = slide.dataset.slideTitle || slide.querySelector('h3').textContent;
  const text = slide.dataset.slideText || slide.querySelector('p').textContent;

  pageContent.innerHTML = `
    <h3>${title}</h3>
    <p>${text}</p>
  `;
  result.textContent = `Slide "${title}" dibuka sebagai halaman isi konten.`;
  pageContent.scrollIntoView({ behavior: 'smooth' });
});

slides.forEach((slide, index) => {
  const dot = document.createElement('button');
  dot.className = 'slider-dot';
  dot.type = 'button';
  dot.addEventListener('click', () => goToSlide(index));
  sliderDots.appendChild(dot);
});

prevSlide.addEventListener('click', () => goToSlide(currentSlideIndex - 1));
nextSlide.addEventListener('click', () => goToSlide(currentSlideIndex + 1));
renderMenu();
loadPageContent(currentPageId);
renderPreviewPage();
updateSlider();

// Form handling untuk halaman kontak
if (currentPageId === 'kontak') {
  const jobForm = document.getElementById('jobForm');
  const formMessage = document.getElementById('formMessage');

  if (jobForm) {
    jobForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const fileInput = document.getElementById('uploadPDF');
      const file = fileInput.files[0];

      // Validasi ukuran file (maksimal 5MB)
      if (file && file.size > 5 * 1024 * 1024) {
        formMessage.textContent = 'Ukuran file terlalu besar! Maksimal 5MB.';
        formMessage.classList.add('error');
        formMessage.classList.remove('success');
        return;
      }

      // Validasi tipe file
      if (file && file.type !== 'application/pdf') {
        formMessage.textContent = 'Hanya file PDF yang diperbolehkan!';
        formMessage.classList.add('error');
        formMessage.classList.remove('success');
        return;
      }

      // Jika ada file, baca sebagai base64
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          saveFormData(e.target.result, file.name);
        };
        reader.readAsDataURL(file);
      } else {
        saveFormData(null, null);
      }

      function saveFormData(fileData, fileName) {
        const formData = {
          companyName: document.getElementById('companyName').value,
          companyAbout: document.getElementById('companyAbout').value,
          companyAddress: document.getElementById('companyAddress').value,
          jobPosition: document.getElementById('jobPosition').value,
          contactEmail: document.getElementById('contactEmail').value,
          jobDesk: document.getElementById('jobDesk').value,
          requirementsPelamar: document.getElementById('requirementsPelamar').value,
          timestamp: new Date().toLocaleString('id-ID'),
          pdfFile: fileData,
          pdfFileName: fileName,
        };

        // Ambil data yang sudah ada dari localStorage
        const existingData = JSON.parse(localStorage.getItem('jobApplications') || '[]');
        existingData.push(formData);

        // Simpan kembali ke localStorage
        localStorage.setItem('jobApplications', JSON.stringify(existingData));

        // Tampilkan pesan sukses
        formMessage.textContent = 'Formulir berhasil dikirim! Data dan file Anda telah disimpan dan hanya bisa dilihat oleh admin.';
        formMessage.classList.add('success');
        formMessage.classList.remove('error');

        // Reset form
        jobForm.reset();

        // Sembunyikan pesan setelah 5 detik
        setTimeout(() => {
          formMessage.classList.remove('success');
          formMessage.textContent = '';
        }, 5000);
      }
    });
  }
}
