import json

# File load karo
with open(r"../../claims.json", "r") as f:
    data = json.load(f)

# Pretty print karke nayi file me save karo
with open(r"../../claims_pretty.json", "w") as f:
    json.dump(data, f, indent=4)

print("JSON formatted and saved as claims_pretty.json")
