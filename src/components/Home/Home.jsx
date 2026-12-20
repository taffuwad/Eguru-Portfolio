import './home.css'

const Home = () => {
  return (
    <div
      id="home"
      className='home z-10 relative h-screen w-full flex justify-center items-end'
    >
      <p className="hpara absolute left-20 top-40 ">
        I’m a full-stack developer based in Bangladesh, drawn to where<br></br>
        design meets functionality. I build digital experiences and<br></br>
        AI-powered automations that solve real problems.
      </p>
      <div className='home-copy text-text-light uppercase text-center font-main font-bold'>
        <h1>Every great trick</h1>
        <h1>has three</h1>
        <h1>parts. Your website</h1>
        <h1>is the Prestige.</h1>
        <div className='mt-6 flex flex-wrap items-center justify-center gap-3 pb-2 normal-case sm:mt-8'>
          <a
            href='/projects'
            className='rounded-full bg-black px-7 py-3 text-sm font-medium uppercase tracking-[0.18em] text-white shadow-2xl transition-transform duration-300 hover:scale-105'
          >
            View Projects ↗
          </a>
          <a
            href='https://wa.me/8801920409685?text=Hello%20Fuwad%2C%20I%20want%20to%20work%20with%20you.'
            target='_blank'
            rel='noopener noreferrer'
            className='rounded-full border border-white/80 bg-white/10 px-7 py-3 text-sm font-medium uppercase tracking-[0.18em] text-white backdrop-blur-md transition-transform duration-300 hover:scale-105'
          >
            WhatsApp Me
          </a>
        </div>
      </div>
    </div>
  )
}

export default Home