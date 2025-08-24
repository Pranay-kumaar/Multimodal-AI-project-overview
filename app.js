// Multimodal AI Framework Application JavaScript - Enhanced Version

class MultimodalAIApp {
  constructor() {
    this.currentPage = 'home';
    this.pages = [
      'home', 'architecture', 'data-ingestion', 'feature-extraction', 
      'fusion', 'reasoning', 'applications', 'scalability', 
      'interpretability', 'evaluation', 'roadmap'
    ];
    this.pageData = {
      'home': { title: 'Home', breadcrumb: 'Home', progress: 0 },
      'architecture': { title: 'System Architecture', breadcrumb: 'Home / Architecture', progress: 10 },
      'data-ingestion': { title: 'Data Ingestion', breadcrumb: 'Home / Data Ingestion', progress: 20 },
      'feature-extraction': { title: 'Feature Extraction', breadcrumb: 'Home / Feature Extraction', progress: 30 },
      'fusion': { title: 'Fusion & Representation', breadcrumb: 'Home / Fusion', progress: 40 },
      'reasoning': { title: 'Reasoning & Inference', breadcrumb: 'Home / Reasoning', progress: 50 },
      'applications': { title: 'Novel Applications', breadcrumb: 'Home / Applications', progress: 60 },
      'scalability': { title: 'Scalability & Performance', breadcrumb: 'Home / Scalability', progress: 70 },
      'interpretability': { title: 'Interpretability', breadcrumb: 'Home / Interpretability', progress: 80 },
      'evaluation': { title: 'Evaluation Strategy', breadcrumb: 'Home / Evaluation', progress: 90 },
      'roadmap': { title: 'Implementation Roadmap', breadcrumb: 'Home / Roadmap', progress: 100 }
    };
    
    this.currentTheme = this.getStoredTheme() || 'auto';
    this.init();
  }

