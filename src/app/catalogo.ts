/**
 * 📚 CATÁLOGO DE EXEMPLOS
 *
 * Cada item aqui vira uma caixinha na página. Para criar um exemplo novo:
 *  1. crie o componente em `src/app/gatinhos/meu-gato.ts`
 *     (documente cada `input()` com um comentário `/** ... *\/`);
 *  2. adicione um item nesta lista apontando para ele.
 * A tabela de parâmetros e o código exibido são gerados sozinhos.
 */
import { Exemplo } from './vitrine/tipos';
import { GatoFrente } from './compartilhado/gato-frente';
import { GatoPerfil } from './compartilhado/gato-perfil';
import { GatoCorrendo } from './gatinhos/gato-correndo';
import { CorridaGatinhos } from './gatinhos/corrida-gatinhos';
import { GatoNovelo } from './gatinhos/gato-novelo';
import { GatoContorno } from './gatinhos/gato-contorno';
import { GatoPerseguindoRabo } from './gatinhos/gato-perseguindo-rabo';
import { GatoPendurado } from './gatinhos/gato-pendurado';
import { GatoNoFio } from './gatinhos/gato-no-fio';
import { VaralGatinhos } from './gatinhos/varal-gatinhos';
import { GatoSegueMouse } from './gatinhos/gato-segue-mouse';
import { OlhosSeguemMouse } from './gatinhos/olhos-seguem-mouse';
import { GatoMousePagina } from './gatinhos/gato-mouse-pagina';
import { GatoFogeMouse } from './gatinhos/gato-foge-mouse';
import { GatoLaser } from './gatinhos/gato-laser';
import { GatoCursorTexto } from './gatinhos/gato-cursor-texto';
import { GatoSetas } from './gatinhos/gato-setas';
import { PegadasDigitando } from './gatinhos/pegadas-digitando';
import { GatoEspiaoBotao } from './gatinhos/gato-espiao-botao';
import { GatosPulamBotao } from './gatinhos/gatos-pulam-botao';
import { PatinhaBateBotao } from './gatinhos/patinha-bate-botao';
import { GatoBateBotoes } from './gatinhos/gato-bate-botoes';
import { GatoAmassando } from './gatinhos/gato-amassando';
import { GatoAcenando } from './gatinhos/gato-acenando';
import { GatoPulando } from './gatinhos/gato-pulando';
import { GatoDormindo } from './gatinhos/gato-dormindo';
import { GatoCaixaPapelao } from './gatinhos/gato-caixa-papelao';
import { ChuvaGatinhos } from './gatinhos/chuva-gatinhos';

