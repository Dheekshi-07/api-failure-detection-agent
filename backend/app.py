from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route("/analyze", methods=["POST"])
def analyze_logs():

    logs = request.json["logs"]

    results = []

    for line in logs.split("\n"):

        if "500" in line:

            results.append({
                "log": line,
                "issue": "Internal Server Error",
                "reason": "Backend crashed or server overloaded",
                "fix": "Check server logs and optimize backend services",
                "severity": "High"
            })

        elif "503" in line:

            results.append({
                "log": line,
                "issue": "Service Unavailable",
                "reason": "Server temporarily unavailable",
                "fix": "Restart services and monitor traffic spikes",
                "severity": "Medium"
            })

        elif "504" in line:

            results.append({
                "log": line,
                "issue": "Gateway Timeout",
                "reason": "Server took too long to respond",
                "fix": "Optimize API response time and retry logic",
                "severity": "Critical"
            })

    return jsonify(results)

if __name__ == "__main__":
    app.run(debug=True)