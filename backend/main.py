from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import pandas as pd
import openpyxl
from io import StringIO

from utils.chart_generator import generate_chart_config
from utils.ai_service import get_chart_recommendations, get_ai_insights
from utils.profiling import detect_column_types, compute_basic_stats, compute_distributions


app = FastAPI(
     title="Dashboard AI API",
    description="AI-powered data profiling and visualization API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # or restrict to your Next.js domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
MAX_FILE_SIZE = 10 * 1024 * 1024  # 10 MB
ALLOWED_CONTENT_TYPES = [
    "text/csv",
    "application/vnd.ms-excel",
    "application/csv",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",  # .xlsx
    "application/vnd.ms-excel.sheet.macroEnabled.12"  # .xlsm
    ]


@app.get("/")
async def root():
    """Health check endpoint"""
    return {
        "status": "ok",
        "message": "Dashboard AI API is running",
        "version": "1.0.0"
    }



@app.post('/upload-csv')

async def upload_csv(file: UploadFile = File(...)):
    if not (file.filename.endswith('.csv') or file.filename.endswith('.xlsx') or file.filename.endswith('.xls')):
        raise HTTPException(status_code=400, detail='Only CSV,xls,xlsx files are accepted')
    
    #  Validate MIME type
    if file.content_type not in ALLOWED_CONTENT_TYPES:
        raise HTTPException(status_code=400,  detail=f"Invalid content type: {file.content_type}. Expected CSV format")
    
    try:

        contents  = await file.read()

        if len(contents) > MAX_FILE_SIZE:
            raise HTTPException(
                status_code=413,
                detail=f"File too large. Maximum size is {MAX_FILE_SIZE / (1024*1024):.0f}MB"
            )
        if file.filename.endswith('.csv'):

            try: 
                decoded = contents.decode("utf-8")
            except UnicodeDecodeError: 
                decoded = contents.decode("latin-1")
            
            df = pd.read_csv(StringIO(decoded))

        elif file.filename.endswith(('.xlsx', '.xls')):
            from io import BytesIO
            try:
                df = pd.read_excel(BytesIO(contents),engine='openpyxl')
            except Exception as e:
                try: 
                    df = pd.read_excel(BytesIO(contents), engine='xlrd')
                except:
                    raise HTTPException(
                status_code=400,
                detail=f"Failed to parse Excel file: {str(e)}"
            )

        
        else:
            raise HTTPException(
            status_code=400,
            detail="Unsupported file format"
            )
           
        df.columns = df.columns.str.strip().str.replace('"', '').str.replace("'", "")

        if df.empty:
            raise HTTPException(status_code=400, detail="Empty CSV uploaded")

        if len(df.columns) == 0:
            raise HTTPException(
                status_code=400,
                detail="CSV file has no columns"
            )
        
        
        column_types = detect_column_types(df)
        stats = compute_basic_stats(df,column_types)
        distributions = compute_distributions(df,column_types)
        
        try:
            suggestions = get_chart_recommendations(column_types, stats)
            print("this is the error after get chart recommendationss" + suggestions[0].get("chart_type"))

            for suggestion in suggestions:
                if isinstance(suggestion, dict) and not suggestion.get("error"):
                    chart_config = generate_chart_config(suggestion,df)
                    suggestion["chart_config"] = chart_config

            insights = get_ai_insights(column_types,stats,distributions)
        except Exception as e:
            print(f"AI suggestion failed: {e}")
            suggestions = []  # Fail gracefully
            insights =[]


        response = {
           "status": "success",
            "message": "CSV profiled successfully",
            "metadata": {
                "filename": file.filename,
                "rows": int(df.shape[0]),
                "columns": int(df.shape[1]),
                "file_size_bytes": len(contents),
            },
            "column_types": column_types,
            "statistics": stats,
            "distributions": distributions,
            "preview": df.head(10).to_dict(orient="records"),
            "suggestions": suggestions,
            "insights": insights,
        }
        return JSONResponse(
            content = response, status_code=200,)
    
    except pd.errors.ParserError as e:
        raise HTTPException(
            status_code=400,
            detail=f"Failed to parse CSV file: {str(e)}"
        )
    
    except HTTPException:
        # Re-raise HTTP exceptions as-is
        raise

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error procesing this file: {str(e)}")


@app.get("/health")
async def health_check():
    """Detailed health check endpoint"""
    return {
        "status": "healthy",
        "service": "dashboard-ai-backend",
        "max_file_size_mb": MAX_FILE_SIZE / (1024 * 1024),
    }