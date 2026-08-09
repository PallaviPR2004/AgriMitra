from flask import Flask, render_template, redirect, url_for, request, jsonify, session

import urllib.parse
import urllib.request
import json

from database import (
    create_tables,
    register_user,
    login_user,
    get_user,
    update_user,
    add_expense,
    get_expenses,
    delete_expense
)


app = Flask(__name__)

app.secret_key = "agrimitra_secret_key"

create_tables()


# ==========================
# Home
# ==========================

@app.route("/")
def index():
    return render_template("index.html")


# ==========================
# Authentication
# ==========================

@app.route("/login", methods=["GET", "POST"])
def login():

    if request.method == "POST":

        data = request.get_json()

        mobile = data.get("mobile")
        password = data.get("password")

        user = login_user(mobile, password)

        if user:

            session["mobile"] = user["mobile"]

            return jsonify({
                "success": True
            })

        return jsonify({
            "success": False,
            "message": "Invalid Mobile Number or Password"
        })

    return render_template("login.html")


# ==========================
# Register
# ==========================

@app.route("/register", methods=["GET", "POST"])
def register():

    if request.method == "POST":

        if request.is_json:

            data = request.get_json()

            fullname = data.get("fullname")
            mobile = data.get("mobile")
            state = data.get("state")
            language = data.get("language")
            password = data.get("password")

        else:

            fullname = request.form.get("fullname")
            mobile = request.form.get("mobile")
            state = request.form.get("state")
            language = request.form.get("language")
            password = request.form.get("password")

        success = register_user(
            fullname,
            mobile,
            state,
            language,
            password
        )

        if request.is_json:

            if success:

                return jsonify({
                    "success": True,
                    "message": "Registration Successful"
                })

            return jsonify({
                "success": False,
                "message": "Mobile Number Already Registered"
            })

        else:

            if success:
                return redirect(url_for("login"))

            return "Mobile Number Already Registered"

    return render_template("register.html")


# ==========================
# OpenStreetMap State Search
# ==========================

@app.route("/search-state")
def search_state():

    query = request.args.get("q", "").strip()

    # If nothing was entered
    if not query:
        return jsonify([])

    try:

        # Prepare OpenStreetMap/Nominatim search
        params = urllib.parse.urlencode({
            "format": "json",
            "q": query + ", India",
            "countrycodes": "in",
            "featuretype": "state",
            "limit": 5,
            "addressdetails": 1
        })

        url = "https://nominatim.openstreetmap.org/search?" + params

        # Identify the application to Nominatim
        req = urllib.request.Request(
            url,
            headers={
                "User-Agent": "AgriMitra Agriculture Application/1.0"
            }
        )

        # Send request to OpenStreetMap
        with urllib.request.urlopen(req, timeout=10) as response:

            data = json.loads(
                response.read().decode("utf-8")
            )

        return jsonify(data)

    except Exception as error:

        print("OpenStreetMap Error:", error)

        return jsonify({
            "success": False,
            "message": "Unable to search location"
        }), 500


# ==========================
# Logout
# ==========================

@app.route("/logout")
def logout():

    session.clear()

    return redirect(url_for("login"))


# ==========================
# Dashboard
# ==========================

@app.route("/dashboard")
def dashboard():

    if "mobile" not in session:
        return redirect(url_for("login"))

    user = get_user(session["mobile"])

    return render_template(
        "dashboard.html",
        user=user
    )


# ==========================
# Agriculture Pages
# ==========================

@app.route("/weather")
def weather():

    return render_template("weather.html")


@app.route("/crop")
def crop():

    return render_template("crop.html")


@app.route("/fertilizer")
def fertilizer():

    return render_template("fertilizer.html")


@app.route("/pest-report")
def pest_report():

    return render_template("pest-report.html")


# ==========================
# Expense Tracker
# ==========================

@app.route("/expenses")
def expenses():

    if "mobile" not in session:
        return redirect(url_for("login"))

    expense_list = get_expenses(
        session["mobile"]
    )

    return render_template(
        "expenses.html",
        expenses=expense_list
    )


# ==========================
# Add Expense
# ==========================

@app.route("/add-expense", methods=["POST"])
def add_expense_route():

    if "mobile" not in session:

        return jsonify({
            "success": False,
            "message": "Please Login First"
        })

    data = request.get_json()

    add_expense(
        session["mobile"],
        data.get("category"),
        data.get("amount"),
        data.get("date")
    )

    return jsonify({
        "success": True
    })


# ==========================
# Get Expenses
# ==========================

@app.route("/get-expenses")
def get_expenses_route():

    if "mobile" not in session:
        return jsonify([])

    expense_list = get_expenses(
        session["mobile"]
    )

    result = []

    for expense in expense_list:

        result.append({
            "id": expense["id"],
            "category": expense["category"],
            "amount": expense["amount"],
            "date": expense["date"]
        })

    return jsonify(result)


# ==========================
# Delete Expense
# ==========================

@app.route("/delete-expense/<int:expense_id>", methods=["POST"])
def delete_expense_route(expense_id):

    delete_expense(expense_id)

    return jsonify({
        "success": True
    })


# ==========================
# Market
# ==========================

@app.route("/market")
def market():

    return render_template("market.html")


# ==========================
# Government Schemes
# ==========================

@app.route("/schemes")
def schemes():

    return render_template("schemes.html")


# ==========================
# Profile
# ==========================

@app.route("/profile")
def profile():

    if "mobile" not in session:
        return redirect(url_for("login"))

    user = get_user(
        session["mobile"]
    )

    return render_template(
        "profile.html",
        user=user
    )


# ==========================
# Update Profile
# ==========================

@app.route("/update-profile", methods=["POST"])
def update_profile():

    if "mobile" not in session:

        return jsonify({
            "success": False,
            "message": "Please Login First"
        })

    data = request.get_json()

    success = update_user(
        session["mobile"],
        data.get("fullname"),
        data.get("state"),
        data.get("language")
    )

    return jsonify({
        "success": success
    })


# ==========================
# Settings
# ==========================

@app.route("/settings")
def settings():

    return render_template("settings.html")


# ==========================
# Error Page
# ==========================

@app.errorhandler(404)
def page_not_found(error):

    return render_template("404.html"), 404


# ==========================
# Run App
# ==========================

if __name__ == "__main__":

    app.run(
        host="0.0.0.0",
        port=5000,
        debug=True
    )