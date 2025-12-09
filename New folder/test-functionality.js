// Comprehensive functionality test for KarDars platform
class KarDarsTestSuite {
    constructor() {
        this.results = [];
        this.testsPassed = 0;
        this.testsFailed = 0;
    }

    // Test runner
    async runTests() {
        console.log('🚀 شروع تست‌های پلتفرم کاردرس...\n');
        
        await this.testNavigation();
        await this.testAuthentication();
        await this.testDataPersistence();
        await this.testInteractiveFeatures();
        await this.testLibraries();
        await this.testResponsiveDesign();
        
        this.generateReport();
    }

    // Test navigation
    async testNavigation() {
        console.log('📍 تست ناوبری...');
        
        const pages = [
            'index.html', 'auth.html', 'projects.html', 'admin.html',
            'dashboard-student.html', 'dashboard-company.html', 'dashboard-professor.html',
            'project-detail.html', 'chat.html', 'certificate.html', 'profile.html'
        ];

        for (const page of pages) {
            try {
                const response = await fetch(page, { method: 'HEAD' });
                if (response.ok) {
                    this.logPass(`صفحه ${page} در دسترس است`);
                } else {
                    this.logFail(`صفحه ${page} در دسترس نیست (کد: ${response.status})`);
                }
            } catch (error) {
                this.logFail(`خطا در دسترسی به صفحه ${page}: ${error.message}`);
            }
        }
        
        console.log('');
    }

    // Test authentication system
    async testAuthentication() {
        console.log('🔐 تست سیستم احراز هویت...');
        
        // Test login function
        if (typeof loginUser === 'function') {
            this.logPass('تابع loginUser تعریف شده است');
            
            // Test student login
            const student = loginUser('student', 'test@student.com', 'password');
            if (student && student.role === 'student') {
                this.logPass('ورود دانشجو با موفقیت انجام شد');
            } else {
                this.logFail('ورود دانشجو ناموفق بود');
            }
            
            // Test company login
            const company = loginUser('company', 'test@company.com', 'password');
            if (company && company.role === 'company') {
                this.logPass('ورود شرکت با موفقیت انجام شد');
            } else {
                this.logFail('ورود شرکت ناموفق بود');
            }
            
            // Test professor login
            const professor = loginUser('professor', 'test@professor.com', 'password');
            if (professor && professor.role === 'professor') {
                this.logPass('ورود استاد با موفقیت انجام شد');
            } else {
                this.logFail('ورود استاد ناموفق بود');
            }
            
            // Test logout
            if (typeof logout === 'function') {
                logout();
                const currentUser = localStorage.getItem('currentUser');
                if (!currentUser) {
                    this.logPass('خروج از سیستم با موفقیت انجام شد');
                } else {
                    this.logFail('خروج از سیستم ناموفق بود');
                }
            } else {
                this.logFail('تابع logout تعریف نشده است');
            }
        } else {
            this.logFail('تابع loginUser تعریف نشده است');
        }
        
        console.log('');
    }

    // Test data persistence
    async testDataPersistence() {
        console.log('💾 تست ذخیره‌سازی داده‌ها...');
        
        // Test localStorage
        if (typeof Storage !== 'undefined') {
            this.logPass('localStorage در دسترس است');
            
            // Test data storage
            const testData = {
                user: 'test_user',
                timestamp: Date.now(),
                data: { test: 'value' }
            };
            
            localStorage.setItem('test_data', JSON.stringify(testData));
            const retrieved = JSON.parse(localStorage.getItem('test_data'));
            
            if (retrieved && retrieved.user === 'test_user') {
                this.logPass('ذخیره و بازیابی داده‌ها کار می‌کند');
            } else {
                this.logFail('ذخیره و بازیابی داده‌ها کار نمی‌کند');
            }
            
            localStorage.removeItem('test_data');
        } else {
            this.logFail('localStorage در دسترس نیست');
        }
        
        // Test platform data
        if (typeof loadPlatformData === 'function') {
            loadPlatformData();
            this.logPass('تابع loadPlatformData تعریف شده است');
        } else {
            this.logFail('تابع loadPlatformData تعریف نشده است');
        }
        
        console.log('');
    }

    // Test interactive features
    async testInteractiveFeatures() {
        console.log('🎮 تست ویژگی‌های تعاملی...');
        
        // Test modal system
        if (typeof showModal === 'function') {
            this.logPass('تابع showModal تعریف شده است');
        } else {
            this.logFail('تابع showModal تعریف نشده است');
        }
        
        // Test message system
        if (typeof showMessage === 'function') {
            this.logPass('تابع showMessage تعریف شده است');
        } else {
            this.logFail('تابع showMessage تعریف نشده است');
        }
        
        // Test form handling
        if (typeof handleFormSubmission === 'function') {
            this.logPass('تابع handleFormSubmission تعریف شده است');
        } else {
            this.logFail('تابع handleFormSubmission تعریف نشده است');
        }
        
        // Test button actions
        if (typeof handleButtonAction === 'function') {
            this.logPass('تابع handleButtonAction تعریف شده است');
        } else {
            this.logFail('تابع handleButtonAction تعریف نشده است');
        }
        
        // Test animations
        if (typeof initializeAnimations === 'function') {
            this.logPass('تابع initializeAnimations تعریف شده است');
        } else {
            this.logFail('تابع initializeAnimations تعریف نشده است');
        }
        
        // Test mobile menu
        if (typeof setupMobileMenu === 'function') {
            this.logPass('تابع setupMobileMenu تعریف شده است');
        } else {
            this.logFail('تابع setupMobileMenu تعریف نشده است');
        }
        
        console.log('');
    }

