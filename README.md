# 🛡️ Aegis SOC
### Real-Time Security Operations Center (SOC) using React, Flask & Wazuh

![React](https://img.shields.io/badge/Frontend-React-61DAFB?logo=react)
![Flask](https://img.shields.io/badge/Backend-Flask-000000?logo=flask)
![Python](https://img.shields.io/badge/Python-3.11-blue?logo=python)
![Wazuh](https://img.shields.io/badge/SIEM-Wazuh-0266C8)
![License](https://img.shields.io/badge/License-MIT-green)

---

# 📖 Overview

Aegis SOC is a Security Operations Center (SOC) platform developed to monitor, analyze, and visualize cybersecurity events in real time.

The platform integrates the Wazuh Security Information and Event Management (SIEM) solution with a custom-built React dashboard and a Flask REST API.

Unlike the default Wazuh dashboard, Aegis SOC focuses on providing an intuitive interface for monitoring security alerts, threat analytics, attacker information, and incident response.

The project demonstrates how a SOC analyst can monitor enterprise security events using modern web technologies while leveraging the capabilities of the Wazuh Manager.

---

# 🎯 Objectives

The primary objectives of Aegis SOC are:

- Build a custom Security Operations Center dashboard.
- Integrate with the Wazuh REST API.
- Display real-time security alerts.
- Provide security analytics.
- Visualize attack trends.
- Monitor attacker IP addresses.
- Improve the usability of security monitoring.

---

# ✨ Features

## Dashboard

- Security overview
- Total alerts
- Critical alerts
- High severity alerts
- Medium severity alerts
- Low severity alerts
- Threat statistics
- Live event feed

---

## Analytics

- Hourly alert trends
- Alert severity distribution
- Threat statistics
- Attack frequency visualization

---

## Threat Intelligence

- Top attacker IP addresses
- Attack descriptions
- Latest attack activity
- Attack source tracking

---

## Incident Response

- Recent security events
- Alert details
- Event timeline
- Security investigation support

---

## Alert Rules

- Rule ID
- Rule Description
- Severity Level
- Event Source
- Agent Information

---

# 🏗 System Architecture

```
                    +---------------------------+
                    |       Wazuh Agents        |
                    +------------+--------------+
                                 |
                                 |
                                 v
                    +---------------------------+
                    |      Wazuh Manager        |
                    +------------+--------------+
                                 |
                          REST API (JSON)
                                 |
                                 |
                                 v
                    +---------------------------+
                    |      Flask Backend        |
                    |        Python API         |
                    +------------+--------------+
                                 |
                          REST API Endpoints
                                 |
                                 |
                                 v
                    +---------------------------+
                    |     React Frontend        |
                    |     Aegis Dashboard       |
                    +------------+--------------+
                                 |
                                 |
                                 v
                           SOC Analyst
```

---

# 🛠 Technology Stack

## Frontend

- React
- Vite
- JavaScript
- HTML5
- CSS3

---

## Backend

- Python
- Flask
- Flask-CORS
- Requests

---

## SIEM

- Wazuh Manager
- Wazuh REST API

---

## Operating System

### Frontend

Windows

### Backend

Ubuntu Server

---

# 📂 Project Structure

```
Aegis/
│
├── backend/
│   ├── api.py
│   ├── requirements.txt
│   ├── .env.example
│   ├── config/
│   ├── routes/
│   ├── services/
│   └── utils/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   ├── vite.config.js
│   └── README.md
│
├── .gitignore
├── LICENSE
└── README.md
```

---

# 📡 API Endpoints

The backend provides several REST API endpoints.

| Endpoint | Description |
|-----------|-------------|
| `/api/health` | Health check |
| `/api/events` | Recent security alerts |
| `/api/stats` | Security statistics |
| `/api/attackers` | Top attacker IPs |
| `/api/chart/hourly` | Hourly attack graph |

---

# ⚙ Installation

## Clone Repository

```bash
git clone https://github.com/Chethantemujin/Aegis.git
```

---

## Backend

```bash
cd backend

pip install -r requirements.txt

python api.py
```

---

## Frontend

```bash
cd frontend

npm install

npm run dev
```

---

# 🖥 Screenshots

## Dashboard

*(Add Screenshot)*

---

## Analytics

*(Add Screenshot)*

---

## Threat Intelligence

*(Add Screenshot)*

---

## Alert Rules

*(Add Screenshot)*

---

## Incident Response

*(Add Screenshot)*

---

# 🔐 Security Workflow

1. Wazuh Agents collect logs.
2. Logs are forwarded to the Wazuh Manager.
3. Wazuh analyzes events and generates alerts.
4. Flask retrieves alert information.
5. REST APIs expose processed security data.
6. React frontend displays alerts and analytics.
7. Security analysts monitor and investigate incidents.

---

# 📊 Current Capabilities

- Real-time alert monitoring
- Live dashboard
- Alert severity categorization
- Security statistics
- Hourly analytics
- Attacker identification
- Wazuh integration
- REST API backend
- Responsive frontend

---

# 🚀 Future Enhancements

The following features are planned for future versions:

- Email notifications for critical alerts
- User authentication
- Role-Based Access Control (RBAC)
- Threat Intelligence feed integration
- PDF report generation
- Advanced analytics dashboard
- Multi-agent monitoring
- Search and filtering
- Historical event analysis

---

# 🤝 Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Push the branch.
5. Open a Pull Request.

---

# 📄 License

This project is licensed under the MIT License.

---

# 👨‍💻 Author

**Chethan Kumar**

Bachelor of Engineering  
Computer Science (IoT & Cybersecurity including Blockchain Technology)

Maharaja Institute of Technology Mysore

GitHub:
https://github.com/Chethantemujin

---

# 🙏 Acknowledgements

This project makes use of the following open-source technologies:

- Wazuh
- Flask
- React
- Vite
- Python
- Open Source Security Community
