/** Todas as telas do painel. O menu, a busca (⌘K) e a página /ferramentas leem daqui. */
export type Tela = { href: string; nome: string; icone: string; texto: string; palavras?: string };
export type Grupo = { grupo: string; id: string; frase: string; telas: Tela[] };
export const GRUPOS: Grupo[] = [
  { grupo: "Começo", id: "comeco", frase: "Onde você parou e o que vale estudar agora.", telas: [
    { href: "/painel", nome: "Visão geral", icone: "painel", texto: "Seu ritmo, acertos por tema e o próximo passo." },
    { href: "/painel/progresso", nome: "Progresso", icone: "colunas", texto: "Questões por dia, acerto por tema e aulas feitas.", palavras: "analytics desempenho estatistica" },
    { href: "/painel/caderno", nome: "Caderno", icone: "caderno", texto: "Contas guardadas e anotações suas.", palavras: "notas historico salvar" },
  ] },
  { grupo: "Tabela", id: "tabela", frase: "118 elementos com dados do PubChem.", telas: [
    { href: "/painel/tabela", nome: "Tabela periódica", icone: "grade", texto: "Os 118 elementos, com mapa de cores por propriedade.", palavras: "elementos familia grupo periodo" },
    { href: "/painel/comparar", nome: "Comparar", icone: "balanca", texto: "Até quatro elementos lado a lado.", palavras: "diferenca" },
    { href: "/painel/tendencias", nome: "Tendências", icone: "linha", texto: "Raio, eletronegatividade, fusão e densidade em gráfico.", palavras: "raio densidade fusao ionizacao" },
  ] },
  { grupo: "Calcular", id: "calcular", frase: "Cada resultado mostra o caminho da conta.", telas: [
    { href: "/painel/balancear", nome: "Balancear", icone: "ramos", texto: "Acerta os coeficientes e confere átomos e cargas.", palavras: "equacao reacao coeficiente" },
    { href: "/painel/massa-molar", nome: "Massa molar", icone: "peso", texto: "Massa, composição e conversão de gramas para mol.", palavras: "mol porcentagem formula minima empirica" },
    { href: "/painel/estequiometria", nome: "Estequiometria", icone: "tubo", texto: "Limitante, sobra, massa formada e rendimento.", palavras: "limitante rendimento excesso" },
    { href: "/painel/solucoes", nome: "Soluções", icone: "gota", texto: "Preparar, diluir e misturar.", palavras: "molaridade concentracao diluicao" },
    { href: "/painel/ph", nome: "pH", icone: "medidor", texto: "Ácidos e bases, fortes e fracos, e tampão.", palavras: "acido base poh ka kb tampao" },
    { href: "/painel/gases", nome: "Gases", icone: "vento", texto: "PV = nRT com qualquer unidade.", palavras: "pressao volume temperatura clapeyron" },
    { href: "/painel/eletroquimica", nome: "Pilhas", icone: "raio", texto: "Tensão, Nernst e massa depositada na eletrólise.", palavras: "eletroquimica daniell faraday nernst potencial" },
    { href: "/painel/calor", nome: "Calor", icone: "fogo", texto: "Q = m·c·ΔT e temperatura de mistura.", palavras: "termoquimica entalpia calorimetro" },
    { href: "/painel/conversor", nome: "Conversor", icone: "trocas", texto: "Pressão, temperatura, energia, volume e massa.", palavras: "unidades atm pascal kelvin" },
  ] },
  { grupo: "Laboratório", id: "laboratorio", frase: "Simulações que respondem na hora, com as equações por trás.", telas: [
    { href: "/painel/titulacao", nome: "Titulação", icone: "bureta", texto: "Abra a torneira da bureta e veja a curva nascer.", palavras: "indicador fenolftaleina equivalencia curva" },
    { href: "/painel/caixa-de-gas", nome: "Caixa de gás", icone: "caixa", texto: "Partículas em movimento, com pressão e temperatura.", palavras: "simulacao particulas cinetica" },
    { href: "/painel/equilibrio", nome: "Equilíbrio", icone: "equilibrio", texto: "Aqueça ou comprima NO₂ e N₂O₄ e veja a cor mudar.", palavras: "le chatelier constante" },
    { href: "/painel/cinetica", nome: "Velocidade", icone: "relogio", texto: "Ordens 0, 1 e 2, meia-vida e efeito da temperatura.", palavras: "cinetica arrhenius catalisador" },
    { href: "/painel/decaimento", nome: "Decaimento", icone: "atomo", texto: "Quatrocentos núcleos e uma meia-vida.", palavras: "radioatividade carbono 14 datacao" },
    { href: "/painel/chama", nome: "Teste de chama", icone: "vela", texto: "Que metal está no sal? A cor responde.", palavras: "cor espectro emissao fogos" },
    { href: "/painel/moleculas", nome: "Moléculas 3D", icone: "molecula", texto: "Doze moléculas para girar, com forma e ângulos.", palavras: "geometria vsepr polar" },
  ] },
  { grupo: "Praticar", id: "praticar", frase: "Questões novas a cada vez, com a solução escrita.", telas: [
    { href: "/painel/aulas", nome: "Aulas", icone: "livro", texto: "Quinze aulas curtas com exemplo resolvido.", palavras: "cursos estudar" },
    { href: "/painel/exercicios", nome: "Exercícios", icone: "lapis", texto: "Dez temas, questões que não se repetem e correção na hora.", palavras: "questoes treino quiz tutor" },
    { href: "/painel/cartoes", nome: "Cartões", icone: "cartoes", texto: "Símbolos, íons e indicadores no intervalo certo.", palavras: "flashcards memorizar leitner" },
    { href: "/painel/simulado", nome: "Simulado", icone: "prova", texto: "Dez questões com relógio e resultado por tema.", palavras: "prova enem teste" },
  ] },
  { grupo: "Guardar", id: "guardar", frase: "Leve o que fez.", telas: [
    { href: "/painel/relatorio", nome: "Relatório", icone: "folha", texto: "Seu estudo em uma página para imprimir ou salvar em PDF.", palavras: "pdf imprimir professor" },
    { href: "/painel/ajustes", nome: "Ajustes", icone: "engrenagem", texto: "Cores, menu, cópia de segurança e apagar tudo.", palavras: "tema backup exportar" },
  ] },
];
export const TELAS = GRUPOS.flatMap((g) => g.telas);
