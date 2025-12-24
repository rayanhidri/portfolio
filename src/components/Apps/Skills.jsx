export default function Skills() {
    const skillCategories = [
      {
        name: 'Languages',
        icon: '💻',
        skills: ['Python', 'JavaScript', 'Java', 'SQL', 'HTML/CSS']
      },
      {
        name: 'Web Development',
        icon: '🌐',
        skills: ['React', 'Hooks & Context API', 'FastAPI', 'Flask', 'REST APIs', 'Tailwind CSS']
      },
      {
        name: 'Data Science & ML',
        icon: '🤖',
        skills: ['XGBoost', 'Scikit-learn', 'Pandas', 'NumPy', 'SHAP', 'Feature Engineering']
      },
      {
        name: 'Databases',
        icon: '🗄️',
        skills: ['PostgreSQL', 'MySQL', 'SQLAlchemy']
      },
      {
        name: 'Tools',
        icon: '🛠️',
        skills: ['Git/GitHub', 'Docker', 'Vercel', 'Railway', 'Jupyter', 'Linux/Unix CLI']
      }
    ]
  
    return (
      <div className="bg-[#ece9d8] h-full overflow-auto p-3">
        <div className="grid grid-cols-2 gap-3">
          {skillCategories.map((category, i) => (
            <div key={i} className="bg-white border border-[#808080] rounded-sm">
              <div className="bg-[#ece9d8] border-b border-[#808080] px-2 py-1 flex items-center gap-1">
                <span>{category.icon}</span>
                <span className="text-[11px] font-bold">{category.name}</span>
              </div>
              <div className="p-2 flex flex-wrap gap-1">
                {category.skills.map((skill, j) => (
                  <span 
                    key={j} 
                    className="px-2 py-0.5 bg-[#0058e6] text-white text-[10px] rounded-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
  
        {/* Superpower */}
        <div className="mt-3 bg-white border border-[#808080] rounded-sm p-3">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xl">⚡</span>
            <span className="text-[12px] font-bold">Superpower</span>
          </div>
          <p className="text-[12px] text-gray-700">
            <strong>Patience.</strong> I'll debug for hours, refactor relentlessly, and won't ship until it's right.
          </p>
        </div>
      </div>
    )
  }