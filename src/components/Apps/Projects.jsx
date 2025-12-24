export default function Projects() {
    const projects = [
      {
        name: 'RECS',
        subtitle: 'Social Recommendation Platform',
        description: 'Fullstack social platform serving 100+ user interactions. Content sharing, follows, likes, comments, real-time notifications.',
        highlights: [
          '21 RESTful API endpoints with <250ms response time',
          'PostgreSQL schema with 6 tables handling social graph relationships',
          'JWT auth, Cloudinary uploads (40+ media files), link previews'
        ],
        tech: ['React', 'FastAPI', 'PostgreSQL', 'JWT', 'Cloudinary'],
        live: 'https://recs-nine.vercel.app/',
        github: 'https://github.com/rayanhidri/recs'
      },
      {
        name: 'Premier League Predictor',
        subtitle: 'ML Classification Pipeline',
        description: 'End-to-end ML pipeline achieving 53% accuracy on 760 matches, outperforming random baseline by 19%.',
        highlights: [
          'Feature engineering & temporal validation to prevent data leakage',
          'SHAP analysis identified market value as strongest predictor (21.6%)',
          'Grid search across 48 hyperparameter combinations'
        ],
        tech: ['Python', 'XGBoost', 'Pandas', 'Scikit-learn', 'SHAP'],
        github: 'https://github.com/rayanhidri/soccer-match-predictor-PL'
      },
      {
        name: 'Tetris AI Battle',
        subtitle: 'Full-Stack Game with Heuristic AI',
        description: 'Competitive Tetris with an undefeated AI opponent scoring 25k-35k points consistently.',
        highlights: [
          'Weighted heuristic evaluation (hole depth, bumpiness, line clears)',
          'Real-time dual-board with 1000+ state updates per game',
          'Custom React hooks + FastAPI backend for stats'
        ],
        tech: ['React', 'FastAPI', 'PostgreSQL', 'Heuristic AI'],
        live: 'https://tetris-ai-battle.vercel.app/',
        github: 'https://github.com/rayanhidri/tetris-ai-battle'
      }
    ]
  
    return (
      <div className="bg-[#ece9d8] h-full overflow-auto">
        {/* Toolbar */}
        <div className="bg-[#ece9d8] border-b border-[#808080] p-1 flex items-center gap-2 text-[11px]">
          <span className="text-gray-600">📁 My Projects</span>
          <span className="text-gray-400">|</span>
          <span className="text-gray-600">{projects.length} items</span>
        </div>
  
        <div className="p-3 space-y-3">
          {projects.map((project, i) => (
            <div key={i} className="bg-white border border-[#808080] rounded-sm shadow-sm">
              {/* Title bar */}
              <div className="bg-gradient-to-r from-[#0058e6] to-[#3c8cf8] px-2 py-1 flex items-center justify-between">
                <span className="text-white text-[12px] font-bold">{project.name}</span>
                <span className="text-white/80 text-[10px]">{project.subtitle}</span>
              </div>
              
              <div className="p-3 text-[12px]">
                <p className="mb-2 text-gray-700">{project.description}</p>
                
                <ul className="mb-2 space-y-1">
                  {project.highlights.map((h, j) => (
                    <li key={j} className="text-[11px] text-gray-600">• {h}</li>
                  ))}
                </ul>
  
                {/* Tech tags */}
                <div className="flex flex-wrap gap-1 mb-2">
                  {project.tech.map((t, j) => (
                    <span key={j} className="px-1.5 py-0.5 bg-[#ece9d8] border border-[#808080] text-[10px]">
                      {t}
                    </span>
                  ))}
                </div>
  
                {/* Links */}
                <div className="flex gap-2 text-[11px]">
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noopener noreferrer" 
                      className="text-[#0058e6] underline hover:text-[#003399]">
                      🌐 Live Demo
                    </a>
                  )}
                  <a href={project.github} target="_blank" rel="noopener noreferrer"
                    className="text-[#0058e6] underline hover:text-[#003399]">
                    💻 GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }