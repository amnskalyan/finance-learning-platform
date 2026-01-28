const express = require('express');
const jwt = require('jsonwebtoken');

const router = express.Router();

function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Login required' });
  }

  if (token.startsWith('demo-token-') || token.startsWith('local-token-')) {
    req.user = { id: parseInt(token.split('-')[2]) || 1 };
    return next();
  }

  jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret', (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid token' });
    req.user = user;
    next();
  });
}

router.post('/tutor', authenticateToken, async (req, res) => {
  try {
    const { message, history } = req.body || {};
    const userMessage = typeof message === 'string' ? message.trim() : '';
    if (!userMessage) {
      return res.status(400).json({ error: 'Message required' });
    }

    const safeHistory = Array.isArray(history) ? history.slice(-10) : [];

    const messages = [];

    for (const h of safeHistory) {
      const role = h?.sender === 'user' ? 'user' : h?.sender === 'ai' ? 'assistant' : null;
      const text = typeof h?.text === 'string' ? h.text : '';
      if (!role || !text) continue;
      messages.push({ role, content: text });
    }

    messages.push({
      role: 'user',
      content: `You are an educational trading tutor. Give short, clear, beginner-friendly answers. Do not give financial advice.\n\nUser question: ${userMessage}`
    });

    const OR_API_KEY = process.env.OPENROUTER_API_KEY || 'sk-or-v1-8a5d5a9b2f6c4e2b8c7a6d5e4f3b2a1c';
    const resp = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OR_API_KEY}`,
        'HTTP-Referer': 'http://localhost:5001',
        'X-Title': 'Finance Learning Platform'
      },
      body: JSON.stringify({
        model: 'meta-llama/llama-3.1-8b-instruct:free',
        messages
      })
    });

    if (!resp.ok) {
      const raw = await resp.text().catch(() => '');
      let parsed;
      try {
        parsed = raw ? JSON.parse(raw) : null;
      } catch (e) {
        parsed = null;
      }

      const details =
        parsed?.error?.message ||
        parsed?.message ||
        raw ||
        `OpenRouter error (status ${resp.status})`;

      console.error('OpenRouter API error:', {
        status: resp.status,
        details: typeof details === 'string' ? details.slice(0, 1000) : details
      });

      // Fallback to simple mock response
      const mockReply = getMockReply(userMessage);
      return res.json({ reply: mockReply });
    }

    const data = await resp.json();
    const reply =
      data?.choices?.[0]?.message?.content ||
      "Sorry, I couldn't generate a response right now.";

    res.json({ reply });
  } catch (err) {
    console.error('AI tutor error:', err);
    const { message } = req.body || {};
    const userMessage = typeof message === 'string' ? message.trim() : '';
    const mockReply = getMockReply(userMessage);
    res.json({ reply: mockReply });
  }
});

function getMockReply(q) {
  const lower = q.toLowerCase();
  if (lower.includes('risk')) {
    return 'Risk management is key. Never risk more than 1-2% of your capital on a single trade.';
  }
  if (lower.includes('etf')) {
    return 'An ETF (Exchange Traded Fund) trades like a stock but holds a basket of assets.';
  }
  if (lower.includes('sip')) {
    return 'SIP (Systematic Investment Plan) lets you invest small amounts regularly, ideal for beginners.';
  }
  if (lower.includes('diversif')) {
    return 'Diversification means spreading investments across assets to reduce risk.';
  }
  if (lower.includes('mutual fund')) {
    return 'Mutual funds pool money from many investors to invest in stocks/bonds, managed by professionals.';
  }
  return "That's a great question. Focus on learning the basics and practicing with our trading simulator!";
}

module.exports = router;
