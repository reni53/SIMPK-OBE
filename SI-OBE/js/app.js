// Inisialisasi Lucide Icons
lucide.createIcons();

// Konfigurasi Global Chart.js untuk menyamai tema SaaS
Chart.defaults.font.family = "'Inter', sans-serif";
Chart.defaults.color = '#64748B';
Chart.defaults.scale.grid.color = '#E2E8F0';

document.addEventListener("DOMContentLoaded", function() {
    
    // 0. MODAL LOGIC (Global)
    const modalTriggers = document.querySelectorAll('[data-modal-target]');
    const modalCloses = document.querySelectorAll('[data-modal-close]');

    modalTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const targetId = trigger.getAttribute('data-modal-target');
            const targetModal = document.getElementById(targetId);
            if (targetModal) targetModal.classList.add('show');
        });
    });

    modalCloses.forEach(closeBtn => {
        closeBtn.addEventListener('click', () => {
            const modal = closeBtn.closest('.modal-backdrop');
            if (modal) modal.classList.remove('show');
        });
    });

    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal-backdrop')) {
            e.target.classList.remove('show');
        }
    });

    // 1. RADAR CHART: Sebaran Ketercapaian CPL
    const radarEl = document.getElementById('cplRadarChart');
    if (radarEl) {
    const ctxRadar = document.getElementById('cplRadarChart').getContext('2d');
    const cplRadarChart = new Chart(ctxRadar, {
        type: 'radar',
        data: {
            labels: ['CPL01', 'CPL02', 'CPL03', 'CPL04', 'CPL05', 'CPL06', 'CPL07', 'CPL08', 'CPL09', 'CPL10', 'CPL11', 'CPL12', 'CPL13', 'CPL14'],
            datasets: [{
                label: 'Target Kurikulum (70%)',
                data: [70, 70, 70, 70, 70, 70, 70, 70, 70, 70, 70, 70, 70, 70],
                backgroundColor: 'rgba(100, 116, 139, 0.1)',
                borderColor: '#64748B',
                borderWidth: 1,
                borderDash: [5, 5],
                pointRadius: 0
            },
            {
                label: 'Capaian Saat Ini',
                data: [88, 75, 82, 58, 90, 79, 85, 74, 81, 92, 86, 80, 83, 87],
                backgroundColor: 'rgba(37, 99, 235, 0.2)', // Primary color with opacity
                borderColor: '#2563EB',
                borderWidth: 2,
                pointBackgroundColor: '#2563EB',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: '#2563EB'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    angleLines: { color: '#E2E8F0' },
                    grid: { color: '#E2E8F0' },
                    pointLabels: {
                        font: { size: 12, weight: '600' }
                    },
                    ticks: {
                        min: 0,
                        max: 100,
                        stepSize: 20,
                        display: false // Sembunyikan angka di tengah agar lebih clean
                    }
                }
            },
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { usePointStyle: true, boxWidth: 8 }
                }
            }
        }
    });
    }

    // 2. BAR CHART: Trend Ketercapaian per Semester
    const barEl = document.getElementById('trendBarChart');
    if (barEl) {
    const ctxBar = document.getElementById('trendBarChart').getContext('2d');
    const trendBarChart = new Chart(ctxBar, {
        type: 'bar',
        data: {
            labels: ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4', 'Semester 5', 'Semester 6', 'Semester 7', 'Semester 8'],
            datasets: [{
                label: 'Rata-rata Capaian (%)',
                data: [85, 82, 78, 80, 75, 79, 84, 88],
                backgroundColor: '#2563EB',
                borderRadius: 4, // Rounded corners for modern look
                barThickness: 24
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    border: { display: false }
                },
                x: {
                    grid: { display: false },
                    border: { display: false }
                }
            },
            plugins: {
                legend: { display: false }, // Sembunyikan legend karena hanya 1 dataset
                tooltip: {
                    backgroundColor: '#0F172A',
                    padding: 12,
                    titleFont: { size: 13 },
                    bodyFont: { size: 13 },
                    cornerRadius: 8
                }
            }
        }
    });
    }
});
