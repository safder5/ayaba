import pandas as pd
import numpy as np
from typing import Dict, Any, List

def detect_column_types(df: pd.DataFrame) -> Dict[str, str]:
    """
    Detect the type of each column in the DataFrame.
    
    Returns:
        Dict mapping column names to types: 'numeric', 'datetime', or 'categorical'
    """
    column_types = {}
    
    for col in df.columns:
        # Get the inferred dtype from pandas
        dtype = pd.api.types.infer_dtype(df[col], skipna=True)
        
        # Classify into our three categories
        if "integer" in dtype or "floating" in dtype:
            column_types[col] = "numeric"
        elif "datetime" in dtype or "date" in dtype:
            column_types[col] = "datetime"
        else:
            # Try to convert to datetime if it's a string that looks like a date
            if dtype == "string" or dtype == "mixed":
                try:
                    pd.to_datetime(df[col],format='mixed', errors='raise')
                    column_types[col] = "datetime"
                except:
                    column_types[col] = "categorical"
            else:
                column_types[col] = "categorical"
    
    return column_types

def compute_basic_stats(df: pd.DataFrame, column_types: Dict[str, str]) -> Dict[str, Dict[str, Any]]:
    """
    Compute basic statistics for each column based on its type.
    
    Returns:
        Dict mapping column names to their statistics
    """
    stats = {}
    
    for col in df.columns:
        col_type = column_types[col]
        col_stats = {
            "type": col_type,
            "total_count": len(df[col]),
            "null_count": int(df[col].isna().sum()),
            "null_percentage": round(float(df[col].isna().sum() / len(df[col]) * 100), 2),
            "unique_count": int(df[col].nunique()),
        }
        
        if col_type == "numeric":
            # Numeric statistics
            col_stats.update({
                "mean": round(float(df[col].mean()), 2) if not df[col].isna().all() else None,
                "median": round(float(df[col].median()), 2) if not df[col].isna().all() else None,
                "std": round(float(df[col].std()), 2) if not df[col].isna().all() else None,
                "min": round(float(df[col].min()), 2) if not df[col].isna().all() else None,
                "max": round(float(df[col].max()), 2) if not df[col].isna().all() else None,
                "q25": round(float(df[col].quantile(0.25)), 2) if not df[col].isna().all() else None,
                "q75": round(float(df[col].quantile(0.75)), 2) if not df[col].isna().all() else None,
            })
            
        elif col_type == "categorical":
            # Categorical statistics
            value_counts = df[col].value_counts()
            top_5 = value_counts.head(5)
            
            col_stats.update({
                "top_values": [
                    {"value": str(val), "count": int(count)} 
                    for val, count in top_5.items()
                ],
                "most_common": str(value_counts.index[0]) if len(value_counts) > 0 else None,
                "most_common_count": int(value_counts.iloc[0]) if len(value_counts) > 0 else None,
            })
            
        elif col_type == "datetime":
            # DateTime statistics
            non_null_dates = df[col].dropna()
            if len(non_null_dates) > 0:
                col_stats.update({
                    "min_date": str(non_null_dates.min()),
                    "max_date": str(non_null_dates.max()),
                    "date_range_days": (non_null_dates.max() - non_null_dates.min()).days if len(non_null_dates) > 1 else 0,
                })
        
        # Add sample values (first 3 non-null values)
        sample_values = df[col].dropna().head(3).tolist()
        col_stats["sample_values"] = [str(val) for val in sample_values]
        
        stats[col] = col_stats
    
    return stats

def compute_distributions(df: pd.DataFrame, column_types: Dict[str, str]) -> Dict[str, Any]:
    """
    Compute distribution information for visualization purposes.
    
    Returns:
        Dict with distribution data for numeric and categorical columns
    """
    distributions = {
        "numeric": {},
        "categorical": {},
        "datetime": {}
    }
    
    for col in df.columns:
        col_type = column_types[col]
        
        if col_type == "numeric":
            # Create histogram bins for numeric columns
            non_null_data = df[col].dropna()
            
            if len(non_null_data) > 0:
                # Compute histogram with 10 bins
                hist, bin_edges = np.histogram(non_null_data, bins=min(10, len(non_null_data)))
                
                distributions["numeric"][col] = {
                    "histogram": {
                        "counts": hist.tolist(),
                        "bin_edges": [round(float(x), 2) for x in bin_edges],
                    },
                    "outliers": detect_outliers(non_null_data),
                }
        
        elif col_type == "categorical":
            # Get value counts for categorical columns
            value_counts = df[col].value_counts().head(10)  # Top 10 categories
            
            distributions["categorical"][col] = {
                "value_counts": [
                    {"category": str(cat), "count": int(count)}
                    for cat, count in value_counts.items()
                ],
                "total_categories": int(df[col].nunique()),
            }
        
        elif col_type == "datetime":
            # Time-based distribution
            non_null_dates = df[col].dropna()
            
            if len(non_null_dates) > 0:
                # Group by month or day depending on range
                date_range = (non_null_dates.max() - non_null_dates.min()).days
                
                if date_range > 365:
                    # Group by month if range > 1 year
                    freq_series = non_null_dates.dt.to_period('M').value_counts().sort_index()
                    freq = "monthly"
                elif date_range > 30:
                    # Group by week if range > 1 month
                    freq_series = non_null_dates.dt.to_period('W').value_counts().sort_index()
                    freq = "weekly"
                else:
                    # Group by day if range <= 1 month
                    freq_series = non_null_dates.dt.to_period('D').value_counts().sort_index()
                    freq = "daily"
                
                distributions["datetime"][col] = {
                    "frequency": freq,
                    "time_series": [
                        {"period": str(period), "count": int(count)}
                        for period, count in freq_series.items()
                    ]
                }
    
    return distributions

def detect_outliers(series: pd.Series) -> Dict[str, Any]:
    """
    Detect outliers using IQR method.
    
    Returns:
        Dict with outlier information
    """
    q1 = series.quantile(0.25)
    q3 = series.quantile(0.75)
    iqr = q3 - q1
    
    lower_bound = q1 - 1.5 * iqr
    upper_bound = q3 + 1.5 * iqr
    
    outliers = series[(series < lower_bound) | (series > upper_bound)]
    
    return {
        "count": int(len(outliers)),
        "percentage": round(float(len(outliers) / len(series) * 100), 2),
        "lower_bound": round(float(lower_bound), 2),
        "upper_bound": round(float(upper_bound), 2),
    }