  init() {
    // Wait for DOM to be fully ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.setupAll());
    } else {
      this.setupAll();
    }
  }

  setupAll() {
    this.setupEventListeners();
    this.setupSidebar();
    this.setupTabs();
    this.setupBackToTop();
    this.setupThemeToggle();
    this.setupSearch();
    this.updatePageNavigation();
    this.setupMobileNavigation();
    this.setupQuickActions();
    this.setupArchitectureControls();
    this.updateProgress();
    this.applyTheme();
    console.log('MultimodalAIApp initialized successfully');
  }

  setupEventListeners() {
    // Navigation links in header
    document.addEventListener('click', (e) => {
      // Handle nav links
      if (e.target.classList.contains('nav-link') && e.target.hasAttribute('data-section')) {
        e.preventDefault();
        const section = e.target.getAttribute('data-section');
        console.log('Nav link clicked:', section);
        this.navigateToPage(section);
        return;
      }

      // Handle overview cards
      if (e.target.closest('.overview-card[data-section]')) {
        e.preventDefault();
        const section = e.target.closest('.overview-card').getAttribute('data-section');
        console.log('Overview card clicked:', section);
        this.navigateToPage(section);
        return;
      }

      // Handle footer links
      if (e.target.classList.contains('footer-links') && e.target.hasAttribute('data-section')) {
        e.preventDefault();
        const section = e.target.getAttribute('data-section');
        console.log('Footer link clicked:', section);
        this.navigateToPage(section);
        return;
      }

      // Handle sidebar links
      if (e.target.classList.contains('sidebar-link')) {
        e.preventDefault();
        const href = e.target.getAttribute('href');
        if (href === '#home') {
          this.navigateToPage('home');
        } else if (href && href.startsWith('#')) {
          const section = href.substring(1);
          if (this.pages.includes(section)) {
            this.navigateToPage(section);
          }
        }
        return;
      }

      // Handle breadcrumb navigation
      if (e.target.closest('#breadcrumb') && e.target.textContent.trim() === 'Home') {
        e.preventDefault();
        console.log('Breadcrumb Home clicked');
        this.navigateToPage('home');
        return;
      }

      // Handle page navigation buttons
      if (e.target.id === 'prevBtn') {
        e.preventDefault();
        this.navigatePrevious();
        return;
      }

      if (e.target.id === 'nextBtn') {
        e.preventDefault();
        this.navigateNext();
        return;
      }

      // Handle back to top button
      if (e.target.id === 'backToTop') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      // Handle mobile nav toggle
      if (e.target.closest('#navToggle')) {
        const navMenu = document.getElementById('navMenu');
        const navToggle = document.getElementById('navToggle');
        if (navMenu && navToggle) {
          navMenu.classList.toggle('active');
          navToggle.classList.toggle('active');
        }
        return;
      }
    });

    // Scroll event for back to top button
    window.addEventListener('scroll', () => this.handleScroll());

    // Handle browser back/forward
    window.addEventListener('popstate', (e) => {
      if (e.state && e.state.page) {
        this.navigateToPage(e.state.page, false);
      }
    });
  }

  setupSidebar() {
    this.updateSidebar();
  }

  updateSidebar() {
    const sidebarNav = document.getElementById('sidebarNav');
    if (!sidebarNav) return;

    // Clear existing sidebar content
    sidebarNav.innerHTML = '';

    // Create navigation links for all pages
    this.pages.forEach(pageKey => {
      if (pageKey === 'home') return; // Skip home in sidebar
      
      const pageData = this.pageData[pageKey];
      const link = document.createElement('a');
      link.href = `#${pageKey}`;
      link.textContent = pageData.title;
      link.className = 'sidebar-link';
      
      if (pageKey === this.currentPage) {
        link.classList.add('active');
      }
      
      sidebarNav.appendChild(link);
    });

    // Add back to overview link if not on home page
    if (this.currentPage !== 'home') {
      const backLink = document.createElement('a');
      backLink.href = '#home';
      backLink.textContent = '← Back to Overview';
      backLink.className = 'sidebar-link back-link';
      backLink.style.marginTop = 'var(--space-16)';
      backLink.style.paddingTop = 'var(--space-16)';
      backLink.style.borderTop = '1px solid var(--color-border)';
      backLink.style.fontWeight = 'var(--font-weight-medium)';
      backLink.style.color = 'var(--color-primary)';
      
      sidebarNav.appendChild(backLink);
    }
  }

  setupTabs() {
    // Feature extraction tabs
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabPanels = document.querySelectorAll('.tab-panel');

    console.log('Found tab buttons:', tabButtons.length);
    console.log('Found tab panels:', tabPanels.length);

    tabButtons.forEach(button => {
      button.addEventListener('click', (e) => {
        e.preventDefault();
        const targetTab = button.getAttribute('data-tab');
        console.log('Tab clicked:', targetTab);
        
        // Remove active class from all buttons and panels
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabPanels.forEach(panel => panel.classList.remove('active'));
        
        // Add active class to clicked button and corresponding panel
        button.classList.add('active');
        const targetPanel = document.getElementById(`${targetTab}-tab`);
        if (targetPanel) {
          targetPanel.classList.add('active');
        }
      });
    });
  }

  setupBackToTop() {
    // Back to top functionality is now handled in the main click handler
    console.log('Back to top setup complete');
  }

  setupMobileNavigation() {
    // Mobile navigation is now handled in the main click handler
    console.log('Mobile navigation setup complete');
  }

  setupSearch() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        this.performSearch(query);
      });
      
      searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          this.performSearch(e.target.value.toLowerCase().trim());
        }
      });
    }
  }

  performSearch(query) {
    if (!query) {
      this.clearSearchResults();
      return;
    }

    const searchResults = [];
    
    // Search through page content
    this.pages.forEach(pageKey => {
      const pageElement = document.getElementById(`${pageKey}-page`);
      if (pageElement) {
        const text = pageElement.textContent.toLowerCase();
        if (text.includes(query)) {
          const pageData = this.pageData[pageKey];
          searchResults.push({
            type: 'page',
            title: pageData.title,
            section: pageKey,
            relevance: this.calculateRelevance(text, query)
          });
        }
      }
    });

    // Search through overview cards
    const overviewCards = document.querySelectorAll('.overview-card');
    overviewCards.forEach(card => {
      const text = card.textContent.toLowerCase();
      if (text.includes(query)) {
        const section = card.getAttribute('data-section');
        const title = card.querySelector('h3').textContent;
        searchResults.push({
          type: 'card',
          title: title,
          section: section,
          relevance: this.calculateRelevance(text, query)
        });
      }
    });

    // Sort by relevance and show results
    searchResults.sort((a, b) => b.relevance - a.relevance);
    this.showSearchResults(searchResults, query);
  }

  calculateRelevance(text, query) {
    const words = query.split(' ');
    let relevance = 0;
    
    words.forEach(word => {
      if (text.includes(word)) {
        relevance += 1;
        // Bonus for exact matches
        if (text.includes(word + ' ')) {
          relevance += 0.5;
        }
      }
    });
    
    return relevance;
  }

  showSearchResults(results, query) {
    this.clearSearchResults();
    
    if (results.length === 0) {
      this.showNotification(`No results found for "${query}"`, 'info');
      return;
    }

    const searchContainer = document.getElementById('searchInput').closest('.search-container');
    const resultsContainer = document.createElement('div');
    resultsContainer.className = 'search-results';
    resultsContainer.innerHTML = `
      <div class="search-results-header">
        <span>${results.length} result${results.length > 1 ? 's' : ''} for "${query}"</span>
        <button class="search-close">&times;</button>
      </div>
      <div class="search-results-list">
        ${results.slice(0, 5).map(result => `
          <div class="search-result-item" data-section="${result.section}">
            <i class="fas fa-${this.getSearchResultIcon(result.type)}"></i>
            <div class="search-result-content">
              <div class="search-result-title">${result.title}</div>
              <div class="search-result-type">${result.type}</div>
            </div>
          </div>
        `).join('')}
      </div>
    `;

    searchContainer.appendChild(resultsContainer);
    
    // Add click handlers
    resultsContainer.querySelectorAll('.search-result-item').forEach(item => {
      item.addEventListener('click', () => {
        const section = item.getAttribute('data-section');
        this.navigateToPage(section);
        this.clearSearchResults();
        document.getElementById('searchInput').value = '';
      });
    });
    
    // Close button
    resultsContainer.querySelector('.search-close').addEventListener('click', () => {
      this.clearSearchResults();
    });
  }

  clearSearchResults() {
    const existingResults = document.querySelector('.search-results');
    if (existingResults) {
      existingResults.remove();
    }
  }

  getSearchResultIcon(type) {
    const icons = {
      page: 'file-alt',
      card: 'th-large'
    };
    return icons[type] || 'search';
  }

  navigateToPage(pageName, updateHistory = true) {
    console.log('Navigating to page:', pageName);
    
    if (!this.pages.includes(pageName)) {
      console.error('Page not found:', pageName);
      return;
    }

    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
      page.classList.remove('active');
    });

    // Show new page
    const newPageElement = document.getElementById(`${pageName}-page`);
    if (newPageElement) {
      newPageElement.classList.add('active');
      console.log('Showing page:', `${pageName}-page`);
    } else {
      console.error('Page element not found:', `${pageName}-page`);
    }

    // Update navigation active states
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('data-section') === pageName) {
        link.classList.add('active');
      }
    });

    // Update breadcrumb
    this.updateBreadcrumb(pageName);

    // Update current page and sidebar
    this.currentPage = pageName;
    this.updateSidebar();

    // Update page navigation buttons
    this.updatePageNavigation();

    // Update progress
    this.updateProgress();

    // Close mobile menu if open
    const navMenu = document.getElementById('navMenu');
    const navToggle = document.getElementById('navToggle');
    if (navMenu && navToggle) {
      navMenu.classList.remove('active');
      navToggle.classList.remove('active');
    }

    // Update browser history
    if (updateHistory) {
      const pageData = this.pageData[pageName];
      history.pushState({ page: pageName }, pageData.title, `#${pageName}`);
      document.title = `${pageData.title} - Multimodal AI Framework`;
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  updateBreadcrumb(pageName) {
    const breadcrumbElement = document.getElementById('breadcrumb');
    if (!breadcrumbElement) return;

    const pageData = this.pageData[pageName];
    if (pageData) {
      const breadcrumbParts = pageData.breadcrumb.split(' / ');
      breadcrumbElement.innerHTML = breadcrumbParts.map((crumb, index) => {
        if (crumb === 'Home' && index === 0) {
          return `<span style="cursor: pointer; color: var(--color-primary); text-decoration: underline;">${crumb}</span>`;
        }
        return `<span>${crumb}</span>`;
      }).join('');
    }
  }

  updatePageNavigation() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if (!prevBtn || !nextBtn) return;

    const currentIndex = this.pages.indexOf(this.currentPage);
    
    // Update previous button
    if (currentIndex > 0) {
      prevBtn.disabled = false;
      prevBtn.style.opacity = '1';
      prevBtn.style.cursor = 'pointer';
      const prevPage = this.pages[currentIndex - 1];
      const prevPageData = this.pageData[prevPage];
      prevBtn.textContent = `← ${prevPageData.title}`;
    } else {
      prevBtn.disabled = true;
      prevBtn.style.opacity = '0.5';
      prevBtn.style.cursor = 'not-allowed';
      prevBtn.textContent = '← Previous';
    }
    
    // Update next button
    if (currentIndex < this.pages.length - 1) {
      nextBtn.disabled = false;
      nextBtn.style.opacity = '1';
      nextBtn.style.cursor = 'pointer';
      const nextPage = this.pages[currentIndex + 1];
      const nextPageData = this.pageData[nextPage];
      nextBtn.textContent = `${nextPageData.title} →`;
    } else {
      nextBtn.disabled = true;
      nextBtn.style.opacity = '0.5';
      nextBtn.style.cursor = 'not-allowed';
      nextBtn.textContent = 'Next →';
    }
  }

  navigatePrevious() {
    const currentIndex = this.pages.indexOf(this.currentPage);
    if (currentIndex > 0) {
      console.log('Navigating to previous page');
      this.navigateToPage(this.pages[currentIndex - 1]);
    }
  }

  navigateNext() {
    const currentIndex = this.pages.indexOf(this.currentPage);
    if (currentIndex < this.pages.length - 1) {
      console.log('Navigating to next page');
      this.navigateToPage(this.pages[currentIndex + 1]);
    }
  }

  handleScroll() {
    const backToTopBtn = document.getElementById('backToTop');
    if (!backToTopBtn) return;

    if (window.pageYOffset > 300) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  }

  setupThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
      themeToggle.addEventListener('click', () => this.toggleTheme());
    }
  }

  setupQuickActions() {
    const actionButtons = document.querySelectorAll('.action-btn');
    actionButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const action = e.currentTarget.getAttribute('data-action');
        this.handleQuickAction(action);
      });
    });
  }

  setupArchitectureControls() {
    const controlButtons = document.querySelectorAll('.control-btn');
    controlButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const action = e.currentTarget.getAttribute('data-action');
        this.handleArchitectureAction(action);
      });
    });
  }

  handleQuickAction(action) {
    switch (action) {
      case 'download':
        this.showNotification('Download started!', 'success');
        // Simulate download
        setTimeout(() => {
          this.showNotification('Framework downloaded successfully!', 'success');
        }, 2000);
        break;
      case 'demo':
        this.showNotification('Opening demo...', 'info');
        // Could open a modal or navigate to demo page
        break;
      case 'docs':
        this.showNotification('Opening documentation...', 'info');
        // Could open docs in new tab
        break;
    }
  }

  handleArchitectureAction(action) {
    switch (action) {
      case 'test-pipeline':
        this.simulatePipelineTest();
        break;
      case 'export-architecture':
        this.exportArchitecture();
        break;
      case 'simulate':
        this.simulateArchitecture();
        break;
    }
  }

  simulatePipelineTest() {
    const components = document.querySelectorAll('.pipeline-component');
    const statuses = ['Testing...', 'Processing...', 'Validating...', 'Ready'];
    
    components.forEach((component, index) => {
      const status = component.querySelector('.component-status');
      if (status) {
        status.textContent = 'Testing...';
        status.style.background = 'var(--color-warning)';
        
        setTimeout(() => {
          status.textContent = 'Ready';
          status.style.background = 'var(--color-success)';
        }, (index + 1) * 1000);
      }
    });
    
    this.showNotification('Pipeline test completed!', 'success');
  }

  exportArchitecture() {
    this.showNotification('Architecture diagram exported!', 'success');
  }

  simulateArchitecture() {
    this.showNotification('Architecture simulation started...', 'info');
    // Could add more complex simulation logic
  }

  showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.innerHTML = `
      <div class="notification-content">
        <i class="fas fa-${this.getNotificationIcon(type)}"></i>
        <span>${message}</span>
      </div>
      <button class="notification-close">&times;</button>
    `;
    
    document.body.appendChild(notification);
    
    // Show notification with animation
    setTimeout(() => {
      notification.classList.add('show');
    }, 100);
    
    // Auto-remove after 3 seconds
    setTimeout(() => {
      notification.classList.add('fade-out');
      setTimeout(() => notification.remove(), 300);
    }, 3000);
    
    // Close button
    notification.querySelector('.notification-close').addEventListener('click', () => {
      notification.classList.add('fade-out');
      setTimeout(() => notification.remove(), 300);
    });
  }

  getNotificationIcon(type) {
    const icons = {
      success: 'check-circle',
      error: 'exclamation-circle',
      warning: 'exclamation-triangle',
      info: 'info-circle'
    };
    return icons[type] || 'info-circle';
  }

  toggleTheme() {
    const themes = ['auto', 'light', 'dark'];
    const currentIndex = themes.indexOf(this.currentTheme);
    const nextIndex = (currentIndex + 1) % themes.length;
    this.currentTheme = themes[nextIndex];
    
    this.applyTheme();
    this.updateThemeToggleIcon();
    this.storeTheme();
  }

  applyTheme() {
    document.documentElement.setAttribute('data-color-scheme', this.currentTheme);
    
    // Update theme toggle icon
    this.updateThemeToggleIcon();
  }

  updateThemeToggleIcon() {
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
      const icon = themeToggle.querySelector('i');
      if (icon) {
        icon.className = `fas fa-${this.currentTheme === 'dark' ? 'sun' : 'moon'}`;
      }
    }
  }

  getStoredTheme() {
    return localStorage.getItem('multimodal-ai-theme');
  }

  storeTheme() {
    localStorage.setItem('multimodal-ai-theme', this.currentTheme);
  }

  updateProgress() {
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    
    if (progressFill && progressText) {
      const currentPageData = this.pageData[this.currentPage];
      const progress = currentPageData ? currentPageData.progress : 0;
      
      progressFill.style.width = `${progress}%`;
      progressText.textContent = `${progress}%`;
    }
  }
}

