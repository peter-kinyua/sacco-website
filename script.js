// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    }
});

// Loan Calculator Function
function calculateLoan() {
    const amount = parseFloat(document.getElementById('amountInput').value);
    const annualRate = parseFloat(document.getElementById('rateInput').value) / 100;
    const months = parseInt(document.getElementById('periodInput').value);
    const extraPayment = parseFloat(document.getElementById('extraPaymentInput')?.value || 0);
    const method = document.getElementById('interestMethod')?.value || 'reducing';

    if (isNaN(amount) || isNaN(annualRate) || isNaN(months) || amount <= 0 || months <= 0) {
        return;
    }

    let monthlyPayment, totalPayment, totalInterest;

    if (method === 'straight') {
        // Straight Line (Flat Rate) Method
        // Total interest = Principal × Rate × Time
        totalInterest = amount * annualRate * (months / 12);
        totalPayment = amount + totalInterest;
        monthlyPayment = totalPayment / months;
    } else {
        // Reducing Balance Method (current default)
        const monthlyRate = annualRate / 12;
        monthlyPayment = (amount * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
        totalPayment = monthlyPayment * months;
        totalInterest = totalPayment - amount;
    }

    // Display results with KSh formatting
    document.getElementById('monthlyPayment').textContent = 'KSh ' + monthlyPayment.toLocaleString('en-KE', {minimumFractionDigits: 2, maximumFractionDigits: 2});
    document.getElementById('totalInterest').textContent = 'KSh ' + totalInterest.toLocaleString('en-KE', {minimumFractionDigits: 2, maximumFractionDigits: 2});
    document.getElementById('totalPayment').textContent = 'KSh ' + totalPayment.toLocaleString('en-KE', {minimumFractionDigits: 2, maximumFractionDigits: 2});

    // Update breakdown bar
    const principalPercentage = (amount / totalPayment) * 100;
    const interestPercentage = (totalInterest / totalPayment) * 100;
    
    document.getElementById('principalBar').style.width = principalPercentage + '%';
    document.getElementById('interestBar').style.width = interestPercentage + '%';
    document.getElementById('principalPercent').textContent = principalPercentage.toFixed(1) + '%';
    document.getElementById('interestPercent').textContent = interestPercentage.toFixed(1) + '%';

    // Calculate with extra payment (only for reducing balance)
    if (extraPayment > 0 && method === 'reducing') {
        const monthlyRate = annualRate / 12;
        let balance = amount;
        let totalInterestWithExtra = 0;
        let monthsWithExtra = 0;
        
        while (balance > 0 && monthsWithExtra < months * 2) {
            const interestPayment = balance * monthlyRate;
            const principalPayment = monthlyPayment - interestPayment + extraPayment;
            
            totalInterestWithExtra += interestPayment;
            balance -= principalPayment;
            monthsWithExtra++;
            
            if (balance < 0) balance = 0;
        }
        
        const interestSaved = totalInterest - totalInterestWithExtra;
        
        document.getElementById('savingsCard').style.display = 'flex';
        document.getElementById('interestSaved').textContent = 'KSh ' + interestSaved.toLocaleString('en-KE', {minimumFractionDigits: 2, maximumFractionDigits: 2});
    } else {
        document.getElementById('savingsCard').style.display = 'none';
    }

    // Generate amortization schedule
    generateAmortizationSchedule(amount, annualRate, months, monthlyPayment, extraPayment, method);

    // Add animation to results
    const results = document.querySelectorAll('.result-card');
    results.forEach((result, index) => {
        result.style.animation = 'none';
        setTimeout(() => {
            result.style.animation = `fadeInUp 0.5s ease ${index * 0.1}s forwards`;
        }, 10);
    });
}

// Generate Amortization Schedule
function generateAmortizationSchedule(principal, annualRate, months, payment, extraPayment = 0, method = 'reducing') {
    const tbody = document.getElementById('amortizationBody');
    tbody.innerHTML = '';
    
    let balance = principal;
    const rows = [];
    
    if (method === 'straight') {
        // Straight Line Method - equal principal and interest each month
        const totalInterest = principal * annualRate * (months / 12);
        const monthlyInterest = totalInterest / months;
        const monthlyPrincipal = principal / months;
        
        for (let month = 1; month <= months; month++) {
            balance -= monthlyPrincipal;
            if (balance < 0.01) balance = 0;
            
            rows.push({
                month,
                payment: payment,
                principal: monthlyPrincipal,
                interest: monthlyInterest,
                balance
            });
        }
    } else {
        // Reducing Balance Method
        const monthlyRate = annualRate / 12;
        
        for (let month = 1; month <= months && balance > 0; month++) {
            const interestPayment = balance * monthlyRate;
            const principalPayment = Math.min(payment - interestPayment + extraPayment, balance);
            balance -= principalPayment;
            
            if (balance < 0.01) balance = 0;
            
            rows.push({
                month,
                payment: payment + extraPayment,
                principal: principalPayment,
                interest: interestPayment,
                balance
            });
        }
    }
    
    // Show first 6 and last 6 rows by default, or all if less than 12
    const displayRows = rows.length <= 12 ? rows : [...rows.slice(0, 6), ...rows.slice(-6)];
    
    displayRows.forEach((row, index) => {
        const tr = document.createElement('tr');
        
        // Add separator row if jumping from first 6 to last 6
        if (rows.length > 12 && index === 6) {
            const separatorTr = document.createElement('tr');
            separatorTr.innerHTML = '<td colspan="5" style="text-align: center; font-weight: 600; background: #f0f9ff; color: var(--primary-color);">...</td>';
            tbody.appendChild(separatorTr);
        }
        
        tr.innerHTML = `
            <td>${row.month}</td>
            <td>KSh ${row.payment.toLocaleString('en-KE', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</td>
            <td>KSh ${row.principal.toLocaleString('en-KE', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</td>
            <td>KSh ${row.interest.toLocaleString('en-KE', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</td>
            <td>KSh ${row.balance.toLocaleString('en-KE', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</td>
        `;
        tbody.appendChild(tr);
    });
    
    // Store full schedule for toggle
    tbody.dataset.fullSchedule = JSON.stringify(rows);
}

// No restrictions on input values - users can enter any amount

// Calculate button
document.getElementById('calculateBtn')?.addEventListener('click', function() {
    calculateLoan();
});

// Reset button
document.getElementById('resetBtn')?.addEventListener('click', function() {
    document.getElementById('amountInput').value = 500000;
    document.getElementById('rateInput').value = 10;
    document.getElementById('periodInput').value = 12;
    document.getElementById('extraPaymentInput').value = 0;
    
    // Reset results
    document.getElementById('monthlyPayment').textContent = 'KSh 0.00';
    document.getElementById('totalInterest').textContent = 'KSh 0.00';
    document.getElementById('totalPayment').textContent = 'KSh 0.00';
    document.getElementById('savingsCard').style.display = 'none';
    document.getElementById('principalBar').style.width = '0%';
    document.getElementById('interestBar').style.width = '0%';
    document.getElementById('principalPercent').textContent = '0%';
    document.getElementById('interestPercent').textContent = '0%';
});

// Toggle amortization schedule
document.getElementById('toggleSchedule')?.addEventListener('click', function() {
    const wrapper = document.getElementById('scheduleWrapper');
    const toggleText = document.getElementById('toggleText');
    const isVisible = wrapper.style.display !== 'none';
    
    if (isVisible) {
        wrapper.style.display = 'none';
        toggleText.textContent = 'Show Full Schedule';
        this.classList.remove('active');
    } else {
        wrapper.style.display = 'block';
        toggleText.textContent = 'Hide Schedule';
        this.classList.add('active');
        
        // Show full schedule when toggled
        const tbody = document.getElementById('amortizationBody');
        const fullSchedule = JSON.parse(tbody.dataset.fullSchedule || '[]');
        
        if (fullSchedule.length > 0) {
            tbody.innerHTML = '';
            fullSchedule.forEach(row => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${row.month}</td>
                    <td>KSh ${row.payment.toLocaleString('en-KE', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</td>
                    <td>KSh ${row.principal.toLocaleString('en-KE', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</td>
                    <td>KSh ${row.interest.toLocaleString('en-KE', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</td>
                    <td>KSh ${row.balance.toLocaleString('en-KE', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</td>
                `;
                tbody.appendChild(tr);
            });
        }
    }
});

// Download report
document.getElementById('downloadBtn')?.addEventListener('click', function() {
    const amount = document.getElementById('amountInput').value;
    const rate = document.getElementById('rateInput').value;
    const months = document.getElementById('periodInput').value;
    const monthly = document.getElementById('monthlyPayment').textContent;
    const totalInt = document.getElementById('totalInterest').textContent;
    const totalPay = document.getElementById('totalPayment').textContent;
    const startDate = document.getElementById('startDate').textContent;
    const payoff = document.getElementById('payoffDate').textContent;
    
    const reportContent = `
NGAO YETU SACCO - LOAN CALCULATION REPORT
==========================================

LOAN DETAILS
------------
Loan Amount: KSh ${parseInt(amount).toLocaleString('en-KE')}
Interest Rate: ${rate}% per year
Loan Period: ${months} months

PAYMENT SUMMARY
---------------
Monthly Payment: ${monthly}
Total Interest: ${totalInt}
Total Payment: ${totalPay}

TIMELINE
--------
Start Date: ${startDate}
Payoff Date: ${payoff}

Generated on: ${new Date().toLocaleString()}

---
This is a calculation estimate. Actual loan terms may vary.
For more information, contact Ngao Yetu Sacco.
    `.trim();
    
    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'loan-calculation-report.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
});

// Initial calculation on page load
window.addEventListener('load', () => {
    // Don't auto-calculate on load
});

// Contact Form Submission (handled by FormSubmit.co - no JavaScript needed)
// The form will automatically submit to the email specified in the action attribute

// Number Counter Animation for Stats
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target.toLocaleString();
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start).toLocaleString();
        }
    }, 16);
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.3,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            
            // Animate stat numbers
            if (entry.target.classList.contains('stat-item')) {
                const numberElement = entry.target.querySelector('h3');
                const text = numberElement.textContent;
                const number = parseInt(text.replace(/[^0-9]/g, ''));
                if (!isNaN(number)) {
                    numberElement.textContent = '0';
                    setTimeout(() => {
                        animateCounter(numberElement, number);
                        // Re-add any suffix like + or %
                        setTimeout(() => {
                            numberElement.textContent = text;
                        }, 2000);
                    }, 200);
                }
            }
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.stat-item, .service-card, .about-text, .about-image');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Add CSS animation keyframes dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// FAQ Accordion Functionality
document.addEventListener('DOMContentLoaded', () => {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            // Close other open items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
        });
    });
    
    // Open first FAQ by default
    if (faqItems.length > 0) {
        faqItems[0].classList.add('active');
    }
});

// Scroll animations for new sections
const observeNewSections = () => {
    const newObserverOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };

    const newObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, newObserverOptions);

    // Observe new elements
    const elementsToObserve = document.querySelectorAll(
        '.why-card, .testimonial-card, .news-card, .team-member, .requirement-item, .benefit-card'
    );
    
    elementsToObserve.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        newObserver.observe(el);
    });
};

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', observeNewSections);
