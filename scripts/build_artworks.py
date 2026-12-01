import os
import json
import qrcode
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A3
from reportlab.lib import colors

# --- CONFIGURATION ---
OUTPUT_DIR = "print"
DATA_DIR = "data"
# Change this to your live GitHub pages URL once hosted:
QR_URL = "https://your-username.github.io/a-star-for-two/" 

W, H = A3 
CENTER_X = W / 2

# Special Star Color Palette
C_NIGHT_SKY = colors.HexColor("#1A112C") # Dark purple space background
C_GOLD = colors.HexColor("#E2C285")       
C_TEXT_LIGHT = colors.HexColor("#F9F6F0")
C_DIM_STAR = colors.HexColor("#8C7A9E")

# Fonts (Using standard fonts for easy generation)
FONT_SERIF = "Times-Roman"
FONT_SERIF_BOLD = "Times-Bold"
FONT_SANS = "Helvetica"

def generate_frame_01_poster():
    """Generates the Night Sky Poster (Frame 01) matching the Special Star layout."""
    with open(os.path.join(DATA_DIR, "historical-sky.json"), "r") as f:
        data = json.load(f)
    
    with open(os.path.join(DATA_DIR, "dedicated-star.json"), "r") as f:
        star_data = json.load(f)

    c = canvas.Canvas(os.path.join(OUTPUT_DIR, "frame-01.pdf"), pagesize=A3)
    
    # 1. Dark Gradient/Solid Background
    c.setFillColor(C_NIGHT_SKY)
    c.rect(0, 0, W, H, fill=1, stroke=0)
    
    # 2. Draw Sky Map Circle
    map_cy = H / 2 + 80
    map_radius = 260
    
    c.setStrokeColor(C_GOLD)
    c.setLineWidth(1)
    c.circle(CENTER_X, map_cy, map_radius, fill=0, stroke=1)

    # 3. Draw Stars
    c.setFillColor(colors.white)
    for star in data["stars"]:
        sx = CENTER_X + (star["chart_x"] * map_radius)
        sy = map_cy + (star["chart_y"] * map_radius)
        mag = star["magnitude"]
        radius = max(0.5, (4.5 - mag) * 0.7 + 0.5)
        
        if star.get("is_dedicated"):
            # Golden highlight for Sirius
            c.setFillColor(C_GOLD)
            c.circle(sx, sy, radius * 2, fill=1, stroke=0)
            c.circle(sx, sy, radius * 6, fill=0, stroke=1)
            c.setFillColor(colors.white)
        else:
            c.circle(sx, sy, radius, fill=1, stroke=0)

    # 4. Poster Typography (Bottom Section)
    text_y = 300
    c.setFillColor(C_GOLD)
    c.setFont(FONT_SERIF_BOLD, 24)
    c.drawCentredString(CENTER_X, text_y, "SPECIAL STAR")
    
    c.setFont(FONT_SERIF, 20)
    c.setFillColor(C_TEXT_LIGHT)
    c.drawCentredString(CENTER_X, text_y - 40, "CANIS MAJOR") # Sirius Constellation
    
    c.setFont(FONT_SERIF_BOLD, 28)
    c.drawCentredString(CENTER_X, text_y - 90, "Ruchi & Prabhat")
    
    c.setFont(FONT_SANS, 14)
    c.setFillColor(C_GOLD)
    c.drawCentredString(CENTER_X, text_y - 130, "28 MARCH 2022")
    
    # Coordinates Block
    c.setFillColor(C_DIM_STAR)
    c.setFont(FONT_SANS, 12)
    s_coords = star_data["star"]["coordinates_j2000"]
    c.drawCentredString(CENTER_X, text_y - 170, f"RA {s_coords['ra']}  DEC {s_coords['dec']}")
    c.drawCentredString(CENTER_X, text_y - 190, "Pimpri, Pune, India")
    c.drawCentredString(CENTER_X, text_y - 210, "18.6231° N  73.8158° E")
    c.drawCentredString(CENTER_X, text_y - 230, "HIP 32349 · № 00090199")

    c.save()
    print("Frame 01 (Poster) updated.")

