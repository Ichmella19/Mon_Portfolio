const Contact=()=>{
    return(

<div className="bg-white dark:bg-black ">

<section className="overflow-hidden pb-9 px-4 md:px-8">

    <section
        className="relative mt-36 flex flex-col-reverse md:flex-row mx-auto justify-between items-center gap-9 md:gap-4 max-w-[1300px] py-4  my-12">
        <svg width="736" height="423" className="text-[#C0B7E8] dark:text-white absolute top-[50px] sm:top-[200px] sm:right-[-150px]" viewBox="0 0 736 423"
            fill="none">
            <path d="M738.5 4.5C491.667 -7.66666 -0.900015 58.9 3.49999 422.5" stroke="url(#paint0_linear_16_172)"
                stroke-width="6"></path>
            <defs>
                <linearGradient id="paint0_linear_16_172" x1="700.5" y1="-3.99998" x2="14.5" y2="361"
                    gradientUnits="userSpaceOnUse">
                    <stop stop-color="currentColor"></stop>
                    <stop offset="0.213542" stop-color="currentColor"></stop>
                    <stop offset="0.71875" stop-color="currentColor"></stop>
                    <stop offset="1" stop-color="currentColor"></stop>
                </linearGradient>
            </defs>
        </svg><svg className="text-[#C0B7E8] dark:text-white absolute sm:right-28 md:right-6" width="383" height="846" viewBox="0 0 383 846" fill="none"
            xmlns="http://www.w3.org/2000/svg">
            <path
                d="M3.19293 0C-0.0879101 140.127 37.2087 433.314 212.642 485.053C388.075 536.792 391.776 746.576 371.697 845"
                stroke="url(#paint0_linear_16_173)" stroke-width="6"></path>
            <defs>
                <linearGradient id="paint0_linear_16_173" x1="16.5" y1="39.5" x2="363" y2="814"
                    gradientUnits="userSpaceOnUse">
                    <stop offset="0.0104167" stop-color="currentColor"></stop>
                    <stop offset="0.229167" stop-color="currentColor"></stop>
                    <stop offset="0.776042" stop-color="currentColor"></stop>
                    <stop offset="1" stop-color="currentColor"></stop>
                </linearGradient>
            </defs>
        </svg><svg className="text-[#C0B7E8] dark:text-white absolute -top-14 sm:right-7" width="416" height="675" viewBox="0 0 416 675" fill="none"
            xmlns="http://www.w3.org/2000/svg">
            <path d="M415 3C325.774 17.8434 155.913 102.224 190.271 320.998C224.63 539.772 78.4065 646.155 1 672"
                stroke="url(#paint0_linear_16_171)" stroke-width="6"></path>
            <defs>
                <linearGradient id="paint0_linear_16_171" x1="365.5" y1="28" x2="110" y2="594"
                    gradientUnits="userSpaceOnUse">
                    <stop stop-color="currentColor"></stop>
                    <stop offset="0.276042" stop-color="currentColor"></stop>
                    <stop offset="0.739583" stop-color="currentColor"></stop>
                    <stop offset="1" stop-color="currentColor"></stop>
                </linearGradient>
            </defs>
        </svg>
        <div className="md:w-[520px] z-20">
            <h1 className="text-3xl md:text-[36px] lg:text-[46px] leading-[56px] text-gray-900 dark:text-white font-bold font-lobster">
                <span className="text-purple-600 dark:text-[#C0B7E8]">Let's</span> Build Something 
                <span className="text-purple-600 dark:text-[#C0B7E8]"> Amazing Together</span>
            </h1>
            <p className="text-base text-gray-900 dark:text-white mt-4 md:mt-9 mb-10 md:mb-16 font-lobster">Vous avez un projet, une idée ou juste envie d’échanger ? 
            Je suis toujours ouvert à de nouvelles collaborations et opportunités. 
            Remplissez le formulaire ci-dessous et discutons-en !</p>
            <div className="flex gap-6 sm:gap-10">
                <button onClick={() => {
                  const section = document.getElementById("contact");
                  if (section) {
                    section.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="uppercase font-bold text-xs rounded-[40px] py-2 lg:py-4 px-4 lg:px-9 text-[#302c42]  bg-gradient-to-r from-[#e4dffa] to-[#C0B7E8] dark:from-white dark:to-[#C0B7E8] font-lobster">Contactez-moi</button><svg
                    className="text-gray-900 dark:text-white w-8 h-6 sm:w-12 sm:h-9" viewBox="0 0 46 38" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M43.8334 19L2.16669 19M43.8334 19L27.1667 35.6667M43.8334 19L27.1667 2.33333"
                        stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path>
                </svg></div>
        </div>
        <div className="p-4 z-20 bg-white/20 dark:bg-black/20 rounded-[100px] md:rounded-bl-[200px] lg:rounded-bl-[250px]"><img className="max-w-[490px] w-full" 
        src="https://iili.io/39E0tiQ.png" 
        
        alt=""/>
        </div>
    </section>
    <div
        className=" flex relative z-30 justify-center sm:justify-between gap-5 items-center mt-6 mx-auto  max-w-[1300px]  rounded-[90px] py-3 px-3 sm:p-8 lg:p-14 bg-gradient-to-r text-gray-900 dark:text-white from-gray-100 via-purple-100 to-gray-100 dark:from-[#211E2E] dark:via-[#3A3456] dark:to-[#211E2E]">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"
            className="sm:hidden flex-none">
            <path
                d="M14.5 18.25L8.25 12L14.5 5.75M0.75 12C0.75 18.2132 5.7868 23.25 12 23.25C18.2132 23.25 23.25 18.2132 23.25 12C23.25 5.7868 18.2132 0.75 12 0.75C5.7868 0.75 0.75 5.7868 0.75 12Z"
                stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        </svg>
        <div className="flex sm:flex-1 gap-4 lg:gap-6"><svg width="42" height="63" viewBox="0 0 42 63" fill="none"
                xmlns="http://www.w3.org/2000/svg" className="flex-none">
                <path fill-rule="evenodd" clip-rule="evenodd"
                    d="M21 0.833344C32.2758 0.833344 41.4166 9.9742 41.4166 21.25C41.4166 24.6593 40.5834 27.8717 39.1039 30.6983L21 62.0833L3.31538 31.4595C1.57498 28.4542 0.583313 24.9693 0.583313 21.25C0.583313 9.9742 9.72416 0.833344 21 0.833344ZM21 6.66668C12.9458 6.66668 6.41665 13.1959 6.41665 21.25C6.41665 23.566 6.95093 25.7882 7.96198 27.7943L8.45197 28.6893L21 50.4167L33.6366 28.5362C34.9071 26.3423 35.5833 23.8555 35.5833 21.25C35.5833 13.1959 29.0541 6.66668 21 6.66668ZM21 12.5C25.8325 12.5 29.75 16.4175 29.75 21.25C29.75 26.0825 25.8325 30 21 30C16.1675 30 12.25 26.0825 12.25 21.25C12.25 16.4175 16.1675 12.5 21 12.5ZM21 18.3333C19.3891 18.3333 18.0833 19.6392 18.0833 21.25C18.0833 22.8608 19.3891 24.1667 21 24.1667C22.6108 24.1667 23.9166 22.8608 23.9166 21.25C23.9166 19.6392 22.6108 18.3333 21 18.3333Z"
                    fill="currentColor"></path>
            </svg>
            <div className="text-gray-900 dark:text-white">
                <h2 className="hidden sm:inline-block text-2xl font-bold font-lobster">Où Me Trouver</h2>
                <p className="text-sm mt-3 font-lobster">Bénin, Cotonou</p>
            </div>
        </div><svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"
            className="sm:hidden flex-none">
            <path
                d="M9.5 18.25L15.75 12L9.5 5.75M23.25 12C23.25 18.2132 18.2132 23.25 12 23.25C5.7868 23.25 0.75 18.2132 0.75 12C0.75 5.7868 5.7868 0.75 12 0.75C18.2132 0.75 23.25 5.7868 23.25 12Z"
                stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        </svg><span className="h-28 w-[1px] hidden sm:inline-block bg-[#C0B7E8] "></span>
        <div className="hidden sm:flex flex-1 gap-4 lg:gap-6"><svg width="51" height="51" viewBox="0 0 51 51" fill="none"
                xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M31.6458 11.9792C33.458 12.3327 35.2569 13.1319 36.5625 14.4375C37.8681 15.7431 38.6673 17.542 39.0208 19.3542M32.875 3.375C36.64 3.79326 40.028 5.61471 42.7083 8.29167C45.3887 10.9686 47.202 14.3605 47.625 18.125M47.6237 36.5051V43.1666C47.634 45.7131 45.3443 47.8395 42.7734 47.6077C20.5835 47.625 3.37515 30.2568 3.39252 8.21591C3.16097 5.65866 5.27686 3.37761 7.82008 3.37522H14.4948C15.5746 3.36461 16.6214 3.74621 17.4401 4.4489C19.7676 6.44667 21.2648 13.2274 20.6887 15.923C20.239 18.0276 18.1175 19.4999 16.6752 20.9394C19.8425 26.4985 24.4545 31.1014 30.0247 34.2624C31.467 32.823 32.9423 30.7057 35.051 30.2568C37.7561 29.6811 44.5805 31.1803 46.5702 33.5241C47.2758 34.3552 47.6507 35.4161 47.6237 36.5051Z"
                    stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"></path>
            </svg>
            <div className="text-gray-900 dark:text-white">
                <h2 className=" text-2xl font-bold font-lobster">Contact Téléphonique</h2>
                <p className="text-sm mt-3 font-lobster">(+229) 0157512306</p>
            </div>
        </div><span className="hidden lg:inline-block h-28 w-[1px]  bg-[#C0B7E8] "></span>
        <div className="hidden  lg:flex flex-1 gap-4 lg:gap-6"><svg width="55" height="45" viewBox="0 0 55 45" fill="none"
                xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M3.91825 4.33491C4.40836 3.8448 5.08545 3.54166 5.83333 3.54166H49.1667C49.9146 3.54166 50.5916 3.8448 51.0817 4.33491M3.91825 4.33491C3.42814 4.82502 3.125 5.50211 3.125 6.24999V38.75C3.125 40.2458 4.33756 41.4583 5.83333 41.4583H49.1667C50.6624 41.4583 51.875 40.2458 51.875 38.75V6.24999C51.875 5.5021 51.5719 4.82502 51.0817 4.33491M3.91825 4.33491L23.6698 24.0864C25.7852 26.2017 29.2148 26.2017 31.3302 24.0864L51.0817 4.33491"
                    stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"></path>
            </svg>
            <div className="text-gray-900 dark:text-white">
                <h2 className=" text-2xl font-bold font-lobster">Écrivez-Moi</h2>
                <p className="text-sm mt-3 font-lobster">ichmellatognide@gmail.com</p>
            </div>
        </div>
    </div>
</section>


<section  id="contact" className=" min-h-screen py-10 h-full flex items-center text-gray-900 dark:text-white px-4 md:px-10 lg:px-20">
  <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
    {/* <!-- Left Side: Contact Details --> */}
    <div>
      <h2 className="text-3xl md:text-4xl font-bold leading-tight font-lobster">
        Un Projet en Tête ?<br />
        <span className="text-gray-600 dark:text-gray-300">Laissez-Moi Un Message</span>
      </h2>
      <p className="mt-4 text-gray-600 dark:text-gray-400 font-lobster">
         Partagez vos idées et vos besoins, je vous répondrai rapidement pour voir comment nous pouvons collaborer. Je laisse mes informations complémentaires ci-dessous
      </p>

      <div className="mt-6 space-y-4">

        <div className="flex items-start space-x-4">
          <span className="text-xl text-gray-600 dark:text-gray-400"><img className="w-8" src="/telephon.gif" alt="téléphone" /></span>
          <div>
            <p className="font-semibold font-lobster">Phone:</p>
            <p className="text-gray-600 dark:text-gray-400 font-lobster">+229 0157512306</p>
          </div>
        </div>

        <div className="flex items-start space-x-4 font-lobster">
          <span className="text-xl text-gray-600 dark:text-gray-400"><img className="w-8" src="/email.gif" alt="email" /></span>
          <div>
            <p className="font-semibold">Email:</p>
            <p className="text-gray-600 dark:text-gray-400">ichmellatognide@gmail.com</p>
          </div>
        </div>
      </div>

      {/* <!-- Social Icons --> */}
      <div className="mt-6 flex justify-center lg:justify-start gap-4">
        <a href="#"
          className="group relative inline-flex h-10 w-10 items-center justify-center rounded-full bg-neutral-950 text-neutral-200 hover:w-32 transition-all overflow-hidden">
          <span className="hidden group-hover:inline whitespace-nowrap mr-2">GitHub</span><img className="w-6" src="/github.svg" alt="github" />
        </a>
        <a href="#"
          className="group relative inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-900 text-neutral-200 hover:w-36 transition-all overflow-hidden">
          <span className="hidden group-hover:inline whitespace-nowrap mr-2">LinkedIn</span><img className="w-6" src="/linkedin.svg" alt="linkedin" />
        </a>
        <a href="#"
          className="group relative inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-700 text-neutral-200 hover:w-36 transition-all overflow-hidden">
          <span className="hidden group-hover:inline whitespace-nowrap mr-2">Facebook</span><img className="w-6" src="/facebook.svg" alt="facebook" />
        </a>
        <a href="#"
          className="group relative inline-flex h-10 w-10 items-center justify-center rounded-full bg-red-800 text-neutral-200 hover:w-36 transition-all overflow-hidden">
          <span className="hidden group-hover:inline whitespace-nowrap mr-2">YouTube</span><img className="w-6" src="/youtube.svg" alt="youtube" />
        </a>
      </div>
    </div>

    {/* <!-- Right Side: Contact Form --> */}
    <div className="bg-gray-100 dark:bg-gray-800 p-8 rounded-xl shadow-lg font-lobster">
      <form>
        <div className="mb-4">
          <label className="block text-gray-600 dark:text-gray-400 mb-2">Nom</label>
          <input type="text" placeholder="e.g John Doe" className="w-full px-4 py-3 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg border border-gray-300 dark:border-gray-600 outline-none" />
        </div>

        <div className="mb-4">
          <label className="block text-gray-600 dark:text-gray-400 mb-2">Email<span className="text-xs text-red-600 dark:text-red-200">*</span></label>
          <input type="email" placeholder="ex johndoe@mail.com" className="w-full px-4 py-3 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg border border-gray-300 dark:border-gray-600 outline-none" />
        </div>

        <div className="mb-4">
          <label className="block text-gray-600 dark:text-gray-400 mb-2">Téléphone</label>
          <input type="tel" placeholder="Numéro de téléphone" className="w-full px-4 py-3 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg border border-gray-300 dark:border-gray-600 outline-none" />
        </div>

        <div className="mb-4">
          <label className="block text-gray-600 dark:text-gray-400 mb-2">Message<span className="text-xs text-red-600 dark:text-red-200">*</span></label>
          <textarea placeholder="Votre messsage..." className="w-full px-4 py-3 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg border border-gray-300 dark:border-gray-600 outline-none h-24"></textarea>
        </div>

        <button type="submit" className="w-full bg-gray-900 text-white font-semibold py-3 rounded-lg hover:bg-gray-700 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-300 transition">
          Envoyer
        </button>
      </form>
    </div>
  </div>
</section>
</div>
    )
}
export default Contact