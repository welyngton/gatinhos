/**
 * 📚 CATÁLOGO DE EXEMPLOS
 *
 * Cada item aqui vira uma caixinha na página. Para criar um exemplo novo:
 *  1. crie o componente em `src/app/gatinhos/meu-gato.ts`
 *     (documente cada `input()` com um comentário `/** ... *\/`);
 *  2. adicione um item nesta lista apontando para ele.
 * A tabela de parâmetros, o seletor de pelagem e o código exibido são gerados sozinhos.
 */
import { Exemplo } from './vitrine/tipos';
import { GatoFrente } from './compartilhado/gato-frente';
import { GatoPerfil } from './compartilhado/gato-perfil';
import { GatoCorrendo } from './gatinhos/gato-correndo';
import { CorridaGatinhos } from './gatinhos/corrida-gatinhos';
import { FilaGatinhos } from './gatinhos/fila-gatinhos';
import { GatoNovelo } from './gatinhos/gato-novelo';
import { GatoContorno } from './gatinhos/gato-contorno';
import { GatoPerseguindoRabo } from './gatinhos/gato-perseguindo-rabo';
import { GatoPulandoMuro } from './gatinhos/gato-pulando-muro';
import { GatoCacando } from './gatinhos/gato-cacando';
import { GatoEspreguicando } from './gatinhos/gato-espreguicando';
import { PegadasAndando } from './gatinhos/pegadas-andando';
import { GatoPendurado } from './gatinhos/gato-pendurado';
import { GatoNoFio } from './gatinhos/gato-no-fio';
import { VaralGatinhos } from './gatinhos/varal-gatinhos';
import { GatoSegueMouse } from './gatinhos/gato-segue-mouse';
import { OlhosSeguemMouse } from './gatinhos/olhos-seguem-mouse';
import { GatoMousePagina } from './gatinhos/gato-mouse-pagina';
import { GatoFogeMouse } from './gatinhos/gato-foge-mouse';
import { GatoLaser } from './gatinhos/gato-laser';
import { GatoBorboleta } from './gatinhos/gato-borboleta';
import { GatoCursorTexto } from './gatinhos/gato-cursor-texto';
import { GatoSetas } from './gatinhos/gato-setas';
import { PegadasDigitando } from './gatinhos/pegadas-digitando';
import { GatoEspiaoBotao } from './gatinhos/gato-espiao-botao';
import { GatosPulamBotao } from './gatinhos/gatos-pulam-botao';
import { PatinhaBateBotao } from './gatinhos/patinha-bate-botao';
import { GatoBateBotoes } from './gatinhos/gato-bate-botoes';
import { GatoCaixaPapelao } from './gatinhos/gato-caixa-papelao';
import { GatoAmassando } from './gatinhos/gato-amassando';
import { GatoAcenando } from './gatinhos/gato-acenando';
import { GatoLambendo } from './gatinhos/gato-lambendo';
import { GatoDerrubandoCopo } from './gatinhos/gato-derrubando-copo';
import { GatoPulando } from './gatinhos/gato-pulando';
import { GatoDormindo } from './gatinhos/gato-dormindo';
import { GatoEnrolado } from './gatinhos/gato-enrolado';
import { GatoBocejando } from './gatinhos/gato-bocejando';
import { GatoEspiandoBorda } from './gatinhos/gato-espiando-borda';
import { RaboAtrasSofa } from './gatinhos/rabo-atras-sofa';
import { OlhosNoEscuro } from './gatinhos/olhos-no-escuro';
import { GatoTelhadoLua } from './gatinhos/gato-telhado-lua';
import { ChuvaGatinhos } from './gatinhos/chuva-gatinhos';

