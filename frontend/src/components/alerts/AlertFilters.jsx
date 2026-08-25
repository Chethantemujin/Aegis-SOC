import { Filter } from "lucide-react";

export default function AlertFilters({

    severity,
    setSeverity,

    agent,
    setAgent,

    agents

}) {

    return (

        <div className="alert-filters">

            <div className="filter-title">

                <Filter size={20} />

                <span>Filters</span>

            </div>

            <select

                value={severity}

                onChange={(e) =>
                    setSeverity(e.target.value)
                }

            >

                <option value="ALL">
                    All Severity
                </option>

                <option value="LOW">
                    Low
                </option>

                <option value="MED">
                    Medium
                </option>

                <option value="HIGH">
                    High
                </option>

                <option value="CRITICAL">
                    Critical
                </option>

            </select>

            <select

                value={agent}

                onChange={(e) =>
                    setAgent(e.target.value)
                }

            >

                {agents.map(agent => (

                    <option

                        key={agent}

                        value={agent}

                    >

                        {agent === "ALL"

                            ? "All Agents"

                            : agent}

                    </option>

                ))}

            </select>

            <button

                className="clear-btn"

                onClick={() => {

                    setSeverity("ALL");

                    setAgent("ALL");

                }}

            >

                Clear Filters

            </button>

        </div>

    );

}