import { Component, computed, input } from '@angular/core';
import { GatoPerfil, marchaPara, ritmoDasPatas } from '../compartilhado/gato-perfil';
import { NomePelagem } from '../compartilhado/cores';

/**
 * 🧶 Novelo de lã rolando pela caixa com um gatinho trotando atrás.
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
        <circle cx="20" cy="20" r="18" [attr.fill]="corNovelo()" stroke="#2a1840" stroke-width="2" />
        <path d="M6 14 Q20 24 34 12 M4 22 Q20 32 36 20 M10 32 Q22 20 30 4" stroke="rgba(0,0,0,.25)" stroke-width="2" fill="none" />
      </svg>
      <div class="gato andar">
        <app-gato-perfil [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" [andando]="true" [marcha]="marcha()" [velocidade]="ritmo()" />
      </div>
    </div>
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }
    .trilho { position: absolute; left: 0; right: 0; bottom: 8px; height: 70px; }
    .andar { position: absolute; bottom: 0; animation: atravessar var(--duracao) linear infinite; }
    .novelo { width: 30px; height: 30px; animation-name: atravessar, rolar; animation-duration: var(--duracao), .8s; }
    /* O gato sai depois do novelo */
    .gato { animation-delay: calc(var(--duracao) * .25); left: -200px; }
    @keyframes atravessar { from { left: -120px; } to { left: 105%; } }
    @keyframes rolar { to { rotate: 360deg; } }
  `,
})
export class GatoNovelo {
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('rajado');
  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */
  readonly cor = input('');
  /** Cor do novelo de lã. */
  readonly corNovelo = input('#e879f9');
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(80);
  /** Segundos para atravessar a caixa. */
  readonly duracao = input(4.5);

  /** ~520px de percurso no tempo `duracao` → ritmo das patas. */
  protected readonly marcha = computed(() => marchaPara(520 / this.duracao(), this.tamanho()));
  protected readonly ritmo = computed(() => ritmoDasPatas(520 / this.duracao(), this.tamanho(), this.marcha()));
}
