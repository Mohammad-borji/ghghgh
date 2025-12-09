# KarDars Platform - Project Outline

## File Structure

### HTML Pages (10 pages)
1. **index.html** - Landing page with hero section and role selection
2. **auth.html** - Login/Register with role selection
3. **dashboard-student.html** - Student dashboard with resume editor and project suggestions
4. **dashboard-company.html** - Company dashboard with project creation and applicant management
5. **dashboard-professor.html** - Professor dashboard with course and student management
6. **project-detail.html** - Full project information and application
7. **chat.html** - Simple chat interface with localStorage
8. **certificate.html** - Digital certificate generation with QR code
9. **profile.html** - Public student resume (shareable)
10. **admin.html** - Chat supervision panel

### Assets & Resources
- **style.css** - Main stylesheet with RTL support and glassmorphism
- **script.js** - Main JavaScript file with all interactive features
- **data.json** - Fake data for users, projects, courses, and messages
- **assets/fonts/** - Vazir font files
- **assets/images/** - Hero images, logos, icons, user avatars
- **assets/pdfs/** - Sample syllabus PDFs for upload simulation

## Page-by-Page Breakdown

### 1. index.html - Landing Page
**Sections:**
- Navigation bar with glassmorphism effect
- Hero section with animated background particles
- Role selection cards (Student/Company/Professor)
- Platform features showcase
- Statistics section with animated counters
- Footer with minimal design

**Interactive Elements:**
- Particle background animation
- Hover effects on role cards
- Smooth scroll navigation
- Mobile hamburger menu

### 2. auth.html - Authentication
**Sections:**
- Split-screen layout (login/register)
- Role selection radio buttons
- Form validation with Persian messages
- Social login mock buttons

**Interactive Elements:**
- Form toggle animation
- Real-time validation
- Password strength indicator
- Success/error animations

### 3. dashboard-student.html - Student Dashboard
**Sections:**
- Resume editor with locked/unlocked fields
- Syllabus upload area with drag-and-drop
- AI project suggestions (3 cards)
- SkillGraph radar chart
- Recent activity timeline

**Interactive Elements:**
- Auto-saving resume editor
- PDF upload simulation
- Project suggestion animations
- Interactive SkillGraph chart
- Progress indicators

### 4. dashboard-company.html - Company Dashboard
**Sections:**
- Project creation form (multi-step)
- Active projects list
- Applicant management table
- Quick stats cards
- Recent applications

**Interactive Elements:**
- Multi-step form wizard
- Applicant filtering/sorting
- Status change animations
- Chat modal for applicants

### 5. dashboard-professor.html - Professor Dashboard
**Sections:**
- Course cards with student counts
- Student list per course
- Project approval interface
- Score assignment slider
- Course analytics

**Interactive Elements:**
- Expandable course cards
- Student list pagination
- Project approval workflow
- Interactive score slider
- Analytics charts

### 6. project-detail.html - Project Information
**Sections:**
- Project hero with image
- Detailed requirements
- Required skills visualization
- Company information
- Application form

**Interactive Elements:**
- Image gallery
- Skill requirement display
- Application submission
- Success animations

### 7. chat.html - Chat Interface
**Sections:**
- Project list sidebar
- Message thread area
- Message input form
- User status indicators

**Interactive Elements:**
- Real-time message updates
- Typing indicators
- Message search/filter
- LocalStorage persistence

### 8. certificate.html - Digital Certificate
**Sections:**
- Certificate template
- Dynamic QR code generation
- Download options
- Verification instructions

**Interactive Elements:**
- QR code generation
- PDF download simulation
- Share functionality
- Print optimization

### 9. profile.html - Public Profile
**Sections:**
- Student information header
- Skills visualization
- Project portfolio
- Contact information
- Share buttons

**Interactive Elements:**
- SkillGraph display
- Portfolio filtering
- Social sharing
- Copy link functionality

### 10. admin.html - Admin Panel
**Sections:**
- Chat monitoring interface
- User management table
- Platform statistics
- Content moderation queue
- System health indicators

**Interactive Elements:**
- Real-time chat monitoring
- User search/filter
- Moderation actions
- Analytics dashboards

## Technical Implementation

### Core Libraries Integration
- **Anime.js**: Page transitions, micro-interactions
- **Particles.js**: Hero background effects
- **ECharts.js**: SkillGraph and analytics charts
- **Splide.js**: Image carousels and sliders
- **Matter.js**: Physics-based animations

### Data Management
- **localStorage**: User sessions, preferences, chat history
- **JSON Data**: Pre-populated users, projects, courses
- **File Upload Simulation**: PDF upload with progress
- **Real-time Updates**: Simulated with timeouts

### Responsive Design
- **Mobile-first**: Optimized for all screen sizes
- **Touch-friendly**: Large tap targets, swipe gestures
- **Performance**: Optimized images and animations
- **Accessibility**: RTL support, keyboard navigation

### Persian Localization
- **RTL Layout**: Full right-to-left text flow
- **Vazir Font**: Professional Persian typography
- **Cultural Design**: Modern Persian aesthetics
- **Local Content**: Authentic Persian university names

This comprehensive structure ensures a fully functional, professional platform that demonstrates the innovative concept of connecting university education with real-world industry projects.