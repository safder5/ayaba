import os
import json
from typing import List, Dict,Any
from openai import OpenAI
from dotenv import load_dotenv

load_dotenv()
    
client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))


def get_chart_recommendations(column_types: Dict[str,str], statistics: Dict[str,any] ):
    """
    Uses an LLM (OpenAI or Anthropic) to recommend 5–7 visualizations
    for a dataset based on its structure and statistics.
    """
    column_names = list(column_types.keys())
    # Get sample of numeric and categorical columns
    numeric_cols = [col for col, typ in column_types.items() if typ == "numeric"]
    categorical_cols = [col for col, typ in column_types.items() if typ == "categorical"]
    datetime_cols = [col for col, typ in column_types.items() if typ == "datetime"]
    prompt = f"""
    Given this dataset with these EXACT column names:
    - All columns: {column_names}
    - Numeric columns: {numeric_cols}
    - Categorical columns: {categorical_cols}
    - Datetime columns: {datetime_cols}
    
    Statistics summary: {statistics}
    
    Suggest 5-7 visualizations using ONLY the column names listed above.
    
    IMPORTANT: Use EXACT column names from the lists above. Do not invent column names.
    
    Return ONLY a JSON array (no markdown, no explanation):
    [
      {{
        "chart_type": "bar",
        "x_axis": "actual_column_name_here",
        "y_axis": "actual_column_name_here",
        "title": "Descriptive Title",
        "insight": "What this chart reveals",
        "priority": "high"
      }}
    ]
    
    Chart types available: bar, line, scatter, pie, histogram
    """
   
    response = client.chat.completions.create(
            model="gpt-5-nano",
            messages=[
                {"role": "system", "content": "You are a data visualization expert."},
                {"role": "user", "content": prompt},
            ],
        )
    text = response.choices[0].message.content.strip()

    print(text)
    try:
        # ensure it’s a pure JSON array
        text_clean = text[text.find("[") : text.rfind("]") + 1]
        result = json.loads(text_clean)
    except Exception:
        result = [{"error": "Failed to parse AI response", "raw_output": text}]

    return result

def get_ai_insights(column_types: Dict[str, str], statistics: Dict[str, Any], distributions: Dict[str, Any])-> List[str]:
    """
    Generate 3-5 key business insights from the data analysis
    """
    prompt = f"""
     Analyze this dataset and provide 3-5 key actionable insights.
    
    Column Types: {column_types}
    Statistics Summary: {statistics}
    Distributions: {distributions}
    
    Provide insights that would be valuable for business decision-making.
    Focus on trends, anomalies, correlations, and actionable recommendations.
    
    Return ONLY a JSON array of insight strings (no markdown):
    [
      "Insight 1: Specific observation with data point",
      "Insight 2: Another key finding",
      "Insight 3: Actionable recommendation"
    ]
    
    Keep each insight to 1-2 sentences. Be specific with numbers and comparisons.
    """
    response  = client.chat.completions.create(
        model="gpt-5-nano",
        messages=[
            {"role": "system", "content": "You are a data analyst expert providing clear, actionable insights."},
            {"role": "user", "content": prompt},
        ],
    )
    text = response.choices[0].message.content.strip()
    try:
        # Extract JSON array
        text_clean = text[text.find("[") : text.rfind("]") + 1]
        insights = json.loads(text_clean)
        return insights if isinstance(insights, list) else []
    except Exception as e:
        print(f"Failed to parse insights: {e}")
        return ["Unable to generate insights at this time."]
    
