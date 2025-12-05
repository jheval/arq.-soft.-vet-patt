import React, { useState, useEffect } from "react";
import {
  Calendar,
  Users,
  FileText,
  Package,
  DollarSign,
  Activity,
  PawPrint,
  Bell,
  Menu,
  X,
  Plus,
  Search,
  Edit,
  Trash2,
  Eye,
} from "lucide-react";



// Definimos la estructura de un Paciente
interface Patient {
  id: number;
  name: string;
  species: string;
  breed: string;
  owner: string;
  age: number;
  microchip: string;
}



const VetClinicSystem = () => {
  const [currentModule, setCurrentModule] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Estados para datos
  //reemp const [patients, setPatients] = useState([
  //   {
  //     id: 1,
  //     name: "Max",
  //     species: "Perro",
  //     breed: "Labrador",
  //     owner: "Juan Pérez",
  //     age: 3,
  //     microchip: "MC001",
  //   },
  //   {
  //     id: 2,
  //     name: "Luna",
  //     species: "Gato",
  //     breed: "Siamés",
  //     owner: "María López",
  //     age: 2,
  //     microchip: "MC002",
  //   },
  // ]);

  const [user] = useState({ name: "Dr. García", role: "Veterinario" });
  // 1. Declaramos la variable 'patients' inicializándola vacía []
  //const [patients, setPatients] = useState([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  // 2. Agregamos el useEffect para llenar esa variable desde el backend
  useEffect(() => {
    // Nota: Cambiaremos el puerto al 4000 para evitar conflictos con React
    fetch('http://localhost:4000/api/patients')
      .then(res => res.json())
      .then(data => setPatients(data))
      .catch(err => console.error("Error conectando al Gateway", err));
  }, []);



  const [appointments, setAppointments] = useState([
    {
      id: 1,
      patient: "Max",
      owner: "Juan Pérez",
      date: "2025-11-28",
      time: "10:00",
      type: "Consulta General",
      status: "Programada",
    },
    {
      id: 2,
      patient: "Luna",
      owner: "María López",
      date: "2025-11-28",
      time: "11:30",
      type: "Vacunación",
      status: "Confirmada",
    },
  ]);

  const [inventory, setInventory] = useState([
    {
      id: 1,
      name: "Vacuna Rabia",
      category: "Vacunas",
      stock: 25,
      minStock: 10,
      price: 45.0,
    },
    {
      id: 2,
      name: "Antibiótico General",
      category: "Medicamentos",
      stock: 8,
      minStock: 15,
      price: 32.0,
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("");
  const [editItem, setEditItem] = useState(null);

  // Componente Dashboard
  const Dashboard = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Panel de Control</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard
          icon={<Users className="w-8 h-8" />}
          title="Pacientes"
          value={patients.length}
          color="bg-blue-500"
        />
        <DashboardCard
          icon={<Calendar className="w-8 h-8" />}
          title="Citas Hoy"
          value={appointments.filter((a) => a.date === "2025-11-28").length}
          color="bg-green-500"
        />
        <DashboardCard
          icon={<Package className="w-8 h-8" />}
          title="Stock Bajo"
          value={inventory.filter((i) => i.stock < i.minStock).length}
          color="bg-orange-500"
        />
        <DashboardCard
          icon={<DollarSign className="w-8 h-8" />}
          title="Ingresos Mes"
          value="S/. 8,450"
          color="bg-purple-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Citas de Hoy</h3>
          <div className="space-y-3">
            {appointments
              .filter((a) => a.date === "2025-11-28")
              .map((apt) => (
                <div
                  key={apt.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded"
                >
                  <div>
                    <p className="font-medium">
                      {apt.time} - {apt.patient}
                    </p>
                    <p className="text-sm text-gray-600">{apt.type}</p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs ${apt.status === "Confirmada"
                      ? "bg-green-100 text-green-800"
                      : "bg-yellow-100 text-yellow-800"
                      }`}
                  >
                    {apt.status}
                  </span>
                </div>
              ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Alertas de Inventario</h3>
          <div className="space-y-3">
            {inventory
              .filter((i) => i.stock < i.minStock)
              .map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-3 bg-red-50 rounded"
                >
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-red-600">
                      Stock: {item.stock} (Mín: {item.minStock})
                    </p>
                  </div>
                  <Bell className="w-5 h-5 text-red-500" />
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );

  // Componente de Pacientes
  const Patients = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">
          Gestión de Pacientes
        </h2>
        <button
          onClick={() => openModal("patient")}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-600"
        >
          <Plus className="w-5 h-5" /> Nuevo Paciente
        </button>
      </div>

      <div className="bg-white rounded-lg shadow">
        <div className="p-4 border-b">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar por nombre, propietario o microchip..."
              className="w-full pl-10 pr-4 py-2 border rounded-lg"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Paciente
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Especie/Raza
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Propietario
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Edad
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Microchip
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {patients.map((patient) => (
                <tr key={patient.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <PawPrint className="w-8 h-8 text-blue-500" />
                      <span className="font-medium">{patient.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {patient.species} - {patient.breed}
                  </td>
                  <td className="px-6 py-4">{patient.owner}</td>
                  <td className="px-6 py-4">{patient.age} años</td>
                  <td className="px-6 py-4">{patient.microchip}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button className="p-1 text-blue-600 hover:bg-blue-50 rounded">
                        <Eye className="w-5 h-5" />
                      </button>
                      <button className="p-1 text-green-600 hover:bg-green-50 rounded">
                        <Edit className="w-5 h-5" />
                      </button>
                      <button className="p-1 text-red-600 hover:bg-red-50 rounded">
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  // Componente de Citas
  const Appointments = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Gestión de Citas</h2>
        <button
          onClick={() => openModal("appointment")}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-600"
        >
          <Plus className="w-5 h-5" /> Nueva Cita
        </button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Fecha/Hora
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Paciente
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Propietario
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Tipo
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Estado
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {appointments.map((apt) => (
                <tr key={apt.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-medium">{apt.date}</p>
                      <p className="text-sm text-gray-600">{apt.time}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">{apt.patient}</td>
                  <td className="px-6 py-4">{apt.owner}</td>
                  <td className="px-6 py-4">{apt.type}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs ${apt.status === "Confirmada"
                        ? "bg-green-100 text-green-800"
                        : apt.status === "Programada"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-gray-100 text-gray-800"
                        }`}
                    >
                      {apt.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button className="p-1 text-green-600 hover:bg-green-50 rounded">
                        <Edit className="w-5 h-5" />
                      </button>
                      <button className="p-1 text-red-600 hover:bg-red-50 rounded">
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  // Componente de Inventario
  const Inventory = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">
          Control de Inventario
        </h2>
        <button
          onClick={() => openModal("inventory")}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-600"
        >
          <Plus className="w-5 h-5" /> Agregar Producto
        </button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Producto
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Categoría
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Stock Actual
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Stock Mínimo
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Precio
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Estado
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {inventory.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium">{item.name}</td>
                  <td className="px-6 py-4">{item.category}</td>
                  <td className="px-6 py-4">{item.stock}</td>
                  <td className="px-6 py-4">{item.minStock}</td>
                  <td className="px-6 py-4">S/. {item.price.toFixed(2)}</td>
                  <td className="px-6 py-4">
                    {item.stock < item.minStock ? (
                      <span className="px-3 py-1 rounded-full text-xs bg-red-100 text-red-800">
                        Stock Bajo
                      </span>
                    ) : (
                      <span className="px-3 py-1 rounded-full text-xs bg-green-100 text-green-800">
                        Disponible
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button className="p-1 text-green-600 hover:bg-green-50 rounded">
                        <Edit className="w-5 h-5" />
                      </button>
                      <button className="p-1 text-red-600 hover:bg-red-50 rounded">
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  // Componente de tarjeta del dashboard
  const DashboardCard = ({ icon, title, value, color }) => (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm">{title}</p>
          <p className="text-2xl font-bold mt-2">{value}</p>
        </div>
        <div className={`${color} text-white p-3 rounded-lg`}>{icon}</div>
      </div>
    </div>
  );

  const openModal = (type, item = null) => {
    setModalType(type);
    setEditItem(item);
    setShowModal(true);
  };

  const renderContent = () => {
    switch (currentModule) {
      case "dashboard":
        return <Dashboard />;
      case "patients":
        return <Patients />;
      case "appointments":
        return <Appointments />;
      case "inventory":
        return <Inventory />;
      case "reports":
        return (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Reportes y Análisis
            </h2>
            <p className="text-gray-600">Módulo de reportes en desarrollo...</p>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside
        className={`${sidebarOpen ? "w-64" : "w-20"
          } bg-blue-900 text-white transition-all duration-300 flex flex-col`}
      >
        <div className="p-4 flex items-center justify-between border-b border-blue-800">
          {sidebarOpen && <h1 className="text-xl font-bold">Doctor Colitas</h1>}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-blue-800 rounded"
          >
            {sidebarOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <NavItem
            icon={<Activity />}
            text="Dashboard"
            active={currentModule === "dashboard"}
            onClick={() => setCurrentModule("dashboard")}
            collapsed={!sidebarOpen}
          />
          <NavItem
            icon={<Users />}
            text="Pacientes"
            active={currentModule === "patients"}
            onClick={() => setCurrentModule("patients")}
            collapsed={!sidebarOpen}
          />
          <NavItem
            icon={<Calendar />}
            text="Citas"
            active={currentModule === "appointments"}
            onClick={() => setCurrentModule("appointments")}
            collapsed={!sidebarOpen}
          />
          <NavItem
            icon={<FileText />}
            text="Historias"
            active={currentModule === "records"}
            onClick={() => setCurrentModule("records")}
            collapsed={!sidebarOpen}
          />
          <NavItem
            icon={<Package />}
            text="Inventario"
            active={currentModule === "inventory"}
            onClick={() => setCurrentModule("inventory")}
            collapsed={!sidebarOpen}
          />
          <NavItem
            icon={<DollarSign />}
            text="Facturación"
            active={currentModule === "billing"}
            onClick={() => setCurrentModule("billing")}
            collapsed={!sidebarOpen}
          />
          <NavItem
            icon={<Activity />}
            text="Reportes"
            active={currentModule === "reports"}
            onClick={() => setCurrentModule("reports")}
            collapsed={!sidebarOpen}
          />
        </nav>

        <div className="p-4 border-t border-blue-800">
          {sidebarOpen && (
            <div>
              <p className="font-medium">{user.name}</p>
              <p className="text-sm text-blue-300">{user.role}</p>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <header className="bg-white shadow-sm p-4 flex justify-between items-center">
          <h1 className="text-xl font-semibold text-gray-800">
            Sistema de Gestión Veterinaria
          </h1>
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-full relative">
              <Bell className="w-6 h-6 text-gray-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
          </div>
        </header>

        <div className="p-6">{renderContent()}</div>
      </main>
    </div>
  );
};

const NavItem = ({ icon, text, active, onClick, collapsed }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${active ? "bg-blue-800 text-white" : "text-blue-100 hover:bg-blue-800"
      }`}
  >
    <span className="w-6 h-6">{icon}</span>
    {!collapsed && <span>{text}</span>}
  </button>
);

export default VetClinicSystem;
