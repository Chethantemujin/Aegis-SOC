import React, { useEffect, useState } from "react";
import { getThreatIntel } from "../../services/api";

export default function LatestThreatsTable() {

    const [threats, setThreats] = useState([]);

    useEffect(() => {

        loadThreats();

    }, []);

    async function loadThreats() {

        try {

            const data = await getThreatIntel();

            setThreats(data.latest || []);

        }

        catch (err) {

            console.log(err);

        }

    }

    return (

        <div className="threat-card latest-threats">

            <h2>Latest Threats</h2>

            <table className="threat-table">

                <thead>

                    <tr>

                        <th>Time</th>
                        <th>Source IP</th>
                        <th>Severity</th>
                        <th>Attack Type</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        threats.map((item, index) => (

                            <tr key={index}>

                                <td>{item.timestamp}</td>

                                <td>{item.ip}</td>

                                <td>

                                    <span className={`severity ${item.severity.toLowerCase()}`}>

                                        {item.severity}

                                    </span>

                                </td>

                                <td>{item.rule}</td>

                            </tr>

                        ))

                    }

                </tbody>

            </table>

        </div>

    );

}