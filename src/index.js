const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        app: 'pos-barcode-terminal-nestjs-ts-v2026-34',
        category: 'POS Barcode & Inventory Terminal',
        tech: 'TypeScript / NestJS Framework',
        status: 'active'
    });
});

app.listen(PORT, () => {
    console.log(`[pos-barcode-terminal-nestjs-ts-v2026-34] Service listening on port ${PORT}`);
});
