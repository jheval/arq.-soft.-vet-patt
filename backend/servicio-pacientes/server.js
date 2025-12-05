import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

// SIMULACIÓN DE BASE DE DATOS (PATRÓN DAO/SINGLETON)
const db = [
    { id: 1, name: "Max", species: "Perro", breed: "Labrador", owner: "Juan Pérez", age: 3, microchip: "MC001" },
    { id: 2, name: "Luna", species: "Gato", breed: "Siamés", owner: "María López", age: 2, microchip: "MC002" },
    { id: 3, name: "Rocky", species: "Perro", breed: "Bulldog", owner: "Carlos Ruiz", age: 5, microchip: "MC003" } // Agregué uno nuevo para que veas la diferencia
];

// ENDPOINT (CAPA DE SERVICIO)
app.get('/patients', (req, res) => {
    console.log("--> Microservicio Pacientes: Recibida petición de listado");
    res.json(db);
});

app.listen(4001, () => {
    console.log('✅ Microservicio Pacientes corriendo en puerto 4001');
});