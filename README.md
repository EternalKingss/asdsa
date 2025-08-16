# Jarvis AI Assistant Landing Page

A modern, responsive landing page for the Jarvis AI Assistant project - your personal AI assistant inspired by Iron Man's Jarvis. Built with React, TypeScript, Vite, shadcn-ui, and Tailwind CSS.

## Features

- 🤖 **Jarvis-themed Design** - Inspired by Iron Man's AI assistant
- 🎨 Modern, futuristic blue/cyan gradient design
- 📱 Fully responsive design for all devices
- ⚡ Fast development with Vite
- 🔧 Type-safe with TypeScript
- 🎭 Beautiful UI components with shadcn-ui
- 🎨 Utility-first CSS with Tailwind CSS
- 🧠 AI brain animations and circuit board visualizations
- 🎤 Voice command examples and demonstrations
- ✨ Smooth hover effects and transitions
- 📦 Complete installation guide

## About Jarvis AI Assistant

This landing page showcases the Jarvis AI Assistant - a Python-based voice-controlled AI assistant that can:

- **Voice Recognition** - Wake word detection with "Hey Jarvis"
- **System Control** - Open applications, manage files, control system
- **GPT Integration** - Powered by OpenAI's GPT-4 for intelligent conversations
- **Web Automation** - Search the web, open websites, send emails
- **File Management** - Create, move, delete files and folders
- **Media Control** - Control music playback, adjust volume
- **Customizable** - Add custom commands and responses
- **Secure & Private** - Data stays local with encrypted API keys

## Getting Started

### Prerequisites

Make sure you have Node.js installed on your system (version 16 or higher recommended).

### Installation

1. Open a terminal/command prompt
2. Navigate to the project directory:
   ```bash
   cd C:\Users\force\Desktop\ai-landing-page
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

### Development

To start the development server:

```bash
npm run dev
```

This will start the development server at `http://localhost:5173`. The page will automatically reload when you make changes.

### Build for Production

To build the project for production:

```bash
npm run build
```

This will create a `dist` folder with the optimized production build.

### Preview Production Build

To preview the production build locally:

```bash
npm run preview
```

## Project Structure

```
src/
├── components/          # React components
│   ├── ui/             # shadcn-ui components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   └── input.tsx
│   └── LandingPage.tsx # Main Jarvis landing page component
├── lib/                # Utility functions
│   └── utils.ts
├── App.tsx            # Main App component
├── main.tsx           # Entry point
├── index.css          # Global styles and Tailwind
└── vite-env.d.ts      # TypeScript declarations
```

## Customization

### Colors & Theme
The color scheme uses a blue/cyan gradient theme inspired by Jarvis. Colors are defined in `src/index.css` using CSS custom properties. The main colors are:
- Primary: Blue (#3b82f6)
- Secondary: Cyan (#06b6d4)
- Accent: Indigo (#6366f1)

### Content
All content can be edited in `src/components/LandingPage.tsx`. The component includes:
- **Navigation** - Responsive navbar with mobile menu
- **Hero Section** - Animated Jarvis brain with orbiting elements
- **Features Section** - 9 key Jarvis capabilities
- **Voice Commands** - 6 categories of example commands
- **Installation Guide** - Step-by-step setup instructions
- **Demo Section** - Video placeholder and feature highlights
- **Call-to-Action** - Download buttons and GitHub links
- **Footer** - Contact information and resources

### Animations
Custom animations include:
- **Brain Pulse** - Central AI brain with pulsing glow
- **Orbiting Elements** - Icons rotating around the brain
- **Circuit Board** - Animated SVG circuit patterns
- **Hover Effects** - Scale and color transitions
- **Floating Particles** - Background animated circles

## Jarvis AI Assistant Setup

The landing page includes installation instructions for the actual Jarvis AI Assistant:

1. **Download:** `git clone https://github.com/your-username/Jarvis.git`
2. **Install Dependencies:** `pip install -r requirements.txt`
3. **Configure API Keys:** `python setup_api_keys.py`
4. **Launch Jarvis:** `python main.py`

## Voice Commands Featured

The landing page showcases these command categories:
- **System Control** - Open apps, manage windows
- **File Management** - Create, delete, organize files
- **Web & Search** - Browse internet, get information
- **Media Control** - Music playback, volume control
- **AI Assistance** - Conversations, help, translation
- **Smart Automation** - Custom workflows and routines

## Technologies Used

- **Vite** - Build tool and development server
- **React 18** - UI library with hooks
- **TypeScript** - Type safety and better development
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn-ui** - Beautiful, accessible UI components
- **Lucide React** - Icon library

## Browser Support

This project supports all modern browsers including:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Features

- **Code Splitting** - Automatic code splitting with Vite
- **Tree Shaking** - Remove unused code
- **Optimized Images** - Efficient SVG animations
- **Minimal Bundle** - Lightweight dependencies
- **Fast HMR** - Hot module replacement in development

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For questions about the landing page:
- Create an issue on GitHub
- Check the documentation
- Join our Discord community

For the Jarvis AI Assistant:
- Visit the main Jarvis repository
- Check the installation guide
- Review voice command documentation
