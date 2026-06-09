from flask import Flask, render_template, request, redirect, session, url_for, flash, jsonify
import os
from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import generate_password_hash, check_password_hash
import re


app = Flask(__name__)
app.secret_key = "secret"  # Used to keep session secure

app.config["SQLALCHEMY_DATABASE_URI"] = os.environ.get("DATABASE_URL")
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db = SQLAlchemy(app)

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)

    username = db.Column(db.String(80), unique=True, nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password = db.Column(db.String(200), nullable=False)

    progress = db.Column(db.JSON, default=list)
    badges = db.Column(db.JSON, default=list)

with app.app_context():
    db.create_all()

@app.route("/signup", methods=["GET", "POST"])
def signup():
    if request.method == "POST":
        username = request.form["username"].strip()
        email = request.form["email"].strip().lower()
        password = request.form["password"]

        if not re.match(r"^[a-zA-Z0-9_]{3,20}$", username):
            flash("Username must be 3–20 characters")
            return redirect("/signup")

        if User.query.filter_by(username=username).first():
            flash("Username already exists")
            return redirect("/signup")

        if User.query.filter_by(email=email).first():
            flash("Email already registered")
            return redirect("/signup")

        hashed_pw = generate_password_hash(password)

        new_user = User(
            username=username,
            email=email,
            password=hashed_pw,
            progress=[],
            badges=[]
        )

        db.session.add(new_user)
        db.session.commit()

        flash("Signup successful!")
        return redirect("/login")

    return render_template("index.html")

@app.route("/login", methods=["GET", "POST"])
def login():
    if request.method == "POST":
        username = request.form["username"].strip()
        password = request.form["password"]

        user = User.query.filter_by(username=username).first()

        if user and check_password_hash(user.password, password):
            session["username"] = user.username
            return redirect("/dashboard")

        flash("Invalid username or password")
        return redirect("/login")

    return render_template("index.html")    

@app.route("/dashboard")
def dashboard():
    if "username" not in session:
        return redirect("/login")

    user = User.query.filter_by(username=session["username"]).first()
    return render_template(
        "dashboard.html",
        username=user.username,
        progress=user.progress or []
    )


@app.route("/update-progress", methods=["POST"])
def update_progress():
    if "username" not in session:
        return jsonify({"error": "User not logged in"}), 401

    data = request.get_json()

    user = User.query.filter_by(username=session["username"]).first()

    new_entry = {
        "course": data.get("course"),
        "module": data.get("module"),
        "lesson": data.get("lesson"),
        "status": data.get("status", "complete")
    }

    progress = user.progress or []

    # check duplicate
    exists = any(
        p["course"] == new_entry["course"] and
        p["module"] == new_entry["module"] and
        p["lesson"] == new_entry["lesson"]
        for p in progress
    )

    if not exists:
        progress.append(new_entry)

    user.progress = progress
    db.session.commit()

    return jsonify({"message": "Progress updated"})

@app.route("/lessons")
def lessons():
    if "username" not in session:
        return redirect("/login")
    user = User.query.filter_by(username=session["username"]).first()
    progress = user.progress or []
    return render_template("lessons.html", progress=progress)

@app.route("/profile")
def profile():
    if "username" not in session:
        return redirect("/login")

    user = User.query.filter_by(username=session["username"]).first()

    completed_count = len([
        p for p in (user.progress or [])
        if p.get("status") == "complete"
    ])

    return render_template(
        "profile.html",
        username=user.username,
        email=user.email,
        completed_count=completed_count,
        badges=user.badges or []
    )
@app.route("/<page>")
def serve_page(page):
    print("📂 User tried to access:", page)
    allowed_pages = [
        "challenges", "community",
        "lesson-player-tags", "lesson-player-forms", "lesson-player-intro",
        "lesson-player-structure", "lesson-player-box-models",
        "lesson-player-colors", "lesson-player-selectors", "lesson-player-css-intro",
        "lesson-player-js-intro", "lesson-player-js-variables"
    ]

    if page in allowed_pages:
        try:
            return render_template(f"{page}.html")
        except Exception as e:
            return f"⚠️ Template found but error rendering it: {e}", 500

    return f"❌ Page '{page}' not found", 404

# Optional homepage route
@app.route("/")
def home():
    return redirect("/login")





if __name__ == "__main__":
    app.run(debug=True)
