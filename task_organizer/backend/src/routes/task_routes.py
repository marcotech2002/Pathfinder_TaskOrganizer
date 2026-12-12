from datetime import datetime

from flask import Blueprint, request, jsonify
from pydantic import ValidationError
from sqlalchemy import select
from sqlalchemy.exc import SQLAlchemyError
from src import db_session
from src.models.task import Task
from src.schemas.task_schemas import (
    TaskCreateRequest, TaskResponse, TaskUpdateRequest
)
from flask_jwt_extended import get_jwt_identity
from flask_jwt_extended import jwt_required

task_bp = Blueprint("task_bp", __name__, url_prefix='/api/tasks')


@task_bp.route("/", methods=['GET'])
@jwt_required()
def get_tasks():
    try:
        current_user = int(get_jwt_identity())

        stmt = select(Task).filter_by(user_id=current_user)
        tasks = db_session.scalars(stmt).all()

        result = [
            TaskResponse.model_validate(task).model_dump(mode='json')
            for task in tasks
        ]

        return jsonify(result), 200

    except SQLAlchemyError as e:
        db_session.rollback()
        return jsonify({
            "error": "Error during database access.",
            "details": str(e)
        }), 500

    except Exception as e:
        db_session.rollback()
        return jsonify({
            "error": "Internal server error",
            "details": str(e)
        }), 500


@task_bp.route("/<int:task_id>", methods=['GET'])
@jwt_required()
def get_task_by_id(task_id):
    try:
        current_user = int(get_jwt_identity())

        stmt = select(Task).filter_by(id=task_id, user_id=current_user)
        task = db_session.scalars(stmt).first()

        if not task:
            return jsonify({
                "error": "Task not found."
            }), 404

        result = TaskResponse.model_validate(task).model_dump(mode='json')

        return jsonify(result), 200

    except SQLAlchemyError as e:
        db_session.rollback()
        return jsonify({
            "error": "Error during database access.",
            "details": str(e)
        }), 500

    except Exception as e:
        db_session.rollback()
        return jsonify({
            "error": "Internal server error",
            "details": str(e)
        }), 500


@task_bp.route("/", methods=['POST'])
@jwt_required()
def create_task():
    try:
        current_user = int(get_jwt_identity())

        payload = request.get_json() or {}
        task_dto = TaskCreateRequest.model_validate(payload)
        task_model = Task(**task_dto.model_dump())

        task_model.user_id = current_user

        db_session.add(task_model)
        db_session.commit()
        db_session.refresh(task_model)

        task_response = TaskResponse.model_validate(task_model)
        return jsonify(task_response.model_dump(mode="json")), 201

    except ValidationError as e:
        return jsonify({
            "error": "Validation error",
            "details": e.errors()
        }), 400

    except SQLAlchemyError as e:
        db_session.rollback()
        return jsonify({
            "error": "Error during database access.",
            "details": str(e)
        }), 500

    except Exception as e:
        db_session.rollback()
        return jsonify({
            "error": "Internal server error",
            "details": str(e)
        }), 500


@task_bp.route("/<int:task_id>", methods=['PATCH'])
@jwt_required()
def update_task(task_id):
    try:
        current_user = int(get_jwt_identity())

        stmt = select(Task).filter_by(id=task_id, user_id=current_user)
        task_model = db_session.scalars(stmt).first()

        if not task_model:
            return jsonify({"error": "Task not found."}), 404

        payload = request.get_json() or {}
        task_dto = TaskUpdateRequest.model_validate(payload)

        if task_dto.completed:
            task_model.completion_date = datetime.now()
        else:
            task_model.completion_date = None

        update_data = task_dto.model_dump(exclude_unset=True)

        if not update_data:
            return jsonify({
                "error": "No fields provided for update."
            }), 400

        for key, value in update_data.items():
            setattr(task_model, key, value)

        db_session.commit()
        db_session.refresh(task_model)

        task_response = TaskResponse.model_validate(task_model)
        return jsonify(task_response.model_dump(mode="json")), 200

    except ValidationError as e:
        return jsonify({
            "error": "Validation error",
            "details": e.errors()
        }), 400

    except SQLAlchemyError as e:
        db_session.rollback()
        return jsonify({
            "error": "Error during database access.",
            "details": str(e)
        }), 500

    except Exception as e:
        db_session.rollback()
        return jsonify({
            "error": "Internal server error",
            "details": str(e)
        }), 500


@task_bp.route("/<int:task_id>", methods=['DELETE'])
@jwt_required()
def delete_task(task_id):
    try:
        current_user = int(get_jwt_identity())

        stmt = select(Task).filter_by(id=task_id, user_id=current_user)
        task = db_session.scalars(stmt).first()

        if not task:
            return jsonify({
                "error": "Task not found."
            }), 404

        db_session.delete(task)
        db_session.commit()
        return jsonify({"message": "Task deleted successfully!"}), 200

    except SQLAlchemyError as e:
        db_session.rollback()
        return jsonify({
            "error": "Error during database access.",
            "details": str(e)
        }), 500

    except Exception as e:
        db_session.rollback()
        return jsonify({
            "error": "Internal server error",
            "details": str(e)
        }), 500
