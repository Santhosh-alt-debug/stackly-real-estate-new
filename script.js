// ===== STACKLY REAL ESTATE - MAIN JAVASCRIPT =====

document.addEventListener('DOMContentLoaded', function() {
    
    // ===== DOM ELEMENTS =====
    const logoHeader = document.getElementById('logoHeader');
    const logoFooter = document.getElementById('logoFooter');
    const navItems = document.querySelectorAll('.nav-item');
    const homeTrigger = document.querySelector('.nav-item[href="#home"]');
    const home2Link = document.querySelector('.dropdown-content a[href="#premium-collections"]');
    const aboutLink = document.querySelector('a[href="#about"]');
    const servicesLink = document.querySelector('a[href="#services"]');
    const dashboardLink = document.getElementById('dashboardNavLink');
    const investLink = document.querySelector('a[href="#invest"]');
    const resourcesLink = document.querySelector('a[href="#resources"]');
    const savedLink = document.getElementById('savedLink');
    const signupBtn = document.getElementById('signupBtn');
    const loginBtn = document.getElementById('loginBtn');
    const signupModal = document.getElementById('signupModal');
    const loginModal = document.getElementById('loginModal');
    const forgotModal = document.getElementById('forgotModal');
    const mortgageModal = document.getElementById('mortgageModal');
    const errorPage = document.getElementById('errorPage');
    const goHomeBtn = document.getElementById('goHomeBtn');
    const closeSignup = document.getElementById('closeSignup');
    const closeLogin = document.getElementById('closeLogin');
    const closeForgot = document.getElementById('closeForgot');
    const closeMortgage = document.getElementById('closeMortgage');
    const backFromSignup = document.getElementById('backFromSignup');
    const backFromLogin = document.getElementById('backFromLogin');
    const backFromForgot = document.getElementById('backFromForgot');
    const initializingOverlay = document.getElementById('initializingOverlay');
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    const propertyTypeFilter = document.getElementById('propertyTypeFilter');
    const priceFilter = document.getElementById('priceFilter');
    const sortFilter = document.getElementById('sortFilter');
    const propertyGrid = document.getElementById('propertyGrid');
    const propertyModal = document.getElementById('propertyModal');
    const closePropertyModal = document.getElementById('closePropertyModal');
    const contactForm = document.getElementById('contactForm');
    const contactSuccess = document.getElementById('contactSuccess');
    
    // ===== LOGIN STATE =====
    let loggedIn = false;
    let currentUser = null;
    let savedProperties = [];
    
    // ===== SAMPLE PROPERTY DATA =====
    const properties = [
        {
            id: 1,
            name: 'Luxury Villas',
            category: 'Luxury',
            location: 'Chinna Thirupathi',
            address: '123 Luxury Avenue, Chinna Thirupathi',
            price: 25000000,
            priceDisplay: '₹2.5 Cr',
            beds: '4-6',
            baths: '4-5',
            area: '3,000 - 5,000 sq.ft',
            features: ['Private Pool', 'Garden', 'Security', 'Parking'],
            description: 'Experience ultimate luxury in our premium villas with private pools, landscaped gardens, and modern architecture.',
            image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&h=400&fit=crop',
            coordinates: [11.6643, 78.1460]
        },
        {
            id: 2,
            name: 'Downtown Lofts',
            category: 'Modern',
            location: 'City Center',
            address: '456 Main Street, City Center',
            price: 8000000,
            priceDisplay: '₹80 Lakhs',
            beds: '2-3',
            baths: '2-3',
            area: '1,200 - 1,800 sq.ft',
            features: ['High-speed Internet', 'Gym', 'Rooftop', 'Security'],
            description: 'Modern living in the heart of the city. Perfect for young professionals and couples seeking contemporary lifestyle.',
            image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&h=400&fit=crop',
            coordinates: [11.6530, 78.1575]
        },
        {
            id: 3,
            name: 'Suburban Homes',
            category: 'Family',
            location: 'Shevapet',
            address: '789 Oak Drive, Shevapet',
            price: 6500000,
            priceDisplay: '₹65 Lakhs',
            beds: '3-4',
            baths: '2-3',
            area: '1,500 - 2,200 sq.ft',
            features: ['Garden', 'Play Area', 'Parking', 'Security'],
            description: 'Peaceful family homes in quiet neighborhoods with excellent schools, parks, and community centers nearby.',
            image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=600&h=400&fit=crop',
            coordinates: [11.6325, 78.1350]
        },
        {
            id: 4,
            name: 'Waterfront Properties',
            category: 'Waterfront',
            location: 'Yercaud Road',
            address: '101 Lake View, Yercaud Road',
            price: 18000000,
            priceDisplay: '₹1.8 Cr',
            beds: '3-5',
            baths: '3-4',
            area: '2,000 - 2,800 sq.ft',
            features: ['Private Jetty', 'Terrace', 'Garden', 'Security'],
            description: 'Beautiful homes with stunning water views. Perfect for those seeking tranquility and scenic beauty.',
            image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&h=400&fit=crop',
            coordinates: [11.7780, 78.2050]
        },
        {
            id: 5,
            name: 'Hill View Apartments',
            category: 'Scenic',
            location: 'Hasthampatti',
            address: '202 Mountain Road, Hasthampatti',
            price: 9500000,
            priceDisplay: '₹95 Lakhs',
            beds: '2-4',
            baths: '2-3',
            area: '1,300 - 2,000 sq.ft',
            features: ['Balcony', 'Gym', 'Parking', 'Security'],
            description: 'Breathtaking mountain views with fresh air and scenic beauty. Wake up to panoramic views every morning.',
            image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&h=400&fit=crop',
            coordinates: [11.7120, 78.1680]
        },
        {
            id: 6,
            name: 'Luxury Penthouse',
            category: 'Premium',
            location: 'Alagapuram',
            address: '303 Skyline Tower, Alagapuram',
            price: 32000000,
            priceDisplay: '₹3.2 Cr',
            beds: '4-5',
            baths: '4-5',
            area: '3,500 - 5,000 sq.ft',
            features: ['Rooftop Terrace', 'Private Elevator', 'Gym', 'Pool'],
            description: 'Exclusive penthouses with rooftop terraces, private amenities, and unparalleled city views.',
            image: 'https://images.unsplash.com/photo-1575517111478-7f6afd0973db?w=600&h=400&fit=crop',
            coordinates: [11.6820, 78.1400]
        }
    ];
    
    // ===== TESTIMONIALS DATA =====
    const testimonials = [
        {
            name: 'Ramesh Kumar',
            title: 'Home Buyer',
            image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=faces',
            text: 'Stackly made my dream home a reality. Their team guided me through every step.'
        },
        {
            name: 'Priya Sharma',
            title: 'Tenant',
            image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=faces',
            text: 'Excellent service! They helped me find the perfect rental apartment in record time.'
        },
        {
            name: 'Suresh Patel',
            title: 'Seller',
            image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop&crop=faces',
            text: 'Sold my property within a week at a great price. Outstanding service!'
        }
    ];
    
    // ===== LOAD PROPERTIES =====
    function loadProperties(filteredProperties = properties) {
        if (!propertyGrid) return;
        
        propertyGrid.innerHTML = filteredProperties.map(prop => {
            const isSaved = loggedIn && savedProperties.includes(prop.id);
            
            return `
            <div class="collection-card" data-id="${prop.id}">
                <div class="card-image">
                    <img src="${prop.image}" alt="${prop.name}">
                    <div class="card-tag">${prop.category}</div>
                </div>
                <div class="card-details">
                    <h3><i class="fas ${getIcon(prop.category)}"></i> ${prop.name}</h3>
                    <p class="location"><i class="fas fa-map-marker-alt"></i> ${prop.location}</p>
                    <p class="description">${prop.description.substring(0, 80)}...</p>
                    <div class="features-grid">
                        <span class="feature-item"><i class="fas fa-bed"></i> ${prop.beds} Beds</span>
                        <span class="feature-item"><i class="fas fa-bath"></i> ${prop.baths} Baths</span>
                        <span class="feature-item"><i class="fas fa-vector-square"></i> ${prop.area.split(' ')[0]}</span>
                        <span class="feature-item"><i class="fas fa-tag"></i> ${prop.category}</span>
                    </div>
                    <div class="price">${prop.priceDisplay}</div>
                    <div class="card-actions">
                        <button class="view-details-btn" onclick="viewPropertyDetails(${prop.id})">View Details</button>
                        <button class="save-property-btn ${isSaved ? 'saved' : ''}" onclick="toggleSaveProperty(${prop.id})">
                            <i class="fas ${isSaved ? 'fa-heart' : 'fa-heart-o'}"></i>
                        </button>
                    </div>
                </div>
            </div>
        `}).join('');
    }
    
    function getIcon(category) {
        const icons = {
            'Luxury': 'fa-crown',
            'Modern': 'fa-city',
            'Family': 'fa-tree',
            'Waterfront': 'fa-water',
            'Scenic': 'fa-mountain',
            'Premium': 'fa-crown'
        };
        return icons[category] || 'fa-home';
    }
    
    // ===== VIEW PROPERTY DETAILS =====
    window.viewPropertyDetails = function(id) {
        const property = properties.find(p => p.id === id);
        if (!property) return;
        
        const content = document.getElementById('propertyDetailContent');
        content.innerHTML = `
            <div class="property-detail-grid">
                <div class="property-detail-image">
                    <img src="${property.image}" alt="${property.name}">
                </div>
                <div class="property-detail-info">
                    <h2>${property.name}</h2>
                    <p class="property-detail-location"><i class="fas fa-map-marker-alt"></i> ${property.address}</p>
                    <p class="property-detail-price">${property.priceDisplay}</p>
                    <p class="property-detail-description">${property.description}</p>
                    
                    <h3>Features</h3>
                    <div class="property-detail-features">
                        ${property.features.map(f => `
                            <div class="property-detail-feature">
                                <i class="fas fa-check-circle"></i> ${f}
                            </div>
                        `).join('')}
                    </div>
                    
                    <div class="property-detail-actions">
                        <button class="contact-agent-btn" onclick="contactAgent(${property.id})">Contact Agent</button>
                        <button class="schedule-tour-btn" onclick="scheduleTour(${property.id})">Schedule Tour</button>
                    </div>
                </div>
            </div>
        `;
        
        propertyModal.style.display = 'flex';
    };
    
    window.contactAgent = function(id) {
        if (!loggedIn) {
            alert('Please log in to contact an agent');
            loginModal.style.display = 'flex';
            return;
        }
        alert('Agent will contact you shortly!');
        propertyModal.style.display = 'none';
    };
    
    window.scheduleTour = function(id) {
        if (!loggedIn) {
            alert('Please log in to schedule a tour');
            loginModal.style.display = 'flex';
            return;
        }
        alert('Tour scheduled! Agent will confirm timing.');
        propertyModal.style.display = 'none';
    };
    
    // ===== SAVE PROPERTIES =====
    window.toggleSaveProperty = function(id) {
        if (!loggedIn) {
            alert('Please log in to save properties');
            loginModal.style.display = 'flex';
            return;
        }
        
        const index = savedProperties.indexOf(id);
        if (index === -1) {
            savedProperties.push(id);
            alert('Property saved!');
        } else {
            savedProperties.splice(index, 1);
            alert('Property removed from saved');
        }
        
        // Refresh property grid
        filterProperties();
        updateSavedProperties();
    };
    
    function updateSavedProperties() {
        const savedContainer = document.getElementById('savedPropertiesContent');
        if (!savedContainer) return;
        
        if (!loggedIn || savedProperties.length === 0) {
            savedContainer.innerHTML = `
                <div class="empty-saved">
                    <i class="fas fa-heart"></i>
                    <h3>No saved properties</h3>
                    <p>Save properties to view them here</p>
                </div>
            `;
            return;
        }
        
        const savedProps = properties.filter(p => savedProperties.includes(p.id));
        savedContainer.innerHTML = savedProps.map(prop => `
            <div class="collection-card" data-id="${prop.id}">
                <div class="card-image">
                    <img src="${prop.image}" alt="${prop.name}">
                    <div class="card-tag">${prop.category}</div>
                </div>
                <div class="card-details">
                    <h3>${prop.name}</h3>
                    <p class="location"><i class="fas fa-map-marker-alt"></i> ${prop.location}</p>
                    <p class="price">${prop.priceDisplay}</p>
                    <button class="view-details-btn" onclick="viewPropertyDetails(${prop.id})">View Details</button>
                </div>
            </div>
        `).join('');
    }
    
    // ===== FILTER PROPERTIES =====
    function filterProperties() {
        let filtered = [...properties];
        
        // Filter by search input
        const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
        if (searchTerm) {
            filtered = filtered.filter(p => 
                p.name.toLowerCase().includes(searchTerm) ||
                p.location.toLowerCase().includes(searchTerm) ||
                p.category.toLowerCase().includes(searchTerm)
            );
        }
        
        // Filter by property type
        const type = propertyTypeFilter ? propertyTypeFilter.value : 'all';
        if (type !== 'all') {
            filtered = filtered.filter(p => p.category === type);
        }
        
        // Filter by price
        const price = priceFilter ? priceFilter.value : 'all';
        if (price !== 'all') {
            filtered = filtered.filter(p => {
                if (price === '0-50') return p.price < 5000000;
                if (price === '50-100') return p.price >= 5000000 && p.price < 10000000;
                if (price === '100-200') return p.price >= 10000000 && p.price < 20000000;
                if (price === '200+') return p.price >= 20000000;
                return true;
            });
        }
        
        // Sort
        const sort = sortFilter ? sortFilter.value : 'default';
        if (sort === 'priceLow') {
            filtered.sort((a, b) => a.price - b.price);
        } else if (sort === 'priceHigh') {
            filtered.sort((a, b) => b.price - a.price);
        } else if (sort === 'name') {
            filtered.sort((a, b) => a.name.localeCompare(b.name));
        }
        
        // Update stats
        document.getElementById('totalProperties').textContent = filtered.length + '+';
        
        loadProperties(filtered);
    }
    
    // ===== TAG FILTER =====
    document.querySelectorAll('.tag').forEach(tag => {
        tag.addEventListener('click', function() {
            document.querySelectorAll('.tag').forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            const filter = this.dataset.filter;
            if (propertyTypeFilter) {
                propertyTypeFilter.value = filter === 'all' ? 'all' : filter;
            }
            filterProperties();
        });
    });
    
    // ===== SEARCH =====
    if (searchBtn) {
        searchBtn.addEventListener('click', filterProperties);
    }
    
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') filterProperties();
        });
    }
    
    if (propertyTypeFilter) propertyTypeFilter.addEventListener('change', filterProperties);
    if (priceFilter) priceFilter.addEventListener('change', filterProperties);
    if (sortFilter) sortFilter.addEventListener('change', filterProperties);
    
    // ===== LOAD TESTIMONIALS =====
    function loadTestimonials() {
        const grid = document.getElementById('testimonialsGrid');
        if (!grid) return;
        
        grid.innerHTML = testimonials.map(t => `
            <div class="testimonial-card">
                <div class="testimonial-image">
                    <img src="${t.image}" alt="${t.name}">
                </div>
                <div class="testimonial-content">
                    <h4>${t.name}</h4>
                    <p class="client-title">${t.title}</p>
                    <p>"${t.text}"</p>
                </div>
            </div>
        `).join('');
    }
    
    // ===== LOGO CLICK - REFRESH WITH INITIALIZING =====
    function handleLogoClick(e) {
        e.preventDefault();
        
        initializingOverlay.classList.remove('hidden');
        
        setTimeout(() => {
            initializingOverlay.classList.add('hidden');
            window.scrollTo({ top: 0, behavior: 'smooth' });
            
            navItems.forEach(nav => nav.classList.remove('active'));
            if (homeTrigger) homeTrigger.classList.add('active');
            
            history.pushState(null, null, '#home');
        }, 1000);
    }
    
    if (logoHeader) logoHeader.addEventListener('click', handleLogoClick);
    if (logoFooter) logoFooter.addEventListener('click', handleLogoClick);
    
    // ===== SMOOTH SCROLL FOR NAVIGATION =====
    function smoothScroll(targetId) {
        const target = document.querySelector(targetId);
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    }
    
    // HOME button
    if (homeTrigger) {
        homeTrigger.addEventListener('click', function(e) {
            e.preventDefault();
            smoothScroll('#home');
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
            history.pushState(null, null, '#home');
        });
    }
    
    // Home 2 link
    if (home2Link) {
        home2Link.addEventListener('click', function(e) {
            e.preventDefault();
            smoothScroll('#premium-collections');
        });
    }
    
    // ABOUT button
    if (aboutLink) {
        aboutLink.addEventListener('click', function(e) {
            e.preventDefault();
            smoothScroll('#about');
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
            history.pushState(null, null, '#about');
        });
    }
    
    // SERVICES button
    if (servicesLink) {
        servicesLink.addEventListener('click', function(e) {
            e.preventDefault();
            smoothScroll('#services');
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
            history.pushState(null, null, '#services');
        });
    }
    
    // DASHBOARD button
    if (dashboardLink) {
        dashboardLink.addEventListener('click', function(e) {
            e.preventDefault();
            if (!loggedIn) {
                alert('Please log in to view dashboard');
                loginModal.style.display = 'flex';
                return;
            }
            smoothScroll('#dashboard');
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
            history.pushState(null, null, '#dashboard');
        });
    }
    
    // INVEST button
    if (investLink) {
        investLink.addEventListener('click', function(e) {
            e.preventDefault();
            smoothScroll('#invest');
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
            history.pushState(null, null, '#invest');
        });
    }
    
    // RESOURCES button
    if (resourcesLink) {
        resourcesLink.addEventListener('click', function(e) {
            e.preventDefault();
            smoothScroll('#resources');
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
            history.pushState(null, null, '#resources');
        });
    }
    
    // SAVED link
    if (savedLink) {
        savedLink.addEventListener('click', function(e) {
            e.preventDefault();
            if (!loggedIn) {
                alert('Please log in to view saved properties');
                loginModal.style.display = 'flex';
                return;
            }
            smoothScroll('#saved-properties');
        });
    }
    
    // ===== BROWSER BACK/FORWARD =====
    window.addEventListener('popstate', function() {
        const hash = window.location.hash || '#home';
        const target = document.querySelector(hash);
        
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
        
        navItems.forEach(nav => {
            nav.classList.remove('active');
            if (nav.getAttribute('href') === hash) {
                nav.classList.add('active');
            }
        });
    });
    
    // ===== SHOW 404 PAGE =====
    function show404Page() {
        if (errorPage) {
            errorPage.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        }
    }
    
    function hide404Page() {
        if (errorPage) {
            errorPage.classList.add('hidden');
            document.body.style.overflow = '';
        }
    }
    
    // Footer links show 404
    document.querySelectorAll('.footer-link, .social-link').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            show404Page();
        });
    });
    
    // Go Home button
    if (goHomeBtn) {
        goHomeBtn.addEventListener('click', function() {
            hide404Page();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            navItems.forEach(nav => nav.classList.remove('active'));
            if (homeTrigger) homeTrigger.classList.add('active');
        });
    }
    
    // ===== CONTACT FORM =====
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simple validation
            const name = document.getElementById('contactName');
            const email = document.getElementById('contactEmail');
            const message = document.getElementById('contactMessage');
            
            if (!name.value || !email.value || !message.value) {
                alert('Please fill in all required fields');
                return;
            }
            
            // Show success message
            contactForm.style.display = 'none';
            contactSuccess.classList.remove('hidden');
            
            // Reset form after 3 seconds
            setTimeout(() => {
                contactForm.reset();
                contactForm.style.display = 'block';
                contactSuccess.classList.add('hidden');
            }, 3000);
        });
    }
    
    // ===== MORTGAGE CALCULATOR =====
    window.openMortgageCalculator = function() {
        mortgageModal.style.display = 'flex';
    };
    
    document.getElementById('calculateMortgage')?.addEventListener('click', function() {
        const amount = parseFloat(document.getElementById('loanAmount').value) || 0;
        const rate = parseFloat(document.getElementById('interestRate').value) || 0;
        const years = parseFloat(document.getElementById('loanTerm').value) || 0;
        
        if (amount > 0 && rate > 0 && years > 0) {
            const monthlyRate = rate / 12 / 100;
            const months = years * 12;
            const emi = amount * monthlyRate * Math.pow(1 + monthlyRate, months) / (Math.pow(1 + monthlyRate, months) - 1);
            const totalPayment = emi * months;
            const totalInterest = totalPayment - amount;
            
            document.getElementById('monthlyEMI').textContent = '₹' + emi.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
            document.getElementById('totalInterest').textContent = '₹' + totalInterest.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
            document.getElementById('totalPayment').textContent = '₹' + totalPayment.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
            document.getElementById('mortgageResult').classList.remove('hidden');
        }
    });
    
    // ===== FORM VALIDATION =====
    // Signup validation
    document.getElementById('signupForm')?.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('signupName');
        const email = document.getElementById('signupEmail');
        const phone = document.getElementById('signupPhone');
        const password = document.getElementById('signupPassword');
        const terms = document.getElementById('terms');
        
        let isValid = true;
        
        // Name validation
        if (!name.value.trim()) {
            document.getElementById('nameError').textContent = 'Name is required';
            name.classList.add('error');
            isValid = false;
        } else {
            document.getElementById('nameError').textContent = '';
            name.classList.remove('error');
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email.value.trim()) {
            document.getElementById('emailError').textContent = 'Email is required';
            email.classList.add('error');
            isValid = false;
        } else if (!emailRegex.test(email.value)) {
            document.getElementById('emailError').textContent = 'Invalid email format';
            email.classList.add('error');
            isValid = false;
        } else {
            document.getElementById('emailError').textContent = '';
            email.classList.remove('error');
        }
        
        // Phone validation
        const phoneRegex = /^\d{10}$/;
        if (!phone.value.trim()) {
            document.getElementById('phoneError').textContent = 'Phone is required';
            phone.classList.add('error');
            isValid = false;
        } else if (!phoneRegex.test(phone.value)) {
            document.getElementById('phoneError').textContent = 'Enter 10-digit number';
            phone.classList.add('error');
            isValid = false;
        } else {
            document.getElementById('phoneError').textContent = '';
            phone.classList.remove('error');
        }
        
        // Password validation
        const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
        if (!password.value) {
            document.getElementById('passwordError').textContent = 'Password is required';
            password.classList.add('error');
            isValid = false;
        } else if (!passwordRegex.test(password.value)) {
            document.getElementById('passwordError').textContent = 'Must be 8+ chars with 1 uppercase, 1 number';
            password.classList.add('error');
            isValid = false;
        } else {
            document.getElementById('passwordError').textContent = '';
            password.classList.remove('error');
        }
        
        // Terms validation
        if (!terms.checked) {
            alert('Please agree to the terms');
            isValid = false;
        }
        
        if (isValid) {
            loggedIn = true;
            currentUser = { name: name.value, email: email.value };
            alert('Account created successfully!');
            signupModal.style.display = 'none';
            updateDashboard();
            updateSavedProperties();
        }
    });
    
    // Login validation
    document.getElementById('loginForm')?.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('loginEmail');
        const password = document.getElementById('loginPassword');
        
        let isValid = true;
        
        if (!email.value.trim()) {
            document.getElementById('loginEmailError').textContent = 'Email is required';
            email.classList.add('error');
            isValid = false;
        } else {
            document.getElementById('loginEmailError').textContent = '';
            email.classList.remove('error');
        }
        
        if (!password.value) {
            document.getElementById('loginPasswordError').textContent = 'Password is required';
            password.classList.add('error');
            isValid = false;
        } else {
            document.getElementById('loginPasswordError').textContent = '';
            password.classList.remove('error');
        }
        
        if (isValid) {
            loggedIn = true;
            currentUser = { email: email.value };
            alert('Login successful!');
            loginModal.style.display = 'none';
            updateDashboard();
            updateSavedProperties();
        }
    });
    
    // Forgot password
    document.getElementById('forgotForm')?.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Password reset link sent to your email!');
        forgotModal.style.display = 'none';
    });
    
    // ===== UPDATE DASHBOARD =====
    function updateDashboard() {
        const dashboardContent = document.getElementById('dashboardContent');
        if (!dashboardContent) return;
        
        if (!loggedIn) {
            dashboardContent.innerHTML = `
                <div class="login-prompt">
                    <i class="fas fa-lock"></i>
                    <h3>Dashboard Access Restricted</h3>
                    <p>Please log in to view your dashboard analytics</p>
                    <button class="btn btn-primary" onclick="document.getElementById('loginBtn').click()">Log In</button>
                </div>
            `;
            return;
        }
        
        // Dynamic metrics
        const todayViews = Math.floor(Math.random() * 200) + 250;
        const newListings = Math.floor(Math.random() * 20) + 20;
        const pendingTours = Math.floor(Math.random() * 8) + 4;
        const activeOffers = Math.floor(Math.random() * 10) + 8;
        
        dashboardContent.innerHTML = `
            <div class="dashboard-grid">
                <div class="dashboard-card">
                    <i class="fas fa-eye"></i>
                    <h3>${todayViews}</h3>
                    <p>Today's Views</p>
                </div>
                <div class="dashboard-card">
                    <i class="fas fa-star"></i>
                    <h3>${newListings}</h3>
                    <p>New Listings</p>
                </div>
                <div class="dashboard-card">
                    <i class="fas fa-clock"></i>
                    <h3>${pendingTours}</h3>
                    <p>Pending Tours</p>
                </div>
                <div class="dashboard-card">
                    <i class="fas fa-handshake"></i>
                    <h3>${activeOffers}</h3>
                    <p>Active Offers</p>
                </div>
            </div>
            <div class="activity-feed">
                <h3>Recent Activity</h3>
                <div class="activity-item">
                    <span class="time">Just now</span>
                    <p>You viewed Luxury Villa</p>
                </div>
                <div class="activity-item">
                    <span class="time">2 min ago</span>
                    <p>New listing in your area</p>
                </div>
                <div class="activity-item">
                    <span class="time">1 hour ago</span>
                    <p>Saved Waterfront Property</p>
                </div>
            </div>
        `;
    }
    
    // ===== MODAL FUNCTIONALITY =====
    
    // Open signup modal
    if (signupBtn) {
        signupBtn.addEventListener('click', function(e) {
            e.preventDefault();
            signupModal.style.display = 'flex';
        });
    }
    
    // Open login modal
    if (loginBtn) {
        loginBtn.addEventListener('click', function(e) {
            e.preventDefault();
            loginModal.style.display = 'flex';
        });
    }
    
    // Forgot password link
    document.getElementById('forgotPasswordLink')?.addEventListener('click', function(e) {
        e.preventDefault();
        loginModal.style.display = 'none';
        forgotModal.style.display = 'flex';
    });
    
    // Close modals
    if (closeSignup) closeSignup.addEventListener('click', () => signupModal.style.display = 'none');
    if (closeLogin) closeLogin.addEventListener('click', () => loginModal.style.display = 'none');
    if (closeForgot) closeForgot.addEventListener('click', () => forgotModal.style.display = 'none');
    if (closeMortgage) closeMortgage.addEventListener('click', () => mortgageModal.style.display = 'none');
    if (closePropertyModal) closePropertyModal.addEventListener('click', () => propertyModal.style.display = 'none');
    
    // Back buttons
    if (backFromSignup) backFromSignup.addEventListener('click', () => signupModal.style.display = 'none');
    if (backFromLogin) backFromLogin.addEventListener('click', () => loginModal.style.display = 'none');
    if (backFromForgot) backFromForgot.addEventListener('click', () => {
        forgotModal.style.display = 'none';
        loginModal.style.display = 'flex';
    });
    
    // Switch between modals
    document.getElementById('switchToLogin')?.addEventListener('click', function(e) {
        e.preventDefault();
        signupModal.style.display = 'none';
        loginModal.style.display = 'flex';
    });
    
    document.getElementById('switchToSignup')?.addEventListener('click', function(e) {
        e.preventDefault();
        loginModal.style.display = 'none';
        signupModal.style.display = 'flex';
    });
    
    // Close modals when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === signupModal) signupModal.style.display = 'none';
        if (e.target === loginModal) loginModal.style.display = 'none';
        if (e.target === forgotModal) forgotModal.style.display = 'none';
        if (e.target === mortgageModal) mortgageModal.style.display = 'none';
        if (e.target === propertyModal) propertyModal.style.display = 'none';
        if (e.target === errorPage) hide404Page();
    });
    
    // ===== INITIALIZE MAP =====
    function initMap() {
        const mapContainer = document.getElementById('map');
        if (!mapContainer) return;
        
        const map = L.map('map').setView([11.6643, 78.1460], 11);
        
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors'
        }).addTo(map);
        
        // Add markers for each property
        properties.forEach(prop => {
            const marker = L.marker(prop.coordinates).addTo(map);
            marker.bindPopup(`
                <b>${prop.name}</b><br>
                ${prop.location}<br>
                ${prop.priceDisplay}
            `);
        });
    }
    
    // ===== ACTIVE NAVIGATION ON SCROLL =====
    function setActiveNav() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                navItems.forEach(item => {
                    item.classList.remove('active');
                    if (item.getAttribute('href') === `#${sectionId}`) {
                        item.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', setActiveNav);
    
    // ===== INITIAL LOAD =====
    loadProperties();
    loadTestimonials();
    updateDashboard();
    updateSavedProperties();
    initMap();
    
    // ===== INITIAL ACTIVE STATE =====
    if (window.location.hash === '#home' || !window.location.hash) {
        if (homeTrigger) homeTrigger.classList.add('active');
    }
    
    console.log('Stackly website loaded successfully!');
});
// ===== SCROLL REVEAL ANIMATION =====
(function() {
  const revealEls = document.querySelectorAll(
    '.section-title, .section-subtitle, .collection-card, .invest-card, ' +
    '.resource-card, .service-card, .testimonial-card, .dashboard-card, ' +
    '.about-features .feature-item, .agent-mini, .activity-item'
  );

  revealEls.forEach((el, i) => {
    el.setAttribute('data-reveal', '');
    const col = i % 4;
    if (col > 0) el.setAttribute('data-reveal-delay', String(col));
  });

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  revealEls.forEach(el => io.observe(el));
})();

// ===== HEADER SCROLL CLASS =====
window.addEventListener('scroll', function() {
  const header = document.querySelector('header');
  if (header) {
    header.classList.toggle('scrolled', window.scrollY > 60);
  }
}, { passive: true });
