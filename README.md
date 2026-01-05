# Restaurant Website

A modern, responsive restaurant website built with Next.js, Tailwind CSS, and Framer Motion.

## Features

- 🎨 **Modern Design**: Clean and professional UI with smooth animations
- 📱 **Fully Responsive**: Optimized for all devices (mobile, tablet, desktop)
- ⚡ **Fast Performance**: Built with Next.js for optimal loading speeds
- 🎭 **Smooth Animations**: Beautiful animations powered by Framer Motion
- 🎯 **Interactive Elements**: Engaging user interactions and hover effects
- 📝 **Contact Form**: Functional reservation booking form
- 🧭 **Smooth Navigation**: Seamless scrolling between sections

## Sections

- **Hero**: Eye-catching landing section with call-to-action
- **About**: Restaurant story with animated statistics
- **Services**: Buffet, delivery, and cafeteria services
- **Reviews**: Customer testimonials carousel
- **Team**: Meet the chef team with interactive cards
- **Contact**: Reservation form with contact information
- **FAQ**: Frequently asked questions with carousel
- **Footer**: Links, social media, and newsletter signup

## Tech Stack

- **Framework**: Next.js 14
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Language**: JavaScript (ES6+)
- **Icons**: Emoji-based icons for better cross-platform compatibility

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd restaurant-website
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
restaurant-website/
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.js
│   │   └── page.js
│   └── components/
│       ├── Navbar.js
│       ├── Hero.js
│       ├── About.js
│       ├── Services.js
│       ├── Reviews.js
│       ├── Team.js
│       ├── Contact.js
│       ├── FAQ.js
│       ├── Footer.js
│       └── ScrollToTop.js
├── public/
├── tailwind.config.js
├── next.config.js
└── package.json
```

## Customization

### Colors
The color scheme can be customized in `tailwind.config.js`:
- Primary: Orange (#f97316)
- Secondary: Slate (#64748b)
- Accent: Cyan (#06b6d4)

### Content
Update the content in each component file:
- Restaurant name and branding
- Menu items and services
- Team member information
- Contact details
- FAQ questions and answers

### Animations
Framer Motion animations can be customized in each component. Common animation patterns:
- `initial`: Starting state
- `animate`: End state
- `whileInView`: Trigger on scroll
- `whileHover`: Hover effects

## Deployment

### Quick Deploy to Vercel
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/restaurant-website)

### Manual Deployment

#### Vercel (Recommended)
1. **Via CLI:**
```bash
npm install -g vercel
vercel login
vercel
vercel --prod
```

2. **Via GitHub:**
   - Push code to GitHub
   - Connect repository to Vercel
   - Deploy automatically

#### Other Platforms
```bash
npm run build
npm start
```

## Performance Optimizations

- Next.js automatic code splitting
- Optimized images with Next.js Image component
- Lazy loading for components
- Efficient CSS with Tailwind's purging
- Smooth animations with Framer Motion

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please contact [your-email@example.com]

---

Made with ❤️ for better dining experiences# RestruentProject
