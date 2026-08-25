import React, { useEffect, useState } from "react";
import { ShieldAlert, ShieldCheck, AlertTriangle, Activity, BarChart3 } from "lucide-react";
import { getStats } from "../../services/api";

export default function AnalyticsCards() {

    const [stats, setStats] = useState(null);

    useEffect(() => {

        async function loadStats() {

            const data = await getStats();

            setStats(data);

        }

        loadStats();

    }, []);

    if (!stats) {

        return (

            <div className="analytics-loading">

                Loading analytics...

            </div>

        );

    }

    return (

        <div className="analytics-cards">

            <div className="analytics-card">

                <BarChart3 size={28} />

                <div>

                    <h3>Total Alerts</h3>

                    <h2>{stats.total_24h}</h2>

                </div>

            </div>

            <div className="analytics-card critical">

                <ShieldAlert size={28} />

                <div>

                    <h3>Critical</h3>

                    <h2>{stats.critical}</h2>

                </div>

            </div>

            <div className="analytics-card high">

                <AlertTriangle size={28} />

                <div>

                    <h3>High</h3>

                    <h2>{stats.high}</h2>

                </div>

            </div>

            <div className="analytics-card medium">

                <Activity size={28} />

                <div>

                    <h3>Medium</h3>

                    <h2>{stats.medium}</h2>

                </div>

            </div>

            <div className="analytics-card low">

                <ShieldCheck size={28} />

                <div>

                    <h3>Low</h3>

                    <h2>{stats.low}</h2>

                </div>

            </div>

        </div>

    );

}