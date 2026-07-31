# Yousuf Buhari K M — Android & Web Developer Portfolio

A modern, responsive single-page portfolio showcasing Android and Web development projects, technical skills, career timeline, and professional contact information. Built with React and Tailwind CSS, featuring seamless view-based navigation and dark mode support.

## 🛠️ Tech Stack

### Core Framework
- **React 18.1.0** - Modern React with hooks and functional components
- **React Scripts 5.0.1** - Create React App build tooling

### UI & Styling
- **Tailwind CSS 3.4** - Utility-first CSS framework for rapid UI development
- **PostCSS & Autoprefixer** - CSS processing tools
- **Custom CSS** - Specific design tokens and animations in `index.css` & `App.css`

### Icons & Assets
- **React Icons 5.7.0** - Comprehensive icon library

### Functionality
- **EmailJS** - Contact form email service integration

## ✨ Features

- **View-Based Navigation:** Fast section switching with URL hash and browser history support without long vertical scrolls.
- **SEO Optimized:** Metadata, Open Graph, and Twitter tags configured for optimal search engine visibility and social sharing.
- **Light & Dark Theme Toggle:** Full dark mode support with localStorage persistence and adaptive cards.
- **EmailJS Contact Form:** Direct email sending integration with inline toast alerts.
- **Responsive Sidebar Layout:** Mobile drawer menu and desktop sticky sidebar for seamless browsing.
- **Performance Optimized:** Kept bundle sizes extremely light by replacing heavy third-party packages.

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yousufbuhari/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   Create a `.env` file in the root directory for EmailJS integration:
   ```env
   REACT_APP_EMAILJS_SERVICE_ID=your_emailjs_service_id
   REACT_APP_EMAILJS_TEMPLATE_ID=your_emailjs_template_id
   REACT_APP_EMAILJS_PUBLIC_KEY=your_emailjs_public_key
   ```

4. **Start development server**
   ```bash
   npm start
   ```
   Opens at [http://localhost:3000](http://localhost:3000)

5. **Build for production**
   ```bash
   npm run build
   ```

## ⚙️ Configuration

### Customization

- **Personal Information**: Update personal details in `src/components/AboutMe.js`
- **Projects**: Replace project information in `src/components/Projects.js`
- **Skills**: Modify languages, frameworks, and tools in `src/components/Skills.js`
- **Career/Experience**: Update your timeline and roles in `src/components/Experience.js`
- **Contact Links**: Update social media links in `src/components/Contact.js` and `src/components/Sidebar.js`

### Styling Customization
- **Tailwind Config**: Modify `tailwind.config.js` to change brand colors, fonts, or breakpoints.
- **Global CSS**: Adjust base styles and custom utilities in `src/index.css`.

## 💼 Projects Showcased

- **Jus Ride (Android App)**: Complete cycling community platform for riders. (Kotlin, MVVM, Room DB, Firebase, Ola Maps)
- **MoneyMate (Android App)**: Personal finance and expense tracking application. (Kotlin, Jetpack Compose, Material Design 3)
- **YouCallMe (Web App)**: Privacy-focused communication platform. (React 19, Vite, Tailwind CSS)
- **Portfolio Website**: This very platform.

## 📱 Responsive Design

The portfolio is fully responsive, leveraging Tailwind's mobile-first breakpoints:
- **Mobile**: up to 767px (Collapsible drawer menu)
- **Tablet & Desktop**: 768px and above (Sticky sidebar layout)

## 🚀 Deployment

This project can be easily deployed to platforms like GitHub Pages, Vercel, or Firebase Hosting. 
Build the project using `npm run build` and deploy the `build/` folder.

## 📄 License

This project is licensed under the MIT License.