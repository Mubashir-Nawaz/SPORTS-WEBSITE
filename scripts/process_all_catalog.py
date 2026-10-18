import os
import numpy as np
from PIL import Image, ImageEnhance
from rembg import new_session, remove

print("Starting image enhancement pipeline...")

# Initialize session
session = new_session('silueta')

fb_dir = 'public/images/products/football'
bm_dir = 'public/images/products/badminton'

canvas_size = 1000

def process_image(src_path, is_ball=False, fill_ratio=0.88):
    if not os.path.exists(src_path):
        print(f"Skipping {src_path}, does not exist")
        return
    
    print(f"Processing: {src_path} (is_ball={is_ball})")
    im = Image.open(src_path).convert('RGB')
    
    # Run segmentation
    cutout = remove(im, session=session)
    alpha = np.array(cutout.split()[-1])
    
    y_idx, x_idx = np.where(alpha > 30)
    if len(y_idx) == 0:
        print("Failed to find alpha pixels")
        return
    
    min_y, max_y = int(y_idx.min()), int(y_idx.max())
    min_x, max_x = int(x_idx.min()), int(x_idx.max())
    
    if is_ball:
        # For football, the ball is roughly square/circular in the upper part
        # Cut off any arm haze below the ball
        ball_width = max_x - min_x
        # approximate ball bottom as min_y + ball_width
        est_bottom = min(max_y, min_y + int(ball_width * 1.05))
        cropped = cutout.crop((max(0, min_x - 5), max(0, min_y - 5), min(im.width, max_x + 5), min(im.height, est_bottom + 5)))
    else:
        cropped = cutout.crop((max(0, min_x - 5), max(0, min_y - 5), min(im.width, max_x + 5), min(im.height, max_y + 5)))
    
    # Calculate target dimensions on 1000x1000 canvas to make picture LARGE (fill_ratio ~ 0.88 - 0.90)
    max_dim = int(canvas_size * fill_ratio)
    aspect = cropped.width / cropped.height
    
    if aspect > 1.0:
        new_w = max_dim
        new_h = int(new_w / aspect)
    else:
        new_h = max_dim
        new_w = int(new_h * aspect)
        
    resized = cropped.resize((new_w, new_h), Image.Resampling.LANCZOS)
    
    # Gentle contrast & sharpness enhancement
    rgb_part = resized.convert('RGB')
    enh_c = ImageEnhance.Contrast(rgb_part).enhance(1.06)
    enh_s = ImageEnhance.Sharpness(enh_c).enhance(1.10)
    enhanced = Image.merge('RGBA', (*enh_s.split(), resized.split()[-1]))
    
    # Clean studio background: #f8fafc (Tailwind slate-50)
    canvas = Image.new('RGB', (canvas_size, canvas_size), (248, 250, 252))
    pos_x = (canvas_size - enhanced.width) // 2
    pos_y = (canvas_size - enhanced.height) // 2
    canvas.paste(enhanced, (pos_x, pos_y), enhanced)
    
    # Save optimized JPEG
    canvas.save(src_path, format='JPEG', quality=92, optimize=True)
    print(f"Successfully saved enhanced image: {src_path}")

# Process Footballs
footballs = [
    'speedshell-textured-match-ball.jpg',
    'star-panel-match-football-white-red.jpg',
    'star-panel-match-football-green.jpg',
    'teamgeist-style-thermal-football.jpg',
    'hivis-winter-grooved-football.jpg',
    'trionda-seamless-match-ball.jpg',
]

for fb in footballs:
    p = os.path.join(fb_dir, fb)
    process_image(p, is_ball=True, fill_ratio=0.88)

# Process Badminton
badmintons = [
    'saiwsai-club-racket-blue.jpg',
    'carbon-graphite-offensive-racket.jpg',
    'shuttlecock-nylon-packaging.jpg',
    'isometric-strung-racket-cover.jpg',
    'tournament-carbon-rackets-multi.jpg',
]

for bm in badmintons:
    p = os.path.join(bm_dir, bm)
    process_image(p, is_ball=False, fill_ratio=0.90)

print("All product images processed successfully!")
