# Cloud-Based Data Warehouse Website

A modern, professional website showcasing a cloud-based data warehouse built on AWS. Features a stunning light blue and sea/teal color scheme with comprehensive documentation and interactive sections.

## 🎨 Design Features

- **Modern Color Palette**: Light blue (#E0F4FF) and sea/teal (#00BCD4) with gradient accents
- **Attractive Typography**: Bold, modern fonts with optimized hierarchy
- **Responsive Design**: Fully mobile-responsive with smooth animations
- **Premium UI/UX**: Interactive hover effects, smooth transitions, and professional spacing

## 🚀 Features

- **Hero Section**: Compelling introduction with call-to-action buttons
- **Features Showcase**: Detailed breakdown of data warehouse capabilities
- **Architecture Diagram**: Visual representation of the system architecture
- **Tech Stack**: Complete technology stack documentation
- **Analytical Queries**: SQL query examples and use cases
- **Get Started Guide**: Step-by-step deployment instructions
- **Documentation Hub**: Comprehensive project documentation
- **Responsive Navigation**: Smooth navigation across all sections

## 🛠️ Technology Stack

- **Frontend**: Next.js 15+ with React
- **Styling**: Tailwind CSS v4 with custom design tokens
- **Typography**: Modern font system with Geist fonts
- **Backend**: Next.js API routes and Server Actions
- **Deployment**: Optimized for Vercel

## 📁 Project Structure

\`\`\`
├── app/
│   ├── page.tsx                 # Home page
│   ├── layout.tsx               # Root layout with fonts
│   ├── globals.css              # Global styles and design tokens
│   ├── features/page.tsx        # Features page
│   ├── architecture/page.tsx    # Architecture page
│   ├── tech-stack/page.tsx      # Tech stack page
│   ├── queries/page.tsx         # Queries page
│   ├── get-started/page.tsx     # Get started guide
│   └── documentation/page.tsx   # Documentation hub
├── components/
│   ├── header.tsx               # Navigation header
│   ├── hero.tsx                 # Hero section
│   ├── features.tsx             # Features section
│   ├── architecture.tsx         # Architecture section
│   ├── tech-stack.tsx           # Tech stack section
│   ├── queries.tsx              # Queries section
│   ├── cta.tsx                  # Call-to-action section
│   └── footer.tsx               # Footer
└── README.md                    # This file
\`\`\`

## 🎯 Available Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Landing page with hero and overview |
| Features | `/features` | Detailed feature showcase |
| Architecture | `/architecture` | System architecture deep dive |
| Tech Stack | `/tech-stack` | Technology stack details |
| Queries | `/queries` | Analytical queries and SQL examples |
| Get Started | `/get-started` | Deployment and setup guide |
| Documentation | `/documentation` | Comprehensive documentation |

## 🎨 Color Scheme

- **Primary Blue**: `#0288D1` - Main brand color
- **Light Blue**: `#E0F4FF` - Light backgrounds
- **Sea/Teal**: `#00BCD4` - Accent color
- **Dark Navy**: `#0D1B2A` - Text and dark elements
- **Cream**: `#F5F5F0` - Secondary backgrounds

## 🚀 Getting Started

### Installation

1. Clone the repository:
\`\`\`bash
git clone <repository-url>
cd data-warehouse-website
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Run the development server:
\`\`\`bash
npm run dev
\`\`\`

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

\`\`\`bash
npm run build
npm start
\`\`\`

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## ✨ Key Features

### Interactive Navigation
- Smooth scrolling between sections
- Active link highlighting
- Mobile-friendly hamburger menu

### Modern Animations
- Gradient transitions
- Hover effects on buttons and cards
- Smooth page transitions

### Accessibility
- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Screen reader friendly

## 🔧 Customization

### Changing Colors

Edit the design tokens in `app/globals.css`:

\`\`\`css
@theme inline {
  --color-primary: #0288D1;
  --color-accent: #00BCD4;
  --color-light: #E0F4FF;
  /* ... more tokens ... */
}
\`\`\`

### Updating Content

Edit the component files in `components/` to update section content:
- `hero.tsx` - Hero section text and CTA
- `features.tsx` - Feature descriptions
- `architecture.tsx` - Architecture details
- `tech-stack.tsx` - Technology list
- `queries.tsx` - Query examples

## 📚 Documentation

For detailed documentation on each section, visit the `/documentation` page or check individual component files.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For questions or issues, please open an issue on the repository or contact the development team.

---

**Built with ❤️ using Next.js and Tailwind CSS**