// Enhanced functionality for specific components
class ComponentEnhancer {
  static enhanceTimeline() {
    const timelinePhases = document.querySelectorAll('.timeline-phase');
    console.log('Enhancing timeline phases:', timelinePhases.length);
    
    timelinePhases.forEach((phase, index) => {
      // Add phase number indicator
      const phaseNumber = document.createElement('div');
      phaseNumber.textContent = index + 1;
      phaseNumber.style.cssText = `
        position: absolute;
        left: -20px;
        top: 50%;
        transform: translateY(-50%);
        width: 32px;
        height: 32px;
        background: var(--color-primary);
        color: var(--color-btn-primary-text);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: var(--font-weight-bold);
        font-size: var(--font-size-sm);
        z-index: 1;
      `;
      
      phase.style.position = 'relative';
      phase.style.marginLeft = '40px';
      phase.appendChild(phaseNumber);
      
      // Add connecting line (except for last phase)
      if (index < timelinePhases.length - 1) {
        const connector = document.createElement('div');
        connector.style.cssText = `
          position: absolute;
          left: -4px;
          top: calc(100% - 16px);
          width: 2px;
          height: 24px;
          background: var(--color-border);
          z-index: 0;
        `;
        phase.appendChild(connector);
      }
    });
  }

  static enhanceEvaluationTable() {
    const table = document.querySelector('.criteria-table');
    if (!table) return;

    const rows = table.querySelectorAll('tbody tr');
    rows.forEach(row => {
      row.addEventListener('mouseenter', () => {
        row.style.backgroundColor = 'var(--color-bg-1)';
        row.style.transition = 'all var(--duration-fast) var(--ease-standard)';
      });
      
      row.addEventListener('mouseleave', () => {
        row.style.backgroundColor = '';
      });
    });
  }

