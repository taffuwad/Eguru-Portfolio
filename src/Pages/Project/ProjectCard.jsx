import { useEffect, useRef } from 'react'

const ProjectCard = ({ image, link, title, category = 'E-commerce', demo = false, fill = false }) => {
    const cardRef = useRef(null)
    const visitRef = useRef(null)
    const target = useRef({ x: 0, y: 0 })
    const pos = useRef({ x: 0, y: 0 })
    const raf = useRef(null)

    useEffect(() => () => {
        if (raf.current) cancelAnimationFrame(raf.current)
    }, [])

    const animate = () => {
        pos.current.x += (target.current.x - pos.current.x) * 0.18
        pos.current.y += (target.current.y - pos.current.y) * 0.18
        if (visitRef.current) {
            visitRef.current.style.transform =
                `translate(${pos.current.x}px, ${pos.current.y}px) translate(-50%, -50%)`
        }
        if (Math.abs(target.current.x - pos.current.x) > 0.5 ||
            Math.abs(target.current.y - pos.current.y) > 0.5) {
            raf.current = requestAnimationFrame(animate)
        } else {
            raf.current = null
        }
    }

    const handleMouseMove = (event) => {
        const rect = cardRef.current.getBoundingClientRect()
        target.current = {
            x: event.clientX - rect.left,
            y: event.clientY - rect.top,
        }
        if (!raf.current) raf.current = requestAnimationFrame(animate)
    }

    const handleMouseEnter = (event) => {
        const rect = cardRef.current.getBoundingClientRect()
        pos.current = {
            x: event.clientX - rect.left,
            y: event.clientY - rect.top,
        }
        target.current = { ...pos.current }
        if (visitRef.current) {
            visitRef.current.style.transform =
                `translate(${pos.current.x}px, ${pos.current.y}px) translate(-50%, -50%)`
        }
    }

    return (
        <a
            ref={cardRef}
            href={link}
            target='_blank'
            rel='noopener noreferrer'
            aria-label={`Visit ${title} website`}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            className={`mainCard group relative z-20 block w-full overflow-hidden rounded-[28px] bg-white shadow-[0_24px_60px_rgba(0,0,0,0.18)] sm:rounded-none sm:bg-transparent sm:shadow-none lg:cursor-none ${fill ? 'lg:h-full' : ''}`}
        >
            <div className={`project-media relative aspect-[16/9] w-full overflow-hidden ${fill ? 'lg:aspect-auto lg:h-full' : ''}`}>
                <img
                    className='pCard h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]'
                    src={image}
                    alt={title}
                />
                {/* Cursor-following VISIT label (desktop / hover devices) */}
                <span
                    ref={visitRef}
                    aria-hidden='true'
                    className='pointer-events-none absolute left-0 top-0 z-10 hidden items-center gap-2 rounded-full bg-black px-7 py-3.5 text-sm font-medium uppercase tracking-[0.22em] text-white opacity-0 shadow-2xl transition-opacity duration-300 group-hover:opacity-100 lg:flex'
                >
                    Visit
                    <span aria-hidden='true' className='text-base leading-none'>↗</span>
                </span>
            </div>

            {/* Desktop title */}
            <div className='pointer-events-none absolute bottom-0 left-0 z-10 hidden p-8 lg:block'>
                <span className='rounded-full bg-black/85 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.22em] text-white'>
                    {title}{demo ? ' — Demo' : ''}
                </span>
            </div>

            {/* Mobile card info */}
            <div className='flex items-center justify-between gap-4 p-5 sm:hidden'>
                <div>
                    <h2 className='font-para text-2xl uppercase leading-none text-neutral-900'>{title}</h2>
                    <p className='mt-2 text-xs uppercase tracking-[0.16em] text-neutral-500'>
                        {category}{demo ? ' • Demo' : ` • ${new URL(link).hostname}`}
                    </p>
                </div>
                <span className='shrink-0 rounded-full bg-black px-5 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-white'>
                    Visit ↗
                </span>
            </div>
        </a>
    )
}

export default ProjectCard
