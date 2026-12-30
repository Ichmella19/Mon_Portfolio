

const Footer =()=>{

    return (
<div className="bg-white dark:bg-black pt-9 w-full">
    <div className="mx-auto w-full max-w-[1166px] px-4 xl:px-0">
      <ul className="flex justify-center mt-5 space-x-5">
        <li>
<a 
  href="https://github.com/Ichmella19
"
  target="_blank"
  rel="noopener noreferrer"
  className="text-gray-500 hover:text-gray-900 dark:hover:text-white"
  aria-label="GitHub"
>
               <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fill-rule="evenodd"
                        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                        clip-rule="evenodd"></path>
                </svg>
            </a>
        </li>
        <li>
<a 
  href="https://www.linkedin.com/in/ichmella-tognide-20a3b62b5"
  target="_blank"
  rel="noopener noreferrer"
  className="text-gray-500 hover:text-gray-900 dark:hover:text-white"
  aria-label="LinkedIn"
>
            <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true" >
              <path d="M19 0h-14C2.239 0 0 2.239 0 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5V5c0-2.761-2.239-5-5-5zm-11.75 20h-3v-11h3v11zM5.625 7.25c-.966 0-1.75-.784-1.75-1.75s.784-1.75 1.75-1.75 1.75.784 1.75 1.75-.784 1.75-1.75 1.75zM20 20h-3v-5.604c0-1.337-.027-3.059-1.865-3.059-1.865 0-2.152 1.455-2.152 2.961V20h-3v-11h2.885v1.507h.041c.402-.762 1.386-1.566 2.852-1.566 3.048 0 3.604 2.006 3.604 4.615V20z" />
            </svg>
          </a>
        </li>

      <li>
  <a 
    href="mailto:ichmella.tognide@gmail.com"
    className="text-gray-500 hover:text-gray-900 dark:hover:text-white"
    aria-label="Email"
  >
    <svg 
      className="w-10 h-10" 
      fill="currentColor" 
      viewBox="0 0 24 24" 
      aria-hidden="true"
    >
      <path d="M2 4a2 2 0 012-2h16a2 2 0 012 2v1.2l-10 6.25L2 5.2V4zm0 3.8l9.4 5.88a1 1 0 001.2 0L22 7.8V20a2 2 0 01-2 2H4a2 2 0 01-2-2V7.8z"/>
    </svg>
  </a>
</li>

  
    </ul>
      <hr className="mt-[30px] border-gray-300 dark:border-gray-200" />
      <div className="flex items-center justify-center pb-8 pt-[9px] md:py-8">
        <p className="text-[10px] font-normal text-gray-900 dark:text-white md:text-[12px]">
            © {new Date().getFullYear()} Elcy Tognide — Tous droits réservés.  
              Créé avec React.js et Tailwind CSS .
              
        </p>
      </div>
    </div>
</div>
);
}


export default Footer;