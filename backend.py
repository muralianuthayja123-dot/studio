from flask import Flask, request, jsonify

app = Flask(__name__)

latest_data = {
    "bpm": None,
    "spo2": None,
    "temp": None
}

@app.route("/data", methods=["POST"])
def receive_data():
    global latest_data
    latest_data = request.json
    print("Received:", latest_data)
    return jsonify({"status": "ok"})

@app.route("/get_data", methods=["GET"])
def get_data():
    return jsonify(latest_data)

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)

    