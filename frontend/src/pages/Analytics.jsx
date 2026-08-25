import React from "react";

import AnalyticsCards from "../components/analytics/AnalyticsCards";
import SeverityChart from "../components/analytics/SeverityChart";
import TimelineChart from "../components/analytics/TimelineChart";
import TopRulesChart from "../components/analytics/TopRulesChart";
import AgentChart from "../components/analytics/AgentChart";

import "../styles/analytics.css";

export default function Analytics() {

    return (

        <div className="analytics-page">

            <div className="page-header">

                <h1>Security Analytics</h1>

                <p>
                    Visual analysis of security events from the Wazuh Manager
                </p>

            </div>

            <AnalyticsCards />

            <div className="analytics-grid">

                <SeverityChart />

                <TimelineChart />

                <TopRulesChart />

                <AgentChart />

            </div>

        </div>

    );

}