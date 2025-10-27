// import { useEffect } from "react";


// const Sparkles = () => {
//   useEffect(() => {
//     function createSparkle() {
//       const sparkle = document.createElement("div");
//       // sparkle.textContent = "✨";
//       sparkle.innerHTML = `<img src="/stars.svg" alt="Star" class="inline w-8 h-8" />`;

//       Object.assign(sparkle.style, {
//         position: "fixed",
//         pointerEvents: "none",
//         color: "#3b82f6", // bleu Tailwind
//         fontSize: `${Math.random() * 15 + 15}px`, // taille aléatoire 15px - 30px
//         zIndex: "1000",
//         left: Math.random() * window.innerWidth + "px",
//         top: Math.random() * window.innerHeight + "px",
//         animation: "sparkle-float 3s ease-out forwards",
//       });

//       document.body.appendChild(sparkle);

//       setTimeout(() => {
//         sparkle.remove();
//       }, 3000);
//     }

//     const interval = setInterval(createSparkle, 1500); // toutes les 1.5s
//     return () => clearInterval(interval); // nettoyage si composant démonté
//   }, []);

//   return null; // ce composant ne rend rien directement
// };

// export default Sparkles;
