/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.RAW = window.RAW || []).push(String.raw`
=== vi-pixel | A picture is a table of numbers | 6 | pixel, image, array, grayscale, shape
> For a computer a photo is a grid. Each cell holds a number for how bright that spot is.
& cells: 0 0 255 0 0 | 0 *255* 255 0 0 | 0 0 255 0 0 | 0 255 *255* 255 0 | the digit 1: 0 is black, 255 is white
Rows come first, then columns. The point (0, 0) is at the top left, and y grows downwards. That is the other way round than in maths class.
~~~
import numpy as np
img = np.zeros((5, 7), dtype=np.uint8)
img[1:4, 3] = 255
img[4, 2:5] = 200
print(img, img.shape)
print("row 4, column 2:", img[4, 2], "  brightest:", img.max())
print("\n".join("".join(" .:#"[v // 80] for v in row) for row in img))
~~~
% A wall of light bulbs: each one only knows how bright it is. The picture is in your eye.
! Writing img[x, y]. An array wants the row first: img[y, x].
? Why 0 to 255? || That is what fits into one byte: 256 steps. The eye hardly sees finer steps.
@ Which value is white in a normal grey picture? | 255 | 0, because nothing is there | 100, as in percent | 1024 || One byte goes from 0 to 255.
@ How do you read the pixel in row 2, column 5? | img[2, 5] | img[5, 2] | img(2)(5) | img.pixel(5, 2) || Row first, then column.
@ Where is the point (0, 0)? | At the top left | At the bottom left, as in maths | In the middle of the picture | It depends on the photo || Pictures are read like a page.

=== vi-colour | Three pictures in one: colour | 6 | rgb, channel, colour, bgr, opencv
> A colour photo is three grids on top of each other: red, green and blue.
& stack: Red how much red light | Green how much green light | Blue how much blue light | Together the colour you see
The shape is (height, width, 3). Mixing light is not like mixing paint: all three at full make white, red and green make yellow.
~~~
import numpy as np
img = np.zeros((2, 3, 3), dtype=np.uint8)
img[0, 0] = [255, 0, 0]
img[0, 1] = [255, 255, 0]
img[0, 2] = [255, 255, 255]
print(img.shape, "the red channel:\n", img[:, :, 0])
grey = (img @ np.array([0.299, 0.587, 0.114])).round().astype(int)
print("as grey:\n", grey)
print("red and blue swapped:", img[0, 0][::-1])
~~~
% Three torches with red, green and blue glass that shine on the same wall.
! OpenCV gives blue first: BGR. Shown as RGB, all people look blue. Turn it with img[:, :, ::-1].
? Why does green count most for grey? || Our eyes are most sensitive to green light. The weights copy the eye.
@ Red and green light at full give which colour? | Yellow | Brown, as with paint | Purple | Black || Light adds up, paint takes away.
@ All faces are blue. What happened? | Red and blue are swapped | The camera is broken | The photo is too dark | The file is too small || OpenCV uses BGR.
@ What is the shape of a colour photo 600 high and 800 wide? | (600, 800, 3) | (800, 600, 3), width first | (3, 800, 600) in every library | (600, 800) || Height, width, channels.

=== vi-hist | Too dark, too pale: histograms | 6 | histogram, brightness, contrast, exposure, equalize
> A histogram counts how many pixels have each brightness. It tells you if a photo is too dark before you look at it.
& bars: dark 70 | middle 25 | bright 5
Stretching pulls the values apart, so that the darkest becomes 0 and the brightest 255. The picture gets contrast without new details.
~~~
import numpy as np
rng = np.random.default_rng(0)
photo = rng.normal(70, 12, (100, 100)).clip(0, 255)
def bar(a):
    n, _ = np.histogram(a, bins=8, range=(0, 256))
    return " ".join(f"{x:>5}" for x in n)

lo, hi = np.percentile(photo, [1, 99])
better = ((photo - lo) / (hi - lo) * 255).clip(0, 255)
print("before", bar(photo))
print("after ", bar(better))
print("contrast (std):", photo.std().round(1), "->", better.std().round(1))
~~~
% A choir where all sing between two notes. Stretching lets them use the whole piano.
! Taking the true minimum and maximum. One dead white pixel is enough and nothing is stretched. Use the 1st and 99th percentile.
? Can stretching bring back what was completely white? || No. Where every value is 255 there is nothing left to pull apart. Better a photo that is slightly too dark.
@ All bars stand on the left. What is the photo? | Too dark | Too colourful, with much red | Too large to be shown | Turned by 90 degrees || Most pixels have small values.
@ Why use percentiles for stretching? | One odd pixel would spoil it | They are quicker than sorting | Because colours need them | It keeps the file small || The extreme value may be an error.
@ What can stretching not do? | Bring back lost details | Make a dull photo stronger | Change dark into middle grey | Work on grey pictures || What was cut off is gone.

=== vi-thresh | Black or white: thresholds | 7 | threshold, binary, otsu, mask, segmentation
> A threshold turns grey into yes or no: brighter than t, or not. Otsu's method finds a good t by itself.
& plot: brightness; how many pixels | line paper and ink: 20,5 50,60 90,10 130,8 170,20 210,90 240,15 | dots the cut: 125,8
Otsu tries every t and takes the one where both groups are as alike as possible inside.
~~~
import numpy as np

rng = np.random.default_rng(1)
page = np.where(
    rng.random((80, 80)) < 0.15,
    rng.normal(60, 15, (80, 80)),
    rng.normal(200, 18, (80, 80)),
).clip(0, 255)

def otsu(a):
    best, where = np.inf, 0
    for t in range(1, 255):
        lo, hi = a[a < t], a[a >= t]
        if len(lo) and len(hi):
            inside = len(lo) * lo.var() + len(hi) * hi.var()
            if inside < best:
                best, where = inside, t
    return where

t = otsu(page)
print("threshold", t, "  ink:", f"{(page < t).mean():.1%} of the page")
~~~
% Sorting apples by size with a board that has one hole. The art is the size of the hole.
! One threshold for a page with a shadow on it. The dark corner turns black. Use a local threshold: compare each pixel with its neighbourhood.
? What if the histogram has no valley? || Then brightness alone cannot separate the two. Look for colour, edges or texture, or let a network decide.
@ What does a threshold produce? | A mask of yes and no | A sharper photo with more detail | Three colour channels | A smaller picture || Each pixel is on one side or the other.
@ What does Otsu look for? | Two groups, each alike inside | The brightest pixel of all | The average of the picture | Exactly half black, half white || Small spread inside both groups.
@ A shadow lies over the page. What helps? | A threshold per neighbourhood | A larger global threshold | Saving it as PNG | A larger threshold for the whole page || Each part is judged by its own surroundings.

=== vi-blur | Blur: ask the neighbours | 6 | blur, gaussian, median, noise, smooth
> Blurring replaces each pixel by a mixture of its neighbours. Random dirt disappears, and so do fine details.
& flow: pixel with noise > look at the neighbours > average or middle value > calmer picture
The average is good against soft grain. The median is good against salt and pepper: single white and black dots.
~~~
import numpy as np
from scipy import ndimage

rng = np.random.default_rng(0)
clean = np.zeros((60, 60))
clean[:, 30:] = 200
dirty = clean.copy()
hit = rng.random(clean.shape) < 0.1
dirty[hit] = rng.choice([0, 255], hit.sum())
for name, r in {
    "dirty": dirty,
    "average": ndimage.uniform_filter(dirty, 3),
    "gauss": ndimage.gaussian_filter(dirty, 1),
    "median": ndimage.median_filter(dirty, 3),
}.items():
    print(
        f"{name:<8} error {np.abs(r - clean).mean():6.2f}   edge from {r[20, 28]:.0f} to {r[20, 31]:.0f}"
    )
~~~
% One person in the row shouts nonsense. The average listens to him a little, the median not at all.
! Blurring before you know what you need. Small letters or tiny cracks vanish first.
? Why does the median keep edges? || On an edge most neighbours are on one side. The middle value is then a real value from that side, not a mixture.
@ White and black dots all over the picture. Which filter? | Median | A strong average | Gauss with a huge radius | A threshold || Extreme values never reach the middle.
@ What does every blur cost? | Fine details | Memory for each neighbour | Colour | The size of the picture || Detail and noise look alike to it.
@ What does Gauss do differently from a plain average? | Near neighbours count more | It counts only the corners | It takes the largest value | It works only on colour || The weight falls with distance.

=== vi-edge | Edges: where brightness jumps | 6 | edge, sobel, gradient, canny, direction
> An edge is a place where neighbours differ a lot. Subtract the left from the right and you see it.
& cells: 10 10 10 *200* 200 200 | 0 0 *190* *190* 0 0 | top: brightness, bottom: right minus left
Sobel does this in both directions and smooths a little. From both you get the strength and the direction of the edge.
~~~
import numpy as np
from scipy import ndimage

img = np.zeros((9, 9))
img[3:, 2:7] = 100
gx, gy = ndimage.sobel(img, axis=1), ndimage.sobel(img, axis=0)
strength = np.hypot(gx, gy)
print("\n".join("".join("#" if v > 200 else "." for v in row) for row in strength))
print("left side: ", gx[6, 2], gy[6, 2], "  top side:", gx[3, 4], gy[3, 4])
~~~
% Walking in the dark with your hand on the wall: you notice the corner, not the wall.
! Edges on a noisy picture. Every grain is a tiny jump. Blur a little first.
? What does Canny add? || It thins the line to one pixel and keeps weak pieces only if they touch a strong one. So you get lines instead of crumbs.
@ What is an edge in numbers? | A big difference between neighbours | A row that contains only zeros | The darkest pixel of all | The line where the photo was cut off || No difference, no edge.
@ The picture is full of grain. What comes first? | A light blur | A second Sobel | More contrast | Cutting the frame || Else every grain is an edge.
@ What do gx and gy give together? | Strength and direction | Colour and size | Height and width of the thing | Only the corners || Like the two parts of an arrow.

=== vi-morph | Grow and shrink: repairing masks | 6 | morphology, erosion, dilation, opening, closing
> Shrinking removes specks, growing closes holes. Do both and the shape is clean at its old size.
& vs: Opening: shrink, then grow; removes small specks | Closing: grow, then shrink; fills small holes
~~~
import numpy as np
from scipy import ndimage

m = np.zeros((10, 16), bool)
m[2:8, 3:11] = True
m[4, 6] = False
m[1, 14] = m[8, 13] = True
show = lambda a: "\n".join("".join("#" if v else "." for v in r) for r in a)
k = np.ones((3, 3), bool)
fixed = ndimage.binary_closing(
    ndimage.binary_opening(m | ndimage.binary_closing(m, k), k), k
)
print(show(m), "\n")
print(show(fixed))
print("pixels:", m.sum(), "->", fixed.sum())
~~~
% Snow on a hedge: thick snow hides the gaps, melting makes the thin twigs vanish.
! A window larger than the things you look for. A crack of two pixels is gone after one opening.
? Which comes first, opening or closing? || Remove what does more harm first. Many specks: open first. Many holes: close first.
@ Small white specks around your object. What helps? | Opening | Closing with a large window | A brighter photo | A second threshold || Shrinking kills the specks, growing restores the object.
@ What does growing do? | Adds a rim of pixels | Raises the brightness | Sharpens the photo | Doubles the picture size || Each pixel next to the shape joins it.
@ Why shrink and grow, not only shrink? | To get the old size back | To save memory | Because of the colours | To make it round || Only shrinking would make everything smaller.

=== vi-label | Counting things: connected parts | 6 | connected components, label, count, blob, area
> Pixels that touch belong together. Give each island its own number, and you can count and measure.
& cells: *1* *1* 0 0 *2* | *1* 0 0 *2* *2* | 0 0 0 0 0 | *3* *3* 0 0 0 | three islands, three numbers
~~~
import numpy as np
from scipy import ndimage

rng = np.random.default_rng(4)
y, x = np.mgrid[:120, :160]
img = np.zeros((120, 160), bool)
for cx, cy, r in [(20, 30, 8), (60, 70, 14), (110, 40, 10), (140, 95, 9), (66, 90, 9)]:
    img |= (x - cx) ** 2 + (y - cy) ** 2 < r * r
lab, n = ndimage.label(img)
size = ndimage.sum(img, lab, range(1, n + 1))
print("islands:", n, " areas:", size.astype(int))
print(
    "centres:",
    [
        tuple(int(v) for v in c[::-1])
        for c in ndimage.center_of_mass(img, lab, range(1, n + 1))
    ],
)
~~~
% Pour water on a map: what stays dry together is one island.
! Two coins that touch count as one. In the example five discs give four islands. Shrink first, or look for centres with the distance to the border.
? How do you ignore dust? || Measure the area of each part and drop those below a limit. Say the limit in real units, such as square millimetres.
@ What makes two pixels one object? | They touch | They have the same colour name | They lie in one row | They are both bright || Connected means: a way from one to the other.
@ Five coins, the count says four. Why? | Two of them touch | One is made of silver | The photo is colour | The label starts at 0 || Touching things form one island.
@ How do you get rid of dust after labelling? | Drop small areas | Label a second time | Use a darker lamp | Raise the file size || The size tells dust from objects.

=== vi-resize | Making pictures larger and smaller | 6 | resize, interpolation, aliasing, bilinear, scale
> Larger: invent values between the known ones. Smaller: first average, or fine patterns turn into lies.
& vs: Nearest neighbour: copies the closest pixel; blocky; right for masks | Bilinear: mixes the four around; smooth; right for photos
~~~
import numpy as np
from scipy import ndimage
x = np.arange(400)
fence = (np.sin(x * 2 * np.pi / 4.4) > 0) * 255.0
bad = fence[::4]
good = ndimage.uniform_filter1d(fence, 4)[::4]
runs = lambda a: np.diff(np.flatnonzero(np.diff((a > 127).astype(int)))).mean().round(1)
print("every 4th pixel: stripes seem", runs(bad), "wide  spread", bad.std().round(0))
print("averaged first: spread", good.std().round(0), "(even grey, which is the truth)")
small = np.array([[0, 100], [100, 200]])
print(ndimage.zoom(small.astype(float), 2, order=1).round())
~~~
% Wheels in old films seem to turn backwards. The camera looked too seldom.
! Resizing a mask with smooth mixing. Between class 1 and class 3 suddenly class 2 appears. Use nearest neighbour for labels.
? Can a network really make a photo sharper? || It paints details that are likely, not those that were there. Nice for holidays, dangerous for number plates and medicine.
@ You make a label mask smaller. Which method? | Nearest neighbour | Bilinear, because it is smooth | An average of all | A sharpening network || Labels must not be mixed.
@ A striped shirt shows strange waves on video. Why? | Too few points for the pattern | The shirt is wet | The colours are swapped | The shirt has moved during the photo || Fine patterns need enough samples.
@ What do you do before shrinking? | Blur or average | Turn it to grey | Add contrast | Nothing at all || So each new pixel stands for all it covers.

=== vi-geom | Turn, move, straighten: matrices on pictures | 6 | affine, rotation, homography, perspective, warp
> One small matrix tells every pixel where to go. Three points fix a turn and a shear, four points straighten a photographed page.
& grid: change ; keeps ; points needed | move and turn ; lengths ; 2 | affine ; parallel lines ; 3 | perspective ; only straight lines ; 4
~~~
import numpy as np

def homography(src, dst):
    A = []
    for (x, y), (u, v) in zip(src, dst):
        A += [
            [x, y, 1, 0, 0, 0, -u * x, -u * y, -u],
            [0, 0, 0, x, y, 1, -v * x, -v * y, -v],
        ]
    return np.linalg.svd(np.array(A, float))[2][-1].reshape(3, 3)

page = [(120, 80), (520, 130), (560, 620), (60, 560)]
flat = [(0, 0), (210, 0), (210, 297), (0, 297)]
H = homography(page, flat)

def go(p):
    q = H @ [*p, 1]
    return (q[:2] / q[2]).round(1)

print([go(p).tolist() for p in page])
print("a point in the photo", (300, 340), "is on the page at", go((300, 340)), "mm")
~~~
% A projector standing crooked. Four corners on the wall, and the software bends the picture straight.
! Forgetting to divide by the third number. Without it the page stays crooked. That division is the perspective.
? Why calculate backwards when drawing? || For each pixel of the result you ask where it came from. Otherwise some places get nothing and holes appear.
@ How many points straighten a photographed page? | Four | Two, on opposite corners | One in the middle | A hundred || A perspective has eight unknowns, two per point.
@ What does an affine change keep? | Parallel lines | All angles and lengths | Only the corners | The number of colours || Lengths may change, parallel stays parallel.
@ What makes perspective different? | The division at the end | It uses colour | It works only on paper | It needs a network || Far things shrink by dividing.

=== vi-corner | Places worth remembering: corners and features | 6 | corner, harris, sift, orb, keypoint, descriptor
> A good landmark looks different in every direction. A flat wall does not, an edge only in one direction, a corner does.
& vs: Wall: move a little, nothing changes | Edge: changes only across | Corner: changes every way
A descriptor turns the area around the point into a list of numbers. Two photos of the same church then have similar lists.
~~~
import numpy as np
from scipy import ndimage

img = np.zeros((30, 40))
img[8:22, 10:30] = 1
gx, gy = ndimage.sobel(img, 1), ndimage.sobel(img, 0)
b = lambda a: ndimage.gaussian_filter(a, 1.5)
xx, yy, xy = b(gx * gx), b(gy * gy), b(gx * gy)
score = xx * yy - xy**2 - 0.05 * (xx + yy) ** 2
peak = (score == ndimage.maximum_filter(score, 5)) & (score > score.max() * 0.3)
print("corners (row, column):", np.argwhere(peak).tolist())
print(
    "wall",
    score[15, 20].round(2),
    " edge",
    score[15, 10].round(2),
    " corner",
    score[8, 10].round(2),
)
~~~
% Meet me "at the wall" or "at the corner by the bakery". Only one of them works.
! Looking for features on a white wall or on water. There is nothing to hold on to, and the match is luck.
? What makes SIFT special? || It finds the size and direction of each point first. So the list stays the same if you turn the camera or come closer.
@ Which place is a good landmark? | A corner | The middle of a white wall | Any point on a long edge | A cloud || It changes in every direction.
@ What is a descriptor? | Numbers that describe the area | The name of the photo | The colour of one pixel | A drawing of the corner || Similar places have similar numbers.
@ Why is an edge not enough? | You can slide along it | It is always too dark | It has no colour | It is too thin || Along the edge everything looks the same.

=== vi-match | Two photos, one place: matching with RANSAC | 6 | match, ransac, panorama, outlier, inlier
> Many matches are wrong. RANSAC guesses from very few points and lets all the others vote.
& cycle: pick 2 points at random > guess the shift > count who agrees > keep the best
~~~
import numpy as np
rng = np.random.default_rng(3)
a = rng.uniform(0, 500, (100, 2))
b = a + [140, -25] + rng.normal(0, 1, (100, 2))
b[:45] = rng.uniform(0, 500, (45, 2))
print("plain average shift:", (b - a).mean(0).round(1))
best = 0
for _ in range(100):
    i = rng.integers(100)
    shift = b[i] - a[i]
    ok = np.linalg.norm(a + shift - b, axis=1) < 4
    if ok.sum() > best: best, good = ok.sum(), ok
print("RANSAC:", (b - a)[good].mean(0).round(1), " votes:", best, "of 100")
~~~
% Five witnesses. Two tell the same story, three tell three different ones. You believe the two.
! A tolerance that is too tight or too wide. Two pixels throw out good points, fifty let liars in.
? How many tries do you need? || Few. If half are right and you need two points, one try in four works. After 20 tries you have missed it only three times in a thousand.
@ What does RANSAC count? | How many points agree | The brightest pixels | The time per try | The size of the photo || The guess with the most votes wins.
@ Why not simply average all matches? | Wrong ones pull it away | It is too slow | It needs colour | Averages need whole numbers || 45 wild points ruin the mean.
@ What is an inlier? | A point that fits the guess | The first point | A point inside the photo | A corner || The others are outliers.

=== vi-camera | From world to picture: the camera | 7 | pinhole, focal length, intrinsics, calibration, projection
> A point in the world lands on x = f · X / Z. Twice as far away is half as large.
& flow: point X, Y, Z in metres > divide by Z > times focal length > plus the middle of the picture > pixel
Four numbers belong to the camera: the focal length in both directions and the middle. You measure them once with a chessboard.
~~~
import numpy as np

K = np.array([[800, 0, 320], [0, 800, 240], [0, 0, 1.0]])

def pixel(P):
    p = K @ P
    return (p[:2] / p[2]).round(1)

for z in (2, 4, 8):
    top, foot = pixel([0.5, -0.9, z]), pixel([0.5, 0.9, z])
    print(
        f"person of 1.80 m at {z} m: {foot[1] - top[1]:.0f} pixels high, feet at {foot}"
    )
h = 180
print("a person is", h, "pixels high, so she stands at", 800 * 1.8 / h, "m")
~~~
% A dark room with a tiny hole: the street appears upside down on the wall.
! Mixing units. The focal length is in pixels here, the world in metres. After resizing a picture, scale f and the middle too.
? Why can one photo not tell the distance? || A small thing nearby and a large thing far away give the same picture. You need a second view, a known size, or a trained guess.
@ A person walks to double the distance. How large is she now? | Half as many pixels | The same size | A quarter of the height | Twice as large || The size is divided by the distance.
@ What does calibration measure? | The numbers of the camera | The weather | The colour of the light | The weight of the lens || Focal length, middle, and how the lens bends.
@ You halve the picture size. What about f? | It halves too | It stays, as it is glass | It doubles | It becomes zero || In pixels it scales with the picture.

=== vi-stereo | Two eyes see depth | 6 | stereo, disparity, depth, baseline, 3d
> The same point sits at a different place in the left and the right picture. The nearer it is, the larger the jump.
& flow: find the point in both > measure the jump > depth = focal length x distance of the cameras / jump
~~~
import numpy as np

f, base = 700, 0.12
for d in (84, 42, 21, 10.5, 2):
    z = f * base / d
    off = f * base / (d - 0.5) - z
    print(f"jump {d:>5} pixels -> {z:6.1f} m   half a pixel wrong: +{off:.2f} m")
rng = np.random.default_rng(0)
left = rng.integers(0, 255, 80)
right = np.roll(left, -7)
patch = left[40:51]
cost = [np.abs(patch - right[40 - s : 51 - s]).sum() for s in range(20)]
print("best jump for this patch:", int(np.argmin(cost)))
~~~
% Hold up a thumb and close one eye, then the other. The thumb jumps. The house behind it hardly moves.
! Trusting depth far away. The error grows with the square of the distance: twice as far, four times as wrong.
? What about a white wall? || No patch can be found again. Some cameras project a pattern of dots onto it, others measure the time light needs.
@ A large jump between left and right means what? | The point is near | The point is far away | The camera moved up | It is a mirror || Near things jump more.
@ How does the error grow with distance? | With its square | Not at all | It gets smaller | By one pixel per metre || A tiny pixel error means metres far away.
@ Why do white walls fail? | No patch looks unique | White has no depth | They reflect too much heat | They are always too near || Nothing to find again.

=== vi-flow | What moves? Optical flow and differences | 6 | optical flow, motion, video, background, frame
> A video is many pictures. Subtract two and you see that something moved. Flow tells you where each point went.
& tree: Motion | camera still: subtract the background | camera moves: follow points with optical flow
~~~
import numpy as np

rng = np.random.default_rng(0)
back = rng.uniform(80, 120, (40, 60))

def frame(x):
    f = back + rng.normal(0, 2, back.shape)
    f[15:23, x : x + 8] = 220
    return f

a, b = frame(20), frame(23)
moved = np.abs(b - a) > 25
print("changed pixels:", moved.sum(), "of", moved.size)
patch = a[13:25, 17:31]
best = min(
    (
        (np.abs(b[13 + dy : 25 + dy, 17 + dx : 31 + dx] - patch).mean(), dx, dy)
        for dx in range(-6, 7)
        for dy in range(-6, 7)
    )
)
print("the block moved by", best[1:], "pixels per frame")
mask = np.abs(b - back) > 30
print("found against the background:", np.argwhere(mask).mean(0).round(1))
~~~
% Two drawings in a flip book. Hold them against the window and you see what changed.
! A background that you photographed once in the morning. By noon the light has changed. Let the background learn slowly.
? Why do points on an edge fool the flow? || Seen through a small hole, a sliding line looks the same all along it. Only corners tell the full direction.
@ The camera stands still. What is the simplest way to see motion? | Subtract the background | Train a large network | Count the colours | Measure the file size || What differs has moved.
@ What does optical flow give? | A small arrow for each point | The name of each object | The distance in metres | The name and the size of each object || Where it was and where it went.
@ Why should the background learn slowly? | The light changes | To save memory | Cameras get tired | Colours fade in files || Else clouds count as movement.

=== vi-filter | A filter you can draw: templates and convolution | 6 | convolution, kernel, template, filter, feature map
> Lay a small pattern over every place and multiply. Where the picture looks like the pattern, the sum is large.
& flow: small pattern > slide it over the picture > multiply and add > a map of "how much does it fit?"
~~~
import numpy as np
from scipy.signal import correlate2d

pic = np.array(
    [
        [0, 0, 1, 0, 0, 0, 0],
        [0, 0, 1, 0, 1, 1, 1],
        [0, 0, 1, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0],
    ]
)
upright = np.array([[-1, 2, -1]] * 3)
lying = upright.T
for name, k in (("upright", upright), ("lying", lying)):
    m = correlate2d(pic, k, mode="valid")
    y, x = np.unravel_index(m.argmax(), m.shape)
    print(name, "\n", m, "\n  best place: row", y + 1, "column", x + 1)
~~~
In a network nobody draws these patterns. It learns them, and it learns hundreds.
% A key held against each door of a corridor. You hear the click where it fits.
! Comparing bright and dark pictures with the raw sum. A white area beats the right pattern. Subtract the mean and divide by the spread first.
? Why does one filter work in the whole picture? || A line is a line, no matter where. That saves numbers: nine weights instead of nine for each place.
@ When is the sum large? | The place looks like the pattern | The picture is large | The pattern has many zeros | The picture has many bright pixels in it || Matching signs add up.
@ Who chooses the filters in a trained network? | The training | The camera maker | The user, one by one | The file format || They are learned weights.
@ Why reuse one filter everywhere? | A line looks the same anywhere | Networks allow only one | It makes files larger | Networks can store only one filter || One detector, many places.

=== vi-data | Good pictures for training | 7 | dataset, labelling, bounding box, augmentation, split
> The model learns what your pictures show, also what you did not notice: the lamp, the table, the watermark.
& stack: Collect as in real life: rain, night, blur | Label two people, clear rules | Split by place or person, not by picture | Look at the errors and collect what is missing
~~~
import numpy as np

rng = np.random.default_rng(0)
cams = np.repeat(np.arange(8), 50)
place = rng.normal(0, 3, (8, 5))[cams]
y = (rng.random(400) < np.linspace(0.1, 0.9, 8)[cams]).astype(int)
X = place + rng.normal(0, 1, (400, 5))
from sklearn.neighbors import KNeighborsClassifier
from sklearn.model_selection import cross_val_score, GroupKFold, StratifiedKFold

m = KNeighborsClassifier(15)
print(
    "mixed pictures:   ",
    cross_val_score(m, X, y, cv=StratifiedKFold(4, shuffle=True, random_state=0))
    .mean()
    .round(2),
)
print(
    "new cameras only: ",
    cross_val_score(m, X, y, cv=GroupKFold(4), groups=cams).mean().round(2),
)
~~~
The features here hold only the place, nothing about the object. The mixed test is still happy. That is the trap.
% A pupil who learns the answers by the coffee stain on the card.
! Ten frames of the same video in training and test. That is not a test, that is remembering.
? How do you find such a trick of the model? || Test at a new place, and look at what it looks at. If it needs the grass to see the cow, show it a cow on the beach.
@ How do you split pictures from eight cameras? | By camera | At random, picture by picture | By file name | By colour || Else the test knows the places already.
@ Why two people for labels? | Differences show unclear rules | It is twice as quick | Models need two votes | Models need two votes for each picture || Where they disagree, the rule is missing.
@ Your model fails at night. What helps most? | Real pictures from the night | A longer training | A larger network | A longer training with the same photos || It has to see what it should know.

=== vi-detect | What and where: detectors | 7 | yolo, detector, box, confidence, nms, map
> A detector answers with boxes: where, what, and how sure. Every cell of the picture may make a proposal.
& flow: picture > features on several sizes > thousands of proposals > throw out weak and double ones > boxes
Confidence is a dial. Low finds more and invents more, high misses more. Choose it by what a mistake costs.
~~~
import numpy as np
truth = 10
hits = np.array([1, 1, 1, 0, 1, 1, 0, 1, 0, 1, 0, 0, 1, 0, 0])
conf = np.linspace(.97, .2, 15)
print("limit  found  of them right  precision  recall")
for t in (.9, .7, .5, .2):
    k = conf >= t - 1e-9
    tp = hits[k].sum()
    print(f"{t:>5} {k.sum():>6} {tp:>14} {tp / k.sum():>10.2f} {tp / truth:>7.2f}")
p = np.cumsum(hits) / np.arange(1, 16)
print("average precision:", round((p * hits).sum() / truth, 3))
~~~
% A teacher who points at everything that could be a bird, and a second one who crosses out the leaves.
! Comparing two models by one number only. mAP mixes all classes and all limits. Look at your class at your limit.
? One-stage or two-stage? || One-stage detectors such as YOLO look once and are quick enough for video. Two-stage ones look a second time at promising places: slower, often better with small things.
@ What does a box from a detector contain? | Place, class and confidence | The weight of the thing | The outline to the pixel | The next frame || Outlines need segmentation.
@ You lower the limit for confidence. What happens? | More found, more false alarms | Fewer found, fewer errors | The picture gets brighter | Fewer found, and all of them correct || You accept weaker proposals.
@ Why remove double boxes? | Many cells propose the same thing | To save disk space | Because boxes are ugly | Because models may show only one box || Only the surest of them should stay.

=== vi-segment | To the pixel: segmentation | 7 | segmentation, mask, semantic, instance, sam
> Segmentation colours each pixel by what it belongs to. Three kinds answer three questions.
& grid: kind ; answers ; example | semantic ; which class? ; road, sky, car | instance ; which one? ; car 1, car 2 | panoptic ; both ; road, car 1, car 2
Models like Segment Anything cut out whatever you click on, without knowing its name. A detector or your finger says where.
~~~
import numpy as np

y, x = np.mgrid[:60, :80]
true = (x - 40) ** 2 + (y - 30) ** 2 < 15**2

def score(p):
    i, u = (p & true).sum(), (p | true).sum()
    return float(round(i / u, 3)), float(round(2 * i / (p.sum() + true.sum()), 3))

for name, r, s in (
    ("exact", 15, 0),
    ("1 pixel too large", 16, 0),
    ("3 too large", 18, 0),
    ("shifted by 4", 15, 4),
):
    print(f"{name:<18} IoU, Dice:", score((x - 40 - s) ** 2 + (y - 30) ** 2 < r * r))
print(
    "all empty: pixel accuracy",
    (~true).mean().round(3),
    " IoU",
    score(np.zeros_like(true))[0],
)
~~~
% A box is a parcel around the cat. A mask is its fur, hair by hair.
! Pixel accuracy. If the tumour fills one percent, an empty mask has 99 percent right. Use IoU or Dice.
? Why are borders the hard part? || Even people disagree by a pixel or two there. For small things those pixels are half of the area, so small things score badly.
@ Two cows stand close together. You need to count them. Which kind? | Instance | Semantic, both are cow | A threshold | Classification || Semantic would make one cow area.
@ Why is pixel accuracy misleading? | The background is most of it | It is slow | It needs colour | It needs a second network to count || Doing nothing looks good.
@ What does a click model like SAM not tell you? | The name of the thing | Its outline | Its area in pixels | Where its edge is || It cuts out, it does not name.

=== vi-track | The same one again: tracking | 6 | tracking, id, kalman, sort, association, video
> A detector sees each picture fresh. A tracker decides: is this the same person as before?
& cycle: predict where it will be > detect > match both > correct
~~~
import numpy as np
from scipy.optimize import linear_sum_assignment
rng = np.random.default_rng(1)
pos, vel = np.array([10.0, 90.0]), np.array([4.0, -4.0])
est, v = pos.copy(), vel.copy()
last_only = pos.copy()
for t in range(1, 21):
    pos = pos + vel
    seen = rng.permutation(pos + rng.normal(0, .8, 2))
    for name, guess in (("move", est + v), ("last", last_only)):
        r, c = linear_sum_assignment(np.abs(guess[:, None] - seen[None]))
        if name == "move": est = .6 * seen[c] + .4 * guess
        else: last_only = seen[c]
print("true places            ", pos.round(1))
print("with a guess of motion ", est.round(1))
print("nearest to last place  ", last_only.round(1))
~~~
When both meet in the middle, only the one with a guess of the motion keeps them apart.
% Watching two children in a crowd. You look where they will come out behind the tree.
! Giving a new number at once when somebody disappears for a moment. Wait some frames before you close the file.
? What if motion is not enough? || Add looks: a short list of numbers for each person's appearance. After a long gap that brings the right number back.
@ What does tracking add to detection? | The same number over time | Better light | A name for each class | A name and a colour for each class || It connects the pictures.
@ Two people cross. What keeps them apart? | A guess of their motion | A larger box | A lower confidence | Slower video || You expect them on the other side.
@ Someone is hidden for five frames. What should the tracker do? | Wait and guess on | Delete the number at once | Restart all numbers | Swap with a neighbour || Short gaps are normal.

=== vi-pose | Joints and skeletons: pose | 6 | pose, keypoint, skeleton, heatmap, angle
> A pose model finds joints: shoulder, elbow, wrist. From three joints you get an angle, from angles an exercise.
& flow: person > a heat map for each joint > the hottest point > skeleton > angles
~~~
import numpy as np
def angle(a, b, c):
    u, v = np.subtract(a, b), np.subtract(c, b)
    return np.degrees(np.arccos(u @ v / np.linalg.norm(u) / np.linalg.norm(v)))

print("arm:", angle((0, 0), (0, 30), (25, 30)).round(), "degrees")
rng = np.random.default_rng(0)
t = np.linspace(0, 6 * np.pi, 180)
knee = 130 + 40 * np.cos(t) + rng.normal(0, 5, 180)
count, down = 0, False
for k in knee:
    if k < 105: down = True
    if k > 155 and down: count, down = count + 1, False
print("squats:", count)
~~~
% A stick figure. Children draw one, and everybody sees what it is doing.
! Counting with one limit. If the knee trembles around 120 degrees, you count ten squats for one. Use two limits: one for down, one for up.
? Why are heat maps better than guessing two numbers? || A picture can say "here, or perhaps there". A pair of numbers must be the middle of both, where nothing is.
@ What does a pose model find? | Points such as elbows | The weight of a person | The name of a person | The colour of the shirt || Joints, then lines between them.
@ Why two limits for counting? | Trembling would count double | One is for each leg | Models give two answers | One limit is for each of the two legs || Down and up need a clear distance.
@ How do you get an angle? | From three joints | From one joint | From the box | From the colour || Two lines that meet in one joint.

=== vi-ocr | Reading text in pictures | 6 | ocr, text, document, scan, layout
> Reading has three steps: find the lines, read each line, and understand the order of the page.
& flow: straighten and clean > find lines > read characters > use the language to repair > keep the layout
~~~
import difflib
seen = ["lnvoice", "Tota1", "12.5O", "Januarv"]
words = ["Invoice", "Total", "January", "Table", "Tax"]
for s in seen:
    m = difflib.get_close_matches(s, words, 1, .6)
    num = s.replace("O", "0").replace("l", "1")
    try: out = float(num)
    except ValueError: out = m[0] if m else s
    print(f"{s:<9} -> {out}")
items, total = [12.50, 7.90, 3.10], 23.50
print("adds up:", abs(sum(items) - total) < .005)
~~~
% Reading a wet letter: you guess the smudged word from the sentence.
! Believing every digit. A 3 for an 8 looks fine and costs money. Check sums, dates and check digits.
? Classic reading or a model that sees and speaks? || For clean print the classic way is quick, cheap and says where each word stands. For handwriting, tables and odd forms a vision model is stronger, but it can invent. Check it against rules.
@ Which step comes first? | Straighten and clean | Check the grammar | Translate | Count the words || Crooked lines are hard to read.
@ How do you catch a wrong digit on a bill? | Add up the items | Ask for a prettier font | Read it louder | Print it again || The sum must fit.
@ A vision model reads a receipt. What is the risk? | It may invent a line | It cannot see numbers | It needs a scanner | It reads backwards || It writes what is likely.

=== vi-face | Faces: what is possible and what is allowed | 7 | face, recognition, privacy, consent, bias
> Finding a face, comparing two faces and searching a face among millions are three different things, for the technology and for the law.
& grid: question ; example ; how careful | is there a face? ; focus of a camera ; little | is it the same person? ; unlock your phone ; with consent | who is it? ; search in a crowd ; often forbidden
~~~
import numpy as np

rate = 1 / 100_000
for n, what in (
    (1, "unlock a phone"),
    (500, "door of a company"),
    (1_000_000, "search in a city"),
):
    false = 1 - (1 - rate) ** n
    print(f"{what:<20} compared with {n:>9,}: chance of a wrong hit {false:.1%}")
errors = {"group A": (4, 2000), "group B": (31, 2000)}
print({k: f"{a / b:.2%} wrong" for k, (a, b) in errors.items()})
~~~
% A key that opens your door is useful. A list of who walks past every door is something else.
! Average accuracy. Early systems were almost perfect for some people and failed far more often for others, mostly for women with dark skin. Always measure by group.
? What do you do before building such a thing? || Ask if you need it at all. Then consent, a way without the face, short storage, on the device if possible, and somebody who may say no. Many countries have strict rules, so ask a lawyer.
@ Why is searching a million faces risky? | Small error rates add up | Faces are too small | Cameras are too slow | Faces in a crowd are always too small || Even a rare mistake happens then.
@ What does an average hide? | Groups with many errors | The size of the photo | The price | The number of cameras || Always look at each group.
@ Which use is the least delicate? | Focusing a camera on a face | Searching a face in a crowd | Guessing feelings at work | Listing visitors by name || Nobody is identified.

=== vi-vlm | Asking questions about pictures | 7 | vlm, clip, caption, question, multimodal
> A model that sees and reads turns a picture into something like words. Then you can ask, sort and search with sentences.
& flow: picture > patches > numbers in the same space as words > question > answer
~~~
import numpy as np

rng = np.random.default_rng(0)
text = {
    "a dog on grass": [1, 0.1, 0.8],
    "a red car": [0, 1, 0.1],
    "a birthday cake": [0.1, 0.2, 0],
}
T = np.array(list(text.values()))
T = T / np.linalg.norm(T, axis=1, keepdims=True)
photo = np.array([0.9, 0.05, 0.6]) + rng.normal(0, 0.05, 3)
photo /= np.linalg.norm(photo)
s = T @ photo
p = np.exp(s * 12)
p /= p.sum()
for t, a, b in zip(text, s, p):
    print(f"{t:<17} similarity {a:.2f}   share {b:.0%}")
~~~
That is how you sort pictures into classes you only just invented, without training.
% A dictionary where the left page holds photos and the right page sentences, and the same things lie at the same height.
! Letting it count or measure. "How many screws?" often goes wrong from seven or eight on. Use a detector for counting and let the model explain.
? How do you ask well? || Say what you will do with the answer, ask for one thing at a time, and let it name the place: "top left". Give it the part cut out if it is small.
@ How can such a model sort new classes without training? | Compare the photo with sentences | It asks the internet | It trains in secret | It asks the internet for each photo || Both live in the same space.
@ What is it weak at? | Counting many small things | Describing a scene | Naming a colour | Reading a sign || Exact numbers need another tool.
@ A detail is tiny in the photo. What helps? | Cut it out and send it larger | Ask more politely | Send it in grey | Ask ten times and take the average || The model sees the small patch better.

=== vi-defect | Finding the odd one: defects without examples | 6 | anomaly, defect, inspection, normal, autoencoder
> You have a thousand good parts and three broken ones. Learn what normal looks like, and report whatever is different.
& flow: many good parts > what is normal at each place? > new part > where is it far from normal?
~~~
import numpy as np
from scipy import ndimage

rng = np.random.default_rng(0)
good = 100 + 20 * np.sin(np.arange(40) / 5) + rng.normal(0, 3, (200, 30, 40))
mean, std = good.mean(0), good.std(0) + 1e-6

def check(part):
    z = ndimage.gaussian_filter(np.abs(part - mean) / std, 1)
    y, x = np.unravel_index(z.argmax(), z.shape)
    return float(z.max().round(2)), (int(y), int(x))

fine = 100 + 20 * np.sin(np.arange(40) / 5) + rng.normal(0, 3, (30, 40))
bad = fine.copy()
bad[12, 20:27] -= 18
limit = max(check(g)[0] for g in good[:100])
print("limit", limit, " good part", check(fine), " scratched part", check(bad))
~~~
% You notice one wrong note in a song you know, without knowing the note's name.
! Setting the limit with broken parts you happened to have. The next defect looks different. Set it with good parts: how far do they stray?
? What if the parts lie a little crooked? || Straighten them first, or compare features from a network instead of pixels. Else every edge is an alarm.
@ What do you learn from here? | Only good parts | Only broken parts | Half of each | Random photos || Defects are rare and always new.
@ How do you set the limit? | By how far good parts stray | By the first broken one | Always at 3 | By the first broken part that arrives || False alarms are what you can measure.
@ Parts lie slightly turned. What happens with pixel comparison? | False alarms at every edge | Nothing | It gets quicker | Defects can no longer be seen at all || Edges no longer lie on each other.

=== vi-edgeai | Seeing on a small device | 6 | edge, latency, quantization, onnx, fps, jetson
> Beside a conveyor belt there is no data centre. Count the milliseconds of the whole chain, not only of the model.
& bars: camera 12 | shrink the picture 9 | model 22 | remove doubles 6 | draw and send 11
~~~
steps = {"camera": 12, "resize": 9, "model": 22, "doubles": 6, "send": 11}
total = sum(steps.values())
print(f"one after the other: {total} ms, {1000 / total:.0f} pictures per second")
print(
    f"side by side: every {max(steps.values())} ms a picture, {1000 / max(steps.values()):.0f} per second, but still {total} ms old"
)
faster = {**steps, "model": 11}
print(
    f"model twice as fast: {total} -> {sum(faster.values())} ms, a gain of {1 - sum(faster.values()) / total:.0%}"
)
speed = 1.5
print(f"at {speed} m/s the part has moved {speed * total / 10:.0f} cm before you know")
~~~
% A relay race: a faster last runner does not help if the baton is dropped twice.
! Measuring only the model, on a warm laptop. On the device in July it gets hot, slows down, and there is no fan.
? Where do you begin to make it faster? || Smaller input, then a smaller model, then 8-bit numbers. And look at every second picture only, with a tracker in between.
@ The model gets twice as fast. Is the whole twice as fast? | No, only its part shrinks | Yes, always | It gets slower | Only at night || The other steps stay.
@ What does working side by side improve? | Pictures per second | The age of the answer | The accuracy | The battery || Each picture still walks through all steps.
@ What do you try first for speed? | A smaller picture | A new language | A larger model | More cameras || Half the side means a quarter of the work.

=== vi-3d | Building a scene from photos | 6 | sfm, slam, point cloud, bundle adjustment, reconstruction
> Many photos of one place hold its shape. Points seen from several sides fix each other and the cameras.
& cycle: match points > guess the cameras > calculate the points in space > correct everything together
~~~
import numpy as np
from scipy.optimize import least_squares

rng = np.random.default_rng(0)
P = rng.uniform([-2, 4], [2, 9], (12, 2))
cams = np.array([[0, 0], [1.0, 0.1], [2.1, -0.1]])
see = lambda P, c: (P[:, 0] - c[0]) / (P[:, 1] - c[1])
obs = [see(P, c) + rng.normal(0, 0.001, 12) for c in cams]

def err(v):
    c = np.vstack([[0, 0], [1.0, 0.1], v[:2]])
    Q = v[2:].reshape(12, 2)
    return np.concatenate([see(Q, a) - o for a, o in zip(c, obs)])

start = np.r_[1.5, 0, (P + rng.normal(0, 0.8, P.shape)).ravel()]
r = least_squares(err, start)
print(
    "error before",
    np.abs(err(start)).mean().round(4),
    " after",
    np.abs(r.fun).mean().round(5),
)
print("third camera:", r.x[:2].round(2), " true:", cams[2])
print(
    "points are off by",
    np.linalg.norm(r.x[2:].reshape(12, 2) - P, axis=1).mean().round(3),
    "m",
)
~~~
% Three friends describe a square from their windows. Together they can draw the map, and say where each window is.
! Turning on the spot. Without a step to the side there is no depth, only a wide picture. Walk around the thing.
? What is the difference between SfM and SLAM? || SfM takes a pile of photos and all night. SLAM does it live, while the robot moves, and notices when it comes back to a known place.
@ What is needed to get depth from photos? | A step to the side | A brighter lamp | A colour camera | A tripod || Only another place gives another angle.
@ What does the last correction change? | Points and cameras together | Only the colours | Only the first photo | The file names || All errors are shared out.
@ What helps a robot against slow drift? | Recognising a known place | Driving faster | A larger battery | Fewer pictures || It closes the loop and corrects the way.

=== vi-honest | When a vision model fails in the wild | 6 | robustness, domain shift, monitoring, corruption, calibration
> In the lab 98 percent, on site 80. Rain, dust, a new lamp or a tilted camera change the pictures, not the task.
& bars: clean 98 | slight blur 94 | low light 86 | camera moved 81
~~~
import numpy as np
from sklearn.datasets import load_digits
from sklearn.svm import SVC
from scipy import ndimage

X, y = load_digits(return_X_y=True)
m = SVC().fit(X[:1200], y[:1200])
T, t = X[1200:].reshape(-1, 8, 8), y[1200:]
rng = np.random.default_rng(0)
tests = {
    "clean": T,
    "half the light": T * 0.5,
    "blur": ndimage.gaussian_filter(T, (0, 0.8, 0.8)),
    "one pixel to the side": np.roll(T, 1, 2),
    "noise": T + rng.normal(0, 4, T.shape),
}
for k, v in tests.items():
    print(
        f"{k:<22} {m.score(v.reshape(-1, 64), t):.2f}   mean brightness {v.mean():.1f}"
    )
~~~
You often do not need labels to notice it: the mean brightness alone would have raised the alarm.
% A singer who is perfect in her own bathroom.
! Repairing it by training on everything at once. First find out which change does the damage. Sometimes a cloth for the lens is enough.
? What do you watch every day? || Brightness, sharpness, how sure the model is, how many things it finds per hour. And ten random pictures, looked at by a person.
@ What do you test before going live? | The same pictures, disturbed | Only the best pictures | The colour of the box | Only the best pictures you have ever made || Blur, dark, shifted: how much is lost?
@ How do you notice trouble without labels? | Watch brightness and confidence | You cannot | Ask the camera maker | Wait until a customer complains about it || The input changes before the errors show.
@ Accuracy fell after the holidays. What first? | Look at the pictures | Train for a week | Buy a larger model | Change the metric || Perhaps the camera was moved.

=== vi-shapes | Drawing on pictures: boxes, masks and slices | 6 | slice, mask, draw, box, crop
> A box is two slices. A mask is a yes-or-no table of the same size. With both you can cut, paint and measure.
& vs: Slice ; a rectangle, quick ; pic[2:5, 3:7] | Mask ; any shape ; pic[mask] = 0
~~~
import numpy as np
pic = np.full((6, 9), 50)
pic[1:4, 2:6] = 200
y, x = np.mgrid[0:6, 0:9]
circle = (y - 3) ** 2 + (x - 6) ** 2 <= 4
pic[circle] = 0
print(pic)
print("pixels in the circle:", circle.sum())
~~~
% Slices are straight scissors, masks are a stencil.
! Swapping x and y. In a table the row comes first, so a point at x=6, y=3 is pic[3, 6].
? Why is a crop often only a view? || pic[1:4, 2:6] shows the same memory. Painting into the crop paints the original. Take .copy() if you do not want that.
@ How do you read the pixel at x=6, y=3? | pic[3, 6] | pic[6, 3] | pic(6, 3) | pic[6][3] in every picture library || The row, so y, comes first.
@ What is a mask? | A yes-or-no table as large as the picture | A second photo of the same place | A list of corners | A filter against noise || True means: this pixel belongs to it.
@ You paint into a crop and the original changes. Why? | The crop is a view | The file was saved | NumPy has a bug | Python copies every slice twice || Slices share the memory.

=== vi-bright | Brighter, darker, more contrast | 6 | brightness, contrast, gamma, clip, uint8
> Adding makes everything brighter. Multiplying around the middle gives contrast. Gamma lifts the dark parts without burning the light ones.
& grid: change ; formula | brighter ; p + 40 | contrast ; (p - 128) * 1.5 + 128 | gamma ; 255 * (p / 255) ** 0.5
~~~
import numpy as np
p = np.array([0, 30, 100, 180, 250], dtype=np.uint8)
print("wrong:   ", p + np.uint8(40))
print("brighter:", np.clip(p.astype(int) + 40, 0, 255))
print("contrast:", np.clip((p.astype(float) - 128) * 1.5 + 128, 0, 255).astype(int))
print("gamma:   ", (255 * (p / 255) ** 0.5).astype(int))
~~~
% The blinds, the sunglasses, and a lamp only for the dark corner.
! Counting past 255. Small whole numbers begin again at 0, and the sky gets black spots. Change the type first and clip at the end.
? Why does gamma look more natural? || Our eyes see steps in the dark better than steps in the light. A root spreads the dark values and presses the light ones together.
@ 250 + 40 in uint8 gives? | 34 | 290 | 255 | An error in every case || It starts again at 0 after 255: 290 minus 256.
@ Which change helps a photo with a dark corner and a light window? | Gamma | Adding 100 | Contrast | Turning it || It lifts the dark, the window stays.
@ What does clip do? | It keeps values between two limits | It cuts the picture smaller | It removes noise | It rounds to whole numbers || Everything below 0 becomes 0, everything above 255 becomes 255.

=== vi-noise | Noise, and how to get rid of it | 6 | noise, median, average, salt and pepper
> Many small errors go away with an average. A few huge ones go away with the median.
& vs: Mean ; for fine grain ; a single white dot spoils it | Median ; for single wrong dots ; the odd one is ignored
~~~
import numpy as np
from scipy.ndimage import median_filter, uniform_filter

rng = np.random.default_rng(1)
clean = np.full((40, 40), 100.0)
grain = clean + rng.normal(0, 10, clean.shape)
dots = clean.copy()
dots[rng.random(clean.shape) < 0.05] = 255
for name, pic in (("grain", grain), ("dots", dots)):
    err = lambda q: np.abs(q - clean).mean().round(2)
    print(
        name,
        " before",
        err(pic),
        " mean",
        err(uniform_filter(pic, 3)),
        " median",
        err(median_filter(pic, 3)),
    )
~~~
% Ask nine neighbours for the time. If one of them jokes and says midnight, take the middle answer and not the average.
! Smoothing until nothing is left. Each filter also takes away fine lines. Use the smallest one that helps.
? Why does averaging ten photos of the same place work so well? || The place stays, the grain is new every time. With ten photos the grain falls to about a third, and no edge gets soft.
@ Single white dots all over the picture. What helps? | Median | Mean | More brightness | A larger file || The median ignores the odd one out.
@ Ten photos from a tripod. What happens to the grain in their average? | It falls to about a third | It grows ten times | It stays | It disappears completely || It falls with the root of the number of pictures.
@ What do you pay for smoothing? | Fine detail | Colour | Memory on disk | The size of the picture in pixels || Edges and thin lines get soft.

=== vi-files | JPEG, PNG and what they do to your data | 7 | jpeg, png, compression, artefacts, metadata
> PNG keeps every pixel. JPEG throws away what the eye hardly sees. For photos that is wonderful, for masks it is poison.
& vs: PNG ; exact, larger ; masks, screenshots, labels | JPEG ; small, not exact ; photos | WebP, AVIF ; smaller still ; the web
Many cameras write the turn of the camera into the file instead of turning the pixels. A program that ignores this note sees people lying down.
% A photocopy against a retelling. The retelling is shorter, but the commas are gone.
! Saving label masks as JPEG. The classes 1 and 2 become 0, 1, 2 and 3 along each edge.
? Why should you not save a JPEG again and again? || Every saving throws something away. Keep the original and write results to new files.
@ In which format do you save a mask with class numbers? | PNG | JPEG | JPEG with low quality | A screenshot of it as JPEG || Every number must stay as it is.
@ Photos from a phone arrive turned by 90 degrees. Why? | The turn is only a note in the file | The camera is broken | NumPy turns pictures | The photo is too large || The note is called EXIF orientation. Apply it when loading.
@ What does JPEG throw away? | Fine changes that eyes hardly see | Every second row | All colours but three | The names of the people || It works on blocks of 8 by 8 pixels.

=== vi-hsv | Finding things by colour | 6 | hsv, hue, saturation, colour range, segment
> In RGB a shadow changes all three numbers. In HSV the hue stays the same and only the value falls. So you search for the hue.
& stack: Hue: which colour on the wheel | Saturation: how strong, grey is 0 | Value: how light
~~~
import colorsys

for name, rgb in (
    ("red in the sun", (230, 40, 40)),
    ("red in the shade", (92, 16, 16)),
    ("grey wall", (120, 118, 121)),
):
    h, s, v = colorsys.rgb_to_hsv(*(c / 255 for c in rgb))
    print(f"{name:17} hue {h * 360:5.0f}  strong {s:.2f}  light {v:.2f}")
~~~
% The same jacket at noon and at dusk. You still call it red.
! Red sits at both ends of the wheel, near 0 and near 360 degrees. You need two ranges.
? Why also ask for enough saturation? || Grey has almost no colour. Its hue is chance and jumps wildly, as with the wall above.
@ What stays nearly the same in the shade? | Hue | Value | All three RGB numbers | The file size || Less light lowers the value only.
@ Why does a search for red need two ranges? | Red lies at both ends of the wheel | Red is two colours | Cameras see it twice | Because red has twice the wavelength of blue || 350 and 10 degrees are both red.
@ Pixels with almost no saturation: what about their hue? | It is chance | It is always red | It is 180 | It is exact || Without colour there is no direction on the wheel.

=== vi-hough | Finding lines: everybody votes | 6 | hough, line, voting, accumulator, angle
> Every edge point votes for all lines that could run through it. Where many votes meet, there is a line.
& flow: edge points > each votes for every angle > a table of votes > the maximum is a line
~~~
import numpy as np
pts = [(x, 10 - x) for x in range(0, 11, 2)] + [(3, 1), (9, 8)]
angles = np.deg2rad(np.arange(0, 180, 5))
votes = {}
for x, y in pts:
    for i, a in enumerate(angles):
        d = round(x * np.cos(a) + y * np.sin(a), 1)
        votes[i * 5, d] = votes.get((i * 5, d), 0) + 1
for (a, d), n in sorted(votes.items(), key=lambda z: -z[1])[:3]:
    print("angle", a, "distance", d, "votes", n)
~~~
% Seven witnesses each name all streets they know. Only one street is named by all.
! Boxes that are too fine. The votes scatter over neighbours and nobody wins. Too rough, and two lines become one.
? Why does it still work with holes in the line? || The points need not touch. Those that are missing simply do not vote.
@ What does one edge point vote for? | All lines through it | The nearest point | One line only | The corner of the picture || It does not know its line yet.
@ What is the winner? | The box with most votes | The first line | The longest pixel row | The brightest point || Many points agree on it.
@ A line is half covered by a car. What happens? | It still gets many votes | The method stops | It becomes a circle | It is found twice, once per side || The visible points vote as before.

=== vi-contour | Outlines and what they tell | 6 | contour, area, perimeter, roundness, shape
> An outline turns a blob into numbers: area, length of the edge, how round, how long. Often that is enough to sort things.
& grid: number ; says | area ; how large | 4π·area / edge² ; 1 for a circle, less for long things | width / height ; standing or lying
~~~
import numpy as np
def numbers(poly):
    p = np.array(poly, float)
    q = np.roll(p, -1, axis=0)
    area = abs((p[:, 0] * q[:, 1] - q[:, 0] * p[:, 1]).sum()) / 2
    edge = np.hypot(*(q - p).T).sum()
    return [float(round(v, 2)) for v in (area, edge, 4 * np.pi * area / edge**2)]
t = np.linspace(0, 2 * np.pi, 60, endpoint=False)
print("circle", numbers(np.c_[5 * np.cos(t), 5 * np.sin(t)]))
print("square", numbers([(0, 0), (9, 0), (9, 9), (0, 9)]))
print("stick ", numbers([(0, 0), (40, 0), (40, 2), (0, 2)]))
~~~
% A fingerprint for shapes: three numbers, and you know coin from nail.
! Measuring in pixels and calling it millimetres. Put something of known size into the picture.
? When do outlines beat a neural network? || Same light, clean background, clear shapes: a factory belt, for example. It is quick, can be explained and needs no training pictures.
@ What is the roundness of a perfect circle? | 1 | 0 | 3.14 | 100, because it is measured in percent || Every other shape has less.
@ A long thin stick has a roundness of? | Nearly 0 | Nearly 1 | Exactly 2 | Below zero || Much edge for little area.
@ How do you get from pixels to millimetres? | With something of known size in the picture | By dividing by 255 | By guessing | It is the same || One coin of 23 mm gives you the scale.

=== vi-aug | One photo becomes twenty: augmentation | 6 | augmentation, flip, crop, rotate, robust
> Turn, crop and tint the training photos at random. The model learns that a cat stays a cat. It must be a change that also happens in life.
& flow: photo > flip? > crop > turn a little > other light > training
~~~
import numpy as np
rng = np.random.default_rng(3)
pic = np.arange(16).reshape(4, 4)
def change(p):
    if rng.random() < 0.5:
        p = p[:, ::-1]
    y, x = rng.integers(0, 2, 2)
    p = p[y : y + 3, x : x + 3]
    return np.clip(p + rng.integers(-2, 3), 0, None)
for _ in range(3):
    print(change(pic), "\n")
~~~
% You know your friend with a hat, from the side and in the rain. The model wants to learn that too.
! Changes that change the answer. A mirrored 'b' is a 'd', a turned 6 is a 9, a mirrored road sign is wrong.
? Do you also change the test pictures? || No. The test should be like real life. Some average over a few changed copies at the end, that is called test-time augmentation.
@ For which task is mirroring wrong? | Reading letters | Finding cats | Finding clouds | Counting cells || A mirrored letter is another letter.
@ Where do the random changes belong? | Only into the training | Only into the test | Into both equally | Into the labels || The test stays as in life.
@ A box marks the dog and you mirror the photo. What about the box? | It must be mirrored too | It stays | It is deleted | It grows by the size of the dog || Else it marks the empty side.

=== vi-transfer | Start with eyes that already see | 6 | transfer learning, backbone, fine-tuning, freeze
> A network trained on millions of photos knows edges, fur and wheels. You only teach it your last step.
& stack: Your new last layer: learns your classes | Upper layers: thaw later, small steps | Lower layers: edges and textures, stay frozen
~~~norun
import torch, torchvision
net = torchvision.models.resnet18(weights="DEFAULT")
for p in net.parameters():
    p.requires_grad = False                 # freeze everything
net.fc = torch.nn.Linear(net.fc.in_features, 3)   # new head for 3 classes
opt = torch.optim.AdamW(net.fc.parameters(), lr=1e-3)
~~~
% A cook learns a new dish in an evening. Holding a knife is not part of the lesson any more.
! Large steps in the old layers. The learned eyes forget what they know. Thaw late, with a learning rate a hundred times smaller.
? What if your pictures are quite different, for example X-rays? || It usually still helps, because edges are edges. But thaw more layers, and test if a network from the same field is better.
@ What do you train first? | The new last layer | The first layer | All layers with large steps | Nothing at all || The rest already sees well.
@ Which learning rate do thawed old layers get? | A much smaller one | A much larger one | Zero for ever | The same as at the very beginning of a new network || They should only bend a little.
@ You have 200 photos. What is wise? | Take a trained network | Train a large one from zero | Give up | Copy each photo a thousand times || 200 photos are enough for a new last step.

=== vi-measure | How good is a box? IoU and friends | 6 | iou, precision, recall, map, dice
> Overlap divided by everything covered. 1 is perfect, 0 is beside it. At 0.5 people begin to say: found.
& cells: both boxes / only yours / only the right one
~~~
def iou(a, b):
    w = min(a[2], b[2]) - max(a[0], b[0])
    h = min(a[3], b[3]) - max(a[1], b[1])
    both = max(w, 0) * max(h, 0)
    area = lambda r: (r[2] - r[0]) * (r[3] - r[1])
    return both / (area(a) + area(b) - both)

truth = (10, 10, 50, 50)
for name, box in (
    ("exact", (10, 10, 50, 50)),
    ("shifted by 10", (20, 20, 60, 60)),
    ("too large", (0, 0, 60, 60)),
    ("beside", (60, 60, 90, 90)),
):
    print(f"{name:14} {iou(truth, box):.2f}")
~~~
% Two towels on the sand. How much of the covered sand lies under both?
! Small things. For a box of 10 pixels an error of 2 pixels costs almost half of the points. Look at small and large things apart.
? What does mAP@50:95 mean? || Average precision for each class, again and again with stricter limits from 0.50 to 0.95, and then the average of all. One number, but it hides which class is bad.
@ Two boxes of area 100 share 50. What is the IoU? | 0.33 | 0.50 | 0.25 | 1.00 || 50 divided by 150.
@ The box is much too large but holds the whole thing. IoU? | Clearly below 1 | 1, because everything is inside | 0 | More than 1 || The extra area counts against it.
@ Why look at small things apart? | A few pixels cost them much more | They are never important | They have no boxes | Small things have larger errors in the labels only || 2 pixels of 10 are a lot, 2 of 500 nothing.

=== vi-heat | Where does the network look? | 7 | saliency, grad-cam, occlusion, explain, heat map
> Cover a part of the picture and watch the answer. If it falls, that part was important. This works with every model.
& flow: cover one tile > ask again > note how much the answer falls > next tile > a heat map
~~~
import numpy as np
pic = np.zeros((6, 6))
pic[1:3, 3:5] = 1
weights = np.zeros((6, 6))
weights[1:3, 3:5] = 0.2
weights[5, 0] = 0.6
pic[5, 0] = 1
model = lambda p: (p * weights).sum()
full = model(pic)
heat = np.zeros((3, 3))
for r in range(3):
    for c in range(3):
        q = pic.copy()
        q[r * 2 : r * 2 + 2, c * 2 : c * 2 + 2] = 0
        heat[r, c] = full - model(q)
print(heat.round(2))
~~~
The thing is at the top right. But the hottest tile is at the bottom left: there sits a watermark.
% A detective takes one witness after the other out of the room and looks when the story falls apart.
! Believing pretty heat maps at once. Some methods give almost the same map for an untrained network. Test yours with one.
? What do you do if the model looks at the watermark? || Remove it from the training, or put it on all classes alike. Then test again, also at a new place.
@ You cover the background and the answer collapses. What does that mean? | The model uses the background | The model is very good | The picture is too small | The cover had the wrong colour, so nothing || It learned the scene and not the thing.
@ What does covering tiles need from the model? | Only its answers | Its weights | Its gradients | Its training pictures || It works from the outside.
@ How do you test a method for heat maps? | Try it on an untrained network | Ask if the map is pretty | Use brighter colours | Print it on paper || If the map stays the same, it does not show what was learned.

=== vi-vit | Pictures as sentences: vision transformers | 6 | vit, patches, attention, position, tokens
> Cut the picture into tiles, turn each tile into a vector and treat them like words. Every tile may look at every other from the start.
& flow: picture > 16 by 16 tiles > each a vector > add its place > transformer > answer
~~~
import numpy as np
pic = np.random.default_rng(0).random((224, 224, 3))
k = 16
tiles = pic.reshape(224 // k, k, 224 // k, k, 3).swapaxes(1, 2).reshape(-1, k * k * 3)
print("tiles and numbers per tile:", tiles.shape)
print("pairs that look at each other:", tiles.shape[0] ** 2)
for size in (224, 448, 896):
    n = (size // k) ** 2
    print(size, "pixels:", n, "tiles,", f"{n * n:,} pairs")
~~~
% A jigsaw. You do not only look at the neighbour piece, you look at all pieces on the table.
! Doubling the size of the picture. That is four times the tiles and sixteen times the pairs.
? Why do they need more training pictures than convolution networks? || A convolution knows from the start that neighbours belong together. A transformer has to learn that. With much data this freedom becomes an advantage.
@ How many tiles of 16 pixels has a picture of 224 by 224? | 196 | 224 | 14 | 256, one for each colour value || 14 times 14.
@ Why does a tile need its place? | Else the order is lost | To make it larger | For the colour | To save memory || Without it the picture is a bag of tiles.
@ The picture gets twice as wide and high. The pairs grow how much? | 16 times | 2 times | 4 times | 8 times || Four times the tiles, and pairs are squared.

=== vi-clip | Words and pictures in one room: CLIP | 6 | clip, embedding, zero-shot, contrastive, similarity
> Two networks learn to put a photo and its sentence at the same place. Then you can sort photos with words you never trained.
& vs: Photo ; network A ; vector | Sentence ; network B ; vector, should be close
~~~
import numpy as np
norm = lambda v: v / np.linalg.norm(v, axis=-1, keepdims=True)
words = {"a dog": [0.9, 0.1, 0.2], "a cat": [0.2, 0.9, 0.1], "a car": [0.1, 0.1, 0.95]}
photo = norm(np.array([0.8, 0.35, 0.1]))
T = norm(np.array(list(words.values())))
s = T @ photo
p = np.exp(s * 20) / np.exp(s * 20).sum()
for w, a, b in zip(words, s, p):
    print(f"{w:6} similar {a:.2f}  share {b:.2f}")
~~~
% A party where each photo stands next to its caption. A new guest is judged by who stands nearby.
! Asking with one bare word. "crane" is a bird and a machine. "a photo of a crane, a bird" works better.
? What can it not do well? || Counting, left and right, fine kinds of the same family. It learned what goes with what on the internet, with all its habits and prejudices.
@ What are photo and sentence pushed to in training? | Close together if they belong together | To opposite corners | To zero | To the same length only || And away from all that do not belong.
@ Sorting without training for these classes is called? | Zero-shot | Overfitting | Bootstrapping | Backpropagation || You describe the classes in words.
@ How can you make the words better? | Write a small sentence with the setting | Use only capital letters | Take the shortest word | Repeat the word ten times || The model learned from captions, not from single words.

=== vi-gen | How a picture is made from noise | 7 | diffusion, noise, denoise, guidance, latent
> Learn to remove a little noise. Then begin with pure noise and do it fifty times. At each step the words say in which direction.
& cycle: noise > the network guesses the noise > take a little away > still noisy? again
~~~
import numpy as np
rng = np.random.default_rng(0)
target = np.array([3.0, -1.0, 2.0])      # stands for a real picture
x = rng.normal(0, 1, 3) * 5              # pure noise
for step in range(1, 31):
    guess = x - target                   # a perfect network would say this
    x = x - 0.2 * guess + rng.normal(0, 0.15, 3) * (1 - step / 30)
    if step in (1, 5, 15, 30):
        print(step, x.round(2))
~~~
Here we know the goal. A real network has only seen millions of pictures and guesses what noise would look like on a picture that fits the words.
% Seeing a face in the clouds, and then rubbing away everything that does not look like it.
! Trusting the picture as proof. It is a likely picture, not a photo of something that happened. Say so when you share it.
? Why do most work in a latent space? || They first press the picture into a much smaller table and remove the noise there. That is dozens of times less work, a decoder makes the pixels at the end.
@ With what does it start? | Noise | A white page | A photo from the internet | The most similar training picture || Another noise gives another picture.
@ What does the network learn? | To guess the noise in a picture | To draw lines | To search the web | To copy photos by their name || If you know the noise, you can take it away.
@ The same prompt gives another picture. Why? | Other starting noise | A bug | The words were changed | The network learned in between || With the same seed it comes out the same.

=== vi-super | Sharper than the photo: what is possible | 6 | super resolution, upscaling, invented detail
> A model can make a small picture large and sharp. But it invents the detail. It is a guess that looks good.
& vs: Bicubic ; honest and soft | Trained model ; sharp, partly invented | Many photos of the same place ; real extra detail
% A restorer fills the missing part of a fresco. It fits, but nobody knows if the hand was there.
! Reading a number plate or a face out of twenty pixels. The model gives you some plate. It is not the plate.
? Where does real detail come from? || From more measurements. Several slightly moved photos of the same thing hold more than one. That is how phones do it at night.
@ A model shows a clear face from 16 by 16 pixels. What is it? | A likely face, invented | The real person | A mistake of the screen | Proof, if the model is large enough || The information was not in the picture.
@ Which way gives real extra detail? | Several photos of the same scene | A larger model | A sharper screen | Saving as PNG || More measurements, more information.
@ Where is a trained upscaler fine? | Old films for watching | Evidence in court | Measuring cells | Reading house numbers for the police || If it only has to look good, guessing is allowed.

=== vi-active | Which photo should you label next? | 6 | active learning, uncertainty, labelling cost, diverse
> Let the model say where it is unsure, and label those. Well-chosen photos often teach more than the same number at random.
& cycle: train > find unsure photos > label them > train again
~~~
import numpy as np
from sklearn.datasets import load_digits
from sklearn.svm import SVC

X, y = load_digits(return_X_y=True)
X = X / 16
test, pool = np.arange(1297, 1797), np.arange(1297)
new = lambda: SVC(gamma=0.03, C=10)

def run(clever, seed):
    rng = np.random.default_rng(seed)
    have = list(rng.choice(pool, 30, replace=False))
    for _ in range(12):
        m = new().fit(X[have], y[have])
        rest = np.setdiff1d(pool, have)
        d = np.sort(m.decision_function(X[rest]), axis=1)
        order = (
            np.argsort(d[:, -1] - d[:, -2]) if clever else rng.permutation(len(rest))
        )
        have += list(rest[order[:10]])
    return new().fit(X[have], y[have]).score(X[test], y[test])

print(
    "150 labels at random:      ", np.mean([run(False, s) for s in range(3)]).round(3)
)
print(
    "150 labels, the unsure ones:", np.mean([run(True, s) for s in range(3)]).round(3)
)
~~~
% A pupil who does not repeat what he knows, but asks about the page he does not understand.
! Only the unsure ones. Among them are broken photos and doubles. Mix in some random ones and choose different kinds.
? How do you know that it really helps? || Keep a random test set that never comes from this choice, and draw both curves: random and chosen.
@ Which photos do you label next? | Those where the two best answers are close | Those the model is sure about | The largest files | The newest || There it can learn most.
@ Why some random photos too? | To find what the model does not know that it misses | They are cheaper | They are prettier | They make the training quicker || It can be sure and wrong.
@ What must the test set be? | A random part of real life | Only hard photos | Photos chosen by the model | The same as the training || Else you measure your choice.

=== vi-video | Video: a stack of pictures with memory | 6 | video, frames, sampling, action, temporal
> 25 pictures a second, almost all alike. Choose a few, and look at the change between them. An action is what happens between the pictures.
& stack: One picture: what is there? | Two pictures: what moves? | Many: what is happening?
~~~
import numpy as np

fps, seconds = 25, 60
frames = fps * seconds
size = 1280 * 720 * 3
print(
    "frames:", frames, " raw size:", round(frames * size / 1e9, 1), "GB for one minute"
)
rng = np.random.default_rng(0)
scene = np.repeat(rng.random((4, 8, 8)), [10, 25, 5, 20], axis=0) + rng.normal(
    0, 0.02, (60, 8, 8)
)
change = np.abs(np.diff(scene, axis=0)).mean(axis=(1, 2))
print("cuts after picture:", np.where(change > 0.15)[0] + 1)
~~~
% A flip book. One page shows a man with a raised arm. Is he waving or falling? You need the next pages.
! Splitting frames at random into training and test. Neighbours are twins. Split by video.
? How do you save work? || Look at one picture a second for things, and at small groups close together only where something moves.
@ Is the door opening or closing? What do you need? | Several pictures in order | One sharp picture | A larger picture | The sound only || A single picture looks the same in both cases.
@ How do you split videos into training and test? | By video | Picture by picture | By brightness | Even and odd pictures || Neighbouring pictures are almost the same.
@ What finds a cut in a film? | A sudden large change between two pictures | The darkest picture | Every 25th picture | The file size of the whole film || Within a scene little changes.

=== vi-calib | Is 0.9 really ninety percent? Doubt in vision | 7 | calibration, uncertainty, temperature, out of distribution
> A network can be sure and wrong. Group the answers by how sure it was, and compare with how often it was right.
& vs: It says 0.9 ; right in 7 of 10 ; too sure | After scaling ; says 0.7 ; right in 7 of 10
~~~
import numpy as np

rng = np.random.default_rng(0)
true_z = rng.normal(1.2, 1.2, 20000)
right = rng.random(20000) < 1 / (1 + np.exp(-true_z))
shown = true_z * 2.5  # the network shouts

def gap(T):
    p = 1 / (1 + np.exp(-shown / T))
    b = np.minimum((p * 10).astype(int), 9)
    return sum(
        abs(p[b == k].mean() - right[b == k].mean()) * (b == k).mean()
        for k in range(10)
        if (b == k).any()
    )

for T in (1, 1.5, 2.5, 4):
    print("divided by", T, " average gap", round(gap(T), 3))
~~~
% A weather man who always says "surely". You learn to divide his words by two.
! Being sure about things from another world. A cat detector is also 99 percent sure about a toaster. Test with foreign pictures too.
? What does temperature scaling change? || Not the order of the answers and not the accuracy, only how loud they are. One number, found on a separate set of data.
@ In 100 cases it says 0.8. When is it calibrated? | If about 80 are right | If all are right | If 20 are right | If it says 0.8 every time || The words fit reality.
@ What changes with temperature scaling? | Only how sure it sounds | The accuracy | The classes | The order of the answers || All values are divided by the same number.
@ The network sees something that was never in the training. What may happen? | It is very sure and wrong | It always says "I do not know" | It stops | It learns the new class at once || It has to choose one of its classes.

=== vi-attack | A sticker that fools the camera | 6 | adversarial, robust, attack, perturbation, defence
> A tiny, well-aimed change can turn the answer around, and a person sees nothing. Many small pushes in the same direction add up.
& flow: picture > gradient: which way hurts? > a tiny step for every pixel > another answer
~~~
import numpy as np
rng = np.random.default_rng(0)
w = rng.normal(0, 1, 10000)                    # a simple model with 10,000 pixels
x = rng.random(10000)
x = x - w * (w @ x - 40) / (w @ w)             # its score is now +40: clearly "cat"
print("before:", round(w @ x, 1))
eps = 0.01                                     # each pixel changes by 1 percent
print("aimed: ", round(w @ (x - eps * np.sign(w)), 1))
print("random:", round(w @ (x + eps * rng.choice([-1, 1], 10000)), 1))
~~~
% Ten thousand people each lean on a wall with one finger, all on the same side.
! Thinking that noise tests are enough. Random changes cancel each other out. An aimed one does not.
? What helps? || Train with aimed changes too, do not let one camera decide alone, and keep a second check for actions that matter. A complete defence does not exist so far.
@ Why does random noise of the same size do little? | The pushes cancel out | It is too bright | The network ignores noise | Random numbers are always smaller || Half go left, half go right.
@ What makes the attack aimed? | It follows the gradient of the model | It changes only one pixel | It uses strong colours | It is printed on paper || Each pixel is pushed where it hurts.
@ A camera opens a door by face. What is wise? | A second, different check | A larger photo | Trust above 0.99 | Hiding the file name of the model || One sense alone can be fooled.

=== vi-project | A vision project from idea to use | 7 | project, plan, metric, monitoring, checklist
> First ask what a mistake costs. Then take the simplest thing that could work. Most of the time goes into pictures, not into networks.
& flow: What is the decision? > 200 real photos > simple start > look at errors > better data > test at a new place > watch it in use
% Building a boat: you try it in the harbour before you cross the sea.
! Beginning with the network. Three weeks later someone notices that the camera hangs where the sun blinds it.
? When is it good enough? || When the errors that remain cost less than what is saved, and a person sees the doubtful cases. That is a sentence for the boss, not a number for a paper.
@ What do you clear up first? | What a mistake costs | Which graphics card | The name of the project | Which network is newest || It decides about limits and the whole plan.
@ After the first model, what brings most? | Looking at the errors and mending the data | A larger network at once | More layers | A nicer report || Errors have groups, and groups have reasons.
@ Half a year later the results fall. What do you check first? | If the pictures have changed | If Python is too old | The logo of the firm | If the network got tired from use || New lamp, dirty lens, other packaging.

=== vx-exif | The photo lies on its side | 3 | EXIF, orientation, metadata
> A phone saves the picture as the sensor sees it, and a note: "turn me". Some programs read the note, others do not.
& flow: file > read the note > turn > remove the note > work
~~~norun
from PIL import Image, ImageOps
img = ImageOps.exif_transpose(Image.open("photo.jpg")).convert("RGB")
~~~
You hold the phone upright, but the sensor lies sideways. So the phone saves the picture as the sensor saw it, with a note "turn by 90 degrees" in the EXIF data. Your photo app reads the note, and many programs for training do not. Then half of your portraits lie on their side. One line at the start, right after loading, repairs it. If boxes were drawn, check in which position. Look at ten pictures with their boxes before you train. And remove the note with the place before you share photos, or everybody knows where you live.
% A letter with "this side up" that nobody reads.
! Boxes drawn on the turned picture, training on the unturned one.
? What else is in the note? || Time, camera, and often the place. Remove it before you share a photo.
@ The model fails on phone pictures only. First suspicion? | The turn note | The lens | The colours | The size of the screen || Portrait photos lie on their side.
@ When do you turn the picture? | Right after loading, once | After training | In each step again | Never || Then all later steps see the same picture.
=== vx-letterbox | Making it square without squeezing | 3 | resize, padding, aspect ratio
> Shrink until the long side fits, fill the rest with grey. And move the boxes in the same way.
& vs: Squeezed ; a car becomes a phone box | With edge ; shape stays, grey at top and bottom
~~~
w, h, S = 1920, 1080, 640
s = S / max(w, h)
nw, nh = round(w * s), round(h * s)
pad = ((S - nw) // 2, (S - nh) // 2)
x, y = 960, 200
print(nw, nh, "edge", pad, " point:", (x * s + pad[0], round(y * s + pad[1])))
~~~
The picture is 1920 x 1080 and the model wants 640 x 640. The long side decides: 640 divided by 1920 is one third. So the picture becomes 640 x 360, and 280 rows are missing. Half of them, 140, go to the top and half to the bottom, in grey. A point at (960, 200) moves to (320, 207): times one third, and 140 further down. To get back from the model's answer, subtract 140 and multiply by 3. If you forget the way back, all boxes sit too low, and everybody searches for the mistake in the model.
% A wide film on a square screen has black bars.
! Training with squeezing, using it with bars.
? How do I get back? || Take off the edge, divide by the scale.
@ 3000 x 1500 into 600 x 600. How large is the picture itself? | 600 x 300 | 600 x 600 | 300 x 300 | 1200 x 600 || Factor 0.2.
@ 1000 x 500 into 500 x 500. How large is the edge at the top? | 125 | 250 | 500 | 0 || The picture becomes 500 x 250, and 250 missing rows are split in two.
=== vx-bgr | Why is everybody blue? BGR and RGB | 3 | BGR, RGB, OpenCV
> OpenCV gives blue first, nearly all others red first. Swap once, right after loading.
& cells: *R* G B | B G *R* | the same dot, another order
~~~
import numpy as np
dot = np.array([[[255, 0, 0]]], dtype=np.uint8)
print("red read the other way round:", dot[..., ::-1][0, 0])
~~~
A dot has three numbers. OpenCV writes blue, green, red, for historical reasons. Pillow, matplotlib and nearly all models want red, green, blue. If you mix them up, nothing crashes. Faces turn blue on the screen, which you see. In a model you see nothing, it only gets some points worse. In the code, «dot[..., ::-1]» turns the last axis round. With OpenCV: «cv2.cvtColor(img, cv2.COLOR_BGR2RGB)». Do it at one place, directly after loading, and write it in a comment. Swapping twice puts you back where you began.
% Surname, first name. Or first name, surname?
! Swapping twice. Or in three different places.
? Does the model notice? || It does not crash, it only gets worse. That is what makes it nasty.
@ Faces look blue. What do you do? | Turn the colour order round | Brighten | Train anew | Change the lens || Red and blue are swapped.
@ What does a swapped picture do to a model? | It gets worse without any error | It crashes | It gets better | It turns the picture || That is why this mistake can live for months.
=== vx-normalize | The numbers the model knows | 3 | normalisation, mean, standard deviation
> Bring 0 to 255 to 0 to 1, take off the mean, divide by the spread. Use exactly the numbers of the training.
& flow: 0 to 255 > / 255 > - mean > / spread > model
~~~
mean, std = (.485, .456, .406), (.229, .224, .225)
print([round((v / 255 - m) / s, 2) for v, m, s in zip((128, 128, 128), mean, std)])
~~~
A grey dot of 128 becomes 0.50. Then the mean of the training pictures is taken off and the result divided by their spread: (0.50 - 0.485) / 0.229 is 0.07 for red. The model has seen only such numbers, around 0. If it now gets 128 instead, everything looks a thousand times brighter than the sun. The numbers in the example come from ImageNet, and very many models use them. Others want -1 to 1. Do not guess: load the processor together with the model. And do the same in training and in use.
% Tuning the guitar to the band's note.
! Forgetting / 255. Then the model sees suns everywhere.
? Where do I find the right numbers? || With the model: its processor or its card.
@ The model was trained with these numbers. When using it you take ... | the same | new ones | none | random ones || Same tuning.
@ You forget the step "/ 255". What does the model see? | Extremely bright pictures everywhere | Black pictures | Smaller pictures | Nothing changes || The values are then up to 255 times too large.
=== vx-splitpic | Neighbouring pictures are twins | 3 | leakage, split by scene, duplicates
> Pictures of one video, one patient or one place belong together, all on the same side. Otherwise the test is a memory game.
& vs: By picture ; 98 percent, a lie | By place ; 81 percent, the truth
A video has 30 pictures a second. Picture 101 looks like picture 100. If one is in training and the other in the test, the model only has to remember. The result is 98 percent, and with a new video it is 81. So divide by video, by patient or by place. 10,000 frames from 20 videos are honestly 20 examples: 16 for training, 4 for testing. Taking every 30th frame loses hardly anything and saves a lot of time. Also look for doubles between your data and data from the internet, because the same photo often wanders through several collections.
% Two photos taken one after the other: spot the difference.
! Mixing the frames of a video at random.
? How do I find twins? || Shrink all pictures to 8 x 8 and compare, or compare the vectors of a model.
@ You have 10,000 frames from 20 videos. How do you split? | By video | By frame | Alphabetically | By size || 20 videos are 20 examples.
@ You need more honest variety. What helps most? | More videos from new places | More frames of the same videos | Sharper frames | Mirrored frames || New places bring something the model has not seen.
=== vx-phash | A fingerprint for pictures | 3 | perceptual hash, near duplicates
> Shrink to 9 x 8, ask of each pair: is the left one brighter? 64 answers are the fingerprint.
& flow: photo > tiny and grey > left brighter? > 64 bits > count the differences
~~~
import numpy as np

rng = np.random.default_rng(0)
a = rng.random((8, 9))
b = a + rng.normal(0, 0.03, a.shape)
c = rng.random((8, 9))
h = lambda p: p[:, :-1] > p[:, 1:]
print("copy:", (h(a) != h(b)).sum(), " other picture:", (h(a) != h(c)).sum(), "of 64")
~~~
The picture is made tiny and grey, 9 x 8 dots. For each neighbouring pair one asks: is the left one brighter? That gives 64 answers of yes or no. A copy with a little noise differs in 1 answer, another picture in 34, about half, as with coins. Saving as JPEG or making it smaller hardly changes these answers. Turning or cropping does. So you find doubles in a large collection in seconds, because comparing 64 bits is very quick. For "similar thing, other photo" it is no use. For that you need the lists of numbers from a network.
% Recognising a friend from far away by his walk.
! Using a normal file hash. One changed dot, and everything is different.
? From when is it the same? || Up to about 5 to 10 of 64 different. Look at some examples.
@ Two fingerprints differ in 32 of 64 bits. What are they? | Different pictures | The same | Twins | Broken || Half is pure chance.
@ The copy was turned by 90 degrees. Does the fingerprint find it? | No, neighbours are different now | Yes, always | Only at night | Only for faces || Left and right have become up and down.
=== vx-sharpness | Is it blurred? One number for sharpness | 3 | blur detection, Laplacian variance
> Sharp pictures have many quick jumps. Measure the jumps, take their spread, sort out the low ones.
& bars: sharp 90 | a bit soft 35 | shaken 6
~~~
import numpy as np

rng = np.random.default_rng(1)
sharp = (rng.random((40, 40)) > 0.5) * 1.0
soft = (
    sum(np.roll(np.roll(sharp, i, 0), j, 1) for i in (-1, 0, 1) for j in (-1, 0, 1)) / 9
)
lap = lambda p: (
    4 * p[1:-1, 1:-1] - p[:-2, 1:-1] - p[2:, 1:-1] - p[1:-1, :-2] - p[1:-1, 2:]
).var()
print("sharp", round(lap(sharp), 2), " soft", round(lap(soft), 2))
~~~
The filter compares each dot with its four neighbours. On a sharp edge the difference is large, on a blurred one it is small. The spread of all these differences is the number: 5.06 for the sharp test picture and 0.10 for the soft one. This is called the variance of the Laplacian. A white wall also has a low number, although it is perfectly sharp. So do not use one limit for everything. Take 20 good and 20 bad pictures of your own kind and find the value that separates them best. For faces, measure only inside the face.
% Feeling the edge of a knife.
! One limit for all cameras. A white wall is also "blurred".
? When do I check it? || While the person still stands there: "Please once more, it is shaken."
@ Which picture has a low value although it is sharp? | A smooth wall | A newspaper | A tree | A crowd || It has no jumps.
@ You make the same photo twice as large. May you keep the limit? | No, the number changes with the size | Yes, always | Only at night | Only in black and white || Bring all pictures to the same size before you measure.
=== vx-whitebalance | White is not always white | 3 | white balance, grey world, lighting
> Lamps are yellow, shade is blue. Simple repair: assume that the whole picture is grey on average.
& flow: mean of R, G, B > each to the common mean > colours look natural
~~~
import numpy as np

img = np.array(
    [[[200, 160, 90], [240, 190, 110]], [[120, 100, 50], [80, 62, 34]]], float
)
m = img.mean((0, 1))
print("before", m.round(), " after", (img * m.mean() / m).mean((0, 1)).round())
~~~
Under a yellow lamp the means are 160 for red, 128 for green and 71 for blue. The simple idea says: on average the world is grey, so all three should be equal, here 120. So blue is multiplied by 1.69 and red by 0.75. A white sheet then looks white again. This fails if the picture has one main colour: a meadow would turn grey. A grey card in the picture is better, because you know what it should be. If your training photos and later photos have different lamps, vary the colours a little in training. That is often enough.
% Taking off yellow sunglasses.
! Using it on a photo of a meadow. Then the green goes away.
? What do professionals do? || They put a grey card into the picture and measure on it.
@ The picture has a yellow cast. Which channel is too weak? | Blue | Red | Green | None || Yellow is red and green without blue.
@ Means of 180, 120 and 60. What is blue multiplied by? | 2 | 0.5 | 3 | 1 || The common mean is 120, and 120 divided by 60 is 2.
=== vx-clahe | Light where it is dark: local contrast | 3 | CLAHE, histogram equalisation, local
> One rule for the whole picture brightens the sky, too. Work tile by tile and limit how strongly.
& vs: Whole picture ; face visible, sky gone | Tile by tile ; both visible
~~~norun
import cv2
grey = cv2.imread("photo.jpg", 0)
better = cv2.createCLAHE(clipLimit=2.0, tileGridSize=(8, 8)).apply(grey)
~~~
A person stands in front of a bright window. The face is dark, the sky is white. If you make the whole picture brighter, the sky burns out. CLAHE cuts the picture into, here, 8 x 8 tiles, spreads the brightness inside each one and joins them softly at the borders. The clip limit says how strongly it may pull. Without it, a grey wall with a bit of noise would turn into a wild landscape. For colour photos use it only on the brightness and leave the colours alone. And whatever you do in training, do the same later in use.
% A lamp for the dark corner instead of a new sun.
! Without a limit, noise becomes a landscape.
? Where is it used? || X-rays, number plates at night, old papers.
@ Why is there a limit? | Otherwise noise grows | To save time | For colours | For JPEG || Flat areas would crackle.
@ How do you use it on a colour photo? | Only on the brightness part | On red, green and blue separately | On blue only | Not at all || Otherwise the colours shift.
=== vx-otsu | The computer finds the limit itself: Otsu | 3 | Otsu threshold, bimodal
> Try each limit. Take the one where both groups are as far apart as possible.
& plot: brightness; how many | dots: 20,5 60,60 100,15 150,20 200,55 240,5
~~~
import numpy as np

rng = np.random.default_rng(0)
p = np.r_[rng.normal(70, 15, 3000), rng.normal(180, 20, 2000)]

def score(t):
    a, b = p[p < t], p[p >= t]
    return len(a) * len(b) * (a.mean() - b.mean()) ** 2

print("best limit:", max(range(30, 220), key=score))
~~~
Many black and white tasks need one number: brighter is paper, darker is ink. The program tries each limit from 30 to 219. For each it forms two groups and multiplies their sizes with the squared distance of their means. The best one is 125, right in the valley between 70 and 180. In OpenCV it is one word: «cv2.THRESH_OTSU». A light blur before it helps, because it calms the noise. If a shadow falls across the page, one limit cannot work for both halves. Then calculate it for each small area, with an adaptive threshold.
% A valley between two hills.
! Using it when a shadow lies over half the page. Then work tile by tile.
? When does it not work? || With only one hill. It still gives a number.
@ Where does the limit lie? | In the valley between the groups | On the highest hill | At 128 | At 0 || There it separates best.
@ Half of the page lies in shadow. What do you use? | A limit for each small area | One limit for all | No limit | A larger page || The paper in the shadow is darker than the ink in the light, perhaps.
=== vx-watershed | Coins that touch: watershed | 3 | watershed, touching objects, distance transform
> Turn the picture into a landscape: middle of a coin is deep. Let water rise from each middle. Where waters meet, there is the border.
& flow: black and white > distance to the edge > the deepest points > fill > borders
~~~
from scipy import ndimage as nd
import numpy as np

y, x = np.mgrid[:40, :60]
m = ((x - 20) ** 2 + (y - 20) ** 2 < 144) | ((x - 40) ** 2 + (y - 20) ** 2 < 144)
d = nd.distance_transform_edt(m)
print("touching parts:", nd.label(m)[1], " middles:", nd.label(d > 0.8 * d.max())[1])
~~~
Two coins touch, and simple counting says one. So for each dot one works out the distance to the nearest edge. In the middle of a coin it is large, at the place where they touch it is small. If you keep only the dots above 80 percent of the largest distance, two islands are left: two middles. From there the areas grow until they meet, and that line is the border. If noise makes extra bumps, one coin gets cut into three. Then smooth first or ask for a minimum distance between middles. For cells with odd shapes, networks such as Cellpose are better.
% Two lakes that grow until only a dam is between them.
! Too many middles because of noise. Smooth the landscape first.
? Where is it used? || Cells, grains, coins, bubbles.
@ Two coins touch. What does simple counting give? | 1 | 2 | 0 | 4 || They are one spot.
@ One coin is cut into three parts. What went wrong? | Too many middles because of noise | Too few coins | The light was off | The coin is broken || Smooth the landscape before you look for the middles.
=== vx-hsvmask | Finding the ripe tomato: hue | 3 | HSV, colour mask, lighting
> Red, green, blue change with light. In HSV the hue stays nearly the same, only the brightness changes.
& grid: ; bright ; shade | RGB ; 220, 40, 30 ; 110, 20, 15 | hue ; 3 ; 3
~~~
import colorsys

for rgb in ((220, 40, 30), (110, 20, 15)):
    print([round(v, 2) for v in colorsys.rgb_to_hsv(*[c / 255 for c in rgb])])
~~~
The tomato in the light is (220, 40, 30), in the shade (110, 20, 15). All three numbers have halved, so a rule such as "red above 200" fails in the shade. In HSV the first number is the hue, 0.01 both times, the second is how strong the colour is, 0.86 both times, and only the brightness changed. So you look for a range of hues and a strong colour. In OpenCV the hue goes from 0 to 179 and not to 360. Ripe red needs two ranges there: 0 to 10 and 170 to 179.
% "Red" is said in the sun and in the shade.
! Red lies at both ends of the circle: near 0 and near 360. You need two ranges.
? What is hard for it? || Grey and black. There the hue is pure chance.
@ Which value stays nearly the same in the shade? | Hue | Brightness | Red | The sum || The colour is still tomato.
@ Why do you also ask for a strong colour? | For grey dots the hue is only chance | It is quicker | Red has no brightness | To save memory || A grey wall has some hue, but it means nothing.
=== vx-iousmall | Three dots off: small things suffer | 3 | IoU, small objects, mAP
> Three dots beside a bus are nothing. Beside a bird of ten dots half is gone.
& bars: bus 200 dots 97 | dog 60 dots 90 | bird 10 dots 54
~~~
for s in (200, 60, 10):
    i = (s - 3) * s
    print(s, round(i / (2 * s * s - i), 2))
~~~
The box is three dots off to the side. For a bus of 200 dots, 97 percent still fits. For a bird of 10 dots it is 54 percent. If a hit needs 50 percent, the bird just passes, and with four dots off it would fail. So the same small mistake weighs quite differently. That is why the usual score is given separately for small, medium and large things. If small things matter to you, send the picture in larger or cut it into tiles. Shrinking a photo from 4,000 to 640 dots turns a bird of 60 dots into one of 10.
% A step beside the football pitch, and a step beside the chair.
! Looking only at the total score. Ask for small, medium and large separately.
? What helps small things? || More points in the picture, cutting into tiles, larger input.
@ Why do small objects score worse? | The same mistake weighs more | They are uglier | They are rarer in life | Their colour || Three of ten is a lot.
@ A photo of 4,000 dots is shrunk to 800. A thing had 50 dots. How many now? | 10 | 50 | 5 | 250 || One fifth of everything.
=== vx-tiles | Searching a satellite picture tile by tile | 3 | tiling, overlap, SAHI, large images
> Cut the giant picture into tiles that overlap. Search each, move the boxes back, remove doubles.
& flow: 10,000 x 10,000 > tiles 1,024 with 20 percent overlap > boxes + position > remove doubles
~~~
def cuts(n, size, step):
    c = list(range(0, max(n - size, 0) + 1, step))
    return c if c[-1] + size >= n else c + [n - size]

xs = cuts(10_000, 1024, 819)
print(len(xs), "per side,", len(xs) ** 2, "tiles; last starts at", xs[-1])
~~~
The picture has 10,000 x 10,000 dots, the model wants 1,024. So you cut 12 x 12 tiles that overlap by about 20 percent. Each is searched by itself. A box at (100, 50) in the tile that begins at (819, 0) lies at (919, 50) in the whole picture. In the overlap a ship is found twice, so doubles are removed at the end. The overlap must be at least as large as your largest thing, or something is always cut in half. If there are both boats and large tankers, search once in tiles and once in the shrunken whole.
% Reading a wall map with a magnifying glass.
! No overlap. The ship on the border is found as two halves or not at all.
? How much overlap? || At least as large as the largest thing you look for.
@ Why overlap? | So that things on the border are whole once | For beauty | To save time | For colour || Otherwise they are cut.
@ A box lies at (10, 20) in the tile that starts at (1638, 819). Where in the whole picture? | (1648, 839) | (10, 20) | (1628, 799) | (839, 1648) || Add the start of the tile.
=== vx-nms | Seven boxes around one dog | 3 | non-maximum suppression
> Take the surest box, throw away all that lie mostly on it, take the next.
& flow: sort by certainty > take the best > remove overlapping > again
~~~
B = [
    (10, 10, 50, 50, 0.9),
    (12, 11, 52, 49, 0.8),
    (100, 20, 140, 60, 0.7),
    (11, 14, 49, 55, 0.6),
]

def iou(a, b):
    i = max(0, min(a[2], b[2]) - max(a[0], b[0])) * max(
        0, min(a[3], b[3]) - max(a[1], b[1])
    )
    f = lambda r: (r[2] - r[0]) * (r[3] - r[1])
    return i / (f(a) + f(b) - i)

keep = []
for b in sorted(B, key=lambda b: -b[4]):
    if all(iou(b, k) < 0.5 for k in keep):
        keep.append(b)
print(keep)
~~~
The model gives many boxes for one dog, because several spots feel responsible. The program sorts by certainty. The 0.9 stays. The 0.8 overlaps with it by more than half, so it goes. The 0.7 lies far away and stays. The 0.6 lies on the first and goes. Two boxes are left. The limit 0.5 is a compromise. If two people embrace, their boxes overlap by 0.6 and one of them disappears, so in crowds you allow more. Do it for each kind separately, or a rider makes his horse vanish.
% Ten hands go up, one is allowed to speak.
! In a crowd it deletes real people who stand close together.
? Do all models need it? || Some newer ones give one box per thing by themselves.
@ Two dogs lie close together and one is missing. What do you change? | Allow more overlap | Less overlap | The colour | The name || The second one was thrown out as a double.
@ The rider vanishes because the horse is surer. What helps? | Remove doubles for each kind separately | A higher certainty | A smaller horse | Less light || Person and horse should not push each other out.
=== vx-anchorfree | Every dot says: I am the middle | 3 | anchor-free detection, centre points
> Older detectors tried thousands of ready-made boxes. Newer ones ask each spot: are you the middle of something, and how far to the edges?
& vs: Ready-made boxes ; many shapes, much tuning | From the middle ; four distances
~~~
cx, cy, l, t, r, b = 120, 80, 30, 20, 45, 25
print("box:", (cx - l, cy - t, cx + r, cy + b))
~~~
A spot at (120, 80) says: I am the middle of a car. To the left edge it is 30, to the top 20, to the right 45, to the bottom 25. So the box goes from (90, 60) to (165, 105). Older detectors had to guess beforehand which shapes occur, for example wide 2 to 1. If you searched for tall lamp posts, they were missing. Here every shape is possible. If a small and a large thing have the same middle, different levels take care of them: the coarse level the large one, the fine level the small one. Current YOLO versions work like this.
% Not trying on 9 shoes, but measuring the foot.
! Two things with the same middle. Models solve that with several levels of size.
? Why simpler? || Nobody has to guess in advance which shapes will come.
@ What does a spot predict? | Four distances to the edges and the kind | Nine boxes | One colour | The whole picture || From this the box follows.
@ Middle (50, 50), distances 10, 5, 10, 5 (left, top, right, bottom). Which box? | (40, 45) to (60, 55) | (50, 50) to (60, 55) | (45, 40) to (55, 60) | (10, 5) to (10, 5) || Subtract left and top, add right and bottom.
=== vx-zeroshotdet | "Find all yellow helmets": search with words | 3 | open vocabulary detection, grounding
> Newer models take a sentence and draw boxes, without training. Good for a start and for making labels.
& flow: photo + "yellow helmet" > boxes > a person corrects > train a small quick one
You write "yellow helmet" and get boxes, without one label. The model has learned from millions of pictures with captions which words belong to which parts. It is large and slow, and it also finds a yellow bucket. So use it as a helper: 1,000 pictures overnight, in the morning a person corrects the boxes, and from these you train a small model that needs 10 ms. Try several wordings, "hard hat" and "yellow safety helmet", because small words change a lot. For things that only your firm knows, such as part XR-7, words do not help. There you need examples.
% A helper who understands you, but is slow.
! Trusting it for safety. It finds yellow buckets, too.
? What do I do with it then? || Pre-label 1,000 pictures, correct them, train a small model from it.
@ What are such models best for? | A quick first version and labels | Control of an airbag | Counting money | Nothing || A person looks over it.
@ Why do you train a small model afterwards? | It is quicker, cheaper and fits your things better | It knows more words | It needs no pictures | It is larger || The large one was only the teacher.
=== vx-sam | Cut out with one click: segment anything | 3 | SAM, promptable segmentation, masks
> You click on a thing, and the model gives its exact outline. What the thing is, it does not say.
& flow: click > outline in one second > you name it > next
You click on a leaf, and after a moment its exact outline is there. The model has seen more than a billion outlines and knows what "belongs together" looks like. But it does not know that it is a leaf. So you or a second model give the name. If the outline is wrong, add a click: "this too" or "not this". For 400 leaves you need half an hour instead of 13. In videos newer versions follow the thing from picture to picture. With blurred borders, for example a tumour in soft tissue, check carefully. There even doctors draw different lines.
% Scissors that find the edge by themselves.
! Expecting names. It says "this belongs together", not "this is a kidney".
? What does one use it for? || Labelling ten times quicker, cutting out products, following things in videos.
@ What does it not tell you? | What the thing is | Where the edge is | Which dots belong to it | The shape || Only the outline.
@ You need name and outline of each thing. What do you combine? | A detector for the name, this model for the outline | Two outlines | Two names | Nothing || The box of the detector can serve as the click.
=== vx-dice | How well does the mask fit? Dice | 3 | Dice, IoU, segmentation metrics
> Twice the common dots, divided by the dots of both. It is kinder than IoU, but the order is the same.
& venn: mask | truth
~~~
a, b, both = 100, 80, 72
dice = 2 * both / (a + b)
iou = both / (a + b - both)
print(round(dice, 2), round(iou, 2), " Dice from IoU:", round(2 * iou / (1 + iou), 2))
~~~
The mask has 100 dots, the truth 80, and 72 are common. Dice counts the common ones twice and divides by 100 + 80: 144 / 180 = 0.80. IoU divides 72 by everything that is covered at all, 108: 0.67. Both say the same thing with other numbers, and one can be turned into the other. So always look which one a paper reports. For a tiny thing of 10 dots, one wrong dot moves the number a lot. And a mask can have a good Dice and a bad edge. For an operation the largest distance between the edges matters more.
% Two cut-out paper shapes laid on each other.
! Comparing the Dice of one paper with the IoU of another.
? And if the thing is tiny? || One wrong dot weighs a lot. Look also at how far the edges are apart.
@ Common 50, both masks 100 each. Dice? | 0.5 | 0.33 | 1 | 0.25 || 100 / 200.
@ The truth has no spot at all, and the model finds none. What is Dice? | Not defined, so agree on 1 beforehand | 0 | 0.5 | 100 || Zero divided by zero needs a rule.
=== vx-imbalance | One percent crack, 99 percent wall | 3 | class imbalance, focal loss, patches
> If you count dots, "everything is wall" wins. Use a loss that looks at the crack, and cut pieces around cracks for training.
& bars: wall 99 | crack 1
~~~
import math

for p in (0.9, 0.5, 0.1):
    print(
        p,
        "normal",
        round(-math.log(p), 2),
        " focal",
        round(-((1 - p) ** 2) * math.log(p), 3),
    )
~~~
If 99 of 100 dots are wall, a model that always says "wall" has 99 percent right dots and finds nothing. The focal loss makes easy cases quiet. A dot that is already right with 0.9 counts only 0.001 instead of 0.11. A dot with 0.1 still counts 1.87 of 2.30. So the few difficult dots of the crack are heard. Dice as a loss helps too, because it only asks how well the crack fits. And in training, take half of the pieces from places with a crack. Measure with Dice or IoU of the crack, never with the share of right dots.
% A teacher who only looks at the pupils who already know it.
! Judging by the share of right dots.
? What does the focal loss do? || It makes easy cases quiet so that the hard ones are heard.
@ 99 percent right dots, no crack found. What is wrong? | The measure | The camera | The wall | The colour || The crack has only one percent.
@ Which number shows whether the crack was found? | IoU of the crack alone | Share of all right dots | Brightness | Number of pictures || The wall no longer hides the result.
=== vx-augwrong | Turning a 6 makes a 9: wrong augmentation | 3 | augmentation, label preserving
> Only change what may also change in real life, and what leaves the answer the same.
& grid: change ; cat ; digit ; X-ray | mirror ; yes ; no ; no, the heart is on the left | brighter ; yes ; yes ; a little | turn 180 ; no ; no ; no
Ask two questions about each change. Can this happen in real life? Does the answer stay the same? A cat may look to the left, so mirroring is fine. A mirrored "2" does not exist, a 6 turned by 180 degrees is a 9, and in a mirrored X-ray the heart is on the wrong side. A traffic sign "turn left" becomes "turn right". Very strong changes of colour are bad if the colour is the answer, as with ripe tomatoes. Look at 30 changed pictures, one after the other. If you hesitate about the answer yourself, the change is too strong.
% Practising driving upside down.
! Taking all changes from a tutorial.
? How do I check? || Look at 30 changed pictures. Would you still give the same answer?
@ Which change is wrong for traffic signs? | Mirror | A bit darker | A bit blurred | Slightly turned || "Turn left" becomes "turn right".
@ The task is "ripe or not ripe". Which change is risky? | Shifting the hue | Moving it a little | Making it slightly smaller | Mirroring || Green and red are the answer here.
=== vx-mixup | Half dog, half cat: Mixup and CutMix | 3 | mixup, cutmix, regularisation
> Mix two pictures and also their answers: 70 percent dog, 30 percent cat. The model becomes less stubborn.
& flow: dog x 0.7 + cat x 0.3 > answer: 0.7 dog, 0.3 cat
~~~
import numpy as np

dog, cat = np.array([200.0, 180, 90]), np.array([50.0, 60, 70])
l = 0.7
print(l * dog + (1 - l) * cat, " answer", [l, round(1 - l, 1)])
~~~
You lay a dog and a cat on top of each other like two slides, 70 to 30, and say to the network: 0.7 dog, 0.3 cat. So it learns not to shout "100 percent" at once. CutMix does not lay them on top of each other but pastes a piece of the cat into the dog. If the piece covers a quarter, the answer is 0.75 to 0.25. Both make up new examples in each round and help against learning by heart. Only for training, never for testing. In the last rounds one often switches it off, so that the network sees clean pictures again.
% A smoothie: you still taste which fruit there was more of.
! Using it with boxes without thinking. Which box belongs to whom?
? Does one see something on such pictures? || Hardly. That is fine, they are only for training.
@ A picture is 60 percent A and 40 percent B. Answer? | 0.6 and 0.4 | Only A | Only B | 0.5 and 0.5 || The answer is mixed as well.
@ A pasted piece covers 40 percent of the picture. What is the answer? | 0.6 and 0.4 | 1 and 0 | 0.4 and 0.4 | 0.5 and 0.5 || The share of the area is the share of the answer.
=== vx-transferfreeze | What do I freeze, what do I train? | 3 | fine-tuning, layer freezing, learning rate
> Few pictures: only the last layer. Some hundred: also the upper ones, with small steps. Many: everything.
& stack: end: always train | upper layers: with small steps | lower layers: edges and colours, leave alone
The lower layers know edges and colours, which are the same for leaves and for screws. The upper ones know parts such as eyes and wheels, and the last one gives the names. With 80 pictures you train only the last layer, or the network learns the 80 by heart. With some hundreds you open the upper layers too, with a tenth of the step size. In two rounds it goes best: first the new end alone until it is calm, then open. If you open everything at once, the wild first steps of the new end destroy what lies below it.
% A cook from Italy learns your kitchen. He need not learn to cut again.
! Large steps in all layers. In one hour years of learning are gone.
? In which order? || First the new end alone, then open the upper ones with a tenth of the step.
@ 80 pictures. What do you train? | Only the last layer | Everything | Only the first | Nothing || There is not enough for more.
@ Why first the new end alone? | Its large first mistakes would spoil the layers below | It is prettier | The rest is broken | To save pictures || At the beginning it is random and sends wild slopes down.
=== vx-embedsearch | Show me more like this: picture search | 3 | image embeddings, similarity search
> A trained network turns each picture into a list of numbers. Near lists are similar pictures.
& flow: photo > network without its end > 512 numbers > the nearest 5
~~~
import numpy as np

shop = {
    "red shoe": (0.9, 0.1, 0.2),
    "red bag": (0.7, 0.6, 0.1),
    "blue shoe": (0.2, 0.1, 0.9),
}
q = np.array((0.85, 0.15, 0.25))
cos = lambda a, b: a @ b / np.linalg.norm(a) / np.linalg.norm(b)
print(
    sorted(
        ((round(float(cos(q, np.array(v))), 3), k) for k, v in shop.items()),
        reverse=True,
    )
)
~~~
You cut off the last layer of a trained network. What comes out is a list of, say, 512 numbers that describes the picture. The question photo has a likeness of 0.996 to the red shoe, 0.852 to the red bag and 0.492 to the blue shoe. So here colour counts more than shape. Is that what you want? In a shop, perhaps the blue shoe should come second. Then train a little with triples: this shoe, the same shoe from another side, another shoe. Save the lists once. For a million pictures use an index for nearest neighbours.
% A sales assistant who says: "We have something similar."
! Similar for the model may mean: same background. Try it with your pictures.
? What do I need for my own kind of similar? || Triples: this, similar, not similar.
@ What is compared? | The lists of numbers | The file names | The sizes | The dots one by one || Near means similar.
@ The search finds everything with a grey table instead of similar cups. Why? | The background is in the list as well | Cups are grey | The list is too short | The table is new || Cut the thing out before you make the list.
=== vx-fewpics | Only ten pictures per kind | 3 | few-shot, prototypes, foundation models
> Take a large ready network, form the mean of the ten lists per kind, and ask for each new one: which mean is nearest?
& flow: 10 pictures > 10 lists > one mean per kind > nearest mean wins
~~~
import numpy as np

rng = np.random.default_rng(0)
C = rng.normal(0, 1, (3, 16))
proto = np.array([(c + rng.normal(0, 0.8, (10, 16))).mean(0) for c in C])
X = np.vstack([c + rng.normal(0, 0.8, (100, 16)) for c in C])
y = np.repeat(range(3), 100)
print("right:", (((X[:, None] - proto) ** 2).sum(2).argmin(1) == y).mean())
~~~
For each kind you have ten pictures. A large ready network turns each one into a list of numbers. The mean of the ten lists is the typical example of this kind, its prototype. A new picture gets a list too, and the nearest prototype wins. No training was needed. If a new kind comes tomorrow, you only add one more mean. In the test all 300 were right, because the kinds lay far apart. For fine differences, for example two similar birds, it gets weaker. Then train a small linear layer on the lists. It is done in seconds.
% After three giraffes a child knows giraffes.
! Training a network from nothing with ten pictures.
? How good is it? || Often astonishing for clear kinds, weak for fine differences.
@ What stands for a kind here? | The mean of its lists | The first photo | Its name | Its size || The prototype.
@ What must you do when a new kind is added? | Form its mean, nothing else | Train everything anew | Delete an old kind | Collect 10,000 pictures || The network itself does not change.
=== vx-selfsup | Learning to see without labels | 3 | self-supervised, DINO, masked autoencoder
> Hide three quarters of a picture and let the network fill in. Or show two cuts of one photo: they must get the same list.
& flow: photo > hide 75 percent > guess the rest > has learned shapes
Labels are dear, pictures are not. So one invents a task that brings its own answer. Cover 75 percent of the photo and let the network paint the rest. To do that it must know that a wheel is followed by a car. Or show two different cuts of the same photo and ask for the same list of numbers. Afterwards you throw away the painting part and keep the eyes. For your real question you then need only a few labels, perhaps 100 instead of 10,000. DINO and MAE are well-known examples, and you can load them ready-made.
% Guessing a puzzle from a few pieces.
! Thinking that no labels are ever needed. For the final question a few are.
? Why is it so valuable? || There are billions of pictures without labels, and few with.
@ What is the task in masked learning? | Guess the hidden parts | Name the picture | Colour it | Turn it || For that it must understand shapes.
@ Why hide so much, 75 percent? | With little hidden, copying the neighbours would be enough | To save memory | It looks better | Labels are missing || Only a hard task forces it to learn shapes.
=== vx-vitpatch | A photo as 196 words | 3 | patches, vision transformer, tokens
> 224 x 224 dots, cut into squares of 16: 14 x 14 = 196 pieces. Each piece becomes a "word".
& cells: 1 2 3 4 | 5 6 7 8 | 9 10 11 12 | each number is one piece of 16 x 16 dots
~~~
for size, p in ((224, 16), (448, 16), (448, 14)):
    n = (size // p) ** 2
    print(size, p, n, "pieces, pairs:", n * n)
~~~
A language model reads words, so somebody had the idea to cut a photo into words. 224 x 224 dots in squares of 16 give 14 x 14 = 196 pieces. Each piece is turned into a list of numbers and gets a mark for its place. Then each piece looks at every other one, 38,416 pairs. If the side doubles, there are four times as many pieces and sixteen times as many pairs. That is why large pictures are expensive. Small letters need care: if one piece holds five letters, they are hard to tell apart. Then cut out the area or use smaller pieces.
% Cutting a letter into words.
! Doubling the side: 4 times the pieces, 16 times the pairs.
? What about small print? || One piece then holds several letters. Cut out larger or use more pieces.
@ Side 384, pieces of 16. How many? | 576 | 24 | 384 | 96 || 24 x 24.
@ 224 x 224 with pieces of 14. How many pieces? | 256 | 196 | 16 | 224 || 16 times 16.
=== vx-vlmtokens | What does a picture cost in a chat? | 3 | multimodal cost, image tokens, resolution
> A picture is turned into some hundred to some thousand tokens. Larger costs more, too small makes it blind.
& bars: thumbnail 85 | normal 1100 | large scan 3000
Two mistakes cost money or quality. Somebody sends 40 full screenshots although only one number was wanted. Or somebody shrinks a contract until the small print is grey dust, and the model guesses. A simple test: look at the picture in the size you send. If you can just read the smallest letter you need, it is right. Then cut away everything else. Check the price table of your provider, because each one counts tiles differently. For a video take one picture every few seconds and not all 30 per second.
% Postage by size of the letter.
! Sending 40 full screenshots when only one number was meant.
? What do I do? || Cut out the part, choose the size so that you can just read the smallest letter yourself.
@ How do you save without losing the answer? | Cut out the important part | Make everything tiny | Send twice | Use grey only || Fewer dots, the same letters.
@ A video has 10 minutes, and you take one picture every 5 seconds at 1,000 tokens. How many tokens? | 120,000 | 10,000 | 600,000 | 5,000 || 600 seconds divided by 5 are 120 pictures.
=== vx-docai | From the invoice photo to a table row | 3 | document AI, layout, validation
> Read text with its places, find the fields, and calculate: do the single amounts give the sum?
& flow: photo > straighten > text + places > fields > sum right? > into the table
~~~
inv = {"items": [12.5, 30.0, 7.4], "tax": 9.98, "total": 59.88}
print("fits:", abs(sum(inv["items"]) + inv["tax"] - inv["total"]) < .01)
~~~
The photo is first straightened, then the words are read together with their places. "Total" on the left and 59.88 to its right in the same row belong together. Then the sum is checked: 12.50 + 30.00 + 7.40 + 9.98 = 59.88. It fits, so it goes into the table. If a 7 was read as a 1, it would not fit, and a person looks. In this way most mistakes find themselves. Save the photo and the place of each value too. If somebody asks later, a click shows where the number came from.
% A bookkeeper adds up before she signs.
! Trusting 1 and 7, 0 and O. The sum finds many of them.
? What goes to a person? || Everything where the sum does not fit or a field is missing.
@ Which check costs nothing and finds much? | Do the parts give the sum? | Read it twice | Count the words | The colour of the paper || A wrong digit breaks it.
@ Two mistakes cancel each other, and the sum fits. Is that possible? | Yes, but it is very rare | No, never | Yes, always | Only with tax || So check single dear items now and then as well.
=== vx-tableocr | Tables in a photo | 3 | table recognition, rows, columns
> Letters are easy, order is hard. Group the words by height into rows, then by gaps into columns.
& grid: Milk ; 2 ; 1.80 | Bread ; 1 ; 3.20
~~~
W = [
    ("Milk", 10, 100),
    ("1.80", 300, 102),
    ("Bread", 10, 141),
    ("2", 200, 99),
    ("1", 200, 140),
    ("3.20", 300, 143),
]
rows = {}
for t, x, y in W:
    rows.setdefault(y // 40, []).append((x, t))
for r in sorted(rows):
    print([t for _, t in sorted(rows[r])])
~~~
The reader gives you words with places: "Milk" at x 10 and y 100, "1.80" at x 300 and y 102. First sort into rows: a similar y is the same row. Here one divides by 40, the height of a line. Then sort each row by x. The result is Milk, 2, 1.80. If a cell is empty, "1.80" slips to the left. So first find the columns: at which x do most words begin? Then each word goes into its column. If the photo is crooked, straighten it before, or the end of one row lies as high as the start of the next.
% Sorting chairs back into rows after a party.
! Empty cells. The next word slips into the wrong column.
? And tables without lines? || Large models with eyes do it well. Check sums and the number of columns.
@ What groups words into a row? | A similar height | The same colour | The same length | The alphabet || y is nearly the same.
@ The photo is crooked. What happens without straightening? | Words from two rows get mixed | Nothing | The letters change | Columns vanish || The y values rise or fall along the row.
=== vx-depth1 | How far away? Depth from one photo | 3 | monocular depth, relative depth
> From size, blur and floor lines a network guesses what is near and what far. In metres only with help.
& bars: hand 1 | chair 3 | door 6 | tree outside 20
From one photo a person guesses distance too: far things are small, higher on the ground and a little pale. The network has learned the same from millions of photos. So it is good at order: the hand is in front of the chair, the chair in front of the door. It cannot know metres. A toy car near the camera and a real one far away look the same. If you know one length, for example a door of 2 m that is 200 dots high, then one dot at the door is 1 cm. But this only holds at the distance of the door.
% Closing one eye and still catching the ball, mostly.
! Reading metres from it. A toy car close by looks like a real one far away.
? How do I get metres? || One known length in the picture, a second camera, or a laser sensor.
@ What does it reliably give? | What lies in front of what | Exact metres | The weight | The time || The order is mostly right.
@ Something stands twice as far away as the door. How large is one dot there? | 2 cm | 1 cm | 0.5 cm | 4 cm || Twice as far means half as large in the photo.
=== vx-lidar | A cloud of points instead of a photo | 3 | LiDAR, point cloud, 3D boxes
> A laser measures distances, 100,000 points each turn. Throw away the floor, group what is close: things.
& flow: points > remove the floor > group > box with length, width, direction
~~~
import numpy as np
from sklearn.cluster import DBSCAN

rng = np.random.default_rng(0)
P = np.vstack(
    [
        np.c_[rng.uniform(0, 20, (200, 2)), rng.normal(0, 0.02, 200)],
        rng.normal((5, 5, 1), 0.3, (60, 3)),
        rng.normal((12, 8, 1), 0.3, (60, 3)),
    ]
)
up = P[P[:, 2] > 0.25]
print(
    len(P),
    "->",
    len(up),
    " things:",
    len(set(DBSCAN(eps=0.6, min_samples=8).fit(up).labels_) - {-1}),
)
~~~
The laser gives 320 points here. 200 lie on the floor, at a height near 0, and the rest belong to two things. First the floor is taken away, by height here, in real life by fitting a plane. 118 are left. Then points that lie close together are joined to groups, and two things appear. Far away there are fewer points on a person, perhaps five at 80 m, so finding her gets harder. Rain gives false points, and glass gives none. That is why cars combine laser, camera and radar: each one sees something the others miss.
% Feeling a room in the dark with a thousand sticks.
! Rain and glass. Drops give points, glass gives none.
? Photo or laser? || Laser knows distances, photo knows colours and signs. Good cars take both.
@ What does a laser not see? | The colour of a traffic light | The distance | A wall | A car || It measures distance, not colour.
@ Where does a person have fewest points? | Far away | Close by | In the sun | On the left || The beams spread, and fewer of them hit her.
=== vx-stereo2 | Two photos, one distance | 3 | stereo, disparity, baseline
> Near things jump between left and right eye, far ones hardly move. Distance = lens x eye distance / jump.
& plot: jump in dots; distance in m | line: 5,16 10,8 20,4 40,2 80,1
~~~
f, base = 800, .10
for d in (80, 40, 8, 4): print(d, "dots ->", f * base / d, "m")
~~~
Hold a finger in front of your nose and close one eye, then the other. It jumps. The house far behind hardly moves. Two cameras do the same. Here the lens is 800 dots, and the cameras stand 10 cm apart: 800 times 0.10 is 80. A jump of 80 dots means 1 m, 8 dots mean 10 m. If you are off by one dot at 80, you get 0.99 m. At 4 dots you get 16 or 27 instead of 20. So far away it gets very rough. Cameras further apart see farther, but they lose things that are near.
% Thumb before your nose, one eye after the other.
! Far away, one dot wrong means many metres.
? What does it need? || Structure. On a white wall it finds no matching points.
@ The jump is twice as large. The distance? | Half | Double | The same | Four times || Divided by the jump.
@ Which place has no depth in such a picture? | A plain white wall | A brick wall | A bookshelf | A tree || No point can be found again in the second photo.
=== vx-calib | Straight lines that bend: calibrating a lens | 3 | camera calibration, distortion, checkerboard
> Take 15 photos of a chessboard. The program knows that it is flat and straight, and calculates how the lens bends.
& flow: 15 photos of the board > find corners > calculate the lens > straighten all others
Every lens bends a little. At the edge of a wide lens a straight door looks like a barrel. A chessboard has corners in exact rows, so the program knows where they should be. It compares them with the photo and finds numbers for the lens: its focal length, its middle and the bending. With these, all later photos can be straightened. Take 15 photos with the board tilted in different ways, also in the corners. A result under half a dot of average error is good. As soon as you turn the zoom, you have to do it again.
% Checking a pair of scales with a known weight.
! All photos from the same place. Tilt the board, go into the corners of the picture.
? Do I need it always? || For measuring yes, for "cat or dog" no.
@ Why a chessboard? | One knows exactly where its corners must be | It is pretty | It is cheap | It is black || Known, therefore comparable.
@ You turned the zoom after calibrating. What now? | Calibrate again | Nothing | Turn the board | Clean the lens || The numbers belong to exactly this setting.
=== vx-countcrowd | Counting a crowd without boxes | 3 | crowd counting, density map
> In a crowd nobody has a whole outline. The network paints how dense it is, and the sum of the painting is the number.
& bars: front 12 | middle 48 | back 130
~~~
import numpy as np

d = np.array([[0.1, 0.4, 0.5], [1.2, 2.0, 0.8], [3.5, 4.1, 2.4]])
print("people:", round(d.sum()))
~~~
In the front you can draw boxes around people, at the back a person is five dots, and nobody could. So the network paints a map: each value says how many people stand on this small area, for example 0.4. Add everything up and you have the number. For training, somebody sets one dot on each head, which is much quicker than boxes. The result is usually 5 to 15 percent off. That is good enough for "too full, close the gate" and not for "exactly 4,812". And it needs no faces, so nobody is recognised.
% Estimating a jar of beans by layers.
! Comparing with boxes. In the back a person has 5 dots.
? How exact? || Often 5 to 15 percent off. Good for "too full?", bad for "exactly how many?".
@ How do you get the number from the map? | Add up all values | Count the bright dots | Take the largest | Take the mean || The sum is the count.
@ What does somebody draw for the training data? | One dot per head | A box per person | An outline | Nothing || Dots are quick, and the map is made from them.
=== vx-reid | The same person at the next camera | 3 | re-identification, privacy
> One compares clothes and shape as a list of numbers across cameras. Technically neat, legally very delicate.
& vs: Allowed ; suitcases, parcels, cows | Delicate ; people
Camera 1 sees a red suitcase, camera 2 a minute later a red one as well. Are they the same? A network makes a list of numbers from each picture, and near lists mean "probably the same". Time and way help too: nobody walks 300 m in five seconds. With parcels, cows or cars in a car park this is useful. With people it means that somebody is followed step by step. In the EU and in several US states there are strict rules about this. So ask first what you want to know. "How many people came in?" needs no recognising, only a line at the door.
% Recognising somebody from behind by his coat.
! Building it for people because it works. Ask first: may I, and is there a gentler way?
? What are good uses? || Parcels in a warehouse, animals in a reserve, goods on belts.
@ A shop wants to follow customers. First question? | Is it allowed and needed at all? | Which model? | How many cameras? | Which colour? || The law comes before technology.
@ The shop only wants to know how full it is. What is enough? | Counting at the door | Recognising each face | Names of all visitors | Following everybody || Choose the gentlest way that answers the question.
=== vx-anonpic | Blurring faces properly | 3 | anonymisation, face blurring, privacy
> Cover, do not blur lightly. And think of number plates, name tags, tattoos, reflections and the notes in the file.
& flow: find faces > cover with a full box > number plates > remove file notes > look over
~~~
import numpy as np

img = np.random.default_rng(0).integers(0, 255, (6, 6))
img[1:4, 2:5] = 0
print(img)
~~~
The code puts a full box of zeros over the face. What was there cannot be calculated back. A light blur or coarse squares can: programs try many faces, blur them in the same way and compare. A face is not everything. A number plate, a name tag, a tattoo or the reflection in a window can betray somebody, and so can the place in the file notes. If the finder misses 1 of 100 faces, 1,000 photos show ten people openly. So for sensitive things a person looks through all of them at the end.
% Sticking tape over it, not breathing on the glass.
! Coarse squares. Clever programs guess the face back.
? And if the finder misses a face? || Then it is visible. For sensitive things a person looks over all of it.
@ Which is safest? | A full black box | Light blur | Large squares | A smiley with 50 percent see-through || Nothing of it is left.
@ Who may see the original pictures? | As few people as possible, for as short a time as possible | Everybody in the team | The customer | Nobody has to think about it || The covered ones are for all others.
=== vx-shortcut | It looks at the snow, not at the wolf | 3 | shortcut learning, spurious correlation
> All wolves stood in snow. So snow means wolf. Test with the same thing in other places.
& vs: Learned ; snow | Meant ; ears, nose, legs
The network is lazy and takes the easiest clue. If all wolves stood in snow, snow is enough, and a dog in the snow becomes a wolf. A skin model looked for the ruler, because doctors put one beside suspicious spots. On pictures from the same source the score is wonderful, so you notice nothing. Three tests help: cover the thing and see whether the answer stays, put it in front of another background, and test with pictures from a quite different place. Then collect examples that break the link: wolves on grass, dogs in snow.
% A pupil who recognises the answer by the colour of the sheet.
! Being happy about 98 percent on pictures from the same source.
? How do I find it? || Let it show where it looks, cover the thing, change the background.
@ The skin model looks at the ruler in the photo. Why? | Doctors put a ruler beside suspicious spots | Rulers are pretty | By chance | Because of the light || It is a shortcut to the answer.
@ You cover the animal, and the model still says "wolf, 95 percent". What does it prove? | It looks at the background | It is very good | The cover is too small | Wolves are large || The animal was not needed for the answer.
=== vx-domainshift | The new camera: suddenly blind | 3 | domain shift, camera change, monitoring
> New lens, new lamp, new season. The things are the same, the numbers are not. Collect some pictures there and train on.
& bars: old hall 95 | new hall 71 | after 200 new pictures 93
In the old hall 95 percent, in the new one 71. The parts are the same, but the lamps are colder and the camera hangs higher. To a model these are other numbers. 200 pictures from the new hall, labelled and added to the old ones, brought it back to 93. Keep the old ones in, or it forgets the old hall. So that you notice earlier, watch each day the mean brightness, the colours and how sure the model is. If the certainty falls from 0.95 to 0.80, something has changed, even if nobody has complained yet.
% Understanding your aunt, but not on the phone.
! Finding out from the customer.
? How do I notice it early? || Compare mean brightness, colours and the certainty of the model day by day.
@ The new hall has other lamps. What do you do first? | Collect and label pictures there | Buy a larger model | Switch it off for ever | Change the name || It must see that light once.
@ What can you watch without any labels? | Brightness and how sure the model is | The true score | The complaints | Nothing || Both show that the pictures or the answers have changed.
=== vx-labelguide | Where does the leaf end? Rules for labelling | 3 | annotation guideline, agreement
> With the stem or without? Half hidden? Write it down with pictures, let two people do 50, compare.
& flow: rules with pictures > two people, 50 each > compare > repair the rules > go on
Does the leaf include its stem? Do you label a cup that is half hidden, and if so, do you draw the visible part or guess the rest? If two people decide differently, the model learns to waver. So write rules with pictures: yes, no, and a difficult one. Two people label the same 50. Compare: a mean overlap of 0.8 is good. Talk about the cases with the largest difference and improve the rules. Then do another 50. Only when it fits, start with the 10,000. If a rule changes later, note the date, and check the old labels.
% Two referees and one offside rule.
! Starting with 10,000 at once. After 3,000 you change the rule.
? How equal is equal? || For boxes a common part of 0.8 between people is good. The model cannot be much better.
@ Two people draw very different boxes. What do you repair? | The rules | The people | The model | The monitor || They do not know what you want.
@ Two people agree with an overlap of 0.6. How good can the model get? | Hardly better than that | 0.99 | 1.0 | Any value || It learns from both and cannot know whom to follow.
=== vx-costlabel | What does a label cost? | 3 | annotation cost, planning
> Class: 2 seconds. Box: 10 to 30. Outline: 1 to 3 minutes. Choose the simplest that answers the question.
& bars: class 2 | box 20 | outline 100
~~~
for kind, s in (("class", 2), ("box", 20), ("outline", 100)):
    print(kind, 5000 * s // 3600, "hours for 5,000")
~~~
5,000 pictures: a class for each needs about 3 hours, a box each 28 hours, an outline each 139 hours, more than three working weeks. So ask first what the answer is for. "Is the part broken?" needs only yes or no. "Where must the robot grip?" needs a box. "How large is the wound?" needs an outline. A good saving: label 200, train a first model, let it pre-draw the next 1,000, and only correct. Correcting a box takes a few seconds. And let two people do some of the same pictures, to see whether the rules are clear.
% You do not need a map of the city to say "we are in Rome".
! Outlines because they look impressive.
? Can one save? || Let a model pre-draw and people correct. That is often three times quicker.
@ You only want to know if a part is broken. Which label? | Class: yes or no | Outline | Box and outline | A text || The question needs no more.
@ How long do 2,000 boxes at 18 seconds take? | 10 hours | 1 hour | 36 hours | 100 hours || 36,000 seconds divided by 3,600.
=== vx-fps | Thirty pictures a second: does it fit? | 3 | latency, FPS, real time
> 30 per second means 33 milliseconds for everything: load, resize, model, boxes, draw.
& bars: load 5 | resize 4 | model 18 | tidy boxes 3 | draw 6
~~~
t = [5, 4, 18, 3, 6]
print(sum(t), "ms ->", round(1000 / sum(t)), "per second")
~~~
30 pictures per second leave 33 milliseconds for everything. Here loading takes 5, resizing 4, the model 18, removing doubles 3 and drawing 6: together 36, so only 28 per second. Making the model 10 percent quicker saves 2 ms. Drawing half as much saves 3. So measure each part. If loading, calculating and drawing run side by side, only the slowest one counts, and 18 ms would allow 55 pictures. The delay stays 36 ms, however. Another way: search only in every third picture and follow the things in between.
% A dishwasher in a canteen: a plate every two seconds, or they pile up.
! Measuring only the model.
? It is not enough. What now? || Every second picture and tracking in between, or a smaller input.
@ 36 ms per picture. How many per second? | 27 | 36 | 60 | 3 || 1000 / 36.
@ The parts run side by side and need 5, 18 and 6 ms. How many pictures per second? | About 55 | 34 | 28 | 200 || The slowest part, 18 ms, sets the pace.
=== vx-quantvis | Four times smaller: numbers with 8 bits | 3 | quantisation, int8, edge devices
> Instead of decimal numbers 256 steps. Smaller, quicker, a little less exact. Measure on your pictures.
& bars: size before 48 | size after 12 | right before 91 | right after 90
~~~
import numpy as np

w = np.random.default_rng(0).normal(0, 0.2, 1000)
s = abs(w).max() / 127
q = np.round(w / s).astype(np.int8)
print(
    "bytes",
    w.astype("f4").nbytes,
    "->",
    q.nbytes,
    " mean error",
    round(abs(q * s - w).mean(), 4),
)
~~~
The weights are decimal numbers with 4 bytes each. The largest is divided into 127 steps, and each weight is noted as "so many steps", one byte. 4,000 bytes become 1,000, and the mean mistake is 0.0016. Most networks lose about a point by that. The results between the layers are rounded too, and for that the program must know how large they usually get. It learns this from 100 to 500 sample pictures. If these show only sunshine, the scale does not fit at night. So take pictures from all situations.
% A ruler with millimetres instead of a laser.
! Giving the calibration only sunny pictures. At night it fails.
? What if it gets too bad? || Leave the first and last layer exact, or train with the rounding.
@ Decimal numbers with 32 bits become 8. Size? | A quarter | Half | The same | A tenth || 8 / 32.
@ Which sample pictures do you use for the scale? | A mixture from all situations | Only the prettiest | Only sunny ones | None || Otherwise the steps do not fit for the missing ones.
=== vx-satellite | Seeing plants from above: NDVI | 3 | remote sensing, NDVI, near infrared
> Healthy leaves throw back much infrared and swallow red. (NIR - red) / (NIR + red) says how green it is.
& bars: forest 80 | meadow 55 | sand 10 | water 2
~~~
for n, nir, red in (
    ("forest", 0.50, 0.05),
    ("dry grass", 0.30, 0.15),
    ("sand", 0.30, 0.25),
):
    print(n, round((nir - red) / (nir + red), 2))
~~~
Leaves use red light for growing and throw infrared back, because it would only heat them. A satellite measures both. For a forest it is 0.50 and 0.05, so 0.45 divided by 0.55 is 0.82. Dry grass has 0.33 and sand 0.09. Dividing by the sum helps, because a thin haze or a slope weakens both and hardly changes the quotient. Clouds must go first. With one picture every few days you see fields turn green and ripe, and a curve that falls too early warns of drought. The pictures of Sentinel-2 are free, one dot is 10 m.
% Glasses that show how plants feel.
! Clouds. They look like deserts. Remove them first.
? Where do I get such pictures? || Sentinel-2 passes over every few days, free of charge.
@ NIR 0.4, red 0.1. NDVI? | 0.6 | 0.3 | 0.5 | 4 || 0.3 / 0.5.
@ One dot of Sentinel-2 is 10 m. Can you see a single tomato plant? | No, a dot holds hundreds of them | Yes | Only in summer | Only at night || 10 m times 10 m are 100 square metres.
=== vx-medvis | One patient, 300 slices | 3 | medical imaging, patient split, windowing
> A CT has a fixed scale: water 0, air -1000, bone above 300. Choose a window, and split by patient, never by slice.
& bars: air 2 | water 40 | soft tissue 46 | bone 90
~~~
import numpy as np

hu = np.array([-1000, -50, 0, 40, 80, 700])
c, w = 40, 400
print(np.clip((hu - (c - w / 2)) / w, 0, 1).round(2))
~~~
A CT measures how much each spot weakens the rays: air -1000, water 0, bone several hundred. The screen has only 256 greys, so you choose a window. For soft tissue the middle is 40 and the width 400, so -160 becomes black and 240 white. Everything between is spread out, and water lies at 0.4. For lungs you take another window. Read the original DICOM files, because a JPEG has already thrown the scale away. Split by patient: 300 slices of 10 people are 10 examples. And look out for names written into the picture itself.
% Turning the brightness until one sees what matters.
! Saving as JPEG first. Then the scale is lost.
? Who decides at the end? || A doctor. The model can sort: "look at this one first."
@ 300 slices of 10 patients. How many examples are that, honestly? | About 10 | 3,000 | 300 | 30 || Slices of one person are twins.
@ Why not one window for everything? | Fine differences in the lungs would all be one grey | It is forbidden | It is slower | Water would freeze || 256 greys are too few for the whole scale.
=== vx-genvideo | Pictures from nothing: spotting generated ones | 3 | generated images, detection, provenance
> Hands, text and shadows were clues once. Today only origin helps: signed files, source, second photo.
& grid: clue ; worth | strange fingers ; little today | who took it, when? ; much | signature in the file ; much, if it is there
Two years ago you counted fingers. Today hands are right, and tomorrow the next clue will be gone. Detectors are often wrong: they call real photos artificial and miss new generators, above all after a picture was saved again and made smaller. What lasts is origin. Who took it, when, and is there a second photo from another side? Some cameras and programs sign their files (C2PA), so that one can see where a picture comes from. If the signature is missing, that proves nothing. So search backwards, look for a second source, and if you cannot find one, do not pass it on.
% A coin: not biting on it, but asking the bank.
! Trusting a detector with "97 percent artificial". It is often wrong, in both directions.
? What do I do before sharing? || Search the picture backwards, look for a second source, wait an hour.
@ What is most reliable? | The origin of the picture | Counting fingers | A feeling | The size || Clues disappear with each new version.
@ A photo has no signature. What does that say? | Nothing, most photos have none | It is artificial | It is real | It is stolen || Many programs remove such notes when saving.
=== vx-errview | Look at a hundred mistakes | 3 | error analysis, confusion, vision
> Put the wrong pictures on one page and sort them by eye: too dark, half hidden, wrong label, really difficult.
& bars: label wrong 31 | too dark 28 | hidden 22 | difficult 19
A score of 85 percent does not tell you what to do. A page with 100 wrong pictures does. After ten minutes you see heaps: 31 have a wrong label, 28 are too dark, 22 are half hidden and 19 are difficult for people too. The first heap costs an afternoon and lifts the score at once. For dark pictures you can train with darker versions. The difficult 19 may stay. So there is a clear order. Put the true label and the answer of the model under each picture, and do the page again after every larger change.
% A trainer watches the lost game, not the table.
! Trying the next model instead of looking.
? What do I do with the heaps? || Begin with the largest one that is cheap to repair. Often it is the labels.
@ 31 of 100 mistakes are wrong labels. What first? | Correct labels | Larger model | More layers | Another colour || It is the largest heap, and cheap.
@ Which heap can you leave for the end? | The one that is difficult for people too | Wrong labels | Too dark | The largest one || There is little to win there.
=== vx-integral | Adding any rectangle in four steps | 3 | integral image, summed area
> Prepare a table in which each cell holds the sum of everything up and left of it. Then any rectangle costs four reads.
& cells: A . B | . *sum* . | C . D | D - B - C + A
~~~
import numpy as np

p = np.random.default_rng(0).integers(0, 9, (6, 6))
S = np.pad(p.cumsum(0).cumsum(1), ((1, 0), (1, 0)))
y0, x0, y1, x1 = 1, 2, 4, 5
print(S[y1, x1] - S[y0, x1] - S[y1, x0] + S[y0, x0], "=", p[y0:y1, x0:x1].sum())
~~~
The table S holds, for each place, the sum of everything above and to the left. For a rectangle you take the large corner, subtract the strip above and the strip on the left, and add the corner that was subtracted twice. Four numbers, no matter whether the rectangle has 10 or 250,000 dots. In one dimension it is easier to see: values 3, 4, 5 have the running sums 0, 3, 7, 12, and the last two together are 12 - 3 = 9. In 2001 this made it possible to find faces live, because thousands of rectangles had to be added up per picture.
% Mileage signs: distance is the difference of two numbers.
! Forgetting the row and column of zeros. Then the edge is wrong.
? What is it good for? || Quick blurring with any size, and finding faces as in 2001.
@ A rectangle of 500 x 500 dots. How many reads? | 4 | 250,000 | 500 | 1,000 || The rest is already added up.
@ Why is the last corner added again? | It was subtracted twice | It is the largest | It was forgotten | For rounding || It belongs to the strip above and to the strip on the left.
=== vx-homography | Straightening a crooked sheet | 3 | homography, perspective, warp
> Four corners in the photo and where they should be. That is enough to calculate the whole picture anew.
& flow: 4 corners > solve 8 equations > move each dot > straight page
~~~
import numpy as np

src = [(10, 12), (95, 5), (105, 90), (4, 80)]
dst = [(0, 0), (100, 0), (100, 80), (0, 80)]
A = [
    r
    for (x, y), (u, v) in zip(src, dst)
    for r in ([x, y, 1, 0, 0, 0, -u * x, -u * y], [0, 0, 0, x, y, 1, -v * x, -v * y])
]
h = np.append(
    np.linalg.solve(np.array(A, float), np.array(dst, float).ravel()), 1
).reshape(3, 3)
q = h @ (105, 90, 1)
print((q[:2] / q[2]).round(1))
~~~
You photograph a sheet from the side, and it is a crooked shape with four corners. Where should they be? At (0,0), (100,0), (100,80) and (0,80). Each pair of points gives two equations, so four points give eight, exactly enough for eight unknown numbers. With these every dot is moved to its right place. The check in the code: the corner (105, 90) lands at (100, 80). It works only for flat things, such as sheets, signs, walls and playing fields. In OpenCV: «getPerspectiveTransform» and «warpPerspective». With more points and a few wrong ones, take «findHomography» with RANSAC.
% A slide projector that stands at an angle.
! It is only exact for flat things. A mug does not become flat.
? How do I find the corners? || Outline of the largest bright area with four corners, or let the person tap.
@ How many matching points are needed at least? | 4 | 1 | 2 | 100 || 8 unknowns, two equations per point.
@ Three of the four points lie on one line. Does it work? | No, then the equations are not enough | Yes | Only for squares | Only in black and white || No three of the four points may lie on one line.
=== vx-visionpick | Which tool for which picture question? | 3 | decision, vision tasks
> First ask what the answer should look like: a word, a place, an outline, a number, a sentence.
& tree: Answer? > a word: classify ; Answer? > where: detect ; Answer? > exact shape: segment ; Answer? > text: read ; Answer? > a sentence: model with eyes
The form of the answer chooses the tool. "Is it a cat?" is a word: classify. "Where is it?" is a box: detect. "How large is the spot?" needs the exact shape: segment. "What does the sign say?" is text: OCR. "What is strange here?" is a sentence: a model that sees and speaks. On a belt with a fixed camera and fixed light, a threshold and a ruler are often enough, and they work in a millisecond. Try a ready model with 50 of your own pictures before you label anything. It tells you how hard the task really is.
% The right tool from the box, not the largest hammer.
! A network for something a ruler and a threshold can do on a fixed belt.
? What do I try first? || A ready model with 50 of your pictures. That takes an afternoon.
@ "How many bottles stand on the shelf?" What do you need? | Detect and count | Only a class | A text reader | A translation || One box per bottle.
@ "How large is the wound, in square centimetres?" What do you need? | An outline and a scale in the picture | A class | Only a box | A sentence || The area comes from the exact shape, and centimetres need something of known size.
`);
