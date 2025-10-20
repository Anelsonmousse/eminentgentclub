"use client"

import { Mail, Linkedin } from "lucide-react"

export default function Members() {
  const members = [
    { id: 1, name: "Eminent (Otunba) Olumide OWOSENI", position: "President", bio: "Visionary leader", image: "/owoseni.jpg" },
    { id: 2, name: "Eminent Aare (Engr) Ajibola  Fagade", position: "Vice President", bio: "Engineering expert", image: "/fagade.jpg" },
    { id: 3, name: "Eminent (Prince) ADEDEJI Babatunde Abiodun", position: "General Secretary", bio: "Academic leader", image: "/abiodun.jpg" },
    { id: 4, name: "Eminent ABDUL Olatunji Segunmaru", position: "Treasurer", bio: "Financial expert", image: "/segunmaru.jpg" },
    { id: 5, name: "Barr. Emeka Obi", position: "Legal Advisor", bio: "Legal professional", image: "/obi.jpg" },
    { id: 6, name: "Prof. Adebayo Akinwale", position: "PRO", bio: "Communications expert", image: "/akinwale.jpg" },
  ]

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Leadership Team</h2>
          <p className="text-sm md:text-base text-muted-foreground">Meet our dedicated leaders</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {members.map((member) => (
            <div key={member.id} className="card-hover">
              <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center mb-4 overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-14 h-14 rounded-md object-cover"
                />
              </div>

              <h3 className="text-base font-bold text-foreground mb-1">{member.name}</h3>
              <p className="text-xs font-semibold text-secondary mb-2">{member.position}</p>
              <p className="text-sm text-muted-foreground mb-4">{member.bio}</p>

              <div className="flex gap-2 pt-4 border-t border-border">
                <button className="flex-1 py-2 bg-primary/10 hover:bg-primary/20 text-primary rounded-md transition flex items-center justify-center gap-1 text-xs font-semibold">
                  <Linkedin size={14} />
                  <span className="hidden sm:inline">Profile</span>
                </button>
                <button className="flex-1 py-2 bg-secondary/10 hover:bg-secondary/20 text-secondary rounded-md transition flex items-center justify-center gap-1 text-xs font-semibold">
                  <Mail size={14} />
                  <span className="hidden sm:inline">Contact</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
