// Initialize Lucide Icons
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    initTheme();
    initMobileMenu();
    initNavbarScroll();
    initTerminalSimulation();
    initProjectFilter();
    initContactForm();
    initScrollSpy();
});

// 1. Theme Management (Dark / Light Mode)
function initTheme() {
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const htmlElement = document.documentElement;
    
    // Check local storage or system preferences
    const storedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (storedTheme) {
        htmlElement.setAttribute('data-theme', storedTheme);
    } else {
        htmlElement.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
    }
    
    updateThemeToggleUI();

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeToggleUI();
    });
}

function updateThemeToggleUI() {
    // Redraw Lucide icons so they adjust correctly
    lucide.createIcons();
}

// 2. Mobile Navigation Menu
function initMobileMenu() {
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const menuIcon = document.getElementById('menu-icon');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!mobileMenuToggle || !navMenu) return;

    mobileMenuToggle.addEventListener('click', () => {
        const isOpen = navMenu.classList.toggle('open');
        
        // Update menu icon
        if (isOpen) {
            menuIcon.setAttribute('data-lucide', 'x');
        } else {
            menuIcon.setAttribute('data-lucide', 'menu');
        }
        lucide.createIcons();
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
            menuIcon.setAttribute('data-lucide', 'menu');
            lucide.createIcons();
        });
    });
}

