import SeverityBadge from "./SeverityBadge";

export default function AlertTable({

    alerts,
    loading,
    error,
    onRowClick

}) {

    if (loading) {

        return (

            <div className="table-message">

                Loading alerts...

            </div>

        );

    }

    if (error) {

        return (

            <div className="table-message error">

                {error}

            </div>

        );

    }

    if (!alerts.length) {

        return (

            <div className="table-message">

                No alerts found.

            </div>

        );

    }

    return (

        <div className="alerts-table-container">

            <table className="alerts-table">

                <thead>

                    <tr>

                        <th>Time</th>
                        <th>Severity</th>
                        <th>Agent</th>
                        <th>Rule</th>
                        <th>Source IP</th>
                        <th>Location</th>

                    </tr>

                </thead>

                <tbody>

                    {alerts.map((alert) => (

                        <tr

                            key={alert.id}

                            onClick={() => onRowClick(alert)}

                        >

                            <td>

                                {new Date(
                                    alert.timestamp
                                ).toLocaleString()}

                            </td>

                            <td>

                                <SeverityBadge

                                    severity={alert.severity}

                                />

                            </td>

                            <td>

                                {alert.agent}

                            </td>

                            <td>

                                {alert.rule_name}

                            </td>

                            <td>

                                {alert.source_ip}

                            </td>

                            <td>

                                {alert.location}

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

}