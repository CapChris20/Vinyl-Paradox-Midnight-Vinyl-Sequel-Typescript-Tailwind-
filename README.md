# 🎵 Vinyl Paradox - Midnight Vinyl Sequel

<div align="center">
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript ES6+">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/Canvas_API-FF6B6B?style=for-the-badge&logo=html5&logoColor=white" alt="Canvas API">
</div>

<div align="center">
  <h3>🌙 An Immersive Synthwave Music Experience</h3>
  <p>Experience the nostalgic vibes of the 80s with this retro-futuristic music player featuring dynamic visualizations and smooth animations.</p>
</div>

---

## PREVIEWS
 <img src="https://cdn.corenexis.com/view/8689666168" alt="Canvas API">

_ _ _ 

## ✨ Features

### 🎶 **Multi-Artist Music Player**
- **Kanye West**, **Travis Scott**, and **Tyler The Creator** dedicated pages
- iTunes API integration for high-quality music previews
- Real-time search functionality with debounced input
- Shuffle and repeat modes
- Volume controls with smooth transitions

### 🎨 **Immersive Visual Experience**
- **Synthwave-themed UI** with neon colors and retro aesthetics
- **Dynamic canvas visualizations** that sync with music
- **Rotating retro image gallery** (25+ curated synthwave images per artist)
- **Animated background videos** with seamless loops
- **Responsive design** that works on all devices

### 🚀 **Performance Optimized**
- Debounced search to prevent excessive API calls
- Optimized canvas rendering with efficient drawing algorithms
- Smooth animations using CSS transitions and keyframes
- Lazy loading for better performance

### 🎯 **Interactive Controls**
- **Play/Pause/Next/Previous** controls with intuitive icons
- **Progress bar** with click-to-seek functionality
- **Volume controls** with real-time feedback
- **Search bar** with instant results
- **Shuffle and repeat** modes

---

## 🛠️ Tech Stack

| Technology | Purpose | Version |
|------------|---------|---------|
| **TypeScript** | Type-safe development and interfaces | ES2017 |
| **JavaScript (ES6+)** | Compiled output and runtime logic | Latest |
| **HTML5** | Structure and semantic markup | HTML5 |
| **Tailwind CSS** | Styling and responsive design | CDN |
| **Canvas API** | Dynamic visualizations and effects | Native |
| **iTunes API** | Music data and preview URLs | REST API |
| **Font Awesome** | Icons and UI elements | 6.5.1 |
| **Google Fonts** | Typography (Orbitron, Press Start 2P, Righteous) | Latest |

---

## 🎨 Visual Design

### Color Palette
- **Synthwave Cyan**: `#2DE2E6` - Primary accent color
- **Neon Magenta**: `#FF6BCF` - Secondary accent color
- **Retro Purple**: `#682da7` - Background gradients
- **Neon Pink**: `#FF9DEB` - Highlight color
- **Dark Purple**: `#a600ff90` - Overlay effects

### Typography
- **Orbitron**: Main headings and UI elements
- **Press Start 2P**: Retro pixel-style text
- **Righteous**: Decorative elements

### Animations
- **Shimmer effects** on buttons and text
- **Smooth transitions** for all interactive elements
- **Rotating image carousel** with fade effects
- **Pulsing neon glows** on active elements

---

## 📁 Project Structure

```
midnight-vinyl-sequel/
├── 🎵 Music Data
│   ├── Kanye_West.json          # Kanye's discography
│   ├── Travis_Scott.json        # Travis Scott's tracks
│   └── Tyler_The_Creator.json   # Tyler's music collection
├── 🎨 Artist Pages
│   ├── index.html               # Main landing page
│   ├── ye.html                  # Kanye West player
│   ├── travis.html              # Travis Scott player
│   └── tyler.html               # Tyler The Creator player
├── ⚡ TypeScript Logic
│   ├── ye.ts                    # Kanye player functionality (TypeScript)
│   ├── travis.ts                # Travis player functionality (TypeScript)
│   ├── tyler.ts                 # Tyler player functionality (TypeScript)
│   ├── ye.js                    # Compiled JavaScript output
│   ├── travis.js                # Compiled JavaScript output
│   ├── tyler.js                 # Compiled JavaScript output
│   └── songs.js                 # iTunes API data fetcher
├── 🖼️ Visual Assets
│   ├── images/                  # 45+ curated synthwave images
│   ├── *.mp4                    # Background video files
│   └── *.png                    # Artist profile images
├── 🧪 Testing
│   ├── __tests__/               # Jest test suites
│   ├── jest.config.js           # Jest configuration
│   └── src/musicPlayerUtils.js  # Utility functions
└── 📋 Configuration
    ├── package.json             # Dependencies and scripts
    ├── tsconfig.json            # TypeScript configuration
    ├── netlify.toml             # Deployment configuration
    └── .env.example             # Environment variables template
```

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v14 or higher)
- **TypeScript** (for development)
- **Modern web browser** with ES6+ support
- **Internet connection** for iTunes API and CDN resources

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/midnight-vinyl-sequel.git
   cd midnight-vinyl-sequel
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Compile TypeScript** (if making changes)
   ```bash
   npx tsc
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```
   This will start a local server at `http://localhost:8000`

