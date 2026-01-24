import random

# Same random distribution as yellow pattern
colors = ['%23ffffff', '%231a365d', '%232596be']  # white, dark blue, light blue
size = 104
cell = 8
random.seed(42)  # Use a seed for consistent but random-looking pattern
svg = f"<svg xmlns='http://www.w3.org/2000/svg' width='{size}' height='{size}' viewBox='0 0 {size} {size}'>"
for y in range(0, size, cell):
    for x in range(0, size, cell):
        c = random.choice(colors)
        svg += f"<rect x='{x}' y='{y}' width='{cell}' height='{cell}' fill='{c}'/>"
svg += "</svg>"
print(svg)
