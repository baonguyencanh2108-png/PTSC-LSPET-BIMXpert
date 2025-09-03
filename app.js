// BIM 5D Management System JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Application data
    const projectData = {
        project: {
            name: "PTSC LSPET",
            fullName: "Long Son Ethanol Production Facility",
            client: "Petrovietnam Technical Services Corporation",
            location: "Vietnam",
            startDate: "2025-01-01",
            endDate: "2025-12-31",
            status: "In Progress",
            progress: 65
        },
        statistics: {
            totalElements: 2847,
            completedElements: 1850,
            budget: {
                total: 125000000,
                spent: 81250000,
                remaining: 43750000
            },
            phases: [
                {name: "Foundation", progress: 100, status: "Completed"},
                {name: "Structure", progress: 85, status: "In Progress"},
                {name: "MEP", progress: 45, status: "In Progress"},
                {name: "Finishing", progress: 10, status: "Planned"}
            ]
        },
        ifcElements: [
            {id: "3SP4eHnDXBwOKkbIzDucEC", type: "Member", name: "HN-A80-AS.1-RB.3", material: "STEEL/DUMMY", weight: 0.0015, status: "Installed"},
            {id: "36vSuCUAv4gOcm1WgbWSTV", type: "Beam", name: "HN-A80-AS.1-RB.5", material: "STEEL/DUMMY", weight: 0.0015, status: "Installed"},
            {id: "2PQqYoET58BOzj3eBASeUk", type: "Plate", name: "HN-A80-AS.2-PL.39", material: "STEEL/S355", weight: 3.78, status: "Fabricated"},
            {id: "0PPq8KyHT7WOF_Jq88e$j0", type: "Beam", name: "HN-A80-AS.2-B.9", material: "STEEL/S355", weight: 15.98, status: "Planned"}
        ],
        timeline: [
            {phase: "Site Preparation", start: "2025-01-01", end: "2025-02-15", progress: 100},
            {phase: "Foundation Work", start: "2025-02-01", end: "2025-04-30", progress: 100},
            {phase: "Steel Structure", start: "2025-03-15", end: "2025-07-31", progress: 85},
            {phase: "MEP Installation", start: "2025-06-01", end: "2025-09-30", progress: 45},
            {phase: "Testing & Commissioning", start: "2025-09-01", end: "2025-11-30", progress: 10}
        ],
        recentActivities: [
            {date: "2025-09-03", activity: "Beam HN-A80-AS.2-B.9 installation completed", type: "progress"},
            {date: "2025-09-02", activity: "IFC model updated with latest revisions", type: "model"},
            {date: "2025-09-01", activity: "Monthly progress review completed", type: "milestone"},
            {date: "2025-08-30", activity: "Material delivery scheduled for next week", type: "logistics"}
        ]
    };

    // DOM Elements
    const sidebar = document.getElementById('sidebar');
    const sidebarToggle = document.getElementById('sidebarToggle');
    const navItems = document.querySelectorAll('.nav-item');
    const views = document.querySelectorAll('.view');
    const uploadBtn = document.getElementById('uploadBtn');
    const fileInput = document.getElementById('fileInput');
    const uploadModal = document.getElementById('uploadModal');
    const modalClose = document.getElementById('modalClose');
    const uploadArea = document.getElementById('uploadArea');
    const themeSelector = document.getElementById('themeSelector');

    // Chart variables
    let progressChart = null;
    let budgetChart = null;

    // Initialize application
    init();

    function init() {
        applySavedTheme();
        setupEventListeners();
        initializeCharts();
        showView('dashboard');
    }

    function setupEventListeners() {
        // Sidebar toggle
        if (sidebarToggle && sidebar) {
            sidebarToggle.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                toggleSidebar();
            });
        }
        
        // Theme Selector
        if (themeSelector) {
            themeSelector.addEventListener('change', handleThemeChange);
        }

        // Navigation
        navItems.forEach(item => {
            item.addEventListener('click', function(e) {
                e.preventDefault();
                const viewName = this.dataset.view;
                switchView(viewName);
            });
        });

        // File upload
        if (uploadBtn) {
            uploadBtn.addEventListener('click', function() {
                showModal();
            });
        }

        if (fileInput) {
            fileInput.addEventListener('change', handleFileSelect);
        }

        // Modal
        if (modalClose) {
            modalClose.addEventListener('click', hideModal);
        }
        
        if (uploadModal) {
            uploadModal.addEventListener('click', function(e) {
                if (e.target === uploadModal) {
                    hideModal();
                }
            });
        }

        // Upload area drag and drop
        if (uploadArea) {
            uploadArea.addEventListener('click', function() {
                if (fileInput) fileInput.click();
            });
            uploadArea.addEventListener('dragover', function(e) {
                e.preventDefault();
                uploadArea.style.borderColor = 'var(--color-bim-primary)';
            });
            uploadArea.addEventListener('dragleave', function(e) {
                e.preventDefault();
                uploadArea.style.borderColor = 'var(--color-bim-border)';
            });
            uploadArea.addEventListener('drop', function(e) {
                e.preventDefault();
                uploadArea.style.borderColor = 'var(--color-bim-border)';
                const files = e.dataTransfer.files;
                if (files.length > 0) {
                    handleFile(files[0]);
                }
            });
        }

        // Timeline slider
        const timelineSlider = document.querySelector('.slider');
        if (timelineSlider) {
            timelineSlider.addEventListener('input', function(e) {
                updateTimelineProgress(e.target.value);
            });
        }

        // Timeline controls
        setupTimelineControls();

        // Export button functionality
        const exportBtn = document.querySelector('.report-actions .btn--primary');
        if (exportBtn) {
            exportBtn.addEventListener('click', exportReport);
        }
    }

    // === CÁC HÀM MỚI ĐỂ XỬ LÝ THEME ===
    // Đã được di chuyển ra đúng vị trí (bên ngoài setupEventListeners)
    function handleThemeChange(e) {
        const selectedTheme = e.target.value;
        document.documentElement.setAttribute('data-color-scheme', selectedTheme);
        localStorage.setItem('theme', selectedTheme); // Lưu lựa chọn
    }

    function applySavedTheme() {
        const savedTheme = localStorage.getItem('theme') || 'dark'; // Mặc định là dark
        document.documentElement.setAttribute('data-color-scheme', savedTheme);
        if (themeSelector) {
            themeSelector.value = savedTheme;
        }
    }
    // ===================================

    function toggleSidebar() {
        if (sidebar) {
            sidebar.classList.toggle('collapsed');
            console.log('Sidebar toggled, collapsed:', sidebar.classList.contains('collapsed'));
        }
    }

    function switchView(viewName) {
        // Update navigation
        navItems.forEach(item => {
            item.classList.remove('active');
        });
        
        const activeNavItem = document.querySelector(`[data-view="${viewName}"]`);
        if (activeNavItem) {
            activeNavItem.classList.add('active');
        }

        // Show view
        showView(viewName);
    }

    function showView(viewName) {
        views.forEach(view => {
            view.classList.remove('active');
        });

        const targetView = document.getElementById(`${viewName}-view`);
        if (targetView) {
            targetView.classList.add('active');
        }

        // Special handling for dashboard view
        if (viewName === 'dashboard') {
            setTimeout(() => {
                if (progressChart) progressChart.destroy();
                if (budgetChart) budgetChart.destroy();
                initializeCharts();
            }, 100);
        }
    }

    function initializeCharts() {
        // Progress Chart
        const progressCtx = document.getElementById('progressChart');
        if (progressCtx) {
            progressChart = new Chart(progressCtx, {
                type: 'doughnut',
                data: {
                    labels: ['Hoàn thành', 'Đang thi công', 'Kế hoạch'],
                    datasets: [{
                        data: [100, 65, 25],
                        backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C'],
                        borderWidth: 0,
                        cutout: '60%'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: {
                                padding: 20,
                                usePointStyle: true,
                                color: '#f8fafc'
                            }
                        }
                    }
                }
            });
        }

        // Budget Chart
        const budgetCtx = document.getElementById('budgetChart');
        if (budgetCtx) {
            budgetChart = new Chart(budgetCtx, {
                type: 'bar',
                data: {
                    labels: ['Đã sử dụng', 'Còn lại'],
                    datasets: [{
                        label: 'Ngân sách (USD)',
                        data: [81250000, 43750000],
                        backgroundColor: ['#5D878F', '#ECEBD5'],
                        borderWidth: 0,
                        borderRadius: 8,
                        borderSkipped: false,
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: false
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: {
                                callback: function(value) {
                                    return '$' + (value / 1000000).toFixed(1) + 'M';
                                },
                                color: '#94a3b8'
                            },
                            grid: {
                                color: 'rgba(255, 255, 255, 0.1)'
                            }
                        },
                        x: {
                            ticks: {
                                color: '#94a3b8'
                            },
                            grid: {
                                display: false
                            }
                        }
                    }
                }
            });
        }
    }

    function showModal() {
        if (uploadModal) {
            uploadModal.classList.remove('hidden');
        }
    }

    function hideModal() {
        if (uploadModal) {
            uploadModal.classList.add('hidden');
            resetFileUpload();
        }
    }

    function handleFileSelect(e) {
        const file = e.target.files[0];
        if (file) {
            handleFile(file);
        }
    }

    function handleFile(file) {
        if (file.name.toLowerCase().endsWith('.ifc')) {
            displayFileInfo(file);
            showSuccessMessage('File IFC đã được tải lên thành công!');
            setTimeout(() => {
                hideModal();
                switchView('viewer');
                updateViewerWithFile(file);
            }, 1500);
        } else {
            showErrorMessage('Vui lòng chọn file IFC hợp lệ (.ifc)');
        }
    }

    function displayFileInfo(file) {
        const fileInfo = document.getElementById('fileInfo');
        const fileName = document.getElementById('fileName');
        const fileSize = document.getElementById('fileSize');

        if (fileName) fileName.textContent = `Tên file: ${file.name}`;
        if (fileSize) fileSize.textContent = `Kích thước: ${(file.size / (1024 * 1024)).toFixed(2)} MB`;

        const uploadAreaEl = document.getElementById('uploadArea');
        if (uploadAreaEl) uploadAreaEl.classList.add('hidden');
        if (fileInfo) fileInfo.classList.remove('hidden');
    }

    function resetFileUpload() {
        const uploadAreaEl = document.getElementById('uploadArea');
        const fileInfo = document.getElementById('fileInfo');
        
        if (uploadAreaEl) uploadAreaEl.classList.remove('hidden');
        if (fileInfo) fileInfo.classList.add('hidden');
        if (fileInput) fileInput.value = '';
    }

    function updateViewerWithFile(file) {
        const viewerPlaceholder = document.querySelector('.viewer-placeholder');
        const propertiesContent = document.querySelector('.properties-content');

        if (viewerPlaceholder) {
            viewerPlaceholder.innerHTML = `
                <i class="fas fa-cube fa-3x" style="color: var(--color-bim-success);"></i>
                <h3>File IFC đã được tải: ${file.name}</h3>
                <p>Mô hình 3D sẽ được hiển thị tại đây</p>
                <div style="margin-top: 20px;">
                    <div style="background: var(--color-secondary); padding: 12px; border-radius: 8px; max-width: 300px;">
                        <p style="margin: 0; font-size: 14px;">Sẵn sàng tích hợp với web-ifc-viewer</p>
                    </div>
                </div>
            `;
        }

        if (propertiesContent) {
            propertiesContent.innerHTML = `
                <h4 style="color: var(--color-text); margin-bottom: 12px;">Thông tin file</h4>
                <p style="margin: 4px 0;"><strong>Tên:</strong> ${file.name}</p>
                <p style="margin: 4px 0;"><strong>Kích thước:</strong> ${(file.size / (1024 * 1024)).toFixed(2)} MB</p>
                <p style="margin: 4px 0;"><strong>Loại:</strong> IFC Model</p>
                <p style="margin: 4px 0;"><strong>Trạng thái:</strong> Đã tải thành công</p>
            `;
        }
    }

    function setupTimelineControls() {
        const playBtn = document.querySelector('.timeline-controls .btn--primary');
        const pauseBtn = document.querySelector('.timeline-controls .btn--outline');
        
        if (playBtn) {
            playBtn.addEventListener('click', function() {
                startTimelineAnimation();
                this.disabled = true;
                if (pauseBtn) pauseBtn.disabled = false;
            });
        }

        if (pauseBtn) {
            pauseBtn.addEventListener('click', function() {
                pauseTimelineAnimation();
                this.disabled = true;
                if (playBtn) playBtn.disabled = false;
            });
        }
    }

    let timelineAnimation = null;

    function startTimelineAnimation() {
        const slider = document.querySelector('.slider');
        if (!slider) return;

        let currentValue = parseInt(slider.value);
        timelineAnimation = setInterval(() => {
            currentValue += 1;
            if (currentValue > 100) {
                currentValue = 0;
            }
            slider.value = currentValue;
            updateTimelineProgress(currentValue);
        }, 200);

        showSuccessMessage('Bắt đầu mô phỏng timeline thi công');
    }

    function pauseTimelineAnimation() {
        if (timelineAnimation) {
            clearInterval(timelineAnimation);
            timelineAnimation = null;
        }
        showInfoMessage('Tạm dừng mô phỏng timeline');
    }

    function updateTimelineProgress(value) {
        // Update progress visualization based on timeline value
        const phases = document.querySelectorAll('.phase-card');
        phases.forEach((phase, index) => {
            const progressFill = phase.querySelector('.progress-fill');
            const progressText = phase.querySelector('.progress-text');
            
            if (progressFill && progressText) {
                let phaseProgress = Math.max(0, Math.min(100, value - (index * 25)));
                progressFill.style.width = phaseProgress + '%';
                progressText.textContent = Math.round(phaseProgress) + '%';
                
                // Update phase status
                const phaseCard = progressFill.closest('.phase-card');
                if (phaseProgress === 100) {
                    phaseCard.className = 'phase-card completed';
                } else if (phaseProgress > 0) {
                    phaseCard.className = 'phase-card in-progress';
                } else {
                    phaseCard.className = 'phase-card planned';
                }
            }
        });
    }

    function showSuccessMessage(message) {
        showNotification(message, 'success');
    }

    function showErrorMessage(message) {
        showNotification(message, 'error');
    }

    function showInfoMessage(message) {
        showNotification(message, 'info');
    }

    function showNotification(message, type) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification--${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas ${getNotificationIcon(type)}"></i>
                <span>${message}</span>
            </div>
        `;

        // Style the notification
        notification.style.cssText = `
            position: fixed;
            top: 90px;
            right: 20px;
            background: var(--color-surface);
            border: 1px solid var(--color-card-border);
            border-radius: var(--radius-base);
            padding: 16px;
            box-shadow: var(--shadow-lg);
            z-index: 3000;
            min-width: 300px;
            max-width: 400px;
            transform: translateX(100%);
            transition: transform 0.3s ease;
        `;

        // Add type-specific styling
        const colors = {
            success: 'var(--color-bim-success)',
            error: 'var(--color-bim-danger)',
            info: 'var(--color-bim-primary)',
            warning: 'var(--color-bim-warning)'
        };

        notification.style.borderLeftColor = colors[type];
        notification.style.borderLeftWidth = '4px';

        // Add to DOM
        document.body.appendChild(notification);

        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);

        // Remove after delay
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    function getNotificationIcon(type) {
        const icons = {
            success: 'fa-check-circle',
            error: 'fa-exclamation-circle',
            info: 'fa-info-circle',
            warning: 'fa-exclamation-triangle'
        };
        return icons[type] || 'fa-info-circle';
    }

    // Export functionality for reports
    function exportReport() {
        const csvContent = generateCSVReport();
        downloadCSV(csvContent, 'ptsc-lspet-report.csv');
        showSuccessMessage('Báo cáo đã được xuất thành công!');
    }

    function generateCSVReport() {
        let csv = 'ID,Loại,Tên,Vật liệu,Khối lượng,Trạng thái\n';
        
        projectData.ifcElements.forEach(element => {
            csv += `${element.id},${element.type},${element.name},${element.material},${element.weight},${element.status}\n`;
        });

        return csv;
    }

    function downloadCSV(content, filename) {
        const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        if (link.download !== undefined) {
            const url = URL.createObjectURL(blob);
            link.setAttribute('href', url);
            link.setAttribute('download', filename);
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    }

    // Mobile responsiveness
    function handleMobileNavigation() {
        if (window.innerWidth <= 768) {
            // On mobile, clicking navigation should close sidebar
            navItems.forEach(item => {
                item.addEventListener('click', function() {
                    if (sidebar && sidebar.classList.contains('active')) {
                        sidebar.classList.remove('active');
                    }
                });
            });

            // Mobile sidebar toggle
            if (sidebarToggle && sidebar) {
                sidebarToggle.addEventListener('click', function(e) {
                    e.preventDefault();
                    sidebar.classList.toggle('active');
                });
            }
        }
    }

    // Initialize mobile navigation
    handleMobileNavigation();

    // Update on resize
    window.addEventListener('resize', handleMobileNavigation);

    // Smooth scrolling for internal links
    document.addEventListener('click', function(e) {
        const link = e.target.closest('a[href^="#"]');
        if (link) {
            e.preventDefault();
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        if (e.ctrlKey || e.metaKey) {
            switch(e.key) {
                case '1':
                    e.preventDefault();
                    switchView('dashboard');
                    break;
                case '2':
                    e.preventDefault();
                    switchView('viewer');
                    break;
                case '3':
                    e.preventDefault();
                    switchView('timeline');
                    break;
                case '4':
                    e.preventDefault();
                    switchView('reports');
                    break;
            }
        }
        
        // Escape key to close modal
        if (e.key === 'Escape' && uploadModal && !uploadModal.classList.contains('hidden')) {
            hideModal();
        }
    });

    // Initialize tooltips
    function initializeTooltips() {
        const tooltipElements = document.querySelectorAll('[data-tooltip]');
        
        tooltipElements.forEach(element => {
            element.addEventListener('mouseenter', function() {
                showTooltip(this, this.dataset.tooltip);
            });
            
            element.addEventListener('mouseleave', function() {
                hideTooltip();
            });
        });
    }

    function showTooltip(element, text) {
        const tooltip = document.createElement('div');
        tooltip.className = 'tooltip';
        tooltip.textContent = text;
        tooltip.style.cssText = `
            position: absolute;
            background: var(--color-surface);
            color: var(--color-text);
            padding: 8px 12px;
            border-radius: var(--radius-base);
            font-size: var(--font-size-sm);
            border: 1px solid var(--color-card-border);
            box-shadow: var(--shadow-md);
            z-index: 4000;
            white-space: nowrap;
            pointer-events: none;
        `;

        document.body.appendChild(tooltip);

        const rect = element.getBoundingClientRect();
        tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
        tooltip.style.top = rect.top - tooltip.offsetHeight - 8 + 'px';
    }

    function hideTooltip() {
        const tooltip = document.querySelector('.tooltip');
        if (tooltip) {
            tooltip.remove();
        }
    }

    // Initialize tooltips
    initializeTooltips();

    // Console welcome message
    console.log(`
    🏗️ PTSC LSPET - BIM 5D Management System
    ================================================
    Chào mừng đến với hệ thống quản lý BIM 5D!
    
    Phím tắt:
    - Ctrl/Cmd + 1: Dashboard
    - Ctrl/Cmd + 2: 3D Viewer  
    - Ctrl/Cmd + 3: Timeline
    - Ctrl/Cmd + 4: Reports
    - ESC: Đóng modal
    
    Phát triển bởi: PTSC Development Team
    Version: 1.0.0
    ================================================
    `);
});