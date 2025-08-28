from flask import Flask,request,jsonify
from flask_sqlalchemy import SQLAlchemy
from sqlalchemy.exc import IntegrityError
from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt_identity,decode_token, get_jwt
import os
from flask_cors import CORS
from datetime import datetime,timedelta

app = Flask(__name__)
app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///chatbot.db"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

CORS(app, origins="http://localhost:5173", supports_credentials=True)

db = SQLAlchemy(app)
app.config["JWT_SECRET_KEY"] = "super-secret-key"  # change this in production
app.config["JWT_ACCESS_TOKEN_EXPIRES"] = timedelta(hours=1)

jwt = JWTManager(app)


class User(db.Model):
		__tablename__ = "users"

		user_id = db.Column(db.Integer, primary_key=True)
		email = db.Column(db.String(50), unique=True, nullable=False)
		username = db.Column(db.String(50), unique=True, nullable=False)
		password = db.Column(db.String(40), nullable=False)
		def to_dict(self):
			return {
					"id": self.id,
					"username": self.username,
					"created_at": self.created_at.isoformat()
			}
    
class Chat(db.Model):
		__tablename__ = "Chats"

		chat_id = db.Column(db.Integer, primary_key=True)
		topic_name = db.Column(db.String(50),  nullable=False)
		user_id = db.Column(db.Integer, db.ForeignKey("users.user_id"), nullable=False)
            
class Message(db.Model):
    __tablename__ = "messages"
    
    msg_id = db.Column(db.Integer, primary_key=True)
    user_msg = db.Column(db.String(500), nullable=False)
    bot_response = db.Column(db.String(500), nullable=False)
    date = db.Column(db.DateTime, default=datetime.utcnow)  
    user_id = db.Column(db.Integer, db.ForeignKey("users.user_id"), nullable=False)


with app.app_context():
		db.create_all()
		print("Tables created successfully!")

@app.route("/signup", methods = ["POST"])
def signup():
			data = request.get_json() 
			username = data.get('username')
			email = data.get('email')
			password = data.get('password')
			print(f'{username} {email} {password}')
			existing_user = User.query.filter_by(email = email).first()
			if existing_user:
						return jsonify({"error" : "user already exists"}),400

			try:
					user = User(username=username, email=email, password=password)
					db.session.add(user)
					db.session.commit()
			except IntegrityError:
					db.session.rollback()
					return jsonify({"msg":"User already exists, rollback done!"})
			return jsonify("User added successfully!"),200
@app.route('/login', methods = ["POST"])
def login():
		data = request.get_json() 
		userName = data.get('username')
		password = data.get('password')
		# print(f'{username}  {password}')
		user = User.query.filter_by(  username = userName).first()
		# print(user.username)
		if not user:
			return jsonify({"error": "user doesn't exists, try signup"})
		finalUser = {
			"username": user.username,
			"email": user.email,
			"user_id": user.user_id
		}
		print(finalUser)
		access_token = create_access_token(identity= user.user_id)
		return jsonify({"token" : access_token, "msg": "Loggedin successfully", "finalUser":finalUser
		} ),200

@app.route('/getUser/<int:id>', methods=['GET'])
def getUser(id):
		user_id = id
		user_info = User.query.filter_by(user_id = user_id).first()
		if not user_info:
			return jsonify({"msg": "User doesn't exists"}),400
		user = {
			"username": user_info.username,
			"email": user_info.email,
			"user_id": user_info.user_id
		}
		return jsonify({"msg": "User details fetched","user":user }),200


@app.route('/create/<int:id>',methods=['POST'])
def createConvo(id):
	data = request.get_json() 
	topic = data.get('topic')
	user_id = id
	if (not topic or len(topic) == 0):
		return jsonify({"msg": "please enter topic name"})
	
	created_chat = Chat( topic_name = topic, user_id = user_id)
	db.session.add(created_chat)
	db.session.commit()

	return jsonify({"msg": "chat created successfully"})

@app.route('/getconvo/<int:id>', methods = ['GET'])
# @jwt_required() 
def getConvo(id):
		if not id:
					return jsonify({"msg" : "user not available"}),400
		all_convo = Chat.query.filter_by(user_id = id)
		all_chats = []
		for u in all_convo:
			dict = {
				"chat_id": u.chat_id,
				"topic": u.topic_name,
				"user_id":u.user_id
			}
			all_chats.append(dict)
		return jsonify({"msg":"chats loaded successfully", "chat":all_chats}),200


@app.route('/deleteconvo/<int:id>', methods=["DELETE"])
def deleteConvo(id):
    convo = Chat.query.filter_by(chat_id=id).first()

    if not convo:
        return jsonify({"error": "Chat not found"}), 404

    db.session.delete(convo)   
    db.session.commit()        

    return jsonify({"msg": "Chat deleted successfully"}), 200

@app.route('/edit/<int:id>', methods = ["PUT"])
def updateConvo(id):
		print(id)
		convo = Chat.query.filter_by(chat_id=id).first()
		if not convo:
				return jsonify({"error": "Chat not found"}), 404
		data = request.get_json()
		new_name = data.get('topic')
		print(new_name)
		convo.topic_name = new_name
		db.session.commit()
		return jsonify({"msg": "data updated successfully"})
		


@app.route('/getConvo/<int:id>', methods = ["GET"])
def getConvoById(id):
        convo_id = id
        convo = Chat.query.filter_by(chat_id = convo_id).first()
        if not convo:
            return jsonify({"error": "no such chat exists"})
        all_msgs = Message.query.filter_by(chat_id = convo_id).all()
        all_messages = []
        for msg in all_msgs:
                all_messages.append(msg)
        return jsonify({"chat_id": convo, "msg" : all_messages})
                
        

        
    
if __name__ == "__main__":
    app.run(debug=True, port=5000)
