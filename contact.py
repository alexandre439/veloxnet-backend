from flask import Blueprint, request, jsonify
from datetime import datetime
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart

contact_bp = Blueprint('contact', __name__)

@contact_bp.route('/contact', methods=['POST'])
def submit_contact():
    """Endpoint para processar formulário de contato"""
    try:
        data = request.get_json()
        
        # Validar campos obrigatórios
        required_fields = ['name', 'email', 'subject', 'message']
        for field in required_fields:
            if not data.get(field):
                return jsonify({'error': f'Campo {field} é obrigatório'}), 400
        
        # Extrair dados do formulário
        name = data.get('name')
        email = data.get('email')
        phone = data.get('phone', '')
        subject = data.get('subject')
        message = data.get('message')
        service_type = data.get('serviceType', 'residential')
        
        # Simular envio de email (em produção, configurar SMTP real)
        contact_data = {
            'id': f"CONTACT_{datetime.now().strftime('%Y%m%d%H%M%S')}",
            'name': name,
            'email': email,
            'phone': phone,
            'subject': subject,
            'message': message,
            'service_type': service_type,
            'submitted_at': datetime.now().isoformat(),
            'status': 'received'
        }
        
        # Aqui você poderia salvar no banco de dados ou enviar por email
        # Por enquanto, apenas retornamos sucesso
        
        return jsonify({
            'message': 'Sua mensagem foi enviada com sucesso! Entraremos em contato em breve.',
            'contact_id': contact_data['id']
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@contact_bp.route('/quote', methods=['POST'])
def request_quote():
    """Endpoint para solicitar orçamento"""
    try:
        data = request.get_json()
        
        # Validar campos obrigatórios
        required_fields = ['name', 'email', 'address', 'plan']
        for field in required_fields:
            if not data.get(field):
                return jsonify({'error': f'Campo {field} é obrigatório'}), 400
        
        # Extrair dados da solicitação
        name = data.get('name')
        email = data.get('email')
        phone = data.get('phone', '')
        address = data.get('address')
        plan = data.get('plan')
        notes = data.get('notes', '')
        
        # Simular processamento da solicitação
        quote_data = {
            'id': f"QUOTE_{datetime.now().strftime('%Y%m%d%H%M%S')}",
            'name': name,
            'email': email,
            'phone': phone,
            'address': address,
            'plan': plan,
            'notes': notes,
            'submitted_at': datetime.now().isoformat(),
            'status': 'pending',
            'estimated_price': get_plan_price(plan)
        }
        
        return jsonify({
            'message': 'Sua solicitação de orçamento foi recebida! Entraremos em contato para agendar a visita técnica.',
            'quote': quote_data
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500


def get_plan_price(plan):
    """Retorna o preço do plano"""
    prices = {
        'Básico': 8500,
        'Familiar': 12900,
        'Premium': 18500
    }
    return prices.get(plan, 0)


@contact_bp.route('/coverage-check', methods=['POST'])
def check_coverage():
    """Endpoint para verificar cobertura em uma área"""
    try:
        data = request.get_json()
        
        if not data.get('address'):
            return jsonify({'error': 'Endereço é obrigatório'}), 400
        
        address = data.get('address')
        
        # Simular verificação de cobertura
        # Em produção, isso consultaria um sistema real de cobertura
        coverage_areas = [
            'Buenos Aires', 'CABA', 'Córdoba', 'Rosario', 'Mendoza',
            'Mar del Plata', 'Bariloche', 'Salta', 'Neuquén'
        ]
        
        has_coverage = any(area.lower() in address.lower() for area in coverage_areas)
        
        result = {
            'address': address,
            'has_coverage': has_coverage,
            'message': 'Área com cobertura disponível!' if has_coverage else 'Área ainda não coberta. Entraremos em contato quando expandirmos para sua região.',
            'estimated_installation': '24-48 horas' if has_coverage else 'A definir',
            'checked_at': datetime.now().isoformat()
        }
        
        return jsonify(result), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@contact_bp.route('/newsletter', methods=['POST'])
def subscribe_newsletter():
    """Endpoint para inscrição na newsletter"""
    try:
        data = request.get_json()
        
        if not data.get('email'):
            return jsonify({'error': 'Email é obrigatório'}), 400
        
        email = data.get('email')
        name = data.get('name', '')
        
        # Simular inscrição na newsletter
        subscription_data = {
            'id': f"SUB_{datetime.now().strftime('%Y%m%d%H%M%S')}",
            'email': email,
            'name': name,
            'subscribed_at': datetime.now().isoformat(),
            'status': 'active'
        }
        
        return jsonify({
            'message': 'Inscrição realizada com sucesso! Você receberá nossas novidades e promoções.',
            'subscription': subscription_data
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

