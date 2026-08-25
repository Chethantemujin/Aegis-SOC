import React, { useEffect, useState } from "react";

import {
    PolarArea
} from "react-chartjs-2";

import {
    Chart as ChartJS,
    RadialLinearScale,
    ArcElement,
    Tooltip,
    Legend
} from "chart.js";

import { getAgentsChart } from "../../services/api";

ChartJS.register(
    RadialLinearScale,
    ArcElement,
    Tooltip,
    Legend
);

export default function AgentChart() {

    const [chartData, setChartData] = useState(null);

    useEffect(() => {

        async function loadAgents() {

            try {

                const data = await getAgentsChart();

                setChartData({

                    labels: data.labels,

                    datasets: [

                        {

                            label: "Alerts",

                            data: data.values,

                            backgroundColor: [

                                "#2563eb",
                                "#dc2626",
                                "#16a34a",
                                "#eab308",
                                "#7c3aed",
                                "#0ea5e9",
                                "#f97316",
                                "#14b8a6"

                            ],

                            borderWidth: 1

                        }

                    ]

                });

            }

            catch (err) {

                console.error(err);

            }

        }

        loadAgents();

    }, []);

    if (!chartData) {

        return (

            <div className="chart-card">

                <h3>Top Active Agents</h3>

                <div className="chart-loading">

                    Loading...

                </div>

            </div>

        );

    }

    return (

        <div className="chart-card">

            <h3>Top Active Agents</h3>

            <div className="chart-container">

                <PolarArea

                    data={chartData}

                    options={{

                        responsive: true,

                        maintainAspectRatio: false,

                        plugins: {

                            legend: {

                                position: "bottom",

                                labels: {

                                    color: "#ffffff"

                                }

                            }

                        },

                        scales: {

                            r: {

                                ticks: {

                                    color: "#cbd5e1"

                                },

                                grid: {

                                    color: "#334155"

                                }

                            }

                        }

                    }}

                />

            </div>

        </div>

    );

}