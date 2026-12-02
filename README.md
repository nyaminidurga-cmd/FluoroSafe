💧 FluoroSafe – Water Quality Monitoring System

📌 About the Project

FluoroSafe is a web-based Water Quality Monitoring System designed to assess water quality based on two important parameters: pH value and Fluoride concentration.

It helps users understand the quality of water by identifying different risk levels and providing water status, possible health effects, and precautions.

🎯 Objectives

- To assess water quality using pH and fluoride levels.
- To identify different fluoride risk levels.
- To provide water quality status and precautions.
- To maintain previous water testing records.
- To provide secure user authentication and data storage.

✨ Features

- User Registration and Login
- Water Sample Location Input
- pH Level Assessment
- Fluoride Concentration Analysis
- Automatic Risk Classification
- Water Quality Status and Precautions
- Water Testing History
- Secure User-Specific Data Storage

🛠️ Technologies Used

Frontend:

- HTML
- CSS
- JavaScript

Backend and Database:

- Supabase
- Supabase Authentication
- Supabase PostgreSQL Database

⚙️ Working Process

1. Users register or log in to the application.
2. Users enter the water sample location, pH value, and fluoride concentration.
3. JavaScript validates the entered values.
4. The system analyses the parameters using predefined conditions.
5. It displays the risk level, water status, possible health effects, and precautions.
6. The analysis results are stored in the Supabase database.
7. Users can view their previous water testing records in the History section.

📊 Fluoride Classification

Fluoride Level (mg/L)| Risk Level| Status
Below 0.5| Low| Safe (Low Fluoride)
0.5 – 1.0| Low| Safe
Above 1.0 – 1.5| Medium| Use Filter
Above 1.5 – 3.0| High| Not Safe
Above 3.0| Severe| Not Safe (Severe)

🧪 pH Classification

pH Value| Classification
Below 6.5| Acidic
6.5 – 8.5| Normal
Above 8.5| Alkaline

🗄️ Database

The project uses Supabase to store water testing records.

The "water_tests" table contains:

- ID
- User ID
- Location
- pH Value
- Fluoride Concentration
- Risk Level
- Status
- Created Date and Time

Row Level Security (RLS) is implemented to restrict users to their own records.

📁 Project Structure

FluoroSafe/
│
├── index.html
├── style.css
├── script.js
├── config.js
├── schema.sql
├── bg.jpeg
└── README.md

🚀 How to Run the Project

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code.
3. Create a Supabase project.
4. Configure the Supabase URL and publishable/anon key in "config.js".
5. Execute the "schema.sql" file in the Supabase SQL Editor.
6. Open "index.html" using Live Server.
7. Register, log in, and start analysing water samples.

Note: Never expose your Supabase service-role or secret key in frontend code or GitHub.

🔮 Future Enhancements

- Integration of additional water quality parameters.
- Downloadable water testing reports.
- Graphical analysis of historical water testing records.
- Integration with real-time water quality sensors.

⚠️ Disclaimer

FluoroSafe provides an educational, rule-based water assessment using predefined thresholds. It is not a laboratory testing system or a certification of drinking-water safety. Actual drinking-water safety requires validated measurements and assessment of additional parameters.

👩‍💻 Project Title

FluoroSafe – Water Quality Monitoring System
