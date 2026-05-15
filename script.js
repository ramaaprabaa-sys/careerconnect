// ===== JOB DATA =====
const jobsData = [
    {
        id: 1,
        title: "Front-End Developer",
        company: "TechNova Solutions",
        location: "Remote",
        salary: "$80k - $100k",
        experience: "2-4 Yrs",
        category: "development",
        type: "Full-time",
        desc: "Looking for an experienced React developer to build stunning user interfaces."
    },
    {
        id: 2,
        title: "Back-End Developer",
        company: "DataSync Corp",
        location: "New York, NY",
        salary: "$90k - $120k",
        experience: "3-5 Yrs",
        category: "development",
        type: "Full-time",
        desc: "Seeking a Node.js expert to scale our backend infrastructure and APIs."
    },
    {
        id: 3,
        title: "UI/UX Designer",
        company: "CreativeEdge Agency",
        location: "San Francisco, CA",
        salary: "$75k - $95k",
        experience: "1-3 Yrs",
        category: "design",
        type: "Contract",
        desc: "Design intuitive and beautiful user experiences for web and mobile apps."
    },
    {
        id: 4,
        title: "Data Analyst",
        company: "QuantMetrics",
        location: "Remote",
        salary: "$70k - $90k",
        experience: "2+ Yrs",
        category: "data",
        type: "Full-time",
        desc: "Analyze large datasets to extract actionable business insights."
    },
    {
        id: 5,
        title: "Full Stack Developer",
        company: "StartupHub",
        location: "Austin, TX",
        salary: "$100k - $130k",
        experience: "4-6 Yrs",
        category: "development",
        type: "Full-time",
        desc: "End-to-end web application development using MERN stack."
    },
    {
        id: 6,
        title: "Software Tester",
        company: "QualityAssure Inc.",
        location: "Remote",
        salary: "$60k - $80k",
        experience: "1-3 Yrs",
        category: "development",
        type: "Full-time",
        desc: "Implement automated testing and assure software quality before release."
    }
];

