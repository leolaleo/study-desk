/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.GUIDE = window.GUIDE || []).push(String.raw`
=== vi-pixel
i Zoom into a photo until you see little squares. Each square is one number. A cat is about twelve million of them.
s See the picture as a grid. | Read rows from the top. | Read columns from the left. | Each cell holds one brightness.
w pixel = one cell of the picture | grayscale = only brightness, no colour | uint8 = a whole number from 0 to 255
c zeros makes a black picture with 5 rows and 7 columns. | The two lines paint a stroke and a foot. | The last line turns brightness into characters, so you see it.
u Every program that touches photos, scans, X-rays or video.
m Wall of bulbs | Draw a 3 by 3 plus sign with 0 and 255. | Row first, from the top.

=== vi-colour
i Put a drop of water on your phone screen. Under it you see tiny red, green and blue lights. There is no yellow lamp in there.
s Take three grids. | One for each light. | Lay them on top of each other. | Turn into grey with weights if colour does not matter.
w channel = one of the three grids | RGB = red, green, blue in that order | BGR = the same, blue first
c Each pixel holds three numbers. | img[:, :, 0] takes only the red grid. | The matrix product mixes the three channels into one grey value.
u Colour search, skin tones in photos, preparing pictures for a model.
m Three torches | Which three numbers make a dark blue? 0, 0, 100. | Light adds: all on is white.

=== vi-hist
i Your holiday photo looks grey and flat. There is nothing wrong with the beach. All its numbers sit in one corner.
s Count the pixels per brightness. | See where they sit. | Pick the 1st and 99th percentile. | Stretch between them.
w histogram = counts per range | contrast = how far dark and bright are apart | percentile = the value below which so many percent lie
c The photo has values around 70, so it is dark. | percentile finds the usable ends. | The formula moves them to 0 and 255.
u Medical pictures, night cameras, scans of old paper.
m Choir and piano | Stretch 50, 60, 70 to 0..100: you get 0, 50, 100. | First count, then stretch.

=== vi-thresh
i A scanner sees a thousand kinds of grey. You want two: ink and paper. Where do you draw the line?
s Look at the histogram. | Find the valley between the hills. | Everything below is one class. | Check a corner with a shadow.
w mask = a picture of yes and no | Otsu = a rule that finds the cut by itself | local threshold = its own cut for each region
c The page is mixed from dark ink and bright paper. | otsu tries every cut and measures the spread in both groups. | page < t is the mask of ink.
u Reading documents, counting cells, finding parts on a belt.
m One hole in the board | Values 10, 12, 80, 85: any cut between 12 and 80 is right. | The best cut leaves two calm groups.

=== vi-blur
i An old photo has white specks. Ask the eight neighbours of a speck what should be there, and nearly all say the same.
s Choose a small window. | Collect the neighbours. | Average them, or take the middle one. | Check that the edges are still there.
w noise = random errors in the numbers | kernel = the small window with weights | median = the middle value after sorting
c Ten percent of the pixels are turned black or white. | Three filters try to repair it. | The median has the smallest error and keeps the edge steep.
u Before finding edges, in cameras at night, in medical pictures.
m The shouter in the row | Median of 200, 200, 0, 200, 255: it is 200. | Dots: median. Grain: Gauss.

=== vi-edge
i Close your eyes and feel a table. Your hand tells you nothing on the plate, and everything at the border.
s Subtract left from right. | Subtract above from below. | Combine both into one strength. | Keep only the strong places.
w gradient = how fast and where it changes | Sobel = a small filter for differences | Canny = thin, connected edges
c A bright block stands in a dark picture. | gx sees the sides, gy sees the top. | The outline appears where the strength is large.
u Lanes on roads, outlines of parts, the first layer of many networks.
m Hand on the wall | Row 5 5 9 9: differences 0 4 0. The edge is in the middle. | No jump, no edge.

=== vi-morph
i After the threshold your cell has a hole and there is dust around it. You could paint it by hand. Or let the edge breathe in and out.
s Look: specks or holes? | Specks: shrink, then grow. | Holes: grow, then shrink. | Compare the size before and after.
w erosion = shrink by one rim | dilation = grow by one rim | opening = erosion, then dilation
c The block has a hole and two specks beside it. | Closing fills, opening removes. | The printed pictures show before and after.
u Cells under the microscope, cleaning scans, masks from networks.
m Snow and twigs | A 1-pixel speck after shrinking: gone. After growing: still gone. | Open against dust, close against holes.

=== vi-label
i How many coins are on the table? You see it at once. The computer sees 19,200 numbers and has to find islands.
s Make a clean mask. | Give each island a number. | Measure size and centre. | Throw away what is too small.
w connected component = an island of touching pixels | label = its number | area = how many pixels it has
c Five discs are painted into the mask. | label finds the islands. | Two discs touch, so there are only four, and one area is large.
u Counting cells, fruit, parts, stars.
m Islands in the sea | Draw 2 squares that touch at a side: one island or two? One. | What touches is one.

=== vi-resize
i On television a tie begins to dance in green waves. The tie is still. The camera has too few pixels for its pattern.
s Larger or smaller? | Photo or label? | Smaller: average first. | Labels: only copy, never mix.
w interpolation = values between known ones | aliasing = false patterns from too few points | bilinear = a mix of the four nearest
c The fence has a stripe every 4.4 pixels. | Taking every 4th pixel shows stripes that do not exist. | Averaging first gives an even grey.
u Preparing pictures for a network, thumbnails, maps.
m Wheels backwards | Shrink 0 200 0 200 by two: average gives 100 100. | Average before you throw away.

=== vi-geom
i You photograph a receipt at an angle. Your phone turns it into a clean rectangle. Four corners and nine numbers did that.
s Find the four corners. | Say where they should be. | Solve for the matrix. | Ask for each new pixel where it comes from.
w affine = turn, stretch, shear, move | homography = the matrix for a flat thing seen at an angle | warp = redraw a picture with such a matrix
c Each pair of points gives two equations. | svd finds the nine numbers. | go applies the matrix and divides by the third value.
u Scanner apps, maps from drones, lines in football on TV.
m The crooked projector | Move by (3, 0): where does (5, 5) go? To (8, 5). | Four corners make it flat.

=== vi-corner
i "Meet me at the wall." The wall is 200 metres long. "At the corner, where the bakery is." See you there.
s Shift a small window. | Does it change in every direction? | Keep the strongest points. | Describe the area with numbers.
w keypoint = a place that is easy to find again | descriptor = a list of numbers for its surroundings | Harris = a score for corners
c The block has four corners. | The score uses products of both gradients. | It is negative on an edge, near zero on the wall and high on a corner.
u Panoramas, finding a product cover, robots that know where they are.
m The corner by the bakery | Which letter has more corners: O or E? E. | Different every way: remember it.

=== vi-match
i Your phone sews six photos into one wide picture. Almost half of the points it compares are nonsense. It works anyway.
s Guess from as few points as possible. | Count who agrees. | Repeat with other points. | At the end fit with all who agreed.
w outlier = a point that does not fit | inlier = a point that does | tolerance = how far off still counts as a fit
c 45 of the 100 matches are random. | Each round takes one pair as the guess and counts the votes. | The mean of those who agree gives the true shift.
u Panoramas, straightening maps, finding planes in 3D data.
m Five witnesses | Shifts 10, 10, 11, 80, 3: which one do you believe? 10. | Guess small, vote big.

=== vi-camera
i You hold the moon between two fingers. It is 3,474 kilometres wide. Your eye divides by the distance.
s Take the point in metres. | Divide by the distance. | Multiply by the focal length. | Add the middle of the picture.
w focal length = how strongly the camera enlarges | intrinsics = the numbers that belong to the camera | projection = from 3D to 2D
c K holds the camera's numbers. | pixel multiplies and divides by the depth. | The person gets half as high at double the distance.
u Cars that measure distance, augmented reality, measuring from photos.
m Moon between fingers | f = 1000, X = 2 m, Z = 10 m: 200 pixels from the middle. | Divide by depth.

=== vi-stereo
i Thumb up, left eye, right eye. Your brain turns that little jump into metres, all day long.
s Take a small patch on the left. | Search along the same row on the right. | Measure the jump. | Divide.
w disparity = the jump between both pictures | baseline = the distance between the two cameras | depth map = a picture whose values are metres
c The table turns jumps into metres. | The last column shows how half a pixel hurts far away. | The search finds the shift with the smallest difference.
u Robots, cars, 3D scanners.
m Jumping thumb | f 700, base 0.1, jump 70: 1 metre. | Big jump, near thing.

=== vi-flow
i A flip book is thirty drawings that hardly differ. All the life is in the little that does.
s Is the camera still? | Yes: subtract the background. | No: follow corners from picture to picture. | Turn the shifts into speed.
w frame = one picture of a video | optical flow = the shift of each point | background = what is there without the moving thing
c A bright block moves three pixels to the right. | The difference shows that something changed. | Trying shifts finds where the patch went.
u Traffic counts, sport, video compression, alarms.
m Flip book | A ball at 10, then at 16 after 2 frames: 3 pixels per frame. | Subtract, or follow corners.

=== vi-filter
i Cut a small window into paper, draw a line on it and slide it over a page. Stop where the line fits. That is a convolution.
s Draw a small pattern. | Lay it on the first place. | Multiply and add. | Slide on, and look for the maximum.
w kernel = the small pattern of numbers | convolution = slide, multiply, add | feature map = the result: where does it fit?
c The picture has one standing and one lying line. | Each filter answers strongly at its own line. | argmax gives the place.
u Finding logos, defects, and as the heart of image networks.
m Key and doors | Pattern -1 2 -1 on 0 1 0: 2. On 1 1 1: 0. | Slide, multiply, add.

=== vi-data
i The model finds wolves perfectly. Then someone notices: every wolf was in the snow. It had learned snow.
s Collect where it will be used. | Write clear rules for labels. | Split by place or person. | Look at a hundred errors. | Collect more of those.
w bounding box = a rectangle around the thing | leak = the test knows something it should not | augmentation = changed copies for training
c Every camera has its own look and its own share of positives. | A mixed split lets the model recognise the camera. | With new cameras the magic is gone.
u Each project with your own pictures decides itself here.
m Coffee stain | All cats on sofas, all dogs on grass: what does it learn? Sofa and grass. | Test where it has never been.

=== vi-detect
i "There is a dog." Good. "There is a dog, lower left, and I am 93 percent sure." Now a car can brake.
s Run the model once. | Sort boxes by confidence. | Drop the weak ones. | Drop doubles. | Set the limit by the cost of mistakes.
w confidence = how sure the model is | NMS = keeps the best of overlapping boxes | mAP = average precision over all classes
c Fifteen proposals are sorted by confidence, ten things are really there. | Each limit gives another balance of precision and recall. | The average precision sums it up in one number.
u Cars, shops, wildlife cameras, counting, safety on building sites.
m Bird or leaf | 10 birds, 8 found, 2 of them leaves: precision 0.75, recall 0.6. | The limit is a decision, not a law.

=== vi-segment
i Your phone lifts a dog out of a photo and puts it on a beach. A rectangle would have taken half the sofa along.
s Which question: class, single thing, or both? | Label a few by hand. | Measure with IoU. | Look at the borders.
w mask = yes or no for each pixel | IoU = overlap divided by union | instance = one single thing of a class
c The true shape is a disc. | A rim of one pixel already costs IoU. | The empty mask shows why accuracy lies.
u Medicine, film, farming from the air, cutting out products.
m Parcel or fur | Overlap 6, union 8: IoU 0.75. | Boxes say where, masks say exactly.

=== vi-track
i Two people walk towards each other, pass and go on. Who is who? You know, because people do not turn round in the middle.
s Guess the next place. | Take the new boxes. | Match them so that the total distance is small. | Correct the guess. | Close a track after a long gap.
w track = one thing over many frames | ID switch = two things exchange numbers | Kalman filter = guess, measure, mix both
c Two points walk towards each other and cross. | linear_sum_assignment finds the cheapest pairs. | Without a guess of motion the two numbers swap.
u Counting visitors, sport, traffic, cells that divide.
m Behind the tree | At 10, speed 4: where in 3 frames? 22. | Guess first, then match.

=== vi-pose
i Seven dots of light walk in the dark, and you see at once: a person, and she is tired.
s Find the joints. | Join three of them. | Calculate the angle. | Watch it over time, with two limits.
w keypoint = a named point, such as the left elbow | heat map = where it could be, in colours | hysteresis = two limits instead of one
c The angle comes from the dot product of two lines. | The knee angle swings and trembles. | Two limits count three clean squats.
u Sport, physiotherapy, animation, safety at work.
m Stick figure | Arm straight: how many degrees at the elbow? 180. | Three joints, one angle.

=== vi-ocr
i "lnvoice, Tota1: 12.5O". A machine read this. You see the mistakes at once, because you know the words. Teach it the same trick.
s Straighten the page. | Find the lines. | Read them. | Repair with known words. | Check sums and dates.
w OCR = reading text from pictures | layout = where things stand on the page | check digit = an extra digit that reveals errors
c Typical mix-ups are l for 1 and O for 0. | Numbers are repaired by rules, words by the nearest known word. | The sum of the items checks the total.
u Bills, forms, old books, number plates.
m Wet letter | "8ANK" is probably BANK. | Read, repair, check the sum.

=== vi-face
i One in 100,000: that sounds safe. Then you compare one face with a city, and ten innocent people light up.
s Say which of the three questions you ask. | Ask if another way would do. | Get consent. | Measure errors per group. | Delete early.
w verification = is it the same person? | identification = who of all these is it? | consent = a free yes that can be taken back
c The chance of at least one false hit grows with the number of comparisons. | The second part shows two groups with very different errors.
u Phones, photo albums, borders. And every discussion about them.
m Key or list | 1 in 1,000 wrong, 1,000 people: how many wrong hits? About one. | Possible is not the same as allowed.

=== vi-vlm
i "Find the photo where grandma laughs at the lake." Ten years ago impossible. Today the search field of your phone.
s Turn picture and sentences into numbers. | Compare. | Take the nearest. | For exact counts use a detector.
w patch = a small square of the picture | shared space = where words and pictures can be compared | zero-shot = without training for this task
c Three sentences and a photo are points in the same space. | The product measures how close they are. | The shares show the best sentence.
u Photo search, help for blind people, sorting product pictures.
m The double dictionary | Which sentence is nearest to a photo of a poodle: dog, car or cake? | Same thing, same place.

=== vi-defect
i Nobody can list all the ways a cup can break. But you know very well what a whole cup looks like.
s Collect many good parts. | Learn mean and spread per place. | Measure the distance of a new part. | Set the limit with good parts.
w anomaly = something unlike the normal | spread = how much good parts differ | false alarm = a good part reported as bad
c 200 good parts give a mean and a spread for each pixel. | check measures the largest distance. | The scratch is found, and its place too.
u Factories, X-rays, server rooms, fields seen from above.
m The wrong note | Good parts 98 to 102, new one 90: alarm? | Learn normal, report the rest.

=== vi-edgeai
i The part is on the belt, the camera sees the crack, the model says "broken", and the part is already in the box.
s Measure each step on the real device. | Find the longest. | Make the picture smaller. | Then the model. | Measure again when it is hot.
w latency = how old the answer is | throughput = how many per second | quantisation = short numbers instead of long ones
c The steps add up to one waiting time. | Side by side the slowest step sets the pace. | A model twice as fast saves less than a fifth.
u Factories, drones, cars, doorbells.
m Relay race | Steps 10, 20, 10: how many per second side by side? 50. | Measure the chain, not the star.

=== vi-3d
i A thousand tourists photograph the same cathedral. Nobody measured it. From their photos alone you can print it in 3D.
s Match points between photos. | Guess where the cameras stood. | Cross the lines of sight. | Correct points and cameras until all fit.
w point cloud = many points in space | bundle adjustment = correcting points and cameras together | drift = small errors that add up
c Three cameras see twelve points, with small errors. | least_squares moves the points and one camera until the sight lines fit. | The camera's place is found to the centimetre.
u Maps, robots, film, monuments, augmented reality.
m Three windows | Why does one window not fix how far away the tower is? | Many views, one shape.

=== vi-honest
i It worked perfectly for three months. Then the cleaner moved the camera by four centimetres.
s Disturb your test pictures on purpose. | See what hurts most. | Watch simple numbers every day. | Look at ten pictures yourself.
w domain shift = the pictures differ from those in training | robust = still works when things change | monitoring = watching during use
c The model learns clean digits. | Five versions of the test show what hurts. | One pixel to the side costs a great deal.
u Every camera that works for longer than a demo.
m Bathroom singer | Which test would you invent for a camera at the sea? Salt on the lens. | Disturb it before life does.

=== vi-shapes
i To cut a face out of a paper you need two cuts from the side and two from above. In code that is one pair of brackets.
s Rows first, then columns. | Slice for a rectangle. | Compare for a mask. | Copy before you paint.
w slice = a part from start to before stop | mask = a table of True and False | view = a window on the same memory
c The rectangle fills rows 1 to 3 and columns 2 to 5. | mgrid gives each pixel its row and its column. | The circle is a comparison, the result is a mask.
u Cutting out faces, hiding number plates, marking what a detector found.
m Scissors and stencil | A 4 by 4 picture, mask on the diagonal: how many pixels? Four. | Row, then column.

=== vi-bright
i You raise the brightness and suddenly the white clouds have black holes. The numbers have run over the edge.
s Change to int or float. | Calculate. | Clip to 0 and 255. | Go back to uint8.
w contrast = the distance between light and dark | gamma = a power that bends the values | overflow = a number too large for its type
c The first line is wrong on purpose. | clip holds the values between 0 and 255. | The root lifts 30 to 87, but 250 only to 252.
u Preparing photos, and as random changes while a model trains.
m Lamp for the dark corner | p = 64 with gamma 0.5: half of 255, about 127. | Type first, clip last.

=== vi-noise
i A photo at night looks as if someone had thrown sand over it. Each grain is a small measuring error.
s Look at what kind of noise it is. | Fine grain: average or Gauss. | Single dots: median. | Compare with the original.
w noise = random errors in the values | median = the middle one after sorting | salt and pepper = single white and black dots
c Two kinds of damage on the same grey picture. | err measures the average distance to the clean one. | Compare the two rows: the winner changes.
u Scans, X-ray pictures, photos in the dark.
m Ask for the time | Median of 100, 101, 99, 255, 100: 100. | Grain: mean. Dots: median.

=== vi-files
i You mark all cats with the number 1 and save. The next day there are pixels with 0.7 cats. The file format did that.
s Photos may be JPEG. | Masks and labels are PNG. | Apply the turning note. | Never overwrite originals.
w lossless = nothing gets lost | artefact = a mark that the method leaves behind | metadata = notes in the file: camera, place, turn
u At the beginning of each project, long before the model.
m Copy or retelling | A mask with 0 and 1 as JPEG: which values can come out? All between. | Labels never as JPEG.

=== vi-hsv
i You want to count ripe tomatoes. In the sun it works, in the shade the program is blind. The shade is not a new colour.
s Change to HSV. | Choose a range of hue. | Ask for enough saturation. | Clean the mask.
w hue = place on the colour wheel | saturation = strength of the colour | HSV = hue, saturation, value
c Both reds have hue 0 and the same strength. | Only the light differs: 0.90 and 0.36. | The wall has a hue too, but a strength of only 0.02.
u Sorting fruit, following a coloured ball, green screens.
m The jacket at dusk | Hue 355 and hue 5: how far apart? Ten degrees. | Search the hue, not the RGB.

=== vi-hough
i A road marking is dashed, dirty and half covered. You see a line at once. A vote gives the computer the same gift.
s Find edges. | Let each point vote. | Take the largest boxes. | Draw the lines and look.
w vote = add one to a box of the table | accumulator = the table of votes | Hough = the inventor of the method
c Six points lie on x + y = 10, two are wrong. | A line is written as an angle and a distance from zero. | At 45 degrees and 7.1 six votes meet.
u Lanes on roads, edges of documents, pipes and wires.
m Witnesses | Points (0,0), (1,1), (2,2): which angle wins? The line at 45 degrees. | Vote, then count.

=== vi-contour
i Screws and coins on a belt. You do not need to know what a screw is. It is enough that it is not round.
s Make a clean mask. | Follow the outline. | Compute area, edge and roundness. | Decide with simple limits.
w contour = the outline as a list of points | perimeter = length of the outline | roundness = 1 for a circle, less for others
c The area comes from the corners alone, with the shoelace formula. | The edge is the sum of all sides. | The circle has almost 1, the stick 0.14.
u Counting pills, sorting seeds, checking parts.
m Coin and nail | Square with side 1: area 1, edge 4. Roundness: 12.57 / 16, about 0.79. | Area, edge, roundness.

=== vi-aug
i A child sees one picture of a zebra and knows it for ever. A network needs many. So you give it one zebra in twenty ways.
s Ask: does it still mean the same? | Choose changes from real life. | Change boxes and masks too. | Look at twenty examples before you train.
w augmentation = more examples by changing the ones you have | robust = not easily confused | crop = a part of the picture
c Each call throws the dice again. | The crop takes 3 of 4 rows and columns. | The light goes up or down a little.
u In nearly every training with pictures, above all with few photos.
m Friend with a hat | May you turn photos of ships by 180 degrees? No, ships do not swim upside down. | Same meaning, other look.

=== vi-transfer
i Nobody learns to see again for every new job. You look at mushrooms with the same eyes as at faces.
s Load a trained network. | Replace the last layer. | Train only that one. | Thaw the upper layers with small steps.
w backbone = the part that sees | head = the last part that decides | freeze = do not change the weights
c weights="DEFAULT" loads the trained numbers. | requires_grad = False freezes them. | Only the new layer with three outputs is trained.
u The normal way in practice, almost nobody starts from zero.
m The cook | How many weights has a layer from 512 to 3? 512 times 3 plus 3: 1,539. | Freeze, new head, thaw late.

=== vi-measure
i The detector draws a box around the dog, but the tail is outside. Is that right or wrong? We need a number for "nearly".
s Compute the shared area. | Compute the area covered by at least one. | Divide. | Count as found from a limit on.
w IoU = intersection over union, shared by covered | mAP = average precision over classes | Dice = a cousin of IoU, for masks
c w and h are the sides of the shared part, or below zero. | max(…, 0) catches boxes that do not touch. | A shift by a quarter costs more than half.
u Each paper and each report about detectors.
m Two towels | Boxes 4x4, shifted by 2 to the side: 8 / 24, a third. | Shared by covered.

=== vi-heat
i The network is right in 98 of 100 cases. You ask it why. It cannot speak, but you can cover its eyes piece by piece.
s Note the answer for the full picture. | Cover one tile after the other. | Note how far the answer falls. | Look at right and at wrong cases.
w occlusion = covering a part | Grad-CAM = a map from the gradients of the last layers | shortcut = a hint that only works by chance
c The model is a sum with weights, so that you can check it. | One weight is a trap: the pixel at the bottom left. | The heat map finds it: 0.6 instead of the 0.8 spread over the thing.
u Before a model goes into use, above all in medicine and industry.
m Witnesses out | Answer 0.9, without the tile 0.3: how important? 0.6. | Cover, ask, compare.

=== vi-vit
i Language models read words. Someone asked: what if a picture were a sentence of 196 words? It worked.
s Cut into tiles. | Turn each into a vector. | Add the place. | Let attention do the rest.
w patch = a tile of the picture | ViT = vision transformer | position embedding = numbers that say where a tile was
c reshape and swapaxes cut without a loop. | Each tile has 16 times 16 times 3 numbers: 768. | The table shows how the pairs explode.
u In most large models that see, also in chat models that take pictures.
m The jigsaw | A picture of 64 by 64 with tiles of 8: how many? 64. | Tiles are words.

=== vi-clip
i You have 10,000 holiday photos and type "sunset over a harbour". Nobody has ever tagged them. It finds them anyway.
s Turn all photos into vectors. | Turn your words into a vector. | Compare with the dot product. | Show the nearest.
w embedding = a place for a thing in a space of numbers | zero-shot = without examples for this task | contrastive = learning by near and far
c norm makes every vector one step long. | The dot product is then the similarity. | The factor 20 makes the differences clearer.
u Photo search, sorting without labels, and as the steering wheel of picture generators.
m The party | Vectors [1,0] and [0,1]: how similar? 0, nothing in common. | Near means it belongs together.

=== vi-gen
i Throw sand on a photo until it is gone, and film it. Now learn to play the film backwards.
s Begin with noise. | Guess the noise. | Take a small part away. | Repeat, led by the words.
w diffusion = adding noise step by step, and back | guidance = how strongly the words pull | seed = the number that fixes the starting noise
c Each step goes 20 percent of the way. | A little new noise is added, less each time. | After 30 steps the three numbers are nearly the goal.
u Pictures, sound and video from words, and repairing holes in photos.
m The film backwards | Start 10, goal 0, each step 20 percent: after two steps 6.4. | Noise, guess, take away.

=== vi-super
i In films someone says "enhance!" and a reflection in an eye shows the murderer. In reality the computer would paint one.
s Ask: looking or measuring? | For looking, a model is fine. | For measuring, get a better picture. | Say that it was improved.
w resolution = how many details can be told apart | upscale = make larger | hallucination = invented, but looks right
u Old photos, games, films. Not for proof.
m The restorer | From 10 by 10 to 40 by 40: how many pixels are new? 1,500 of 1,600. | Nice is not true.

=== vi-active
i Labelling costs money, one photo after the other. Why pay for the thousandth easy one?
s Begin with a few random labels. | Train a first model. | Let it point to unsure photos. | Label, train, repeat.
w active learning = the model chooses what to learn | margin = the gap between the two best answers | pool = photos without labels
c Both ways begin with the same 30 labels. | The clever one takes the smallest gap between first and second. | Both end with 150 labels. The average over three starts is about two points better here. It is not always so, so measure it.
u Medicine, industry, everywhere where experts must label.
m The pupil | Answers 0.51 and 0.49, or 0.9 and 0.1: which photo do you label? The first. | Ask where it is unsure.

=== vi-video
i One minute of film is 1,500 photos. Nobody wants to look at them all, and nobody has to.
s Choose a rate that fits the speed of the action. | Find cuts and movement. | Look closer only there. | Split by video.
w frame = one picture of a video | fps = pictures in a second | temporal = about time
c Raw video is huge, that is why it is always compressed. | The scene has four parts of different length. | The change between neighbours shows the cuts.
u Sport, cameras in traffic, checking work steps.
m The flip book | 10 seconds at 30 fps, every 15th picture: how many? 20. | Action lives between the pictures.

=== vi-calib
i "I am ninety-nine percent sure," says the network, and it is wrong for the third time today.
s Collect how sure it was and if it was right. | Make groups. | Compare both. | Divide by one number until it fits.
w calibration = said and true chances fit | temperature = the number you divide by | out of distribution = unlike everything in training
c The network shows values that are 2.5 times too large. | gap is the average distance over ten groups. | It is smallest when we divide by 2.5 again.
u Whenever a person or a machine acts on the number.
m The weather man | It says 0.9 ten times and is right six times: gap 0.3. | Said against true.

=== vi-attack
i Four small stickers on a stop sign, and the car reads "speed limit". Researchers have shown this. You would only see a dirty sign.
s Ask who could want to fool it. | Test with aimed changes. | Add a second check. | Watch strange cases in use.
w adversarial = made by an opponent | perturbation = a small change | robust = keeps its answer
c The score is a sum over 10,000 pixels. | Each pixel moves by only 0.01 in the bad direction. | The score falls by about 80. Random changes move it by about one.
u Access, traffic, moderation, everywhere where someone gains from an error.
m Fingers on a wall | 1,000 weights of size 1, each push 0.01: change 10. | Small, but all in one direction.

=== vi-project
i "Can AI check our parcels?" Between this sentence and a machine that works lie ten small questions. Ask them in order.
s Write down the decision and the cost of errors. | Take 200 photos in real life. | Build the simplest thing. | Sort the errors into groups. | Test somewhere else, then watch it.
w baseline = the simple thing you compare with | monitoring = watching in use | drift = the world changes slowly
u Your next project. Print the picture above.
m Harbour first | A missed crack costs 500, a false alarm 2. Which error do you avoid? The missed crack. | Decision, data, simple, errors, watch.

=== vx-exif
i On your screen the cat stands. For the model it is climbing a wall.
w EXIF = notes inside a photo file | orientation = which way is up
u Every project with photos from phones.
m This side up | Which of your programs ignores the note? | Turn first, then work.

=== vx-letterbox
i All people in your picture have suddenly become slim.
w aspect ratio = width to height | pad = fill the edge
u Finding things in photos with YOLO and similar models.
m Black bars | 800 x 400 into 400: 400 x 200, edges of 100. | Same factor, then edge.

=== vx-bgr
i Oranges are blue, the sky is orange. Welcome to OpenCV.
w channel = one colour layer | order = which comes first
u All programs that use OpenCV together with something else.
m First name | A dot (10, 20, 200) in BGR: which colour? Red. | Once, right after loading.

=== vx-normalize
i One line is missing, and 91 percent become 12.
w mean = the average | normalise = bring to a common scale
u Using any pretrained image model.
m The guitar | 128 / 255: about 0.5. | The numbers belong to the model.

=== vx-splitpic
i Nearly perfect! Until the camera hangs on another wall.
w leak = the test has been seen in training | scene = one place, one time
u Videos, medicine, satellite pictures, and photos of one object from several sides.
m Twins | 20 videos: test? 4 whole ones. | Divide what belongs together as a whole.

=== vx-phash
i 40,000 photos, and one of three is there twice.
w hash = a short fingerprint | near duplicate = almost the same
u Finding doubles before a split, sorting holiday photos, and finding copied pictures.
m His walk | 3 of 64 different: same? Yes. | Tiny, compare neighbours, count.

=== vx-sharpness
i 5,000 photos from the field. A third is fog.
w Laplacian = how strongly a dot differs from its neighbours | variance = spread
u Scanning documents with a phone, choosing the best of ten photos, and checking cameras.
m The knife | Set the limit with 20 good and 20 bad ones. | Many jumps means sharp.

=== vx-whitebalance
i The same shirt, three cameras, three colours. The customer sends it back.
w cast = a colour lying over everything | grey card = a known grey
u Photos of skin, food or paint, shops, and cameras under different lamps.
m Sunglasses | Means 200, 150, 100: what times blue? 1.5. | Find something grey, adjust.

=== vx-clahe
i A person before a window: black face, perfect window.
w tile = a small square of the picture | clip = cut off at a limit
u X-rays, number plates at night, old papers, and pictures from microscopes.
m The lamp | Which photo of yours would need it? | Locally, with a limit.

=== vx-otsu
i 128 fits photo 1. Photo 2 is now entirely black.
w threshold = the limit between black and white | valley = few dots there
u Scans, parts on a light table, cells, and counting coins.
m The valley | Hills at 60 and 200: limit roughly? 130. | Two hills, one valley.

=== vx-watershed
i You see eleven tablets. The program says four.
w distance = how far to the edge | marker = a starting point for water
u Cells, coins, grains, tablets and bubbles.
m Two lakes | 3 coins in a row, touching: how many middles? 3. | Middle first, then grow.

=== vx-hsvmask
i In the sun it is found, in the shade it vanishes.
w hue = the kind of colour | saturation = how strong it is
u Fruit on a belt, coloured markers, football shirts, and green screens.
m Sun and shade | Range for green? About 90 to 150 degrees. | Hue for the kind, two ranges for red.

=== vx-iousmall
i 92 percent. The drones it should find: 11 percent.
w IoU = common area divided by all area | small = under 32 x 32 dots
u Birds, screws, people far away, and cells.
m The chair | 10 wide, 5 off: IoU? 0.33. | Look at sizes separately.

=== vx-tiles
i Shrunk to 640 dots, a whole harbour has the size of a stamp.
w tile = one piece | offset = where the piece lay
u Satellite pictures, tissue under a microscope, large plans, and drone photos.
m Magnifying glass | Ship 120 dots: overlap? At least 120. | Cut, search, move back, tidy.

=== vx-nms
i "I see seven dogs!" It is one. A happy one.
w suppress = throw away | maximum = the surest
u The last step of most detectors.
m Hands | Boxes .9, .8 (on it), .7 (far): how many stay? 2. | Best first, throw out what lies on it.

=== vx-anchorfree
i 9 shapes, 3 sizes, 8,400 spots. Isn't there a simpler way?
w anchor = a ready-made box | free = without them
u Finding things in photos with modern detectors.
m Shoes | Middle (50, 50), distances 10, 10, 20, 20: box (40, 40, 70, 70). | Measure instead of trying.

=== vx-zeroshotdet
i No picture labelled, and after ten minutes you have boxes.
w open vocabulary = any words | ground = connect words with places
u Quick first versions, and labelling large collections.
m The helper | Which three words for your things? | Words for the start, small model for the work.

=== vx-sam
i Tracing a leaf by hand: two minutes. 400 leaves.
w mask = which dots belong to it | prompt = here: a click or a box
u Labelling outlines, cutting out products, and measuring areas.
m Scissors | 400 leaves: 2 minutes or 5 seconds each. 13 hours or half an hour. | Click, outline, name it yourself.

=== vx-dice
i 99 percent of the dots right. The tumour is missing entirely.
w Dice = 2 x common / sum | dot accuracy = misleading for small things
u Outlines in medicine, satellite pictures and road scenes.
m Paper shapes | 60 common, 80 and 70: 120 / 150 = 0.8. | Dice above IoU, same order.

=== vx-imbalance
i The model is lazy and clever: it always says "wall".
w imbalance = one kind is rare | focal = look at the hard ones
u Cracks, tumours, power lines, and small faults on large surfaces.
m The teacher | Easy case 0.105 becomes 0.001. | Other loss, other pieces, other measure.

=== vx-augwrong
i Since the "better" training it confuses 6 and 9.
w label preserving = the answer stays the same | realistic = could happen
u Every training with pictures, and with sound or text too.
m Upside down | For apples on a belt: turning allowed? Yes. | Same answer? Possible in life?

=== vx-mixup
i Strange training pictures: a dog with the ear of a cat.
w mix = put together | soft answer = shares instead of one
u Classifying pictures with few examples.
m Smoothie | A quarter of the picture replaced: answer 0.75 and 0.25. | Mix picture and answer.

=== vx-transferfreeze
i After the first round it knows your screws and has forgotten the rest of the world.
w freeze = do not change | head = the last layer
u Your own image tasks with a few hundred pictures.
m The cook | 3,000 pictures: end plus upper ones. | From the end upwards, in small steps.

=== vx-embedsearch
i "Do you have this in blue?" You only have a photo.
w embedding = a list of numbers as a place | nearest = smallest angle
u "Show me similar ones" in shops, finding doubles, and sorting photos.
m The assistant | Which background would fool your search? | Network, list, neighbours.

=== vx-fewpics
i Ten photos of the new part. Production starts tomorrow.
w prototype = the mean as an example | few-shot = learning from a few
u Rare plants, new products every week, and faults that hardly ever happen.
m Giraffe | New kind added: what do you train? Nothing, one more mean. | Borrow the eyes, form means.

=== vx-selfsup
i Nobody told a baby 14 million times "that is a chair".
w mask = hide | self-supervised = the data sets its own task
u Medicine, satellites, microscopes: many pictures, few labels.
m Puzzle | 100 patches, 75 percent hidden: 25 visible. | Hide, guess, understand.

=== vx-vitpatch
i A transformer reads words. So how does it read a photo?
w patch = a square piece | pair = who looks at whom
u Modern image models, and the eyes of models that see and speak.
m The letter | 112 with 16: 49 pieces. | Side divided by piece, squared.

=== vx-vlmtokens
i The text of the question: 12 tokens. The photo with it: 1,500.
w resolution = how many dots | token = the unit you pay for
u Assistants that read screenshots, scans or videos.
m Postage | 20 screenshots at 1,100: 22,000. | Cut out, then send.

=== vx-docai
i Coffee stain, crooked, and the 7 looks like a 1.
w layout = what stands where | validate = check by rules
u Invoices, receipts, delivery notes, and forms.
m Bookkeeper | 20 + 15 + tax 7, total 42: fits. | Read, find, add up.

=== vx-tableocr
i All words are right. All in one long line.
w cell = one box of the table | gap = the space between columns
u Price lists, bank statements, lab reports, and tables from old books.
m Chairs | y = 100, 102, 160: how many rows? 2. | Height gives rows, gaps give columns.

=== vx-depth1
i One photo, no second eye. And still you know that the cup is in front.
w relative = nearer or farther | scale = how many metres is that?
u Blurring the background, robots, effects in films, and glasses for augmented reality.
m One eye | Door is 2 m high and 200 dots: one dot there? 1 cm. | Order yes, metres only with a known length.

=== vx-lidar
i No picture, only 100,000 numbers x, y, z. Where is the bicycle?
w point cloud = many points in space | ground = floor
u Self-driving cars, robots, forests from a plane, and maps in 3D.
m Sticks | Two groups 7 m apart: how many things? 2. | Floor away, group, box.

=== vx-stereo2
i Hold up a thumb. Close the left eye, then the right one. It jumps.
w disparity = the jump | baseline = distance of the cameras
u Robots, driving, measuring rooms, and 3D scans.
m The thumb | f 700, distance 0.1 m, jump 35: 2 m. | Large jump means near.

=== vx-calib
i At the edge of the picture the door is a banana.
w distortion = the lens bends lines | calibrate = compare with something known
u Measuring with cameras, robots, 3D, and stereo cameras.
m Scales | How many corners inside an 8 x 8 board? 49. | Known board, many views.

=== vx-countcrowd
i Newspaper: 50,000. Police: 18,000. And the picture?
w density = how many per area | map = one value per place
u Stations, events, animals in a herd, and cells.
m The beans | Values 2, 3, 5: 10 people. | Paint density, add up.

=== vx-reid
i Camera 1 sees a red coat. Camera 4 sees a red coat. The same?
w re-identification = recognise again | gentle = with fewer personal data
u Parcels, animals in the wild, luggage, and goods.
m The coat | Counting visitors without following them: how? A line at the door. | May I, must I, how?

=== vx-anonpic
i The face is blurred. The name stands on the badge.
w anonymise = nobody recognisable any more | metadata = notes in the file
u Street photos for training, medical pictures, and photos from an event.
m Tape | What else could betray you in your last photo? | Cover, everything, look over.

=== vx-shortcut
i Husky on a meadow: dog. Husky in snow: wolf.
w shortcut = right answer, wrong reason | background = everything except the thing
u Medicine, driving, sorting parts, and animals in the wild.
m The sheet | What could be a shortcut in your pictures? | Change the background and test.

=== vx-domainshift
i The model is unchanged. The world has a new lamp.
w shift = the inputs change | domain = the world it comes from
u Factories, shops, cars, and hospitals with several machines.
m The phone | Which three things could change at your camera? | Watch, collect, train on.

=== vx-labelguide
i One draws the shadow with it, the other does not. Both work carefully.
w guideline = written rules | agreement = how alike two people are
u Every project in which more than one person labels.
m Referees | Write the rule for "half hidden". | 50, compare, then many.

=== vx-costlabel
i 5,000 outlines. "By Friday, please." That is three and a half weeks.
w annotate = write the truth on it | pre-label = the model begins
u Planning time and money for a vision project.
m Rome | 1,000 boxes at 20 s: 5.5 hours. | Simplest kind that answers.

=== vx-fps
i "The model does 60!" The app does 11.
w latency = time for one | throughput = how many per second
u Cameras in shops, driving, sports, and machines.
m The canteen | 50 ms: 20 per second. | Add up everything.

=== vx-quantvis
i 48 MB and hot hands: the phone does not like your model.
w quantise = round to steps | calibrate = choose the range by examples
u Phones, cameras, and small computers without a large card.
m The ruler | 200 MB: 50 MB. | Smaller, then measure again.

=== vx-satellite
i From the road the field looks fine. From 700 km up it does not.
w infrared = light we do not see | index = a number out of several colours
u Farming, forests, drought, and insurance for harvests.
m Glasses | NIR = red: 0, no plants. | Difference by sum.

=== vx-medvis
i 0.98 in the paper. In the next hospital 0.71.
w window = the visible range | slice = one layer of the body
u Research on CT and X-rays, and helpers that sort urgent cases first.
m Brightness | Window -160 to 240: water at? 0.4. | Scale, window, patient.

=== vx-genvideo
i A perfect photo of something that never happened.
w provenance = where it comes from | signature = a sealed note about the origin
u News, social networks, applications, and evidence.
m The coin | Check the last photo you shared: who took it? | Ask for the source, not the dots.

=== vx-errview
i 88 percent. What are the other twelve? Nobody has ever looked.
w heap = mistakes of one kind | cheap = quickly repaired
u Every image project after the first model.
m The trainer | Name four heaps for your project. | Look, sort, largest first.

=== vx-integral
i A sum over a million dots, a thousand times. Too slow. Or not?
w integral = everything added up to here | corner = one of four places
u Quick blurring, adding areas on maps, and interview questions on running sums.
m Mileage | 1D: sums 0, 3, 7, 12: sum of the 2nd and 3rd? 9. | Prepare once, read four.

=== vx-homography
i You photograph a receipt from the side. The app makes it straight.
w homography = flat to flat, seen at an angle | warp = move dots
u Scanner apps, licence plates, football fields seen from above, and adverts pasted into videos.
m Projector | 4 points, 2 equations each: 8. | Four corners, one matrix.

=== vx-visionpick
i Everybody shouts "deep learning". The lamp only had to be on or off.
w task = what is asked of the picture | ready = already trained
u The first talk about any project with pictures.
m Tool box | "Is the lid on?" at a fixed place: threshold or class. | Answer first, tool second.
`);