export const EXEMPLOS: Exemplo[] = [
  // ───────────── Andando ─────────────
  {
    id: 'gato-andando',
    titulo: 'Gatinho andando',
    categoria: 'Andando',
    descricao: 'Um passeio calmo de verdade: as patas se alternam na sequência de um gato real (traseira, dianteira do mesmo lado, depois o outro lado), com joelhos que dobram, corpo que balança e rabo ondulando.',
    componente: GatoCorrendo,
    arquivo: 'gato-correndo.ts',
    uso: `<app-gato-correndo pelagem="frajola" [velocidade]="95" />\n<app-gato-correndo pelagem="rajado" direcao="esquerda" [tamanho]="80" />`,
    demos: [{ pelagem: 'frajola', velocidade: 95 }, { pelagem: 'rajado', direcao: 'esquerda', tamanho: 80, velocidade: 70 }],
    empilhar: true,
    altura: 260,
  },
  {
    id: 'gato-trotando',
    titulo: 'Gatinho apressado (trote)',
    categoria: 'Andando',
    descricao: 'Com marcha="trote" as patas andam em pares na diagonal e as passadas ficam mais longas, como um gato com pressa (ou ouvindo o pacote de ração).',
    componente: GatoCorrendo,
    arquivo: 'gato-correndo.ts',
    uso: `<app-gato-correndo pelagem="laranja" marcha="trote" [velocidade]="130" />`,
    demos: [{ pelagem: 'laranja', marcha: 'trote', velocidade: 130 }],
  },
  {
    id: 'gato-galopando',
    titulo: 'Correndo de verdade (galope)',
    categoria: 'Andando',
    descricao: 'Na corrida o gato galopa: as patas de trás pousam quase juntas, depois as da frente, e há um instante no ar. A coluna encolhe (patas de trás passam à frente) e estica (as da frente se lançam).',
    componente: GatoCorrendo,
    arquivo: 'gato-correndo.ts',
    uso: `<app-gato-correndo pelagem="preto" marcha="galope" [velocidade]="280" />`,
    demos: [{ pelagem: 'preto', marcha: 'galope', velocidade: 280 }, { pelagem: 'laranja', marcha: 'galope', velocidade: 230, tamanho: 80 }],
    empilhar: true,
    altura: 260,
  },
  {
    id: 'fila-gatinhos',
    titulo: 'Mamãe e filhotes',
    categoria: 'Andando',
    descricao: 'A mamãe passeia na frente e os filhotes seguem em fila. Os pequenos dão passinhos mais rápidos para acompanhar (pernas curtas!).',
    componente: FilaGatinhos,
    arquivo: 'fila-gatinhos.ts',
    uso: `<app-fila-gatinhos pelagemMae="rajado" [filhotes]="3" [velocidade]="45" />`,
  },
  {
    id: 'corrida-gatinhos',
    titulo: 'Corrida das pelagens',
    categoria: 'Andando',
    descricao: 'Pretinho, branquinho, frajola, rajado e laranjinha trotando cada um na sua raia, com velocidade sorteada. Clique em ↻ para uma nova corrida!',
    componente: CorridaGatinhos,
    arquivo: 'corrida-gatinhos.ts',
    uso: `<app-corrida-gatinhos [quantidade]="5" [velocidadeMin]="60" [velocidadeMax]="140" />`,
    altura: 280,
  },
  {
    id: 'gato-novelo',
    titulo: 'Atrás do novelo',
    categoria: 'Andando',
    descricao: 'O novelo rola e o gatinho vai trotando logo atrás. Os dois usam a mesma animação; o gato só começa um pouco depois.',
    componente: GatoNovelo,
    arquivo: 'gato-novelo.ts',
    uso: `<app-gato-novelo pelagem="rajado" corNovelo="#e879f9" />`,
  },
  {
    id: 'gato-pulando-muro',
    titulo: 'Pulando o muro',
    categoria: 'Andando',
    descricao: 'Anda até o muro, agacha (antecipação), dá impulso com as patas de trás, voa esticado, pousa primeiro com as da frente e amortece. Só se move para a frente durante o voo.',
    componente: GatoPulandoMuro,
    arquivo: 'gato-pulando-muro.ts',
    uso: `<app-gato-pulando-muro pelagem="branco" [alturaPulo]="80" />`,
  },
  {
    id: 'gato-cacando',
    titulo: 'Hora da caçada',
    categoria: 'Andando',
    descricao: 'Barriga no chão, espreita, rebola o bumbum… e dá o bote no ratinho! Depois vira, volta andando e recomeça.',
    componente: GatoCacando,
    arquivo: 'gato-cacando.ts',
    uso: `<app-gato-cacando pelagem="preto" />`,
  },
  {
    id: 'gato-contorno',
    titulo: 'Correndo em volta da caixa',
    categoria: 'Andando',
    descricao: 'Dá a volta pelas quatro bordas: chão, parede, teto (de ponta-cabeça!) e a outra parede.',
    componente: GatoContorno,
    arquivo: 'gato-contorno.ts',
    uso: `<app-gato-contorno pelagem="laranja" [velocidade]="150" />`,
  },
  {
    id: 'gato-contorno-pagina',
    titulo: 'Correndo em volta da PÁGINA',
    categoria: 'Andando',
    descricao: 'O mesmo componente com [pagina]="true": agora o gato corre pelas bordas da janela do navegador.',
    componente: GatoContorno,
    arquivo: 'gato-contorno.ts',
    uso: `<app-gato-contorno [pagina]="true" pelagem="branco" [velocidade]="260" [tamanho]="70" />`,
    demos: [{ pagina: true, velocidade: 260, pelagem: 'branco', tamanho: 70 }],
    alternavel: true,
    altura: 140,
  },
  {
    id: 'gato-perseguindo-rabo',
    titulo: 'Perseguindo o próprio rabo',
    categoria: 'Andando',
    descricao: 'Correndo em círculos! Um elemento invisível gira 360° e leva o gato junto, sempre de frente para o movimento.',
    componente: GatoPerseguindoRabo,
    arquivo: 'gato-perseguindo-rabo.ts',
    uso: `<app-gato-perseguindo-rabo pelagem="rajado" [raio]="30" />`,
  },
  {
    id: 'pegadas-andando',
    titulo: 'Trilha de pegadas',
    categoria: 'Andando',
    descricao: 'Um gato invisível atravessa a caixa: as pegadas aparecem uma a uma, alternando os lados, como na neve.',
    componente: PegadasAndando,
    arquivo: 'pegadas-andando.ts',
    uso: `<app-pegadas-andando cor="#7c3aed" [quantidade]="14" />`,
    altura: 160,
  },

  // ───────────── Pendurados ─────────────
  {
    id: 'gato-pendurado',
    titulo: 'Gatinho pendurado',
    categoria: 'Pendurados',
    descricao: 'Pendurado numa barra, balançando como pêndulo. O segredo é o transform-origin no topo.',
    componente: GatoPendurado,
    arquivo: 'gato-pendurado.ts',
    uso: `<app-gato-pendurado pelagem="rajado" [amplitude]="12" />`,
    demos: [{ pelagem: 'rajado' }, { pelagem: 'laranja', amplitude: 25, duracao: 0.8, tamanho: 64 }],
  },
  {
    id: 'gato-no-fio',
    titulo: 'Gatinho ioiô',
    categoria: 'Pendurados',
    descricao: 'Desce e sobe preso por um fio. Passe o mouse em cima para ele parar no lugar.',
    componente: GatoNoFio,
    arquivo: 'gato-no-fio.ts',
    uso: `<app-gato-no-fio pelagem="preto" [profundidade]="90" />`,
    demos: [{ pelagem: 'preto' }, { pelagem: 'branco', profundidade: 40, duracao: 0.9 }, { pelagem: 'frajola', profundidade: 120, duracao: 2.2 }],
  },
  {
    id: 'varal-gatinhos',
    titulo: 'Varal de gatinhos',
    categoria: 'Pendurados',
    descricao: 'Um de cada pelagem pendurado no varal, balançando em onda: cada um começa um pouquinho depois do vizinho.',
    componente: VaralGatinhos,
    arquivo: 'varal-gatinhos.ts',
    uso: `<app-varal-gatinhos [quantidade]="5" [defasagem]="0.2" />`,
    altura: 160,
  },

  // ───────────── Mouse ─────────────
  {
    id: 'gato-segue-mouse',
    titulo: 'Segue o mouse',
    categoria: 'Mouse',
    descricao: 'Mexa o mouse dentro da caixa: o gatinho vai atrás. Devagar ele anda; se você correr, ele trota!',
    componente: GatoSegueMouse,
    arquivo: 'gato-segue-mouse.ts',
    uso: `<app-gato-segue-mouse pelagem="laranja" [suavidade]="0.05" />`,
  },
  {
    id: 'olhos-seguem-mouse',
    titulo: 'Olhinhos que seguem o mouse',
    categoria: 'Mouse',
    descricao: 'As pupilas acompanham o ponteiro em qualquer lugar da página. Mexa o mouse longe daqui!',
    componente: OlhosSeguemMouse,
    arquivo: 'olhos-seguem-mouse.ts',
    uso: `<app-olhos-seguem-mouse pelagem="preto" />`,
    demos: [{ pelagem: 'preto', tamanho: 70 }, { pelagem: 'branco', tamanho: 70 }, { pelagem: 'frajola', tamanho: 70 }],
  },
  {
    id: 'gato-mouse-pagina',
    titulo: 'Persegue o mouse pela página',
    categoria: 'Mouse',
    descricao: 'Solte o gatinho e ele vai perseguir o mouse pela página inteira, parando um pouco antes de alcançá-lo.',
    componente: GatoMousePagina,
    arquivo: 'gato-mouse-pagina.ts',
    uso: `<app-gato-mouse-pagina pelagem="branco" [distancia]="50" />`,
    demos: [{ pelagem: 'branco' }],
    alternavel: true,
    altura: 140,
  },
  {
    id: 'gato-foge-mouse',
    titulo: 'Gatinho tímido',
    categoria: 'Mouse',
    descricao: 'Chegue perto com o mouse e ele foge! Quanto mais perto, mais rápido. Encurralado, pula para o outro lado.',
    componente: GatoFogeMouse,
    arquivo: 'gato-foge-mouse.ts',
    uso: `<app-gato-foge-mouse pelagem="preto" [raioMedo]="110" />`,
  },
  {
    id: 'gato-laser',
    titulo: 'Caçando o laser',
    categoria: 'Mouse',
    descricao: 'O pontinho vermelho pula sozinho (ou para onde você clicar) e o gatinho trota atrás.',
    componente: GatoLaser,
    arquivo: 'gato-laser.ts',
    uso: `<app-gato-laser pelagem="branco" [velocidade]="200" />`,
  },
  {
    id: 'gato-borboleta',
    titulo: 'Hipnotizado pela borboleta',
    categoria: 'Mouse',
    descricao: 'A borboleta voa em "oito" e o gato, de pupilas bem abertas (modo caçador), não tira os olhos dela.',
    componente: GatoBorboleta,
    arquivo: 'gato-borboleta.ts',
    uso: `<app-gato-borboleta pelagem="branco" [velocidade]="1" />`,
  },

  // ───────────── Teclado ─────────────
  {
    id: 'gato-cursor-texto',
    titulo: 'Segue o cursor do teclado',
    categoria: 'Teclado',
    descricao: 'Digite ou mova o cursor com as setas: o gatinho caminha por cima do texto até a posição do cursor.',
    componente: GatoCursorTexto,
    arquivo: 'gato-cursor-texto.ts',
    uso: `<app-gato-cursor-texto pelagem="rajado" textoInicial="Escreva algo aqui..." />`,
  },
  {
    id: 'gato-setas',
    titulo: 'Controlado pelas setas',
    categoria: 'Teclado',
    descricao: 'Clique na caixa e use as setas (ou W A S D) para passear com o gatinho.',
    componente: GatoSetas,
    arquivo: 'gato-setas.ts',
    uso: `<app-gato-setas pelagem="frajola" [passo]="18" />`,
  },
  {
    id: 'pegadas-digitando',
    titulo: 'Pegadas ao digitar',
    categoria: 'Teclado',
    descricao: 'Cada tecla pressionada deixa uma pegadinha que aparece e some devagar.',
    componente: PegadasDigitando,
    arquivo: 'pegadas-digitando.ts',
    uso: `<app-pegadas-digitando cor="#7c3aed" [duracao]="2" />`,
    demos: [{ cor: '#7c3aed' }],
  },

  // ───────────── Botões ─────────────
  {
    id: 'gato-espiao-botao',
    titulo: 'Gatinho espião nos botões',
    categoria: 'Botões',
    descricao: 'Passe o mouse (ou navegue com Tab) nos botões: um gato aparece espiando por cima ou pelos lados.',
    componente: GatoEspiaoBotao,
    arquivo: 'gato-espiao-botao.ts',
    uso: `<app-gato-espiao-botao lado="cima" pelagem="preto" texto="Salvar" />`,
    demos: [
      { lado: 'esquerda', pelagem: 'laranja', texto: 'Enviar' },
      { lado: 'cima', pelagem: 'preto', texto: 'Salvar' },
      { lado: 'direita', pelagem: 'rajado', texto: 'Cancelar' },
    ],
    empilhar: true,
    altura: 270,
  },
  {
    id: 'gatos-pulam-botao',
    titulo: 'Gatinhos saltam do botão',
    categoria: 'Botões',
    descricao: 'Cada clique solta uma explosão de gatinhos de todas as pelagens pulando em arco, como confete.',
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
    uso: `<app-patinha-bate-botao pelagem="frajola" texto="Não aperte!" />`,
  },
  {
    id: 'gato-bate-botoes',
    titulo: 'Batendo em botões aleatórios',
    categoria: 'Botões',
    descricao: 'Um gatinho atrapalhado trota até um botão sorteado, dá uma cabeçada (o botão treme) e parte para o próximo. Clique num botão para chamá-lo!',
    componente: GatoBateBotoes,
    arquivo: 'gato-bate-botoes.ts',
    uso: `<app-gato-bate-botoes pelagem="laranja" [rotulos]="['Miau', 'Ração', 'Soneca']" />`,
    altura: 250,
  },
  {
    id: 'gato-caixa-papelao',
    titulo: 'Gatinho na caixa de papelão',
    categoria: 'Botões',
    descricao: 'Passe o mouse para ele espiar; clique para ele pular para fora e dar tchau.',
    componente: GatoCaixaPapelao,
    arquivo: 'gato-caixa-papelao.ts',
    uso: `<app-gato-caixa-papelao pelagem="laranja" etiqueta="FRÁGIL • MIAU" />`,
  },

  // ───────────── Patinhas ─────────────
  {
    id: 'gato-amassando',
    titulo: 'Amassando pãozinho',
    categoria: 'Patinhas',
    descricao: 'As patinhas da frente sobem e descem alternadas, amassando a almofada.',
    componente: GatoAmassando,
    arquivo: 'gato-amassando.ts',
    uso: `<app-gato-amassando pelagem="rajado" [velocidade]="1" />`,
    demos: [{ pelagem: 'rajado' }, { pelagem: 'preto', velocidade: 2, tamanho: 70 }],
  },
  {
    id: 'gato-acenando',
    titulo: 'Gatinho acenando',
    categoria: 'Patinhas',
    descricao: 'Dá tchauzinho com a patinha e um balão de fala.',
    componente: GatoAcenando,
    arquivo: 'gato-acenando.ts',
    uso: `<app-gato-acenando pelagem="branco" mensagem="Oiê!" />`,
  },
  {
    id: 'gato-lambendo',
    titulo: 'Hora do banho',
    categoria: 'Patinhas',
    descricao: 'Lambe a patinha sem parar (com linguinha e tudo) enquanto as orelhas dão umas mexidinhas.',
    componente: GatoLambendo,
    arquivo: 'gato-lambendo.ts',
    uso: `<app-gato-lambendo pelagem="frajola" />`,
    demos: [{ pelagem: 'frajola' }, { pelagem: 'laranja', velocidade: 1.5 }],
  },
  {
    id: 'gato-derrubando-copo',
    titulo: 'Derrubando o copo',
    categoria: 'Patinhas',
    descricao: 'A patinha empurra o copo devagarinho até a beirada da mesa… e ele cai. Clássico.',
    componente: GatoDerrubandoCopo,
    arquivo: 'gato-derrubando-copo.ts',
    uso: `<app-gato-derrubando-copo pelagem="laranja" [duracao]="4" />`,
  },
  {
    id: 'gato-espreguicando',
    titulo: 'Espreguiçando',
    categoria: 'Patinhas',
    descricao: 'Abaixa a frente, estica bem as patas dianteiras e depois volta. Ahhh!',
    componente: GatoEspreguicando,
    arquivo: 'gato-espreguicando.ts',
    uso: `<app-gato-espreguicando pelagem="laranja" />`,
  },

  // ───────────── Fofuras ─────────────
  {
    id: 'gato-bocejando',
    titulo: 'Bocejando',
    categoria: 'Fofuras',
    descricao: 'Com soninho: boceja de tempos em tempos e mexe as orelhinhas.',
    componente: GatoBocejando,
    arquivo: 'gato-bocejando.ts',
    uso: `<app-gato-bocejando pelagem="laranja" />`,
    demos: [{ pelagem: 'laranja' }, { pelagem: 'branco' }],
  },
  {
    id: 'gato-enrolado',
    titulo: 'Enroladinho',
    categoria: 'Fofuras',
    descricao: 'Dormindo enrolado como um pãozinho: a barriga respira e a pontinha do rabo mexe.',
    componente: GatoEnrolado,
    arquivo: 'gato-enrolado.ts',
    uso: `<app-gato-enrolado pelagem="laranja" [tamanho]="150" />`,
    demos: [{ pelagem: 'laranja', tamanho: 130 }, { pelagem: 'frajola', tamanho: 130 }],
  },
  {
    id: 'gato-dormindo',
    titulo: 'Soneca sentado',
    categoria: 'Fofuras',
    descricao: 'Olhinhos fechados, barriguinha respirando e letrinhas Z subindo.',
    componente: GatoDormindo,
    arquivo: 'gato-dormindo.ts',
    uso: `<app-gato-dormindo pelagem="preto" />`,
  },
  {
    id: 'gato-espiando-borda',
    titulo: 'Espiando pela borda',
    categoria: 'Fofuras',
    descricao: 'A cabecinha sobe pela borda de baixo, olha para os lados e se esconde de novo. Ótimo para rodapés!',
    componente: GatoEspiandoBorda,
    arquivo: 'gato-espiando-borda.ts',
    uso: `<app-gato-espiando-borda pelagem="preto" [duracao]="5" />`,
  },
  {
    id: 'rabo-atras-sofa',
    titulo: 'Escondido atrás do sofá',
    categoria: 'Fofuras',
    descricao: 'Ele acha que está escondido, mas o rabo entrega! Passe o mouse e o rabo fica agitado.',
    componente: RaboAtrasSofa,
    arquivo: 'rabo-atras-sofa.ts',
    uso: `<app-rabo-atras-sofa pelagem="rajado" />`,
  },
  {
    id: 'olhos-no-escuro',
    titulo: 'Olhinhos no escuro',
    categoria: 'Fofuras',
    descricao: 'Pares de olhos brilhando no escuro: aparecem, piscam e somem.',
    componente: OlhosNoEscuro,
    arquivo: 'olhos-no-escuro.ts',
    uso: `<app-olhos-no-escuro [quantidade]="7" />`,
  },
  {
    id: 'gato-telhado-lua',
    titulo: 'Noite de lua no telhado',
    categoria: 'Fofuras',
    descricao: 'Silhueta de gatinho sentado de costas no telhado, olhando a lua. O rabo balança e as estrelas piscam.',
    componente: GatoTelhadoLua,
    arquivo: 'gato-telhado-lua.ts',
    uso: `<app-gato-telhado-lua pelagem="preto" />`,
  },
  {
    id: 'gato-pulando',
    titulo: 'Saltitante',
    categoria: 'Fofuras',
    descricao: 'Pula sem parar com efeito de massinha: achata no chão e estica no ar. A sombra diminui no alto.',
    componente: GatoPulando,
    arquivo: 'gato-pulando.ts',
    uso: `<app-gato-pulando pelagem="rajado" [altura]="60" />`,
    demos: [{ pelagem: 'rajado' }, { pelagem: 'laranja', altura: 100, duracao: 0.7, tamanho: 48 }],
  },
  {
    id: 'chuva-gatinhos',
    titulo: 'Chuva de gatinhos',
    categoria: 'Fofuras',
    descricao: 'Está chovendo gatinhos! Posição, tamanho, pelagem e velocidade são sorteados para cada um.',
    componente: ChuvaGatinhos,
    arquivo: 'chuva-gatinhos.ts',
    uso: `<app-chuva-gatinhos [quantidade]="12" />`,
  },

  // ───────────── Base ─────────────
  {
    id: 'base-gato-perfil',
    titulo: 'Base: gatinho de perfil',
    categoria: 'Base',
    descricao: 'O gato de lado, movido por um esqueleto: pernas de 3 ossos calculadas por cinemática inversa (as patas ficam paradas no chão enquanto apoiam), ombros e quadril que sobem e descem, cabeça estável e coluna que dobra no galope.',
    componente: GatoPerfil,
    arquivo: 'gato-perfil.ts',
    uso: `<app-gato-perfil pelagem="frajola" [andando]="true" />\n<app-gato-perfil pelagem="rajado" marcha="trote" [andando]="true" />\n<app-gato-perfil pelagem="preto" marcha="galope" [andando]="true" />\n<app-gato-perfil pelagem="laranja" [pulo]="0.6" [alturaPulo]="50" />`,
    demos: [
      { tamanho: 130, pelagem: 'frajola', andando: true },
      { tamanho: 130, pelagem: 'rajado', andando: true, marcha: 'trote' },
      { tamanho: 130, pelagem: 'preto', andando: true, marcha: 'galope' },
    ],
    empilhar: true,
    altura: 330,
  },
  {
    id: 'base-gato-frente',
    titulo: 'Base: gatinho de frente',
    categoria: 'Base',
    descricao: 'O desenho SVG sentado usado em vários exemplos: poses (sentado, pendurado, acenando, lambendo), olhar, pupilas, orelhas, bocejo e sono.',
    componente: GatoFrente,
    arquivo: 'gato-frente.ts',
    uso: `<app-gato-frente pelagem="rajado" bracos="aceno" [mexerOrelhas]="true" />`,
    demos: [
      { tamanho: 60, pelagem: 'preto', mexerOrelhas: true },
      { tamanho: 60, pelagem: 'branco', bracos: 'aceno' },
      { tamanho: 60, pelagem: 'frajola', amassar: true },
      { tamanho: 60, pelagem: 'rajado', bocejar: true },
      { tamanho: 60, pelagem: 'laranja', dormindo: true },
    ],
  },
];
