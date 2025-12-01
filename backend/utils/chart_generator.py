import plotly.graph_objects as go
import plotly.express as px
import pandas as pd
from typing import Dict, Any, List


def generate_chart_config(suggestion: Dict[str,Any],df: pd.DataFrame) -> Dict[str,Any]:
    """
    Takes an AI suggestion and DataFrame, returns Plotly chart JSON config
    """
    chart_type = suggestion.get("chart_type", "").lower()
    x_axis =  suggestion.get("x_axis")
    y_axis =  suggestion.get("y_axis")
    title =  suggestion.get("title", "Chart")

    try:
        if chart_type == "bar":
            return create_bar_chart(df, x_axis, y_axis, title)
        elif chart_type == "line":
            return create_line_chart(df, x_axis, y_axis, title)
        elif chart_type == "scatter":
            return create_scatter_chart(df, x_axis, y_axis, title)
        elif chart_type == "pie":
            return create_pie_chart(df, x_axis, y_axis, title)
        elif chart_type == "histogram":
            return create_histogram(df, x_axis, title)
        else:
            return {"error": f"Unknown chart type: {chart_type}"}
    except Exception as e:
        return {"error": str(e)}
def create_bar_chart(df, x_col, y_col, title):
    fig = px.bar(df, x=x_col, y=y_col, title=title)
    return fig.to_json()


def create_line_chart(df, x_col, y_col, title):
    fig = px.line(df, x=x_col, y=y_col, title=title, markers=True)
    return fig.to_json()


def create_scatter_chart(df, x_col, y_col, title):
    fig = px.scatter(df, x=x_col, y=y_col, title=title)
    return fig.to_json()


def create_pie_chart(df, names_col, values_col, title):
    # Aggregate if needed
    grouped = df.groupby(names_col)[values_col].sum().reset_index()
    fig = px.pie(grouped, names=names_col, values=values_col, title=title)
    return fig.to_json()


def create_histogram(df, col, title):
    fig = px.histogram(df, x=col, title=title)
    return fig.to_json()
