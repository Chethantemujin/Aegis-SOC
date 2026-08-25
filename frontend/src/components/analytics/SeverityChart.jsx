import React, { useEffect, useState } from "react";

import {
    Doughnut
} from "react-chartjs-2";

import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend
} from "chart.js";

import { getSeverityChart } from "../../services/api";

ChartJS.register(
    ArcElement,
    Tooltip,
    Legend
);

export default function SeverityChart() {

    const [chartData, setChartData] = useState(null);

    useEffect(() => {

        async function loadChart() {

            try {

                const data = await getSeverityChart();

                setChartData({

                    labels: data.labels,

                    datasets: [

                        {

                            label: "Alerts",

                            data: data.values,

                            backgroundColor: [

                                "#dc2626",
                                "#f97316",
                                "#facc15",
                                "#3b82f6"

                            ],

                            borderWidth: 2,

                            borderColor: "#111827"

                        }

                    ]

                });

            }

            catch (err) {

                console.error(err);

            }

        }

        loadChart();

    }, []);

    if (!chartData) {

        return (

            <div className="chart-card">

                <h3>Severity Distribution</h3>

                <div className="chart-loading">

                    Loading...

                </div>

            </div>

        );

    }

    return (

        <div className="chart-card">

            <h3>Severity Distribution</h3>

            <div className="chart-container">

                <Doughnut

                    data={chartData}

                    options={{

                        responsive: true,

                        maintainAspectRatio: false,

                        plugins: {

                            legend: {

                                position: "bottom",

                                labels: {

                                    color: "#ffffff",

                                    padding: 20

                                }

                            }

                        }

                    }}

                />

            </div>

        </div>

    );

}