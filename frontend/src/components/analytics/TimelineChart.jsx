import React, { useEffect, useState } from "react";

import {
    Line
} from "react-chartjs-2";

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    Legend
} from "chart.js";

import { getTimelineChart } from "../../services/api";

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    Legend
);

export default function EventTimeline() {

    const [chartData, setChartData] = useState(null);

    useEffect(() => {

        async function loadTimeline() {

            try {

                const data = await getTimelineChart();

                setChartData({

                    labels: data.labels,

                    datasets: [

                        {

                            label: "Alerts",

                            data: data.values,

                            borderColor: "#3b82f6",

                            backgroundColor: "rgba(59,130,246,0.25)",

                            fill: true,

                            tension: 0.35,

                            pointRadius: 4,

                            pointHoverRadius: 6

                        }

                    ]

                });

            }

            catch (err) {

                console.error(err);

            }

        }

        loadTimeline();

    }, []);

    if (!chartData) {

        return (

            <div className="chart-card">

                <h3>Alerts Timeline</h3>

                <div className="chart-loading">

                    Loading...

                </div>

            </div>

        );

    }

    return (

        <div className="chart-card">

            <h3>Alerts Timeline</h3>

            <div className="chart-container">

                <Line

                    data={chartData}

                    options={{

                        responsive: true,

                        maintainAspectRatio: false,

                        plugins: {

                            legend: {

                                labels: {

                                    color: "#ffffff"

                                }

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