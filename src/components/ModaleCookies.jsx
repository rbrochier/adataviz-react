import { useEffect, useRef } from "react";

export function ModaleCookies({ onChoix }) {
  const dialogue = useRef(null);

  useEffect(() => {
    dialogue.current.showModal();
  }, []);

  return (
    <dialog
      ref={dialogue}
      className="modale-cookies"
      aria-labelledby="titre-cookies"
    >
      <h2 id="titre-cookies">Cookies</h2>
      <p>
        Nous respectons votre vie privée Ce site utilise des cookies pour
        améliorer votre expérience de navigation, mesurer notre audience et vous
        proposer des contenus adaptés. Certains cookies sont strictement
        nécessaires au fonctionnement du site, tandis que d'autres nécessitent
        votre consentement. Vous pouvez accepter tous les cookies, les refuser
        ou personnaliser vos préférences à tout moment.
      </p>
      <div className="modale-boutons">
        <button type="button" onClick={() => onChoix("refuse")}>
          Tout refuser
        </button>
        <button type="button" onClick={() => onChoix("accepte")}>
          Tout accepter
        </button>
      </div>
    </dialog>
  );
}
