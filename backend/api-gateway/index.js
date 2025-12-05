const express = require('express');
const cors = require('cors');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();
app.use(cors()); 

// PATRÓN API GATEWAY: Redirigir tráfico
app.use('/api/patients', createProxyMiddleware({ 
    target: 'http://localhost:4001/patients', // Apunta al microservicio
    changeOrigin: true,
    pathRewrite: {
        '^/api/patients': '', // Elimina /api/patients de la ruta al enviarla
    },
}));

app.listen(4000, () => {
    console.log('🛡️  API Gateway corriendo en puerto 4000');
});