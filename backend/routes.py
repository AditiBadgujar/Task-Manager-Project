from flask import Blueprint, request, jsonify
from models import Task, db
from flask_login import login_required, current_user

tasks = Blueprint('tasks', __name__)

@tasks.route('/tasks', methods=['GET'])
@login_required
def get_tasks():
    task_list = Task.query.filter_by(user_id=current_user.id).all()
    return jsonify([{
        "id": t.id,
        "title": t.title,
        "description": t.description,
        "status": t.status
    } for t in task_list])

@tasks.route('/tasks', methods=['POST'])
@login_required
def create_task():
    data = request.get_json()
    task = Task(title=data['title'], description=data['description'],
                status=data.get('status', 'Pending'), user_id=current_user.id)
    db.session.add(task)
    db.session.commit()
    return jsonify({"message": "Task created successfully"})

@tasks.route('/tasks/<int:id>', methods=['PUT'])
@login_required
def update_task(id):
    task = Task.query.get_or_404(id)
    if task.user_id != current_user.id:
        return jsonify({"error": "Unauthorized"}), 403
    data = request.get_json()
    task.title = data['title']
    task.description = data['description']
    task.status = data['status']
    db.session.commit()
    return jsonify({"message": "Task updated successfully"})

@tasks.route('/tasks/<int:id>', methods=['DELETE'])
@login_required
def delete_task(id):
    task = Task.query.get_or_404(id)
    if task.user_id != current_user.id:
        return jsonify({"error": "Unauthorized"}), 403
    db.session.delete(task)
    db.session.commit()
    return jsonify({"message": "Task deleted successfully"})
