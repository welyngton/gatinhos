import { Component, input } from '@angular/core';
import { GatoFrente } from '../compartilhado/gato-frente';
import { NomePelagem } from '../compartilhado/cores';

/**
 * 👀 Cabecinha espiando pela borda de baixo: sobe devagar, olha para
 * os lados, e se esconde de novo. Ótimo para rodapés!
 */
@Component({
  selector: 'app-gato-espiando-borda',
  imports: [GatoFrente],
  template: `
    <div class="espiao" [style.--duracao]="duracao() + 's'">
      <app-gato-frente [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" [mexerOrelhas]="true" [olharY]="-0.3" />
    </div>
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }
    /* Escondido = deslocado para baixo da borda; aparece só até o queixo */
    .espiao { position: absolute; left: 50%; bottom: 0; transform: translate(-50%, 100%); animation: espiar var(--duracao) ease-in-out infinite; }
    @keyframes espiar {
      0%, 15%, 90%, 100% { transform: translate(-50%, 100%); }
      30% { transform: translate(-50%, 42%) rotate(0); }
      45% { transform: translate(-50%, 42%) rotate(-10deg); }
      60% { transform: translate(-50%, 42%) rotate(10deg); }
      75% { transform: translate(-50%, 42%) rotate(0); }
    }
  `,
})
export class GatoEspiandoBorda {
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('preto');
  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */
  readonly cor = input('');
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(100);
  /** Segundos de um ciclo completo (aparecer, olhar e sumir). */
  readonly duracao = input(5);
}
