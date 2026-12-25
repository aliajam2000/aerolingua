const units=[
['در فرودگاه','At the airport','tower'],
['مسافران و خدمه','On board','case'],
['اجزای هواپیما','Aircraft parts','plane'],
['داخل کابین خلبان','Flight deck','dial'],
['حرکت و کنترل','Flight controls','compass'],
['اصول پرواز','Flight principles','wind'],
['مراحل پرواز','Flight phases','take'],
['آب‌وهوا','Weather','cloud'],
['گزارش آسیب','Damage reports','tool'],
['شرایط اضطراری','Emergencies','alert']]
const words=`Apron|محوطه توقف و خدمات هواپیما|The jet is parked on the ~.|102
Hangar|آشیانه هواپیما|The mechanic works inside the ~.|103
Runway|باند نشست و برخاست|The plane landed on the wet ~.|82
Taxiway|مسیر خزش هواپیما|A blue light marks the edge of the ~.|O82
Helipad|محل نشست و برخاست بالگرد|A helicopter landed on the hospital ~.|18
Passenger stairs|پلکان مسافران|The passengers walked down the ~.|5
Crew|خدمه|The cabin ~ welcomed us.|16
Board|سوار شدن|Before departure, passengers can ~ the plane at Gate 2.|109
Disembark|پیاده شدن|After landing, passengers began to ~ and enter the terminal.|109
Aisle|راهروی بین صندلی‌ها|A cart blocked the ~.|79
Overhead locker|محفظه بار بالای صندلی|My bag is in the ~.|65
Life jacket|جلیقه نجات|There is a yellow ~ under the seat.|64
Wing|بال|Ice formed along the leading edge of the left ~ next to the aileron.|O3
Fuselage|بدنه اصلی هواپیما|The windows run along the ~.|O3
Engine|موتور|The right ~ is running and producing thrust.|17
Propeller|ملخ|The ~ has three blades.|183
Landing gear|ارابه فرود|The ~ is still down.|147
Windshield|شیشه جلوی کابین|Rain covered the ~.|71
Cockpit|کابین خلبان|Two pilots are sitting in the ~.|32
Compass|قطب‌نما|The magnetic ~ points north.|31
Altimeter|ارتفاع‌سنج|The ~ reads three thousand feet.|192
Attitude indicator|نشان‌دهنده وضعیت هواپیما نسبت به افق|The ~ shows an artificial horizon.|42
Heading indicator|نشان‌دهنده سمت دماغه|The ~ shows a heading of 090 degrees.|43
Vertical speed indicator|نشان‌دهنده نرخ اوج‌گیری یا نزول|The ~ shows a climb of 500 feet per minute.|45
Pitch|چرخش دماغه به بالا یا پایین|The pilot adjusted the ~ to raise the nose.|92
Roll|غلتش حول محور طولی|The wings tilt during a ~.|93
Yaw|چرخش دماغه به چپ یا راست|The nose swung sideways in a sudden ~.|94
Rudder|سکان عمودی متحرک|The ~ controls yaw.|94
Elevator|سکان افقی متحرک|The ~ controls pitch.|O96
Aileron|شهپر|The left ~ moved up as the right one moved down to roll the plane.|O10
Lift|نیروی برا|The wing generates ~.|O72
Weight|نیروی وزن|The aircraft’s ~ acts vertically downward.|O4
Thrust|نیروی رانش|The engines produce forward ~.|O5
Drag|نیروی پسا|Extending the landing gear increases ~.|O5
Angle of attack|زاویه حمله|The angle between the chord line and the relative airflow is the ~.|O53
Stall|واماندگی آیرودینامیکی|Exceeding the critical angle of attack can cause a ~.|O145
Take-off roll|حرکت شتاب‌دار روی باند برای برخاست|The aircraft accelerated along the runway during its ~.|24
Climb|اوج‌گیری|We began our ~ from 3,000 to 6,000 feet.|O368
Level off|وارد پرواز در ارتفاع ثابت شدن|We watched the aircraft ~ after its climb.|180
Descent|کاهش ارتفاع|With the engines still providing thrust, the aircraft began its ~ toward a lower altitude.|O370
Glide|پرواز سُرشی بدون رانش|The aircraft continued in a steady ~ with the engine off.|O371
Landing roll|حرکت روی باند پس از تماس با زمین|The aircraft slowed on the runway during its ~ after touchdown.|24
Dense fog|مه غلیظ|The tower disappeared in ~.|170
Crosswind|باد جانبی|A steady ~ blew at right angles to the runway.|167
Gust|تندباد لحظه‌ای|A brief, sudden increase in wind speed is called a ~.|O11
Turbulence|تلاطم هوا|We felt bumps during the ~.|O90
Lightning|آذرخش|A flash of ~ lit up the clouds.|162
Hail|تگرگ|Small balls of ice fell as ~.|188
Bird strike|برخورد پرنده با هواپیما|Feathers on the nose suggested a ~.|112
Fuel leak|نشتی سوخت|Fuel dripping from the tank revealed a ~.|122
Cracked windshield|شیشه جلوی ترک‌خورده|A thin line across the glass revealed a ~.|71
Dented fuselage|بدنه فرورفته|The impact left a ~ with a shallow depression.|72
Burst tyre|لاستیک ترکیده|The crew heard a bang and reported a ~.|154
Debris|خرده‌ها و قطعات پراکنده|Workers collected pieces of metal and other ~.|140
Engine fire|آتش‌سوزی موتور|Flames from the engine indicated an ~.|124
Fire engine|خودروی آتش‌نشانی|A red ~ drove toward the aircraft.|125
Fire extinguisher|کپسول آتش‌نشانی|A portable ~ was mounted on the wall.|127
Escape slide|سرسره خروج اضطراری|An inflatable ~ extended from the door.|133
Evacuate|تخلیه کردن|The crew helped passengers ~ the aircraft.|134
Decompression|افت فشار کابین|The sudden loss of cabin pressure was described as rapid ~.|135`.split('\n').map((line,i)=>{let [en,fa,ex,p]=line.split('|');return {id:i,u:Math.floor(i/6),en,fa,ex:ex.replace('~',en.toLowerCase()),src:p.startsWith('O')?'Oxford POF · '+p.slice(1):'LPR · '+p}})

