# Aegis Backend

The backend for the Aegis Security Operations Center (SOC).

## Features

- Flask REST API
- Wazuh API Integration
- Live Security Events
- Threat Statistics
- Attacker Tracking
- Analytics Endpoints

## Requirements

- Python 3.11+
- Flask
- Flask-Cors
- Requests

## Installation

```bash
pip install -r requirements.txt
```

## Run

```bash
python api.py
```

The backend runs on Ubuntu Server and communicates with the Wazuh Manager.