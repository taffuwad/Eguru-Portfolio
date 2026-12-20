import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import ProjectCard from './ProjectCard'
import Navbar from '../../components/Navbar/Navbar'
import End from '../../components/End/End'

import munsiBazar from '../../assets/display-ui-images/09-munsi-bazar.webp'

import './Project.css'

const Projects = () => {
  gsap.registerPlugin(ScrollTrigger)

  useGSAP(function () {
    const media = gsap.matchMedia()

    media.add('(min-width: 1024px)', function () {
      gsap.from('.hero', {
        autoAlpha: 0,
        y: 60,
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
          <h2 className='font-main lg:text-[9.5vw] text-7xl uppercase'>Projects</h2>
        </div>
        <div className='lol relative z-10 grid grid-cols-2 gap-3 sm:block'>
          <div className='hero w-full mb-4'>
            <ProjectCard
              image={munsiBazar}
              link='https://munsibazar.shop/'
              title='Munsi Bazar'
            />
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
