# 🕯 Lumière — Guia de Instalação com Pagamentos Reais

## O que vais precisar (tudo gratuito para começar)
- Conta em **stripe.com** (aceita pagamentos)
- Conta em **netlify.com** (hospeda o site)
- Conta em **github.com** (guarda o código)

---

## PASSO 1 — Criar conta no Stripe

1. Vai a **stripe.com** → clica em "Start now"
2. Preenche os dados da tua empresa/negócio
3. No painel, vai a **Developers → API Keys**
4. Copia as duas chaves:
   - **Publishable key** → começa com `pk_test_...` (chave pública)
   - **Secret key** → começa com `sk_test_...` (chave secreta — nunca partilhes!)

> ⚠️ As chaves `test` são para testar. Quando quiseres receber dinheiro real,
> ativa a conta e usa as chaves `live` (pk_live_ e sk_live_).

**Cartão de teste para experimentar:**
- Número: `4242 4242 4242 4242`
- Validade: qualquer data futura (ex: 12/26)
- CVV: qualquer 3 dígitos (ex: 123)

---

## PASSO 2 — Configurar os ficheiros

### No ficheiro `index.html`
Abre o ficheiro e encontra esta linha (perto do topo do JavaScript):

```javascript
const STRIPE_PUBLIC_KEY = 'pk_test_SUBSTITUI_PELA_TUA_CHAVE_PUBLICA';
```

Substitui pelo teu valor real:
```javascript
const STRIPE_PUBLIC_KEY = 'pk_test_51ABC...xyz';
```

### No ficheiro `netlify/functions/create-payment.js`
Encontra a lista de preços no início do ficheiro:

```javascript
const PRICES = {
  1: 1890,  // 18,90€ em cêntimos
  2: 2250,  // 22,50€
  ...
};
```

> 💡 Quando adicionares novas velas pelo painel Admin, precisas também
> de adicionar o ID e o preço (em cêntimos) aqui neste ficheiro.

---

## PASSO 3 — Publicar no GitHub

1. Vai a **github.com** → cria conta → clica em "New repository"
2. Nome: `lumiere-velas` → clica "Create repository"
3. Faz upload dos ficheiros:
   - `index.html`
   - `package.json`
   - `netlify/functions/create-payment.js`
   - `.gitignore`
   
   > ⚠️ NÃO faças upload do ficheiro `.env` — ele fica só no teu computador!

---

## PASSO 4 — Publicar no Netlify

1. Vai a **netlify.com** → cria conta → clica "Add new site"
2. Escolhe "Import from Git" → liga ao teu GitHub
3. Seleciona o repositório `lumiere-velas`
4. Deixa as configurações por defeito → clica "Deploy site"

### Adicionar a chave secreta do Stripe no Netlify:
1. No Netlify, vai ao teu site → **Site Settings → Environment Variables**
2. Clica "Add a variable"
3. Key: `STRIPE_SECRET_KEY`
4. Value: `sk_test_...` (a tua chave secreta)
5. Clica "Save"
6. Vai a **Deploys → Trigger deploy** para aplicar

---

## PASSO 5 — Testar

1. Abre o URL do teu site no Netlify (algo como `lumiere-velas.netlify.app`)
2. Adiciona produtos ao carrinho
3. Vai ao checkout e preenche os dados
4. No campo do cartão, usa o cartão de teste:
   - **Número:** `4242 4242 4242 4242`
   - **Validade:** `12/26`
   - **CVV:** `123`
5. Clica "Pagar e Confirmar Pedido"
6. Verifica no **dashboard.stripe.com → Payments** que o pagamento aparece!

---

## PASSO 6 — Receber dinheiro real (quando estiveres pronto)

1. No Stripe, vai a **Settings → Activate your account**
2. Preenche os dados bancários e fiscais
3. Substitui as chaves `pk_test_` e `sk_test_` pelas chaves `pk_live_` e `sk_live_`
4. Faz novo deploy no Netlify

---

## Estrutura dos ficheiros

```
lumiere-velas/
├── index.html                        ← A loja completa
├── package.json                      ← Dependências (Stripe)
├── .gitignore                        ← Protege ficheiros secretos
├── .env.example                      ← Modelo para as variáveis
└── netlify/
    └── functions/
        └── create-payment.js         ← Backend seguro (Netlify Function)
```

---

## Problemas comuns

| Problema | Solução |
|----------|---------|
| "Erro ao carregar formulário de pagamento" | Verifica se a chave pública está correta no `index.html` |
| Pagamento recusado | Usa o cartão de teste `4242 4242 4242 4242` |
| "Produto desconhecido" | Adiciona o ID do produto ao array `PRICES` em `create-payment.js` |
| Site não carrega | Verifica os logs no Netlify → Functions |

---

## Suporte

- Documentação Stripe: **stripe.com/docs**
- Documentação Netlify Functions: **docs.netlify.com/functions**
- Dashboard Stripe (ver pagamentos): **dashboard.stripe.com**
