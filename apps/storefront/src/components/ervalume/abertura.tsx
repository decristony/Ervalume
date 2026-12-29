import { LogoErvalume } from "@/themes/ervalume/logo"

/**
 * Tela de abertura: o broto abre, um anel de luz passa em volta, as letras se esticam e a loja aparece por uma janela em forma de folha.
 * Só na primeira página da visita. É CSS puro: não espera nada carregar e sai sozinha mesmo sem JavaScript.
 */
export function Abertura() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: 'try{sessionStorage.evAbriu?document.documentElement.dataset.visto="1":sessionStorage.evAbriu="1"}catch{}' }} />
      <div className="ev-abre" aria-hidden="true">
        <div className="ev-abre-fundo"><i /></div>
        <div className="ev-abre-marca">
          <svg className="ev-abre-anel" viewBox="0 0 200 200"><circle cx="100" cy="100" r="92" pathLength="1" /><circle cx="104" cy="97" r="82" pathLength="1" /></svg>
          <LogoErvalume />
        </div>
      </div>
    </>
  )
}
