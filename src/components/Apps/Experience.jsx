export default function Experience() {
    const experiences = [
      {
        title: 'Team Lead & Fundraiser',
        company: 'Public Outreach',
        location: 'Montreal, Canada',
        period: 'May 2022 – Present',
        highlights: [
          'Led team of 15-20 fundraisers ranking among Canada\'s top 10',
          'Exceeded monthly targets by 35% through strategic coaching and performance tracking'
        ]
      },
      {
        title: 'Math and French Tutor',
        company: 'Private Tutoring',
        location: 'Montreal, Canada',
        period: 'Apr 2024 – Sep 2024',
        highlights: [
          'Tutored 5+ elementary students in math and French',
          'Simplified complex concepts and adapted teaching methods to individual learning styles'
        ]
      }
    ]
  
    const leadership = {
      title: 'Head of Public Interest',
      organization: 'Interact Club Tunis',
      highlights: [
        'Secured sponsorships from local businesses to fund club initiatives',
        'Contributed to Interact Club Tunis ranking 2nd worldwide by Rotary International'
      ]
    }
  
    return (
      <div className="bg-[#ece9d8] h-full overflow-auto p-3 text-[12px]">
        {/* Work Experience */}
        <div className="mb-3">
          <div className="flex items-center gap-2 mb-2 border-b border-[#808080] pb-1">
            <span>💼</span>
            <span className="font-bold">Work Experience</span>
          </div>
  
          <div className="space-y-2">
            {experiences.map((exp, i) => (
              <div key={i} className="bg-white border border-[#808080] rounded-sm p-2">
                <div className="flex justify-between items-start mb-1">
                  <div>
                    <p className="font-bold text-[#0058e6]">{exp.title}</p>
                    <p className="text-[11px] text-gray-600">{exp.company} • {exp.location}</p>
                  </div>
                  <span className="text-[10px] bg-[#ece9d8] px-1.5 py-0.5 border border-[#808080]">
                    {exp.period}
                  </span>
                </div>
                <ul className="mt-1 space-y-0.5">
                  {exp.highlights.map((h, j) => (
                    <li key={j} className="text-[11px] text-gray-700">• {h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
  
        {/* Leadership */}
        <div>
          <div className="flex items-center gap-2 mb-2 border-b border-[#808080] pb-1">
            <span>🏆</span>
            <span className="font-bold">Leadership</span>
          </div>
  
          <div className="bg-white border border-[#808080] rounded-sm p-2">
            <p className="font-bold text-[#0058e6]">{leadership.title}</p>
            <p className="text-[11px] text-gray-600 mb-1">{leadership.organization}</p>
            <ul className="space-y-0.5">
              {leadership.highlights.map((h, j) => (
                <li key={j} className="text-[11px] text-gray-700">• {h}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    )
  }