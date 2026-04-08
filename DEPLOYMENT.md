# 📝 QUICK START - GitHub & Vercel

## ⚡ Início Rápido (5 min)

### 1️⃣ Criar Repositório no GitHub

- Vá para [github.com/new](https://github.com/new)
- Nome: `site_acad` (ou o nome que preferir)
- Descrição: "Site Studio Classic Academia"
- Deixe **Public** (ou Private se preferir)
- **NÃO** initialize com README (vamos usar o nosso)
- Clique "Create repository"

### 2️⃣ Subir Código para GitHub

Abra PowerShell na pasta do projeto e execute:

```powershell
# Configurar Git (se for primeira vez)
git config --global user.name "Seu Nome"
git config --global user.email "seu.email@example.com"

# Inicializar repositório local
git init

# Adicionar todos os arquivos
git add .

# Fazer commit
git commit -m "Initial commit: Site Studio Classic Academia"

# Adicionar remote (SUBSTITUA seu-usuario e seu-repo-name)
git remote add origin https://github.com/seu-usuario/seu-repo-name.git

# Fazer push para main branch
git branch -M main
git push -u origin main
```

### 3️⃣ Deploy no Vercel (2 min)

1. Vá para [vercel.com](https://vercel.com)
2. Clique "Sign Up" → "Continue with GitHub"
3. Autorize Vercel acessar GitHub
4. De volta no Vercel, clique "Add New Project"
5. Selecione o repositório `site_acad`
6. Vercel vai detectar como site estático
7. Clique "Deploy"

**✅ Pronto!** Seu site está online!

---

## 🔄 Para Atualizar o Site

Depois que está no Vercel, toda vez que você fizer push para GitHub, o site atualiza automaticamente:

```powershell
# Faça suas mudanças no HTML/CSS/JS

# Então execute:
git add .
git commit -m "Descrição da mudança"
git push origin main

# Vercel detecta automaticamente e redeploy
```

---

## 🌐 Seu Domínio Customizado

### Opção 1: Usar domínio Vercel (Grátis)
- URL tipo: `site-acad.vercel.app`

### Opção 2: Comprar domínio próprio (.com, .com.br, etc)

#### Passo 1: Registrar domínio
- Registradoras: Namecheap, GoDaddy, HostGator, etc
- Custo: ~R$ 30-50/ano

#### Passo 2: Conectar ao Vercel
1. No Vercel → Seu Projeto → Settings → Domains
2. Clique "Add Domain"
3. Digite seu domínio (ex: studioclassicacademia.com.br)
4. Vercel mostrará nameservers (NS records)
5. Copie esses valores e adicione na sua registradora de domínio
6. Aguarde 24-48h para ativar

---

## 📊 Monitorar Site

### Vercel Dashboard
- Deploy status
- Performance
- Logs de erro

### Google Search Console
1. Acesse [search.google.com/search-console](https://search.google.com/search-console)
2. Adicione seu domínio
3. Valide com DNS
4. Monitore buscas, indexação, etc

---

## 🐛 Troubleshooting

### Git command not found
```powershell
# Instale Git
# Download: https://git-scm.com/download/win
```

### Authentication failed
```powershell
# Use Personal Access Token ao invés de senha
# Gere em: GitHub Settings → Developer Settings → Personal Access Tokens
```

### Site não atualiza após push
1. Verifique se o push foi bem-sucedido
2. Vá em Vercel → Seu Projeto → Deployments
3. Clique "Redeploy" manualmente se necessário

---

## 💡 Próximos Passos

1. ✅ Adicionar SEO (ver CONFIGURACAO.md)
2. ✅ Tentar adicionar Google Analytics
3. ✅ Criar email profissional (@seudominio.com)
4. ✅ Compartilhar link nas redes sociais
5. ✅ Submeter para Google Maps
6. ✅ Monitorar tráfego

---

**Dúvidas?** Consulte:
- [GitHub Help](https://docs.github.com)
- [Vercel Docs](https://vercel.com/docs)
- [Git Basics](https://git-scm.com/doc)