export const EXEMPLOS: Exemplo[] = [
  // ───────────── Correndo ─────────────
  {
    id: 'gato-correndo',
    titulo: 'Gatinho correndo',
    categoria: 'Correndo',
    descricao: 'Atravessa a caixa de um lado ao outro sem parar. A travessia é 100% CSS (@keyframes) e as patinhas aceleram junto com a velocidade.',
    componente: GatoCorrendo,
    arquivo: 'gato-correndo.ts',
    uso: `<app-gato-correndo cor="#f4a261" [velocidade]="4" />\n<app-gato-correndo cor="#4a4453" direcao="esquerda" [tamanho]="60" />`,
    demos: [{}, { cor: '#4a4453', direcao: 'esquerda', tamanho: 60, velocidade: 2.5 }],
    empilhar: true,
  },
  {
    id: 'corrida-gatinhos',
    titulo: 'Corrida de gatinhos',
    categoria: 'Correndo',
    descricao: 'Vários gatinhos, cada um na sua raia e com velocidade sorteada. Clique em ↻ para uma nova corrida!',
    componente: CorridaGatinhos,
    arquivo: 'corrida-gatinhos.ts',
    uso: `<app-corrida-gatinhos [quantidade]="4" [tempoMin]="2" [tempoMax]="5" />`,
    demos: [{ quantidade: 4 }],
  },
  {
    id: 'gato-novelo',
    titulo: 'Correndo atrás do novelo',
    categoria: 'Correndo',
    descricao: 'Um novelo de lã rola pela caixa e o gatinho vai logo atrás. Os dois usam a mesma animação; o gato só começa um pouco depois.',
    componente: GatoNovelo,
    arquivo: 'gato-novelo.ts',
    uso: `<app-gato-novelo corNovelo="#e5738f" [duracao]="4" />`,
  },
  {
    id: 'gato-contorno',
    titulo: 'Correndo em volta da caixa',
    categoria: 'Correndo',
    descricao: 'O gatinho dá a volta pelas quatro bordas: chão, parede, teto (de ponta-cabeça!) e a outra parede.',
    componente: GatoContorno,
    arquivo: 'gato-contorno.ts',
    uso: `<app-gato-contorno [velocidade]="180" [tamanho]="50" />`,
  },
  {
    id: 'gato-contorno-pagina',
    titulo: 'Correndo em volta da PÁGINA',
    categoria: 'Correndo',
    descricao: 'O mesmo componente do exemplo anterior com [pagina]="true": agora o gato corre pelas bordas da janela do navegador.',
    componente: GatoContorno,
    arquivo: 'gato-contorno.ts',
    uso: `<app-gato-contorno [pagina]="true" [velocidade]="320" cor="#2a9d8f" />`,
    demos: [{ pagina: true, velocidade: 320, cor: '#2a9d8f' }],
    alternavel: true,
    altura: 140,
  },
  {
    id: 'gato-perseguindo-rabo',
    titulo: 'Perseguindo o próprio rabo',
    categoria: 'Correndo',
    descricao: 'Correndo em círculos! Um elemento invisível gira 360° e leva o gato junto, sempre de frente para o movimento.',
    componente: GatoPerseguindoRabo,
    arquivo: 'gato-perseguindo-rabo.ts',
    uso: `<app-gato-perseguindo-rabo [raio]="30" [duracao]="1.4" />`,
  },

  // ───────────── Pendurados ─────────────
  {
    id: 'gato-pendurado',
    titulo: 'Gatinho pendurado',
    categoria: 'Pendurados',
    descricao: 'Pendurado numa barra, balançando como pêndulo. O segredo é o transform-origin no topo.',
    componente: GatoPendurado,
    arquivo: 'gato-pendurado.ts',
    uso: `<app-gato-pendurado [amplitude]="12" [duracao]="1.2" />`,
    demos: [{}, { cor: '#f4a261', amplitude: 25, duracao: 0.8, tamanho: 64 }],
  },
  {
    id: 'gato-no-fio',
    titulo: 'Gatinho ioiô',
    categoria: 'Pendurados',
    descricao: 'Desce e sobe preso por um fio. Passe o mouse em cima para ele parar no lugar.',
    componente: GatoNoFio,
    arquivo: 'gato-no-fio.ts',
    uso: `<app-gato-no-fio [profundidade]="90" [duracao]="1.6" />`,
    demos: [{}, { cor: '#f3e9dc', profundidade: 40, duracao: 0.9 }, { cor: '#d4a373', profundidade: 120, duracao: 2.2 }],
  },
  {
    id: 'varal-gatinhos',
    titulo: 'Varal de gatinhos',
    categoria: 'Pendurados',
    descricao: 'Vários gatinhos presos no varal balançando em onda: cada um começa o balanço um pouquinho depois do vizinho.',
    componente: VaralGatinhos,
    arquivo: 'varal-gatinhos.ts',
    uso: `<app-varal-gatinhos [quantidade]="5" [defasagem]="0.2" />`,
    altura: 150,
  },

  // ───────────── Mouse ─────────────
  {
    id: 'gato-segue-mouse',
    titulo: 'Segue o mouse',
    categoria: 'Mouse',
    descricao: 'Mexa o mouse dentro da caixa: o gatinho vai atrás com movimento suave (interpolação linear a cada quadro).',
    componente: GatoSegueMouse,
    arquivo: 'gato-segue-mouse.ts',
    uso: `<app-gato-segue-mouse [suavidade]="0.06" />`,
  },
  {
    id: 'olhos-seguem-mouse',
    titulo: 'Olhinhos que seguem o mouse',
    categoria: 'Mouse',
    descricao: 'As pupilas acompanham o ponteiro em qualquer lugar da página. Experimente mexer o mouse longe daqui!',
    componente: OlhosSeguemMouse,
    arquivo: 'olhos-seguem-mouse.ts',
    uso: `<app-olhos-seguem-mouse cor="#f4a261" />`,
    demos: [{}, { cor: '#9aa5b1', listras: true, tamanho: 70 }, { cor: '#4a4453', tamanho: 50 }],
  },
  {
    id: 'gato-mouse-pagina',
    titulo: 'Persegue o mouse pela página',
    categoria: 'Mouse',
    descricao: 'Solte o gatinho e ele vai perseguir o mouse pela página inteira, parando um pouco antes de alcançá-lo.',
    componente: GatoMousePagina,
    arquivo: 'gato-mouse-pagina.ts',
    uso: `<app-gato-mouse-pagina [distancia]="50" [velocidadeMax]="420" />`,
    alternavel: true,
    altura: 140,
  },
  {
    id: 'gato-foge-mouse',
    titulo: 'Gatinho tímido (foge do mouse)',
    categoria: 'Mouse',
    descricao: 'Chegue perto com o mouse e ele foge! Quanto mais perto, mais rápido. Se ficar encurralado, pula para o outro lado.',
    componente: GatoFogeMouse,
    arquivo: 'gato-foge-mouse.ts',
    uso: `<app-gato-foge-mouse [raioMedo]="110" [velocidade]="320" />`,
  },
  {
    id: 'gato-laser',
    titulo: 'Caçando o laser',
    categoria: 'Mouse',
    descricao: 'O pontinho vermelho pula sozinho de tempos em tempos (ou para onde você clicar) e o gatinho corre atrás.',
    componente: GatoLaser,
    arquivo: 'gato-laser.ts',
    uso: `<app-gato-laser [velocidade]="220" [intervaloLaser]="1500" />`,
  },

  // ───────────── Teclado ─────────────
  {
    id: 'gato-cursor-texto',
    titulo: 'Segue o cursor do teclado',
    categoria: 'Teclado',
    descricao: 'Digite ou mova o cursor com as setas: o gatinho caminha por cima do texto até a posição do cursor (caret).',
    componente: GatoCursorTexto,
    arquivo: 'gato-cursor-texto.ts',
    uso: `<app-gato-cursor-texto textoInicial="Escreva algo aqui..." />`,
  },
  {
    id: 'gato-setas',
    titulo: 'Controlado pelas setas',
    categoria: 'Teclado',
    descricao: 'Clique na caixa e use as setas (ou W A S D) para passear com o gatinho.',
    componente: GatoSetas,
    arquivo: 'gato-setas.ts',
    uso: `<app-gato-setas [passo]="18" />`,
  },
  {
    id: 'pegadas-digitando',
    titulo: 'Pegadas ao digitar',
    categoria: 'Teclado',
    descricao: 'Cada tecla pressionada deixa uma pegadinha de gato que aparece e some devagar.',
    componente: PegadasDigitando,
    arquivo: 'pegadas-digitando.ts',
    uso: `<app-pegadas-digitando cor="#e76f51" [duracao]="2" />`,
  },

  // ───────────── Botões ─────────────
  {
    id: 'gato-espiao-botao',
    titulo: 'Gatinho espião nos botões',
    categoria: 'Botões',
    descricao: 'Passe o mouse (ou navegue com Tab) nos botões: um gato aparece espiando por cima ou pelos lados.',
    componente: GatoEspiaoBotao,
    arquivo: 'gato-espiao-botao.ts',
    uso: `<app-gato-espiao-botao lado="cima" texto="Salvar" />\n<app-gato-espiao-botao lado="esquerda" cor="#f4a261" texto="Enviar" />`,
    demos: [
      { lado: 'esquerda', cor: '#f4a261', texto: 'Enviar' },
      { lado: 'cima', texto: 'Salvar' },
      { lado: 'direita', cor: '#9aa5b1', texto: 'Cancelar' },
    ],
    empilhar: true,
    altura: 270,
  },
  {
    id: 'gatos-pulam-botao',
    titulo: 'Gatinhos saltam do botão',
    categoria: 'Botões',
    descricao: 'Cada clique solta uma explosão de gatinhos pulando em arco, como confete.',
    componente: GatosPulamBotao,
    arquivo: 'gatos-pulam-botao.ts',
    uso: `<app-gatos-pulam-botao texto="Clique!" [quantidade]="6" />`,
  },
  {
    id: 'patinha-bate-botao',
    titulo: 'Patinha que dá tapinha no botão',
    categoria: 'Botões',
    descricao: 'Uma patinha sai da borda e dá um tapa no botão, que treme. Pata e botão usam a mesma duração para ficarem sincronizados.',
    componente: PatinhaBateBotao,
    arquivo: 'patinha-bate-botao.ts',
    uso: `<app-patinha-bate-botao texto="Não aperte!" [intervalo]="2.4" />`,
  },
  {
    id: 'gato-bate-botoes',
    titulo: 'Batendo em botões aleatórios',
    categoria: 'Botões',
    descricao: 'Um gatinho atrapalhado corre até um botão sorteado, dá uma cabeçada (o botão treme) e parte para o próximo. Clique num botão para chamá-lo!',
    componente: GatoBateBotoes,
    arquivo: 'gato-bate-botoes.ts',
    uso: `<app-gato-bate-botoes [rotulos]="['Miau', 'Ração', 'Soneca']" [velocidade]="260" />`,
    altura: 250,
  },
  {
    id: 'gato-caixa-papelao',
    titulo: 'Gatinho na caixa de papelão',
    categoria: 'Botões',
    descricao: 'Passe o mouse para ele espiar; clique para ele pular para fora e dar tchau.',
    componente: GatoCaixaPapelao,
    arquivo: 'gato-caixa-papelao.ts',
    uso: `<app-gato-caixa-papelao etiqueta="FRÁGIL • MIAU" />`,
  },

  // ───────────── Patinhas ─────────────
  {
    id: 'gato-amassando',
    titulo: 'Amassando pãozinho',
    categoria: 'Patinhas',
    descricao: 'As patinhas da frente sobem e descem alternadas, amassando a almofada.',
    componente: GatoAmassando,
    arquivo: 'gato-amassando.ts',
    uso: `<app-gato-amassando [velocidade]="1" />`,
    demos: [{}, { cor: '#4a4453', velocidade: 2, tamanho: 70 }],
  },
  {
    id: 'gato-acenando',
    titulo: 'Gatinho acenando',
    categoria: 'Patinhas',
    descricao: 'Dá tchauzinho com a patinha e um balão de fala.',
    componente: GatoAcenando,
    arquivo: 'gato-acenando.ts',
    uso: `<app-gato-acenando mensagem="Oiê!" />`,
  },

  // ───────────── Diversão ─────────────
  {
    id: 'gato-pulando',
    titulo: 'Gatinho saltitante',
    categoria: 'Diversão',
    descricao: 'Pula sem parar com efeito de massinha: achata no chão e estica no ar. A sombra diminui no alto.',
    componente: GatoPulando,
    arquivo: 'gato-pulando.ts',
    uso: `<app-gato-pulando [altura]="60" [duracao]="1" />`,
    demos: [{}, { cor: '#f4a261', altura: 100, duracao: 0.7, tamanho: 48 }],
  },
  {
    id: 'gato-dormindo',
    titulo: 'Soneca',
    categoria: 'Diversão',
    descricao: 'Olhinhos fechados, barriguinha respirando e letrinhas Z subindo.',
    componente: GatoDormindo,
    arquivo: 'gato-dormindo.ts',
    uso: `<app-gato-dormindo [quantidadeZ]="3" />`,
  },
  {
    id: 'chuva-gatinhos',
    titulo: 'Chuva de gatinhos',
    categoria: 'Diversão',
    descricao: 'Está chovendo gatinhos! Posição, tamanho, cor e velocidade são sorteados para cada um.',
    componente: ChuvaGatinhos,
    arquivo: 'chuva-gatinhos.ts',
    uso: `<app-chuva-gatinhos [quantidade]="12" />`,
  },

  // ───────────── Base ─────────────
  {
    id: 'base-gato-frente',
    titulo: 'Base: gatinho de frente',
    categoria: 'Base',
    descricao: 'O desenho SVG usado em vários exemplos. Mostra as poses: sentado, pendurado, acenando, amassando e dormindo.',
    componente: GatoFrente,
    arquivo: 'gato-frente.ts',
    uso: `<app-gato-frente cor="#9aa5b1" bracos="aceno" [listras]="true" />`,
    demos: [
      { tamanho: 60 },
      { tamanho: 60, cor: '#9aa5b1', bracos: 'cima', listras: true },
      { tamanho: 60, cor: '#f3e9dc', bracos: 'aceno' },
      { tamanho: 60, cor: '#4a4453', amassar: true },
      { tamanho: 60, cor: '#d4a373', dormindo: true },
    ],
  },
  {
    id: 'base-gato-perfil',
    titulo: 'Base: gatinho de perfil',
    categoria: 'Base',
    descricao: 'O desenho SVG de lado usado por todos os gatos que correm. Ele só mexe as patinhas; quem o move é o componente pai.',
    componente: GatoPerfil,
    arquivo: 'gato-perfil.ts',
    uso: `<app-gato-perfil cor="#f4a261" [correndo]="true" [velocidade]="1.5" />`,
    demos: [
      { tamanho: 90 },
      { tamanho: 90, cor: '#9aa5b1', correndo: true, listras: true },
      { tamanho: 90, cor: '#4a4453', correndo: true, velocidade: 2.5 },
    ],
  },
];
