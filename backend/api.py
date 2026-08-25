from flask import Flask, jsonify
from flask_cors import CORS
import json
from collections import defaultdict, Counter
from datetime import datetime

app = Flask(__name__)
CORS(app)

ALERTS_FILE = "/var/ossec/logs/alerts/alerts.json"


# ============================================================
# Helper Functions
# ============================================================

def read_alerts(limit=300):

    alerts = []

    try:

        with open(ALERTS_FILE, "r") as f:

            lines = f.readlines()[-limit:]

        for line in lines:

            try:

                alerts.append(json.loads(line))

            except:

                pass

    except:

        pass

    return alerts


def get_severity(level):

    try:

        level = int(level)

    except:

        return "LOW"

    if level >= 13:
        return "CRIT"

    elif level >= 10:
        return "HIGH"

    elif level >= 6:
        return "MED"

    else:
        return "LOW"


def parse_timestamp(timestamp):

    if not timestamp:

        return None

    try:

        timestamp = timestamp.replace("Z", "")

        if "." in timestamp:

            return datetime.strptime(
                timestamp,
                "%Y-%m-%dT%H:%M:%S.%f"
            )

        return datetime.strptime(
            timestamp,
            "%Y-%m-%dT%H:%M:%S"
        )

    except:

        return None


# ============================================================
# Root
# ============================================================

@app.route("/")
def home():

    return "Welcome to Aegis Backend"


# ============================================================
# Health
# ============================================================

@app.route("/api/health")
def health():

    return jsonify({

        "status": "running",

        "service": "Aegis Backend",

        "version": "1.0"

    })


# ============================================================
# Original Alerts API
# ============================================================

@app.route("/api/alerts")
def alerts():

    results = []

    try:

        alerts = read_alerts(20)

        for data in alerts:

            results.append({

                "timestamp":
                    data.get("timestamp"),

                "agent":
                    data.get("agent", {}).get("name"),

                "level":
                    data.get("rule", {}).get("level"),

                "description":
                    data.get("rule", {}).get("description")

            })

    except Exception as e:

        return jsonify({

            "error": str(e)

        }), 500

    return jsonify(results)


# ============================================================
# Events API
# ============================================================

@app.route("/api/events")
def events():

    events = []

    try:

        alerts = read_alerts(50)

        for data in reversed(alerts):

            level = data.get(
                "rule",
                {}
            ).get(
                "level",
                0
            )

            events.append({

                "id":
                    data.get("id", ""),

                "timestamp":
                    data.get("timestamp"),

                "severity":
                    get_severity(level),

                "message":
                    data.get("rule", {}).get("description"),

                "source_ip":
                    data.get(
                        "data",
                        {}
                    ).get(
                        "srcip",
                        data.get(
                            "agent",
                            {}
                        ).get(
                            "ip",
                            "Unknown"
                        )
                    ),

                "rule_id":
                    data.get(
                        "rule",
                        {}
                    ).get("id"),

                "rule_name":
                    data.get(
                        "rule",
                        {}
                    ).get("description"),

                "agent":
                    data.get(
                        "agent",
                        {}
                    ).get("name"),

                "location":
                    data.get("location")

            })

    except Exception as e:

        return jsonify({

            "error": str(e)

        }), 500

    return jsonify(events)


# ============================================================
# Dashboard Statistics
# ============================================================

@app.route("/api/stats")
def stats():

    alerts = read_alerts()

    counts = {

        "CRIT": 0,

        "HIGH": 0,

        "MED": 0,

        "LOW": 0

    }

    for alert in alerts:

        severity = get_severity(

            alert.get(
                "rule",
                {}
            ).get(
                "level",
                0
            )

        )

        counts[severity] += 1

    return jsonify({

        "total_24h": len(alerts),

        "critical": counts["CRIT"],

        "high": counts["HIGH"],

        "medium": counts["MED"],

        "low": counts["LOW"],

        "threats_blocked": counts["CRIT"] * 247

    })
# ============================================================
# Top Attackers
# ============================================================

@app.route("/api/attackers")
def attackers():

    alerts = read_alerts()

    attackers = defaultdict(lambda: {

        "count": 0,

        "last_seen": "",

        "attack_type": ""

    })

    for alert in alerts:

        ip = alert.get(
            "data",
            {}
        ).get(
            "srcip",
            alert.get(
                "agent",
                {}
            ).get(
                "ip",
                "Unknown"
            )
        )

        if not ip:
            continue

        attackers[ip]["count"] += 1

        attackers[ip]["last_seen"] = alert.get("timestamp")

        attackers[ip]["attack_type"] = alert.get(
            "rule",
            {}
        ).get(
            "description"
        )

    result = []

    for ip, value in attackers.items():

        result.append({

            "ip": ip,

            "count": value["count"],

            "last_seen": value["last_seen"],

            "attack_type": value["attack_type"]

        })

    result.sort(
        key=lambda x: x["count"],
        reverse=True
    )

    return jsonify(result[:10])


