# Taxerra Property - Modern Responsive Website

A premium, professional, fully responsive website for Taxerra Property - a multi-service real estate and business solutions company.

## 📁 Project Structure

```
Taxerra Property/
├── index.html          # Home page
├── about.html          # About page
├── services.html       # Services page
├── contact.html        # Contact page
├── styles.css          # Main stylesheet
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## 🎯 Features

### Pages
- **Home Page**: Hero section, services overview, why choose us, statistics, testimonials
- **About Page**: Company overview, mission, vision, core values, team, differentiators
- **Services Page**: Detailed service descriptions, pricing, features
- **Contact Page**: Contact form, contact information, map, FAQ

### Design Features
- ✨ Modern, premium design with gradient effects
- 📱 Fully responsive (mobile-first approach)
- 🎨 Professional color scheme (Navy Blue, Teal, White)
- 💫 Smooth animations and transitions
- 🧊 Glassmorphism effects
- 🎯 Clean typography with Google Fonts
- 📊 Animated counters
- 🎪 Hover effects and interactions
- ♿ Semantic HTML for accessibility

### Functionality
- ✅ Smooth scrolling navigation
- 📱 Mobile-responsive hamburger menu
- 🔄 Sticky navigation bar
- 📝 Form validation and error handling
- 💬 FAQ accordion
- 🎬 Scroll animations (fade-in-up)
- 📞 WhatsApp floating button
- ⬆️ Scroll-to-top button
- 🎯 Active navigation links
- 📱 Touch-friendly interface

## 🚀 Quick Start

### Option 1: Direct File Opening
1. Extract all files to a folder
2. Double-click `index.html` to open in your default browser
3. Navigate through pages using the navigation menu

### Option 2: Local Server (Recommended)

**Using Python 3:**
```bash
cd "path/to/Taxerra Property"
python -m http.server 8000
```
Open `http://localhost:8000` in your browser

**Using Node.js (http-server):**
```bash
npm install -g http-server
cd "path/to/Taxerra Property"
http-server
```
Open `http://localhost:8080` in your browser

**Using VS Code Live Server:**
1. Install "Live Server" extension
2. Right-click `index.html`
3. Select "Open with Live Server"

## 🎨 Design System

### Color Palette
- **Primary**: #1a2a4e (Deep Navy Blue)
- **Secondary**: #00b4a6 (Teal)
- **Accent**: #00d4c4 (Light Teal)
- **White**: #ffffff
- **Light Gray**: #f5f7fa
- **Text Dark**: #333333
- **Dark Gray**: #666666

### Typography
- **Headings**: Poppins (Google Fonts)
- **Body**: Inter (System Fonts)
- **Font Weights**: 400, 500, 600, 700

### Spacing
- Base unit: 20px
- Consistent padding/margin throughout
- Responsive adjustments for mobile

## 📱 Responsive Breakpoints

- **Desktop**: 1200px+ (full layout)
- **Tablet**: 768px - 1199px (2-column grid, adjusted spacing)
- **Mobile**: Below 768px (single column, optimized for touch)

## 🔧 Customization Guide

### To Update Contact Information
Edit in all HTML files:
```html
<!-- Phone -->
<a href="tel:+919876543210">+91 9876-543-210</a>

<!-- Email -->
<a href="mailto:info@taxerraproperty.com">info@taxerraproperty.com</a>

<!-- WhatsApp -->
<a href="https://wa.me/919876543210">WhatsApp</a>
```

### AI-Generated Hero Image

The main hero section uses a styled background image (`images/hero-ai.jpg`). To give a polished look:
1. Generate a high‑resolution AI image reflecting a professional real estate/business theme with deep navy and teal tones.
2. Save the file as `hero-ai.jpg` in the `images/` folder (create the folder if needed).
3. Alternatively, update the `background` property in `styles.css` to point at a different filename or URL.

Ensure the image is landscape orientation (16:9 or wider) so it covers the full hero area without important details being cropped.

### To Add/Modify Services
1. Edit the services grid in `index.html`
2. Update the detailed sections in `services.html`
3. Modify counter values in `.stat-number` data attributes

### To Change Colors
Edit CSS variables in `styles.css`:
```css
:root {
    --primary-color: #1a2a4e;
    --secondary-color: #00b4a6;
    --accent-color: #00d4c4;
    /* ... other variables */
}
```

### To Modify Animations
- Adjust animation timing in CSS: `.hero-content { animation: fadeInUp 1s ease-out; }`
- Modify scroll animation delays for stagger effect
- Change transition values throughout CSS

## 📊 Services Offered

1. **Property Buying & Selling** - Expert guidance for transactions
2. **Property Management** - Complete management services
3. **Garbage Collection** - Eco-friendly waste management
4. **Professional Cleaning** - Building and space cleaning
5. **Tax Filing & Compliance** - Business tax services

## 💾 File Descriptions

### index.html
- Homepage with hero section
- Services overview
- Why choose us section
- Statistics with animated counters
- Testimonials
- Call-to-action banner

### about.html
- Company overview
- Mission and vision statements
- Core values (6 cards)
- Team members
- Differentiators

### services.html
- Detailed descriptions of each service
- Service features
- Pricing tiers
- Call-to-action sections

### contact.html
- Contact form with validation
- Contact information boxes
- Office hours
- Google Maps embed
- FAQ accordion with 6 items
- WhatsApp integration

### styles.css
- 1000+ lines of responsive CSS
- Mobile-first design approach
- Animations and transitions
- Glassmorphism effects
- Fully responsive grid systems
- Accessible color contrasts

### script.js
- Mobile menu toggle
- Sticky navigation
- Smooth scrolling
- Form validation
- Animated counters
- FAQ toggle functionality
- Scroll animations
- Accessibility features

## 🌐 Browser Support

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- IE11: ⚠️ Partial support (graceful degradation)

## ♿ Accessibility Features

- Semantic HTML5 elements
- ARIA labels for interactive elements
- Keyboard navigation support
- Keyboard shortcuts (Alt+S for skip to content, Esc to close menu)
- Color contrast compliance
- Focus indicators for form elements
- Screen reader friendly structure

## 🔒 Security Notes

- No external dependencies (pure HTML, CSS, JS)
- Form submission requires backend implementation
- WhatsApp links use standard format
- No storage of user data in frontend

## 📈 Performance Optimization

- Lazy loading support for images
- Debounce/throttle utilities for scroll events
- Minimal animation performance cost
- Optimized CSS with no unused styles
- Efficient JavaScript with no memory leaks

## 🎓 Tech Stack

- **HTML5**: Semantic markup
- **CSS3**: Modern layouts and animations
- **JavaScript**: Vanilla (no frameworks)
- **Icons**: Font Awesome 6.4.0
- **Fonts**: Google Fonts (Poppins, Inter)
- **Maps**: Google Maps Embed API

## 📝 Future Enhancements

- [ ] Dark mode toggle
- [ ] Multi-language support
- [ ] Blog section
- [ ] Service booking system
- [ ] CRM integration
- [ ] Analytics integration
- [ ] Progressive Web App (PWA)
- [ ] Email notification system

## 🤝 Support

For customization or issues:
1. Review the code comments in each file
2. Check CSS variables for quick color changes
3. Modify JavaScript functions for additional functionality

## 📄 License

This website template is provided as-is for Taxerra Property use.

## 🎉 Credits

- Built with HTML5, CSS3, and Vanilla JavaScript
- Icons from Font Awesome
- Fonts from Google Fonts
- Modern design principles applied throughout

---

**Last Updated**: March 4, 2026
**Version**: 1.0
