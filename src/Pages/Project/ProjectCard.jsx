const ProjectCard = ({ image1, image2, link1, link2 }) => {
    return (
        <>
            <a href={link1} target='_blank' rel='noopener noreferrer' aria-label='Open project website' className='mainCard z-20 block w-full aspect-[4/3] lg:aspect-auto lg:w-1/2 cursor-pointer group transition-all relative rounded-none hover:rounded-[70px] overflow-hidden h-full'>
                <img className='pCard h-full w-full object-cover object-top' src={image1} alt="" />
                <div className='opacity-0 transition-opacity group-hover:opacity-100 absolute top-0 flex items-center justify-center left-0 h-full w-full bg-black/15'>
                    <h2 className='uppercase text-6xl font-para border-4 pt-4 px-8 text-white border-white rounded-full '>Nanir project</h2>
                </div>
            </a>
            <a href={link2} target='_blank' rel='noopener noreferrer' aria-label='Open project website' className='mainCard z-20 block w-full aspect-[4/3] lg:aspect-auto lg:w-1/2 cursor-pointer group transition-all relative rounded-none hover:rounded-[70px] overflow-hidden h-full'>
                <img className='pCard h-full w-full object-cover object-top' src={image2} alt="" />
                <div className='opacity-0 transition-opacity group-hover:opacity-100 absolute top-0 flex items-center justify-center left-0 h-full w-full bg-black/15'>
                    <h2 className='uppercase text-6xl font-para border-4 pt-4 px-8 text-white border-white rounded-full '>Nanir project</h2>
                </div>
            </a>
        </>
    )
}

export default ProjectCard