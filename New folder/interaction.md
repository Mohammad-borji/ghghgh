# KarDars Platform - Interaction Design

## Core User Interactions

### 1. Landing Page (index.html)
- **Hero Section**: Animated background with floating particles
- **Role Selection**: Three large glassmorphism cards for Student/Company/Professor
- **Navigation**: Smooth scroll to sections, mobile hamburger menu
- **Call-to-Action**: Animated buttons leading to auth page

### 2. Authentication (auth.html)
- **Dual Form**: Login/Register toggle with smooth transition
- **Role Selection**: Radio buttons for user type selection
- **Form Validation**: Real-time Persian validation messages
- **Social Login**: Mock buttons for Google/LinkedIn (show popup)

### 3. Student Dashboard (dashboard-student.html)
- **Resume Editor**: 
  - Editable fields: Name, Email, Phone, Bio, Skills
  - Locked fields: University, Major, GPA (auto-filled)
  - Auto-save to localStorage
- **Syllabus Upload**: 
  - Drag-and-drop PDF upload area
  - Progress bar simulation
  - AI analysis trigger
- **Project Suggestions**: 
  - 3 animated cards appearing after upload
  - Each card shows: Company, Project type, Match percentage
  - Click to view project details
- **SkillGraph**: 
  - Interactive radar chart with Chart.js
  - 6 skills: Programming, Design, Management, Communication, Research, Analysis
  - Hover effects and animation

### 4. Company Dashboard (dashboard-company.html)
- **Project Creation**:
  - Multi-step form with progress indicator
  - Project type selection: Paid/Academic/Resume-only
  - Skills requirement selector
  - Rich text description editor
- **Applicant Management**:
  - Filterable applicant list
  - Status badges: Pending/Approved/Rejected
  - Quick action buttons
- **Chat Integration**:
  - Click applicant → open chat modal
  - Real-time message simulation

### 5. Professor Dashboard (dashboard-professor.html)
- **Course Management**:
  - Course cards with student count
  - Expandable student lists
  - Project assignment interface
- **Project Approval**:
  - Project cards with student info
  - Score slider (4-8 scale)
  - Approval/Rejection buttons
- **Analytics**:
  - Course performance charts
  - Student engagement metrics

### 6. Project Detail (project-detail.html)
- **Project Information**:
  - Hero image with glassmorphism overlay
  - Detailed requirements and timeline
  - Required SkillGraph visualization
- **Application Flow**:
  - Apply button with confirmation modal
  - Resume upload for application
  - Success animation

### 7. Chat Interface (chat.html)
- **Message Threads**:
  - Left sidebar: Project list
  - Main area: Message bubbles
  - Typing indicators
- **LocalStorage**:
  - Message persistence
  - User preferences
  - Chat history

### 8. Certificate Generation (certificate.html)
- **Dynamic Certificate**:
  - Student name and project details
  - QR code generation
  - Download as PDF functionality
- **Verification**:
  - QR code scanner simulation
  - Certificate validation

### 9. Public Profile (profile.html)
- **Shareable Resume**:
  - Clean, professional layout
  - SkillGraph display
  - Project portfolio
- **Social Sharing**:
  - Copy link button
  - Social media mock buttons

### 10. Admin Panel (admin.html)
- **Chat Supervision**:
  - Real-time chat monitoring
  - User search and filter
  - Message moderation tools
- **Analytics Dashboard**:
  - Platform usage statistics
  - User activity charts
  - Content moderation queue

## Technical Implementation Notes

### Data Management
- All data stored in localStorage for offline functionality
- JSON structure for users, projects, messages, courses
- Automatic data backup and restore

### Animation Libraries
- Anime.js for smooth transitions and micro-interactions
- Particles.js for hero background effects
- ECharts.js for data visualizations

### Responsive Design
- Mobile-first approach
- Touch-friendly interactions
- Swipe gestures for mobile navigation

### Accessibility
- Full keyboard navigation support
- Screen reader compatibility
- High contrast mode option