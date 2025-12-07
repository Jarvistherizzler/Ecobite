# EcoBite - Edible Cutlery Website

A professional, modern React website showcasing EcoBite, an innovative edible cutlery solution that eliminates plastic waste. Created for the Young Inventors program.

## 🌱 About EcoBite

EcoBite is a revolutionary edible cutlery made from 100% natural, plant-based ingredients designed to combat the global plastic waste crisis. Our utensils can be eaten after your meal or will biodegrade naturally within 3-7 days.

## ✨ Website Features

- **Home Page**: Compelling introduction with hero section, features, impact statistics, and testimonials
- **About Page**: Detailed background story, problem statement, and solution overview
- **Product Page**: Comprehensive product information, specifications, and use cases
- **FAQ Page**: Interactive accordion-style frequently asked questions
- **Contact Page**: Contact form with business inquiry section
- **Responsive Design**: Fully mobile-friendly and optimized for all devices
- **Consistent Branding**: Eco-friendly green color scheme with professional design
- **Smooth Navigation**: Easy-to-use navigation bar with active page highlighting

## 🚀 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm (comes with Node.js)

### Installation

1. Clone or navigate to this directory:
```bash
cd jarvis_website
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit: `http://localhost:5173`

## 📦 Project Structure

```
jarvis_website/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Navigation bar component
│   │   ├── Navbar.css
│   │   ├── Footer.jsx          # Footer component
│   │   └── Footer.css
│   ├── pages/
│   │   ├── Home.jsx            # Home page
│   │   ├── Home.css
│   │   ├── About.jsx           # About page
│   │   ├── About.css
│   │   ├── Product.jsx         # Product page
│   │   ├── Product.css
│   │   ├── FAQ.jsx             # FAQ page
│   │   ├── FAQ.css
│   │   ├── Contact.jsx         # Contact page
│   │   └── Contact.css
│   ├── App.jsx                 # Main app component with routing
│   ├── App.css
│   ├── index.css               # Global styles and theme
│   └── main.jsx                # App entry point
├── public/                     # Static assets
├── index.html                  # HTML template
├── package.json                # Project dependencies
└── README.md                   # This file
```

## 🎨 Brand Theme

The website uses an eco-friendly color palette:
- Primary Green: #2d6a4f
- Secondary Green: #40916c
- Light Green: #52b788
- Accent Green: #74c69d
- Pale Green: #95d5b2
- Cream Background: #f8f9fa

## 🛠️ Technologies Used

- **React 19**: Modern UI library
- **React Router DOM**: Client-side routing
- **Vite**: Fast build tool and dev server
- **CSS3**: Custom styling with CSS variables
- **ESLint**: Code quality and consistency

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint to check code quality

## 🌐 Deployment

To deploy this website to production:

1. Build the project:
```bash
npm run build
```

2. The `dist` folder will contain all the static files ready for deployment.

3. Deploy to any static hosting service:
   - **Netlify**: Drag and drop the `dist` folder or connect your Git repository
   - **Vercel**: Import your project and it will auto-detect Vite
   - **GitHub Pages**: Use `gh-pages` package to deploy
   - **Cloudflare Pages**: Connect your repository for automatic deployments

### Quick Deployment Options

**Netlify:**
```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod
```

**Vercel:**
```bash
npm install -g vercel
vercel
```

## 📱 Features Breakdown

### Home Page
- Eye-catching hero section with call-to-action buttons
- Feature cards highlighting product benefits
- Impact statistics
- Customer testimonials
- Call-to-action section

### About Page
- Company story and mission
- Problem statement with statistics
- Detailed solution explanation
- Vision for the future
- Young Inventors program information

### Product Page
- Product overview with visual elements
- Step-by-step "How It Works" guide
- Unique features list
- Technical specifications
- Use case scenarios

### FAQ Page
- Interactive accordion-style questions
- Comprehensive answers to common questions
- Contact call-to-action for additional questions

### Contact Page
- Functional contact form
- Contact information (email, phone, address)
- Social media links
- Business inquiry section

## 🎓 Young Inventors Project

This website was created as part of the Young Inventors unit, showcasing an innovative solution to the global plastic waste problem. The project demonstrates:
- Problem identification and research
- Creative solution development
- Professional presentation and branding
- User-friendly web design
- Environmental consciousness

## 📄 License

This project was created for educational purposes as part of the Young Inventors program.

## 🤝 Contributing

This is a student project for the Young Inventors program. For questions or suggestions, please use the contact form on the website.

---

**EcoBite** - Fighting plastic waste one bite at a time! 🌍💚
