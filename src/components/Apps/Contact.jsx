export default function Contact() {
    const contacts = [
      { icon: '📧', label: 'Email', value: 'rayan.hidri@umontreal.ca', href: 'mailto:rayan.hidri@umontreal.ca' },
      { icon: '💼', label: 'LinkedIn', value: 'linkedin.com/in/rayanhidri', href: 'https://linkedin.com/in/rayanhidri' },
      { icon: '💻', label: 'GitHub', value: 'github.com/rayanhidri', href: 'https://github.com/rayanhidri' },
      { icon: '📱', label: 'Phone', value: '(437) 244-7794', href: 'tel:+14372447794' },
    ]
  
    return (
      <div className="bg-[#ece9d8] h-full flex flex-col items-center justify-center p-4">
        <div className="bg-white border-2 border-[#808080] rounded-sm shadow-lg w-full max-w-[300px]">
          <div className="bg-gradient-to-r from-[#0058e6] to-[#3c8cf8] px-3 py-2">
            <h2 className="text-white font-bold text-[14px]">📬 Let's Connect</h2>
          </div>
  
          <div className="p-4 space-y-3">
            {contacts.map((contact, i) => {
              const isExternal = contact.href.startsWith('http')
  
              return (
                <a
                  key={i}
                  href={contact.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  className="flex items-center gap-3 p-2 hover:bg-[#0058e6] hover:text-white rounded-sm transition-colors group"
                >
                  <span className="text-xl">{contact.icon}</span>
                  <div>
                    <p className="text-[10px] text-gray-500 group-hover:text-white/70">
                      {contact.label}
                    </p>
                    <p className="text-[12px] font-medium">{contact.value}</p>
                  </div>
                </a>
              )
            })}
          </div>
  
          <div className="bg-[#ece9d8] border-t border-[#808080] px-3 py-2 text-center">
            <p className="text-[11px] text-gray-600">
              Always open to chat about projects, opportunities, or football ⚽
            </p>
          </div>
        </div>
      </div>
    )
  }
  