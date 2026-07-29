const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// In-Memory Database
let users = [
  { id: 1, name: "Ravi Shankar", email: "ravi@example.com", status: "Active", role: "Engineer" },
  { id: 2, name: "Ananya Sharma", email: "ananya@example.com", status: "Active", role: "Designer" }
];

// -------------------------------------------------------------
// 1. Interactive Dashboard (Root Route)
// -------------------------------------------------------------
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>DecodeLabs | API Management Engine</title>
      <script src="https://cdn.tailwindcss.com"></script>
      <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
    </head>
    <body class="bg-slate-950 text-slate-100 font-sans min-h-screen p-6 md:p-12">
      <div class="max-w-5xl mx-auto space-y-8">
        
        <!-- Header Section -->
        <div class="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-slate-800 pb-6 gap-4">
          <div>
            <div class="flex items-center space-x-3">
              <span class="px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 rounded-full text-xs font-semibold uppercase tracking-wider">Project 2 Backend Engine</span>
              <span class="flex h-2.5 w-2.5 relative">
                <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span class="text-xs text-emerald-400 font-mono">SYSTEM ONLINE</span>
            </div>
            <h1 class="text-3xl font-extrabold mt-2 tracking-tight">DecodeLabs User API Console</h1>
            <p class="text-slate-400 text-sm mt-1">RESTful Architectural System & Live Test Suite</p>
          </div>
          
          <!-- Quick Info Cards -->
          <div class="flex space-x-4">
            <div class="bg-slate-900 border border-slate-800 rounded-xl px-4 py-2 text-center">
              <span class="text-xs text-slate-400 block">HTTP Methods</span>
              <span class="text-sm font-bold text-indigo-400">GET / POST</span>
            </div>
            <div class="bg-slate-900 border border-slate-800 rounded-xl px-4 py-2 text-center">
              <span class="text-xs text-slate-400 block">Total Records</span>
              <span id="userCount" class="text-sm font-bold text-emerald-400">${users.length}</span>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <!-- Left Column: Interactive POST Form -->
          <div class="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden">
            <h2 class="text-lg font-bold mb-4 flex items-center gap-2 text-indigo-400">
              <i class="fa-solid fa-paper-plane"></i> API Ingress Gate (POST)
            </h2>
            <form id="createUserForm" class="space-y-4">
              <div>
                <label class="block text-xs font-medium text-slate-400 mb-1">Full Name</label>
                <input type="text" id="nameInput" placeholder="e.g. Rahul Verma" required class="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-indigo-500 transition">
              </div>
              <div>
                <label class="block text-xs font-medium text-slate-400 mb-1">Email Address</label>
                <input type="email" id="emailInput" placeholder="e.g. rahul@example.com" required class="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-indigo-500 transition">
              </div>
              <div>
                <label class="block text-xs font-medium text-slate-400 mb-1">Role / Designation</label>
                <input type="text" id="roleInput" placeholder="e.g. Full Stack Developer" class="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-indigo-500 transition">
              </div>
              <button type="submit" class="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-2.5 rounded-lg text-sm transition shadow-lg shadow-indigo-600/20 flex items-center justify-center gap-2">
                <i class="fa-solid fa-plus"></i> Submit Request to API
              </button>
            </form>

            <!-- Console Response Box -->
            <div id="responseBox" class="mt-4 p-3 bg-slate-950 border border-slate-800 rounded-lg hidden font-mono text-xs"></div>
          </div>

          <!-- Right Column: Live Data Feed (GET) -->
          <div class="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between">
            <div>
              <div class="flex justify-between items-center mb-4">
                <h2 class="text-lg font-bold flex items-center gap-2 text-emerald-400">
                  <i class="fa-solid fa-database"></i> Live User Directory (GET)
                </h2>
                <button onclick="fetchUsers()" class="text-xs bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded-lg transition text-slate-300">
                  <i class="fa-solid fa-rotate-right"></i> Refresh
                </button>
              </div>
              
              <div id="userList" class="space-y-3 max-h-[350px] overflow-y-auto pr-1">
                <!-- User Cards will render dynamically here -->
              </div>
            </div>
            
            <div class="mt-6 pt-4 border-t border-slate-800 flex justify-between items-center text-xs text-slate-500 font-mono">
              <span>Endpoint: /api/users</span>
              <span>Status Code: 200 OK</span>
            </div>
          </div>

        </div>

        <!-- Raw JSON API Output View -->
        <div class="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
          <h2 class="text-sm font-bold mb-3 text-slate-400 uppercase tracking-wider font-mono flex items-center gap-2">
            <i class="fa-solid fa-code"></i> Raw JSON Endpoint View (/api/users)
          </h2>
          <pre id="jsonViewer" class="bg-slate-950 p-4 rounded-xl text-emerald-400 font-mono text-xs overflow-x-auto border border-slate-800/80"></pre>
        </div>

      </div>

      <script>
        // Fetch & Render Users
        async function fetchUsers() {
          const res = await fetch('/api/users');
          const result = await res.json();
          
          document.getElementById('userCount').innerText = result.count;
          document.getElementById('jsonViewer').innerText = JSON.stringify(result, null, 2);
          
          const list = document.getElementById('userList');
          list.innerHTML = '';
          
          result.data.forEach(u => {
            list.innerHTML += \`
              <div class="bg-slate-950 border border-slate-800 p-3.5 rounded-xl flex justify-between items-center hover:border-slate-700 transition">
                <div>
                  <h4 class="font-bold text-sm text-slate-200">\${u.name}</h4>
                  <p class="text-xs text-slate-400">\${u.email}</p>
                </div>
                <div class="text-right">
                  <span class="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">\${u.role || 'Member'}</span>
                  <span class="block text-[10px] text-slate-500 mt-1 font-mono">ID: #\${u.id}</span>
                </div>
              </div>
            \`;
          });
        }

        // Handle POST Submission
        document.getElementById('createUserForm').addEventListener('submit', async (e) => {
          e.preventDefault();
          const name = document.getElementById('nameInput').value;
          const email = document.getElementById('emailInput').value;
          const role = document.getElementById('roleInput').value || "Developer";

          const res = await fetch('/api/users', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, role })
          });

          const data = await res.json();
          const box = document.getElementById('responseBox');
          box.classList.remove('hidden');

          if(res.ok) {
            box.className = "mt-4 p-3 bg-emerald-950/40 border border-emerald-800 rounded-lg font-mono text-xs text-emerald-400";
            box.innerText = "HTTP " + res.status + " Created: " + JSON.stringify(data.data);
            document.getElementById('createUserForm').reset();
            fetchUsers();
          } else {
            box.className = "mt-4 p-3 bg-rose-950/40 border border-rose-800 rounded-lg font-mono text-xs text-rose-400";
            box.innerText = "HTTP " + res.status + " Error: " + data.error;
          }
        });

        fetchUsers();
      </script>
    </body>
    </html>
  `);
});

