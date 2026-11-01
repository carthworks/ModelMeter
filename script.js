document.addEventListener('DOMContentLoaded', () => {
    // 1. Navbar scroll state
    const navbar = document.getElementById('navbar');
    const handleScroll = () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // 2. Mobile navigation menu toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.getElementById('nav-links');
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('open');
            mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
        });
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('open');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // 3. Intersection Observer for scroll fade-up animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

    // 4. Smooth scrolling for internal anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (!targetId || targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const navHeight = navbar ? navbar.offsetHeight : 72;
                const offsetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navHeight;
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 5. Hero CLI Copy Button
    const copyCliBtn = document.getElementById('copy-cli-btn');
    const copyCliText = document.getElementById('copy-cli-text');
    const cliCommand = document.getElementById('cli-command');
    if (copyCliBtn && cliCommand && copyCliText) {
        copyCliBtn.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(cliCommand.textContent.trim());
                copyCliText.textContent = 'Copied!';
                setTimeout(() => {
                    copyCliText.textContent = 'Copy';
                }, 1800);
            } catch {
                copyCliText.textContent = 'Ready';
            }
        });
    }

    // 6. 5 AI Gateway Use Cases Interactive Filter
    const ucFilterBtns = document.querySelectorAll('.uc-filter-btn');
    const ucRows = document.querySelectorAll('.usecase-row');
    ucFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');
            ucFilterBtns.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');

            ucRows.forEach(row => {
                if (filter === 'all' || row.getAttribute('data-uc') === filter) {
                    row.classList.remove('hidden-uc');
                } else {
                    row.classList.add('hidden-uc');
                }
            });
        });
    });

    // 7. Interactive FinOps Routing & Savings Calculator
    const simRequests = document.getElementById('sim-requests');
    const simRouted = document.getElementById('sim-routed');
    const simRequestsVal = document.getElementById('sim-requests-val');
    const simRoutedVal = document.getElementById('sim-routed-val');
    const simRawCost = document.getElementById('sim-raw-cost');
    const simOptCost = document.getElementById('sim-opt-cost');
    const simAnnualSave = document.getElementById('sim-annual-save');

    const updateSimulator = () => {
        if (!simRequests || !simRouted) return;
        const reqs = Number(simRequests.value);
        const routedPct = Number(simRouted.value) / 100;

        simRequestsVal.textContent = reqs.toLocaleString('en-US');
        simRoutedVal.textContent = `${Math.round(routedPct * 100)}%`;

        // Baseline: $4.50 per 1,000 requests (avg 450 tokens on frontier model)
        const baselineMonthly = (reqs / 1000) * 4.5;
        // Routed/cached tier costs ~88% less than frontier tier
        const optimizedMonthly =
            baselineMonthly * (1 - routedPct) +
            baselineMonthly * routedPct * 0.12;
        const annualSavings = Math.max(0, (baselineMonthly - optimizedMonthly) * 12);

        simRawCost.textContent = `$${Math.round(baselineMonthly).toLocaleString('en-US')}/mo`;
        simOptCost.textContent = `$${Math.round(optimizedMonthly).toLocaleString('en-US')}/mo`;
        simAnnualSave.textContent = `$${Math.round(annualSavings).toLocaleString('en-US')}/yr`;
    };

    if (simRequests && simRouted) {
        simRequests.addEventListener('input', updateSimulator);
        simRouted.addEventListener('input', updateSimulator);
        updateSimulator();
    }

    // 8. Platform Design Blueprint Tabs
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));
            btn.classList.add('active');
            const targetId = btn.getAttribute('data-target');
            const targetPane = document.getElementById(targetId);
            if (targetPane) targetPane.classList.add('active');
        });
    });

    // 9. Newsletter form handler
    const newsletterForm = document.getElementById('newsletter-form');
    const newsletterStatus = document.getElementById('newsletter-status');
    if (newsletterForm && newsletterStatus) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            newsletterStatus.textContent = '✓ Subscribed! Welcome to the ModelMeter architecture digest.';
            newsletterStatus.style.color = 'var(--teal)';
            newsletterForm.reset();
        });
    }

    // 10. Dynamic Mermaid initialization & live theme switching without page reload
    const archMermaid = document.getElementById('arch-mermaid');
    const originalMermaidSource = archMermaid ? archMermaid.textContent.trim() : '';

    const renderMermaid = async () => {
        if (typeof mermaid === 'undefined' || !archMermaid || !originalMermaidSource) return;
        const isLight = document.documentElement.classList.contains('light-mode');
        mermaid.initialize({
            startOnLoad: false,
            theme: isLight ? 'default' : 'dark',
            securityLevel: 'loose',
            fontFamily: 'Inter, sans-serif'
        });
        try {
            const { svg } = await mermaid.render(`mermaid-svg-${Date.now()}`, originalMermaidSource);
            archMermaid.innerHTML = svg;
        } catch {
            // Fallback if mermaid is still loading
        }
    };

    renderMermaid();

    // Theme Toggle Button
    const themeToggleBtn = document.getElementById('theme-toggle');
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            document.documentElement.classList.toggle('light-mode');
            const newTheme = document.documentElement.classList.contains('light-mode') ? 'light' : 'dark';
            localStorage.setItem('theme', newTheme);
            renderMermaid();
        });
    }
});
