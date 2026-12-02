"""
Farm2Buyer ML - Feature Preprocessing Pipeline
Defines data transformations, imputers, scalers, and categorical encoders
for livestock price estimation.
"""

from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.impute import SimpleImputer
import pandas as pd

# Core Feature Definitions
CATEGORICAL_FEATURES = [
    'animalType',
    'breed',
    'gender',
    'healthStatus',
    'vaccinationStatus',
    'district'
]

NUMERICAL_FEATURES = [
    'age',
    'weight',
    'milkYield'
]

def build_preprocessor() -> ColumnTransformer:
    """
    Constructs a ColumnTransformer that handles:
    1. Numerical features: Median imputation followed by standard scaling (mean 0, variance 1)
    2. Categorical features: Constant imputation followed by One-Hot Encoding
    """
    numeric_transformer = Pipeline(steps=[
        ('imputer', SimpleImputer(strategy='median')),
        ('scaler', StandardScaler())
    ])

    categorical_transformer = Pipeline(steps=[
        ('imputer', SimpleImputer(strategy='constant', fill_value='Unknown')),
        ('encoder', OneHotEncoder(handle_unknown='ignore', sparse_output=False))
    ])

    preprocessor = ColumnTransformer(
        transformers=[
            ('num', numeric_transformer, NUMERICAL_FEATURES),
            ('cat', categorical_transformer, CATEGORICAL_FEATURES)
        ]
    )

    return preprocessor

def prepare_dataframe(df: pd.DataFrame) -> pd.DataFrame:
    """
    Ensures required columns exist, imputes missing gender, and casts numeric values.
    """
    df = df.copy()

    # If gender is not in dataset, infer based on animalType
    if 'gender' not in df.columns:
        df['gender'] = df['animalType'].apply(
            lambda x: 'Female' if str(x).title() in ['Cow', 'Buffalo'] else 'Male'
        )

    # Ensure numeric columns are floats
    for num_col in NUMERICAL_FEATURES:
        if num_col in df.columns:
            df[num_col] = pd.to_numeric(df[num_col], errors='coerce').fillna(0.0)

    return df
