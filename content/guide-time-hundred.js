/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.GUIDE = window.GUIDE || []).push(String.raw`
=== wx-what
i 23, 24, 31, 24, 25, 24, 32. Do you see something? In this order: yes.
w series = values one after the other | dependent = one tells about the next
u Sales, temperature, heartbeats, visits, prices.
m Film | How often do you measure your weight? Daily: a series. | Order counts, no shuffling.

=== wx-draw
i The model was off by 40 percent. A look would have shown the building site.
w gap = no value there | outlier = far from the rest
u The first ten minutes with every series.
m The doctor | Name the five things you look for. | Line first, questions, then formulas.

=== wx-parts
i It rises, it swings, it trembles. All at the same time.
w trend = direction | seasonal = comes back regularly
u Understanding sales, and answering "is it really growing?".
m Music | Ice cream: which rhythm? The year. | Direction, rhythm, rest.

=== wx-seasons
i Why do we sell so much on the 25th? Pay day.
w period = length of a rhythm | shift = move along
u Forecasts, and comparing months or weeks fairly.
m Three clocks | Your own steps: which ones? Day, week. | Name them, then use them.

=== wx-acf
i Does the line have a beat? The ear says yes. And the number?
w lag = shift | auto = with itself
u Finding rhythms, and checking whether a model has forgotten something.
m Tracing paper | 400 values: limit? 0.1. | Shift, compare, look for peaks.

=== wx-naive
i Four weeks of deep learning. Error: 9 percent. As last week: 8.
w naive = simply carried on | baseline = the score to beat
u The first line in each forecasting report.
m The weather | Last Monday 20: forecast for Monday? 20. | First the simple, then better or not.

=== wx-split
i 98 percent right! It had already seen next Tuesday.
w holdout = kept for the test | leak = knowledge from the future
u Each forecast you want to believe in.
m Exam | 3 years of data: test? The last 3 months for example. | Cut by time, leave a gap.

=== wx-rolling
i Brilliant in March. In April a disaster. Which one is typical?
w origin = the day from which one looks ahead | backtest = test in the past
u Honest comparisons of forecasting models.
m Recipe | 12 starts, 4 weeks each: nearly a year tested. | Move, forecast, average, look at the worst.

=== wx-mae
i Off by 10 on average. Is that good? For 15 no, for 10,000 yes.
w MAE = mean distance | bias = leaning to one side
u Judging and repairing forecasts.
m Darts | -4, +4: distance 4, direction 0. | Distance and direction.

=== wx-mape
i The error is 900 percent! For a product that sold one piece.
w WAPE = sum of errors by sum of truth | scale-free = comparable between products
u Reports about forecasts, and comparing products of different size.
m The egg | Error 6, simple one 8: MASE 0.75. | Sum by sum, or against the simple one.

=== wx-ma
i Up, down, up, down. And in general?
w smooth = calm down | window = how many values
u Charts for bosses, news about cases per day, and first forecasts.
m Half-closed eyes | 2, 4, 9 with window 2: 3, 6.5. | As long as the rhythm.

=== wx-ses
i How important is last Tuesday for tomorrow? And the one three years ago?
w alpha = share of the newest | fade = count less
u Stock of many products, and calming noisy numbers.
m Sand | Old guess 10, today 20, part 0.5: 15. | A part new, the rest old.

=== wx-hw
i Three little formulas from 1960, and they still win.
w damped = becomes weaker | level = where we are now
u Monthly sales, energy, visitors, and as an opponent for larger models.
m Sailor | Level 100, direction +2, Friday +10: 112. | Where, how fast, which day.

=== wx-stationary
i The mean of the first year is 20, of the last 90. Which mean do you want?
w stationary = the same at all times | difference = value minus the one before
u Preparing for ARIMA, and comparing two lines honestly.
m River | 5, 8, 11, 14: steps 3, 3, 3. | Take steps until it is calm.

=== wx-spurious
i 0.95! Between chocolate and motorways.
w spurious = only seems so | trend = common direction
u News, reports with two lines in one chart, and theses.
m Children | What rises together with your age? Prices. | Steps first, then compare.

=== wx-ar
i Yesterday was hot. What does that say about today? Much. About Christmas? Nothing.
w autoregressive = explains itself by its past | shock = a sudden push
u Temperature, pulse, demand, and the inner part of ARIMA.
m Swing | 0.9 for two days: 81 percent. | A part remains, chance is added.

=== wx-arima
i (2,1,1)(0,1,1)12. That is not a phone number.
w AIC = fit minus a price for size | order = the three numbers
u Single series with 50 or more values, and exams in statistics.
m Radio | d = 0 when? If the line is calm already. | Past values, steps, past mistakes.

=== wx-exog
i Sales jump. "Outlier", says the model. "Black Friday", says the child.
w exogenous = from outside | known ahead = certain at the time
u Shops, energy, events, and planning staff.
m Baker | For umbrellas: which outside cause? Rain forecast. | Would I know it by then?

=== wx-features
i LightGBM cannot read a line. But it can read a table.
w lag feature = old value as a column | rolling = over a moving window
u Forecasts with boosted trees for shops, energy and logistics.
m Diary | First row with a week-ago value: number 8. | Shift first, then calculate.

=== wx-gbmts
i The model knows everything up to 78. The truth is 120.
w extrapolate = go beyond the known | ratio = this by that
u Forecasts for many products with extra columns.
m Scale | Seen 10 to 40: can it say 50? No. | Changes yes, new heights no.

=== wx-global
i 10,000 products. 10,000 models? Who looks after them?
w global = learned from all lines | cold start = hardly any past
u Trade, spare parts, energy meters, and many branches.
m Teacher | How do you make them alike? Divide by their own mean. | Same scale, learn together.

=== wx-hier
i The boss plans with 100, the shops with 92. Somebody orders too little.
w hierarchy = levels one above the other | reconcile = make fit
u Companies with branches, regions and products.
m Pocket money | Which levels has your firm? | Forecast all, make the sums fit.

=== wx-intervals
i "We will sell 1,043." Nobody has ever hit that.
w interval = from to | coverage = how many lie inside
u Stock, staff, money, and every forecast on which something depends.
m Weather | Double the distance, 4 times as far: about twice the width. | From, to, how sure, and check it.

=== wx-quantile
i Bread for tomorrow. Too much is thrown away, too little annoys people.
w quantile = line below which x percent lie | asymmetric = one side is dearer
u Bakeries, spare parts, blood reserves, staff, seats on a plane.
m Umbrella | Both cost the same: the middle. | What does each mistake cost?

=== wx-inter
i A screw for a ship. Nobody buys it for nine months. Then it must be there.
w intermittent = with long pauses | demand = what people want
u Spare parts, medicines for rare illnesses, and slow articles.
m Guests | 1 of 10 days, 5 then: 0.5 a day. | How often, how much, look at the stock.

=== wx-breaks
i March 2020. All forecasts of the world were wrong.
w changepoint = the day of the cut | regime = how it runs in between
u After price changes, new laws, a move, or a new way of counting.
m Moving | Name a cut in your own steps or sleep. | Find, name, learn from afterwards.

=== wx-anom
i The highest value is quite normal. The odd one is quite small.
w residual = seen minus expected | robust = one odd value does not disturb it
u Watching servers, tills, meters, and sales.
m The party | Expected 30, spread 2, seen 41: odd? Yes, 5.5 spreads. | Expected first, then the distance.

=== wx-missing
i The table has 363 rows. The year has 365 days.
w impute = fill in | frequency = how often one measures
u Sensors, sales, health data, and logs.
m Diary | Sensor off for 3 hours: how fill? Straight line, with a mark. | Complete the days, ask why, mark.

=== wx-resample
i 1.4 million minutes. The question is about months.
w resample = to another step | flow = adds up, state = does not
u Reports per day, week or month from fine data.
m The film | Rain in mm per hour to the day: sum. | Flow: add. State: last or mean.

=== wx-tz
i Twice sales at 2:30 in October. None at 2:30 in March.
w UTC = the common clock | DST = summer time
u Meetings, flights, logs from several countries, and shops.
m Aunt | March: how many hours has that day? 23. | Store UTC, show local, group by the shop.

=== wx-horizon
i Tomorrow is easy. In 30 days? You need tomorrow's answer for the day after.
w horizon = how far ahead | recursive = with its own guesses
u Planning over weeks, energy, and weather.
m Whispering | 14 days ahead direct: how many models? 14, or one with 14 outputs. | Test at the distance you use.

=== wx-lognorm
i 2010: plus minus 5. 2026: plus minus 500. The same percent.
w transform = calculate in another scale | back = return to dollars
u Sales, prices, number of visitors, and everything that grows in percent.
m The map | log of 100 times log? No: log(a x b) = log a + log b. | Percent world: log in, exp back, correct.

=== wx-fourier
i Day, week and year at once. ARIMA gives up. Waves do not.
w pair = one sine and one cosine | frequency = how often per year
u Yearly rhythms in daily data, and rhythms that do not fit a whole number.
m The tune | 3 pairs: how many columns? 6. | Few waves, tested later.

=== wx-prophet
i The table needs two columns: ds and y. That is all.
w additive = parts are added | component = one of the parts
u Daily data over several years, and talks with people who are no experts.
m Bricks | What do you always compare it with? As last week. | Quick, readable, then test.

=== wx-nnts
i "Attention for time series!" 60 numbers want to be forecast.
w patch = piece of the line | interpretable = one sees why
u Choosing a method for a real project.
m Racing car | When yes? 10,000 lines, 3 years by the hour. | Many data, and compared with a simple one.

=== wx-linear
i 40 million weights against 2,304. And the small one is ahead.
w baseline = the score to beat | window = how far one looks back
u As a fixed opponent in every comparison of forecasting networks.
m Calculator | 96 in, 24 out: 2,304 weights. | One matrix first.

=== wx-foundation
i No training, one line of code, and a forecast. Is it any good?
w zero-shot = without own training | foundation = a base for many tasks
u Many short lines, little time, and as a strong opponent for your own model.
m Musician | Which three do you compare? Ready, smoothing, last week. | Own data, new data, simple one beside it.

=== wx-mamba
i 50,000 values from a heart sensor. Everybody with everybody is 2.5 billion pairs.
w state = the small memory | selective = decides what to keep
u Very long lines: sound, sensors over months, genes, long texts.
m Notes | 0.99 kept per step, after 100 steps: 37 percent. | Keep a part, take a part, go on.

=== wx-kalman
i GPS says: you are in the river. You know: I am on the bridge.
w gain = how much one believes the sensor | state = where we really are
u Position on the phone, drones, rockets, and smoothing a pulse.
m Window | Both equally sure, 10 and 14: 12. | Guess, measure, mix.

=== wx-dtw
i Side by side they are quite different. One is only slower.
w warp = stretch the time | align = lay on each other
u Movements, spoken words, heartbeats, and finding similar patterns in sensors.
m Dance | What does the normal distance need? Equal length. | Stretch, compare, with a limit.

=== wx-clusterts
i 10,000 products. How many kinds of year are there really?
w shape = the course without the size | z = minus mean, by spread
u Shops with many products, power meters, and sensors.
m Songs | Umbrellas and boots: same group? Probably. | Same scale, then shapes.

=== wx-causalimpact
i After the advert sales rose by 12. In the town without an advert by 9.
w counterfactual = the world without it | control = place without the change
u Advertising, new prices, new laws, whenever one cannot draw lots.
m Twin | Ours +12, the others +9: about 3. | What would have been, then the gap.

=== wx-granger
i When the birds fly low, it rains soon. Do the birds make the rain?
w lead = run ahead | cause = makes it happen
u Early signs in economy, health and the running of machines.
m Weather cock | Largest value at shift 2: A is 2 days ahead. | Ahead is useful, but no cause.

=== wx-volatility
i Weeks of nothing. Then five days in which everybody shouts.
w volatility = strength of the swings | cluster = comes in groups
u Risk, energy prices, and the right width of an interval.
m Earthquake | Yesterday wild: today the fan is wider. | Direction no, size a little.

=== wx-monitorfc
i "It used to be better." How much, since when? Nobody knows.
w retrain = teach anew | drift = the world changes
u Forecasts that run every day for years.
m Milk | Always 5 too high for a month: what now? Take off 5, then look for the reason. | Save, compare, alarm.

=== wx-judgment
i The model says 1,040. The meeting decides on 1,200.
w judgment = by experience | value added = does this step help?
u Sales planning, budgets, and every meeting about a forecast.
m Soup | Which step of yours has never been measured? | Reason, note, compare.

=== wx-ensemble
i Three models, three answers. Which one? All.
w combine = join | different = make other mistakes
u Forecasts at work, and competitions, where nearly every winner mixes several.
m The way | 100, 110, 90: 100. | Different ones, plain mean.

=== wx-energycase
i 19:58. All the ovens go on. Somebody must have known it yesterday.
w load = how much is needed at once | V = falls and rises
u Energy, and as an example of how much a well-built column can do.
m The cook | At 30 degrees: distance 12. | Clock, calendar, weather, last week.

=== wx-checklist
i "Can you forecast that?" For whom, how far, how exact?
w horizon = how far ahead | decision = what is done with it
u Before each hand-over, and as a structure for a project report.
m Journey | Your next one: how far ahead? By the time one needs to act. | Purpose, drawing, simple one, test, fan.

=== wx-inventory
i The forecast is good. The shelf is empty. Why?
w lead time = days until delivery | safety stock = the cushion
u Shops, spare parts, pharmacies, and the pantry at home.
m The tank | 10 a day, 4 days, cushion 13: order at 53. | Need until delivery plus cushion.
`);
