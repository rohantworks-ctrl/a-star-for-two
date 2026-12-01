import json
import os
import math
import random

def main():
    os.makedirs("data", exist_ok=True)
    
    # 1. Save the Exact Coordinates for Frame 02
    with open("data/dedicated-star.json", "w", encoding="utf-8") as f:
        json.dump({
            "star": {
                "coordinates_j2000": {
                    "ra": "06h 45m 08.92s",
                    "dec": "-16° 42' 58.02\""
                }
            }
        }, f, indent=2)

    # 2. Generate a Beautiful Static Star Map for Frame 01
    stars = []
    
    # Place Sirius (The Dedicated Star)
    stars.append({
        "magnitude": -1.44, "chart_x": 0.3, "chart_y": 0.2, "is_dedicated": True
    })
    
    # Place Canis Major Constellation
    stars.extend([
        {"magnitude": 1.5, "chart_x": 0.25, "chart_y": 0.12, "is_dedicated": False},
        {"magnitude": 1.8, "chart_x": 0.35, "chart_y": 0.28, "is_dedicated": False},
        {"magnitude": 2.0, "chart_x": 0.38, "chart_y": 0.08, "is_dedicated": False},
        {"magnitude": 2.5, "chart_x": 0.18, "chart_y": 0.25, "is_dedicated": False},
    ])
    
    # Fill the sky with 300 background stars in a perfect circle
    for _ in range(300):
        angle = random.uniform(0, 2 * math.pi)
        r = math.sqrt(random.uniform(0, 0.95))
        stars.append({
            "magnitude": random.uniform(2.0, 4.5),
            "chart_x": r * math.cos(angle),
            "chart_y": r * math.sin(angle),
            "is_dedicated": False
        })
        
    with open("data/historical-sky.json", "w", encoding="utf-8") as f:
        json.dump({"stars": stars}, f, indent=2)
        
    print("Success! Offline data generated. You can now run build_artworks.py!")

if __name__ == "__main__":
    main()