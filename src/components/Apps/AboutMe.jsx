export default function AboutMe() {
    return (
      <div className="bg-white h-full overflow-auto">
        {/* Header */}
        <div className="bg-[#0058e6] text-white p-4">
          <h1 className="text-xl font-bold">Rayan Hidri</h1>
          <p className="text-sm opacity-90">Fullstack Developer & ML Enthusiast</p>
        </div>
  
        <div className="p-4 text-[13px] space-y-4">
          {/* Intro */}
          <section>
            <p className="leading-relaxed">
              CS student at Université de Montréal, originally from Tunisia. 
              
            </p>
          </section>
  
          {/* The vibes */}
          <section>
            <h2 className="font-bold text-[#0058e6] mb-1 flex items-center gap-1">
              <span></span> Quick Facts
            </h2>
            <ul className="space-y-1 ml-5">
              <li>• Nostalgia will be the end of me (hence this portfolio)</li>
              <li>• I know every single flag of every country </li>
              <li>• Hot take: Tunisian couscous is the best couscous. Non-negotiable.</li>
              <li>• Fashion sense that breaks CS student stereotypes (Respectfully)</li>
              <li>• Guilty pleasure: brain rot IG reels at 2am</li>
            </ul>
          </section>
  
          {/* Interests */}
          <section>
            <h2 className="font-bold text-[#0058e6] mb-1 flex items-center gap-1">
              <span></span> When I'm Not Coding
            </h2>
            <ul className="space-y-1 ml-5">
              <li>• Football fanatic (built an ML predictor to prove it)</li>
              <li>• Tennis & Padel</li>
              <li>• Improving my Spanish 🇪🇸</li>
    
            </ul>
          </section>
  
          {/* Languages */}
          <section>
            <h2 className="font-bold text-[#0058e6] mb-1 flex items-center gap-1">
              <span>🌍</span> Languages
            </h2>
            <div className="ml-5 space-y-1">
              <div className="flex items-center gap-2">
                <span>Arabic</span>
                <div className="flex-1 h-2 bg-gray-200 rounded">
                  <div className="h-full bg-[#0058e6] rounded" style={{ width: '100%' }}></div>
                </div>
                <span className="text-[11px] text-gray-500">Native</span>
              </div>
              <div className="flex items-center gap-2">
                <span>French</span>
                <div className="flex-1 h-2 bg-gray-200 rounded">
                  <div className="h-full bg-[#0058e6] rounded" style={{ width: '100%' }}></div>
                </div>
                <span className="text-[11px] text-gray-500">C2</span>
              </div>
              <div className="flex items-center gap-2">
                <span>English</span>
                <div className="flex-1 h-2 bg-gray-200 rounded">
                  <div className="h-full bg-[#0058e6] rounded" style={{ width: '100%' }}></div>
                </div>
                <span className="text-[11px] text-gray-500">C2</span>
              </div>
              <div className="flex items-center gap-2">
                <span>Spanish</span>
                <div className="flex-1 h-2 bg-gray-200 rounded">
                  <div className="h-full bg-[#0058e6] rounded" style={{ width: '25%' }}></div>
                </div>
                <span className="text-[11px] text-gray-500">A2</span>
              </div>
            </div>
          </section>
  
          {/* Music */}
          <section>
            <h2 className="font-bold text-[#0058e6] mb-1 flex items-center gap-1">
              <span>🎵</span> Vibe Check
            </h2>
            <a 
              href="https://open.spotify.com/user/wfju0b10i171urat2mh9a9rld" 
              target="_blank" 
              rel="noopener noreferrer"
              className="ml-5 text-[#0058e6] underline hover:text-[#003399]"
            >
              → Check out my Spotify
            </a>
          </section>
  
          {/* Education */}
          <section>
            <h2 className="font-bold text-[#0058e6] mb-1 flex items-center gap-1">
              <span>🎓</span> Education
            </h2>
            <div className="ml-5 space-y-2">
              <div>
                <p className="font-semibold">BSc Computer Science</p>
                <p className="text-gray-600">Université de Montréal • Expected Summer 2026</p>
              </div>
              <div>
                <p className="font-semibold">Baccalaureate with Highest Honors</p>
                <p className="text-gray-600">Lycée Pilote Bourguiba, Tunis</p>
                <p className="text-[11px] text-gray-500">Selective national exam for admission</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    )
  }