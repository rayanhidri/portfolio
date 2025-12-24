export default function Resume() {
    const resumeText = `
  ================================================================================
                                RAYAN HIDRI
                           rayan.hidri@umontreal.ca
                       LinkedIn: /in/rayanhidri | GitHub: /rayanhidri
  ================================================================================
  
  EDUCATION
  ---------
  BSc Computer Science                                    Expected Summer 2026
  University of Montreal, Canada
  
  Baccalaureate with Highest Honors                       
  Lycée Pilote Bourguiba, Tunis (Selective national exam for admission)
  
  
  PROJECTS
  --------
  RECS | Social Recommendation Platform
    • Fullstack social platform serving 100+ user interactions
    • 21 RESTful API endpoints with <250ms response time
    • Tech: React, FastAPI, PostgreSQL, JWT, Cloudinary
  
  Premier League Match Predictor | ML Pipeline
    • 53% accuracy on 760 matches (19% above baseline)
    • SHAP analysis, grid search across 48 hyperparameter combos
    • Tech: Python, XGBoost, Pandas, Scikit-learn
  
  Tetris AI Battle | Full-Stack Game
    • Undefeated AI opponent scoring 25k-35k points
    • Real-time dual-board with 1000+ state updates per game
    • Tech: React, FastAPI, PostgreSQL, Heuristic AI
  
  
  TECHNICAL SKILLS
  ----------------
  Languages:     Python, JavaScript, Java, SQL, HTML/CSS
  Web Dev:       React, FastAPI, Flask, REST APIs, Tailwind CSS
  ML/Data:       XGBoost, Scikit-learn, Pandas, NumPy, SHAP
  Databases:     PostgreSQL, MySQL, SQLAlchemy
  Tools:         Git, Docker, Vercel, Railway, Jupyter, Linux CLI
  
  
  EXPERIENCE
  ----------
  Team Lead & Fundraiser | Public Outreach          May 2022 – Present
    • Led team of 15-20 fundraisers (Canada's top 10)
    • Exceeded targets by 35%
  
  Math & French Tutor | Private                     Apr 2024 – Sep 2024
    • Tutored 5+ elementary students
  
  
  LANGUAGES
  ---------
  Arabic (Native) | French (C2) | English (C1) | Spanish (A2)
  
  ================================================================================
                      "Tunisian couscous is the best couscous."
  ================================================================================
  `
  
    return (
      <div className="bg-white h-full flex flex-col">
        {/* Notepad menu bar */}
        <div className="bg-[#ece9d8] border-b border-[#808080] px-2 py-0.5 flex gap-4 text-[11px]">
          <span className="hover:bg-[#0058e6] hover:text-white px-1 cursor-pointer">File</span>
          <span className="hover:bg-[#0058e6] hover:text-white px-1 cursor-pointer">Edit</span>
          <span className="hover:bg-[#0058e6] hover:text-white px-1 cursor-pointer">Format</span>
          <span className="hover:bg-[#0058e6] hover:text-white px-1 cursor-pointer">Help</span>
        </div>
  
        {/* Content */}
        <pre className="flex-1 p-2 text-[11px] font-mono overflow-auto whitespace-pre-wrap leading-relaxed">
          {resumeText}
        </pre>
      </div>
    )
  }