import os
import sys
# DON'T CHANGE THIS !!!
sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))

from flask import Flask, send_from_directory
from flask_cors import CORS
from src.models.client import db, Client, Invoice, Payment
from src.routes.auth import auth_bp
from src.routes.client import client_bp
from src.routes.contact import contact_bp
from datetime import datetime, date

app = Flask(__name__, static_folder=os.path.join(os.path.dirname(__file__), 'static'))
app.config['SECRET_KEY'] = 'veloxnet_secret_key_2024'

CORS(app, supports_credentials=True)

app.register_blueprint(auth_bp, url_prefix='/api/auth')
app.register_blueprint(client_bp, url_prefix='/api/client')
app.register_blueprint(contact_bp, url_prefix='/api')

# Configuração do banco de dados: caminho corrigido para ficar na mesma pasta que o main.py
basedir = os.path.abspath(os.path.dirname(__file__))
app.config['SQLALCHEMY_DATABASE_URI'] = f'sqlite:///{os.path.join(basedir, "database", "app.db")}'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db.init_app(app)

def create_sample_data():
    if Client.query.first():
        return

    client = Client(
        username='demo',
        email='demo@veloxnet.com',
        full_name='Juan Carlos Pérez',
        phone='+54 11 1234-5678',
        address='Av. Rivadavia 1234, CABA',
        plan='Familiar',
        status='Activo',
        install_date=date(2023, 6, 15)
    )
    client.set_password('123456')

    db.session.add(client)
    db.session.commit()

    invoices_data = [
        {'number': '2024-01', 'amount': 12900, 'due_date': date(2024, 1, 15), 'status': 'Pagada', 'paid_date': date(2024, 1, 15)},
        {'number': '2023-12', 'amount': 12900, 'due_date': date(2023, 12, 15), 'status': 'Pagada', 'paid_date': date(2023, 12, 15)},
        {'number': '2023-11', 'amount': 12900, 'due_date': date(2023, 11, 15), 'status': 'Pagada', 'paid_date': date(2023, 11, 15)},
        {'number': '2023-10', 'amount': 12900, 'due_date': date(2023, 10, 15), 'status': 'Pagada', 'paid_date': date(2023, 10, 15)},
        {'number': '2024-02', 'amount': 12900, 'due_date': date(2024, 2, 15), 'status': 'Pendiente', 'paid_date': None}
    ]

    for invoice_data in invoices_data:
        invoice = Invoice(
            client_id=client.id,
            invoice_number=invoice_data['number'],
            amount=invoice_data['amount'],
            due_date=invoice_data['due_date'],
            paid_date=invoice_data['paid_date'],
            status=invoice_data['status'],
            description=f"Mensalidade do plano {client.plan}"
        )
        db.session.add(invoice)
        db.session.commit()

        if invoice_data['status'] == 'Pagada':
            payment = Payment(
                invoice_id=invoice.id,
                amount=invoice_data['amount'],
                payment_method='Tarjeta',
                transaction_id=f"TXN{invoice_data['number'].replace('-', '')}001",
                payment_date=datetime.combine(invoice_data['paid_date'], datetime.min.time()),
                status='Completado'
            )
            db.session.add(payment)
            db.session.commit()

with app.app_context():
    db.create_all()
    create_sample_data()

@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve(path):
    static_folder_path = app.static_folder
    if static_folder_path is None:
        return "Static folder not configured", 404

    if path != "" and os.path.exists(os.path.join(static_folder_path, path)):
        return send_from_directory(static_folder_path, path)
    else:
        index_path = os.path.join(static_folder_path, 'index.html')
        if os.path.exists(index_path):
            return send_from_directory(static_folder_path, 'index.html')
        else:
            return "index.html not found", 404

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)