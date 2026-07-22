// Cuộn mượt xuống phần nội dung
function scrollToContent(elementId = 'main-content') {
    document.getElementById(elementId).scrollIntoView({ behavior: 'smooth' });
}

// Logic ẩn/hiện mục Chi tiết
function toggleDetails(id) {
    const details = document.getElementById(id);
    const btn = details.previousElementSibling.querySelector('.toggle-btn') || details.previousElementSibling.nextElementSibling?.querySelector('.toggle-btn') || event.currentTarget;
    
    if (details.classList.contains('open')) {
        details.classList.remove('open');
        btn.classList.remove('active');
        btn.innerHTML = 'Chi Tiết <i class="fa-solid fa-chevron-down"></i>';
        
        // Custom text for Báo giá
        if(id === 'details-5') {
            btn.innerHTML = 'Chi Tiết Báo Giá <i class="fa-solid fa-chevron-down"></i>';
        }
    } else {
        details.classList.add('open');
        btn.classList.add('active');
        btn.innerHTML = 'Thu Gọn <i class="fa-solid fa-chevron-up"></i>';
    }
}

// Hiệu ứng cuộn trang (Scroll Animation)
document.addEventListener('DOMContentLoaded', () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1
    });

    const elements = document.querySelectorAll('.slide-in');
    elements.forEach(el => observer.observe(el));
});
