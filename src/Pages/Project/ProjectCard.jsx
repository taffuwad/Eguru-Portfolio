const ProjectCard = ({ image, link, title }) => {
    return (
        <a
            href={link}
            target='_blank'
            rel='noopener noreferrer'
            aria-label={`Open ${title} website`}
            className='mainCard z-20 block w-full cursor-pointer group transition-all relative rounded-none hover:rounded-[70px] overflow-hidden h-full'
        >
            <img className='pCard h-full w-full object-cover object-[72%_center] lg:object-center' src={image} alt={`${title} — live e-commerce website`} />
            <div className='absolute inset-y-0 left-0 flex w-[62%] sm:w-1/2 flex-col justify-center pl-5 sm:pl-10 lg:pl-16 text-[#1c1814]'>
                <h2 className='uppercase font-para leading-[0.95] text-4xl sm:text-6xl lg:text-8xl'>Munsi<br />Bazar</h2>
                <span aria-hidden='true' className='mt-4 h-0.5 w-16 bg-[#1c1814] sm:mt-6 sm:w-24' />
                <p className='mt-4 text-[10px] font-medium uppercase tracking-[0.18em] text-[#463c34] sm:mt-6 sm:text-sm'>E-commerce • Live store</p>
                <p className='mt-1 text-[10px] text-[#6e6054] sm:mt-2 sm:text-sm'>munsibazar.shop</p>
            </div>
        </a>
    )
}

export default ProjectCard
