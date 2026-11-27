import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import ProjectCard from './ProjectCard'
import Navbar from '../../components/Navbar/Navbar'
import End from '../../components/End/End'
import vid1 from '../../assets/videos/vid1.mp4'


import realEs from '../../assets/display-ui-images/01-forma-estate-aesthetic-3x4.avif'
import apart from '../../assets/display-ui-images/03-zolt-arena-aesthetic-3x4.avif'
import barber from '../../assets/display-ui-images/04-crisp-barber-aesthetic-3x4.avif'
import gymImg from '../../assets/display-ui-images/02-south-oscer-aesthetic-3x4.avif'
import houseCl from '../../assets/display-ui-images/05-x-cleaner-aesthetic-3x4.avif'
import shopImg from '../../assets/display-ui-images/06-maison-cleo-aesthetic-3x4.avif'
import badminton from '../../assets/display-ui-images/07-baseline-tennis-aesthetic-3x4.avif'
import restu from '../../assets/display-ui-images/08-qissa-restaurant-aesthetic-3x4.avif'

import './Project.css'


const Projects = () => {


  const links = [{
    link1: "https://formaestate.vercel.app/",
    link2: "https://zolt-apartment.vercel.app/"
  },{
    link1: "https://crispstyle.vercel.app/",
    link2: "https://southoscerog.vercel.app/"
  },{
    link1: "https://x-cleaner-phi.vercel.app/",
    link2: "https://maisonclo.netlify.app/"
  },{
    link1: "https://tenishub-inky.vercel.app/",
    link2: "https://qissa-restauent.netlify.app/"
  }
]

  const projects = [{
    image1: realEs,
    image2: apart
  }, {
    image1: barber,
    image2: gymImg
  }, {
    image1: houseCl,
    image2: shopImg
  }, {
    image1: badminton,
    image2: restu
  },
]


  gsap.registerPlugin(ScrollTrigger)

  useGSAP(function () {
    const media = gsap.matchMedia()

    media.add('(min-width: 1024px)', function () {
      gsap.from('.hero', {
        height: '100px',
        stagger: {
          amount: 0.4
        },
        scrollTrigger: {
          trigger: '.lol',
          start: 'top 100%',
          end: 'top -150%',
          scrub: true
        }
      })
    })

    media.add('(max-width: 1023px)', function () {
      gsap.utils.toArray('.hero').forEach(function (hero) {
        gsap.fromTo(hero, {
          autoAlpha: 0,
          y: 24
        }, {
          autoAlpha: 1,
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: hero,
            start: 'top 90%',
            end: 'top 65%',
            scrub: true
          }
        })
      })
    })

    return function () {
      media.revert()
    }
  })

  return (
    <>
      <Navbar />
      <main className='relative lg:p-4 p-2 bg-blue-100'>
        <div className='pt-[45vh]'>
          <h2 className='font-main lg:text-[9.5vw] text-7xl uppercase'>Projets</h2>
        </div>
        <div className='-lg:mt-20 lol relative z-10'>
          {projects.map(function (elem, idx) {
            const projectLinks = links[idx] || links[2]

            return <div key={idx} className='hero w-full lg:h-[850px] mb-4 flex lg:flex-row flex-col lg:gap-4 gap-2'>
              <ProjectCard
                image1={elem.image1}
                image2={elem.image2}
                link1={projectLinks.link1}
                link2={projectLinks.link2}
              />
            </div>
          })}
        </div>
        {/* <div className="pro-vid h-[50svh]  w-full overflow-hidden sm:h-[60svh] lg:h-[80vh]">
          <video
            className='h-full w-full object-cover'
            src={vid1}
            loop
            muted
            autoPlay
            playsInline
            preload="metadata"
          />
        </div> */}
        <div
          aria-hidden='true'
          className='pointer-events-none absolute inset-x-0 bottom-0 z-0 h-40 bg-linear-to-b from-transparent to-white'
        />
      </main>
      <End />
    </>
  )
}

export default Projects