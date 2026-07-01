import os
import pandas as pd
import matplotlib.pyplot as plt


def main():
    """Read the survey data, compute statistics, and plot histograms."""

    # Build the path to the CSV file relative to this script location.
    script_dir = os.path.dirname(os.path.abspath(__file__))
    csv_path = os.path.join(script_dir, "NYHCSurvey.csv")

    # Read the CSV file into a pandas DataFrame.
    # The CSV header contains: Client, Type, and six time-slot columns.
    survey_df = pd.read_csv(csv_path)

    # Rename columns if pandas imported them with an extra leading 'X'.
    survey_df.columns = [col[1:] if col.startswith("X") else col for col in survey_df.columns]

    # Define the customer type labels for the Type column values.
    customer_types = {
        1: "Student",
        2: "Worker with fixed schedule",
        3: "Worker with flexible schedule",
    }

    # Identify the time-slot columns: all columns after the first two.
    time_slot_columns = survey_df.columns[2:]

    # Print a heading with the input file path.
    print(f"Using survey file: {csv_path}\n")

    # Loop through each customer type and compute average and variance per slot.
    for type_code, type_label in customer_types.items():
        print("=" * 70)
        print(f"Customer Type {type_code}: {type_label}")
        print("=" * 70)

        type_df = survey_df[survey_df["Type"] == type_code]
        row_count = len(type_df)
        print(f"Number of customers in this type: {row_count}\n")

        if row_count == 0:
            print("No data available for this customer type.\n")
            continue

        for slot in time_slot_columns:
            avg_wtp = type_df[slot].mean()
            var_wtp = type_df[slot].var()
            print(f"Time Slot: {slot}")
            print(f"  Average willingness to pay: {avg_wtp:.2f}")
            print(f"  Variance of willingness to pay: {var_wtp:.2f}\n")

    # Create a histogram figure for each customer type.
    # Each figure contains six subplots, one per time slot.
    for type_code, type_label in customer_types.items():
        type_df = survey_df[survey_df["Type"] == type_code]

        # Skip plotting if there are no rows for this customer type.
        if type_df.empty:
            continue

        plt.figure(figsize=(16, 10))
        plt.suptitle(f"Willingness to Pay Distribution by Time Slot\n{type_label}", fontsize=18, y=0.98)

        for idx, slot in enumerate(time_slot_columns, start=1):
            plt.subplot(2, 3, idx)
            plt.hist(type_df[slot].dropna(), bins=12, edgecolor="black", color="#4C72B0")
            plt.title(slot)
            plt.xlabel("Willingness to Pay")
            plt.ylabel("Frequency")
            plt.grid(alpha=0.3)

        plt.tight_layout(rect=[0, 0, 1, 0.95])
        plt.show()


if __name__ == "__main__":
    main()
