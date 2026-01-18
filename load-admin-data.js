// Load Admin Data from localStorage to Website
document.addEventListener('DOMContentLoaded', function() {
    
    // Load Team Data
    function loadTeamData() {
        const boardMembers = SecurityUtils.secureGetItem('boardMembers');
        const staffMembers = SecurityUtils.secureGetItem('staffMembers');
        
        if (boardMembers && boardMembers.length > 0) {
            const boardGrid = document.querySelector('.team-subsection:first-child .team-grid');
            if (boardGrid) {
                boardGrid.innerHTML = boardMembers.map(member => `
                    <div class="team-card">
                        <div class="team-image">
                            <img src="${member.image}" alt="${member.name}">
                        </div>
                        <h4>${member.name}</h4>
                        <span class="team-position">${member.position}</span>
                    </div>
                `).join('');
            }
        }
        
        if (staffMembers && staffMembers.length > 0) {
            const staffGrid = document.querySelector('.team-subsection:last-child .team-grid');
            if (staffGrid) {
                staffGrid.innerHTML = staffMembers.map(member => `
                    <div class="team-card">
                        <div class="team-image">
                            <img src="${member.image}" alt="${member.name}">
                        </div>
                        <h4>${member.name}</h4>
                        <span class="team-position">${member.position}</span>
                    </div>
                `).join('');
            }
        }
    }
    
    // Load Services Data
    function loadServicesData() {
        const services = SecurityUtils.secureGetItem('services');
        
        if (services && services.length > 0) {
            const servicesGrid = document.querySelector('.services-grid');
            if (servicesGrid) {
                servicesGrid.innerHTML = services.map(service => `
                    <div class="service-card">
                        <div class="service-icon">
                            <i class="${service.icon}"></i>
                        </div>
                        <h3>${service.title}</h3>
                        <p>${service.description}</p>
                        <ul>
                            ${service.features.map(feature => `<li>${feature}</li>`).join('')}
                        </ul>
                    </div>
                `).join('');
            }
        }
    }
    
    // Load Downloads Data
    function loadDownloadsData() {
        const downloads = SecurityUtils.secureGetItem('downloads');
        
        if (downloads && downloads.length > 0) {
            const downloadsGrid = document.querySelector('.downloads-grid');
            if (downloadsGrid) {
                downloadsGrid.innerHTML = downloads.map(item => `
                    <div class="download-card">
                        <div class="download-icon">
                            <i class="fas ${item.icon}"></i>
                        </div>
                        <h4>${item.title}</h4>
                        <p>Download this form for your convenience.</p>
                        <a href="${item.fileUrl}" class="btn-download" download>
                            <i class="fas fa-download"></i> Download Form
                        </a>
                    </div>
                `).join('');
            }
        }
    }
    
    // Load Branches Data
    function loadBranchesData() {
        const branches = SecurityUtils.secureGetItem('branches');
        
        if (branches && branches.length > 0) {
            const branchesGrid = document.querySelector('.branches-grid');
            if (branchesGrid) {
                branchesGrid.innerHTML = branches.map(branch => `
                    <div class="branch-card">
                        <div class="branch-header">
                            <div class="branch-icon">
                                <i class="fas fa-building"></i>
                            </div>
                            <h3>${branch.name}</h3>
                        </div>
                        <div class="branch-details">
                            <div class="branch-detail-item">
                                <i class="fas fa-map-marker-alt"></i>
                                <p>${branch.address}</p>
                            </div>
                            <div class="branch-detail-item">
                                <i class="fas fa-phone"></i>
                                <p>${branch.phone}</p>
                            </div>
                            <div class="branch-detail-item">
                                <i class="fas fa-envelope"></i>
                                <p>${branch.email}</p>
                            </div>
                            <div class="branch-detail-item">
                                <i class="fas fa-clock"></i>
                                <p>Mon - Fri: 8:00 AM - 5:00 PM<br>Sat: 9:00 AM - 1:00 PM</p>
                            </div>
                        </div>
                        <a href="#contact" class="btn btn-outline btn-branch">Contact Branch</a>
                    </div>
                `).join('');
            }
        }
    }
    
    // Load News Data
    function loadNewsData() {
        const news = SecurityUtils.secureGetItem('news');
        
        if (news && news.length > 0) {
            const newsGrid = document.querySelector('.news-grid');
            if (newsGrid) {
                newsGrid.innerHTML = news.map(item => {
                    const date = new Date(item.date);
                    const formattedDate = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
                    
                    return `
                        <div class="news-card">
                            <div class="news-date">
                                <i class="fas fa-calendar-alt"></i>
                                ${formattedDate}
                            </div>
                            <h3>${item.title}</h3>
                            <p>${item.excerpt}</p>
                            <a href="#" class="news-link">Read More <i class="fas fa-arrow-right"></i></a>
                        </div>
                    `;
                }).join('');
            }
        }
    }
    
    // Load Testimonials Data
    function loadTestimonialsData() {
        const testimonials = SecurityUtils.secureGetItem('testimonials');
        
        if (testimonials && testimonials.length > 0) {
            const testimonialsGrid = document.querySelector('.testimonials-grid');
            if (testimonialsGrid) {
                testimonialsGrid.innerHTML = testimonials.map((item, index) => {
                    const stars = '<i class="fas fa-star"></i>'.repeat(item.rating);
                    const featured = index === 1 ? 'featured' : '';
                    const badge = index === 1 ? '<div class="featured-badge">Top Rated</div>' : '';
                    
                    return `
                        <div class="testimonial-card ${featured}">
                            ${badge}
                            <div class="testimonial-header">
                                <div class="testimonial-author-info">
                                    <img src="${item.image || 'https://ui-avatars.com/api/?name=' + encodeURIComponent(item.name) + '&background=0284c7&color=fff'}" alt="${item.name}">
                                    <div>
                                        <h4>${item.name}</h4>
                                        <p class="member-title">${item.role}</p>
                                        <p class="member-since">Member</p>
                                    </div>
                                </div>
                                <div class="quote-mark">
                                    <i class="fas fa-quote-right"></i>
                                </div>
                            </div>
                            <p class="testimonial-text">"${item.content}"</p>
                            <div class="rating">
                                ${stars}
                            </div>
                        </div>
                    `;
                }).join('');
            }
        }
    }
    
    // Load FAQ Data
    function loadFAQData() {
        const faq = SecurityUtils.secureGetItem('faq');
        
        if (faq && faq.length > 0) {
            const faqContainer = document.querySelector('.faq-container');
            if (faqContainer) {
                faqContainer.innerHTML = faq.map(item => `
                    <div class="faq-item">
                        <div class="faq-question">
                            <h4>${item.question}</h4>
                            <i class="fas fa-chevron-down"></i>
                        </div>
                        <div class="faq-answer">
                            <p>${item.answer}</p>
                        </div>
                    </div>
                `).join('');
                
                // Re-initialize FAQ toggle functionality
                initializeFAQ();
            }
        }
    }
    
    // Re-initialize FAQ toggle after dynamic load
    function initializeFAQ() {
        const faqItems = document.querySelectorAll('.faq-item');
        
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            question.addEventListener('click', function() {
                const isActive = item.classList.contains('active');
                
                // Close all items
                faqItems.forEach(faqItem => {
                    faqItem.classList.remove('active');
                });
                
                // Open clicked item if it wasn't active
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        });
    }
    
    // Load all data
    loadTeamData();
    loadServicesData();
    loadDownloadsData();
    loadBranchesData();
    loadNewsData();
    loadTestimonialsData();
    loadFAQData();
});