    // Test external libraries
    async testLibraries() {
        console.log('📚 تست کتابخانه‌های خارجی...');
        
        // Test Anime.js
        if (typeof anime !== 'undefined') {
            this.logPass('کتابخانه Anime.js بارگذاری شده است');
        } else {
            this.logFail('کتابخانه Anime.js بارگذاری نشده است');
        }
        
        // Test ECharts
        if (typeof echarts !== 'undefined') {
            this.logPass('کتابخانه ECharts بارگذاری شده است');
        } else {
            this.logFail('کتابخانه ECharts بارگذاری نشده است');
        }
        
        // Test Particles.js
        if (typeof particlesJS !== 'undefined') {
            this.logPass('کتابخانه Particles.js بارگذاری شده است');
        } else {
            this.logFail('کتابخانه Particles.js بارگذاری نشده است');
        }
        
        // Test QRCode.js (should be available in certificate.html)
        if (typeof QRCode !== 'undefined') {
            this.logPass('کتابخانه QRCode.js بارگذاری شده است');
        } else {
            this.logWarn('کتابخانه QRCode.js ممکن است فقط در صفحه گواهینامه بارگذاری شده باشد');
        }
        
        // Test Splide (slider library)
        if (typeof Splide !== 'undefined') {
            this.logPass('کتابخانه Splide بارگذاری شده است');
        } else {
            this.logFail('کتابخانه Splide بارگذاری نشده است');
        }
        
        console.log('');
    }

    // Test responsive design
    async testResponsiveDesign() {
        console.log('📱 تست طراحی واکنش‌گرا...');
        
        // Check CSS custom properties
        const computedStyle = getComputedStyle(document.documentElement);
        const primaryColor = computedStyle.getPropertyValue('--primary');
        
        if (primaryColor) {
            this.logPass('CSS custom properties تعریف شده‌اند');
        } else {
            this.logFail('CSS custom properties تعریف نشده‌اند');
        }
        
        // Check responsive breakpoints
        const mobileBreakpoint = computedStyle.getPropertyValue('--mobile-breakpoint');
        const tabletBreakpoint = computedStyle.getPropertyValue('--tablet-breakpoint');
        
        if (mobileBreakpoint && tabletBreakpoint) {
            this.logPass('Responsive breakpoints تعریف شده‌اند');
        } else {
            this.logWarn('Responsive breakpoints تعریف نشده‌اند یا با نام متفاوت تعریف شده‌اند');
        }
        
        // Test glassmorphism effects
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            const backdropFilter = getComputedStyle(navbar).backdropFilter;
            if (backdropFilter && backdropFilter !== 'none') {
                this.logPass('Glassmorphism effects فعال هستند');
            } else {
                this.logWarn('Glassmorphism effects ممکن است در این صفحه فعال نباشند');
            }
        }
        
        console.log('');
    }

    // Logging functions
    logPass(message) {
        console.log(`✅ ${message}`);
        this.results.push({ status: 'pass', message });
        this.testsPassed++;
    }

    logFail(message) {
        console.log(`❌ ${message}`);
        this.results.push({ status: 'fail', message });
        this.testsFailed++;
    }

    logWarn(message) {
        console.log(`⚠️  ${message}`);
        this.results.push({ status: 'warn', message });
    }

    // Generate final report
    generateReport() {
        console.log('\n📊 گزارش نهایی تست‌ها');
        console.log('=' .repeat(50));
        console.log(`تست‌های موفق: ${this.testsPassed}`);
        console.log(`تست‌های ناموفق: ${this.testsFailed}`);
        console.log(`کل تست‌ها: ${this.testsPassed + this.testsFailed}`);
        
        const successRate = ((this.testsPassed / (this.testsPassed + this.testsFailed)) * 100).toFixed(1);
        console.log(`نرخ موفقیت: ${successRate}%`);
        
        if (this.testsFailed === 0) {
            console.log('\n🎉 تمام تست‌ها با موفقیت انجام شدند!');
            console.log('✨ پلتفرم کاردرس آماده استفاده است.');
        } else {
            console.log('\n⚠️  برخی تست‌ها با مشکل مواجه شدند.');
            console.log('لطفاً موارد زیر را بررسی کنید:');
            this.results
                .filter(result => result.status === 'fail')
                .forEach(result => console.log(`  - ${result.message}`));
        }
        
        console.log('\n' + '='.repeat(50));
    }
}

// Initialize and run tests when page loads
document.addEventListener('DOMContentLoaded', function() {
    const testSuite = new KarDarsTestSuite();
    
    // Add a small delay to ensure all scripts are loaded
    setTimeout(() => {
        testSuite.runTests();
    }, 1000);
});

// Export for use in other contexts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = KarDarsTestSuite;
}