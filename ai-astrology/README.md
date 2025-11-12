# ✨ AI Astrology Application

A beautiful, interactive astrology application powered by Google Gemini AI that generates personalized horoscopes based on your zodiac sign.

## 🌟 Features

- **12 Zodiac Signs** - Select from all 12 zodiac signs with beautiful visual cards
- **Multiple Timeframes** - Get daily, weekly, or monthly horoscopes
- **AI-Powered** - Uses Google Gemini AI for intelligent, personalized readings
- **Beautiful UI** - Stunning cosmic-themed interface with animated starry background
- **Responsive Design** - Works perfectly on desktop, tablet, and mobile devices

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- A Google Gemini API key

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd ai-astrology
```

2. Install dependencies:
```bash
npm install
```

3. Set up your environment variables:
```bash
cp .env.example .env
```

4. Get your Google Gemini API key:
   - Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Create a new API key
   - Copy the key

5. Add your API key to `.env`:
```
VITE_GEMINI_API_KEY=your_api_key_here
```

### Running the Application

Start the development server:
```bash
npm run dev
```

Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`)

## 🎨 How to Use

1. **Select Your Zodiac Sign** - Click on your zodiac sign card from the grid
2. **Choose a Timeframe** - Select daily, weekly, or monthly
3. **Get Your Horoscope** - Click the "Get My Horoscope" button
4. **Read Your Fortune** - Your personalized horoscope will appear below

## 🛠️ Tech Stack

- **React** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Google Generative AI** - AI-powered content generation
- **CSS3** - Styling with animations

## 📁 Project Structure

```
ai-astrology/
├── src/
│   ├── services/
│   │   └── geminiservice.ts    # Gemini AI integration
│   ├── constants/
│   │   └── zodiac.ts            # Zodiac signs data
│   ├── App.tsx                  # Main application component
│   ├── App.css                  # Application styles
│   └── main.tsx                 # Entry point
├── .env.example                 # Environment variables template
└── package.json                 # Dependencies
```

## �� Features Breakdown

### Zodiac Signs
- Aries, Taurus, Gemini, Cancer, Leo, Virgo
- Libra, Scorpio, Sagittarius, Capricorn, Aquarius, Pisces

### Horoscope Categories
Each horoscope includes insights about:
- 💫 Overall Mood
- ❤️ Love & Relationships
- 💼 Career & Work
- 🏥 Health & Wellness

## 🌈 Customization

You can customize the application by:
- Modifying zodiac signs in `src/constants/zodiac.ts`
- Adjusting styles in `src/App.css`
- Changing the AI prompt in `src/services/geminiservice.ts`

## 📝 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Powered by [Google Gemini AI](https://deepmind.google/technologies/gemini/)
- Built with [React](https://react.dev/) and [Vite](https://vitejs.dev/)

---

Made with ✨ and 🔮
