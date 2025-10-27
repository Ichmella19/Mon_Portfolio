import { Link } from "react-router-dom"

const About =()=>{

    return(
        <div className="bg-black">
                        {/* <!-- Funky Hero Section --> */}
            <section className="relative mt-16 overflow-hidden ">
                {/* <!-- Background pattern --> */}
                <div className="absolute inset-0 bg-black bg-opacity-5">
                <div className="absolute inset-0 bg-funky-pattern"></div>
                </div>

                {/* <!-- Decorative elements --> */}
                <div className="absolute top-[10%] left-[5%] transform rotate-12 animate-pulse-slow">
                <svg className="w-6 h-6 text-yellow-300" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path>
                </svg>
                </div>
                <div className="absolute top-[80%] left-[15%] transform -rotate-12 animate-pulse-slow">
                <svg className="w-6 h-6 text-purple-300" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path>
                </svg>
                </div>
                <div className="absolute top-[20%] left-[90%] transform rotate-45 animate-pulse-slow">
                <svg className="w-6 h-6 text-yellow-300" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path>
                </svg>
                </div>
                <div className="absolute top-[70%] left-[80%] transform -rotate-45 animate-pulse-slow">
                <svg className="w-6 h-6 text-purple-300" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path>
                </svg>
                </div>

                {/* <!-- Main content --> */}
                <div className="relative min-h-screen flex items-center justify-center px-4 py-16 md:py-24">
                <div className="max-w-6xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                    
                    {/* <!-- Left content --> */}
                    <div className="text-center md:text-left space-y-6 z-10">
                    <div className="inline-block mb-4 font-lobster">
                        <div className="flex items-center gap-2 bg-white bg-opacity-20 backdrop-blur-sm rounded-full px-4 py-2 text-white font-medium">
                        <svg className="w-4 h-4 text-yellow-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"></path>
                        </svg>
                        <span>À propos de moi</span>
                        </div>
                    </div>
                    
                    <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight font-lobster">
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-purple-200">
                        Salut, moi c’est Ellcy 👋
                        </span>
                        <br />
                        <span className="inline-block bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-pink-300 animate-float">
                        Développeuse & Créative
                        </span>
                    </h1>
                    
                    <p className="text-lg md:text-xl text-white text-opacity-90 font-lobster">
                        Je suis une développeuse passionnée par la création d’expériences web modernes et interactives. 
                        J’adore transformer des idées en projets concrets, qu’il s’agisse d’applications, de sites web ou d’outils sur mesure.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
                        <button className="group px-8 py-3 bg-white rounded-full font-medium text-purple-700 hover:bg-opacity-90 transform transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl">
                        <span className="relative z-10 font-lobster">Voir mon CV</span>
                        </button>
                        
                        <Link to='/realisation' className="group px-8 py-3 border-2 border-white border-opacity-50 rounded-full font-medium text-white hover:bg-white hover:bg-opacity-10 transition-all duration-300">
                        <span className="flex items-center justify-center gap-2 font-lobster">
                            <span>Découvrir mes projets</span>
                            <svg className="w-4 h-4 text-white group-hover:animate-ping" fill="currentColor" viewBox="0 0 24 24">
                            <circle cx="12" cy="12" r="10"></circle>
                            </svg>
                        </span>  
                        </Link>
                    </div>
                    </div>
                    
                    {/* <!-- Right content - funky shape/image --> */}
                    <div className="relative h-64 md:h-full flex items-center justify-center">
                    {/* <!-- Large circle with gradient --> */}
                    <div className="absolute w-64 h-64 md:w-80 md:h-80 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full animate-pulse-slow "></div>
                    
                    {/* <!-- Border circle --> */}
                    <div className="absolute w-64 h-64 md:w-80 md:h-80 border-4 border-white border-opacity-20 rounded-full transform rotate-45 animate-spin-slow "></div>
                    
                    {/* <!-- Medium circle --> */}
                    <div className="absolute w-32 h-32 md:w-40 md:h-40 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full animate-float">
                        <img 
                            src="/developer.gif" 
                            alt="Moi" 
                            className="w-full h-full object-cover"
                        />


                    </div>
                    
                    {/* <!-- Small circle --> */}
                    <div className="absolute w-16 h-16 bg-gradient-to-br from-blue-400 to-teal-300 rounded-full top-1/4 right-1/4 animate-float-delay floating-animation"></div>
                        
                    </div>
                </div>
                </div>

                {/* <!-- Bottom wave --> */}
              <div className="absolute bottom-0 left-0 w-full overflow-hidden">
                <svg
                    className="w-[200%] h-16 md:h-24 animate-wave"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 1200 120"
                    preserveAspectRatio="none"
                >
                    <path
                    fill="rgba(255, 255, 255, 0.1)"
                    d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V92.83C0,92.83,260.94,84.31,321.39,56.44Z"
                    ></path>
                </svg>
                </div>
            </section>


            <section className="w-screen h-full m-auto bg-no-repeat bg-cover">

  <div className="xl:w-[70%] lg:w-[80%] md:w-[90%] m-auto md:px-0 px-4 md:my-10 bg-[#111111] dark:bg-white rounded-xl overflow-hidden"
  
   style={{
    backgroundImage: "url('/blurry-gradient-haikei (1).svg')",
    backgroundRepeat: "no-repeat",
    backgroundSize: "cover",   // pour que l'image couvre tout le div
    backgroundPosition: "center", // centrée
  }}
  >
    {/* What I Do */}
    <section className="w-full h-full flex flex-col justify-center md:py-20 py-10 md:px-20 px-2">
      {/* Heading */}
      <div className="w-fit">
        <h2 className="text-2xl font-bold text-white dark:text-black pb-2 font-lobster">Ce que je fais</h2>
        <div className="rounded-t-full border-[1px] border-gray-500 dark:border-gray-400 overflow-hidden">
          <hr className="border-[3px] border-green-400 dark:border-green-600 w-[20%]" />
        </div>
      </div>

      <div className="w-full grid md:grid-cols-2 grid-cols-1 gap-4 mt-8">

        {/* 1 */}
        <div className="flex sm:gap-4 gap-1">
          <span>
            <ion-icon className="sm:text-5xl text-3xl text-green-400 dark:text-green-600" name="code-slash-outline"></ion-icon>
          </span>
          <div className="flex flex-col gap-2">
            <h3 className="text-xl font-semibold text-white dark:text-black font-lobster">Développement Web</h3>
            <p className="text-gray-400 dark:text-gray-700 font-lobster">
              Création de sites web responsives et intuitifs adaptés à vos besoins spécifiques en utilisant des technologies modernes.
            </p>
          </div>
        </div>

        {/* 2 */}
        <div className="flex sm:gap-4 gap-2">
          <span>
            <ion-icon className="sm:text-5xl text-3xl text-green-400 dark:text-green-600" name="browsers-outline"></ion-icon>
          </span>
          <div className="flex flex-col gap-2">
            <h3 className="text-xl font-semibold text-white dark:text-black font-lobster">Design UI/UX</h3>
            <p className="text-gray-400 dark:text-gray-700 font-lobster">
              Création de designs attrayants et centrés sur l’utilisateur pour améliorer l’expérience et l’engagement.
            </p>
          </div>
        </div>

        {/* 3 */}
        <div className="flex sm:gap-4 gap-2">
          <span>
            <ion-icon className="sm:text-5xl text-3xl text-green-400 dark:text-green-600" name="archive-outline"></ion-icon>
          </span>
          <div className="flex flex-col gap-2">
            <h3 className="text-xl font-semibold text-white dark:text-black font-lobster">Solutions CMS sur mesure</h3>
            <p className="text-gray-400 dark:text-gray-700 font-lobster">
              Création d’APIs CMS réutilisables et performantes pour simplifier la gestion et l’évolution des sites web.
            </p>
          </div>
        </div>

        {/* 4 */}
        <div className="flex sm:gap-4 gap-2">
          <span>
            <ion-icon className="sm:text-5xl text-3xl text-green-400 dark:text-green-600" name="phone-portrait-outline"></ion-icon>
          </span>
          <div className="flex flex-col gap-2">
            <h3 className="text-xl font-semibold text-white dark:text-black font-lobster">Développement Mobile</h3>
            <p className="text-gray-400 dark:text-gray-700 font-semibold">
              Conception et développement d’applications mobiles pour iOS et Android, offrant performance et expérience optimale.
            </p>
          </div>
        </div>

        {/* 5 */}
        <div className="flex sm:gap-4 gap-2">
          <span>
            <ion-icon className="sm:text-5xl text-3xl text-green-400 dark:text-green-600" name="bag-check-outline"></ion-icon>
          </span>
          <div className="flex flex-col gap-2">
            <h3 className="text-xl font-semibold text-white dark:text-black font-lobster">Développement E-commerce</h3>
            <p className="text-gray-400 dark:text-gray-700 font-lobster">
              Création de plateformes robustes pour améliorer votre présence et vos ventes en ligne.
            </p>
          </div>
        </div>

        {/* 6 */}
        <div className="flex sm:gap-4 gap-2">
          <span>
            <ion-icon className="sm:text-5xl text-3xl text-green-400 dark:text-green-600" name="swap-horizontal-outline"></ion-icon>
          </span>
          <div className="flex flex-col gap-2">
            <h3 className="text-xl font-semibold text-white dark:text-black font-lobster" >Intégration d’APIs</h3>
            <p className="text-gray-400 dark:text-gray-700 font-lobster">
              Connexion fluide des systèmes pour améliorer fonctionnalités et performance.
            </p>
          </div>
        </div>

      </div>
    </section>
  </div>
</section>



    <div className="w-full max-w-4xl text-center p-6 mx-auto">
        <h2 className="text-3xl font-bold text-white mb-6 font-lobster">Mes compétences</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            <div className="flex flex-col items-center p-4 bg-gray-800 rounded-xl shadow-lg transition transform hover:scale-105 hover:bg-gray-600">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" alt="HTML" className="w-12 h-12 mb-2"/>
                <span className="text-gray-300">HTML5</span>
            </div>
            <div className="flex flex-col items-center p-4 bg-gray-800 rounded-xl shadow-lg transition transform hover:scale-105 hover:bg-gray-600">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" alt="CSS" className="w-12 h-12 mb-2"/>
                <span className="text-gray-300">CSS3</span>
            </div>
            <div className="flex flex-col items-center p-4 bg-gray-800 rounded-xl shadow-lg transition transform hover:scale-105 hover:bg-gray-600">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt="JavaScript" className="w-12 h-12 mb-2"/>
                <span className="text-gray-300">JavaScript</span>
            </div>
            <div className="flex flex-col items-center p-4 bg-gray-800 rounded-xl shadow-lg transition transform hover:scale-105 hover:bg-gray-600">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React" className="w-12 h-12 mb-2"/>
                <span className="text-gray-300">React.js</span>
            </div>
            <div className="flex flex-col items-center p-4 bg-gray-800 rounded-xl shadow-lg transition transform hover:scale-105 hover:bg-gray-600">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" alt="Next.js" className="w-12 h-12 mb-2"/>
                <span className="text-gray-300">Next.js</span>
            </div>
            <div className="flex flex-col items-center p-4 bg-gray-800 rounded-xl shadow-lg transition transform hover:scale-105 hover:bg-gray-600">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" alt="TailwindCSS" className="w-12 h-12 mb-2"/>
                <span className="text-gray-300">TailwindCSS</span>
            </div>
            <div className="flex flex-col items-center p-4 bg-gray-800 rounded-xl shadow-lg transition transform hover:scale-105 hover:bg-gray-600">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" alt="Node.js" className="w-12 h-12 mb-2"/>
                <span className="text-gray-300">Node.js</span>
            </div>
            <div className="flex flex-col items-center p-4 bg-gray-800 rounded-xl shadow-lg transition transform hover:scale-105 hover:bg-gray-600">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" alt="Git" className="w-12 h-12 mb-2"/>
                <span className="text-gray-300">Git</span>
            </div>
        </div>
    </div>

                   
</div>
    )
}
export default About