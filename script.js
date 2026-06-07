document.addEventListener('DOMContentLoaded', () => {
    const screen1 = document.getElementById('screen-1');
    const screen2 = document.getElementById('screen-2');
    const screen3 = document.getElementById('screen-3');
    const screenNo = document.getElementById('screen-no');

    // Nút bắt đầu ở trang 1
    document.getElementById('startBtn').addEventListener('click', () => {
        screen1.classList.replace('active', 'hidden');
        screen2.classList.replace('hidden', 'active');
    });

    // Nút "Không" -> Hiện trang Cúc
    document.getElementById('noBtn').addEventListener('click', () => {
        screen2.classList.replace('active', 'hidden');
        screenNo.classList.replace('hidden', 'active');
    });

    // Nút quay lại từ trang Cúc
    document.getElementById('backBtn').addEventListener('click', () => {
        screenNo.classList.replace('active', 'hidden');
        screen2.classList.replace('hidden', 'active');
    });

    // Nút "Phải" -> Chuyển sang trang sinh nhật
    document.getElementById('yesBtn').addEventListener('click', () => {
        screen2.classList.replace('active', 'hidden');
        screen3.classList.replace('hidden', 'active');
        
        // Mở khóa cuộn trang
        document.body.style.overflow = 'auto';

        // Khởi chạy hiệu ứng pháo hoa nền
        startFireworks();
    });

    function startFireworks() {
        const container = document.getElementById('fireworks-container');
        const fireworks = new Fireworks.default(container, {
            autoresize: true,
            opacity: 0.5,
            acceleration: 1.05,
            friction: 0.97,
            gravity: 1.5,
            particles: 150,
            traceLength: 3,
            traceSpeed: 10,
            explosion: 7,
            intensity: 30,
            flicker: 50,
            hue: { min: 0, max: 360 },
            delay: { min: 30, max: 60 },
        });
        fireworks.start();
    }
});