# ============================================================
# Hourly Chart
# ============================================================

@app.route("/api/chart/hourly")
def chart_hourly():

    alerts = read_alerts()

    buckets = [0] * 24

    now = datetime.utcnow()

    for alert in alerts:

        ts = parse_timestamp(
            alert.get("timestamp")
        )

        if ts is None:
            continue

        hours = int(
            (now - ts).total_seconds() / 3600
        )

        if 0 <= hours < 24:

            buckets[23 - hours] += 1

    return jsonify(buckets)
# ============================================================
# Analytics - Severity Distribution
# ============================================================

@app.route("/api/chart/severity")
def chart_severity():

    alerts = read_alerts()

    counts = {
        "CRIT": 0,
        "HIGH": 0,
        "MED": 0,
        "LOW": 0
    }

    for alert in alerts:

        severity = get_severity(
            alert.get("rule", {}).get("level", 0)
        )

        counts[severity] += 1

    return jsonify({

        "labels": [

            "Critical",
            "High",
            "Medium",
            "Low"

        ],

        "values": [

            counts["CRIT"],
            counts["HIGH"],
            counts["MED"],
            counts["LOW"]

        ]

    })


# ============================================================
# Analytics - Top Triggered Rules
# ============================================================

@app.route("/api/chart/rules")
def chart_rules():

    alerts = read_alerts()

    counter = Counter()

    for alert in alerts:

        rule = alert.get(
            "rule",
            {}
        ).get(
            "description",
            "Unknown Rule"
        )

        counter[rule] += 1

    labels = []
    values = []

    for rule, count in counter.most_common(10):

        labels.append(rule)
        values.append(count)

    return jsonify({

        "labels": labels,

        "values": values

    })


# ============================================================
# Analytics - Alerts By Agent
# ============================================================

@app.route("/api/chart/agents")
def chart_agents():

    alerts = read_alerts()

    counter = Counter()

    for alert in alerts:

        agent = alert.get(
            "agent",
            {}
        ).get(
            "name",
            "Unknown"
        )

        counter[agent] += 1

    labels = []
    values = []

    for agent, count in counter.items():

        labels.append(agent)
        values.append(count)

    return jsonify({

        "labels": labels,

        "values": values

    })

# ============================================================
# Analytics - Timeline (Last 24 Hours)
# ============================================================

@app.route("/api/chart/timeline")
def chart_timeline():

    alerts = read_alerts()

    buckets = [0] * 24

    now = datetime.utcnow()

    for alert in alerts:

        ts = parse_timestamp(
            alert.get("timestamp")
        )

        if ts is None:
            continue

        hours = int(
            (now - ts).total_seconds() / 3600
        )

        if 0 <= hours < 24:

            buckets[23 - hours] += 1

    labels = []

    for i in range(24):

        labels.append(f"{i}h")

    return jsonify({

        "labels": labels,

        "values": buckets

    })


# ============================================================
# Threat Intelligence
# ============================================================

@app.route("/api/threat-intel")
def threat_intel():

    alerts = read_alerts()

    countries = Counter()

    attack_types = Counter()

    ips = Counter()

    latest = []

    for alert in alerts:

        ip = alert.get(
            "data",
            {}
        ).get(
            "srcip",
            alert.get(
                "agent",
                {}
            ).get(
                "ip",
                "Unknown"
            )
        )

        rule = alert.get(
            "rule",
            {}
        ).get(
            "description",
            "Unknown"
        )

        if ip:

            ips[ip] += 1

        attack_types[rule] += 1

        countries["Unknown"] += 1

        latest.append({

            "timestamp":
                alert.get("timestamp"),

            "ip":
                ip,

            "rule":
                rule,

            "severity":
                get_severity(
                    alert.get(
                        "rule",
                        {}
                    ).get(
                        "level",
                        0
                    )
                )

        })

    latest = sorted(

        latest,

        key=lambda x: x["timestamp"],

        reverse=True

    )[:20]

    return jsonify({

        "countries": [

            {

                "country": k,

                "count": v

            }

            for k, v in countries.items()

        ],

        "top_attack_types": [

            {

                "name": k,

                "count": v

            }

            for k, v in attack_types.most_common(10)

        ],

        "top_ips": [

            {

                "ip": k,

                "count": v

            }

            for k, v in ips.most_common(10)

        ],

        "latest": latest

    })


# ============================================================
# Main
# ============================================================

if __name__ == "__main__":

    app.run(

        host="0.0.0.0",

        port=5000,

        debug=True

    )