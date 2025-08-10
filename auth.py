from flask import Blueprint, request, jsonify, session
from src.models.client import db, Client
from datetime import datetime

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/login', methods=['POST'])
def login():
    """Endpoint para login de clientes"""
    try:
        data = request.get_json()
        
        if not data or not data.get('username') or not data.get('password'):
            return jsonify({'error': 'Username e password são obrigatórios'}), 400
        
        username = data.get('username')
        password = data.get('password')
        
        # Buscar cliente por username ou email
        client = Client.query.filter(
            (Client.username == username) | (Client.email == username)
        ).first()
        
        if not client or not client.check_password(password):
            return jsonify({'error': 'Credenciais inválidas'}), 401
        
        # Criar sessão
        session['client_id'] = client.id
        session['client_username'] = client.username
        
        return jsonify({
            'message': 'Login realizado com sucesso',
            'client': client.to_dict()
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@auth_bp.route('/logout', methods=['POST'])
def logout():
    """Endpoint para logout de clientes"""
    try:
        session.clear()
        return jsonify({'message': 'Logout realizado com sucesso'}), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@auth_bp.route('/me', methods=['GET'])
def get_current_client():
    """Endpoint para obter dados do cliente logado"""
    try:
        if 'client_id' not in session:
            return jsonify({'error': 'Cliente não autenticado'}), 401
        
        client = Client.query.get(session['client_id'])
        if not client:
            return jsonify({'error': 'Cliente não encontrado'}), 404
        
        return jsonify({'client': client.to_dict()}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@auth_bp.route('/check-session', methods=['GET'])
def check_session():
    """Endpoint para verificar se há uma sessão ativa"""
    try:
        if 'client_id' in session:
            client = Client.query.get(session['client_id'])
            if client:
                return jsonify({
                    'authenticated': True,
                    'client': client.to_dict()
                }), 200
        
        return jsonify({'authenticated': False}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

