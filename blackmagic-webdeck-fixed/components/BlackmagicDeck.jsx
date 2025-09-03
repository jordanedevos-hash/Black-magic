import { motion } from "framer-motion"

const slides = [
  {
    title: "Optimiser la post-production avec Blackmagic Cloud",
    subtitle: "Vers un nouveau workflow collaboratif pour Boardriders Europe"
  },
  {
    quote: "Et si nos projets étaient partagés aussi facilement que nos idées ?"
  },
  {
    title: "Objectifs du projet",
    bullets: [
      "Accélérer la post-production sans sacrifier la qualité",
      "Ouvrir à la collaboration distante",
      "Fluidifier le flux préprod → montage → export",
      "Sécuriser les fichiers dans un cloud fiable"
    ]
  }
]

export default function BlackmagicDeck() {
  return (
    <div className="w-full min-h-screen bg-white flex flex-col items-center p-8 space-y-8">
      {slides.map((slide, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: i * 0.1 }}
          className="w-full max-w-4xl p-6 border rounded-xl shadow"
        >
          {slide.title && <h2 className="text-2xl font-bold">{slide.title}</h2>}
          {slide.subtitle && <p className="text-lg text-gray-600">{slide.subtitle}</p>}
          {slide.quote && <blockquote className="italic text-xl">{slide.quote}</blockquote>}
          {slide.bullets && (
            <ul className="list-disc pl-5 space-y-1 mt-4">
              {slide.bullets.map((b, j) => (
                <li key={j}>{b}</li>
              ))}
            </ul>
          )}
        </motion.div>
      ))}
    </div>
  )
}