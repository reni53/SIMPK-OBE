class AppSidebar extends HTMLElement {
    connectedCallback() {
        // Mendeteksi halaman saat ini untuk memberikan class 'active' otomatis
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        
        this.innerHTML = `
        <aside class="sidebar">
            <div class="sidebar-header">
                <div class="logo-box">
                    <i data-lucide="graduation-cap" class="text-primary"></i>
                </div>
                <h2>SIMPK OBE</h2>
            </div>
            
            <div class="sidebar-menu">
                <span class="menu-label">Menu Utama</span>
                <a href="index.html" class="menu-item ${currentPage === 'index.html' || currentPage === '' ? 'active' : ''}">
                    <i data-lucide="layout-dashboard"></i>
                    <span>Dashboard Utama</span>
                </a>

                <span class="menu-label">Kurikulum & Mapping</span>
                <a href="data-pl.html" class="menu-item ${currentPage === 'data-pl.html' ? 'active' : ''}">
                    <i data-lucide="users"></i>
                    <span>Data Profil Lulusan (PL)</span>
                </a>
                <a href="data-cpl-sndikti.html" class="menu-item ${currentPage === 'data-cpl-sndikti.html' ? 'active' : ''}">
                    <i data-lucide="book-check"></i>
                    <span>Data CPL SN-DIKTI</span>
                </a>
                <a href="data-cpl.html" class="menu-item ${currentPage === 'data-cpl.html' ? 'active' : ''}">
                    <i data-lucide="target"></i>
                    <span>Data CPL Prodi</span>
                </a>
                <a href="matriks-cpl-sndikti.html" class="menu-item ${currentPage === 'matriks-cpl-sndikti.html' ? 'active' : ''}">
                    <i data-lucide="git-merge"></i>
                    <span>CPL SN-DIKTI - CPL Prodi</span>
                </a>
                <a href="matriks-pl-cpl.html" class="menu-item ${currentPage === 'matriks-pl-cpl.html' ? 'active' : ''}">
                    <i data-lucide="arrow-right-left"></i>
                    <span>Pemetaan CPL - PL</span>
                </a>
                <a href="data-bk.html" class="menu-item ${currentPage === 'data-bk.html' ? 'active' : ''}">
                    <i data-lucide="layers"></i>
                    <span>Data Bahan Kajian</span>
                </a>
                <a href="matriks-cpl-bk.html" class="menu-item ${currentPage === 'matriks-cpl-bk.html' ? 'active' : ''}">
                    <i data-lucide="network"></i>
                    <span>Pemetaan CPL - BK</span>
                </a>
                <a href="matriks-bk-mk.html" class="menu-item ${currentPage === 'matriks-bk-mk.html' ? 'active' : ''}">
                    <i data-lucide="grid"></i>
                    <span>Pemetaan BK - MK</span>
                </a>
                <a href="matriks-cpl-mk.html" class="menu-item ${currentPage === 'matriks-cpl-mk.html' ? 'active' : ''}">
                    <i data-lucide="layout-grid"></i>
                    <span>Pemetaan CPL - MK</span>
                </a>
                <a href="matriks-cpl-bk-mk.html" class="menu-item ${currentPage === 'matriks-cpl-bk-mk.html' ? 'active' : ''}">
                    <i data-lucide="boxes"></i>
                    <span>Pemetaan CPL - BK - MK</span>
                </a>
                <a href="susunan-mk.html" class="menu-item ${currentPage === 'susunan-mk.html' ? 'active' : ''}">
                    <i data-lucide="book-open"></i>
                    <span>Susunan Mata Kuliah</span>
                </a>
                <a href="organisasi-mk.html" class="menu-item ${currentPage === 'organisasi-mk.html' ? 'active' : ''}">
                    <i data-lucide="layout"></i>
                    <span>Organisasi MK</span>
                </a>
                <a href="peta-pemenuhan-cpl.html" class="menu-item ${currentPage === 'peta-pemenuhan-cpl.html' ? 'active' : ''}">
                    <i data-lucide="map"></i>
                    <span>Peta Pemenuhan CPL</span>
                </a>
                <a href="peta-cpl-cpmk-mk.html" class="menu-item ${currentPage === 'peta-cpl-cpmk-mk.html' ? 'active' : ''}">
                    <i data-lucide="git-branch"></i>
                    <span>Peta CPL - CPMK - MK</span>
                </a>

                <span class="menu-label">RPS & Pembelajaran</span>
                <a href="data-rps.html" class="menu-item ${currentPage === 'data-rps.html' ? 'active' : ''}">
                    <i data-lucide="file-text"></i>
                    <span>Data RPS</span>
                </a>

                <span class="menu-label">User & Pengaturan</span>
                <a href="user-management.html" class="menu-item ${currentPage === 'user-management.html' ? 'active' : ''}">
                    <i data-lucide="users-2"></i>
                    <span>User Management</span>
                </a>
                <a href="role-permission.html" class="menu-item ${currentPage === 'role-permission.html' ? 'active' : ''}">
                    <i data-lucide="shield-check"></i>
                    <span>Role & Permission</span>
                </a>
                <a href="pengaturan-sistem.html" class="menu-item ${currentPage === 'pengaturan-sistem.html' ? 'active' : ''}">
                    <i data-lucide="settings"></i>
                    <span>Pengaturan Sistem</span>
                </a>
            </div>
        </aside>
        `;
        
        // Mencegah sidebar reset scroll ke atas (geser) saat pindah halaman
        setTimeout(() => {
            const sidebarEl = this.querySelector('.sidebar');
            if (sidebarEl) {
                const savedScroll = sessionStorage.getItem('sidebarScroll');
                if (savedScroll) {
                    sidebarEl.scrollTop = parseInt(savedScroll, 10);
                }
                sidebarEl.addEventListener('scroll', () => {
                    sessionStorage.setItem('sidebarScroll', sidebarEl.scrollTop);
                });
            }
        }, 0);
    }
}
customElements.define('app-sidebar', AppSidebar);

class AppNavbar extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
        <header class="top-navbar">
            <div class="search-bar">
                <i data-lucide="search" class="text-muted"></i>
                <input type="text" placeholder="Cari data CPL, Mata Kuliah, RPS...">
            </div>
            <div class="user-profile">
                <button class="icon-btn">
                    <i data-lucide="bell"></i>
                    <span class="badge">3</span>
                </button>
                <div class="avatar">
                    <img src="https://ui-avatars.com/api/?name=Admin+Kampus&background=2563EB&color=fff" alt="User">
                </div>
                <div class="user-info">
                    <strong>Admin Prodi</strong>
                    <span>Teknik Informatika</span>
                </div>
                <a href="login.html" class="icon-btn text-danger" style="margin-left: 16px; border-left: 1px solid var(--border); padding-left: 16px; border-radius: 0;" title="Keluar Sistem">
                    <i data-lucide="log-out"></i>
                </a>
            </div>
        </header>
        `;
    }
}
customElements.define('app-navbar', AppNavbar);