// ===== DOM ELEMENTS =====
document.addEventListener('DOMContentLoaded', () => {
    // Auth Elements
    const btnLogin = document.getElementById('btn-login');
    const btnLogout = document.getElementById('btn-logout');
    const userMenu = document.getElementById('user-menu');
    const navProfile = document.getElementById('nav-profile');
    const profileName = document.getElementById('profile-name');
    const profileEmail = document.getElementById('profile-email');
    
    // Form Elements
    const appForm = document.getElementById('application-form');
    const resumeInput = document.getElementById('resume');
    const fileNameDisplay = document.getElementById('file-name-display');
    const btnReset = document.getElementById('btn-reset');
    
    // Modals & Toasts
    const toastContainer = document.getElementById('toast-container');
    const successModal = document.getElementById('success-modal');
    const btnCloseModal = document.getElementById('btn-close-modal');
    
    // Jobs & Profile Sections
    const jobList = document.getElementById('job-list');
    const searchInput = document.getElementById('job-search');
    const filterSelect = document.getElementById('job-filter');
    
    const profileDetailsContainer = document.getElementById('profile-details-container');
    const noAppMsg = document.getElementById('no-application-msg');
    const btnDownloadPdf = document.getElementById('btn-download-pdf');

    // ===== AUTHENTICATION SYSTEM (Fake Login) =====
    const checkLoginStatus = () => {
        const user = JSON.parse(localStorage.getItem('careerConnectUser'));
        if (user) {
            btnLogin.classList.add('hidden');
            userMenu.classList.remove('hidden');
            navProfile.classList.remove('hidden');
            
            // Set nav user details
            document.getElementById('user-name').textContent = user.name;
            document.getElementById('user-avatar').src = user.avatar;
            
            // Set profile section headers
            profileName.textContent = user.name;
            profileEmail.textContent = user.email;
            document.getElementById('profile-img').src = user.avatar;
            
            loadProfileData();
        } else {
            btnLogin.classList.remove('hidden');
            userMenu.classList.add('hidden');
            navProfile.classList.add('hidden');
            
            profileName.textContent = "Not Logged In";
            profileEmail.textContent = "Please sign in to view your details";
            
            profileDetailsContainer.classList.add('hidden');
            noAppMsg.classList.remove('hidden');
            btnDownloadPdf.disabled = true;
        }
    };

    btnLogin.addEventListener('click', () => {
        showToast('Signing in with Google...', 'success');
        
        // Simulate API call delay
        setTimeout(() => {
            const mockUser = {
                id: '123456',
                name: 'John Doe',
                email: 'john.doe@example.com',
                avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=3a86ff&color=fff&size=150'
            };
            localStorage.setItem('careerConnectUser', JSON.stringify(mockUser));
            checkLoginStatus();
            showToast('Successfully logged in!', 'success');
        }, 1000);
    });

    btnLogout.addEventListener('click', () => {
        localStorage.removeItem('careerConnectUser');
        checkLoginStatus();
        showToast('Logged out successfully', 'success');
    });

    // ===== JOBS RENDERING & FILTERING =====
    const renderJobs = (jobs) => {
        jobList.innerHTML = '';
        if (jobs.length === 0) {
            jobList.innerHTML = '<p style="color: var(--text-muted); grid-column: 1/-1; text-align: center;">No jobs found matching your criteria.</p>';
            return;
        }

        jobs.forEach((job, index) => {
            const card = document.createElement('div');
            card.className = 'glass-card job-card fade-in';
            // Stagger animation delay
            card.style.animationDelay = `${index * 0.1}s`;
            // Trigger animation
            setTimeout(() => card.classList.add('visible'), 50);

            card.innerHTML = `
                <div class="job-card-header">
                    <div>
                        <h3 class="job-title">${job.title}</h3>
                        <p class="company-name">${job.company}</p>
                    </div>
                    <div class="badge"><i class="fa-solid fa-location-dot"></i> ${job.location}</div>
                </div>
                <div class="job-badges">
                    <span class="badge"><i class="fa-solid fa-clock"></i> ${job.type}</span>
                    <span class="badge"><i class="fa-solid fa-briefcase"></i> ${job.experience}</span>
                </div>
                <p class="job-desc">${job.desc}</p>
                <div class="job-footer">
                    <span class="salary">${job.salary}</span>
                    <a href="#apply" class="btn btn-primary" onclick="setJobRole('${job.title}')">Apply</a>
                </div>
            `;
            jobList.appendChild(card);
        });
    };

    const filterJobs = () => {
        const searchTerm = searchInput.value.toLowerCase();
        const category = filterSelect.value;
        
        document.getElementById('loading-jobs').classList.remove('hidden');
        jobList.innerHTML = '';
        
        setTimeout(() => {
            const filtered = jobsData.filter(job => {
                const matchesSearch = job.title.toLowerCase().includes(searchTerm) || 
                                      job.company.toLowerCase().includes(searchTerm) ||
                                      job.desc.toLowerCase().includes(searchTerm);
                const matchesCategory = category === 'all' || job.category === category;
                return matchesSearch && matchesCategory;
            });
            
            document.getElementById('loading-jobs').classList.add('hidden');
            renderJobs(filtered);
        }, 500); // Simulate network latency
    };

    searchInput.addEventListener('input', filterJobs);
    filterSelect.addEventListener('change', filterJobs);

    // Initial render
    renderJobs(jobsData);
    
    // Expose setJobRole globally for apply buttons
    window.setJobRole = (role) => {
        const roleSelect = document.getElementById('preferredRole');
        if(roleSelect) {
            roleSelect.value = role;
        }
    };


    // ===== FORM VALIDATION & SUBMISSION =====
    
    // File upload display logic
    resumeInput.addEventListener('change', function(e) {
        if(this.files && this.files.length > 0) {
            const file = this.files[0];
            if(file.type !== "application/pdf") {
                showError('resume', 'Only PDF files are allowed');
                this.value = '';
                fileNameDisplay.textContent = 'Choose a PDF file...';
            } else {
                clearError('resume');
                fileNameDisplay.textContent = file.name;
                fileNameDisplay.style.color = 'var(--text-light)';
            }
        }
    });

    const showError = (fieldId, message) => {
        const errorDiv = document.getElementById(`err-${fieldId}`);
        const input = document.getElementById(fieldId);
        if(errorDiv) errorDiv.textContent = message;
        if(input) input.classList.add('invalid');
    };

    const clearError = (fieldId) => {
        const errorDiv = document.getElementById(`err-${fieldId}`);
        const input = document.getElementById(fieldId);
        if(errorDiv) errorDiv.textContent = '';
        if(input) input.classList.remove('invalid');
    };

    const clearAllErrors = () => {
        document.querySelectorAll('.error-msg').forEach(el => el.textContent = '');
        document.querySelectorAll('.invalid').forEach(el => el.classList.remove('invalid'));
    };

    const validateForm = () => {
        let isValid = true;
        clearAllErrors();

        // Regex
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;

        const getValue = id => document.getElementById(id).value.trim();

        // Full Name
        if(getValue('fullName') === '') { showError('fullName', 'Full name is required'); isValid = false; }
        
        // Email
        const email = getValue('email');
        if(email === '') { showError('email', 'Email is required'); isValid = false; }
        else if(!emailRegex.test(email)) { showError('email', 'Invalid email format'); isValid = false; }
        
        // Phone
        const phone = getValue('phone');
        if(phone === '') { showError('phone', 'Phone number is required'); isValid = false; }
        else if(!phoneRegex.test(phone)) { showError('phone', 'Invalid phone number'); isValid = false; }
        
        // Dropdowns & dates
        if(getValue('gender') === '') { showError('gender', 'Please select a gender'); isValid = false; }
        if(getValue('dob') === '') { showError('dob', 'Date of birth is required'); isValid = false; }
        if(getValue('qualification') === '') { showError('qualification', 'Qualification is required'); isValid = false; }
        if(getValue('preferredRole') === '') { showError('preferredRole', 'Preferred role is required'); isValid = false; }
        
        // Experience & Skills
        if(getValue('experience') === '') { showError('experience', 'Experience is required'); isValid = false; }
        if(getValue('skills') === '') { showError('skills', 'Skills are required'); isValid = false; }
        
        // LinkedIn
        const linkedin = getValue('linkedin');
        if(linkedin === '') { showError('linkedin', 'LinkedIn profile is required'); isValid = false; }
        else if(!linkedin.includes('linkedin.com')) { showError('linkedin', 'Must be a valid LinkedIn URL'); isValid = false; }
        
        // Joining Date
        if(getValue('joiningDate') === '') { showError('joiningDate', 'Available joining date is required'); isValid = false; }
        
        // Resume
        if(resumeInput.files.length === 0) { showError('resume', 'Please upload your resume (PDF)'); isValid = false; }
        
        // Declaration
        const declaration = document.getElementById('declaration');
        if(!declaration.checked) { showError('declaration', 'You must accept the declaration'); isValid = false; }

        return isValid;
    };

    appForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        if(!localStorage.getItem('careerConnectUser')) {
            showToast('Please sign in to submit your application', 'error');
            return;
        }

        if(validateForm()) {
            // Collect Data
            const formData = new FormData(appForm);
            const applicationData = Object.fromEntries(formData.entries());
            
            // Remove full file object, just store filename for fake demo
            if(resumeInput.files.length > 0) {
                applicationData.resumeName = resumeInput.files[0].name;
            }

            // Save to localStorage
            localStorage.setItem('careerConnectApplication', JSON.stringify(applicationData));
            
            // Show Success
            successModal.classList.remove('hidden');
            appForm.reset();
            fileNameDisplay.textContent = 'Choose a PDF file...';
            
            // Update Profile view
            loadProfileData();
        } else {
            showToast('Please fix the errors in the form', 'error');
        }
    });

    btnReset.addEventListener('click', () => {
        appForm.reset();
        clearAllErrors();
        fileNameDisplay.textContent = 'Choose a PDF file...';
    });


    // ===== PROFILE LOGIC =====
    function loadProfileData() {
        const appDataStr = localStorage.getItem('careerConnectApplication');
        const user = JSON.parse(localStorage.getItem('careerConnectUser'));
        
        if(!user) return; // Not logged in
        
        if(appDataStr) {
            const data = JSON.parse(appDataStr);
            
            // Populate Details
            document.getElementById('prof-qualification').textContent = data.qualification.toUpperCase();
            document.getElementById('prof-skills').textContent = data.skills;
            document.getElementById('prof-experience').textContent = data.experience;
            document.getElementById('prof-role').textContent = data.preferredRole;
            document.getElementById('prof-salary').textContent = data.salary || 'Not specified';
            document.getElementById('prof-joining').textContent = data.joiningDate;
            document.getElementById('prof-phone').textContent = data.phone;
            
            const lnk = document.getElementById('prof-linkedin');
            lnk.href = data.linkedin;
            lnk.textContent = 'View LinkedIn';
            
            const port = document.getElementById('prof-portfolio');
            if(data.portfolio) {
                port.href = data.portfolio;
                port.textContent = 'View Portfolio';
            } else {
                port.textContent = 'Not provided';
                port.removeAttribute('href');
            }

            // Toggle Visibility
            noAppMsg.classList.add('hidden');
            profileDetailsContainer.classList.remove('hidden');
            btnDownloadPdf.disabled = false;
        } else {
            noAppMsg.classList.remove('hidden');
            profileDetailsContainer.classList.add('hidden');
            btnDownloadPdf.disabled = true;
        }
    }

    // PDF Download using window.print() 
    btnDownloadPdf.addEventListener('click', () => {
        // Use browser's native print to save as PDF
        window.print();
    });

    // ===== UI UTILITIES =====
    btnCloseModal.addEventListener('click', () => {
        successModal.classList.add('hidden');
        // Scroll to profile
        document.getElementById('profile').scrollIntoView();
    });

    function showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        const icon = type === 'success' ? '<i class="fa-solid fa-check-circle"></i>' : '<i class="fa-solid fa-circle-exclamation"></i>';
        
        toast.innerHTML = `${icon} <span>${message}</span>`;
        toastContainer.appendChild(toast);
        
        setTimeout(() => {
            toast.style.animation = 'slideInRight 0.3s forwards reverse';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    // Scroll Animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('.navbar');
        if(window.scrollY > 50) {
            nav.style.background = 'rgba(10, 15, 28, 0.9)';
        } else {
            nav.style.background = 'var(--glass-bg)';
        }
    });

    // Init checks
    checkLoginStatus();
});
