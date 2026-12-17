# Site da Studio Classic Academia: como editar

Site em HTML, CSS e JavaScript puros, sem instalar nada. Abra no VS Code, edite e salve.

## Arquivos

| Arquivo | Para que serve | Mexe com frequência? |
|---|---|---|
| `conteudo.js` | **Preços, horários, telefone, programas, depoimentos, perguntas** | Sim, quase tudo fica aqui |
| `index.html` | Estrutura da página e textos fixos (título, "Sobre nós") | Às vezes |
| `style.css` | Visual. As **cores** ficam no topo, em `:root` | Raramente |
| `script.js` | Funcionamento (menu, "aberto agora", formulário) | Não precisa |
| `img/logo.png` | Logo | Só se trocar a logo |

## Tarefas comuns

**Mudar um preço:** em `conteudo.js`, procure `planos` e troque o número em `preco: 129`.
A porcentagem de economia é recalculada sozinha.

**Mudar horário:** em `conteudo.js`, procure `horarios`. Ex.: `{ dia: 'Sábado', abre: '08:00', fecha: '12:00' }`.
O selo "Aberto agora / Fechado" do site usa esses horários automaticamente.

**Trocar o WhatsApp:** em `conteudo.js`, mude `whatsapp` (só números, com 55 e DDD) e `whatsappTexto`.
Todos os botões do site passam a usar o número novo.

**Adicionar um depoimento ou pergunta:** copie um bloco `{ ... },` da lista e troque os textos.

**Adicionar um programa:** copie um bloco em `programas`. Ícones disponíveis:
`coracao`, `pessoa`, `calendario`, `halter`, `monitor`, `estrela`, `alvo`, `raio`, `fogo`, `relogio`.

**Mudar a cor verde:** em `style.css`, altere `--verde` no topo do arquivo.

## Cuidados
- Textos ficam entre aspas simples: `'assim'`. Se o texto tiver apóstrofo, use `\'` (ex.: `'D\'Ávila'`).
- Cada item de uma lista termina com vírgula.
- Se algo sumir do site depois de uma edição, quase sempre é uma vírgula ou aspa faltando em `conteudo.js`.
