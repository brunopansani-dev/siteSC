# 🔧 Guia de Configuração

## 1. GitHub Pages (Alternativa)

Se preferir usar GitHub Pages ao invés do Vercel:

1. Vá para Settings do repositório
2. Navegue até Pages
3. Escolha "Deploy from a branch"
4. Selecione `main` como branch
5. Salve

## 2. Domínio Customizado

### No Vercel:
1. Acesse projeto no Vercel
2. Settings → Domains
3. Adicione seu domínio
4. Siga as instruções de DNS

### No GitHub Pages:
1. Adicione arquivo `CNAME` na raiz com seu domínio
2. Configure DNS no registrador

## 3. SEO Essencial

Adicione meta tags no `<head>` do index.html:

```html
<meta name="description" content="Studio Classic Academia em Uberaba - MG. Personal training, modalidades personalizadas e equipamentos modernos.">
<meta name="keywords" content="academia, fitness, personal trainer, uberaba, musculação">
<meta name="author" content="Studio Classic Academia">
<meta name="theme-color" content="#1A1A2E">

<!-- Open Graph para Redes Sociais -->
<meta property="og:title" content="Studio Classic Academia">
<meta property="og:description" content="Transforme seu corpo, transforme sua vida">
<meta property="og:image" content="https://seu-site.com/logo_original_sem_fundo.png">
<meta property="og:url" content="https://seu-site.com">

<!-- Twitter Card -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Studio Classic Academia">
<meta name="twitter:description" content="Academia de alta performance em Uberaba">
```

## 4. Analytics (Google Analytics)

Adicione ao final do `<body>`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=YOUR-ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'YOUR-ID');
</script>
```

Substitua `YOUR-ID` pelo seu Google Analytics ID.

## 5. Sitemap.xml

Crie arquivo `sitemap.xml`:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://seu-site.com/</loc>
    <lastmod>2026-04-08</lastmod>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://seu-site.com/#sobre</loc>
    <lastmod>2026-04-08</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://seu-site.com/#modalidades</loc>
    <lastmod>2026-04-08</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://seu-site.com/#planos</loc>
    <lastmod>2026-04-08</lastmod>
    <priority>0.8</priority>
  </url>
</urlset>
```

## 6. robots.txt

Crie arquivo `robots.txt`:

```
User-agent: *
Allow: /
Disallow: /admin
Sitemap: https://seu-site.com/sitemap.xml
```

## 7. Variáveis de Ambiente (.env)

Se usar backend futuramente:

```
VERCEL_ENV=production
API_URL=https://api.seu-site.com
```

## 8. Performance

Otimizações já implementadas:
- ✅ CSS Minificado
- ✅ Lazy Loading de Imagens
- ✅ Intersection Observer para Animações
- ✅ Mobile First Design

Adicione compressão de imagens:
- Use tools como TinyPNG ou ImageOptim
- Exporte em WebP quando possível

## 9. Segurança

Headers recomendados (Vercel ja adiciona muitos):

```
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-XSS-Protection: 1; mode=block
Referrer-Policy: strict-origin-when-cross-origin
```

## 10. Comandos Git Úteis

```bash
# Atualizar repositório local
git pull origin main

# Fazer commit e push
git add .
git commit -m "descrição da mudança"
git push origin main

# Ver histórico
git log --oneline

# Reverter commit
git revert <commit-id>
```

---

Para dúvidas, consulte os links:
- [Vercel Docs](https://vercel.com/docs)
- [GitHub Pages Docs](https://pages.github.com)
- [MDN Web Docs](https://developer.mozilla.org)
