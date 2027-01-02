// The challenge plan, shared by the map and the guide. One row per challenge, in plan order:
// [anchor, name, session (0 = spare), requirement, how-to, picture in guide/img, pins]
// pins: [x, z, spot, picture?, animal id?]. No pins yet: leave [] and add rows like [1234,-5678,"Spot"] later.
// A spot that says "area" means somewhere around the pin. An animal id gives that pin its own tick.
const CHALLENGES=[
["nest-egg","Nest Egg",1,"Bank $1,500,000 in BuckMe checking.","Deposit at any ATM. The BuckMe app's ATM Finder routes to one.","nest-egg-1",[]],
["basketball-streak","Basketball Streak",1,"Make 10 basketball shots in a row in under 2 minutes.","Stand on the free throw area and keep the aim ring on the backboard square.","basketball-streak-1",[
 [3501,-16640,"Key Lento Public Park court"]]],
["wheelie","Wheelie",1,"Wheelie for 0.25 miles.","Dirt bike on the long straight by the beach. Hold R2, ease the left stick back until the front lifts, keep feathering.","wheelie-1",[
 [-8050,4370,"Gellhorn drag strip"]]],
["top-speed","Top Speed",1,"Hit 175 mph in a car, truck or on a motorcycle.","Upgraded Thrax, 404 East toward the skyline, left lane by the wall.","top-speed-1",[
 [700,-1090,"404 East, start of the run (area)"]]],
["carjacking","Carjacking",1,"Take 3 carjacked vehicles to a Pay 'n' Spray in a day without dying or being arrested.","Carjack, drive to this Pay 'n' Spray, repeat 3 times.","carjacking-1",[
 [9590,-945,"Pay 'n' Spray, Waxman Island","carjacking-2"]]],
["cop-weapon-theft","Cop Weapon Theft",1,"Steal a weapon from the trunk of 5 different police vehicles without dying or being arrested.","Four vehicles are lined up out front; the fifth pickup is across the side road by the 404 sign. Cop Car Theft can start here too.","cop-weapon-theft-2",[
 [-6300,5950,"Port Gellhorn police station","cop-weapon-theft-1"]]],
["cop-car-theft","Cop Car Theft",1,"Stay wanted for 5 minutes in a stolen police vehicle.","Take a patrol car at Port Gellhorn police station and loop the 404.","cop-car-theft-1",[]],
["cop-tow","Cop Tow",1,"Tow an occupied law enforcement vehicle for 1 mile without stopping.","Tow truck on the east edge of Port Gellhorn, hook a stopped police car, drive 404 East.","cop-tow-1",[]],
["skyscrapers","Skyscrapers",2,"Climb to the highest point of the 5 tallest skyscrapers in Vice-Dale County.","One helicopter flight in this order, three short climbs.","skyscrapers-1",[
 [9280,-4290,"1. Pegassi Residences: stand on the helipad"],
 [7290,-5185,"2. Blue glass tower: climb the mast","skyscrapers-2"],
 [8077,-3009,"3. Pike Financial: climb the south mast"],
 [8280,910,"4. White Bayside tower: ladder, then the top unit","skyscrapers-3"],
 [13391,4476,"5. Crimson Palms: stand on the helipad","skyscrapers-4"]]],
["oceanarium-jump","Oceanarium Jump",2,"Jump from 0.5 miles or more and parachute into the orca or dolphin tank without dying.","Hover a helicopter over the big middle tank at 2,700 ft or more, jump, circle down.","oceanarium-jump-3",[
 [9485,-5855,"Vice City Oceanarium, middle tank"]]],
["drawbridge-jump","Drawbridge Jump",2,"Jump a vehicle more than 100 feet over a drawbridge 3 times without exiting it.","Raise the bridge to about 45 degrees from the control tower, then jump it three times.","drawbridge-jump-1",[
 [5550,-13130,"Peregrine Bay drawbridge"]]],
["tequesta-swim","Tequesta Swim",3,"Swim from Tequesta Retreat to Starfish Island in under 15 minutes.","North past Port Vice City, east along the channel, under the bridge, then to Starfish. Keep swimming for Pro Swimmer.","tequesta-swim-1",[
 [8650,-3750,"Start: north shore of Tequesta Retreat"],
 [10850,-905,"Finish: Starfish Island shore","tequesta-swim-2"]]],
["pro-swimmer","Pro Swimmer",3,"Swim 3 miles in a day.","After Tequesta Swim, keep swimming.","pro-swimmer-1",[]],
["balanced-workout","Balanced Workout",3,"Complete a workout on each type of gym equipment in a day.","Penthouse gym first (12 exercises), then Ajax Gym for the other 7. Play as Lucia.","balanced-workout-2",[
 [9280,-4290,"Pegassi Residences penthouse gym"],
 [12750,2680,"Ajax Gym, Washington Beach","balanced-workout-1"]]],
["waning-sands-run","Waning Sands Run",3,"Get from the gate of The Tip pier to Waning Sands on foot in under 13 minutes without taking damage.","Start at the pier gate, run north on the pavement, never stop, cross the drawbridge past halfway.","waning-sands-run-3",[
 [14560,-3780,"Start: The Tip pier gate","waning-sands-run-1"]]],
["southwind-cycle","Southwind Cycle",4,"Ride a bicycle from Williams Guest House in Grayson to Chicky's Tiki Bar in Southwind in under 22 minutes without falling off.","Get the road bike, start in front of the guest house, follow the GPS down the highway. Keep riding for Pro Cyclist.","southwind-cycle-3",[
 [-4740,15380,"Start: Williams Guest House"]]],
["pro-cyclist","Pro Cyclist",4,"Cycle 15 miles in a day.","Keep riding after Southwind Cycle.","pro-cyclist-1",[]],
["triple-bank","Triple Bank",4,"Bank the cue ball off 3 rails before potting a shot.","Southwind table under the white stilted house. Deal with the locals first.","triple-bank-2",[
 [-6495,-17900,"Southwind pool table","triple-bank-1"]]],
["pool-streak","Pool Streak",4,"Win a game of pool at 3 different locations in a day without losing or quitting.","Beat one game at each of the three tables below, in one day.","pool-streak-4",[
 [-975,580,"1. Kowaachobee Cafe & Bar, west side","pool-streak-1"],
 [2255,245,"2. Zotico's, east side","pool-streak-2"],
 [4200,7720,"3. The Thirsty Wolf (area)","pool-streak-3"]]],
["stealth-sniping","Stealth Sniping",5,"Kill 7 unalerted enemies with a scoped sniper rifle without dying or being arrested.","From outside the gate, then through the woods on the left. Move after every shot.","stealth-sniping-2",[
 [550,-13030,"Sunrise RV Park","stealth-sniping-1"]]],
["revolver-headshots","Revolver Headshots",5,"Kill 6 enemies with headshots using a revolver without reloading or switching weapons.","Warehouse with blue barrels under the bridge: three behind the wall, three at the door.","revolver-headshots-2",[
 [-7100,8980,"Blue-barrel warehouse, Port Gellhorn","revolver-headshots-1"]]],
["high-explosive","High Explosive",5,"Kill or injure 8 enemies with explosives in under 20 seconds without taking damage.","Grenade launcher from the entrance end of the container yard. Wear armor.","high-explosive-2",[
 [9620,-790,"Chatfield Storage, Waxman Island","high-explosive-1"]]],
["mugging-spree","Mugging Spree",5,"Steal $500 in cash from pedestrians in a day without dying or being arrested.","Choke the wrestler by the drinks stand with green umbrellas, then loot them.","mugging-spree-2",[
 [14050,-3130,"Park at the south tip of Vice Beach","mugging-spree-1"]]],
["pro-marksman","Pro Marksman",5,"Gold on Master in 3 different shooting range events in a row without failing or quitting.","Griffin range: Villa, Maze and Compound.","pro-marksman-2",[
 [3220,1660,"Griffin Shooting Range","pro-marksman-1"]]],
["hunting-spree","Hunting Spree",6,"Kill a boar, a rattlesnake and a panther in under 15 minutes without taking damage.","All three in the Butternut Road forest. Track the snake with Focus.","hunting-spree-2",[
 [-5000,7200,"Butternut Road forest (area)","hunting-spree-1"]]],
["legendary-hunter","Legendary Hunter",6,"Kill all 8 unique animals.","Eight animals, each with its own tick. Use Focus to follow the trail.","legendary-hunter-1",[
 [-2780,16650,"Unique Buck, coast north-east of Grayson (area)","legendary-hunter-2","buck"],
 [2000,-11180,"Unique Black Bear, wetland south of Hamlet (area)","legendary-hunter-3","bear"],
 [-9150,6800,"Unique Wild Boar, Wild Hog Point (area)","legendary-hunter-4","boar"],
 [-450,1750,"Unique Swamp Alligator, Buckskin Swamp (area)","legendary-hunter-5","alligator"],
 [-200,-13700,"Unique Crocodile, island south of Hamlet (area)","legendary-hunter-6","crocodile"],
 [-11790,-3146,"Unique Panther, Belpoint Island (area). It attacks","legendary-hunter-7","panther"],
 [5394,7426,"Unique Coyote, north of Belville (area)","legendary-hunter-8","coyote"],
 [-2617,5014,"Unique White Fox, Emerald Springs (area)","legendary-hunter-9","fox"]]],
["angler","Angler",6,"Catch 4 different species of fish in under 6 minutes.","Candy Cane Lure, boat to the middle of Lake Leonida, cast at the pale patches.","angler-1",[
 [4200,9900,"Lake Leonida, by boat (area)"]]],
["catch-of-the-day","Catch of the Day",6,"Catch 3 fish using each type of lure in a day.","Salt water off Key Lento, then fresh water on Lake Leonida, 3 fish per lure.","catch-of-the-day-1",[
 [4200,-17300,"Salt water off Key Lento, by boat (area)"],
 [3600,9100,"Fresh water, Lake Leonida (area)","catch-of-the-day-3"]]],
["golf-pro","Golf Pro",7,"Play 18 holes at both King Gator and Frontier in a day, finishing each at par or better.","Play King Gator first, then Frontier.","golf-pro-2",[
 [-370,-45,"King Gator Adventure Golf","golf-pro-2"],
 [8590,7530,"Frontier Adventure Golf","golf-pro-3"]]],
["golf-rookie","Golf Rookie",7,"Play 18 holes at King Gator or Frontier in under 30 minutes, finishing 3 under par or better.","Either course counts. Frontier is the pick: go solo and play for birdie on the par 3s.","golf-rookie-2",[
 [8590,7530,"Frontier Adventure Golf","golf-rookie-2"],
 [-370,-45,"King Gator Adventure Golf","golf-rookie-4"]]],
["rail-tour","Rail Tour",7,"Take a 1 mile train ride in each of the 5 counties in a day without skipping.","Board, sit and stay on for a full loop. Do not skip the journey.","rail-tour-2",[
 [-1610,-6640,"Board at SND Data Center station","rail-tour-1"]]],
["basketball-pro","Basketball Pro",7,"Score a basketball shot at all 100 hoops in Leonida.","Use the hoop pins: turn on Hoops in Filters.","basketball-pro-6",[]],
["road-trip","Road Trip",8,"Drive to every city and town in a day without leaving the vehicle except to refuel.","In number order, Southwind last. Entering the area is enough.","road-trip-1",[
 [6200,14250,"1. Millport"],[-600,19150,"2. Bonanza"],[-4600,15150,"3. Grayson"],[-6800,8000,"4. Port Gellhorn"],[2300,7800,"5. Ambrosia"],
 [6200,5450,"6. Belville"],[9000,8700,"7. Waning Sands"],[13500,700,"8. Vice Beach"],[7900,-1500,"9. Vice City"],[-7900,-1250,"10. Capri"],
 [-2400,-9800,"11. Watson Bay"],[2500,-9900,"12. Hamlet"],[3300,-16150,"13. Key Lento"],[-6650,-18100,"14. Southwind"]]],
["train-jump","Train Jump",0,"Jump a motorcycle 75 feet or more and land on a moving train twice in 20 minutes.","Ride off the ledge above the tunnel, facing east, when the locomotive is almost under you.","train-jump-3",[
 [-3990,11420,"Manifest Canyon ledge","train-jump-1"]]],
["train-landing","Train Landing",0,"Touch down a plane on a moving train without destroying it.","","",[]],
["rally-winner","Rally Winner",0,"3 first places in a row in one day at Thrillbilly Mud Club, Gellhorn International Raceway and Boone Speedway.","","",[]],
["stick-up-spree","Stick Up Spree",0,"Rob 2 stores in all 5 counties in under 20 minutes without dying or being arrested.","","",[]]
];
// Tick keys in the shared list. A challenge with animal ids is done when all of them are ticked.
const chKeys=c=>{const a=c[6].filter(p=>p[4]).map(p=>"C|"+c[0]+"|"+p[4]);return a.length?a:["C|"+c[0]]};