def generate_frame_02_certificate():
    """Generates the Formal Registry Certificate (Frame 02) with QR Code."""
    with open(os.path.join(DATA_DIR, "dedicated-star.json"), "r") as f:
        star_data = json.load(f)

    c = canvas.Canvas(os.path.join(OUTPUT_DIR, "frame-02.pdf"), pagesize=A3)
    
    # Light cream background for formal certificate
    c.setFillColor(colors.HexColor("#FDFBF7"))
    c.rect(0, 0, W, H, fill=1, stroke=0)
    
    # Double border
    c.setStrokeColor(colors.HexColor("#2C2C2C"))
    c.setLineWidth(2)
    c.rect(40, 40, W-80, H-80)
    c.setLineWidth(0.5)
    c.rect(45, 45, W-90, H-90)

    # Header
    c.setFillColor(colors.black)
    c.setFont(FONT_SERIF_BOLD, 36)
    c.drawCentredString(CENTER_X, H - 120, "SPECIAL STAR")
    
    c.setFont(FONT_SERIF, 24)
    c.drawCentredString(CENTER_X, H - 160, "Certificate of Star Dedication")
    
    c.setFont(FONT_SANS, 14)
    c.drawCentredString(CENTER_X, H - 220, "A STAR, JUST FOR THEM")
    
    # Dedication Body
    c.setFont(FONT_SERIF, 18)
    c.drawCentredString(CENTER_X, H - 300, "This star is lovingly dedicated to")
    
    c.setFont(FONT_SERIF_BOLD, 32)
    c.drawCentredString(CENTER_X, H - 350, "Ruchi & Prabhat")
    
    c.setFont(FONT_SERIF, 18)
    c.drawCentredString(CENTER_X, H - 410, "Registered for the date 28 March 2022")
    c.drawCentredString(CENTER_X, H - 440, "On the occasion of the night they met")

    # Star Data Section
    c.setFont(FONT_SERIF_BOLD, 14)
    c.drawCentredString(CENTER_X, H - 520, "THE STAR AT COORDINATES")
    
    c.setFont(FONT_SANS, 14)
    s_coords = star_data["star"]["coordinates_j2000"]
    c.drawCentredString(CENTER_X, H - 550, f"{s_coords['ra']}   {s_coords['dec']}")
    c.drawCentredString(CENTER_X, H - 580, "in the constellation of Canis Major")
    c.drawCentredString(CENTER_X, H - 610, "Catalogue reference HIP 32349")

    # Generate QR Code
    qr = qrcode.QRCode(box_size=10, border=1)
    qr.add_data(QR_URL)
    qr.make(fit=True)
    qr_img = qr.make_image(fill_color="black", back_color="white")
    
    qr_path = os.path.join(OUTPUT_DIR, "qr_temp.png")
    qr_img.save(qr_path)
    
    # Place QR Code & Registry Info side-by-side at bottom
    qr_size = 120
    c.drawImage(qr_path, CENTER_X - 180, 180, width=qr_size, height=qr_size)
    os.remove(qr_path)
    
    c.setFont(FONT_SERIF_BOLD, 14)
    c.drawString(CENTER_X - 40, 260, "SCAN TO BEGIN")
    c.setFont(FONT_SERIF, 12)
    c.drawString(CENTER_X - 40, 240, "A cinematic dedication awaits.")
    
    c.setFont(FONT_SANS, 12)
    c.drawString(CENTER_X - 40, 200, "REGISTRY MARK: SSR № 00090199")
    
    # Footer
    c.setFont(FONT_SANS, 9)
    c.setFillColor(colors.HexColor("#666666"))
    footer_text = "Coordinates drawn from the ESA Hipparcos Database. This certificate marks a heartfelt dedication."
    c.drawCentredString(CENTER_X, 80, footer_text)

    c.save()
    print("Frame 02 (Certificate) updated.")

def main():
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    generate_frame_01_poster()
    generate_frame_02_certificate()
    print("Both Special Star frames generated successfully in the 'print' folder.")

if __name__ == "__main__":
    main()