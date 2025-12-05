// servicio-pacientes/src/config/database.js
class Database {
    constructor() {
        if (!Database.instance) {
            this.data = []; // Aquí simulas la BD o usas SQLite/Mongo real
            Database.instance = this;
        }
        return Database.instance;
    }
    
    connect() { console.log("Conectado a la BD (Singleton)"); }
}
const instance = new Database();
Object.freeze(instance);
export default instance;