  static enhanceArchitectureDiagram() {
    const pipelineComponents = document.querySelectorAll('.pipeline-component');
    
    pipelineComponents.forEach((component, index) => {
      component.addEventListener('mouseenter', () => {
        component.style.transform = 'scale(1.02)';
        component.style.boxShadow = 'var(--shadow-lg)';
        component.style.zIndex = '10';
        component.style.transition = 'all var(--duration-normal) var(--ease-standard)';
      });
      
      component.addEventListener('mouseleave', () => {
        component.style.transform = '';
        component.style.boxShadow = '';
        component.style.zIndex = '';
      });
    });
  }

  static enhanceCards() {
    const cards = document.querySelectorAll('.overview-card, .feature-card, .fusion-card, .application-card, .method-card');
    
    cards.forEach(card => {
      card.addEventListener('click', (e) => {
        const ripple = document.createElement('div');
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        ripple.style.cssText = `
          position: absolute;
          border-radius: 50%;
          background: rgba(33, 128, 141, 0.3);
          transform: scale(0);
          animation: ripple 0.6s linear;
          left: ${x}px;
          top: ${y}px;
          width: 20px;
          height: 20px;
          margin-left: -10px;
          margin-top: -10px;
          pointer-events: none;
        `;
        
        card.style.position = 'relative';
        card.style.overflow = 'hidden';
        card.appendChild(ripple);
        
        setTimeout(() => {
          ripple.remove();
        }, 600);
      });
    });
  }
}

