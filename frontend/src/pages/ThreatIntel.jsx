import React from "react";

import CountriesTable from "../components/threatintel/CountriesTable";
import LatestThreatsTable from "../components/threatintel/LatestThreatsTable";

import "../styles/threatintel.css";

export default function ThreatIntel() {

    return (

        <div className="threatintel-page">

            <div className="page-header">

                <h1>Threat Intelligence</h1>

                <p>
                    Live threat intelligence from Wazuh events
                </p>

            </div>

            <div className="threatintel-grid">

                <CountriesTable />

                <LatestThreatsTable />

            </div>

        </div>

    );

}