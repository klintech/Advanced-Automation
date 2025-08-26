import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

app.get('/api/agents', (req, res) => {
    res.json([
        { id: 1, name: 'Agent Smith', status: 'active' },
        { id: 2, name: 'Agent Jones', status: 'error' }
    ]);
});

app.get('/api/webhooks', (req, res) => {
    res.json([
        { id: 1, name: 'Order Webhook', totalCalls: 120 },
        { id: 2, name: 'User Webhook', totalCalls: 80 }
    ]);
});

app.get('/api/api-integrations', (req, res) => {
    res.json([
        { id: 1, name: 'Stripe', status: 'connected' },
        { id: 2, name: 'Slack', status: 'disconnected' }
    ]);
});

app.get('/', (req, res) => {
    res.send('Backend API is running!');
});

app.listen(PORT, () => {
    console.log(`Backend API running on http://localhost:${PORT}`);
});