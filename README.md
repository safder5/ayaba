# 🚀 **Ayaba — AI-Powered Data Profiling & Visualization**

Ayaba is an intelligent data analysis platform that transforms raw CSV/XLS/XLSX files into clean insights, recommended charts, and structured dashboards — powered by Python, FastAPI, Next.js, and LLMs.

Upload your dataset, let the system validate it instantly, analyze it with Pandas, generate AI-driven visualizations, and build dashboards effortlessly.

---

## ✨ **Features**

### 🔍 **1. File Upload & Validation**

- Drag & drop file upload (CSV, XLSX, XLS)
- Instant client-side validation
- Lightweight backend schema validation
- Sample preview shown before analysis

### 📊 **2. Automatic Data Profiling**

- Column type detection (numeric, categorical, datetime, mixed)
- Summary statistics
- Distribution detection
- Missing values analysis
- Multi-format Excel support

### 🤖 **3. AI-Generated Chart Recommendations**

Powered by OpenAI or Claude:

- Suggests 5–7 visualizations tailored to your dataset
- Includes chart type, x-axis, y-axis, priority & insights
- JSON-formatted for deterministic rendering

### 🧠 **4. AI-Generated Insights**

- Sends dataset statistics to LLM
- Returns 3–5 concise insights about trends, anomalies, patterns
- Great for dashboards, presentations, and reports

### 🎛 **5. Interactive Dashboard Layout**

- Modern grid-based layout (CSS Grid + Flexbox)
- Displays chart suggestion cards
- Select/deselect visualizations
- Future: interactive charts (Plotly), HTML export

### 🗃 **6. Database Storage (Planned)**

- Persist each uploaded dataset
- View old dashboards
- Multi-file history per user

---

## 🏗 **Tech Stack**

### **Frontend**

- Next.js 15 (App Router)
- React-dropzone for file upload
- TypeScript
- TailwindCSS
- ShadCN UI (optional)
- Recharts / Plotly (for rendering charts later)

### **Backend**

- FastAPI (Python 3.9+)
- Pandas
- OpenPyXL / xlrd for Excel support
- Pydantic
- SQLAlchemy (optional for DB)
- Uvicorn

### **AI Providers**

- OpenAI (`gpt-4o-mini`, `gpt-4o`)
- Anthropic (`claude-3-haiku`, `claude-3-sonnet`)

---

## 📁 **Monorepo Structure**

```
ayaba/
│
├── backend/
│   ├── main.py
│   ├── utils/
│   │   ├── ai_service.py        # chart recommendations
│   │   ├── ai_insights.py       # insights generator
│   │   └── data_profiler.py     # dataset profiling
│   ├── routes/
│   ├── database.py
│   ├── requirements.txt
│   └── .env        # ignored
│
├── frontend/
│   ├── app/
│   │   ├── dashboard/
│   │   │   ├── page.tsx
│   │   │   ├── components/
│   │   │   │   ├── FileUpload.tsx
│   │   │   │   └── ChartCard.tsx
│   ├── public/
│   ├── package.json
│   └── .env.local   # ignored
│
├── .gitignore
└── README.md
```

---

## 🚀 **Getting Started**

### **1. Clone the repo**

```bash
git clone https://github.com/<your-username>/ayaba.git
cd ayaba
```

---

### **2. Backend Setup (FastAPI)**

#### Create a virtual environment:

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
```

#### Install dependencies:

```bash
pip install -r requirements.txt
```

#### Run backend:

```bash
uvicorn main:app --reload
```

Backend will start at:

```
http://127.0.0.1:8000
```

---

### **3. Frontend Setup (Next.js)**

```bash
cd frontend
npm install
npm run dev
```

Frontend will start at:

```
http://localhost:3000
```

---

## 🔐 **Environment Variables**

### Backend (`backend/.env`)

```
OPENAI_API_KEY=sk-...
ANTHROPIC_API_KEY=sk-ant-...
```

### Frontend (`frontend/.env.local`)

```
NEXT_PUBLIC_BACKEND_URL=http://127.0.0.1:8000
```

---

## 📦 **Planned Features**

- User accounts + login
- Save datasets + dashboards to DB
- Full Plotly-powered dashboard generator
- AI-powered natural-language querying over the dataset
- Export dashboard as downloadable HTML
- Scheduled refresh / re-analysis

---

## 🤝 **Contributing**

PRs are welcome!
Open issues, request features, or contribute improvements.

---

## 📄 License

MIT License — free for personal & commercial use.

---

# ⭐ If you want → I can also generate:

- A better README with screenshots & gifs
- A logo + branding
- Project tagline
- A GitHub description + tags
- A professional release roadmap

Just say: **“Improve README with branding”** or **“Add screenshots section”**.
