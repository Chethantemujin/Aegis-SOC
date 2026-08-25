export default function SeverityBadge({ severity }) {

    const level = (severity || "").toUpperCase();

    let className = "severity-badge severity-low";

    switch (level) {

        case "CRITICAL":
            className = "severity-badge severity-critical";
            break;

        case "HIGH":
            className = "severity-badge severity-high";
            break;

        case "MED":
        case "MEDIUM":
            className = "severity-badge severity-medium";
            break;

        case "LOW":
            className = "severity-badge severity-low";
            break;

        default:
            className = "severity-badge severity-low";
    }

    return (
        <span className={className}>
            {level}
        </span>
    );

}