/* -------------------------------------------------------------
   LOGIC & INTERACTIVITY FOR GEN Z WEDDING LANDING PAGE
------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Audio and Envelope Opening Logic ---
    const envelopeOverlay = document.getElementById('envelope-overlay');
    const envelopeWrapper = envelopeOverlay.querySelector('.envelope-wrapper');
    const waxSealBtn = document.getElementById('wax-seal-btn');
    const weddingAudio = document.getElementById('wedding-audio');
    const musicToggleBtn = document.getElementById('music-toggle-btn');
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const mainContent = document.getElementById('main-content');

    // Mở thiệp cưới
    waxSealBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // Ngăn sự kiện nổi bọt
        openEnvelope();
    });

    envelopeWrapper.addEventListener('click', () => {
        openEnvelope();
    });

    function openEnvelope() {
        if (envelopeWrapper.classList.contains('open')) return;
        
        envelopeWrapper.classList.add('open');

        // Bật nhạc nền (cần tương tác của người dùng để vượt qua chính sách chặn autoplay)
        playAudio();

        // Đợi hoạt ảnh mở phong bì chạy xong (1.2 giây) rồi ẩn lớp phủ và hiển thị nội dung chính
        setTimeout(() => {
            envelopeOverlay.classList.add('fade-out');
            mainContent.classList.remove('hidden');
            musicToggleBtn.classList.remove('hidden');
            themeToggleBtn.classList.remove('hidden');
            
            // Kích hoạt lại Intersection Observer để chạy các hiệu ứng cuộn trang
            initScrollAnimations();
        }, 1200);
    }

    // Phát nhạc nền
    function playAudio() {
        weddingAudio.play().then(() => {
            musicToggleBtn.classList.add('music-playing');
        }).catch(err => {
            console.log('Tự động phát nhạc bị chặn bởi trình duyệt. Đợi tương tác người dùng tiếp theo.', err);
        });
    }

    // Toggle Music Play/Pause
    musicToggleBtn.addEventListener('click', () => {
        if (weddingAudio.paused) {
            weddingAudio.play();
            musicToggleBtn.classList.add('music-playing');
        } else {
            weddingAudio.pause();
            musicToggleBtn.classList.remove('music-playing');
        }
    });


    // --- 2. Light / Dark Theme Toggle ---
    const body = document.body;
    
    // Đọc trạng thái giao diện đã lưu hoặc dùng mặc định
    const savedTheme = localStorage.getItem('theme') || 'light-mode';
    body.className = savedTheme;
    updateThemeIcon(savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        if (body.classList.contains('light-mode')) {
            body.classList.remove('light-mode');
            body.classList.add('dark-mode');
            localStorage.setItem('theme', 'dark-mode');
            updateThemeIcon('dark-mode');
        } else {
            body.classList.remove('dark-mode');
            body.classList.add('light-mode');
            localStorage.setItem('theme', 'light-mode');
            updateThemeIcon('light-mode');
        }
    });

    function updateThemeIcon(theme) {
        const icon = themeToggleBtn.querySelector('i');
        if (theme === 'dark-mode') {
            icon.className = 'fa-solid fa-sun';
        } else {
            icon.className = 'fa-solid fa-moon';
        }
    }


    // --- 3. Countdown Timer ---
    // Ngày cưới đích: 10 tháng 10 năm 2026 lúc 08:30 sáng
    const weddingDate = new Date('2026-10-10T08:30:00').getTime();

    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = weddingDate - now;

        if (distance < 0) {
            document.getElementById('countdown-timer').innerHTML = "<div class='wedding-started-msg'>Lễ Thành Hôn Đã Diễn Ra! ❤</div>";
            clearInterval(countdownInterval);
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        daysEl.textContent = String(days).padStart(2, '0');
        hoursEl.textContent = String(hours).padStart(2, '0');
        minutesEl.textContent = String(minutes).padStart(2, '0');
        secondsEl.textContent = String(seconds).padStart(2, '0');
    }

    updateCountdown();
    const countdownInterval = setInterval(updateCountdown, 1000);


    // --- 4. Scroll Reveal Animations (AOS Lightweight Alternative) ---
    function initScrollAnimations() {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.15
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('aos-animate');
                    observer.unobserve(entry.target); // Chỉ chạy hiệu ứng xuất hiện 1 lần
                }
            });
        }, observerOptions);

        const animElements = document.querySelectorAll('[data-aos]');
        animElements.forEach(el => observer.observe(el));
    }


    // --- 5. Navigation Control (Scroll Down Button) ---
    const scrollDownBtn = document.getElementById('scroll-down-btn');
    if (scrollDownBtn) {
        scrollDownBtn.addEventListener('click', () => {
            const coupleSection = document.getElementById('couple-section');
            if (coupleSection) {
                coupleSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }


    // --- 6. Photo Gallery Lightbox ---
    const lightboxModal = document.getElementById('lightbox-modal');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxCloseBtn = document.getElementById('lightbox-close-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            lightboxModal.style.display = 'block';
            lightboxModal.setAttribute('aria-hidden', 'false');
            lightboxImg.src = img.src;
            lightboxCaption.textContent = img.alt;
            body.style.overflow = 'hidden'; // Khóa cuộn trang khi mở lightbox
        });
    });

    function closeLightbox() {
        lightboxModal.style.display = 'none';
        lightboxModal.setAttribute('aria-hidden', 'true');
        body.style.overflow = 'auto'; // Mở lại cuộn trang
    }

    lightboxCloseBtn.addEventListener('click', closeLightbox);
    lightboxModal.addEventListener('click', (e) => {
        if (e.target === lightboxModal) {
            closeLightbox();
        }
    });

    // Hỗ trợ nút Escape để đóng lightbox
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightboxModal.style.display === 'block') {
            closeLightbox();
        }
    });


    // --- 7. RSVP and Dynamic Wishing Wall (Guestbook) ---
    const rsvpForm = document.getElementById('rsvp-form');
    const wishesContainer = document.getElementById('wishes-container');
    const attendanceRadios = document.getElementsByName('attendance');
    const accompanyGroup = document.getElementById('accompany-group');

    // Mặc định hiển thị hoặc ẩn số người đi cùng tùy thuộc vào trạng thái tham dự
    attendanceRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            if (e.target.value === 'no') {
                accompanyGroup.style.display = 'none';
            } else {
                accompanyGroup.style.display = 'block';
            }
        });
    });

    // Lời chúc mẫu cài đặt sẵn nếu chưa có lời chúc nào trong LocalStorage
    const seedWishes = [
        {
            name: "Khánh Linh (Bạn cấp 3 Cá Đuối)",
            relation: "Khách Cô Dâu",
            text: "Chúc mừng hạnh phúc hai bạn! Siêu nôn nóng đến ngày cưới để quẩy cùng Cá Đuối iu. Chúc hai bạn trăm năm hạnh phúc nhé!",
            timestamp: "24/06/2026, 10:15:30"
        },
        {
            name: "Anh Tuấn (Đồng nghiệp Cá Mập)",
            relation: "Khách Chú Rể",
            text: "Chúc mừng sếp Cá Mập đã chính thức 'rước nàng về dinh'. Chúc hai vợ chồng mãi ngọt ngào, hạnh phúc bền lâu và sớm đón rồng con nha!",
            timestamp: "24/06/2026, 12:40:12"
        },
        {
            name: "Cô Minh (Hàng xóm nhà Cá Mập)",
            relation: "Khách Cả Hai",
            text: "Gia đình cô Minh chúc hai cháu Cá Mập và Cá Đuối trăm năm hạnh phúc, đầu bạc răng long, gia đình nhỏ luôn tràn ngập tiếng cười.",
            timestamp: "24/06/2026, 13:02:45"
        }
    ];

    // Lấy lời chúc từ LocalStorage hoặc gán giá trị mẫu
    function getWishes() {
        const stored = localStorage.getItem('wedding_wishes_v2');
        if (!stored) {
            localStorage.setItem('wedding_wishes_v2', JSON.stringify(seedWishes));
            return seedWishes;
        }
        return JSON.parse(stored);
    }

    // Hiển thị lời chúc ra giao diện
    function renderWishes() {
        const wishes = getWishes();
        wishesContainer.innerHTML = '';

        if (wishes.length === 0) {
            wishesContainer.innerHTML = `
                <div class="no-wishes-placeholder">
                    <i class="fa-regular fa-comment-dots"></i>
                    <p>Chưa có lời chúc nào. Hãy là người đầu tiên chúc mừng tụi mình nhé!</p>
                </div>
            `;
            return;
        }

        // Đảo ngược để lời chúc mới nhất lên đầu
        const sortedWishes = [...wishes].reverse();

        sortedWishes.forEach(wish => {
            const card = document.createElement('div');
            card.className = 'wish-card';
            card.innerHTML = `
                <div class="wish-header">
                    <span class="wish-name">${escapeHTML(wish.name)}</span>
                    <span class="wish-tag">${escapeHTML(wish.relation)}</span>
                </div>
                <p class="wish-text">"${escapeHTML(wish.text)}"</p>
            `;
            wishesContainer.appendChild(card);
        });
    }

    // Hàm chống tấn công XSS khi chèn nội dung do người dùng nhập
    function escapeHTML(str) {
        return str.replace(/[&<>'"]/g, 
            tag => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                "'": '&#39;',
                '"': '&quot;'
            }[tag] || tag)
        );
    }

    // Xử lý gửi form RSVP
    rsvpForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('guest-name').value.trim();
        const phone = document.getElementById('guest-phone').value.trim();
        const relationshipSelect = document.getElementById('guest-relationship');
        const relationship = relationshipSelect.options[relationshipSelect.selectedIndex].text;
        
        let attendanceVal = 'yes';
        attendanceRadios.forEach(radio => {
            if (radio.checked) attendanceVal = radio.value;
        });

        const accompany = document.getElementById('guest-accompany').value;
        const dietSelect = document.getElementById('guest-diet');
        const diet = dietSelect.options[dietSelect.selectedIndex].text;
        const blessing = document.getElementById('guest-blessing').value.trim();

        // Tạo lời chúc mới
        const newWish = {
            name: name,
            relation: attendanceVal === 'yes' ? relationship : `${relationship} (Vắng mặt)`,
            text: blessing,
            timestamp: new Date().toLocaleString('vi-VN')
        };

        // Lưu vào LocalStorage
        const currentWishes = getWishes();
        currentWishes.push(newWish);
        localStorage.setItem('wedding_wishes_v2', JSON.stringify(currentWishes));

        // Cập nhật lại màn hình bức tường lời chúc
        renderWishes();

        // 💥 Bắn pháo hoa giấy Confetti ăn mừng!
        fireConfetti();

        // Reset form và hiển thị thông báo thành công
        rsvpForm.reset();
        accompanyGroup.style.display = 'block'; // Trả về mặc định

        alert('Cảm ơn phản hồi RSVP và lời chúc tốt đẹp của bạn dành cho tụi mình nhé! ❤');
    });

    // Hiệu ứng pháo hoa giấy chúc mừng
    function fireConfetti() {
        // Bắn từ bên trái
        confetti({
            particleCount: 80,
            angle: 60,
            spread: 55,
            origin: { x: 0 }
        });
        // Bắn từ bên phải
        confetti({
            particleCount: 80,
            angle: 120,
            spread: 55,
            origin: { x: 1 }
        });
    }

    // Render lời chúc lúc tải trang
    renderWishes();

    // Khởi chạy hiệu ứng hạt ánh sáng rơi
    initParticles();


    // --- 8. Wedding Registry / Hộp Mừng Cưới Modal ---
    const openRegistryBtn = document.getElementById('open-registry-btn');
    const registryModal = document.getElementById('registry-modal');
    const registryCloseBtn = document.getElementById('registry-close-btn');

    openRegistryBtn.addEventListener('click', () => {
        registryModal.classList.add('open');
        registryModal.setAttribute('aria-hidden', 'false');
        body.style.overflow = 'hidden';
    });

    function closeRegistry() {
        registryModal.classList.remove('open');
        registryModal.setAttribute('aria-hidden', 'true');
        body.style.overflow = 'auto';
    }

    registryCloseBtn.addEventListener('click', closeRegistry);
    registryModal.addEventListener('click', (e) => {
        if (e.target === registryModal) {
            closeRegistry();
        }
    });

    // Nhấn ESC đóng modal mừng cưới
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && registryModal.classList.contains('open')) {
            closeRegistry();
        }
    });

    // --- 9. Sparkling Particles Effect (Hiệu ứng hạt ánh sáng rơi lung linh) ---
    function initParticles() {
        const container = document.createElement('div');
        container.className = 'particles-container';
        document.body.appendChild(container);

        const maxParticles = 50;
        let activeParticles = 0;

        function createParticle() {
            if (activeParticles >= maxParticles) return;

            const particle = document.createElement('div');
            particle.className = 'particle';

            const size = Math.random() * 5 + 3; // Kích thước hạt từ 3px đến 8px
            const left = Math.random() * 100; // Vị trí ngang ngẫu nhiên
            const duration = Math.random() * 8 + 6; // Thời gian rơi từ 6s đến 14s
            const opacity = Math.random() * 0.5 + 0.4; // Độ mờ
            const sway = (Math.random() - 0.5) * 100; // Khoảng cách dao động ngang

            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.left = `${left}%`;
            particle.style.animationDuration = `${duration}s`;
            particle.style.setProperty('--p-opacity', opacity);
            particle.style.setProperty('--sway-distance', `${sway}px`);

            container.appendChild(particle);
            activeParticles++;

            // Giải phóng bộ nhớ: xóa phần tử HTML sau khi chạy xong hoạt ảnh
            particle.addEventListener('animationend', () => {
                particle.remove();
                activeParticles--;
            });
        }

        // Sinh các hạt lơ lửng ban đầu trên nhiều cao độ khác nhau để tạo cảm giác tự nhiên ngay khi mở trang
        for (let i = 0; i < 15; i++) {
            const p = document.createElement('div');
            p.className = 'particle';
            const size = Math.random() * 5 + 3;
            const left = Math.random() * 100;
            const top = Math.random() * 100;
            const duration = Math.random() * 8 + 6;
            const opacity = Math.random() * 0.5 + 0.4;
            const sway = (Math.random() - 0.5) * 100;

            p.style.width = `${size}px`;
            p.style.height = `${size}px`;
            p.style.left = `${left}%`;
            p.style.top = `${top}%`;
            p.style.animationDuration = `${duration}s`;
            p.style.setProperty('--p-opacity', opacity);
            p.style.setProperty('--sway-distance', `${sway}px`);

            container.appendChild(p);
            activeParticles++;

            p.addEventListener('animationend', () => {
                p.remove();
                activeParticles--;
            });
        }

        // Cứ mỗi 300ms tạo thêm 1 hạt rơi mới
        setInterval(createParticle, 300);
    }

    // --- 10. Copy Bank Account Numbers Logic (Sao chép nhanh số tài khoản) ---
    const copyButtons = document.querySelectorAll('.copy-btn');
    copyButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetSelector = btn.getAttribute('data-clipboard-target');
            const targetEl = document.querySelector(targetSelector);
            if (!targetEl) return;

            const textToCopy = targetEl.textContent.trim();
            navigator.clipboard.writeText(textToCopy).then(() => {
                const icon = btn.querySelector('i');
                icon.className = 'fa-solid fa-check';
                btn.classList.add('copied');
                btn.setAttribute('title', 'Đã sao chép!');

                setTimeout(() => {
                    icon.className = 'fa-regular fa-copy';
                    btn.classList.remove('copied');
                    btn.setAttribute('title', 'Sao chép');
                }, 2000);
            }).catch(err => {
                console.error('Lỗi khi sao chép:', err);
            });
        });
    });

});
