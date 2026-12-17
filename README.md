# Studio Classic Academia

Site da **Studio Classic Academia**, academia personalizada em Uberaba - MG (Av. da Saudade, 1060, Jardim Novo Horizonte).

## Funcionalidades

- Selo **"Aberto agora / Fechado"** calculado pelos horários de funcionamento
- Programas em grade, com destaque para o Projeto 120 Dias
- Planos com a **economia calculada automaticamente**
- Depoimentos em carrossel
- Horários com o dia de hoje destacado, mapa e botão "Como chegar"
- Perguntas frequentes
- Formulário que monta a mensagem e abre direto no **WhatsApp**
- Responsivo, acessível e respeita "reduzir movimento" do sistema

## Estrutura

```
index.html     estrutura da página
conteudo.js    TEXTOS, PREÇOS, HORÁRIOS E CONTATOS (edite aqui)
style.css      visual (cores no topo, em :root)
script.js      funcionamento
img/logo.png   logo
LEIA-ME.md     guia rápido de edição
```

## Como editar

Quase tudo fica em `conteudo.js`: preços, horários, telefone, WhatsApp, programas, depoimentos e perguntas.
O passo a passo está no [LEIA-ME.md](LEIA-ME.md).

## Rodar localmente

Abra o `index.html` no navegador ou, para um servidor local:

```bash
npx serve .
```

## Deploy

Site estático na Vercel: cada push na branch `main` publica a nova versão.

---

Desenvolvido por **[Bruno Pansani](https://github.com/brunopansani-dev)**
