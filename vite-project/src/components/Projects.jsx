import React, { useEffect, useRef } from 'react'
import './Projects.css'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const PROJECT_LIST = [
  {
    name: 'ScrollStamp',
    desc: 'Improve your efficiency by using ScrollStamp in your day to day life.',
    link: 'https://scrollstamp.lovable.app/',
  },
  {
    name: 'Website-Automate-Agent',
    desc: 'An automated agent that handles website workflows and operations.',
    link: 'https://github.com/SathwikPerla/Website-Automate-Agent',
  },
  {
    name: 'Google-NotebookLM-RAG',
    desc: 'Retrieval-Augmented Generation system using NotebookLM capabilities.',
    link: 'https://github.com/SathwikPerla/Google-NotebookLM-RAG',
  },
  {
    name: 'Search-Typeahead-System',
    desc: 'A robust typeahead search system for quick and efficient queries.',
    link: 'https://github.com/SathwikPerla/Search-Typeahead-System',
  },
  {
    name: 'MindMeet-AI',
    desc: 'An innovative AI meeting assistant for transcripts and summaries.',
    link: 'https://github.com/SathwikPerla/MindMeet-AI',
  },
  {
    name: 'EndTerm-Project-IMDB',
    desc: 'An IMDb clone with dynamic movie fetching and detailed views.',
    link: 'https://github.com/SathwikPerla/EndTerm-Project-IMDB',
  },
  {
    name: 'Dynamic-Recipe-Suggester',
    desc: 'A smart application that suggests recipes based on available ingredients.',
    link: 'https://github.com/SathwikPerla/Dynamic-Recipe-Suggester',
  },
  {
    name: 'Multi-Threaded-HTTP-Server',
    desc: 'A robust, multi-threaded server capable of handling concurrent HTTP requests.',
    link: 'https://github.com/SathwikPerla/Multi-Threaded-HTTP-Server',
  },
  {
    name: 'Campus_Connect',
    desc: 'A platform to connect campus students, share events, and collaborate.',
    link: 'https://github.com/SathwikPerla/Campus_Connect',
  },
  {
    name: 'LexGaurd',
    desc: 'A legal compliance and guardrail system for enterprise AI.',
    link: 'https://github.com/SathwikPerla/LexGaurd',
  },
]

export default function Projects() {
  const sectionRef = useRef(null)
  const cardsRef = useRef([])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    cardsRef.current.forEach((card, i) => {
      gsap.fromTo(card, 
        { opacity: 0, y: 50 },
        {
          opacity: 1, 
          y: 0, 
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
          }
        }
      )
    })
    
  }, [])

  return (
    <section className="projects-section" id="projects" ref={sectionRef}>
      <div className="projects-header">
        <span className="projects-rule" />
        <h2>My Work</h2>
        <span className="projects-rule" />
      </div>
      <div className="projects-grid">
        {PROJECT_LIST.map((proj, i) => (
          <a
            key={i}
            href={proj.link}
            target="_blank"
            rel="noreferrer"
            className="project-card"
            ref={el => cardsRef.current[i] = el}
          >
            <div className="project-card-inner">
              <h3 className="project-title">{proj.name}</h3>
              <p className="project-desc">{proj.desc}</p>
              <div className="project-link-cta">View on GitHub &rarr;</div>
            </div>
            <div className="project-card-bg" />
          </a>
        ))}
      </div>
    </section>
  )
}
