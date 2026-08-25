import pandas as pd

# Load cleaned dataset
df = pd.read_csv("data/cleaned_disease_symptoms.csv")

# Get symptom columns
symptom_columns = [col for col in df.columns if col.startswith("Symptom_")]

# Find all unique symptoms
all_symptoms = set()

for col in symptom_columns:
    for symptom in df[col]:
        if pd.notna(symptom):
            symptom = str(symptom).strip()

            if symptom != "":
                all_symptoms.add(symptom)

all_symptoms = sorted(all_symptoms)

# Create a column for every symptom
for symptom in all_symptoms:
    df[symptom] = 0

# Mark symptoms as 1 when present
for index, row in df.iterrows():

    for col in symptom_columns:

        symptom = row[col]

        if pd.notna(symptom):

            symptom = str(symptom).strip()

            if symptom != "":
                df.loc[index, symptom] = 1

# Keep only Disease + symptom columns
final_columns = ["Disease"] + all_symptoms

processed_df = df[final_columns]

# Save processed dataset
processed_df.to_csv(
    "data/processed_disease_dataset.csv",
    index=False
)

print("STEP 5.3 COMPLETED!")
print("Number of diseases:", processed_df["Disease"].nunique())
print("Number of symptoms:", len(all_symptoms))
print("Final dataset shape:", processed_df.shape)