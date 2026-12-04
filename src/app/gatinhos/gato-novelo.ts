import { Component, input } from '@angular/core';
import { GatoPerfil } from '../compartilhado/gato-perfil';

/**
 * 🧶 Novelo de lã rolando pela caixa com um gatinho logo atrás.
 *
 * O novelo e o gato usam a MESMA animação de travessia; o gato apenas
 * começa um pouquinho depois (`animation-delay`), por isso parece que
 * está perseguindo. O novelo ainda gira enquanto anda.
 */
@Component({
  selector: 'app-gato-novelo',
  imports: [GatoPerfil],
  template: `
    <div class="trilho" [style.--duracao]="duracao() + 's'">
      <svg class="novelo andar" viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="20" r="18" [attr.fill]="corNovelo()" stroke="#3b2a2a" stroke-width="2" />
        <path d="M6 14 Q20 24 34 12 M4 22 Q20 32 36 20 M10 32 Q22 20 30 4" stroke="rgba(0,0,0,.25)" stroke-width="2" fill="none" />
      </svg>
      <div class="gato andar">
        <app-gato-perfil [cor]="cor()" [tamanho]="tamanho()" [correndo]="true" [velocidade]="1.8" />
      </div>
    </div>
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }
    .trilho { position: absolute; left: 0; right: 0; bottom: 14px; height: 70px; }
    .andar { position: absolute; bottom: 0; animation: atravessar var(--duracao) linear infinite; }
    .novelo { width: 34px; height: 34px; }
    /* O gato sai depois do novelo */
    .gato { animation-delay: calc(var(--duracao) * .22); left: -200px; }
    .novelo { animation-name: atravessar, rolar; animation-duration: var(--duracao), 0.8s; }
    @keyframes atravessar { from { left: -110px; } to { left: 105%; } }
    @keyframes rolar { to { rotate: 360deg; } }
  `,
})
export class GatoNovelo {
  /** Cor da pelagem. */
  readonly cor = input('#9aa5b1');
  /** Cor do novelo de lã. */
  readonly corNovelo = input('#e5738f');
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(70);
  /** Segundos para atravessar a caixa. */
  readonly duracao = input(4);
}
