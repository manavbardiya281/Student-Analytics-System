import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.ensemble import RandomForestClassifier
import joblib

# Load dataset (export from Google Forms CSV)
data = pd.read_csv("student_data.csv")

# Features
X = data[['study_hours', 'sleep_hours', 'screen_time', 'attendance']]

# Targets
y_cgpa = data['cgpa']
y_stress = data['stress_level']
y_backlog = data['backlog']

# Train-test split
X_train, X_test, y_train_cgpa, y_test_cgpa = train_test_split(X, y_cgpa, test_size=0.2)
_, _, y_train_stress, y_test_stress = train_test_split(X, y_stress, test_size=0.2)
_, _, y_train_backlog, y_test_backlog = train_test_split(X, y_backlog, test_size=0.2)

# Models
cgpa_model = LinearRegression()
stress_model = RandomForestClassifier()
backlog_model = RandomForestClassifier()

# Train
cgpa_model.fit(X_train, y_train_cgpa)
stress_model.fit(X_train, y_train_stress)
backlog_model.fit(X_train, y_train_backlog)

# Save models
joblib.dump(cgpa_model, "cgpa_model.pkl")
joblib.dump(stress_model, "stress_model.pkl")
joblib.dump(backlog_model, "backlog_model.pkl")

print("Models trained and saved!")