// 3. Navbar scroll effect
function initNavbarScroll() {
    const header = document.getElementById('main-header');
    if (!header) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// 4. DevOps Terminal Simulation
async function initTerminalSimulation() {
    const screen = document.getElementById('terminal-screen');
    if (!screen) return;

    // Command workflow configuration
    const scripts = [
        {
            cmd: "docker build -t krishna/mern-api:2.0 .",
            outputs: [
                { text: "Sending build context to Docker daemon  3.51MB", type: "system" },
                { text: "Step 1/6 : FROM node:18-alpine", type: "system" },
                { text: " ---> 5bf3cef08779", type: "system" },
                { text: "Step 2/6 : WORKDIR /usr/src/app", type: "system" },
                { text: " ---> Using cache", type: "system" },
                { text: "Step 3/6 : COPY package*.json ./", type: "system" },
                { text: "Step 4/6 : RUN npm ci --only=production", type: "system" },
                { text: " ---> Running in fbc2a9bd6b8c", type: "system" },
                { text: "added 142 packages in 3.42s", type: "system" },
                { text: "Successfully built a8d29c812d4f", type: "success" },
                { text: "Successfully tagged krishna/mern-api:2.0", type: "success" }
            ],
            postWait: 1500
        },
        {
            cmd: "terraform plan",
            outputs: [
                { text: "Retrieving state...", type: "system" },
                { text: "Refreshing terraform state in-memory...", type: "system" },
                { text: "aws_security_group.web_traffic: Refreshing state... [ID: sg-08e01bf]", type: "system" },
                { text: "aws_ecs_service.app_service: Refreshing state... [ID: arn:aws:ecs:ap-south-1...]", type: "system" },
                { text: "", type: "system" },
                { text: "Terraform will perform the following actions:", type: "system" },
                { text: "  ~ aws_ecs_task_definition.app_task", type: "warning" },
                { text: "      container_definitions: \"[...mern-api:1.0 -> mern-api:2.0...]\"", type: "warning" },
                { text: "", type: "system" },
                { text: "Plan: 0 to add, 1 to change, 0 to destroy.", type: "success" }
            ],
            postWait: 2000
        },
        {
            cmd: "kubectl set image deployment/mern-api mern-api=krishna/mern-api:2.0",
            outputs: [
                { text: "deployment.apps/mern-api image updated", type: "success" }
            ],
            postWait: 1000
        },
        {
            cmd: "kubectl rollout status deployment/mern-api",
            outputs: [
                { text: "Waiting for deployment \"mern-api\" rollout to finish: 1 old replicas are pending termination...", type: "system" },
                { text: "Waiting for deployment \"mern-api\" rollout to finish: 2 of 3 updated replicas are available...", type: "system" },
                { text: "deployment \"mern-api\" successfully rolled out", type: "success" }
            ],
            postWait: 1500
        },
        {
            cmd: "curl -sI https://krishna.dev/health",
            outputs: [
                { text: "HTTP/2 200 OK", type: "success" },
                { text: "server: Cloudflare", type: "system" },
                { text: "content-type: application/json", type: "system" },
                { text: "x-powered-by: Express", type: "system" },
                { text: "{\"status\":\"UP\",\"db\":\"connected\",\"k8s_node\":\"aws-eks-node-3\"}", type: "success" }
            ],
            postWait: 3000
        }
    ];

    const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

    // Clear initial state
    screen.innerHTML = '';

    // Standard initial terminal greeting
    const welcomeLines = [
        "Krishna DevOps Terminal v1.0.2-LTS",
        "Initializing SSH secure link to node ap-south-1.aws.com...",
        "Connection status: SECURE"
    ];

    for (const line of welcomeLines) {
        const p = document.createElement('div');
        p.className = 'terminal-line system-out';
        p.textContent = line;
        screen.appendChild(p);
        await sleep(200);
    }
    
    // Add empty space
    const space = document.createElement('div');
    space.className = 'terminal-line';
    screen.appendChild(space);

    // Infinite terminal execution loop
    while (true) {
        for (const stage of scripts) {
            // Create prompt row
            const line = document.createElement('div');
            line.className = 'terminal-line';
            line.innerHTML = `<span class="terminal-prompt">krishna@aws:~$</span> <span class="command-text"></span><span class="terminal-cursor">█</span>`;
            screen.appendChild(line);
            screen.scrollTop = screen.scrollHeight;

            const textSpan = line.querySelector('.command-text');
            const cursorSpan = line.querySelector('.terminal-cursor');

            // Type command character by character
            for (let i = 0; i < stage.cmd.length; i++) {
                textSpan.textContent += stage.cmd[i];
                await sleep(50 + Math.random() * 40); // natural typing delays
            }

            // Command execution delay
            cursorSpan.remove(); // Remove cursor from command line
            await sleep(400);

            // Print commands response lines
            for (const out of stage.outputs) {
                const outLine = document.createElement('div');
                
                if (out.type === 'success') {
                    outLine.className = 'terminal-line system-out text-success';
                } else if (out.type === 'warning') {
                    outLine.className = 'terminal-line system-out text-warning';
                } else if (out.type === 'error') {
                    outLine.className = 'terminal-line system-out text-error';
                } else {
                    outLine.className = 'terminal-line system-out';
                }

                outLine.textContent = out.text;
                screen.appendChild(outLine);
                screen.scrollTop = screen.scrollHeight;
                await sleep(150 + Math.random() * 100);
            }

            // Keep screen from over-expanding
            while (screen.children.length > 25) {
                screen.removeChild(screen.firstChild);
            }

            await sleep(stage.postWait);
        }

        // Cycle complete reset
        screen.innerHTML = '';
        const reloadLine = document.createElement('div');
        reloadLine.className = 'terminal-line system-out text-warning';
        reloadLine.textContent = '--- Pipeline deployment successful. Restarting diagnostic loop ---';
        screen.appendChild(reloadLine);
        await sleep(2000);
    }
}

// 5. Portfolio Project Filter Tabs
function initProjectFilter() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const projectCards = document.querySelectorAll('.project-card');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Toggle active tab buttons
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            // Filter project cards
            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'flex';
                    // Trigger a micro-animation fade
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.95) translateY(5px)';
                    setTimeout(() => {
                        card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1) translateY(0)';
                    }, 50);
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// 6. Contact Form Processing
function initContactForm() {
    const form = document.getElementById('portfolio-contact-form');
    const statusMsg = document.getElementById('form-status-message');
    const submitBtn = document.getElementById('form-submit-btn');

    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const submitText = submitBtn.querySelector('span');
        const submitIcon = submitBtn.querySelector('i');
        const originalText = submitText.textContent;

        // Change submit status visual
        submitBtn.disabled = true;
        submitText.textContent = "Sending...";
        submitIcon.setAttribute('data-lucide', 'loader-2');
        submitIcon.classList.add('spinning');
        lucide.createIcons();

        // Collect inputs
        const formData = {
            name: document.getElementById('form-name').value,
            email: document.getElementById('form-email').value,
            subject: document.getElementById('form-subject').value,
            message: document.getElementById('form-message').value
        };

        // Simulated submission
        setTimeout(() => {
            // Visual reset
            submitBtn.disabled = false;
            submitText.textContent = originalText;
            submitIcon.setAttribute('data-lucide', 'send');
            submitIcon.classList.remove('spinning');
            lucide.createIcons();

            // Display success status
            statusMsg.textContent = "Thank you! Your message has been sent successfully.";
            statusMsg.style.color = "var(--terminal-success)";
            
            // Clear form fields
            form.reset();

            // Clear status message after delay
            setTimeout(() => {
                statusMsg.textContent = "";
            }, 6000);
        }, 1500);
    });
}

// 7. ScrollSpy (Active Navigation Link Highlighting)
function initScrollSpy() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let currentSectionId = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            // Adjust threshold offset for top navbar height
            if (window.scrollY >= (sectionTop - 150)) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });
}
