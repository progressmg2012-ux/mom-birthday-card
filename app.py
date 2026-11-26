import os  # <-- ДОБАВИТЬ ЭТУ СТРОКУ
from flask import Flask, render_template

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/secret')
def secret():
    return render_template('secret.html')

if __name__ == '__main__':
    # ИЗМЕНИТЬ ЭТУ ЧАСТЬ
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port)