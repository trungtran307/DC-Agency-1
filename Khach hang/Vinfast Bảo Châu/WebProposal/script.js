document.addEventListener('DOMContentLoaded', () => {
    
    // Intersection Observer for Scroll Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show-animate');
                // Optional: unobserve after animating in
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const hiddenElements = document.querySelectorAll('.hidden-animate');
    hiddenElements.forEach((el) => observer.observe(el));

    // Modal Logic for Action Plan Details
    const modal = document.getElementById('plan-modal');
    const btnDetails = document.getElementById('btn-details-plan');
    const closeBtn = document.querySelector('.close-modal');

    if (btnDetails) {
        btnDetails.addEventListener('click', () => {
            modal.style.display = "block";
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.style.display = "none";
        });
    }

    window.addEventListener('click', (event) => {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    });

    // Custom Cursor Glow Effect
    const cursorGlow = document.querySelector('.cursor-glow');
    
    // Pricing Modal Logic
    const pricingModal = document.getElementById('pricing-modal');
    const pricingCloseBtn = document.querySelector('.pricing-close');
    const btnSelectPackages = document.querySelectorAll('.btn-select-package');
    const pricingTable = document.getElementById('pricing-modal-table');
    const pricingTitle = document.getElementById('pricing-modal-title');

    const pricingData = {
        '1': {
            title: 'GÓI CƠ BẢN',
            total: '29.998.000 VNĐ',
            items: [
                { name: 'Quản trị Fanpage (Gói 1)', price: '6.499.000', note: '15 bài viết thiết kế độc quyền.' },
                { name: 'Sản xuất Video Short (Gói 1)', price: '12.499.000', note: '15 video quay dựng cơ bản.' },
                { name: 'Ngân sách Ads trực tiếp', price: '10.000.000', note: 'Chạy ads tương tác, nhận diện cơ bản.' },
                { name: 'Phí quản lý quảng cáo', price: '1.000.000', note: 'Tối ưu chiến dịch hàng ngày.' }
            ]
        },
        '2': {
            title: 'GÓI TIÊU CHUẨN',
            total: '38.498.000 VNĐ',
            items: [
                { name: 'Quản trị Fanpage (Gói 2)', price: '9.499.000', note: '30 bài viết thiết kế, phủ sóng liên tục.' },
                { name: 'Sản xuất Video Short (Gói 1)', price: '12.499.000', note: '15 video quay dựng cơ bản.' },
                { name: 'Ngân sách Ads trực tiếp', price: '15.000.000', note: 'Đẩy mạnh Drive-to-store thu hút khách.' },
                { name: 'Phí quản lý quảng cáo', price: '1.500.000', note: 'Tối ưu A/B testing chuyên sâu.' }
            ]
        },
        '3': {
            title: 'GÓI TĂNG TRƯỞNG',
            total: '52.897.000 VNĐ',
            items: [
                { name: 'Quản trị Fanpage (Gói 2)', price: '9.499.000', note: '30 bài viết thiết kế.' },
                { name: 'Sản xuất Video (Gói Cao Cấp)', price: '20.099.000', note: 'Video Cinematic, diễn viên, kịch bản sâu.' },
                { name: 'Quản trị Kênh TikTok', price: '3.499.000', note: 'Xây dựng kênh TikTok chuẩn SEO.' },
                { name: 'Ngân sách Ads trực tiếp', price: '18.000.000', note: 'Chiếm lĩnh thị trường, hớt váng toàn diện.' },
                { name: 'Phí quản lý quảng cáo', price: '1.800.000', note: 'Tối ưu sâu, báo cáo real-time.' }
            ]
        }
    };

    btnSelectPackages.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const pkgId = e.target.getAttribute('data-package');
            const data = pricingData[pkgId];
            
            pricingTitle.innerText = `Chi Tiết Báo Giá - ${data.title}`;
            
            let html = `
                <thead>
                    <tr>
                        <th>Hạng mục Dịch vụ</th>
                        <th>Thành tiền (VNĐ)</th>
                        <th>Ghi chú</th>
                    </tr>
                </thead>
                <tbody>
            `;
            
            data.items.forEach(item => {
                html += `
                    <tr>
                        <td>${item.name}</td>
                        <td class="highlight">${item.price}</td>
                        <td>${item.note}</td>
                    </tr>
                `;
            });
            
            html += `
                    <tr class="table-total">
                        <td>TỔNG CỘNG DUY TRÌ HÀNG THÁNG</td>
                        <td colspan="2" class="highlight neon-text">${data.total}</td>
                    </tr>
                </tbody>
            `;
            
            pricingTable.innerHTML = html;
            pricingModal.style.display = "block";
        });
    });

    if (pricingCloseBtn) {
        pricingCloseBtn.addEventListener('click', () => {
            pricingModal.style.display = "none";
        });
    }

    window.addEventListener('click', (event) => {
        if (event.target == pricingModal) {
            pricingModal.style.display = "none";
        }
    });

    // Only enable custom cursor effect on non-touch devices
    if(window.matchMedia("(pointer: fine)").matches) {
        document.addEventListener('mousemove', (e) => {
            // Use requestAnimationFrame for smoother performance
            requestAnimationFrame(() => {
                cursorGlow.style.left = e.clientX + 'px';
                cursorGlow.style.top = e.clientY + 'px';
            });
        });

        // Interactive states for cursor
        const interactives = document.querySelectorAll('a, button, .glass-card, .split-image, .time-step');
        interactives.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorGlow.style.width = '150px';
                cursorGlow.style.height = '150px';
                cursorGlow.style.background = 'radial-gradient(circle, rgba(0, 255, 136, 0.25) 0%, transparent 60%)';
            });
            
            el.addEventListener('mouseleave', () => {
                cursorGlow.style.width = '300px';
                cursorGlow.style.height = '300px';
                cursorGlow.style.background = 'radial-gradient(circle, rgba(0, 210, 255, 0.15) 0%, transparent 60%)';
            });
        });
    } else {
        cursorGlow.style.display = 'none';
    }
});
