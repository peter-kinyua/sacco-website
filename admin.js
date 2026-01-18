// Admin Dashboard JavaScript with Enhanced Security
document.addEventListener('DOMContentLoaded', function() {
    // Enhanced authentication check
    console.log('🔍 Checking authentication...');
    console.log('adminLoggedIn:', sessionStorage.getItem('adminLoggedIn'));
    console.log('isSessionValid:', SecurityUtils.isSessionValid());
    
    if (!sessionStorage.getItem('adminLoggedIn') || !SecurityUtils.isSessionValid()) {
        console.log('❌ Authentication failed - redirecting to login');
        SecurityUtils.destroySession();
        window.location.href = 'admin-secure.html';
        return;
    }
    
    console.log('✅ Authentication successful - loading dashboard');
    
    // Update activity on any interaction
    let activityTimeout;
    function resetActivityTimer() {
        SecurityUtils.updateActivity();
        clearTimeout(activityTimeout);
        
        // Show warning 2 minutes before timeout
        activityTimeout = setTimeout(showTimeoutWarning, 13 * 60 * 1000);
    }
    
    function showTimeoutWarning() {
        const warning = document.createElement('div');
        warning.className = 'timeout-warning';
        warning.innerHTML = `
            <div class="warning-content">
                <i class="fas fa-exclamation-triangle"></i>
                <p>Your session will expire in 2 minutes due to inactivity.</p>
                <button onclick="this.parentElement.parentElement.remove(); resetActivityTimer();">Stay Logged In</button>
            </div>
        `;
        document.body.appendChild(warning);
        
        // Auto logout after 2 more minutes
        setTimeout(() => {
            alert('Session expired due to inactivity');
            document.getElementById('logoutBtn').click();
        }, 2 * 60 * 1000);
    }
    
    // Track user activity
    ['click', 'keypress', 'scroll', 'mousemove'].forEach(event => {
        document.addEventListener(event, resetActivityTimer, { passive: true });
    });
    
    resetActivityTimer();
    
    // Set username
    const adminUsername = sessionStorage.getItem('adminUsername') || 'Administrator';
    document.getElementById('adminUsername').textContent = adminUsername;
    document.getElementById('adminUsername').textContent = adminUsername;
    
    // Initialize data structures with encrypted storage
    const data = {
        team: {
            board: SecurityUtils.secureGetItem('boardMembers') || [
                { id: 1, name: 'John Kamau', position: 'Chairman', image: 'https://ui-avatars.com/api/?name=John+Kamau&background=0284c7&color=fff' },
                { id: 2, name: 'Mary Wanjiku', position: 'Vice Chairperson', image: 'https://ui-avatars.com/api/?name=Mary+Wanjiku&background=0284c7&color=fff' },
                { id: 3, name: 'David Ochieng', position: 'Treasurer', image: 'https://ui-avatars.com/api/?name=David+Ochieng&background=0284c7&color=fff' }
            ],
            staff: SecurityUtils.secureGetItem('staffMembers') || [
                { id: 1, name: 'Sarah Njeri', position: 'General Manager', image: 'https://ui-avatars.com/api/?name=Sarah+Njeri&background=f97316&color=fff' },
                { id: 2, name: 'Peter Mwangi', position: 'Finance Manager', image: 'https://ui-avatars.com/api/?name=Peter+Mwangi&background=f97316&color=fff' },
                { id: 3, name: 'Grace Achieng', position: 'Customer Service Manager', image: 'https://ui-avatars.com/api/?name=Grace+Achieng&background=f97316&color=fff' }
            ]
        },
        services: SecurityUtils.secureGetItem('services') || [
            { id: 1, icon: 'fas fa-piggy-bank', title: 'Savings Accounts', description: 'Build your future with our flexible savings plans. Earn competitive dividends and enjoy easy access to your funds.', features: ['Regular Savings Account', 'Fixed Deposit Account', 'Youth Savings Account', 'Emergency Fund Account'] },
            { id: 2, icon: 'fas fa-file-invoice-dollar', title: 'Loan Products', description: 'Affordable loans with flexible repayment terms to meet your personal and business needs.', features: ['Emergency Loans', 'Development Loans', 'School Fees Loans', 'Business Loans'] },
            { id: 3, icon: 'fas fa-money-check-alt', title: 'Standing Orders', description: 'Automatic monthly contributions from your salary or bank account for convenient savings.', features: ['Salary Check-off', 'Bank Standing Orders', 'Mobile Money Integration', 'Automated Transfers'] },
            { id: 4, icon: 'fas fa-graduation-cap', title: 'Financial Education', description: 'Empowering members with knowledge for better financial decisions and wealth creation.', features: ['Budget Planning Workshops', 'Investment Seminars', 'Business Training', 'Youth Programs'] }
        ],
        downloads: SecurityUtils.secureGetItem('downloads') || [
            { id: 1, title: 'Loan Application Form', icon: 'fa-file-invoice', fileUrl: '#' },
            { id: 2, title: 'Member Application Form', icon: 'fa-file-contract', fileUrl: '#' },
            { id: 3, title: 'Mobile Banking Registration', icon: 'fa-mobile-alt', fileUrl: '#' },
            { id: 4, title: 'Financial Statements', icon: 'fa-chart-line', fileUrl: '#' }
        ],
        branches: SecurityUtils.secureGetItem('branches') || [
            { id: 1, name: 'Nanyuki Branch', address: 'Kenyatta Avenue, Nanyuki Town', phone: '+254 712 345 678', email: 'nanyuki@ngaoyetu.com' },
            { id: 2, name: 'Karatina Branch', address: 'Market Street, Karatina Town', phone: '+254 723 456 789', email: 'karatina@ngaoyetu.com' }
        ],
        news: SecurityUtils.secureGetItem('news') || [
            { id: 1, title: 'New Loan Products Launched', date: '2026-01-15', excerpt: 'We are excited to announce new flexible loan products for our members.' },
            { id: 2, title: 'AGM Notice', date: '2026-01-10', excerpt: 'Annual General Meeting scheduled for February 2026. All members invited.' },
            { id: 3, title: 'Mobile Banking Update', date: '2026-01-05', excerpt: 'Our mobile banking app has been updated with new features.' }
        ],
        testimonials: SecurityUtils.secureGetItem('testimonials') || [
            { id: 1, name: 'Jane Muthoni', role: 'Business Owner', content: 'Ngao Yetu Sacco has been instrumental in growing my business. Their loan terms are very favorable.', rating: 5, image: 'https://ui-avatars.com/api/?name=Jane+Muthoni&background=0284c7&color=fff' },
            { id: 2, name: 'James Kipchoge', role: 'Teacher', content: 'The savings plan helped me build my dream home. Excellent customer service!', rating: 5, image: 'https://ui-avatars.com/api/?name=James+Kipchoge&background=0284c7&color=fff' },
            { id: 3, name: 'Lucy Wambui', role: 'Entrepreneur', content: 'Best financial cooperative in the region. Highly recommended!', rating: 5, image: 'https://ui-avatars.com/api/?name=Lucy+Wambui&background=0284c7&color=fff' }
        ],
        faq: SecurityUtils.secureGetItem('faq') || [
            { id: 1, question: 'How do I become a member?', answer: 'You can become a member by filling out our membership form and meeting the minimum share capital requirement.' },
            { id: 2, question: 'What types of loans are available?', answer: 'We offer personal loans, business loans, emergency loans, and school fees loans.' },
            { id: 3, question: 'What is the interest rate on loans?', answer: 'Our interest rates are competitive and vary depending on the loan type. Contact us for specific rates.' }
        ]
    };
    
    // Save data to localStorage with encryption
    function saveData() {
        SecurityUtils.secureSetItem('boardMembers', data.team.board);
        SecurityUtils.secureSetItem('staffMembers', data.team.staff);
        SecurityUtils.secureSetItem('services', data.services);
        SecurityUtils.secureSetItem('downloads', data.downloads);
        SecurityUtils.secureSetItem('branches', data.branches);
        SecurityUtils.secureSetItem('news', data.news);
        SecurityUtils.secureSetItem('testimonials', data.testimonials);
        SecurityUtils.secureSetItem('faq', data.faq);
        updateDashboardCounts();
    }
    
    // Update dashboard counts
    function updateDashboardCounts() {
        document.getElementById('teamCount').textContent = data.team.board.length + data.team.staff.length;
        document.getElementById('downloadCount').textContent = data.downloads.length;
        document.getElementById('branchCount').textContent = data.branches.length;
        document.getElementById('newsCount').textContent = data.news.length;
    }
    
    // Navigation
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.admin-section');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.dataset.section;
            
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            sections.forEach(s => s.classList.remove('active'));
            document.getElementById(`${section}-section`).classList.add('active');
            
            const titles = {
                dashboard: 'Dashboard',
                team: 'Team Management',
                services: 'Services Management',
                downloads: 'Forms & Downloads',
                branches: 'Branches',
                news: 'News & Updates',
                testimonials: 'Testimonials',
                faq: 'FAQ'
            };
            document.getElementById('sectionTitle').textContent = titles[section];
        });
    });
    
    // Tabs
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const tab = this.dataset.tab;
            const parent = this.closest('section');
            
            parent.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            parent.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            parent.querySelector(`#${tab}-tab`).classList.add('active');
        });
    });
    
    // Logout with session cleanup
    document.getElementById('logoutBtn').addEventListener('click', function() {
        SecurityUtils.destroySession();
        sessionStorage.removeItem('adminLoggedIn');
        sessionStorage.removeItem('adminUsername');
        window.location.href = 'admin.html';
    });
    
    // Modal functions
    const modal = document.getElementById('adminModal');
    const modalClose = document.querySelector('.modal-close');
    
    function openModal(title, formHTML) {
        document.getElementById('modalTitle').textContent = title;
        document.getElementById('modalBody').innerHTML = formHTML;
        modal.classList.add('show');
    }
    
    function closeModal() {
        modal.classList.remove('show');
    }
    
    modalClose.addEventListener('click', closeModal);
    
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Team Management
    function renderTeam() {
        const boardTableBody = document.getElementById('boardTableBody');
        const staffTableBody = document.getElementById('staffTableBody');
        
        boardTableBody.innerHTML = data.team.board.map(member => `
            <tr>
                <td>${member.name}</td>
                <td>${member.position}</td>
                <td><input type="text" value="${member.image}" style="width: 100%; padding: 5px;" readonly></td>
                <td>
                    <button class="btn-edit" onclick="editTeamMember(${member.id}, 'board')">Edit</button>
                    <button class="btn-delete" onclick="deleteTeamMember(${member.id}, 'board')">Delete</button>
                </td>
            </tr>
        `).join('');
        
        staffTableBody.innerHTML = data.team.staff.map(member => `
            <tr>
                <td>${member.name}</td>
                <td>${member.position}</td>
                <td><input type="text" value="${member.image}" style="width: 100%; padding: 5px;" readonly></td>
                <td>
                    <button class="btn-edit" onclick="editTeamMember(${member.id}, 'staff')">Edit</button>
                    <button class="btn-delete" onclick="deleteTeamMember(${member.id}, 'staff')">Delete</button>
                </td>
            </tr>
        `).join('');
    }
    
    window.editTeamMember = function(id, type) {
        const member = data.team[type].find(m => m.id === id);
        const formHTML = `
            <form class="modal-form" id="teamForm">
                <div class="form-group">
                    <label>Name</label>
                    <input type="text" id="teamName" value="${member.name}" required>
                </div>
                <div class="form-group">
                    <label>Position</label>
                    <input type="text" id="teamPosition" value="${member.position}" required>
                </div>
                <div class="form-group">
                    <label>Image</label>
                    <input type="file" id="teamImageFile" accept="image/*">
                    <input type="text" id="teamImage" value="${member.image}" placeholder="Or paste image URL" required>
                    <div id="imagePreview" style="margin-top: 10px;">
                        ${member.image ? `<img src="${member.image}" style="max-width: 150px; border-radius: 8px;">` : ''}
                    </div>
                </div>
                <div class="modal-buttons">
                    <button type="submit" class="btn-save">Save</button>
                    <button type="button" class="btn-cancel" onclick="closeModal()">Cancel</button>
                </div>
            </form>
        `;
        
        openModal('Edit Team Member', formHTML);
        
        // Handle file upload preview
        document.getElementById('teamImageFile').addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(event) {
                    document.getElementById('teamImage').value = event.target.result;
                    document.getElementById('imagePreview').innerHTML = `<img src="${event.target.result}" style="max-width: 150px; border-radius: 8px;">`;
                };
                reader.readAsDataURL(file);
            }
        });
        
        document.getElementById('teamForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Sanitize inputs
            member.name = SecurityUtils.sanitizeInput(document.getElementById('teamName').value);
            member.position = SecurityUtils.sanitizeInput(document.getElementById('teamPosition').value);
            member.image = document.getElementById('teamImage').value;
            
            saveData();
            renderTeam();
            closeModal();
        });
    };
    
    window.deleteTeamMember = function(id, type) {
        if (confirm('Are you sure you want to delete this team member?')) {
            data.team[type] = data.team[type].filter(m => m.id !== id);
            saveData();
            renderTeam();
        }
    };
    
    document.getElementById('addTeamBtn').addEventListener('click', function() {
        const activeTab = document.querySelector('#team-section .tab-btn.active').dataset.tab;
        const type = activeTab;
        
        const formHTML = `
            <form class="modal-form" id="teamForm">
                <div class="form-group">
                    <label>Name</label>
                    <input type="text" id="teamName" required>
                </div>
                <div class="form-group">
                    <label>Position</label>
                    <input type="text" id="teamPosition" required>
                </div>
                <div class="form-group">
                    <label>Image</label>
                    <input type="file" id="teamImageFile" accept="image/*">
                    <input type="text" id="teamImage" placeholder="Or paste image URL" required>
                    <div id="imagePreview" style="margin-top: 10px;"></div>
                </div>
                <div class="modal-buttons">
                    <button type="submit" class="btn-save">Add</button>
                    <button type="button" class="btn-cancel" onclick="closeModal()">Cancel</button>
                </div>
            </form>
        `;
        
        openModal('Add Team Member', formHTML);
        
        // Handle file upload preview
        document.getElementById('teamImageFile').addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(event) {
                    document.getElementById('teamImage').value = event.target.result;
                    document.getElementById('imagePreview').innerHTML = `<img src="${event.target.result}" style="max-width: 150px; border-radius: 8px;">`;
                };
                reader.readAsDataURL(file);
            }
        });
        
        document.getElementById('teamForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const newId = Math.max(...data.team[type].map(m => m.id), 0) + 1;
            data.team[type].push({
                id: newId,
                name: SecurityUtils.sanitizeInput(document.getElementById('teamName').value),
                position: SecurityUtils.sanitizeInput(document.getElementById('teamPosition').value),
                image: document.getElementById('teamImage').value
            });
            saveData();
            renderTeam();
            closeModal();
        });
    });
    
    // Downloads Management
    function renderDownloads() {
        const tableBody = document.getElementById('downloadsTableBody');
        tableBody.innerHTML = data.downloads.map(item => `
            <tr>
                <td>${item.title}</td>
                <td><i class="fas ${item.icon}"></i> ${item.icon}</td>
                <td><input type="text" value="${item.fileUrl}" style="width: 100%; padding: 5px;" readonly></td>
                <td>
                    <button class="btn-edit" onclick="editDownload(${item.id})">Edit</button>
                    <button class="btn-delete" onclick="deleteDownload(${item.id})">Delete</button>
                </td>
            </tr>
        `).join('');
    }
    
    window.editDownload = function(id) {
        const item = data.downloads.find(d => d.id === id);
        const formHTML = `
            <form class="modal-form" id="downloadForm">
                <div class="form-group">
                    <label>Title</label>
                    <input type="text" id="downloadTitle" value="${item.title}" required>
                </div>
                <div class="form-group">
                    <label>Icon (Font Awesome class)</label>
                    <input type="text" id="downloadIcon" value="${item.icon}" placeholder="fa-file-pdf" required>
                </div>
                <div class="form-group">
                    <label>File</label>
                    <input type="file" id="downloadFileUpload" accept=".pdf,.doc,.docx,.xls,.xlsx">
                    <input type="text" id="downloadUrl" value="${item.fileUrl}" placeholder="Or paste file URL" required>
                    <small style="color: #666; display: block; margin-top: 5px;">Upload a file or provide a URL</small>
                </div>
                <div class="modal-buttons">
                    <button type="submit" class="btn-save">Save</button>
                    <button type="button" class="btn-cancel" onclick="closeModal()">Cancel</button>
                </div>
            </form>
        `;
        
        openModal('Edit Form', formHTML);
        
        // Handle file upload
        document.getElementById('downloadFileUpload').addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(event) {
                    document.getElementById('downloadUrl').value = event.target.result;
                };
                reader.readAsDataURL(file);
            }
        });
        
        document.getElementById('downloadForm').addEventListener('submit', function(e) {
            e.preventDefault();
            item.title = SecurityUtils.sanitizeInput(document.getElementById('downloadTitle').value);
            item.icon = SecurityUtils.sanitizeInput(document.getElementById('downloadIcon').value);
            item.fileUrl = document.getElementById('downloadUrl').value;
            saveData();
            renderDownloads();
            closeModal();
        });
    };
    
    window.deleteDownload = function(id) {
        if (confirm('Are you sure you want to delete this form?')) {
            data.downloads = data.downloads.filter(d => d.id !== id);
            saveData();
            renderDownloads();
        }
    };
    
    document.getElementById('addDownloadBtn').addEventListener('click', function() {
        const formHTML = `
            <form class="modal-form" id="downloadForm">
                <div class="form-group">
                    <label>Title</label>
                    <input type="text" id="downloadTitle" required>
                </div>
                <div class="form-group">
                    <label>Icon (Font Awesome class)</label>
                    <input type="text" id="downloadIcon" placeholder="fa-file-pdf" required>
                </div>
                <div class="form-group">
                    <label>File</label>
                    <input type="file" id="downloadFileUpload" accept=".pdf,.doc,.docx,.xls,.xlsx">
                    <input type="text" id="downloadUrl" placeholder="Or paste file URL" required>
                    <small style="color: #666; display: block; margin-top: 5px;">Upload a file or provide a URL</small>
                </div>
                <div class="modal-buttons">
                    <button type="submit" class="btn-save">Add</button>
                    <button type="button" class="btn-cancel" onclick="closeModal()">Cancel</button>
                </div>
            </form>
        `;
        
        openModal('Add Form', formHTML);
        
        // Handle file upload
        document.getElementById('downloadFileUpload').addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(event) {
                    document.getElementById('downloadUrl').value = event.target.result;
                };
                reader.readAsDataURL(file);
            }
        });
        
        document.getElementById('downloadForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const newId = Math.max(...data.downloads.map(d => d.id), 0) + 1;
            data.downloads.push({
                id: newId,
                title: SecurityUtils.sanitizeInput(document.getElementById('downloadTitle').value),
                icon: SecurityUtils.sanitizeInput(document.getElementById('downloadIcon').value),
                fileUrl: document.getElementById('downloadUrl').value
            });
            saveData();
            renderDownloads();
            closeModal();
        });
    });
    
    // Branches Management
    function renderBranches() {
        const tableBody = document.getElementById('branchesTableBody');
        tableBody.innerHTML = data.branches.map(branch => `
            <tr>
                <td>${branch.name}</td>
                <td>${branch.address}</td>
                <td>${branch.phone}</td>
                <td>${branch.email}</td>
                <td>
                    <button class="btn-edit" onclick="editBranch(${branch.id})">Edit</button>
                    <button class="btn-delete" onclick="deleteBranch(${branch.id})">Delete</button>
                </td>
            </tr>
        `).join('');
    }
    
    window.editBranch = function(id) {
        const branch = data.branches.find(b => b.id === id);
        const formHTML = `
            <form class="modal-form" id="branchForm">
                <div class="form-group">
                    <label>Name</label>
                    <input type="text" id="branchName" value="${branch.name}" required>
                </div>
                <div class="form-group">
                    <label>Address</label>
                    <input type="text" id="branchAddress" value="${branch.address}" required>
                </div>
                <div class="form-group">
                    <label>Phone</label>
                    <input type="text" id="branchPhone" value="${branch.phone}" required>
                </div>
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" id="branchEmail" value="${branch.email}" required>
                </div>
                <div class="modal-buttons">
                    <button type="submit" class="btn-save">Save</button>
                    <button type="button" class="btn-cancel" onclick="closeModal()">Cancel</button>
                </div>
            </form>
        `;
        
        openModal('Edit Branch', formHTML);
        
        document.getElementById('branchForm').addEventListener('submit', function(e) {
            e.preventDefault();
            branch.name = SecurityUtils.sanitizeInput(document.getElementById('branchName').value);
            branch.address = SecurityUtils.sanitizeInput(document.getElementById('branchAddress').value);
            branch.phone = SecurityUtils.sanitizeInput(document.getElementById('branchPhone').value);
            branch.email = SecurityUtils.sanitizeInput(document.getElementById('branchEmail').value);
            saveData();
            renderBranches();
            closeModal();
        });
    };
    
    window.deleteBranch = function(id) {
        if (confirm('Are you sure you want to delete this branch?')) {
            data.branches = data.branches.filter(b => b.id !== id);
            saveData();
            renderBranches();
        }
    };
    
    document.getElementById('addBranchBtn').addEventListener('click', function() {
        const formHTML = `
            <form class="modal-form" id="branchForm">
                <div class="form-group">
                    <label>Name</label>
                    <input type="text" id="branchName" required>
                </div>
                <div class="form-group">
                    <label>Address</label>
                    <input type="text" id="branchAddress" required>
                </div>
                <div class="form-group">
                    <label>Phone</label>
                    <input type="text" id="branchPhone" required>
                </div>
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" id="branchEmail" required>
                </div>
                <div class="modal-buttons">
                    <button type="submit" class="btn-save">Add</button>
                    <button type="button" class="btn-cancel" onclick="closeModal()">Cancel</button>
                </div>
            </form>
        `;
        
        openModal('Add Branch', formHTML);
        
        document.getElementById('branchForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const newId = Math.max(...data.branches.map(b => b.id), 0) + 1;
            data.branches.push({
                id: newId,
                name: SecurityUtils.sanitizeInput(document.getElementById('branchName').value),
                address: SecurityUtils.sanitizeInput(document.getElementById('branchAddress').value),
                phone: SecurityUtils.sanitizeInput(document.getElementById('branchPhone').value),
                email: SecurityUtils.sanitizeInput(document.getElementById('branchEmail').value)
            });
            saveData();
            renderBranches();
            closeModal();
        });
    });
    
    // News Management
    function renderNews() {
        const tableBody = document.getElementById('newsTableBody');
        tableBody.innerHTML = data.news.map(item => `
            <tr>
                <td>${item.title}</td>
                <td>${item.date}</td>
                <td>${item.excerpt.substring(0, 50)}...</td>
                <td>
                    <button class="btn-edit" onclick="editNews(${item.id})">Edit</button>
                    <button class="btn-delete" onclick="deleteNews(${item.id})">Delete</button>
                </td>
            </tr>
        `).join('');
    }
    
    window.editNews = function(id) {
        const item = data.news.find(n => n.id === id);
        const formHTML = `
            <form class="modal-form" id="newsForm">
                <div class="form-group">
                    <label>Title</label>
                    <input type="text" id="newsTitle" value="${item.title}" required>
                </div>
                <div class="form-group">
                    <label>Date</label>
                    <input type="date" id="newsDate" value="${item.date}" required>
                </div>
                <div class="form-group">
                    <label>Excerpt</label>
                    <textarea id="newsExcerpt" required>${item.excerpt}</textarea>
                </div>
                <div class="modal-buttons">
                    <button type="submit" class="btn-save">Save</button>
                    <button type="button" class="btn-cancel" onclick="closeModal()">Cancel</button>
                </div>
            </form>
        `;
        
        openModal('Edit News', formHTML);
        
        document.getElementById('newsForm').addEventListener('submit', function(e) {
            e.preventDefault();
            item.title = SecurityUtils.sanitizeInput(document.getElementById('newsTitle').value);
            item.date = document.getElementById('newsDate').value;
            item.excerpt = SecurityUtils.sanitizeInput(document.getElementById('newsExcerpt').value);
            saveData();
            renderNews();
            closeModal();
        });
    };
    
    window.deleteNews = function(id) {
        if (confirm('Are you sure you want to delete this news article?')) {
            data.news = data.news.filter(n => n.id !== id);
            saveData();
            renderNews();
        }
    };
    
    document.getElementById('addNewsBtn').addEventListener('click', function() {
        const formHTML = `
            <form class="modal-form" id="newsForm">
                <div class="form-group">
                    <label>Title</label>
                    <input type="text" id="newsTitle" required>
                </div>
                <div class="form-group">
                    <label>Date</label>
                    <input type="date" id="newsDate" required>
                </div>
                <div class="form-group">
                    <label>Excerpt</label>
                    <textarea id="newsExcerpt" required></textarea>
                </div>
                <div class="modal-buttons">
                    <button type="submit" class="btn-save">Add</button>
                    <button type="button" class="btn-cancel" onclick="closeModal()">Cancel</button>
                </div>
            </form>
        `;
        
        openModal('Add News', formHTML);
        
        document.getElementById('newsForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const newId = Math.max(...data.news.map(n => n.id), 0) + 1;
            data.news.push({
                id: newId,
                title: SecurityUtils.sanitizeInput(document.getElementById('newsTitle').value),
                date: document.getElementById('newsDate').value,
                excerpt: SecurityUtils.sanitizeInput(document.getElementById('newsExcerpt').value)
            });
            saveData();
            renderNews();
            closeModal();
        });
    });
    
    // Testimonials Management
    function renderTestimonials() {
        const tableBody = document.getElementById('testimonialsTableBody');
        tableBody.innerHTML = data.testimonials.map(item => `
            <tr>
                <td><img src="${item.image || 'https://ui-avatars.com/api/?name=' + encodeURIComponent(item.name) + '&background=0284c7&color=fff'}" style="width: 40px; height: 40px; border-radius: 50%; margin-right: 10px; vertical-align: middle;">${item.name}</td>
                <td>${item.role}</td>
                <td>${item.content.substring(0, 50)}...</td>
                <td>${'⭐'.repeat(item.rating)}</td>
                <td>
                    <button class="btn-edit" onclick="editTestimonial(${item.id})">Edit</button>
                    <button class="btn-delete" onclick="deleteTestimonial(${item.id})">Delete</button>
                </td>
            </tr>
        `).join('');
    }
    
    window.editTestimonial = function(id) {
        const item = data.testimonials.find(t => t.id === id);
        const formHTML = `
            <form class="modal-form" id="testimonialForm">
                <div class="form-group">
                    <label>Name</label>
                    <input type="text" id="testimonialName" value="${item.name}" required>
                </div>
                <div class="form-group">
                    <label>Role</label>
                    <input type="text" id="testimonialRole" value="${item.role}" required>
                </div>
                <div class="form-group">
                    <label>Content</label>
                    <textarea id="testimonialContent" required>${item.content}</textarea>
                </div>
                <div class="form-group">
                    <label>Rating</label>
                    <select id="testimonialRating" required>
                        <option value="5" ${item.rating === 5 ? 'selected' : ''}>5 Stars</option>
                        <option value="4" ${item.rating === 4 ? 'selected' : ''}>4 Stars</option>
                        <option value="3" ${item.rating === 3 ? 'selected' : ''}>3 Stars</option>
                        <option value="2" ${item.rating === 2 ? 'selected' : ''}>2 Stars</option>
                        <option value="1" ${item.rating === 1 ? 'selected' : ''}>1 Star</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Image</label>
                    <input type="file" id="testimonialImageFile" accept="image/*">
                    <input type="text" id="testimonialImage" value="${item.image || ''}" placeholder="Or paste image URL">
                    <div id="imagePreview" style="margin-top: 10px;">
                        ${item.image ? `<img src="${item.image}" style="max-width: 150px; border-radius: 8px;">` : ''}
                    </div>
                </div>
                <div class="modal-buttons">
                    <button type="submit" class="btn-save">Save</button>
                    <button type="button" class="btn-cancel" onclick="closeModal()">Cancel</button>
                </div>
            </form>
        `;
        
        openModal('Edit Testimonial', formHTML);
        
        // Handle file upload preview
        document.getElementById('testimonialImageFile').addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(event) {
                    document.getElementById('testimonialImage').value = event.target.result;
                    document.getElementById('imagePreview').innerHTML = `<img src="${event.target.result}" style="max-width: 150px; border-radius: 8px;">`;
                };
                reader.readAsDataURL(file);
            }
        });
        
        document.getElementById('testimonialForm').addEventListener('submit', function(e) {
            e.preventDefault();
            item.name = SecurityUtils.sanitizeInput(document.getElementById('testimonialName').value);
            item.role = SecurityUtils.sanitizeInput(document.getElementById('testimonialRole').value);
            item.content = SecurityUtils.sanitizeInput(document.getElementById('testimonialContent').value);
            item.rating = parseInt(document.getElementById('testimonialRating').value);
            item.image = document.getElementById('testimonialImage').value || `https://ui-avatars.com/api/?name=${encodeURIComponent(item.name)}&background=0284c7&color=fff`;
            saveData();
            renderTestimonials();
            closeModal();
        });
    };
    
    window.deleteTestimonial = function(id) {
        if (confirm('Are you sure you want to delete this testimonial?')) {
            data.testimonials = data.testimonials.filter(t => t.id !== id);
            saveData();
            renderTestimonials();
        }
    };
    
    document.getElementById('addTestimonialBtn').addEventListener('click', function() {
        const formHTML = `
            <form class="modal-form" id="testimonialForm">
                <div class="form-group">
                    <label>Name</label>
                    <input type="text" id="testimonialName" required>
                </div>
                <div class="form-group">
                    <label>Role</label>
                    <input type="text" id="testimonialRole" required>
                </div>
                <div class="form-group">
                    <label>Content</label>
                    <textarea id="testimonialContent" required></textarea>
                </div>
                <div class="form-group">
                    <label>Rating</label>
                    <select id="testimonialRating" required>
                        <option value="5">5 Stars</option>
                        <option value="4">4 Stars</option>
                        <option value="3">3 Stars</option>
                        <option value="2">2 Stars</option>
                        <option value="1">1 Star</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Image</label>
                    <input type="file" id="testimonialImageFile" accept="image/*">
                    <input type="text" id="testimonialImage" placeholder="Or paste image URL">
                    <div id="imagePreview" style="margin-top: 10px;"></div>
                </div>
                <div class="modal-buttons">
                    <button type="submit" class="btn-save">Add</button>
                    <button type="button" class="btn-cancel" onclick="closeModal()">Cancel</button>
                </div>
            </form>
        `;
        
        openModal('Add Testimonial', formHTML);
        
        // Handle file upload preview
        document.getElementById('testimonialImageFile').addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(event) {
                    document.getElementById('testimonialImage').value = event.target.result;
                    document.getElementById('imagePreview').innerHTML = `<img src="${event.target.result}" style="max-width: 150px; border-radius: 8px;">`;
                };
                reader.readAsDataURL(file);
            }
        });
        
        document.getElementById('testimonialForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const newId = Math.max(...data.testimonials.map(t => t.id), 0) + 1;
            const name = SecurityUtils.sanitizeInput(document.getElementById('testimonialName').value);
            data.testimonials.push({
                id: newId,
                name: name,
                role: SecurityUtils.sanitizeInput(document.getElementById('testimonialRole').value),
                content: SecurityUtils.sanitizeInput(document.getElementById('testimonialContent').value),
                rating: parseInt(document.getElementById('testimonialRating').value),
                image: document.getElementById('testimonialImage').value || `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=0284c7&color=fff`
            });
            saveData();
            renderTestimonials();
            closeModal();
        });
    });
    
    // FAQ Management
    function renderFAQ() {
        const tableBody = document.getElementById('faqTableBody');
        tableBody.innerHTML = data.faq.map(item => `
            <tr>
                <td>${item.question}</td>
                <td>${item.answer.substring(0, 50)}...</td>
                <td>
                    <button class="btn-edit" onclick="editFAQ(${item.id})">Edit</button>
                    <button class="btn-delete" onclick="deleteFAQ(${item.id})">Delete</button>
                </td>
            </tr>
        `).join('');
    }
    
    window.editFAQ = function(id) {
        const item = data.faq.find(f => f.id === id);
        const formHTML = `
            <form class="modal-form" id="faqForm">
                <div class="form-group">
                    <label>Question</label>
                    <input type="text" id="faqQuestion" value="${item.question}" required>
                </div>
                <div class="form-group">
                    <label>Answer</label>
                    <textarea id="faqAnswer" required>${item.answer}</textarea>
                </div>
                <div class="modal-buttons">
                    <button type="submit" class="btn-save">Save</button>
                    <button type="button" class="btn-cancel" onclick="closeModal()">Cancel</button>
                </div>
            </form>
        `;
        
        openModal('Edit FAQ', formHTML);
        
        document.getElementById('faqForm').addEventListener('submit', function(e) {
            e.preventDefault();
            item.question = SecurityUtils.sanitizeInput(document.getElementById('faqQuestion').value);
            item.answer = SecurityUtils.sanitizeInput(document.getElementById('faqAnswer').value);
            saveData();
            renderFAQ();
            closeModal();
        });
    };
    
    window.deleteFAQ = function(id) {
        if (confirm('Are you sure you want to delete this FAQ?')) {
            data.faq = data.faq.filter(f => f.id !== id);
            saveData();
            renderFAQ();
        }
    };
    
    document.getElementById('addFaqBtn').addEventListener('click', function() {
        const formHTML = `
            <form class="modal-form" id="faqForm">
                <div class="form-group">
                    <label>Question</label>
                    <input type="text" id="faqQuestion" required>
                </div>
                <div class="form-group">
                    <label>Answer</label>
                    <textarea id="faqAnswer" required></textarea>
                </div>
                <div class="modal-buttons">
                    <button type="submit" class="btn-save">Add</button>
                    <button type="button" class="btn-cancel" onclick="closeModal()">Cancel</button>
                </div>
            </form>
        `;
        
        openModal('Add FAQ', formHTML);
        
        document.getElementById('faqForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const newId = Math.max(...data.faq.map(f => f.id), 0) + 1;
            data.faq.push({
                id: newId,
                question: SecurityUtils.sanitizeInput(document.getElementById('faqQuestion').value),
                answer: SecurityUtils.sanitizeInput(document.getElementById('faqAnswer').value)
            });
            saveData();
            renderFAQ();
            closeModal();
        });
    });
    
    // Make closeModal available globally
    window.closeModal = closeModal;
    
    // ============================================
    // SERVICES MANAGEMENT
    // ============================================
    
    let editingServiceId = null;
    
    function renderServices() {
        const tbody = document.getElementById('servicesTableBody');
        tbody.innerHTML = '';
        
        data.services.forEach(service => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td><i class="${service.icon}"></i></td>
                <td>${service.title}</td>
                <td>${service.description.substring(0, 60)}...</td>
                <td>${service.features.length} features</td>
                <td class="action-buttons">
                    <button class="btn-icon btn-edit" onclick="editService(${service.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-icon btn-delete" onclick="deleteService(${service.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            `;
            tbody.appendChild(row);
        });
    }
    
    // Add Service Button
    document.getElementById('addServiceBtn').addEventListener('click', function() {
        editingServiceId = null;
        document.getElementById('serviceModalTitle').textContent = 'Add Service';
        document.getElementById('serviceForm').reset();
        openModal('serviceModal');
    });
    
    // Service Form Submit
    document.getElementById('serviceForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const icon = SecurityUtils.sanitizeInput(document.getElementById('serviceIcon').value);
        const title = SecurityUtils.sanitizeInput(document.getElementById('serviceTitle').value);
        const description = SecurityUtils.sanitizeInput(document.getElementById('serviceDescription').value);
        const featuresText = document.getElementById('serviceFeatures').value;
        const features = featuresText.split('\n')
            .map(f => SecurityUtils.sanitizeInput(f.trim()))
            .filter(f => f.length > 0);
        
        if (editingServiceId) {
            const service = data.services.find(s => s.id === editingServiceId);
            service.icon = icon;
            service.title = title;
            service.description = description;
            service.features = features;
        } else {
            const newService = {
                id: data.services.length > 0 ? Math.max(...data.services.map(s => s.id)) + 1 : 1,
                icon,
                title,
                description,
                features
            };
            data.services.push(newService);
        }
        
        saveData();
        renderServices();
        closeModal('serviceModal');
        this.reset();
    });
    
    window.editService = function(id) {
        editingServiceId = id;
        const service = data.services.find(s => s.id === id);
        
        document.getElementById('serviceModalTitle').textContent = 'Edit Service';
        document.getElementById('serviceIcon').value = service.icon;
        document.getElementById('serviceTitle').value = service.title;
        document.getElementById('serviceDescription').value = service.description;
        document.getElementById('serviceFeatures').value = service.features.join('\n');
        
        openModal('serviceModal');
    };
    
    window.deleteService = function(id) {
        if (confirm('Are you sure you want to delete this service?')) {
            data.services = data.services.filter(s => s.id !== id);
            saveData();
            renderServices();
        }
    };
    
    // Service Modal Close
    document.querySelectorAll('#serviceModal .close, #serviceModal .cancel-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            closeModal('serviceModal');
            document.getElementById('serviceForm').reset();
        });
    });
    
    // Initialize all renders
    renderTeam();
    renderServices();
    renderDownloads();
    renderBranches();
    renderNews();
    renderTestimonials();
    renderFAQ();
    updateDashboardCounts();
});
