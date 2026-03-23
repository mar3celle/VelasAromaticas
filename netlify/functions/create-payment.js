// netlify/functions/create-payment.js
// Este ficheiro corre no servidor (Netlify) — a chave secreta está segura aqui.

const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

exports.handler = async (event) => {
  // Só aceita POST
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  try {
    const { items, customerEmail } = JSON.parse(event.body);

    // Calcula o total no servidor (nunca confiar no valor vindo do frontend)
    const PRICES = {
      1: 1890, 2: 2250, 3: 2490, 4: 1690,
      5: 1990, 6: 2100, 7: 2690, 8: 2350,
      // Quando adicionares novos produtos no admin, adiciona aqui também
      // id: preço em cêntimos (ex: 19.90€ = 1990)
    };

    let subtotalCents = 0;
    for (const item of items) {
      const unitPrice = PRICES[item.id];
      if (!unitPrice) {
        return {
          statusCode: 400,
          body: JSON.stringify({ error: `Produto desconhecido: ${item.id}` }),
        };
      }
      subtotalCents += unitPrice * item.qty;
    }

    // Portes: grátis acima de 40€
    const shippingCents = subtotalCents >= 4000 ? 0 : 490;
    const totalCents = subtotalCents + shippingCents;

    // Cria o PaymentIntent no Stripe
    const paymentIntent = await stripe.paymentIntents.create({
      amount: totalCents,          // em cêntimos
      currency: 'eur',
      receipt_email: customerEmail,
      metadata: {
        items: JSON.stringify(items.map(i => `${i.name} x${i.qty}`)),
      },
    });

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        clientSecret: paymentIntent.client_secret,
        totalCents,
      }),
    };

  } catch (err) {
    console.error('Stripe error:', err);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: err.message }),
    };
  }
};
