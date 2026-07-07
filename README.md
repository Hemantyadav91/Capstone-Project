# PromptCraft AI 🚀

PromptCraft AI is a premium, responsive, frontend-only React 19 application designed to act as an AI-powered **Prompt Optimizer**. It transforms simple, rough user prompt drafts into highly effective, structured, and detailed prompts using the **Google Gemini API** (via direct `fetch` calls). 

This project was built as a freestyle capstone submission for the **Google & Kaggle 5-Day AI Agents Intensive**.

---

## ✨ Features

* **Expert Prompt Optimizer**: Translates raw drafts into structured prompts using a tailored prompt-engineering template.
* **Granular Options**: Fine-tune your AI outputs by specifying:
  * **Category**: 9 options (Coding, Writing, study, Image Gen, Marketing, etc.).
  * **Creativity Level**: Low, Medium, and High (adjusts model temperature).
  * **Output Length**: Short, Medium, and Detailed.
* **Results Dashboard**:
  * **Optimized Prompt**: Displayed in a monospace card with single-click copy-to-clipboard and plain-text file download (`.txt`) utilities.
  * **Optimization Analysis**: Bullet points explaining what was improved (persona injection, clarity fixes, variable setups) and why.
  * **Pro Usage Tips**: Actionable instructions and follow-up prompts to run the template.
* **Persistent History**: Keeps your last 5 optimizations saved locally using `localStorage`. Restore, single-delete, or clear history instantly.
* **Sleek Glassmorphic Design**: A modern HSL color system that shifts smoothly between **Light Mode** and **Dark Mode** (saved in browser memory).
* **High Accessibility**: Includes keyboard focus indicators (`:focus-visible`), aria landmarks, semantic HTML structures, and high contrast themes.

---

## 🛠️ Technology Stack

* **React 19** (Functional Components, Hooks, State lifting, and Memoization)
* **Vite** (Next-generation front-end bundling tool)
* **JavaScript** (ES6+)
* **CSS3** (Custom Vanilla CSS, variables, flexbox, grid, keyframe animations, and glassmorphism)
* **Google Gemini API** (Direct HTTP `fetch` to `gemini-2.5-flash`)
* **Local Storage API** (Browser-side cache persistence)

*No external CSS libraries (Bootstrap/Tailwind) or heavy state/rendering packages were used, ensuring a fast, lightweight, and zero-dependency production build.*

---

## 📁 Folder Structure

```text
src/
├── assets/                     # Graphic assets
├── components/                 # Isolated modular UI components
│   ├── Footer/
│   │   ├── Footer.jsx
│   │   └── Footer.css
│   ├── Hero/
│   │   ├── Hero.jsx
│   │   └── Hero.css
│   ├── History/
│   │   ├── History.jsx
│   │   └── History.css
│   ├── Loader/
│   │   ├── Loader.jsx
│   │   └── Loader.css
│   ├── Navbar/
│   │   ├── Navbar.jsx
│   │   └── Navbar.css
│   ├── PromptForm/
│   │   ├── PromptForm.jsx
│   │   └── PromptForm.css
│   ├── ResultCard/
│   │   ├── ResultCard.jsx
│   │   └── ResultCard.css
│   ├── ExplanationCard/
│   │   ├── ExplanationCard.jsx
│   │   └── ExplanationCard.css
│   └── TipsCard/
│       ├── TipsCard.jsx
│       └── TipsCard.css
├── services/
│   └── gemini.js               # Gemini API fetch wrapper
├── utils/
│   ├── promptTemplate.js       # System instruction prompts
│   └── storage.js              # LocalStorage history helpers
├── App.jsx                     # Root React state container
├── App.css                     # Root layout stylesheets
├── main.jsx                    # React entrypoint
└── index.css                   # Core tokens, light/dark modes variables
```

---

## 🚀 Installation & Local Development

### 1. Clone the repository
```bash
git clone <your-repository-url>
cd Capstone-Project
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure your API Key
Create a `.env` file in the root directory and add your Google Gemini API Key (obtained from [Google AI Studio](https://aistudio.google.com/)):
```env
VITE_GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

### 4. Run the development server
```bash
npm run dev
```
Open **[http://localhost:5173](http://localhost:5173)** in your browser.

### 5. Build for Production
To bundle and optimize the application files for static hosting:
```bash
npm run build
```

---

## 🌐 Deployment Instructions

Since this is a front-end-only client app, you can host it for free on static providers.

### A. Deploying to Vercel
1. Install the Vercel CLI or link your repository to the **Vercel Dashboard**.
2. Make sure you add `VITE_GEMINI_API_KEY` with your actual API key under **Project Settings > Environment Variables**.
3. Deploy:
   ```bash
   vercel
   ```

### B. Deploying to GitHub Pages
1. Install the deployment helper package as a dev dependency:
   ```bash
   npm install gh-pages --save-dev
   ```
2. Update your `vite.config.js` to include the repository subdirectory path as the base:
   ```javascript
   export default defineConfig({
     base: '/<your-repository-name>/',
     plugins: [react()],
   })
   ```
3. Add deployment scripts to your `package.json`:
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```
4. Set up the environment variable in your GitHub repository secrets, or deploy with variables inline, then run:
   ```bash
   npm run deploy
   ```

---

## 💡 Future Enhancements

* **Multi-model selection**: Allow toggling between `gemini-2.5-flash` and `gemini-2.5-pro` for complex logic.
* **Custom Prompt Categories**: Enable users to add and manage their own template sectors.
* **Variable Input Fields**: Automatically parse template placeholders `[brackets]` in the UI and generate text fields to fill them in before copying.

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more details.
