<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Carousel Studio Pro - مصمم الكاروسيل الاحترافي

Professional AI-powered carousel design studio for creating stunning social media content.

## 🚀 Quick Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/YOUR_REPO)

### Deploy Steps:

1. **Push to GitHub** (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```

2. **Connect to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Add environment variable: `GEMINI_API_KEY`
   - Click "Deploy"

3. **Manual Deploy** (Alternative):
   ```bash
   # Install Vercel CLI
   npm i -g vercel

   # Login to Vercel
   vercel login

   # Deploy
   vercel
   ```

## Run Locally

**Prerequisites:** Node.js 18+

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   - Copy `.env.example` to `.env.local`
   - Add your Gemini API key:
     ```
     GEMINI_API_KEY=your_api_key_here
     ```

3. **Run development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

5. **Preview production build:**
   ```bash
   npm run preview
   ```

## 📁 Project Structure

```
├── App.tsx                 # Main application component
├── components/
│   └── CarouselSlide.tsx   # Carousel slide component
├── services/
│   └── geminiService.ts    # AI service integration
├── types.ts                # TypeScript type definitions
├── styles.css              # Global styles
├── index.html              # HTML entry point
├── index.tsx               # React entry point
├── vite.config.ts          # Vite configuration
├── vercel.json             # Vercel deployment config
└── package.json            # Dependencies & scripts
```

## 🛠️ Tech Stack

- **Framework:** React 19
- **Build Tool:** Vite 6
- **Language:** TypeScript
- **AI Integration:** Google Gemini AI
- **Styling:** Custom CSS
- **Export:** html-to-image

## 🎨 Features

- 🎨 AI-powered content generation
- 🌈 Professional color themes
- 📱 Responsive design preview
- 💾 Export as high-quality PNG
- 🖼️ Custom logo upload
- ✨ CSS effects library
- 🔄 Multi-slide support

## 🔑 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `GEMINI_API_KEY` | Your Google Gemini API key | Yes |

Get your API key from: [Google AI Studio](https://makersuite.google.com/app/apikey)

## 📝 Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |

## 🌐 Deployment

This project is configured for easy deployment on Vercel:

- ✅ Pre-configured `vercel.json` with SPA rewrites
- ✅ Environment variable support
- ✅ Build and output configuration
- ✅ Vite framework detection

## 📄 License

MIT License - feel free to use this project for your needs.

---

<div align="center">
  <strong>Built with ❤️ using React + Vite + Gemini AI</strong>
</div>
