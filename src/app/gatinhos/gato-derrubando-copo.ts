import { Component, computed, input } from '@angular/core';
import { NomePelagem, montarPelagem } from '../compartilhado/cores';

/**
 * 🥛 O clássico: a patinha empurra o copo devagarinho até a beirada…
 * e ele cai! Pata e copo usam a mesma duração para ficarem sincronizados.
 */
@Component({
  selector: 'app-gato-derrubando-copo',
  template: `
    <div class="cena" [style.--duracao]="duracao() + 's'">
      <div class="mesa"></div>
      <div class="copo"><div class="leite"></div></div>
      <svg class="pata" viewBox="0 0 120 40" aria-hidden="true">
        <rect x="-20" y="10" width="110" height="20" rx="10" [attr.fill]="p().cor" [attr.stroke]="p().contorno" stroke-width="2" />
        <ellipse cx="96" cy="20" rx="13" ry="11" [attr.fill]="p().padrao === 'frajola' ? p().detalhe : p().cor" [attr.stroke]="p().contorno" stroke-width="2" />
        <circle cx="104" cy="14" r="2.4" fill="#f7a8b8" /><circle cx="106" cy="21" r="2.4" fill="#f7a8b8" /><circle cx="103" cy="27" r="2.4" fill="#f7a8b8" />
      </svg>
    </div>
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }
    /* Cena com largura fixa de 300px, centralizada: facilita sincronizar pata e copo */
    .cena { position: absolute; top: 0; bottom: 0; left: 50%; width: 300px; margin-left: -150px; }
    .mesa { position: absolute; left: -200px; width: 420px; top: 55%; height: 14px; background: #5b3a8c; border-radius: 0 6px 6px 0; }
    .copo {
      position: absolute; top: calc(55% - 42px); left: 150px; width: 28px; height: 42px;
      border: 3px solid #d9ccf2; border-top: none; border-radius: 0 0 6px 6px; background: #ffffff33;
      animation: copo var(--duracao) ease-in infinite;
    }
    .leite { position: absolute; left: 0; right: 0; bottom: 0; height: 70%; background: #fff; border-radius: 0 0 3px 3px; }
    .pata { position: absolute; top: calc(55% - 34px); left: -130px; width: 120px; animation: pata var(--duracao) ease-in-out infinite; }

    /* 0-30%: a pata chega no copo; 30-55%: empurra devagar; 55-70%: o copo cai; depois tudo volta */
    @keyframes pata {
      0%, 10% { transform: translateX(0); }
      30% { transform: translateX(171px); }
      55% { transform: translateX(231px); }
      65% { transform: translateX(205px); }
      85%, 100% { transform: translateX(0); }
    }
    @keyframes copo {
      0%, 30% { transform: translate(0, 0) rotate(0); opacity: 1; }
      55% { transform: translate(60px, 0) rotate(0); }
      60% { transform: translate(72px, 6px) rotate(35deg); }
      72% { transform: translate(95px, 160px) rotate(170deg); opacity: 1; }
      73%, 90% { opacity: 0; transform: translate(0, 0); }
      100% { opacity: 1; }
    }
  `,
})
export class GatoDerrubandoCopo {
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('laranja');
  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */
  readonly cor = input('');
  /** Segundos de cada "travessura" completa. */
  readonly duracao = input(4);

  protected readonly p = computed(() => montarPelagem(this.pelagem(), this.cor()));
}
