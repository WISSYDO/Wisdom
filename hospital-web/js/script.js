// Hospital Website JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initMobileMenu();
    initAppointmentForm();
    initDateMin();
    initSmoothScroll();
});

/* =========================================
   Mobile Menu Toggle
   ========================================= */
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
        });

        // Close mobile menu when clicking a link
        const links = document.querySelectorAll('.nav-links a');
        links.forEach(link => {
            link.addEventListener('click', function() {
                navLinks.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }
}

/* =========================================
   Appointment Form Handling
   ========================================= */
function initAppointmentForm() {
    const form = document.getElementById('appointmentForm');
    const modal = document.getElementById('successModal');

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const doctor = document.getElementById('doctor').value;
            const date = document.getElementById('date').value;
            const time = document.getElementById('time').value;
            const message = document.getElementById('message').value;

            // Basic validation
            if (!name || !email || !phone || !doctor || !date || !time) {
                alert('Please fill in all required fields.');
                return;
            }

            // Simulate form submission (replace with actual API call)
            console.log('Appointment Request:', {
                name, email, phone, doctor, date, time, message
            });

            // Show success modal
            if (modal) {
                modal.style.display = 'flex';
            }

            // Reset form
            form.reset();
        });
    }
}

/* =========================================
   Book Appointment from Doctor Card
   ========================================= */
function bookAppointment(doctorName) {
    // Scroll to appointment section
    const appointmentSection = document.getElementById('appointment');
    if (appointmentSection) {
        appointmentSection.scrollIntoView({ behavior: 'smooth' });
    }

    // Pre-select the doctor in the dropdown
    const doctorSelect = document.getElementById('doctor');
    if (doctorSelect) {
        setTimeout(function() {
            for (let i = 0; i < doctorSelect.options.length; i++) {
                if (doctorSelect.options[i].value === doctorName) {
                    doctorSelect.selectedIndex = i;
                    break;
                }
            }
        }, 500);
    }
}

/* =========================================
   Close Success Modal
   ========================================= */
function closeModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Close modal when clicking outside
window.addEventListener('click', function(e) {
    const modal = document.getElementById('successModal');
    if (modal && e.target === modal) {
        modal.style.display = 'none';
    }
});

/* =========================================
   Set Minimum Date for Appointment
   ========================================= */
function initDateMin() {
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }
}

/* =========================================
   Smooth Scroll for Navigation
   ========================================= */
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                e.preventDefault();
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

/* =========================================
   Header Scroll Effect
   ========================================= */
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.style.padding = '10px 20px';
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
        } else {
            navbar.style.padding = '15px 20px';
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        }
    }
});