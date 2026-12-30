import { LogoEmCamadas } from "@/themes/ervalume/logo"

/**
 * Mostra o broto fechado até a loja estar desenhada: página carregada, letras prontas e quatro quadros seguidos sem engasgo, no máximo 2,8 s.
 * Sem JavaScript, data-espera nunca existe e a abertura toca direto.
 */
const ESPERA = `(function(){var h=document.documentElement,d=h.dataset;function fim(){if(!d.espera)return;delete d.espera;setTimeout(function(){d.chegou="1"},4500)}
try{if(sessionStorage.evAbriu){d.visto="1";d.chegou="1";return}sessionStorage.evAbriu="1"}catch(e){}
d.espera="1";setTimeout(fim,2800);addEventListener("load",function(){(document.fonts?document.fonts.ready:Promise.resolve()).then(function(){var n=0,u=0;requestAnimationFrame(function q(t){n=u&&t-u<40?n+1:0;u=t;n>3?fim():requestAnimationFrame(q)})})})})()`

/**
 * Tela de abertura: o broto abre, um anel de luz passa em volta, as letras se esticam e duas metades de folha se afastam para mostrar a loja.
 * Só na primeira página da visita. É CSS puro e sai sozinha mesmo sem JavaScript.
 * Cada peça é uma camada própria que só muda transform e opacity: assim a placa de vídeo anima sozinha e nada trava enquanto a loja carrega.
 * data-chegou desliga as entradas da capa depois da chegada: voltar ao início não apaga o botão de novo.
 */
export function Abertura() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: ESPERA }} />
      <div className="ev-abre" aria-hidden="true">
        <i className="ev-abre-lado" /><i className="ev-abre-lado" />
        <div className="ev-abre-marca">
          <i className="ev-abre-anel" /><i className="ev-abre-anel" />
          <LogoEmCamadas />
        </div>
      </div>
    </>
  )
}
