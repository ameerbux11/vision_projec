// Toggle second navigation bar
    function toggleSecondBar() {
      const secondBar = document.getElementById('second-bar');
      const arrow = document.querySelector('.click-toggle i');
      
      secondBar.classList.toggle('hidden');
      
      if (secondBar.classList.contains('hidden')) {
        arrow.classList.remove('fa-angle-down');
        arrow.classList.add('fa-angle-up');
      } else {
        arrow.classList.remove('fa-angle-up');
        arrow.classList.add('fa-angle-down');
      }
    }
    
    // Toggle search input
    function toggleSearch() {
      const searchInput = document.getElementById('search-input');
      searchInput.classList.toggle('active');
      
      if (searchInput.classList.contains('active')) {
        searchInput.focus();
      }
    }
    
    // Toggle login (placeholder)
    function toggleLogin() {
      alert('Login functionality would be implemented here.');
      // Implementation would go here
    }
    
    // Toggle signup (placeholder)
    function toggleSignup() {
      alert('Signup functionality would be implemented here.');
      // Implementation would go here
    }
    
    // Open career sidebar
    function openSidebar() {
      document.getElementById('career-sidebar').classList.add('active');
    }
    
    // Close career sidebar
    function closeSidebar() {
      document.getElementById('career-sidebar').classList.remove('active');
    }
    
    // Close sidebar when clicking outside
    document.addEventListener('click', function(event) {
      const sidebar = document.getElementById('career-sidebar');
      const careerBtn = document.querySelector('.btn.career');
      
      if (!sidebar.contains(event.target) && event.target !== careerBtn && !careerBtn.contains(event.target)) {
        closeSidebar();
      }
    });

    // Function to select a subject and show the option buttons
    function selectSubject(subject) {
      // Update the selected subject text
      document.getElementById('subject-name').textContent = subject;
      
      // Show the selected subject div
      document.getElementById('selected-subject').classList.add('active');
      
      // Show the option buttons
      document.getElementById('option-buttons').classList.add('active');
      
      // Scroll to the top of the sidebar to show the selection and buttons
      document.getElementById('career-sidebar').scrollTop = 0;
    }
    
    // Function to handle option selection (Taking or Giving)
    function selectOption(option) {
      const subject = document.getElementById('subject-name').textContent;
      if (option === 'Giving') {
          window.location.href = `interviewer.html?course=${encodeURIComponent(subject)}`;
      } else if (option === 'Taking') {
          window.location.href = `game.html?course=${encodeURIComponent(subject)}`;
      }
    }
    function selectOption() {
  window.location.href = page;
}

  function startTaking(page) {
    window.location.href = 'game.html'; // "Start Practicing" -> game.html
  }

  function startGiving(page) {
    window.location.href = 'interviewer.html'; // "Start Interviewing" -> interviewer.html
  }
  


    // Contact Form Handling
        document.addEventListener('DOMContentLoaded', function() {
            const contactForm = document.getElementById('contactForm');
            const successMessage = document.getElementById('successMessage');
            
            // Form submission handler
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Get form data
                const formData = {
                    name: document.getElementById('name').value,
                    email: document.getElementById('email').value,
                    subject: document.getElementById('subject').value,
                    message: document.getElementById('message').value
                };
                
                // Simple validation
                if (!formData.name || !formData.email || !formData.subject || !formData.message) {
                    alert('Please fill in all fields');
                    return;
                }
                
                // Email validation
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(formData.email)) {
                    alert('Please enter a valid email address');
                    return;
                }
                
                // Simulate form submission (in a real app, you would send to a server)
                console.log('Form submitted:', formData);
                
                // Show success message
                successMessage.style.display = 'block';
                
                // Reset form
                contactForm.reset();
                
                // Hide success message after 5 seconds
                setTimeout(function() {
                    successMessage.style.display = 'none';
                }, 5000);
            });
            
            // FAQ Toggle Functionality
            const faqQuestions = document.querySelectorAll('.faq-question');
            
            faqQuestions.forEach(question => {
                question.addEventListener('click', function() {
                    // Toggle active class on the answer
                    const answer = this.nextElementSibling;
                    answer.classList.toggle('active');
                    
                    // Toggle icon
                    const icon = this.querySelector('i');
                    if (answer.classList.contains('active')) {
                        icon.classList.remove('fa-chevron-down');
                        icon.classList.add('fa-chevron-up');
                    } else {
                        icon.classList.remove('fa-chevron-up');
                        icon.classList.add('fa-chevron-down');
                    }
                    
                    // Close other FAQ answers (optional)
                    // faqQuestions.forEach(otherQuestion => {
                    //     if (otherQuestion !== this) {
                    //         const otherAnswer = otherQuestion.nextElementSibling;
                    //         otherAnswer.classList.remove('active');
                    //         const otherIcon = otherQuestion.querySelector('i');
                    //         otherIcon.classList.remove('fa-chevron-up');
                    //         otherIcon.classList.add('fa-chevron-down');
                    //     }
                    // });
                });
            });
            
            // Interactive Map Placeholder (if you want to add functionality)
            const mapPlaceholder = document.querySelector('.map-placeholder');
            if (mapPlaceholder) {
                mapPlaceholder.addEventListener('click', function() {
                    alert('In a real implementation, this would open an interactive map.');
                });
            }
            
            // Add smooth scrolling for anchor links (if any)
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function(e) {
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
        });





          const canvas = document.getElementById("particles");
    const ctx = canvas.getContext("2d");
    const toggleBtn = document.getElementById("toggleBtn");
    const sidebar = document.getElementById("career-sidebar");
    const takingList = document.getElementById("taking-subjects");
    const givingList = document.getElementById("giving-subjects");
    const sidebarTitle = document.getElementById("sidebar-title");
    const body = document.body;

    let particlesArray;
    let showingTaking = true;

    // Particle colors based on theme
    const colors = { 
      dark: "#00faff", 
      light: "#ff8800" 
    };
    
    // Set initial theme
    let theme = body.classList.contains("dark-mode") ? "dark" : "light";

    // resize
    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    // particle class
    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        // Increased particle size from 2 to 3.5
        this.size = 3.5;
        this.speedX = (Math.random() - 0.5) * 1;
        this.speedY = (Math.random() - 0.5) * 1;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
      }
      draw() {
        ctx.fillStyle = colors[theme];
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.closePath();
        ctx.fill();
      }
    }

    function init() {
      particlesArray = [];
      for (let i = 0; i < 80; i++) {
        particlesArray.push(new Particle());
      }
    }

    function animate() {
      // Set canvas background to match body background
      ctx.fillStyle = getComputedStyle(document.body).getPropertyValue('--light');
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      for (let p of particlesArray) {
        p.update();
        p.draw();
      }
      requestAnimationFrame(animate);
    }

    // Update particle colors when theme changes
    function updateParticleColors() {
      theme = body.classList.contains("dark-mode") ? "dark" : "light";
    }

    // Toggle button functionality for Taking/Giving mode
    let isGivingMode = false;
    
    toggleBtn.addEventListener('click', function() {
      isGivingMode = !isGivingMode;
      
      if (isGivingMode) {
        // Switch to Giving mode (light theme)
        takingList.style.display = 'none';
        givingList.style.display = 'block';
        sidebarTitle.textContent = 'Giving Subjects';
        body.classList.remove('dark-mode');
        toggleBtn.textContent = 'Show Taking Subjects';
      } else {
        // Switch to Taking mode (dark theme)
        givingList.style.display = 'none';
        takingList.style.display = 'block';
        sidebarTitle.textContent = 'Taking Subjects';
        body.classList.add('dark-mode');
        toggleBtn.textContent = 'Show Giving Subjects';
      }
      
      // Update particle colors
      updateParticleColors();
      
      // Keep the sidebar open when switching modes
      openSidebar();
    });

    // Initialize particles and animation
    init();
    animate();

    // Toggle second navigation bar
    function toggleSecondBar() {
      const secondBar = document.getElementById('second-bar');
      const arrow = document.querySelector('.click-toggle i');
      
      secondBar.classList.toggle('hidden');
      
      if (secondBar.classList.contains('hidden')) {
        arrow.classList.remove('fa-angle-down');
        arrow.classList.add('fa-angle-up');
      } else {
        arrow.classList.remove('fa-angle-up');
        arrow.classList.add('fa-angle-down');
      }
    }
    
    // Toggle search input
    function toggleSearch() {
      const searchInput = document.getElementById('search-input');
      searchInput.classList.toggle('active');
      
      if (searchInput.classList.contains('active')) {
        searchInput.focus();
      }
    }
    
    // Toggle login (placeholder)
    function toggleLogin() {
      alert('Login functionality would be implemented here.');
      // Implementation would go here
    }
    
    // Toggle signup (placeholder)
    function toggleSignup() {
      alert('Signup functionality would be implemented here.');
      // Implementation would go here
    }
    
    // Open career sidebar
    function openSidebar() {
      document.getElementById('career-sidebar').classList.add('active');
    }
    
    // Close career sidebar
    function closeSidebar() {
      document.getElementById('career-sidebar').classList.remove('active');
    }
    
    // Close sidebar when clicking outside
    document.addEventListener('click', function(event) {
      const sidebar = document.getElementById('career-sidebar');
      const careerBtn = document.querySelector('.btn.career');
      const toggleBtn = document.getElementById('toggleBtn');
      
      // Check if click is outside of sidebar, not on career button, and not on toggle button
      if (!sidebar.contains(event.target) && 
          event.target !== careerBtn && 
          !careerBtn.contains(event.target) &&
          event.target !== toggleBtn && 
          !toggleBtn.contains(event.target)) {
        closeSidebar();
      }
    });



    