// -------------------------------------------------------------
// 2. GET /api/users - Retrieve all users (Idempotent & Safe)
// -------------------------------------------------------------
app.get('/api/users', (req, res) => {
  res.status(200).json({
    success: true,
    count: users.length,
    data: users
  });
});

// -------------------------------------------------------------
// 3. GET /api/users/:id - Retrieve single user
// -------------------------------------------------------------
app.get('/api/users/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const user = users.find(u => u.id === userId);

  if (!user) {
    return res.status(404).json({ success: false, error: "User not found" });
  }

  res.status(200).json({ success: true, data: user });
});

// -------------------------------------------------------------
// 4. POST /api/users - Create new user with validation
// -------------------------------------------------------------
app.post('/api/users', (req, res) => {
  const { name, email, role } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      success: false,
      error: "Validation Error: Both 'name' and 'email' fields are required."
    });
  }

  if (!email.includes('@')) {
    return res.status(400).json({
      success: false,
      error: "Validation Error: Invalid email address format."
    });
  }

  const newUser = {
    id: users.length ? users[users.length - 1].id + 1 : 1,
    name,
    email,
    role: role || "Developer"
  };

  users.push(newUser);

  res.status(201).json({
    success: true,
    message: "User created successfully",
    data: newUser
  });
});

app.listen(PORT, () => {
  console.log(`🚀 DecodeLabs API running on http://localhost:${PORT}`);
});