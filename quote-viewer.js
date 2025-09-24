// Quotes will be loaded from quotes.json or custom config
let quotes = [];

class QuoteViewer {
    constructor(config = {}) {
        // Merge with default config
        this.config = {
            quoteInterval: 3000,
            defaultTheme: 'dark',
            showThemeToggle: true,
            onComplete: null,
            customQuotes: null,
            ...config
        };

        this.quoteElement = document.getElementById('quote-text');
        this.authorElement = document.getElementById('quote-author');
        this.nextButton = document.getElementById('next-button');
        this.currentQuoteIndex = 0;
        this.quotesLoaded = false;
        this.currentTheme = this.config.defaultTheme;
        
        this.init();
    }

    async init() {
        // Setup theme toggle
        this.setupThemeToggle();
        
        // Apply initial theme
        this.applyTheme(this.currentTheme);
        
        // Load quotes from JSON file or use custom quotes
        await this.loadQuotes();
        
        // Show first quote immediately
        this.showQuote();
        
        // Setup next button
        this.setupNextButton();
    }

    async loadQuotes() {
        // Use custom quotes if provided
        if (this.config.customQuotes && this.config.customQuotes.length > 0) {
            quotes = this.config.customQuotes;
            this.quotesLoaded = true;
            return;
        }

        try {
            const response = await fetch('quotes.json');
            const data = await response.json();
            quotes = data.quotes;
            this.quotesLoaded = true;
        } catch (error) {
            console.error('Error loading quotes:', error);
            // Fallback quotes if JSON fails to load
            quotes = [
                {
                    text: "The only way to do great work is to love what you do.",
                    author: "Steve Jobs"
                },
                {
                    text: "Innovation distinguishes between a leader and a follower.",
                    author: "Steve Jobs"
                },
                {
                    text: "Life is what happens to you while you're busy making other plans.",
                    author: "John Lennon"
                },
                {
                    text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
                    author: "Winston Churchill"
                },
                {
                    text: "The future belongs to those who believe in the beauty of their dreams.",
                    author: "Eleanor Roosevelt"
                }
            ];
            this.quotesLoaded = true;
        }
    }

    setupThemeToggle() {
        if (!this.config.showThemeToggle) {
            const toggle = document.getElementById('theme-toggle');
            if (toggle) toggle.style.display = 'none';
            return;
        }

        const toggle = document.getElementById('theme-toggle');
        if (toggle) {
            toggle.addEventListener('click', () => {
                this.currentTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
                this.applyTheme(this.currentTheme);
            });
        }
    }

    applyTheme(theme) {
        const body = document.getElementById('main-body');
        const card = document.getElementById('quote-card');
        const toggle = document.getElementById('theme-toggle');
        const backgroundEffects = document.getElementById('background-effects');
        const nextButton = document.getElementById('next-button');

        if (theme === 'dark') {
            // Dark theme
            body.className = 'starry-night min-h-screen flex items-center justify-center p-4';
            card.className = 'glass-card-dark rounded-3xl p-8 md:p-12 text-center max-w-2xl mx-auto relative z-10 fade-in';
            this.quoteElement.className = this.quoteElement.className.replace('text-glow-light', 'text-glow-dark');
            this.authorElement.className = this.authorElement.className.replace('author-light', 'author-dark');
            
            if (toggle) {
                toggle.className = 'theme-toggle theme-toggle-dark';
                toggle.textContent = '🌙';
            }
            
            // Show twinkling stars and moon
            if (backgroundEffects) {
                backgroundEffects.style.display = 'block';
                backgroundEffects.innerHTML = `
                    <div class="moon"></div>
                    <div class="twinkling-star"></div>
                    <div class="twinkling-star"></div>
                    <div class="twinkling-star"></div>
                    <div class="twinkling-star"></div>
                    <div class="twinkling-star"></div>
                    <div class="twinkling-star"></div>
                    <div class="twinkling-star"></div>
                    <div class="twinkling-star"></div>
                    <div class="twinkling-star"></div>
                    <div class="twinkling-star"></div>
                    <div class="twinkling-star"></div>
                    <div class="twinkling-star"></div>
                `;
            }
            
            if (nextButton) nextButton.className = nextButton.className.replace('next-button-light', 'next-button-dark');
        } else {
            // Light theme
            body.className = 'sunny-day min-h-screen flex items-center justify-center p-4';
            card.className = 'glass-card-light rounded-3xl p-8 md:p-12 text-center max-w-2xl mx-auto relative z-10 fade-in';
            this.quoteElement.className = this.quoteElement.className.replace('text-glow-dark', 'text-glow-light');
            this.authorElement.className = this.authorElement.className.replace('author-dark', 'author-light');
            
            if (toggle) {
                toggle.className = 'theme-toggle theme-toggle-light';
                toggle.textContent = '☀️';
            }
            
            // Show floating clouds
            if (backgroundEffects) {
                backgroundEffects.style.display = 'block';
                backgroundEffects.innerHTML = `
                    <div class="cloud cloud-1"></div>
                    <div class="cloud cloud-2"></div>
                    <div class="cloud cloud-3"></div>
                `;
            }
            
            if (nextButton) nextButton.className = nextButton.className.replace('next-button-dark', 'next-button-light');
        }
    }

    setupNextButton() {
        if (this.nextButton) {
            this.nextButton.addEventListener('click', () => {
                this.nextQuote();
            });
        }
    }

    showQuote() {
        if (!this.quotesLoaded || quotes.length === 0) {
            return;
        }
        
        const quote = quotes[this.currentQuoteIndex];
        
        // Fade out
        this.quoteElement.style.opacity = '0';
        this.authorElement.style.opacity = '0';
        
        setTimeout(() => {
            // Update content
            this.quoteElement.textContent = `"${quote.text}"`;
            this.authorElement.textContent = `— ${quote.author}`;
            
            // Fade in
            this.quoteElement.style.opacity = '1';
            this.authorElement.style.opacity = '1';
        }, 300);
    }

    nextQuote() {
        this.currentQuoteIndex = (this.currentQuoteIndex + 1) % quotes.length;
        this.showQuote();
    }

    // Public method to get current quote
    getCurrentQuote() {
        if (this.quotesLoaded && quotes.length > 0) {
            return quotes[this.currentQuoteIndex];
        }
        return null;
    }

    // Public method to set specific quote by index
    setQuote(index) {
        if (this.quotesLoaded && quotes.length > 0 && index >= 0 && index < quotes.length) {
            this.currentQuoteIndex = index;
            this.showQuote();
        }
    }

    // Public method to get total quotes count
    getQuotesCount() {
        return quotes.length;
    }
}

// Initialize quote viewer when DOM is loaded
document.addEventListener('DOMContentLoaded', async () => {
    // Get configuration from global variable or use defaults
    const config = window.QuoteViewerConfig || {};
    
    // Create and store quote viewer instance globally for external access
    window.quoteViewerInstance = new QuoteViewer(config);
});

// Add smooth transitions
document.addEventListener('DOMContentLoaded', () => {
    const style = document.createElement('style');
    style.textContent = `
        #quote-text, #quote-author {
            transition: opacity 0.3s ease-in-out;
        }
    `;
    document.head.appendChild(style);
});