// Initialize application
let app;

document.addEventListener('DOMContentLoaded', () => {
  console.log('DOM loaded, initializing app...');
  
  // Initialize main app
  app = new MultimodalAIApp();
  
  // Add component enhancements after a short delay
  setTimeout(() => {
    ComponentEnhancer.enhanceTimeline();
    ComponentEnhancer.enhanceEvaluationTable();
    ComponentEnhancer.enhanceArchitectureDiagram();
    ComponentEnhancer.enhanceCards();
  }, 200);
  
  // Handle initial page load based on URL hash
  const hash = window.location.hash.substring(1);
  if (hash && app.pages.includes(hash)) {
    app.navigateToPage(hash, false);
  }
  
  // Add CSS animations dynamically
  const style = document.createElement('style');
  style.textContent = `
    @keyframes ripple {
      to {
        transform: scale(4);
        opacity: 0;
      }
    }
    
    .overview-card {
      cursor: pointer;
      user-select: none;
    }
    
    .sidebar-link {
      display: block;
      padding: var(--space-8) var(--space-12);
      color: var(--color-text-secondary);
      text-decoration: none;
      border-radius: var(--radius-sm);
      font-size: var(--font-size-sm);
      transition: all var(--duration-fast) var(--ease-standard);
      margin-bottom: var(--space-4);
      cursor: pointer;
    }
    
    .sidebar-link:hover {
      background: var(--color-secondary);
      color: var(--color-text);
    }
    
    .sidebar-link.active {
      background: var(--color-bg-1);
      color: var(--color-primary);
      font-weight: var(--font-weight-medium);
    }
    
    @media (max-width: 768px) {
      .nav-menu {
        position: fixed;
        top: 64px;
        left: 0;
        right: 0;
        background: var(--color-slate-900);
        flex-direction: column;
        padding: var(--space-16);
        transform: translateX(-100%);
        transition: transform var(--duration-normal) var(--ease-standard);
        z-index: 999;
        display: flex;
      }
      
      .nav-menu.active {
        transform: translateX(0);
      }
      
      .nav-toggle {
        display: flex !important;
      }
      
      .nav-toggle.active span:nth-child(1) {
        transform: rotate(45deg) translate(5px, 5px);
      }
      
      .nav-toggle.active span:nth-child(2) {
        opacity: 0;
      }
      
      .nav-toggle.active span:nth-child(3) {
        transform: rotate(-45deg) translate(7px, -6px);
      }
    }
  `;
  document.head.appendChild(style);
  
  // Make app available globally for debugging
  window.app = app;
});

// Export for potential external use
window.MultimodalAIApp = MultimodalAIApp;