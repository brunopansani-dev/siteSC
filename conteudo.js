/* =====================================================================
   CONTEÚDO DO SITE — STUDIO CLASSIC ACADEMIA
   ---------------------------------------------------------------------
   Quase tudo que aparece no site está aqui. Para mudar um preço, um
   horário, um telefone ou um depoimento, edite só este arquivo e salve.

   Regras rápidas:
   • Textos ficam entre aspas simples: 'assim'.
   • Cada item de uma lista termina com vírgula.
   • Para tirar um item, apague o bloco { ... } inteiro (com a vírgula).
   • Para adicionar, copie um bloco parecido e mude os textos.
   ===================================================================== */

const SITE = {

  /* ---------- CONTATO (usado em todos os botões do site) ---------- */
  nome: 'Studio Classic Academia',

  // WhatsApp: só números, com 55 + DDD + número. Ex.: 5534998808640
  whatsapp: '5534998808640',
  whatsappTexto: '(34) 99880-8640',

  telefone: '3433137979',
  telefoneTexto: '(34) 3313-7979',

  email: 'studioclassicacade@gmail.com',
  instagram: 'studioclassicacademia',          // sem o @
  facebook: 'https://www.facebook.com/academiastudioclassic',

  endereco: {
    rua: 'Av. da Saudade, 1060',
    bairro: 'Jardim Novo Horizonte',
    cidade: 'Uberaba - MG',
    cep: '38061-000',
  },

  /* ---------- AVALIAÇÃO NO GOOGLE ---------- */
  google: {
    nota: '4,7',
    avaliacoes: '120',
  },

  /* ---------- NÚMEROS EM DESTAQUE (topo do site) ---------- */
  numeros: [
    { valor: 500, sufixo: '+', texto: 'alunos ativos' },
    { valor: 10,  sufixo: '+', texto: 'anos de experiência' },
    { valor: 5,   sufixo: '',  texto: 'programas exclusivos' },
  ],

  /* ---------- PROGRAMAS ----------
     Ícones disponíveis: coracao, pessoa, calendario, halter, monitor,
     estrela, alvo, raio, fogo, relogio                                  */
  programas: [
    {
      icone: 'coracao',
      titulo: 'Projeto Vida',
      texto: 'Saúde, longevidade e qualidade de vida. Para quem quer uma rotina saudável, prazerosa e consistente.',
    },
    {
      icone: 'pessoa',
      titulo: 'Academia Personalizada',
      texto: 'Treino 100% individual, com acompanhamento próximo do instrutor em cada exercício, carga e progressão.',
    },
    {
      icone: 'calendario',
      titulo: 'Projeto 120 Dias',
      texto: 'Transformação em 4 meses com protocolo intensivo, metas claras e acompanhamento diário.',
      destaque: true,   // deixa este card maior e verde
    },
    {
      icone: 'halter',
      titulo: 'Treino Personalizado',
      texto: 'Planilha feita a partir da sua avaliação física, com revisão semanal da evolução.',
    },
    {
      icone: 'monitor',
      titulo: 'Aulas Online',
      texto: 'Treinos ao vivo ou gravados, para praticar em qualquer lugar com a metodologia Studio Classic.',
    },
  ],

  /* ---------- PLANOS ----------
     preco = valor por mês (só o número). A "economia" é calculada
     sozinha comparando com o primeiro plano da lista.                   */
  planos: [
    {
      nome: 'Mensal',
      preco: 129,
      cobranca: 'cobrado todo mês',
      itens: ['Acesso à academia', 'Avaliação física inicial', 'Planilha de treino', 'Acompanhamento de instrutor'],
    },
    {
      nome: 'Trimestral',
      preco: 99,
      cobranca: 'cobrado a cada 3 meses',
      destaque: 'Mais escolhido',   // apague esta linha para tirar a etiqueta
      itens: ['Tudo do plano Mensal', 'Programa personalizado', 'Reavaliação mensal', 'Acesso às aulas online'],
    },
    {
      nome: 'Anual',
      preco: 79,
      cobranca: 'cobrado anualmente',
      itens: ['Tudo do plano Trimestral', 'Consulta nutricional', 'Acesso a todos os programas', 'Prioridade no atendimento'],
    },
  ],

  /* ---------- DEPOIMENTOS ----------
     Dica: use avaliações reais do Google, com autorização do aluno.     */
  depoimentos: [
    { nome: 'Maria Clara',    detalhe: 'Aluna há 2 anos',   texto: 'Instrutoras atenciosas, bons equipamentos, boa música e bom ambiente. Me sinto muito bem treinando aqui, recomendo demais!' },
    { nome: 'Roberto Silva',  detalhe: 'Aluno há 1 ano',    texto: 'Instrutores ótimos, aulas melhores ainda. Nunca me senti tão motivado a treinar. O acompanhamento personalizado faz toda a diferença!' },
    { nome: 'Ana Beatriz',    detalhe: 'Aluna há 6 meses',  texto: 'Lugar excelente, profissionais educados e competentes. Consegui meus resultados em 4 meses com o Projeto 120 Dias.' },
    { nome: 'Carlos Eduardo', detalhe: 'Aluno há 3 anos',   texto: 'A Studio Classic mudou minha relação com o esporte. Ambiente acolhedor, instrutores dedicados e resultados que falam por si só.' },
  ],

  /* ---------- HORÁRIOS ----------
     Use o formato 'HH:MM'. Para um dia fechado: fechado: true
     O site mostra sozinho "Aberto agora" ou "Fechado".                  */
  horarios: [
    { dia: 'Segunda-feira', abre: '06:00', fecha: '21:00' },
    { dia: 'Terça-feira',   abre: '06:00', fecha: '21:00' },
    { dia: 'Quarta-feira',  abre: '06:00', fecha: '21:00' },
    { dia: 'Quinta-feira',  abre: '06:00', fecha: '21:00' },
    { dia: 'Sexta-feira',   abre: '06:00', fecha: '21:00' },
    { dia: 'Sábado',        abre: '08:00', fecha: '14:00' },
    { dia: 'Domingo',       fechado: true },
  ],
  dicaHorario: 'Quer treinar com a academia mais tranquila? Venha por volta das 14h. Os horários de pico são das 6h às 9h e das 17h às 21h.',

  /* ---------- PERGUNTAS FREQUENTES ---------- */
  perguntas: [
    {
      pergunta: 'Posso conhecer a academia antes de assinar?',
      resposta: 'Pode e deve! Chame a gente no WhatsApp e agende uma visita. Você conhece o espaço, os equipamentos e conversa com um instrutor.',
    },
    {
      pergunta: 'Nunca treinei. A academia é para mim?',
      resposta: 'Sim. Todo aluno começa com uma avaliação física e recebe um treino pensado para o seu nível, com acompanhamento de instrutor.',
    },
    {
      pergunta: 'Qual a diferença entre os planos?',
      resposta: 'Todos dão acesso completo à academia. Quanto maior o período, menor o valor por mês e mais benefícios, como reavaliações, aulas online e consulta nutricional.',
    },
    {
      pergunta: 'Qual o melhor horário para treinar?',
      resposta: 'O horário mais tranquilo costuma ser por volta das 14h. Os horários de maior movimento são das 6h às 9h e das 17h às 21h.',
    },
  ],
};
