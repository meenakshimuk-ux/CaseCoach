# CaseCoach - AI Case Interview Simulator

A web application that simulates McKinsey/BCG/Bain style consulting case interviews using AI. Practice case interviews with real-time feedback and scoring.

## Problem Solved

Consulting preparation is expensive and inaccessible. Traditional coaching costs $300+/hour, putting quality interview practice out of reach for most students and professionals. CaseCoach democratizes access to high-quality case interview practice by providing an AI interviewer that delivers structured, realistic case experiences with immediate feedback.

## Live Demo

[https://yourusername.github.io/casecoach/](https://yourusername.github.io/casecoach/)

*Screenshot placeholder - add a screenshot of the application in use*

## How to Use

1. **Choose a case type** from 6 available options on the landing page
2. **Start practicing** - engage in a 4-turn conversation with the AI interviewer
3. **Get scored feedback** after each response on Structure, Hypothesis, and Communication
4. **Review your debrief** with detailed performance analysis and improvement tips

Zero installation required. Works in any modern browser. No API keys needed for demo mode.

## Features

### Core Interview Experience
- **6 case types** covering the full MBB interview landscape:
  - Profitability (Beginner)
  - Market Entry (Intermediate) 
  - Market Sizing (Beginner)
  - M&A / Due Diligence (Advanced)
  - Operations (Intermediate)
  - Pricing Strategy (Advanced)

- **4-turn structured interview flow**:
  1. Opening framework approach
  2. Deep dive exploration
  3. Data interpretation
  4. Final recommendation

- **Real-time scoring** after each response:
  - Structure (0-100)
  - Hypothesis quality (0-100)
  - Communication (0-100)

### Advanced Feedback System
- **Turn-by-turn AI feedback** with specific improvement suggestions
- **Overall performance score** with weighted scoring algorithm
- **Detailed debrief page** showing:
  - Overall score and performance category
  - Score breakdown by competency
  - Per-turn review with expandable responses
  - Actionable improvement tips

### User Experience
- **Clean, professional interface** matching consulting industry standards
- **Mobile-responsive design** for practice on any device
- **Session persistence** within browser tab
- **Export functionality** to copy debrief to clipboard

## Architecture

```
Browser (Client-side only)
    |
    | 1. Mock interview responses
    | 2. Local scoring algorithm
    v
SessionStorage (state management)
```

**Key architectural decisions:**
- **Zero backend**: All logic runs in the browser using ES modules
- **Mock responses**: Pre-defined interview responses for demo mode
- **Session storage**: Interview state persists between pages within a session
- **Local scoring**: Client-side scoring algorithm based on response analysis

## Why I Built This

### 1. Accessibility Gap
Most candidates fail cases not because of knowledge gaps but because of structural communication issues. This tool makes those communication patterns visible in real time, providing feedback that's typically only available through expensive coaching.

### 2. Practice Frequency
Effective case interview preparation requires regular practice. Traditional methods (case partners, coaches) are scheduling-constrained. CaseCoach enables daily practice sessions without coordination overhead.

### 3. Objective Feedback
Human feedback varies by coach and session. AI provides consistent, structured evaluation across all practice sessions, helping candidates track genuine improvement over time.

### 4. Cost Barrier
Quality consulting prep shouldn't be a luxury. By leveraging free-tier APIs and browser-based architecture, CaseCoach eliminates the primary barrier to entry for serious candidates.

## Setup for Local Development

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No API keys required for demo mode

### Quick Start
```bash
# Clone the repository
git clone https://github.com/yourusername/casecoach.git
cd casecoach

# Open in browser (no server required)
open index.html
```

### Development Notes
- **No build process**: Pure HTML/CSS/JavaScript with ES modules
- **No dependencies**: Only external dependency is marked.js via CDN
- **Local testing**: Works directly from the filesystem
- **GitHub Pages ready**: Push to main branch to deploy

## Technical Implementation

### Frontend Stack
- **HTML5**: Semantic markup with accessibility features
- **CSS3**: Custom design system with CSS variables and dark mode support
- **Vanilla JavaScript**: ES6+ modules, no frameworks
- **marked.js**: Markdown rendering for AI responses (via CDN)

### API Integration
- **Groq Cloud**: Llama3-70b-8192 model for interview responses
- **OpenAI-compatible**: Standard chat completion format
- **Dual API calls**: Parallel conversation and scoring requests
- **Error handling**: Graceful degradation for API failures

### Data Management
- **localStorage**: API key persistence
- **sessionStorage**: Interview session state
- **No backend**: All client-side processing
- **Export functionality**: Clipboard API for debrief sharing

## Case Content

### Case Design Principles
- **Realistic scenarios**: Based on actual consulting case types
- **Clear objectives**: Specific client problems with measurable outcomes
- **Structured prompts**: 4-turn progression with clear interviewer guidance
- **Authentic data**: Realistic metrics and business contexts

### Interviewer Personalities
Each case features a unique AI interviewer persona:
- **Sarah Chen** (McKinsey): Direct, intellectually rigorous
- **Michael Torres** (Bain): Strategic, challenges assumptions
- **Emily Zhang** (BCG): Methodical, expects clear assumptions
- **David Kumar** (McKinsey): Commercially-minded, sophisticated analysis
- **James Wilson** (Bain): Practical, execution-focused
- **Lisa Park** (BCG): Commercially astute, customer-centric

## Scoring Algorithm

### Competency Weights
- **Framework & Structure**: 30%
- **Hypothesis-Driven Thinking**: 30%
- **Data Interpretation**: 20%
- **Communication & Synthesis**: 20%

### Performance Categories
- **90-100**: Offer-ready (McKinsey/BCG/Bain level)
- **75-89**: Strong candidate (Second-round ready)
- **60-74**: Developing (First-round needs work)
- **Below 60**: Needs practice (Foundation building)

## Deployment

### GitHub Pages
1. Push repository to GitHub
2. Enable GitHub Pages in repository settings
3. Select source as "Deploy from a branch"
4. Choose main branch and root directory
5. Access at `https://username.github.io/casecoach/`

### Custom Domain
Add `CNAME` file with your domain and configure DNS accordingly.

## Contributing

Contributions welcome! Areas for improvement:
- Additional case types and industries
- Enhanced scoring algorithms
- UI/UX refinements
- Mobile app development
- Advanced analytics and progress tracking

## License

MIT License - feel free to use, modify, and distribute.

## Support

For issues, feature requests, or questions:
- Open an issue on GitHub
- Check existing discussions
- Review the troubleshooting guide

---

**Built with passion for democratizing consulting education**  
*Practice makes perfect. CaseCoach makes practice accessible.*