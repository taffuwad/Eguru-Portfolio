const ProjectCard = ({ image, link, title }) => {
    return (
        <a
            href={link}
            target='_blank'
            rel='noopener noreferrer'
            aria-label={`Open ${title} website`}
            className='mainCard z-20 block w-full cursor-pointer group transition-all relative rounded-none hover:rounded-[70px] overflow-hidden h-full'
        >
            <img className='pCard h-full w-full object-cover object-center' src={image} alt={`${title} — Three Piece | Panjabi`} />
            <div className='opacity-0 transition-opacity group-hover:opacity-100 absolute top-0 flex items-center justify-center left-0 h-full w-full bg-black/15'>
                <h2 className='uppercase text-4xl sm:text-6xl font-para border-4 pt-4 px-8 text-white border-white rounded-full text-center'>{title}</h2>
            </div>
        </a>
    )
}

export default ProjectCard
