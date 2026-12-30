import { Link } from "react-router-dom";

const Home = () => {
  return (
  <main className="relative bg-white dark:bg-black ">
    
  <section className="py-24 sm:py-24">
    <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mt-8 mb-8 flex justify-center">
            <p
                className="relative rounded-full px-4 py-1.5 bg-gray-900/5 dark:bg-white/20 backdrop-blur-sm text-sm leading-6 text-gray-600 ring-1 ring-inset ring-gray-900/10 hover:ring-gray-900/20">
                <span className="hidden md:inline text-gray-900 dark:text-white font-semibold font-lobster">Nouveau projet disponible !</span>
                <Link to="/realisation"  className="font-semibold text-lime-600">
                    <span className="absolute inset-0" ></span> Voir mes travaux<span>→</span>
                </Link>
            </p>
        </div>
        <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-purple-600 dark:from-white dark:to-purple-200 floating-animation font-josefin">
                 Développeuse web Front-end
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-400 font-lobster">
                Bienvenue sur mon portfolio !Entre passion et innovation, explorez mes réalisations et mon parcours.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
                <Link to="/contact"
                    className="rounded-md  bg-[linear-gradient(180deg,#0f0f0f_50%,#fff_0)] bg-[length:100%_200%] transition-all ease-in duration-300 border border-gray-900 dark:border-0 text-white px-4 py-2 rounded hover:bg-[0_100%] hover:text-black font-semibold shadow-sm hover:bg-lime-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-600">Check
                    Me contacter
                </Link>
                <Link to="/realisation" className="text-sm font-semibold leading-6 text-yellow-700 dark:text-yellow-300 underline">
                    Voir mes projets
                    <span>→</span>
                </Link>
            </div>
        </div>
        <div className="mt-10 flow-root sm:mt-20">
            <div
                className="-m-2 rounded-xl bg-gray-900/5 p-2 ring-1 ring-inset ring-gray-900/10 lg:-m-4 lg:rounded-2xl lg:p-4">
             
                <img src="/informatique.jpg" width="2432" height="1442" className="rounded-md shadow-2xl ring-1 ring-gray-900/10"/>
            </div>
        </div>
    </div>
     
</section>

<section className="bg-white dark:bg-black">
    <div className="grid max-w-screen-xl px-4 py-8 mx-auto lg:gap-8 xl:gap-0 lg:py-16 lg:grid-cols-12">
        <div className="mr-auto place-self-center lg:col-span-7">
            <h1 className="max-w-2xl mb-4 text-4xl bg-gradient-to-r from-gray-900 to-green-600 dark:from-white dark:to-green-400 bg-clip-text text-transparent font-extrabold tracking-tight leading-none md:text-5xl xl:text-6xl">Développeuse Front-en & Créatrice de solutions web</h1>
            <p className="max-w-2xl mb-6 font-light text-gray-600 dark:text-gray-300 lg:mb-8 md:text-lg lg:text-xl font-lobster">    
              Je conçois et développe des sites web modernes, performants et adaptés à vos besoins. 
              Mon objectif : transformer vos idées en expériences digitales uniques, 
              qu’il s’agisse d’un site vitrine, d’une application ou d’un outil personnalisé.</p>
        
            <Link to="/contact" className="inline-flex items-center justify-center px-5 py-3 text-base font-medium text-center border border-gray-900 text-gray-900 rounded-lg bg-transparent transition-all duration-300 hover:bg-gray-900 hover:text-white focus:ring-4 focus:ring-gray-300 dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-black dark:focus:ring-gray-800">
                 Me contacter
            </Link> 
        </div>
        <div className="hidden lg:mt-0 lg:col-span-5 lg:flex">
            <img src="/bracket.gif" alt="mockup"/>
        </div>                
    </div>
</section>

<section className="relative bg-white dark:bg-black  text-gray-900 dark:text-white overflow-hidden  ">
      <div className="absolute inset-0 bg-white dark:bg-black opacity-50"></div>
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20 dark:opacity-100 dark:brightness-[0.4]"
        style={{
          backgroundImage: "url('https://www.leadsnextech.com/_next/static/media/bg.153fe1e6.jpg')"
        }}
      ></div>


      <div className="container   mx-auto lg:px-12 px-5 py-24 md:py-32 relative z-10 lg:h-[90vh]">
        <div className="flex flex-col md:flex-row items-center justify-around">
          <div className="w-full md:w-1/2 mb-12 md:mb-0 relative">
            <h1 className="text-5xl md:text-8xl font-bold mb-6 leading-tight ">
             Elcy Ichmella
              <br />
              <span className="bg-gradient-to-r from-blue-700 via-green-400 to-indigo-400 inline-block text-transparent bg-clip-text">
              CODJIA TOGNIDE
              </span>
            </h1>

            <p className="text-xl mb-5 text-gray-600 dark:text-gray-300 font-lobster">
              Développese web Front-end | Passionnée par le code propre, les interfaces élégantes et les projets qui ont du sens.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 ">
              <button className="group relative w-full sm:w-auto px-6 py-3 min-w-[160px]">
                <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-cyan-600 rounded-lg"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-cyan-600 rounded-lg lg:blur-md blur-0 group-hover:opacity-60 transition-opacity duration-500"></div>
                <div className="relative flex items-center justify-center gap-2">
                  <span className="text-white font-medium">A propos</span>
                  <svg
                    className="w-5 h-5 text-white transform group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                </div>
              </button>

              <Link to='/contact' className="w-full sm:w-auto px-6 py-3 rounded-lg border border-gray-900/20 bg-gray-900/5 backdrop-blur-lg text-gray-700 hover:bg-gray-900/10 hover:text-gray-900 dark:border-white/10 dark:bg-white/5 dark:text-white/70 dark:hover:bg-white/10 dark:hover:text-white transition-all min-w-[160px]">
                Me contacter
              </Link>
            </div>
           
          </div>

          <div className="w-full md:w-2/5 md:pl-12 ">
            <div className="bg-white/70 dark:bg-white/10 backdrop-filter md:backdrop-blur-lg relative  rounded-xl p-8 shadow-2xl">
              <h2 className="text-2xl font-semibold mb-6">Pourquoi travailler avec moi ?</h2>
              <img
                src="img/leadsNexTech-logo-transparent.png"
                alt="Logo"
                className="h-16 right-2 top-2 drop_shadow lg:block md:block hidden  absolute"
              />
              <ul className="space-y-4">
                <li className="flex items-center">
                  <svg
                    className="w-6 h-6 mr-3 text-yellow-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    ></path>
                  </svg>
                  <span>Solutions créatives et modernes</span>
                </li>
                <li className="flex items-center">
                  <svg
                    className="w-6 h-6 mr-3 text-green-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    ></path>
                  </svg>
                  <span>Code propre, maintenable et évolutif</span>
                </li>
                <li className="flex items-center">
                  <svg
                    className="w-6 h-6 mr-3 text-purple-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
                    ></path>
                  </svg>
                  <span>Approche centrée sur l’utilisateur</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className=" absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="#0000"
          />
        </svg>
      </div>
    </section>


    <section className="bg-white dark:bg-black py-24 sm:py-32">
  <div className="mx-auto max-w-7xl px-6 lg:px-8">
    <div className="mx-auto max-w-2xl lg:mx-0">
      <h2 className="text-base font-semibold leading-7 font-josefin text-pink-500">Compétences clés</h2>
      <p className="mt-2 text-4xl font-semibold tracking-tight text-gray-900 dark:text-white sm:text-5xl font-lobster"> Ce que je sais faire</p>
    </div>
    <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mx-0 lg:max-w-none">
      <dl className="grid grid-cols-1 gap-x-8 gap-y-16 lg:grid-cols-3">
        <div className="flex flex-col">
          <dt className="text-xl font-medium text-gray-900 dark:text-white font-lobster">
            <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-lg bg-gray-900 dark:bg-white shadow-sm">
              <svg className="h-6 w-6 text-white dark:text-black" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M14 10C14 9.44771 13.5523 9 13 9H12.5C9.46243 9 7 11.4624 7 14.5C7 17.5376 9.46243 20 12.5 20H17.5C20.5376 20 23 17.5376 23 14.5C23 12.0091 21.3441 9.90488 19.073 9.22823C18.5098 9.06042 18 9.52887 18 10.1166V10.1683C18 10.6659 18.3745 11.0735 18.8345 11.2634C20.1055 11.788 21 13.0395 21 14.5C21 16.433 19.433 18 17.5 18H12.5C10.567 18 9 16.433 9 14.5C9 12.567 10.567 11 12.5 11H13C13.5523 11 14 10.5523 14 10Z" fill="currentColor" />
                <path d="M11.5 4C14.5376 4 17 6.46243 17 9.5C17 12.5376 14.5376 15 11.5 15H11C10.4477 15 10 14.5523 10 14C10 13.4477 10.4477 13 11 13H11.5C13.433 13 15 11.433 15 9.5C15 7.567 13.433 6 11.5 6H6.5C4.567 6 3 7.567 3 9.5C3 10.9605 3.89451 12.212 5.16553 12.7366C5.62548 12.9264 6 13.3341 6 13.8317V13.8834C6 14.4711 5.49024 14.9396 4.92699 14.7718C2.65592 14.0951 1 11.9909 1 9.5C1 6.46243 3.46243 4 6.5 4H11.5Z" fill="currentColor" />
              </svg>
            </div>
            Solutions Intégrées
          </dt>
          <dd className="mt-3 flex flex-auto flex-col text-base leading-7 text-gray-600 dark:text-gray-400">
            <p className="flex-auto font-lobster">J’intègre vos projets avec des technologies modernes et des outils fiables, afin de garantir une compatibilité et une évolutivité optimales.</p>
            <p className="mt-10">
              <a href="#" className="inline-flex items-center gap-x-1 text-base font-semibold text-gray-900 dark:text-white font-lobster underline">
                En savoir plus
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </a>
            </p>
          </dd>
        </div>
        <div className="flex flex-col">
          <dt className="text-xl font-medium text-gray-900 dark:text-white font-lobster">
            <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-lg bg-gray-900 dark:bg-white shadow-sm">
              <svg className="h-6 w-6 text-white dark:text-black" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" stroke="currentColor" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M2 12.8799V11.1199C2 10.0799 2.85 9.21994 3.9 9.21994C5.71 9.21994 6.45 7.93994 5.54 6.36994C5.02 5.46994 5.33 4.29994 6.24 3.77994L7.97 2.78994C8.76 2.31994 9.78 2.59994 10.25 3.38994L10.36 3.57994C11.26 5.14994 12.74 5.14994 13.65 3.57994L13.76 3.38994C14.23 2.59994 15.25 2.31994 16.04 2.78994L17.77 3.77994C18.68 4.29994 18.99 5.46994 18.47 6.36994C17.56 7.93994 18.3 9.21994 20.11 9.21994C21.15 9.21994 22.01 10.0699 22.01 11.1199V12.8799C22.01 13.9199 21.16 14.7799 20.11 14.7799C18.3 14.7799 17.56 16.0599 18.47 17.6299C18.99 18.5399 18.68 19.6999 17.77 20.2199L16.04 21.2099C15.25 21.6799 14.23 21.3999 13.76 20.6099L13.65 20.4199C12.75 18.8499 11.27 18.8499 10.36 20.4199L10.25 20.6099C9.78 21.3999 8.76 21.6799 7.97 21.2099L6.24 20.2199C5.33 19.6999 5.02 18.5299 5.54 17.6299C6.45 16.0599 5.71 14.7799 3.9 14.7799C2.85 14.7799 2 13.9199 2 12.8799Z" stroke="currentColor" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </div>
            Personnalisation Avancée
          </dt>
          <dd className="mt-3 flex flex-auto flex-col text-base leading-7 text-gray-600 dark:text-gray-400">
            <p className="flex-auto font-lobster"> Chaque projet est unique : j’adapte le design, les fonctionnalités et l’interface pour répondre parfaitement à vos besoins. 
              Vous gardez un contrôle total sur l’expérience finale.</p>
            <p className="mt-10">
              <a href="#" className="inline-flex items-center gap-x-1 text-base font-semibold text-gray-900 dark:text-white underline font-lobster">
                 En savoir plus
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </a>
            </p>
          </dd>
        </div>
        <div className="flex flex-col">
          <dt className="text-xl font-medium text-gray-900 dark:text-white font-lobster">
            <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-lg bg-gray-900 dark:bg-white shadow-sm">
              <svg className="h-6 w-6 text-white dark:text-black" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M20.91 11.12C20.91 16.01 17.36 20.59 12.51 21.93C12.18 22.02 11.82 22.02 11.49 21.93C6.63996 20.59 3.08997 16.01 3.08997 11.12V6.72997C3.08997 5.90997 3.70998 4.97998 4.47998 4.66998L10.05 2.39001C11.3 1.88001 12.71 1.88001 13.96 2.39001L19.53 4.66998C20.29 4.97998 20.92 5.90997 20.92 6.72997L20.91 11.12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </div>
             Sécurité Renforcée
          </dt>
          <dd className="mt-3 flex flex-auto flex-col text-base leading-7 text-gray-600 dark:text-gray-400 font-lobster">
            <p className="flex-auto">  J’accorde une importance particulière à la protection des données.  
                  Tous mes projets intègrent des bonnes pratiques de sécurité : chiffrement, 
                  respect des normes de conformité et mises à jour régulières pour garantir 
                  la fiabilité des solutions que je développe.</p>
            <p className="mt-10">
              <a href="#" className="inline-flex items-center gap-x-1 text-base font-semibold text-gray-900 dark:text-white underline">
                 En savoir plus
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </a>
            </p>
          </dd>
        </div>
      </dl>
    </div>
  </div>
</section>

  <div 
  className="absolute top-36 left-10 text-4xl floating-animation" 
  style={{ animationDelay: "-1s" }}
>
 <img src="./code.gif" className="w-10 h-10" alt="code" />
</div>

<div 
  className="absolute bottom-20 right-10 text-4xl floating-animation" 
  style={{ animationDelay: "-3s" }}
>
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6 text-blue-500 w-10 h-10">
  <path fillRule="evenodd" d="M3 6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6Zm14.25 6a.75.75 0 0 1-.22.53l-2.25 2.25a.75.75 0 1 1-1.06-1.06L15.44 12l-1.72-1.72a.75.75 0 1 1 1.06-1.06l2.25 2.25c.141.14.22.331.22.53Zm-10.28-.53a.75.75 0 0 0 0 1.06l2.25 2.25a.75.75 0 1 0 1.06-1.06L8.56 12l1.72-1.72a.75.75 0 1 0-1.06-1.06l-2.25 2.25Z" clipRule="evenodd" />
</svg>

</div>

<div 
  className="absolute top-1/2 left-5 text-3xl floating-animation" 
  style={{ animationDelay: "-2s" }}
>
<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="currentColor"
  className="size-6 text-blue-500 w-10 h-10"
>
  <path
    fillRule="evenodd"
    d="M14.447 3.026a.75.75 0 0 1 .527.921l-4.5 16.5a.75.75 0 0 1-1.448-.394l4.5-16.5a.75.75 0 0 1 .921-.527ZM16.72 6.22a.75.75 0 0 1 1.06 0l5.25 5.25a.75.75 0 0 1 0 1.06l-5.25 5.25a.75.75 0 1 1-1.06-1.06L21.44 12l-4.72-4.72a.75.75 0 0 1 0-1.06Zm-9.44 0a.75.75 0 0 1 0 1.06L2.56 12l4.72 4.72a.75.75 0 0 1-1.06 1.06L.97 12.53a.75.75 0 0 1 0-1.06l5.25-5.25a.75.75 0 0 1 1.06 0Z"
    clipRule="evenodd"
  />
</svg>

</div>

       
</main>
  );
}
export default Home;