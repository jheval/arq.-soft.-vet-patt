// servicio-pacientes/src/data/PatientDAO.js
import db from '../config/database';

class PatientDAO {
    findAll() {
        return db.data;
    }
    create(patient) {
        db.data.push(patient);
        return patient;
    }
}
export default new PatientDAO();