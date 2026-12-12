const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');
const DATA_DIR = path.join(__dirname, 'data');
const APPOINTMENTS_FILE = path.join(DATA_DIR, 'appointments.json');

fs.mkdirSync(DATA_DIR, { recursive: true });
if (!fs.existsSync(APPOINTMENTS_FILE)) fs.writeFileSync(APPOINTMENTS_FILE, '[]', 'utf8');

app.disable('x-powered-by');
app.use(express.json({ limit: '15kb' }));
app.use(express.static(PUBLIC_DIR));

app.get('/', (_req, res) => res.sendFile(path.join(PUBLIC_DIR, 'index.html')));
app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

app.post('/api/appointments', (req, res) => {
  const { name, phone, department, date, time, message = '' } = req.body || {};
  const required = [name, phone, department, date, time];
  if (!required.every(v => typeof v === 'string' && v.trim())) {
    return res.status(400).json({ error: 'Please complete all required fields.' });
  }
  if (!/^[0-9+()\s-]{8,18}$/.test(phone.trim())) {
    return res.status(400).json({ error: 'Please enter a valid phone number.' });
  }

  const item = {
    id: `STS-${Date.now()}`,
    name: name.trim().slice(0, 80),
    phone: phone.trim().slice(0, 25),
    department: department.trim().slice(0, 60),
    date: date.trim().slice(0, 20),
    time: time.trim().slice(0, 20),
    message: typeof message === 'string' ? message.trim().slice(0, 400) : '',
    status: 'Pending',
    createdAt: new Date().toISOString()
  };

  try {
    const list = JSON.parse(fs.readFileSync(APPOINTMENTS_FILE, 'utf8'));
    list.push(item);
    fs.writeFileSync(APPOINTMENTS_FILE, JSON.stringify(list, null, 2), 'utf8');
    return res.status(201).json({ success: true, message: 'Request saved. The clinic will need to contact you to confirm the appointment.', appointmentId: item.id });
  } catch (err) {
    console.error('Unable to save appointment:', err.message);
    return res.status(500).json({ error: 'We could not save your request. Please call the clinic.' });
  }
});

app.use((err, _req, res, _next) => {
  console.error(err.message);
  res.status(400).json({ error: 'Invalid request. Please check the form and try again.' });
});

app.listen(PORT, () => console.log(`Skin to Smiles is running at http://localhost:${PORT}`));
