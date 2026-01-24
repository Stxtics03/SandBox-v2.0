import random
random.seed(42)
COLORS=['%23FFDE59','%23FF9F1C','%23ffffff']
size = 200
cell = 20
svg = f"<svg xmlns='http://www.w3.org/2000/svg' width='{size}' height='{size}' viewBox='0 0 {size} {size}'>"
for y in range(0, size, cell):
    for x in range(0, size, cell):
        c = random.choice(COLORS)
        svg += f"<rect x='{x}' y='{y}' width='{cell}' height='{cell}' fill='{c}'/>"
svg += '</svg>'
print(svg)
