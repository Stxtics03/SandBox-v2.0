import random
random.seed(123)
COLORS=['%23FFDE59','%23FF9F1C','%23ffffff']
size = 100
cell = 8  # Smaller cells
svg = f"<svg xmlns='http://www.w3.org/2000/svg' width='{size}' height='{size}' viewBox='0 0 {size} {size}'>"
for y in range(0, size, cell):
    for x in range(0, size, cell):
        c = random.choice(COLORS)
        svg += f"<rect x='{x}' y='{y}' width='{cell}' height='{cell}' fill='{c}'/>"
svg += '</svg>'
print(svg)
