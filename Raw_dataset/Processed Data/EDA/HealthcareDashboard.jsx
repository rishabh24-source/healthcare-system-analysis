import React, { useState } from "react";

// Healthcare Dashboard - Single-file React component (Tailwind CSS)
// - Default export: HealthcareDashboard
// - Uses Tailwind utility classes (no imports required here)
// - Mock data included

export default function HealthcareDashboard() {
  const [activePage, setActivePage] = useState("dashboard");
  const [patients] = useState(samplePatients);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [appointments, setAppointments] = useState(sampleAppointments);
  const [showNewAppt, setShowNewAppt] = useState(false);

  function openPatient(patient) {
    setSelectedPatient(patient);
    setActivePage("patient");
  }

  function addAppointment(e) {
    e.preventDefault();
    const form = e.target;
    const newAppt = {
      id: Date.now(),
      patientName: form.patientName.value,
      date: form.date.value,
      time: form.time.value,
      reason: form.reason.value,
      status: "Scheduled",
    };
    setAppointments((a) => [newAppt, ...a]);
    setShowNewAppt(false);
    form.reset();
  }

  return (
    <div className="min-h-screen bg-gray-50 flex text-gray-800">
      <aside className="w-72 bg-white border-r p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-500 flex items-center justify-center text-white font-bold">HC</div>
          <div>
            <h1 className="font-semibold">HealthCare Pro</h1>
            <p className="text-xs text-gray-500">Clinic Dashboard</p>
          </div>
        </div>

        <nav className="space-y-1">
          <NavItem label="Dashboard" active={activePage === "dashboard"} onClick={() => setActivePage("dashboard")} />
          <NavItem label="Patients" active={activePage === "patients"} onClick={() => setActivePage("patients")} />
          <NavItem label="Appointments" active={activePage === "appointments"} onClick={() => setActivePage("appointments")} />
          <NavItem label="Analytics" active={activePage === "analytics"} onClick={() => setActivePage("analytics")} />
          <NavItem label="Settings" active={activePage === "settings"} onClick={() => setActivePage("settings")} />
        </nav>

        <div className="mt-10 text-xs text-gray-500">
          <p className="font-semibold">Clinic Info</p>
          <p className="mt-2">Open: Mon - Sat</p>
          <p>Address: 42 Care Street, New Town</p>
        </div>
      </aside>

      <main className="flex-1 p-6">
        <Header onAdd={() => setShowNewAppt(true)} />

        <div className="mt-6">
          {activePage === "dashboard" && (
            <DashboardView patients={patients} appointments={appointments} onOpenPatient={openPatient} />
          )}

          {activePage === "patients" && (
            <PatientsView patients={patients} onOpenPatient={openPatient} />
          )}

          {activePage === "appointments" && (
            <AppointmentsView appointments={appointments} onOpenPatient={openPatient} />
          )}

          {activePage === "analytics" && <AnalyticsView appointments={appointments} patients={patients} />}

          {activePage === "settings" && <SettingsView />}

          {activePage === "patient" && selectedPatient && (
            <PatientDetailView patient={selectedPatient} onBack={() => setActivePage("patients")} />
          )}
        </div>
      </main>

      {/* New Appointment Modal */}
      {showNewAppt && (
        <Modal onClose={() => setShowNewAppt(false)} title="Create Appointment">
          <form onSubmit={addAppointment} className="space-y-4">
            <div>
              <label className="text-sm">Patient name</label>
              <input name="patientName" required className="w-full mt-1 p-2 border rounded" list="patient-list" />
              <datalist id="patient-list">
                {patients.map((p) => (
                  <option key={p.id} value={`${p.name}`} />
                ))}
              </datalist>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm">Date</label>
                <input required name="date" type="date" className="w-full mt-1 p-2 border rounded" />
              </div>
              <div>
                <label className="text-sm">Time</label>
                <input required name="time" type="time" className="w-full mt-1 p-2 border rounded" />
              </div>
            </div>
            <div>
              <label className="text-sm">Reason</label>
              <input name="reason" className="w-full mt-1 p-2 border rounded" />
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setShowNewAppt(false)} className="px-4 py-2 rounded border">Cancel</button>
              <button type="submit" className="px-4 py-2 rounded bg-indigo-600 text-white">Create</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}

function Header({ onAdd }) {
  return (
    <div className="flex items-center justify-between">
      <h2 className="text-2xl font-semibold">Overview</h2>
      <div className="flex items-center gap-3">
        <div className="text-sm text-gray-600">Dr. Sharma</div>
        <button onClick={onAdd} className="px-4 py-2 rounded bg-green-600 text-white">New Appointment</button>
      </div>
    </div>
  );
}

function NavItem({ label, active, onClick }) {
  return (
    <button onClick={onClick} className={`w-full flex items-center gap-3 p-2 rounded ${active ? "bg-indigo-50 text-indigo-700" : "text-gray-700 hover:bg-gray-50"}`}>
      <span className="w-3 h-3 rounded-full bg-indigo-200" />
      <span className="flex-1 text-left">{label}</span>
    </button>
  );
}

function DashboardView({ patients, appointments, onOpenPatient }) {
  const upcoming = appointments.slice(0, 4);
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <StatCard title="Total Patients" value={patients.length} />
        <StatCard title="Appointments Today" value={appointments.filter(a => a.date === todayDate()).length} />
        <StatCard title="Active Doctors" value={4} />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded shadow-sm">
          <h3 className="font-semibold mb-3">Upcoming Appointments</h3>
          <ul className="space-y-3">
            {upcoming.map((a) => (
              <li key={a.id} className="flex items-center justify-between">
                <div>
                  <div className="font-medium">{a.patientName}</div>
                  <div className="text-xs text-gray-500">{a.date} • {a.time}</div>
                </div>
                <div className="text-sm text-gray-600">{a.status}</div>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white p-4 rounded shadow-sm">
          <h3 className="font-semibold mb-3">Recent Patients</h3>
          <div className="space-y-2">
            {patients.slice(0, 6).map((p) => (
              <div key={p.id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-sm">{initials(p.name)}</div>
                  <div>
                    <div className="font-medium">{p.name}</div>
                    <div className="text-xs text-gray-500">{p.age} yrs • {p.gender}</div>
                  </div>
                </div>
                <button onClick={() => onOpenPatient(p)} className="text-sm text-indigo-600">Open</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value }) {
  return (
    <div className="bg-white p-4 rounded shadow-sm flex items-center justify-between">
      <div>
        <div className="text-sm text-gray-500">{title}</div>
        <div className="text-2xl font-semibold">{value}</div>
      </div>
      <div className="text-4xl opacity-20">+</div>
    </div>
  );
}

function PatientsView({ patients, onOpenPatient }) {
  return (
    <div>
      <h3 className="font-semibold mb-4">Patients</h3>
      <div className="bg-white rounded shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-3 text-xs text-gray-500">Name</th>
              <th className="p-3 text-xs text-gray-500">Age</th>
              <th className="p-3 text-xs text-gray-500">Gender</th>
              <th className="p-3 text-xs text-gray-500">Last Visit</th>
              <th className="p-3 text-xs text-gray-500">Actions</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((p) => (
              <tr key={p.id} className="border-t">
                <td className="p-3">{p.name}</td>
                <td className="p-3">{p.age}</td>
                <td className="p-3">{p.gender}</td>
                <td className="p-3">{p.lastVisit}</td>
                <td className="p-3"><button onClick={() => onOpenPatient(p)} className="text-indigo-600 text-sm">Details</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AppointmentsView({ appointments, onOpenPatient }) {
  return (
    <div>
      <h3 className="font-semibold mb-4">Appointments</h3>
      <div className="bg-white rounded shadow-sm p-4">
        <ul className="space-y-3">
          {appointments.map((a) => (
            <li key={a.id} className="flex items-center justify-between">
              <div>
                <div className="font-medium">{a.patientName}</div>
                <div className="text-xs text-gray-500">{a.date} • {a.time} — {a.reason}</div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-sm text-gray-600">{a.status}</div>
                <button onClick={() => onOpenPatient({ name: a.patientName, id: a.patientName })} className="text-indigo-600 text-sm">Open</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function AnalyticsView({ appointments, patients }) {
  // For a simple single-file component we won't import chart libraries.
  // Instead render summary tiles and a simple bars-like list.
  const byStatus = appointments.reduce((acc, a) => { acc[a.status] = (acc[a.status] || 0) + 1; return acc; }, {});

  return (
    <div className="space-y-6">
      <h3 className="font-semibold">Analytics</h3>
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded shadow-sm">
          <div className="text-sm text-gray-500">Appointments</div>
          <div className="text-2xl font-semibold">{appointments.length}</div>
        </div>
        <div className="bg-white p-4 rounded shadow-sm">
          <div className="text-sm text-gray-500">Patients</div>
          <div className="text-2xl font-semibold">{patients.length}</div>
        </div>
        <div className="bg-white p-4 rounded shadow-sm">
          <div className="text-sm text-gray-500">No-shows</div>
          <div className="text-2xl font-semibold">{byStatus["No-show"] || 0}</div>
        </div>
      </div>

      <div className="bg-white p-4 rounded shadow-sm">
        <h4 className="font-medium mb-3">Appointment Status Breakdown</h4>
        <div className="space-y-2">
          {Object.entries(byStatus).map(([k, v]) => (
            <div key={k} className="flex items-center justify-between">
              <div className="text-sm">{k}</div>
              <div className="text-sm font-semibold">{v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SettingsView() {
  return (
    <div className="bg-white p-6 rounded shadow-sm">
      <h3 className="font-semibold mb-4">Settings</h3>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm">Clinic Name</label>
          <input className="w-full mt-1 p-2 border rounded" defaultValue="HealthCare Pro" />
        </div>
        <div>
          <label className="text-sm">Time zone</label>
          <select className="w-full mt-1 p-2 border rounded">
            <option>Asia/Kolkata</option>
            <option>UTC</option>
          </select>
        </div>
      </div>
    </div>
  );
}

function PatientDetailView({ patient, onBack }) {
  return (
    <div className="bg-white p-6 rounded shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div>
          <button onClick={onBack} className="text-sm text-gray-500">← Back</button>
          <h3 className="text-xl font-semibold mt-2">{patient.name}</h3>
          <div className="text-sm text-gray-500">{patient.age} yrs • {patient.gender}</div>
        </div>
        <div>
          <div className="text-sm text-gray-500">Patient ID</div>
          <div className="font-mono">{patient.id}</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2">
          <div className="mb-4 bg-gray-50 p-4 rounded">
            <h4 className="font-medium mb-2">Medical History</h4>
            <p className="text-sm text-gray-600">{patient.history || "No major conditions recorded."}</p>
          </div>

          <div className="bg-white p-4 rounded shadow-sm">
            <h4 className="font-medium mb-2">Vitals</h4>
            <div className="grid grid-cols-3 gap-3">
              <div className="p-3 bg-gray-50 rounded">
                <div className="text-xs text-gray-500">BP</div>
                <div className="font-semibold">{patient.vitals.bp}</div>
              </div>
              <div className="p-3 bg-gray-50 rounded">
                <div className="text-xs text-gray-500">Pulse</div>
                <div className="font-semibold">{patient.vitals.pulse}</div>
              </div>
              <div className="p-3 bg-gray-50 rounded">
                <div className="text-xs text-gray-500">Temp</div>
                <div className="font-semibold">{patient.vitals.temp}°C</div>
              </div>
            </div>
          </div>
        </div>

        <aside className="space-y-4">
          <div className="bg-white p-4 rounded shadow-sm">
            <h5 className="text-sm text-gray-500">Contact</h5>
            <div className="mt-2">{patient.contact}</div>
          </div>

          <div className="bg-white p-4 rounded shadow-sm">
            <h5 className="text-sm text-gray-500">Insurance</h5>
            <div className="mt-2 text-sm text-gray-600">{patient.insurance || "Not provided"}</div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Modal({ children, onClose, title }) {
  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-40">
      <div className="bg-white w-full max-w-md p-6 rounded shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-semibold">{title}</h4>
          <button onClick={onClose} className="text-gray-500">✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

// ----------------------
// Helpers + Mock Data
// ----------------------

function initials(name) {
  return name.split(" ").map(s => s[0]).slice(0,2).join("");
}

function todayDate() {
  const d = new Date();
  const mm = String(d.getMonth()+1).padStart(2,'0');
  const dd = String(d.getDate()).padStart(2,'0');
  return `${d.getFullYear()}-${mm}-${dd}`;
}

const samplePatients = [
  { id: "P-1001", name: "Aarav Kumar", age: 28, gender: "Male", lastVisit: "2025-10-02", contact: "+91 98765 43210", insurance: "HealthFirst", history: "Asthma (mild)", vitals: { bp: "120/80", pulse: 76, temp: 36.7 } },
  { id: "P-1002", name: "Meera Joshi", age: 34, gender: "Female", lastVisit: "2025-11-01", contact: "+91 91234 56789", insurance: "CarePlus", history: "Type II Diabetes", vitals: { bp: "130/85", pulse: 82, temp: 36.5 } },
  { id: "P-1003", name: "Rohit Singh", age: 45, gender: "Male", lastVisit: "2025-09-20", contact: "+91 99876 54321", insurance: "", history: "Hypertension", vitals: { bp: "140/90", pulse: 88, temp: 36.8 } },
  { id: "P-1004", name: "Sana Verma", age: 52, gender: "Female", lastVisit: "2025-08-15", contact: "+91 90123 45678", insurance: "MediCare", history: "Arthritis", vitals: { bp: "125/78", pulse: 74, temp: 36.6 } },
  { id: "P-1005", name: "Kabir Khan", age: 22, gender: "Male", lastVisit: "2025-11-06", contact: "+91 88900 11223", insurance: "BasicCare", history: "No major history", vitals: { bp: "118/76", pulse: 70, temp: 36.4 } }
];

const sampleAppointments = [
  { id: 1, patientName: "Kabir Khan", date: todayDate(), time: "09:30", reason: "Check-up", status: "Scheduled" },
  { id: 2, patientName: "Meera Joshi", date: "2025-11-14", time: "11:00", reason: "Follow-up", status: "Scheduled" },
  { id: 3, patientName: "Rohit Singh", date: "2025-11-15", time: "14:00", reason: "BP Issues", status: "Scheduled" },
  { id: 4, patientName: "Aarav Kumar", date: "2025-11-20", time: "16:00", reason: "Asthma Review", status: "Scheduled" }
];
