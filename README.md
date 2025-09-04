# 🎨 Crezia - AI Text → Image Generator

<div align="center">
  <img src="/crezia.svg" alt="Crezia Logo" width="80" />
  <h3>Transform your ideas into stunning images with AI</h3>
  <p>A modern, responsive web application for AI-powered text-to-image generation</p>
</div>

## ✨ Features

- 🤖 **AI-Powered Generation** - Create stunning images from text descriptions
- 🎨 **Multiple Styles** - Photorealistic, Artistic, Cinematic, Anime, and more
- 📐 **Flexible Aspect Ratios** - Square, Portrait, Landscape, Wide, Tall
- ✨ **Prompt Enhancement** - AI-powered prompt optimization
- 📱 **Fully Responsive** - Optimized for desktop, tablet, and mobile
- 🔄 **Generation History** - Track and reuse your creations
- ⚡ **Modern UI** - Beautiful animations and futuristic design
- 🎯 **Fast Performance** - Optimized build with hardware acceleration

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd akash-studio

# Install dependencies
npm install

# Create environment file
cp .env.example .env.local

# Add your API keys
# VITE_GEMINI_API_KEY=your_gemini_api_key
# VITE_HUGGINGFACE_TOKEN=your_huggingface_token
```

### Development

```bash
# Start development server
npm run dev

# Open http://localhost:5173
```

### Production

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## 🛠️ Technology Stack

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS, Custom CSS animations
- **AI Services**: Google Gemini, Hugging Face Inference API
- **Build**: Vite with optimizations

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file with:

```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
VITE_HUGGINGFACE_TOKEN=your_huggingface_token_here
```

### API Keys Setup

1. **Google Gemini API**: Get your API key from [Google AI Studio](https://makersuite.google.com/)
2. **Hugging Face**: Get your token from [Hugging Face Settings](https://huggingface.co/settings/tokens)

## 📱 Responsive Design

The application automatically adapts to different screen sizes:

- **Mobile (< 1024px)**: Single column stack layout
- **Desktop (≥ 1024px)**: Three-column layout with sidebars

## 🎨 Features Overview

### Image Generation
- Text-to-image generation using Stable Diffusion XL
- Multiple aspect ratios and artistic styles
- Negative prompts for fine-tuning

### Prompt Enhancement
- AI-powered prompt optimization
- Sophistication levels: Beginner, Advanced, Expert
- Smart suggestions and examples

### History Management
- Visual generation history
- One-click regeneration
- Download functionality

## 🚀 Performance Optimizations

- Hardware-accelerated animations
- Lazy loading and code splitting
- Optimized bundle size
- Hidden scrollbars for clean UI
- SEO-friendly meta tags

## 🔮 Future Enhancements

- [ ] Video generation capabilities
- [ ] Advanced editing tools
- [ ] User accounts and cloud storage
- [ ] Batch generation
- [ ] API rate limiting and queuing

## 👨‍💻 Developer

**Akash S** - Full Stack Developer

## 📄 License

This project is licensed under the MIT License.

---

<div align="center">
  <p>Made with ❤️ using React, TypeScript, and AI</p>
</div>
