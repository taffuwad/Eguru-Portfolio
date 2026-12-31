import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import ProjectCard from './ProjectCard'
import Navbar from '../../components/Navbar/Navbar'
import End from '../../components/End/End'

import munsiBazar from '../../assets/display-ui-images/09-munsi-bazar.webp'
import kaporiq from '../../assets/display-ui-images/10-kaporiq-v2.webp'
import burgerXpress from '../../assets/display-ui-images/11-burger-xpress.webp'
import formaEstate from '../../assets/display-ui-images/01-forma-estate-aesthetic-3x4.avif'
import southOscer from '../../assets/display-ui-images/02-south-oscer-aesthetic-3x4.avif'
import crisp from '../../assets/display-ui-images/04-crisp-barber-aesthetic-3x4.avif'
import zolt from '../../assets/display-ui-images/03-zolt-arena-aesthetic-3x4.avif'

import './Project.css'

const projects = [
  { image: munsiBazar, link: 'https://munsibazar.shop/', title: 'Munsi Bazar', category: 'E-commerce', demo: false },
  { image: kaporiq, link: 'https://kaporiq.pages.dev/', title: 'Kaporiq', category: 'E-commerce', demo: false },
  { image: burgerXpress, link: 'https://burger-xpress.pages.dev/', title: 'Burger Xpress', category: 'Restaurant', demo: false },
  { image: formaEstate, link: '#', title: 'Forma Estate', category: 'Real Estate', demo: true },
  { image: southOscer, link: '#', title: 'SouthOscer', category: 'Gym', demo: true },
  { image: crisp, link: '#', title: 'Crisp', category: 'Barbershop', demo: true },
  { image: zolt, link: '#', title: 'Zolt Arena', category: 'Sports', demo: true },
]

const Projects = () => {
  gsap.registerPlugin(ScrollTrigger)
  const wrapRef = useRef(null)
  const trackRef = useRef(null)

  useGSAP(function () {
    const media = gsap.matchMedia()

    // PC: horizontal scroll, pinned, clip-path reveal. Opacity stays 1.
    media.add('(min-width: 1024px)', function () {
      const track = trackRef.current
      const getDistance = () => track.scrollWidth - window.innerWidth

      const horizontal = gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: wrapRef.current,
          start: 'top top',
          end: () => '+=' + getDistance(),
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      gsap.utils.toArray('.project-panel').forEach(function (panel) {
        const mediaEl = panel.querySelector('.project-media')
        gsap.fromTo(mediaEl,
          { clipPath: 'inset(6% 10% 6% 10% round 70px)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 0px)',
            ease: 'none',
            scrollTrigger: {
              trigger: panel,
              containerAnimation: horizontal,
              start: 'left 95%',
              end: 'left 35%',
              scrub: true,
            },
          }
        )
      })
    })

    // Mobile / tablet: vertical stack, opacity stays 1.
    media.add('(max-width: 1023px)', function () {
      gsap.utils.toArray('.project-panel').forEach(function (panel) {
        gsap.fromTo(panel, { y: 24 }, {
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: panel,
            start: 'top 92%',
            end: 'top 65%',
            scrub: true,
          },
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
      <main className='relative overflow-hidden bg-blue-100 lg:p-0 p-2'>
        <div className='pt-[45vh] lg:px-4'>
          <h2 className='font-main lg:text-[9.5vw] text-7xl uppercase'>Projects</h2>
        </div>

        <div ref={wrapRef} className='relative z-10 lg:h-screen lg:overflow-hidden'>
          <div
            ref={trackRef}
            className='flex flex-col gap-4 lg:h-full lg:w-max lg:flex-row lg:gap-4 lg:p-4'
          >
            {projects.map((project) => (
              <div
                key={project.title}
                className='project-panel w-full shrink-0 lg:h-full lg:w-[calc(100vw-2rem)]'
              >
                <ProjectCard {...project} fill />
              </div>
            ))}
          </div>
        </div>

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