const examples=`Two jets are on the apron.
The hangar doors are open.
Runway 12 is closed.
We took a taxiway to the runway.
The helipad is on the roof.
A truck moved the passenger stairs.
The crew checked the cabin.
We board at noon.
Please disembark through the front door.
Keep the aisle clear.
The overhead locker is full.
My life jacket is under my seat.
Look out over the wing.
The fuselage is painted white.
The engine is quiet.
The propeller began to spin.
We saw the landing gear extend.
The pilot cleaned the windshield.
The cockpit door is closed.
The compass is near the window.
The pilot checked the altimeter.
I can see the horizon on the attitude indicator.
The heading indicator shows our heading.
Check the vertical speed indicator.
The pitch changed slightly.
The roll ended with the wings level.
The pilot noticed a small yaw to the left.
The rudder is on the tail.
The elevator moves up and down.
Each wing has an aileron.
The wings produce lift.
Fuel adds weight.
The pilot increased thrust.
Drag slows the aircraft down.
The angle of attack increased.
The stall warning sounded.
The take-off roll began.
Our climb lasted five minutes.
We will level off soon.
The descent was smooth.
The glider began a long glide.
It was a short landing roll.
Dense fog covered the field.
A crosswind blew from the left.
A gust moved the small plane.
We flew through turbulence.
We saw lightning in the distance.
Hail hit the roof.
The pilot reported a bird strike.
A mechanic found a fuel leak.
They replaced the cracked windshield.
A dented fuselage needs inspection.
The wheel had a burst tyre.
Debris blocked the taxiway.
The crew reported an engine fire.
A fire engine arrived.
The fire extinguisher is red.
The escape slide opened.
Everyone had to evacuate.
The crew reported decompression.`.split('\n')
