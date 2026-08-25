import React, { useEffect, useState } from "react";

import {
    Bar
} from "react-chartjs-2";

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Tooltip,
    Legend
} from "chart.js";

import { getRulesChart } from "../../services/api";

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Tooltip,
    Legend
);

export default function TopRulesChart() {

    const [chartData, setChartData] = useState(null);

    useEffect(() => {

        async function loadRules() {

            try {

                const data = await getRulesChart();

                setChartData({

                    labels: data.labels,

                    datasets: [

                        {

                            label: "Alerts",

                            data: data.values,

                            backgroundColor: "#2563eb",

                            borderRadius: 6

                        }

                    ]

                });

            }

            catch (err) {

                console.error(err);

            }

        }

        loadRules();

    }, []);

    if (!chartData) {

        return (

            <div className="chart-card">

                <h3>Top Triggered Rules</h3>

                <div className="chart-loading">

                    Loading...

                </div>

            </div>

        );

    }

    return (

        <div className="chart-card">

            <h3>Top Triggered Rules</h3>

            <div className="chart-container">

                <Bar

                    data={chartData}

                    options={{

                        responsive: true,

                        maintainAspectRatio: false,

                        plugins: {

                            legend: {

                                display: false

                            }

                        },

                        scales: {

                            x: {

                                ticks: {

                                    color: "#cbd5e1"

                                },

                                grid: {

                                    color: "#334155"

                                }

                            },

                            y: {

                                beginAtZero: true,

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