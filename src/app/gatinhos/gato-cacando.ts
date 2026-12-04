import { Component, DestroyRef, inject, input, signal } from '@angular/core';
import { GatoPerfil, PosePerfil } from '../compartilhado/gato-perfil';
import { NomePelagem } from '../compartilhado/cores';

/** Etapas da caçada, em ordem. */
type Etapa = 'espreitar' | 'rebolar' | 'bote' | 'voltar';

/**
 * 🐭 Gatinho caçando um ratinho de brinquedo:
 * 1. fica agachado espreitando;
 * 2. rebola o bumbum (preparando o pulo!);
 * 3. dá o bote num salto em arco;
 * 4. volta para o lugar e recomeça.
 *
 * Cada etapa troca a `pose` do gato e uma classe CSS que move o corpo.
 */
@Component({
  selector: 'app-gato-cacando',
  imports: [GatoPerfil],
  template: `
    <div class="cena" [attr.data-etapa]="etapa()">
      <div class="gato">
        <app-gato-perfil [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" [pose]="pose()" [andando]="etapa() === 'voltar'" />
      </div>
      <span class="ratinho">🐭</span>
    </div>
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }
    .cena { position: absolute; inset: 0; }
    .gato { position: absolute; left: 20px; bottom: 10px; }
    .ratinho { position: absolute; right: 40px; bottom: 12px; font-size: 22px; transition: transform .3s; }

    /* Rebolando: o gato balança para os lados bem rápido */
    [data-etapa='rebolar'] .gato { animation: rebolar .16s ease-in-out infinite alternate; }
    /* O bote: salto em arco até o ratinho */
    [data-etapa='bote'] .gato { animation: bote .65s ease-in-out forwards; }
    [data-etapa='bote'] .ratinho { transform: translateY(-30px) rotate(25deg); transition-delay: .5s; }
    /* Voltando: vira de costas e anda até o ponto de partida */
    [data-etapa='voltar'] .gato { animation: voltar .9s linear forwards; }
    [data-etapa='voltar'] app-gato-perfil { display: inline-block; transform: scaleX(-1); }

    @keyframes rebolar { from { transform: translateX(-2px) rotate(-1deg); } to { transform: translateX(2px) rotate(1deg); } }
    @keyframes voltar { from { transform: translateX(var(--alvo, 180px)); } to { transform: translateX(0); } }
    @keyframes bote {
      0% { transform: translate(0, 0); }
      50% { transform: translate(calc(var(--alvo, 180px) / 2), -60px) rotate(-8deg); }
      100% { transform: translate(var(--alvo, 180px), 0); }
    }
  `,
})
export class GatoCacando {
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('preto');
  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */
  readonly cor = input('');
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(110);

  protected readonly etapa = signal<Etapa>('espreitar');
  protected readonly pose = signal<PosePerfil>('agachado');
  private timer?: ReturnType<typeof setTimeout>;

  /** Duração (ms) e pose de cada etapa. */
  private readonly roteiro: Record<Etapa, { ms: number; pose: PosePerfil; proxima: Etapa }> = {
    espreitar: { ms: 1500, pose: 'agachado', proxima: 'rebolar' },
    rebolar: { ms: 1200, pose: 'agachado', proxima: 'bote' },
    bote: { ms: 1300, pose: 'saltando', proxima: 'voltar' },
    voltar: { ms: 900, pose: 'em-pe', proxima: 'espreitar' },
  };

  constructor() {
    this.irPara('espreitar');
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  private irPara(etapa: Etapa): void {
    const passo = this.roteiro[etapa];
    this.etapa.set(etapa);
    this.pose.set(passo.pose);
    // No meio do bote ele estica o corpo e, ao aterrissar, fica em pé
    if (etapa === 'bote') setTimeout(() => this.pose.set('em-pe'), 620);
    this.timer = setTimeout(() => this.irPara(passo.proxima), passo.ms);
  }
}
