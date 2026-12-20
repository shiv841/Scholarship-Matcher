from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

scholarships = [
    {"id": 1, "name": "PM Scholarship Yojana", "max_income": 250000, "min_marks": 60, "category": ["SC","ST","OBC"], "amount": 50000, "last_date": "2026-01-31"},
    {"id": 2, "name": "Merit Scholarship MP", "max_income": 600000, "min_marks": 75, "category": ["General","OBC","SC","ST"], "amount": 25000, "last_date": "2026-02-15"},
    {"id": 3, "name": "Girls Education Scholarship", "max_income": 300000, "min_marks": 50, "category": ["SC","ST","OBC","General"], "amount": 30000, "last_date": "2026-01-20"},
    {"id": 4, "name": "NSP Post Matric Scholarship", "max_income": 250000, "min_marks": 50, "category": ["SC","ST","OBC"], "amount": 40000, "last_date": "2026-02-28"},
    {"id": 5, "name": "Kisan Putra Scholarship", "max_income": 200000, "min_marks": 55, "category": ["OBC","General","SC","ST"], "amount": 20000, "last_date": "2026-01-25"},
    {"id": 6, "name": "SC/ST Special Scholarship", "max_income": 250000, "min_marks": 45, "category": ["SC","ST"], "amount": 60000, "last_date": "2026-03-10"},
    {"id": 7, "name": "OBC Welfare Scholarship", "max_income": 300000, "min_marks": 50, "category": ["OBC"], "amount": 35000, "last_date": "2026-02-20"},
    {"id": 8, "name": "EWS Scholarship", "max_income": 800000, "min_marks": 65, "category": ["General"], "amount": 45000, "last_date": "2026-03-01"},
    {"id": 9, "name": "Tribal Development Scholarship", "max_income": 200000, "min_marks": 40, "category": ["ST"], "amount": 55000, "last_date": "2026-01-30"},
    {"id": 10, "name": "Digital India Student Scholarship", "max_income": 400000, "min_marks": 70, "category": ["General","OBC","SC","ST"], "amount": 28000, "last_date": "2026-02-10"},
]

@app.route('/')
def home():
    return "Scholarship Matcher Backend Chal Raha Hai!"

@app.route('/match', methods=['POST'])
def match():
    data = request.json
    name = data.get('name', 'Student')
    phone = data.get('phone', '')
    income = data['income']
    marks = data['marks']
    category = data['category']
    
    result = []
    for s in scholarships:
        if income <= s['max_income'] and marks >= s['min_marks'] and category in s['category']:
            result.append(s)

    # SMS wala part
    if result:
        sms = f"Namaste {name}, aapko {len(result)} scholarship mili! Sabse badi: {result[0]['name']} Rs.{result[0]['amount']}, Last Date: {result[0]['last_date']}"
    else:
        sms = f"Namaste {name}, abhi koi scholarship match nahi hui. Hum SMS se batayenge jab nayi aayegi."

    print("\n--- DEMO SMS BHEJA GAYA ---")
    print("Number:", phone)
    print("Message:", sms)
    print("---------------------------\n")

    return jsonify({"matched": result, "total": len(result), "sms": sms})

if __name__ == '__main__':
    app.run(debug=True, port=5000)

   