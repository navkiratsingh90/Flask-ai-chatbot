from main import app, db, User,Chat

with app.app_context():
    users = Chat.query.all()
    for u in users:
        print(f" id: {u.chat_id} topic: {u.topic_name} user:{u.user_id}")
