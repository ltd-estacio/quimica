export const SITE = { nome: "Química para Todos", url: "https://quimica.ltdestacio.com.br", ltd: "https://ltdestacio.com.br", repo: "https://github.com/estevam5s/quimica" };
/** nome, endereço, frase */
export const MENU: [string, string, string][] = [
  ["Início", "/", "O projeto em uma página"], ["Aulas", "/aulas", "Quinze aulas curtas, com exemplo resolvido"], ["Experimentos", "/experimentos", "Doze roteiros para casa e escola"], ["Tabela", "/tabela-periodica", "Os 118 elementos e para que servem"], ["Calculadoras", "/calculadoras", "Contas com o caminho escrito"], ["Simulações", "/simulacoes", "Titulação, gases, chama e moléculas"], ["Segurança", "/seguranca", "Antes de abrir qualquer frasco"],
  ["Perguntas", "/perguntas", "Dúvidas sobre química e sobre o site"], ["O projeto", "/projeto", "Quem fez e de onde vêm os dados"], ["Contato", "/contato", "Fale com a gente"],
];
export const PERGUNTAS: { grupo: string; itens: [string, string][] }[] = [
  { grupo: "Química", itens: [
    ["Por que o gelo flutua?", "Ao congelar, as moléculas de água se arrumam em uma rede com espaços vazios. O gelo fica cerca de 9% menos denso que a água líquida, e por isso boia."],
    ["O que é um mol, afinal?", "É uma quantidade, como a dúzia. Um mol são 6,02214076 × 10²³ unidades. Um mol de água pesa 18 gramas."],
    ["Todo ácido queima?", "Não. O vinagre e o limão são ácidos e vão à salada. O que machuca é a combinação de ácido forte, concentração alta e tempo de contato."],
    ["Por que não posso misturar água sanitária com vinagre?", "O ácido faz o hipoclorito da água sanitária soltar gás cloro, que irrita e pode lesar os pulmões. Com amônia, formam-se cloraminas, também tóxicas. Use um produto por vez e enxágue."],
    ["O que quer dizer natural e químico?", "Tudo é feito de substâncias químicas, até a banana. A toxina botulínica é natural e é um dos venenos mais fortes que existem. O que importa é qual substância e quanto."],
    ["Como o sabão tira a gordura?", "Uma ponta da molécula do sabão se dá com a água e a outra com a gordura. Elas cercam a gotinha de gordura e a água leva tudo embora."],
    ["Por que a cebola faz chorar?", "Ao cortar, uma enzima forma um gás com enxofre, que reage com a umidade do olho. Cebola gelada e faca afiada soltam menos gás."],
    ["Quantos elementos existem?", "São 118 reconhecidos. Do urânio para trás, quase todos aparecem na natureza. Os mais pesados foram feitos em laboratório e duram pouco."] ] },
  { grupo: "O site", itens: [
    ["Preciso criar conta?", "Não. Abra o painel e use. Seu progresso fica guardado no navegador do aparelho."],
    ["Quanto custa?", "Nada. É um projeto acadêmico do LTD Estácio."],
    ["Meu progresso passa para o celular?", "Sozinho, não, porque nada vai para servidor. Em Ajustes dá para baixar uma cópia e abrir no outro aparelho."],
    ["As questões são feitas por inteligência artificial?", "Não. Cada tema tem um molde, os números são sorteados e a resposta sai do mesmo motor de cálculo das calculadoras. Por isso a solução confere com a questão."],
    ["Posso usar em sala de aula?", "Pode. As telas funcionam no projetor e o relatório sai em PDF. Só peça para citar a fonte."],
    ["Achei um erro. E agora?", "Mande pelo chat, no canto da tela, com o endereço da página. Correção de conteúdo tem prioridade."] ] },
];
export const REGRAS: { t: string; p: string }[] = [
  { t: "Óculos sempre", p: "Um respingo no olho é o acidente mais comum e o mais fácil de evitar. Óculos de grau não substituem o de proteção." }, { t: "Cabelo preso, sapato fechado", p: "Jaleco de algodão abotoado, calça comprida e nada de lente de contato perto de vapores." }, { t: "Nada de comer ou cheirar", p: "Para sentir um odor, leve o ar com a mão. Nunca aproxime o nariz do frasco." },
  { t: "Leia o rótulo duas vezes", p: "Antes de abrir e antes de despejar. Frasco sem rótulo não se usa: entrega-se ao professor." }, { t: "Ácido na água", p: "O ácido vai devagar sobre a água, mexendo. O contrário ferve e espirra." }, { t: "Um adulto por perto", p: "Fogo, vidro e reagente de escola pedem professor. Em casa, use só os roteiros marcados para casa." },
];
export const SOCORRO: [string, string][] = [["Respingo no olho", "Lave com água corrente por 15 minutos, com a pálpebra aberta. Tire a lente, se usar. Depois, atendimento médico."], ["Produto na pele", "Tire a roupa molhada e lave com muita água por 15 minutos. Não tente neutralizar com outro produto."], ["Engoliu algo", "Não provoque vômito nem dê leite. Ligue e tenha o rótulo na mão."], ["Respirou gás", "Vá para o ar livre e ventile o lugar. Falta de ar é emergência."], ["Queimadura", "Água corrente fresca por 10 a 20 minutos. Sem gelo, pasta de dente ou manteiga."]];
export const MISTURAS: [string, string][] = [["Água sanitária + vinagre ou limpador ácido", "gás cloro"], ["Água sanitária + amoníaco ou limpa-vidros com amônia", "cloraminas"], ["Água sanitária + álcool", "clorofórmio e outros compostos tóxicos"], ["Água oxigenada + vinagre no mesmo frasco", "ácido peracético, corrosivo"], ["Dois desentupidores diferentes", "calor forte e respingo"]];
/** Símbolos do GHS (Sistema Globalmente Harmonizado). */
export const GHS: [string, string, string][] = [["chama", "Inflamável", "Longe de fogo e faísca."], ["corrosivo", "Corrosivo", "Queima pele e olhos e ataca metal."], ["caveira", "Tóxico agudo", "Pouca quantidade já pode matar."], ["atencao", "Irritante", "Irrita pele, olhos ou garganta."], ["saude", "Perigo à saúde", "Efeito sério ou de longo prazo, como câncer."], ["ambiente", "Meio ambiente", "Tóxico para a vida na água. Nunca na pia."], ["oxidante", "Oxidante", "Alimenta o fogo de outros materiais."], ["gas", "Gás sob pressão", "O cilindro pode explodir se aquecer."], ["explosivo", "Explosivo", "Choque, calor ou atrito bastam."]];
