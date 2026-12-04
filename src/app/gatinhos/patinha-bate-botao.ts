import { Component, computed, input } from '@angular/core';
import { NomePelagem, montarPelagem } from '../compartilhado/cores';

/**
 * 🐾 Uma patinha sai de trás da borda e dá um tapinha no botão,
 * que treme com o golpe. Tudo em CSS: a pata e o botão usam a mesma
 * duração, então o tremor acontece exatamente no momento do tapa.
 */
@Component({
  selector: 'app-patinha-bate-botao',
  template: `
    <div class="cena" [style.--intervalo]="intervalo() + 's'">
      <svg class="pata" viewBox="0 0 120 40" aria-hidden="true">
        <!-- braço -->
        <rect x="-10" y="8" width="100" height="24" rx="12" [attr.fill]="p().cor" [attr.stroke]="p().contorno" stroke-width="2" />
        <!-- patinha e almofadinhas -->
        <circle cx="96" cy="20" r="15" [attr.fill]="corPata()" [attr.stroke]="p().contorno" stroke-width="2" />
        <ellipse cx="101" cy="20" rx="5" ry="6" [attr.fill]="corAlmofada()" />
        <circle cx="105" cy="9" r="3" [attr.fill]="corAlmofada()" />
        <circle cx="109" cy="17" r="3" [attr.fill]="corAlmofada()" />
        <circle cx="108" cy="27" r="3" [attr.fill]="corAlmofada()" />
      </svg>
      <button type="button">{{ texto() }}</button>
    </div>
  `,
  styles: `
    :host { display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; overflow: hidden; position: relative; }
    .cena { position: relative; }
    button {
      padding: 12px 20px; border: none; border-radius: 10px; background: #e9c46a; color: #5a4100;
      font: 600 15px inherit; animation: levar-tapa var(--intervalo) infinite;
    }
    /* A pata fica à esquerda, escondida fora da caixa */
    .pata { position: absolute; right: 100%; top: 50%; width: 120px; margin-top: -20px; animation: tapa var(--intervalo) infinite; }
    @keyframes tapa {
      0%, 20% { transform: translateX(-320px); }
      40% { transform: translateX(-100px); }
      48% { transform: translateX(6px); }        /* encosta no botão */
      56%, 100% { transform: translateX(-320px); }
    }
    @keyframes levar-tapa {
      0%, 47%, 70%, 100% { transform: translateX(0) rotate(0); }
      52% { transform: translateX(12px) rotate(6deg); }
      58% { transform: translateX(-6px) rotate(-4deg); }
      64% { transform: translateX(3px) rotate(2deg); }
    }
  `,
})
export class PatinhaBateBotao {
  /** Texto do botão. */
  readonly texto = input('Não aperte!');
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('branco');
  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */
  readonly cor = input('');
  /** Segundos entre um tapinha e outro. */
  readonly intervalo = input(2.4);

  /** Cores finais (pelagem + cor personalizada). */
  protected readonly p = computed(() => montarPelagem(this.pelagem(), this.cor()));
  /** Almofadinhas: rosadas, ou cinza-escuro em gatos pretos. */
  protected readonly corAlmofada = computed(() => (this.p().padrao === 'liso' && this.pelagem() === 'preto' ? '#4b3f49' : '#f7a8b8'));
  /** Patinha branca no frajola (as "meias" brancas). */
  protected readonly corPata = computed(() => (this.p().padrao === 'frajola' ? this.p().detalhe : this.p().cor));
}