5. **Open in your browser**
   Navigate to `http://localhost:8000` to experience the synthwave vibes!

### Alternative: Direct File Opening
Simply open any of the HTML files directly in your browser for instant access.

---

## 🎮 Usage

### Music Player Controls
- **▶️ Play/Pause**: Toggle music playback
- **⏭️ Next/Previous**: Navigate through tracks
- **🔀 Shuffle**: Randomize track order
- **🔁 Repeat**: Loop current track
- **🔊 Volume**: Adjust audio levels
- **🔍 Search**: Find specific tracks instantly

### Visual Features
- **Canvas Visualizations**: Dynamic graphics that respond to music
- **Image Carousel**: Rotating gallery of retro images
- **Background Videos**: Immersive synthwave environments
- **Smooth Animations**: Fluid transitions and effects

---

## 🧪 Testing

The project includes comprehensive test coverage:

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

### Test Coverage
- **Unit Tests**: Music player functionality, canvas rendering, search logic
- **Integration Tests**: End-to-end user workflows
- **Performance Tests**: Canvas optimization and memory usage

---

## 🎵 Music Data

The project fetches music data from the iTunes API for three featured artists:

### Kanye West
- **Genre**: Hip-Hop, Experimental
- **Notable Albums**: My Beautiful Dark Twisted Fantasy, Yeezus, The Life of Pablo
- **Tracks Available**: 200+ songs with previews

### Travis Scott
- **Genre**: Hip-Hop, Trap, Psychedelic
- **Notable Albums**: Astroworld, Rodeo, Birds in the Trap Sing McKnight
- **Tracks Available**: 150+ songs with previews

### Tyler The Creator
- **Genre**: Hip-Hop, Alternative, Experimental
- **Notable Albums**: Flower Boy, Igor, CALL ME IF YOU GET LOST
- **Tracks Available**: 100+ songs with previews

---

## 🚀 Deployment

### Netlify (Recommended)
```bash
npm run deploy
```

### Firebase Hosting
```bash
npx firebase-tools deploy --only hosting
```

### Manual Deployment
Upload all files to any static hosting service (GitHub Pages, Vercel, etc.)

---

## 🎨 Customization

### Adding New Artists
1. Add artist name to the `artists` array in `songs.js`
2. Create a new HTML page following the existing structure
3. Add corresponding TypeScript file with artist-specific logic and interfaces
4. Compile TypeScript to JavaScript: `npx tsc`
5. Update the main navigation

### Modifying Visual Styles
- Edit the Tailwind configuration in each HTML file
- Customize colors in the `synth` and `retro` color palettes
- Add new animations in the `keyframes` section

### Canvas Customization
- Modify the `drawRetroImage()` function for different visual effects
- Adjust the image rotation timing and transitions
- Add new visualization patterns

---

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit your changes**: `git commit -m 'Add amazing feature'`
4. **Push to the branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

### Areas for Contribution
- **New Artists**: Add more artist pages and music collections
- **Visual Effects**: Enhance canvas visualizations and animations
- **Performance**: Optimize rendering and memory usage
- **Accessibility**: Improve keyboard navigation and screen reader support
- **Mobile**: Enhance mobile experience and touch controls

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **iTunes API** for providing music data and previews
- **Tailwind CSS** for the amazing utility-first CSS framework
- **Font Awesome** for the beautiful icons
- **Google Fonts** for the retro typography
- **The Synthwave Community** for inspiration and aesthetic guidance

---

<div align="center">
  <p>Made with ❤️ and lots of synthwave vibes</p>
  <p>🌙 Welcome to the Midnight Vinyl experience 🌙</p>
</div>
