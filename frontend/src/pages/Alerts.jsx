import { useEffect, useMemo, useState } from "react";
import { getEvents } from "../services/api";

import AlertSearch from "../components/alerts/AlertSearch";
import AlertFilters from "../components/alerts/AlertFilters";
import AlertTable from "../components/alerts/AlertTable";
import AlertPagination from "../components/alerts/AlertPagination";
import AlertDetailsModal from "../components/alerts/AlertDetailsModal";

import "../styles/alerts.css";

export default function Alerts() {

    const [alerts, setAlerts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [severity, setSeverity] = useState("ALL");
    const [agent, setAgent] = useState("ALL");

    const [currentPage, setCurrentPage] = useState(1);

    const [selectedAlert, setSelectedAlert] = useState(null);

    const alertsPerPage = 15;

    useEffect(() => {
        loadAlerts();

        const timer = setInterval(loadAlerts, 30000);

        return () => clearInterval(timer);

    }, []);

    async function loadAlerts() {

        try {

            setLoading(true);

            const data = await getEvents();

            setAlerts(data);

            setError("");

        } catch {

            setError("Unable to load alerts.");

        } finally {

            setLoading(false);

        }

    }

    const filteredAlerts = useMemo(() => {

        return alerts.filter(alert => {

            const matchesSeverity =
                severity === "ALL" ||
                alert.severity === severity;

            const matchesAgent =
                agent === "ALL" ||
                alert.agent === agent;

            const text =
                `${alert.rule_name}
                 ${alert.message}
                 ${alert.agent}
                 ${alert.source_ip}
                 ${alert.location}`
                    .toLowerCase();

            const matchesSearch =
                text.includes(search.toLowerCase());

            return (
                matchesSeverity &&
                matchesAgent &&
                matchesSearch
            );

        });

    }, [alerts, search, severity, agent]);

    const totalPages =
        Math.ceil(filteredAlerts.length / alertsPerPage);

    const pageAlerts =
        filteredAlerts.slice(

            (currentPage - 1) * alertsPerPage,

            currentPage * alertsPerPage

        );

    useEffect(() => {

        setCurrentPage(1);

    }, [search, severity, agent]);

    const agents = [

        "ALL",

        ...new Set(alerts.map(a => a.agent))

    ];

    return (

        <div className="alerts-page">

            <div className="page-header">

                <h1>Security Alerts</h1>

                <p>
                    Live alerts received from the Wazuh Manager
                </p>

            </div>

            <AlertSearch

                value={search}

                onChange={setSearch}

            />

            <AlertFilters

                severity={severity}
                setSeverity={setSeverity}

                agent={agent}
                setAgent={setAgent}

                agents={agents}

            />

            <AlertTable

                alerts={pageAlerts}

                loading={loading}

                error={error}

                onRowClick={setSelectedAlert}

            />

            <AlertPagination

                currentPage={currentPage}

                totalPages={totalPages}

                onPageChange={setCurrentPage}

            />

            {selectedAlert && (

                <AlertDetailsModal

                    alert={selectedAlert}

                    onClose={() => setSelectedAlert(null)}

                />

            )}

        </div>

    );

}