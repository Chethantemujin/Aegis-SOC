import SeverityBadge from "./SeverityBadge";

export default function AlertDetailsModal({

    alert,

    onClose

}) {

    if (!alert) return null;

    return (

        <div className="modal-overlay">

            <div className="alert-modal">

                <div className="modal-header">

                    <h2>

                        Alert Details

                    </h2>

                    <button

                        className="close-btn"

                        onClick={onClose}

                    >

                        ✕

                    </button>

                </div>

                <div className="modal-body">

                    <div className="detail-row">

                        <strong>ID</strong>

                        <span>

                            {alert.id}

                        </span>

                    </div>

                    <div className="detail-row">

                        <strong>Agent</strong>

                        <span>

                            {alert.agent}

                        </span>

                    </div>

                    <div className="detail-row">

                        <strong>Severity</strong>

                        <SeverityBadge

                            severity={alert.severity}

                        />

                    </div>

                    <div className="detail-row">

                        <strong>Rule ID</strong>

                        <span>

                            {alert.rule_id}

                        </span>

                    </div>

                    <div className="detail-row">

                        <strong>Rule</strong>

                        <span>

                            {alert.rule_name}

                        </span>

                    </div>

                    <div className="detail-row">

                        <strong>Message</strong>

                        <span>

                            {alert.message}

                        </span>

                    </div>

                    <div className="detail-row">

                        <strong>Source IP</strong>

                        <span>

                            {alert.source_ip}

                        </span>

                    </div>

                    <div className="detail-row">

                        <strong>Location</strong>

                        <span>

                            {alert.location}

                        </span>

                    </div>

                    <div className="detail-row">

                        <strong>Timestamp</strong>

                        <span>

                            {new Date(
                                alert.timestamp
                            ).toLocaleString()}

                        </span>

                    </div>

                </div>

            </div>

        </div>

    );

}