// id|namn|typ|x|y|bredd|årmånad|ungefärlig|säsong|hur|info|karaktär|källa|beskrivning, äldst först.
// typ: r = exklusiv, n = exklusiv där neonramen läggs till här, k = kristall. Utan x/y/bredd finns ramen redan i bilden.
const emotes=`89gKJsAD5HemFD5fr3Rs|King Thumbs Up|||||201806|1||Starter emote, everyone has it||King|Free gift or code|The King smiles from ear to ear and gives you two thumbs up.
Br5yM9pGyzqndWumzCwE|King Angry|||||201806|1||Starter emote, everyone has it||King|Free gift or code|The King turns red and grinds his teeth while steam shoots out of his ears.
K4ECXZEVa2dA2n44SBzA|King Cry|||||201806|1||Starter emote, everyone has it||King|Free gift or code|The King cries two streams of bright blue tears.
V1hVp3a9bwnMZurTHjNH|King Laugh|||||201806|1||Starter emote, everyone has it||King|Free gift or code|The King laughs right in your face with his mouth wide open.
6LjcuLGDdwWXRC5qb1AA|Goblin Eye Twitch|||||201806|1||Emotes section of the Shop (250 Gems)||Goblin|Shop|A Goblin's eye starts to twitch from stress.
vMJjjASFE9pR5fXPVrxV|Goblin Love|||||201806|1||Emotes section of the Shop (250 Gems)||Goblin|Shop|A Goblin closes his eyes and blows you a kiss with a red heart.
fLHy5VqrutZxXybsoDt9|Goblin Flex|||||201806|1||Emotes section of the Shop (250 Gems)||Goblin|Shop|A Goblin's arm flexes its bicep.
LCvFX2b2fXPnUVYrtTd8|Goblin Laugh|||||201806|1||Emotes section of the Shop (250 Gems)||Goblin|Shop|A Goblin laughs at you with his mouth wide open.
XimRZhyyCAbFUBHmAFuN|Goblin Nail Biter|||||201806|1||Emotes section of the Shop (250 Gems)||Goblin|Shop|A nervous Goblin bites his nails and shows all his teeth.
fYuZk5iyc514uTEB6G9a|Goblin Masterplan|||||201806|1||Emotes section of the Shop (250 Gems)||Goblin|Shop|A Goblin folds his hands and grins while he thinks up a plan.
QrUjF9WSZQmQ7go7oF6C|Goblin This Is Fine|||||201806|1||Emotes section of the Shop (250 Gems)|Based on the "This is fine" meme, with a Goblin as the dog.|Goblin|Shop|A Goblin stays calm and says nothing while flames rise around him.
DtptBi97xEduGDeUakvY|Goblin Peace|||||201806|1||Emotes section of the Shop (250 Gems)||Goblin|Shop|A Goblin's hand makes a peace sign.
YGAGgGVS72hrufU2QMH3|Goblin Thumbs Up|||||201806|1||Emotes section of the Shop (250 Gems)||Goblin|Shop|A crowned Goblin grins and gives you two thumbs up.
DH5LncprmEuwHhncLyD6|Goblin Confused|||||201806|1||Emotes section of the Shop (250 Gems)||Goblin|Shop|A Goblin raises an eyebrow and doesn't understand what just happened.
7guRaov7yoav7dCaRmZT|Goblin Deal With It|||||201806|1||Emotes section of the Shop (250 Gems)|The sunglasses come from the "Deal with it" meme.|Goblin|Shop|A Goblin gives you a cool smile as pixel sunglasses drop onto his face.
5mUuar3e2827qZUrdF5z|Goblin Forfeit|||||201806|1||Emotes section of the Shop (250 Gems)||Goblin|Shop|A Goblin's hand waves a white flag to give up.
Yv3Ekdxee77ChREA7KzA|Goblin Tongue|||||201806|1||Emotes section of the Shop (250 Gems)||Goblin|Shop|A Goblin in a blue headband sticks out his tongue at you.
DWTMmpebW4GphDsgKwQd|Goblin Dagger|||||201806|1||Emotes section of the Shop (250 Gems)||Goblin|Shop|A Goblin's hand holds up a dagger.
ii2Vi7aghnFx1gtuEC4j|Goblin Ohno|||||201806|1||Emotes section of the Shop (250 Gems)||Goblin|Shop|A Goblin covers his eyes because he can't bear to look.
hoWdjbsvp2Hnc6LyP9Ft|Goblin Excited|||||201806|1||Emotes section of the Shop (250 Gems)||Goblin|Shop|A Goblin with huge shiny eyes can barely wait.
qkYJdkcoSejp5BYk8VC9|Princess Thumbs Up|||||201806|1||Emotes section of the Shop (250 Gems)||Princess|Shop|The Princess smiles and gives you two thumbs up.
S3NDf4jHDJP6NG8p6LRx|Princess Whistle|||||201806|1||Emotes section of the Shop (250 Gems)||Princess|Shop|The Princess whistles innocently and looks away.
8VsgfvyRwbZX4h34itS5|Princess Heart|||||201806|1||Emotes section of the Shop (250 Gems)||Princess|Shop|The Princess blows you a kiss with a big red heart.
5Er3ZfkGGNaD6KkGW2gv|Princess Angry|||||201806|1||Emotes section of the Shop (250 Gems)||Princess|Shop|The Princess turns bright red and grits her teeth.
rUf8bigMpghkb7oFQVnK|Giant Eat|||||201806|1||Emotes section of the Shop (250 Gems)||Giant|Shop|The Giant takes a big bite of a chicken leg.
YawSUtBMhKCVA7GtqJYo|Giant Thumbs Up|||||201806|1||Emotes section of the Shop (250 Gems)||Giant|Shop|The Giant smiles with his eyes closed and gives you two thumbs up.
MXm7Ay4hhQbzcv9byGTW|Giant Fight|||||201806|1||Emotes section of the Shop (250 Gems)||Giant|Shop|The Giant folds his arms and stares angrily with a throbbing vein on his head.
WGN6c8nXjADi9xqLU3Rd|Giant Fist|||||201806|1||Emotes section of the Shop (250 Gems)||Giant|Shop|The Giant's fist punches right through the stone.
pjHeAZpff8LLUUgtfQJw|Princess Peace|||||201806|1||Emotes section of the Shop (250 Gems)||Princess|Shop|The Princess grins and flashes a peace sign.
h52xconxU4t2gpTrtfTE|Princess Grin|||||201806|1||Emotes section of the Shop (250 Gems)||Princess|Shop|The Princess grins a little too hard and gives you a thumbs up.
rW2TfaQJWFnCxe69QFUN|Princess Yarn|||||201806|1||Emotes section of the Shop (250 Gems)||Princess|Shop|The Princess yawns and covers her mouth with her hand.
QQszzWXXvsFWmmjciFZC|Archer Bow|||||201812|1||Emotes section of the Shop (250 Gems)||Archer|Shop|The Archer's wooden bow stands alone with three arrows ready.
DSDySyC94HjwXRDbyYc3|Hog Scream|||||201812|1||Emotes section of the Shop (250 Gems)||Hog Rider|Shop|Hog Rider screams his famous battle cry with his mouth wide open.
DUSvvDKfNAVjXpNLUoSr|Hog Rider Thinking|||||201812|1||Emotes section of the Shop (250 Gems)||Hog Rider|Shop|Hog Rider holds his chin with a question mark over his head.
mshDejv5DmxSwsojc2uE|Hog Rider Love|||||201812|1||Emotes section of the Shop (250 Gems)||Hog Rider|Shop|Hog Rider closes his eyes and hopes for a kiss, with a red heart next to him.
tNsGhjYpzuSmJDj8L5hp|Hog Rider Hammer|||||201812|1||Emotes section of the Shop (250 Gems)||Hog Rider|Shop|Hog Rider's hammer swings down, and you don't even see him.
29grx3JowJZe5GNnNcyj|Hogs Scream|||||201812|1||Emotes section of the Shop (250 Gems)||Royal Hogs|Shop|A Royal Hog holds its cheeks and screams in panic.
pCFdWo81B1nb7GVWFYQg|Royal Hogs Helmet|||||201812|1||Emotes section of the Shop (250 Gems)||Royal Hogs|Shop|A Royal Hog wears a knight's helmet and looks ready for battle.
Shy9ohDQLbUSrRAw3saN|Royal Hog Tongue|||||201812|1||Emotes section of the Shop (250 Gems)||Royal Hogs|Shop|A crowned Royal Hog sticks out its tongue and laughs.
VgqVNUeVmtmNSwwGtvRo|Royal Hog Yawn|||||201812|1||Emotes section of the Shop (250 Gems)||Royal Hogs|Shop|A sleepy Royal Hog yawns with a bubble at its snout.
opqR6HohYfwNWTdm9uzx|Barbarian Scream|||||201812|1||Emotes section of the Shop (250 Gems)||Barbarian|Shop|A Barbarian grabs his moustache and screams in panic.
rvV6Tv29GKb8gRGyW785|Barbarian Laugh|||||201812|1||Emotes section of the Shop (250 Gems)||Barbarian|Shop|A crowned Barbarian folds his arms and laughs out loud.
HsH2oqADJKyUkJ88waKp|Barbarian Nose|||||201812|1||Emotes section of the Shop (250 Gems)||Barbarian|Shop|A Barbarian picks his nose without any shame.
NB723ZKs5R2SfEaYMu9Z|Barbarian Sword|||||201812|1||Emotes section of the Shop (250 Gems)||Barbarian|Shop|A Barbarian's hand holds up his sword.
CexxAanZRK2acVGEycDU|Skeleton Crown|||||201812|1||Emotes section of the Shop (250 Gems)||Skeleton|Shop|A crowned skeleton rests its face in its hands and looks amazed.
sJWC1tUSteBnSYah3y9L|Skeleton Idea|||||201812|1||Emotes section of the Shop (250 Gems)||Skeleton|Shop|A skeleton lifts a finger as a light bulb goes on above its head.
WA7usYw1TJBoj6YKgoqU|Skeleton Cry|||||201812|1||Emotes section of the Shop (250 Gems)||Skeleton|Shop|A skeleton weeps with tears pouring from its empty eyes.
YgDYtbZDM2VHSr24sT2W|Skeleton Heart Eyes|||||201812|1||Emotes section of the Shop (250 Gems)||Skeleton|Shop|A skeleton has fallen in love and has red hearts for eyes.
i8UWSYqHC5VLE27gnZrC|Wizard Flame On|||||201812|1||Emotes section of the Shop (250 Gems)||Wizard|Shop|The Wizard lights a small flame on his fingertip and keeps a straight face.
e2RGUactkoFTNWhQEpUc|Wizard Flame|||||201812|1||Emotes section of the Shop (250 Gems)||Wizard|Shop|A Wizard stands in the dark with only his outline showing, before he lights his flame.
vob7kUT4NCKK7nkcBYf8|Wizard Confused|||||201812|1||Emotes section of the Shop (250 Gems)||Wizard|Shop|The Wizard shrugs with both hands out and has no idea.
dc96wy6W5y25gcZksTnn|Wizard Dab|||||201812|1||Emotes section of the Shop (250 Gems)||Wizard|Shop|The Wizard hides his face in his arm and dabs.
mv4QFK63t4K87oeHL7JV|Electro Wizard King|||||201812|1||Emotes section of the Shop (250 Gems)||Electro Wizard|Shop|The Electro Wizard folds his arms and laughs with a glowing crown of lightning above his head.
HGNtQPjJ5PxgRwuuGPfL|Electro Wizard Thumbs Up|||||201812|1||Emotes section of the Shop (250 Gems)||Electro Wizard|Shop|The Electro Wizard grins and gives you two thumbs up.
uSavxpKFmtwtn4csphmX|Electro Wizard Idea|||||201812|1||Emotes section of the Shop (250 Gems)||Electro Wizard|Shop|The Electro Wizard gets a bright idea and a light bulb goes on.
TUs88TcehbnEgH7TJkfd|Electro Wizard Fried|||||201812|1||Emotes section of the Shop (250 Gems)||Electro Wizard|Shop|The Electro Wizard gets zapped so hard that you see his skeleton.
BqPrvNEuYhPfAvwNNqJB|Goblin CRL|||||201812|1||Emotes section of the Shop (250 Gems)|A Goblin cheering for the Clash Royale League esport.|Goblin|Shop|A Goblin waves a big foam finger that says CRL #1.
ExaYfCdWdbrUoL2gErii|Bandit Scream|||||201812|1||Emotes section of the Shop (250 Gems)||Bandit|Shop|The Bandit grabs her cheeks and screams, like Munch's painting The Scream.
xnAUCh9GZvtCgdRXsj2e|Knight Hurray|||||201812|1||Emotes section of the Shop (250 Gems)||Knight|Shop|The Knight throws up his arms and cheers with his mouth wide open.
cR3RmJXVXeQ8fRs8figz|Musketeer Hype|||||201812|1||Emotes section of the Shop (250 Gems)||Musketeer|Shop|The Musketeer has red and blue paint on her cheeks and cheers like a true fan.
E95312tdvfkNPvtYU8EQ|Baby Dragon Tongue|||||201812|1||Emotes section of the Shop (250 Gems)||Baby Dragon|Shop|The Baby Dragon lets its tongue hang out and smiles.
FgGpjEhHddPQEGUjWtqq|Bomber Fuse|||||201812|1||Emotes section of the Shop (250 Gems)||Bomber|Shop|The Bomber looks closely at the burning fuse on his bomb.
FzmHsB3nZhGAofa2yHfR|Minions Excited|||||201812|1||Emotes section of the Shop (250 Gems)||Minions|Shop|A Minion smiles with spinning, hypnotised eyes.
CuhAKJ1t7gvJxWJUm29p|Inferno Tower Blink|||||201812|1||Emotes section of the Shop (250 Gems)|The eye is a nod to the Eye of Sauron from The Lord of the Rings.|Inferno Tower|Shop|The Inferno Tower's fiery eye blinks at you.
iNjQh3LwoYheWwHmJXaA|Mini P.E.K.K.A Pancakes|||||201812|1||Emotes section of the Shop (250 Gems)||Mini P.E.K.K.A|Shop|The Mini P.E.K.K.A carries a huge plate of pancakes over its head.
GCEfDjeZGY5J4GNTbV2K|Prince Mustache|||||201812|1||Emotes section of the Shop (250 Gems)||Prince|Shop|The Prince grins and twirls the end of his moustache.
zCSxKTcBdRjxe99ZySG1|Dark Prince Arrow|||||201812|1||Emotes section of the Shop (250 Gems)||Dark Prince|Shop|The Dark Prince looks up at the arrow that has hit his helmet.
FqWzrXiGSDwKPYLUBpU5|Valkyrie Thinking|||||201812|1||Emotes section of the Shop (250 Gems)||Valkyrie|Shop|The Valkyrie looks up and wonders about something.
ikdrocVQ7G2iyFBpfd2u|Royal Ghost Diamond|r||||201812|1||Legendary Trophies from the old leagues|One of the most sought-after old emotes.|Royal Ghost|Challenge or tournament|The Royal Ghost drools over a huge green gem.
4UyiSjTvbEe1yhDRtGm1|Goblin Trophy|r||||201812|1||Limited-time event or offer||Goblin|Limited offer or event|A crowned Goblin hugs a golden trophy and gives it a kiss.
cBXE2aCr5JUKVaGYP8s6|Ice Spirit Christmas|r||||201812|0||Christmas gift to all players||Ice Spirit|Free gift or code|The Ice Spirit laughs in a Santa hat and icy sunglasses.
9LQonXMq1wjWBocm67c6|Ice Wizard Christmas|r||||201812|0||Christmas gift to all players||Ice Wizard|Free gift or code|The Ice Wizard wears a Santa hat and looks amazed with his hands on his cheeks.
B9AbejUmv1H5u6V6mbQW|Ram Grass|r||||201812|1||Limited-time event or offer||Ram Rider|Limited offer or event|The Ram chews on some grass and looks at you as if you are wasting its time.
s5VqnH2CifAecrjFL1xN|Ram Rider Weight|||||201812|1||Emotes section of the Shop (250 Gems)||Ram Rider|Shop|The Ram Rider screams as she lifts a heavy barbell over her head.
Km9FTHr4FYczsst2JBoo|Royal Hog Lunar New Year|||||201812|1||Emotes section of the Shop (250 Gems)||Royal Hogs|Shop|A Royal Hog dances in a red lion costume for Lunar New Year.
MbHm6AYkKW5kSrp2tE3g|Royal Hog Gold|r||||201812|1||Limited-time event or offer||Royal Hogs|Limited offer or event|A Royal Hog is amazed as gold coins rain down around it.
ysHyknqqAsT5KCptEHZj|Royal Hog Firework|||||201812|1||Emotes section of the Shop (250 Gems)||Royal Hogs|Shop|A Royal Hog in a red outfit gets ready to fire a rocket for Lunar New Year.
swf9peN1NgH3yEUbhtce|Royal Hog Knitting|||||201812|1||Emotes section of the Shop (250 Gems)||Royal Hogs|Shop|A Royal Hog in a black and red outfit laughs with long, thin sticks at its sides.
jF638iHmbiKQE3MtvUut|Mini P.E.K.K.A Dance|||||201812|1||Emotes section of the Shop (250 Gems)||Mini P.E.K.K.A|Shop|The Mini P.E.K.K.A does a stiff little dance with swinging arms.
zx4mzxWQFj3C27BoeR7s|Mini P.E.K.K.A Pancake Sword|||||201812|1||Emotes section of the Shop (250 Gems)||Mini P.E.K.K.A|Shop|The Mini P.E.K.K.A's sword with a pancake hanging over the blade.
xee1hZkSnCssB8zinRXr|Mini P.E.K.K.A Spatula|||||201812|1||Emotes section of the Shop (250 Gems)||Mini P.E.K.K.A|Shop|The Mini P.E.K.K.A holds a spatula with a pancake stuck on its head.
bbt8fdwMMFeof5b5gbUg|Mini P.E.K.K.A Furious|||||201812|1||Emotes section of the Shop (250 Gems)||Mini P.E.K.K.A|Shop|The Mini P.E.K.K.A's eye glows red and steam shoots out of its helmet.
wWhbecaJw7WtJFDbnKd6|Goblin Party|||||201812|0||Emotes section of the Shop (250 Gems)|Celebrated Clash Royale's 3rd birthday.|Goblin|Shop|A Goblin in a party hat blows a party horn and waves.
F1byYZKwJQ8MnhZoHi1b|Giant Cake|||||201812|1||Emotes section of the Shop (250 Gems)||Giant|Shop|The Giant is about to swallow a whole birthday cake with the candle still lit.
DqWNDkGtDb8d5WzJNRrQ|Rascal Cake|r||||201903|0||Limited-time event or offer|Celebrated Clash Royale's 3rd birthday.|Rascal|Limited offer or event|The Rascal Girl winks behind a big pink birthday cake.
FZDMeg3jCecYFUfD1WUo|Musketeer Blow|||||201903|1||Emotes section of the Shop (250 Gems)||Musketeer|Shop|The Musketeer blows the smoke off the barrel of her gun.
VVZXCTwffbLbZukZDm91|Ram Rider Angry|||||201903|1||Emotes section of the Shop (250 Gems)||Ram Rider|Shop|The Ram Rider grits her teeth in anger.
tP7fGSra82pz7riaFVJE|Princess Flex|||||201903|1||Emotes section of the Shop (250 Gems)|The raised arm and red scarf are a tribute to Rosie the Riveter.|Princess|Shop|The Princess wears a red headscarf and flexes her arm.
mqbZU6NamCZqGRPG7EK4|Goblin CRL 2019|r||||201903|0||20-win challenge|You needed 20 wins in the CRL 2019 challenge.|Goblin|Challenge or tournament|A Goblin painted half red and half blue smiles in a crown with both thumbs up.
Fu8sbtkSdyxhGD1jQmpr|Log Love|||||201904|0||Emotes section of the Shop (250 Gems)|Released around April Fools' Day 2019.|Log|Shop|The Log has fallen in love and small hearts pop up around it.
TnPpndzggx3zdHa7f8Na|Log Cry|||||201904|0||Emotes section of the Shop (250 Gems)|Released around April Fools' Day 2019.|Log|Shop|The Log cries two rivers of tears.
Dc4odJmJ2CrTCytddGwq|Royal Ghost Clap|||||201904|1||Emotes section of the Shop (250 Gems)||Royal Ghost|Shop|The Royal Ghost closes his eyes and claps happily in a green glow.
XchNXazDdoEibUW6iE7b|Royal Hog Carrot|||||201904|1||Emotes section of the Shop (250 Gems)||Royal Hogs|Shop|A Royal Hog in bunny ears chews on a carrot for Easter.
yHPCvU1UqKTgADJbkWTN|Baby Dragon Egg|||||201904|1||Emotes section of the Shop (250 Gems)||Baby Dragon|Shop|The Baby Dragon hatches from a blue spotted egg and laughs.
gLqQmQ2pejGUzyvQyVQE|P.E.K.K.A Butterfly|||||201904|1||Emotes section of the Shop (250 Gems)||P.E.K.K.A|Shop|A butterfly lands on P.E.K.K.A, who looks down at it gently.
3dPwWe2tP1K6FKDvCc9p|Miner Flower|||||201904|1||Emotes section of the Shop (250 Gems)||Miner|Shop|The Miner peeks out of the ground with a pink tulip growing on his helmet.
BRfs8fPhZsfWsZptgLtU|Goblin Cage Flex|||||201904|1||Emotes section of the Shop (250 Gems)||Goblin Cage|Shop|The Goblin Brawler flexes his chained arm.
1KHTaYsb68exbCo4ZxUz|Goblin Cage Escape|||||201904|1||Emotes section of the Shop (250 Gems)||Goblin Cage|Shop|The Goblin Brawler turns red with anger and is about to break out of his cage.
fdyQZf6z1PQYXKPBCrAo|Prince Mirror|||||201904|1||Emotes section of the Shop (250 Gems)||Prince|Shop|The Prince admires himself in a hand mirror and puckers his lips.
oCY97CFP7yXCdQMPZQmw|Prince Surrender|||||201904|1||Emotes section of the Shop (250 Gems)||Prince|Shop|The Prince surrenders with a white flag tied to his lance.
uqDbyEci3btuCLcKo3AV|Prince Surprise|||||201904|1||Emotes section of the Shop (250 Gems)||Prince|Shop|The Prince lifts his visor in surprise.
TjtTsLZpRjYzVYnMMZE8|Prince Cup|||||201904|1||Emotes section of the Shop (250 Gems)||Prince|Shop|The Prince calmly sips a cup of tea with his little finger up.
5gmBVdLqYsAjgSnFUKc6|Baby Dragon Licking|||||201904|1||Emotes section of the Shop (250 Gems)||Baby Dragon|Shop|The Baby Dragon licks its lips and can't wait to eat.
Y8uaD7SRFYvvZ7gAt1Rp|Baby Dragon Kissing|||||201904|1||Emotes section of the Shop (250 Gems)||Baby Dragon|Shop|The Baby Dragon closes its eyes, puckers up and puffs smoke from its nose.
aW6pwCzpgAKszd2QwadW|Electro Dragon Thundering|||||201904|1||Emotes section of the Shop (250 Gems)||Electro Dragon|Shop|The Electro Dragon crackles as lightning builds up in its mouth.
QV1NVdVYpZUMNcWW6SP6|Electro Dragon Shocked|||||201904|1||Emotes section of the Shop (250 Gems)||Electro Dragon|Shop|The Electro Dragon gets a shock so strong that its bones light up.
aij2Bwk44c7KZyqaaY4i|Princess Trumpet|||||201904|1||Emotes section of the Shop (250 Gems)||Princess|Shop|The Princess blows hard into a golden trumpet.
5LSou6RizQrwHFtgMs9Q|Fisherman Fish Slap|r||||201907|0|1|Pass Royale||Fisherman|Pass Royale|The Fisherman's fish swings in to slap you.
qPgCzHC8Vu32iaPwpPdh|Fisherman Surprise|||||201907|1||Emotes section of the Shop (250 Gems)||Fisherman|Shop|The Fisherman lifts his hood and can't believe his eyes.
sQhJYrAmeijQFjifkVbn|Fisherman Shaking Fish|||||201907|1||Emotes section of the Shop (250 Gems)||Fisherman|Shop|A fist holds the Fisherman's big fish by the tail and shakes it.
JdB9rHnyFDgCSjV3MhLY|Fisherman Wet|||||201907|1||Emotes section of the Shop (250 Gems)||Fisherman|Shop|The Fisherman stands still while a wave hits him in the face.
M9eCEGZ35WoDdZibhePv|King Pirate|r||||201908|0|2|Pass Royale||King|Pass Royale|The King is dressed as a pirate with a gold tooth and a skull on his hat.
VctzUYBvsnESXHMmgG6Q|Goblin Anchored|||||201908|1||Emotes section of the Shop (250 Gems)||Goblin|Shop|A Goblin forces a smile after being caught by the Fisherman's hook.
acL9p21kdaR3pTLRYMNX|Goblin Sea|||||201908|1||Emotes section of the Shop (250 Gems)||Goblin|Shop|A Goblin sailor with a gold tooth grins as waves splash around his boat.
86VpRNKNsMKsEpXWoQgU|Royal Hogs Pirate|||||201908|1||Emotes section of the Shop (250 Gems)||Royal Hogs|Shop|A Royal Hog in a pirate hat and eye patch waves its wooden hook.
VRjJmQMQx3HvKecRBjyP|Skeleton Hands Crossed|||||201908|1||Emotes section of the Shop (250 Gems)||Skeleton|Shop|A skeleton in an eye patch crosses its arm bones like a pirate flag.
98xNVwjuuVdYTxVXYf8b|Rascal Treasure|||||201908|1||Emotes section of the Shop (250 Gems)||Rascal|Shop|The Rascal Girl gasps and lifts her eye patch at a chest full of gold.
KrUNkLQWCNqMNcnz3THc|Princess Deal With It|r||||201909|0|3|Pass Royale||Princess|Pass Royale|The Princess smiles as cool golden sunglasses land on her nose.
15aKrorKb6EkBu61yhNp|Miner Candle|||||201909|1||Emotes section of the Shop (250 Gems)||Miner|Shop|All you see is the candle on the Miner's helmet before he pops up.
F59vdvCRGBWMc8XraPLL|Miner Stunned|||||201909|1||Emotes section of the Shop (250 Gems)||Miner|Shop|A dizzy Miner sees stars after a hit to the helmet.
cWL9MVNdJpTvau9YvXJh|Miner Flame|||||201909|1||Draft challenge||Miner|Challenge or tournament|The Miner lights the candle on his helmet with a match.
FDnWhPHt34NJHpdu3FNg|Night Witch Love|||||201909|1||Draft challenge||Night Witch|Challenge or tournament|The Night Witch blows you a kiss with a purple heart.
Z2f4SVdgpt4kSEj7e5BE|Night Witch Shrug|||||201909|1||Emotes section of the Shop (250 Gems)||Night Witch|Shop|The Night Witch shrugs and couldn't care less.
EF5WtyTs26Mxd12D1JyJ|Chicken Crown|r||||201909|0|3|Connecting your account to Supercell ID|The chicken comes from Supercell's game Hay Day.|Other|Free gift or code|The chicken from Hay Day clucks wildly with the King's crown on its head.
ToGhbX8GoTueJBahjGLK|Bandit Coin|||||201910|1||Emotes section of the Shop (250 Gems)||Bandit|Shop|The Bandit flips a gold coin with a bored look.
cpm25DdTsunxHB8RaPk5|Skeleton Mariachi|r||||201910|0|4|Pass Royale|Based on Poco from Brawl Stars.|Skeleton|Pass Royale|A skeleton in a sombrero and skull make-up plays a small guitar.
fUaMK6yQ1eyWYwVkoVc1|Elixir Golem Rise|||||201910|1||Emotes section of the Shop (250 Gems)||Elixir Golem|Shop|The Elixir Golem slowly rises up as a blob with an evil smile.
Zi1xhWRUeDgnhXPvTwR6|Elixir Golem Angry|||||201910|1||Emotes section of the Shop (250 Gems)||Elixir Golem|Shop|The Elixir Golem roars with glowing white eyes.
HD59BVus1RuApx54T6g7|Night Witch Catrina|||||201910|1||Emotes section of the Shop (250 Gems)||Night Witch|Shop|The Night Witch wears colourful skull make-up for the Day of the Dead.
3ar1J3fMfGjssb2k8D5d|Goblin Costume|||||201910|1||Emotes section of the Shop (250 Gems)||Goblin|Shop|A Goblin is dressed as the Bride of Frankenstein with tall striped hair.
xRFHXn6sBrutqCTBVut7|Goblin Monster|||||201910|1||Emotes section of the Shop (250 Gems)||Goblin|Shop|A Goblin with Frankenstein's scar and bolts walks like the monster with his arms out.
u7AmxuRYPemx7SXj4FhM|Witch Catrina|||||201910|1||Emotes section of the Shop (250 Gems)||Witch|Shop|The Witch wears skull make-up and flowers in her hair for the Day of the Dead.
B89qA5YxqYzgJpxHLVnz|Dart Goblin Confetti|r||||201911|0|5|Pass Royale||Dart Goblin|Pass Royale|The Dart Goblin blows confetti out of his blowpipe.
wqGP6LkPp2Z3cTEPUvdh|Giant Goblin Dancing|||||201911|1||Emotes section of the Shop (250 Gems)||Goblin Giant|Shop|The Goblin Giant laughs and dances with his fists.
9HziBGHTqf76csFUdk3M|Dart Goblin Dancing|||||201911|1||Emotes section of the Shop (250 Gems)||Dart Goblin|Shop|The Dart Goblin bounces along in a happy dance.
thcR8iMwL6gs3oFSJFMt|Royal Hog Festive|r||||201912|0|6|Pass Royale||Royal Hogs|Pass Royale|A Royal Hog is dressed as a Christmas tree with lights and a star on top.
zQDMLsErjoFJ3qM7jiAJ|King Gamer|r||||201912|1||Limited-time event or offer||King|Limited offer or event|The King throws up his fists and his headset flies off as he wins the game.
U8TAsKsLsY97PVq6Ne39|Barbarian Nutcracker|||||201912|1||Emotes section of the Shop (250 Gems)||Barbarian|Shop|A Barbarian is dressed as a wooden nutcracker in a tall black hat.
XUFD57MZTS6xeLjKGcEP|Giant Santa|||||201912|1||Emotes section of the Shop (250 Gems)||Giant|Shop|The Giant is dressed as Santa and enjoys milk and cookies.
DUfYimPQheqANT7mLVik|Firecracker Confetti|r||||202001|0|7|Pass Royale||Firecracker|Pass Royale|Firecracker smiles and carries her launcher, loaded with confetti.
5q5iKp8LuTgeTasGa1X8|King Nr 1|r||||202001|1||Top 100 in a Global Tournament|Only went to the very best players, so it counts as one of the rarest.|King|Challenge or tournament|The King beams and shows off a big golden trophy with a number one on it.
B3GbhvPuwEbTfaQZWM1X|Bomber Newyear 2020|||||202001|1||Emotes section of the Shop (250 Gems)||Bomber|Shop|The Bomber wears golden 2020 glasses for New Year and holds a bomb.
5KvjF3prF7msZ9bMCmwu|Balloon Lantern|r||||202001|1||Limited-time event or offer||Balloon|Limited offer or event|The skeleton from the Balloon flies by under a red Chinese lantern.
kNBPWpwA2h7Ji1PKwyWH|Royal Ghost Cry|r||||202002|0|8|Pass Royale||Royal Ghost|Pass Royale|The Royal Ghost cries green ghostly tears through his beard.
6QM3Y3jvUA8ZRJjTt1Su|Log Glorious|||||202002|1||Emotes section of the Shop (250 Gems)||Log|Shop|The Log stands proudly in a ray of golden light.
QSbdnYqGQHu8WVoGx6Ze|Ram Rider Hooray|||||202002|1||Emotes section of the Shop (250 Gems)||Ram Rider|Shop|The Ram Rider smiles and pumps her fist.
3TDoQe3jQCkk4ay6VEZL|Battle Healer Cake|r||||202003|0|9|Pass Royale|Celebrated Clash Royale's 4th birthday.|Battle Healer|Pass Royale|The Battle Healer smiles behind a blue and white birthday cake.
LyWvqtR7zLLdrxKXZwYH|Royal Giant Cannon|r||||202003|1||Limited-time event or offer||Royal Giant|Limited offer or event|The Royal Giant smiles at his own smoking cannon.
WwXQrhkbb89JQcPn3LSH|Sparky Surprise|||||202003|1||Emotes section of the Shop (250 Gems)||Sparky|Shop|A yellow present with a blue ribbon and a 4 on the tag. Guess who is hiding inside.
WXo15uRGbX5evua9C9mh|P.E.K.K.A Balloons|r||||202003|0|9|Tournaments hosted by content creators|Celebrated Clash Royale's 4th birthday.|P.E.K.K.A|Challenge or tournament|P.E.K.K.A wants to pop a bunch of balloons with its sword.
fV5ZpE4V2dT4Qj6JvvxJ|Fisherman Fish Cake|||||202003|1||Emotes section of the Shop (250 Gems)||Fisherman|Shop|The Fisherman's fish jumps out of a birthday cake with a candle on its head.
HiLPosbJaewESuTJjWX8|Magic Archer Dissent|r||||202004|0|10|Pass Royale||Magic Archer|Pass Royale|The Magic Archer smirks and wags his finger at you.
9b4HdzoFcBYzVAds7u3q|Hunter Hat|||||202004|1||Emotes section of the Shop (250 Gems)||Hunter|Shop|The Hunter hides behind his thick moustache and a blue hat with a raccoon tail.
REWBigPhKDc8z2qmJdea|Bandit Sneaky|||||202004|1||Emotes section of the Shop (250 Gems)||Bandit|Shop|The Bandit looks sideways and rubs her hands together, planning a theft.
GF6fqrw1FHMG4URueSEk|Hog Rider Golden|||||202004|0|10|Emotes section of the Shop (250 Gems)||Hog Rider|Shop|Hog Rider has been turned into a shiny golden statue.
3ZqZpbHQeJTH5kzh3Jbs|King 10 Points|r||||202005|0|11|Free tier of Pass Royale|Celebrated Supercell's 10th anniversary.|King|Pass Royale|The King laughs and holds up a sign with the number 10.
KZnjmm5AuEtdGDvAFogZ|Knight Phew|r||||202005|0|11|Pass Royale||Knight|Pass Royale|The Knight wipes his forehead and breathes out after a close call.
7ArqcAmBPF8C26SbXUCZ|Inferno Dragon Fire|||||202005|1||Emotes section of the Shop (250 Gems)||Inferno Dragon|Shop|The Inferno Dragon breathes fire out of its helmet.
MStr44r19huvJDnw11G1|Lava Hound Explosion|||||202005|0|11|Emotes section of the Shop (250 Gems)||Lava Hound|Shop|The Lava Hound cracks and is about to burst into Lava Pups.
Y8rUDQpy54dhXJ2eB8UY|Prince Rainbow|r||||202006|0|12|Pass Royale||Prince|Pass Royale|The Prince grins and lets his imagination run wild under a rainbow.
tik7XvDskD4VuopQ1ew2|Pony Charge|||||202006|1||Emotes section of the Shop (250 Gems)||Prince|Shop|The Prince's pony stares straight at you before it charges.
x4UTq7p969uXDf8H7JGx|Dark Prince Cry|||||202006|1||Emotes section of the Shop (250 Gems)||Dark Prince|Shop|The Dark Prince's eyes fill with tears behind his helmet.
AyVSAVWyu6QxpJks4uve|Log Phew|||||202006|1||Emotes section of the Shop (250 Gems)||Log|Shop|The Log snorts out steam and is in a really bad mood.
6jtqLrHYSqooDAq9XZZ4|P.E.K.K.A Coconut|r||||202007|0|13|Pass Royale||P.E.K.K.A|Pass Royale|P.E.K.K.A relaxes in sunglasses and a Hawaiian shirt with a drink in a coconut.
JTa14GAsxqEdaLnN6Tx3|Skeleton Snorkel|||||202007|1||Emotes section of the Shop (250 Gems)||Skeleton|Shop|A skeleton in a diving mask and snorkel is ready for a swim.
TekpFQadfsy7T48WKMad|P.E.K.K.A Boombox|||||202007|1||Emotes section of the Shop (250 Gems)||P.E.K.K.A|Shop|P.E.K.K.A carries a boombox on its shoulder and plays loud music.
iEdRQnDCEUfTQJHTMbbd|Archer Slowmo|r||||202008|0|14|Pass Royale|Taken from the commercial "The Last Second".|Archer|Pass Royale|The Archer pulls back her bow in slow motion with sparkles in her hair.
Ed4QPzvbaBZsf71PV9Uy|Archer Hood|||||202008|1||Emotes section of the Shop (250 Gems)||Archer|Shop|The Archer pulls up her blue hood as leaves blow past.
aCPQtRVscgecVMoEutd6|Archer Clearing Arrowhead|||||202008|1||Emotes section of the Shop (250 Gems)||Archer|Shop|The Archer gives you a tired look while she wipes her arrowhead clean.
7bFfTbpy438ZN762y4yS|Goblin Drowning|r||||202009|0|15|Pass Royale|The sinking thumbs up is a Terminator reference.|Goblin|Pass Royale|A Goblin's hand sticks up out of the water right before it gives a thumbs up.
dWLnoQoVaHaA1yKdiCX2|Goblin Hat|||||202009|1||Emotes section of the Shop (250 Gems)||Goblin|Shop|A Goblin in a golden top hat does a little dance.
KTRcc8Z1Rybf8fRmNjuW|Guard Crown|r||||202009|0|15|Free in the Shop|Made for the animated short Lost & Crowned.|Guard|Free gift or code|A Guard polishes the golden crown it has just found.
5NSKnDq33bbvV3aKskaB|Golem Fist|||||202010|0|16|Emotes section of the Shop (250 Gems)||Golem|Shop|The Golem raises its stone fist and is about to punch.
ACekhczVnMP1YDzotW4P|Electro Giant Stars|r||||202010|0|16|Pass Royale||Electro Giant|Pass Royale|The Electro Giant puts on sparkling star glasses and heads for the dance floor.
UoE232qTe22iKGvnV8AS|Electro Giant Win|||||202010|1||Emotes section of the Shop (250 Gems)||Electro Giant|Shop|The Electro Giant opens his arms and smiles like a winner.
78DgAfrvdQiQqPrGN7vY|Electro Giant Confused|||||202010|1||Emotes section of the Shop (250 Gems)||Electro Giant|Shop|The Electro Giant turns up his palms with his mouth open and has no words.
5xfsAPojs7aFzrW1m7dd|Electro Giant Smash|||||202010|1||Emotes section of the Shop (250 Gems)||Electro Giant|Shop|The Electro Giant slams his fists down in a burst of electricity.
DMutig1xyGDS2WpiWkrK|Mega Knight Ball Clash|r||||202011|0|17|Pass Royale||Mega Knight|Pass Royale|Two of the Mega Knight's maces slam together with a flash.
9dmDcGWc3GKqaR8H69HJ|Mega Knight Thumbs Up|||||202011|1||Emotes section of the Shop (250 Gems)||Mega Knight|Shop|A hand gives a thumbs up right next to the Mega Knight's spiked mace.
ZUkdYge3D6RrY5zdbivX|Skeleton Dragon Nr 1|||||202011|1||Emotes section of the Shop (250 Gems)||Skeleton Dragon|Shop|The Skeleton Dragon cheers with a red number one foam finger on each hand.
FgyLTso3pfXWc6VarM3B|Mega Knight Smash|||||202011|1||Emotes section of the Shop (250 Gems)||Mega Knight|Shop|The Mega Knight lands with a crash and splashes elixir everywhere.
a7rYeGNJQ66h719dL3Zp|Log Christmas|r||||202012|0|18|Free tier of Pass Royale||Log|Pass Royale|The Log is dressed up as a Christmas tree with lights, balls and a star.
uWLodLp17cKrvJgd7Bhp|Bowler Gift|r||||202012|0|18|Pass Royale||Bowler|Pass Royale|Bowler sits in a Santa hat and proudly shows a wrapped gift.
dUHihgiJAfG423XVhKqP|Lumberjack Logmas|||||202012|1||Emotes section of the Shop (250 Gems)||Lumberjack|Shop|The Lumberjack carries a decorated Log on his head for Christmas.
1JyEJLUDdcoWSEVYzGkZ|Mother Witch Laugh|||||202012|1||Emotes section of the Shop (250 Gems)||Mother Witch|Shop|The Mother Witch cackles and lifts her bubbling staff.
ztnbSvo5dnMZ6XsesprL|Bowler Santa|||||202012|1||Emotes section of the Shop (250 Gems)||Bowler|Shop|Bowler sulks in the snow with his Santa hat hanging off his head.
ord2HUugHztCbPnKcnkw|Ice Wizard Dancer|r||||202101|0|19|Pass Royale||Ice Wizard|Pass Royale|The Ice Wizard throws snowflakes as he dances.
jbU98jVZKmGiFBPtSYHx|Ice Wizard Popcorn|||||202101|0|19|Emotes section of the Shop (250 Gems)||Ice Wizard|Shop|The Ice Wizard smiles and eats popcorn while he watches the drama.
TBqzNnsosfFu6m76mgio|Elite Barbarian Love|r||||202102|0|20|Pass Royale||Elite Barbarian|Pass Royale|An Elite Barbarian closes his eyes and sends you a kiss with a pink heart.
YEX8mWHbqMEpFG7bRyub|Elite Barbarian Candy|||||202102|0|20|Emotes section of the Shop (250 Gems)||Elite Barbarian|Shop|An Elite Barbarian holds a glowing golden candy on a stick.
LWVSBXA9QpQR5zMKMG53|Princess Hongbao|||||202102|1||Emotes section of the Shop (250 Gems)||Princess|Shop|The Princess wears shades and throws red envelopes to bring luck for Lunar New Year.
GPawoat3vZNQ3SxWmc3L|Elixir Golem Candles|||||202103|0|21|Emotes section of the Shop (250 Gems)|Celebrated Clash Royale's 5th birthday.|Elixir Golem|Shop|The Elixir Golem turns its head into a cake with lit candles.
Y56u7LXzCzUfqW8hKwE2|Sparky Party|r||||202103|0|21|Pass Royale|Celebrated Clash Royale's 5th birthday.|Sparky|Pass Royale|Sparky wears a party hat between balloons and streamers.
8hUYJCbeHXctPHnLDxuY|Battle Healer Cake Throw|r||||202103|0|21|Given away by content creators|Celebrated Clash Royale's 5th birthday.|Battle Healer|Free gift or code|The Battle Healer smiles at you with a candlelit cake, and she is about to throw it.
fjAk3TBATJMFuJyJepqs|Lumberjack Cake|||||202103|1||Emotes section of the Shop (250 Gems)||Lumberjack|Shop|The Lumberjack runs with a birthday cake in one hand and his axe in the other.
JuVrpj4gRFmC7mFSR3pj|P.E.K.K.A Blossom|r||||202104|0|22|Pass Royale||P.E.K.K.A|Pass Royale|P.E.K.K.A has stood still for so long that branches and moss grow on its armour.
TyLKYPY8fufD1t5KVxjQ|King Book|||||202104|0|22|Emotes section of the Shop (250 Gems)||King|Shop|The King opens a magic book and his crown lifts off in the glow.
k1td6jHF67sdbXQsCLQ1|Stone Crown|r||||202105|0|23|Pass Royale||Mortar|Pass Royale|What is left of a destroyed Mortar, with its crown on top of the rubble.
ofQ8T61PajHLC31gjEoh|Cannon Sweat|||||202105|1||Emotes section of the Shop (250 Gems)||Cannon|Shop|The Cannon sweats and smokes after firing too much.
2zW7xwuL7dcaDt9bsscE|Dart Goblin Backfire|r||||202106|0|24|Pass Royale||Dart Goblin|Pass Royale|The Dart Goblin blows his dart and it comes back the wrong way.
e2oYbMyLR6o1z5Z2FpnQ|Firecracker Heart|||||202106|1||Emotes section of the Shop (250 Gems)||Firecracker|Shop|Firecracker blushes as her launcher fires a pink heart.
GRsMG9LjnbspTSwsfnJx|Goblin Drill|||||202106|0|24|Emotes section of the Shop (250 Gems)||Goblin Drill|Shop|A Goblin waves from the driver's seat as his Goblin Drill bursts out of the ground.
Y82e2fFaTC2Ws2sDjUVa|Skeleton Dragon Sweat|||||202106|0|24|Emotes section of the Shop (250 Gems)||Skeleton Dragon|Shop|The Skeleton Dragon drops its jaw and breaks into a cold sweat.
kHNEP2gFt2SeVaEW8kvW|Bowler Basketball|r||||202107|0|25|Pass Royale||Bowler|Pass Royale|Bowler spins his huge rock on one finger like a basketball.
yj51HZ68kjKqY4EMio8P|Ice Wizard Sweat|r||||202108|0|26|Pass Royale||Ice Wizard|Pass Royale|The Ice Wizard smiles nervously as he melts in the heat.
NvJZFEra7mRCjBKgizxx|Executioner Love|r||||202109|0|27|Pass Royale||Executioner|Pass Royale|The Executioner wears a chef's hat and kisses his fingers.
Com8ab4Nv6xv33TnxGps|Executioner Fruitcake|||||202109|1||Emotes section of the Shop (250 Gems)||Executioner|Shop|The Executioner proudly holds up a pink cake with strawberries.
n6CAUBMc3eApXY4tHMnU|Bat Heart|r||||202110|0|28|Pass Royale||Bat|Pass Royale|A Bat closes its eyes and hugs itself, surrounded by pink hearts.
N9L3d7m8SeDczhN119MU|Pumpkin|||||202110|0|28|Emotes section of the Shop (250 Gems)||Other|Shop|A carved Halloween pumpkin wears a wicked grin.
Y78w7Bmi9ZVYnYCegcpk|Skeleton King Mace|||||202111|0|29|Emotes section of the Shop (250 Gems)||Skeleton King|Shop|The Skeleton King lifts his heavy purple mace over his shoulder and celebrates.
m6roL3ANJ1EfCHXKksVe|Archer Queen Crown|||||202111|0|29|Emotes section of the Shop (250 Gems)||Archer Queen|Shop|The Archer Queen places the crown on her own head with a proud look.
kXzQz6xoP2tJwix9Hg1Z|Arrow Three Crown|r||||202111|0|29|Pass Royale||Arrows|Pass Royale|One golden arrow goes right through three crowns, which means a perfect win.
9g9qFCrWPUiKAPKVzE4U|Golden Knight Gorgeous|||||202111|0|29|Emotes section of the Shop (250 Gems)||Golden Knight|Shop|The Golden Knight closes his eyes and lets his golden hair blow in the wind.
KrznB2r1bbg1JKztJinV|Archer Queen Menacing|r||||202112|0|30|Pass Royale||Archer Queen|Pass Royale|The Archer Queen aims her crossbow right at you with a cold stare.
enhNcdMRYVsEMpZpZzKt|Royal Hog Disturbed|||||202112|0|30|Challenge||Royal Hogs|Challenge or tournament|A Royal Hog with foam on its head frowns because somebody disturbed it.
Ttir3pbPF6qVbMFuhKd1|Golden Knight Fail|r||||202201|0|31|Pass Royale||Golden Knight|Pass Royale|The Golden Knight smiles bravely while his tears pour down.
dBzVfmtRdgcXg6JKQ9NQ|Goblin Rocket Ride|||||202201|0|31|Challenge||Goblin|Challenge or tournament|A Goblin waves from a burning barrel that flies like a rocket.
HV4q8N7GvTbjwGHnQm2y|Lava Hound Migraine|r||||202202|0|32|Pass Royale||Lava Hound|Pass Royale|The Lava Hound has a terrible headache with Lava Pups flying around its head.
i1Q5YCViMKngXcSAqgJw|Fire Spirit Candle 6|||||202203|0|33|Emotes section of the Shop (250 Gems)|Celebrated Clash Royale's 6th birthday.|Fire Spirit|Shop|The Fire Spirit smiles with a blue number 6 candle in front of it.
6SSKrx51mxqKpewbXkNf|Heal Spirit Confetti|r||||202203|0|33|Limited-time event or offer||Heal Spirit|Limited offer or event|The Heal Spirit sticks out its tongue in a party hat while confetti falls.
S6zZWrJgSmgBjxYJdXEP|Electro Spirit Moustache|||||202203|0|33|Emotes section of the Shop (250 Gems)||Electro Spirit|Shop|The Electro Spirit gets a moustache made of pure electricity.
NNBc5eAAPuKGc7guAtq7|Heal Spirit Cute|r||||202203|0|33|Pass Royale||Heal Spirit|Pass Royale|The Heal Spirit melts with heart eyes and folded hands.
MPM7rtmHY7ZxGJ9iKU8y|Heal Spirit Buddy|||||202203|1||Emotes section of the Shop (250 Gems)|The gesture comes from "Buddy Christ" in the film Dogma.|Heal Spirit|Shop|The Heal Spirit winks, points and gives you a thumbs up.
QTdYS7EWnAsvb2pmiUKc|Royal Giant Letdown|r||||202204|0|34|Royal Crown Down event||Royal Giant|Event|The Royal Giant strokes his blond beard and looks very handsome with sparkles around him.
LE1zqueTXVBgDAbsZRba|Mighty Miner Awesome|||||202204|0|34|Emotes section of the Shop (250 Gems)||Mighty Miner|Shop|The Mighty Miner spins his drill and looks very pleased with himself.
xst5VCMkKRg7Ndro6kgf|Mighty Miner Stop|r||||202204|0|34|Pass Royale||Mighty Miner|Pass Royale|The Mighty Miner holds up his hand to stop you while his fuse burns.
kchsfsMrJrc7UJWsFy5e|Miner Love|||||202204|0|34|Emotes section of the Shop (250 Gems)||Miner|Shop|The Miner's hand lifts a shovel covered in pink flowers.
fiEF8tEUqMFwx6wCQetC|Miner Surprise|r||||202204|0|34|Limited-time event or offer||Miner|Limited offer or event|The Miner pops up with a shovel full of dirt, a candle on his helmet and wide eyes.
NaDbUisU8137qUkN4jaN|Witch Skeleton Love|r||||202205|0|35|Pass Royale||Witch|Pass Royale|The Witch hugs two skeletons with blue hearts in their eyes.
fAM8cyah22wKSfcTRFbd|Royal Hog Morph|||||202205|0|35|Emotes section of the Shop (250 Gems)||Royal Hogs|Shop|A pink Hog pops up where a troop used to stand, in a cloud of purple curse magic.
Hk8MJrCCWBUBDUFZy8nh|Witch Skeleton Raise|r||||202205|0|35|Limited-time event or offer||Witch|Limited offer or event|The Witch raises her skull staff while skeleton hands reach up from the ground.
1fQPnMFzigyEkovsX45N|Royal Hog Booty Dance|||||202205|0|35|Emotes section of the Shop (250 Gems)||Royal Hogs|Shop|A Cursed Hog turns around and shakes the skull mark on its behind.
cABooq6wcaojEdrvrv58|Skeleton Dancing|||||202206|0|36|Emotes section of the Shop (250 Gems)||Skeleton|Shop|A skeleton dances with loose, swinging arms.
qroz2pqnaSrhkhcqcGmV|Giant Skeleton Forgot|r||||202206|0|36|Pass Royale||Giant Skeleton|Pass Royale|The Giant Skeleton scratches its head and tries to remember something.
PtwddpQDnMpXA4jXSCQf|Goblin Gob-arian|r||||202206|0|36|Limited-time event or offer|From the Gob-arian commercial, about a Goblin dressed as a Barbarian.|Goblin|Limited offer or event|A Goblin wears a fake Barbarian wig and moustache and shouts like the real ones.
2arEuRgbC4GgYBYJ6nCm|Goblin Bone Ritual|||||202206|0|36|Emotes section of the Shop (250 Gems)||Goblin|Shop|A Goblin with war paint and a skull on his head performs a ritual with bones.
VwEkwtxCva2AiQaNUbyG|Giant Skeleton Jaw|||||202206|0|36|Emotes section of the Shop (250 Gems)||Giant Skeleton|Shop|The Giant Skeleton's jaw falls off and it starts to sweat.
dRQNZHPVJffCWuaaEEJ8|Mini P.E.K.K.A Pancake Suit|r||||202207|0|37|Pass Royale||Mini P.E.K.K.A|Pass Royale|The Mini P.E.K.K.A is dressed up as a stack of pancakes with syrup, holding a spatula.
BZtggVy3JU6CABGizK7Y|Mini P.E.K.K.A Pouring Cup|||||202207|0|37|Emotes section of the Shop (250 Gems)||Mini P.E.K.K.A|Shop|The Mini P.E.K.K.A pours a hot drink straight into its own head.
Cder6rHyDvPcydDU2hiy|P.E.K.K.A Battlefly|||||202207|0|37|Emotes section of the Shop (250 Gems)||P.E.K.K.A|Shop|A colourful butterfly lands on P.E.K.K.A in the middle of battle.
fvHW4sRVcjbz3ykwronQ|Barbarian Pixel Drink|r||||202208|0|38|Pass Royale||Barbarian|Pass Royale|A pixel Barbarian from an old arcade game with a drop of elixir above his head.
ZG3Sk6wY2GUQnazCuXRW|Barbarian Pixel Donkey Kong|||||202208|0|38|Emotes section of the Shop (250 Gems)|A tribute to the arcade game Donkey Kong.|Barbarian|Shop|A pixel Barbarian runs with his sword, straight out of an old platform game.
MiSySrjRTT8BC2eCC2ZV|Barbarian BTTF|||||202208|0|38|Emotes section of the Shop (250 Gems)||Barbarian|Shop|A Barbarian checks his watch in a time machine, like Marty McFly in Back to the Future.
2cmvxW51tXmAYh3CDbVx|King Pixelated Fist|||||202208|0|38|Emotes section of the Shop (250 Gems)||King|Shop|A pixel fist punches a stone block and a crown pops out, like in an old platform game.
mtFkC2Y1GQRJ6SfmxxhK|King Pixel King Jumping Tower|||||202208|0|38|Emotes section of the Shop (250 Gems)||King|Shop|A pixel King leaps off his own tower as it crumbles.
1169AASnyhZQLX9FLouY|King TV Royale|r||||202209|0|39|Pass Royale||King|Pass Royale|The King gives two thumbs up on an old orange TV.
M187xoH6iYsQrKjHaN56|Elixir Golem Party|||||202209|0|39|Emotes section of the Shop (250 Gems)||Elixir Golem|Shop|Two purple Elixir Golems in party hats blow horns at each other.
crZvubrB5kPt4GJnpDPi|Goblin Juggling|||||202209|0|39|Emotes section of the Shop (250 Gems)||Goblin|Shop|A Goblin juggles three coloured balls.
kveuf6ff1Ga593V8J6Ri|Battle Healer Self Heal|||||202209|0|39|Emotes section of the Shop (250 Gems)||Battle Healer|Shop|A hurt Battle Healer sheds a tear before she heals herself.
qx7ov5cBsEuBE4P531Qi|Lumberjack Allseeing|||||202209|0|39|Emotes section of the Shop (250 Gems)||Lumberjack|Shop|The Lumberjack meditates and opens a third eye on his forehead.
GB5H6ZrpkPHzgVjxXkqV|Barbarian Watching You|||||202209|0|39|Emotes section of the Shop (250 Gems)||Barbarian|Shop|A Barbarian points two fingers at his eyes to say he is watching you.
DbFxzg46CzXEWctjQsWD|Tesla High Voltage|||||202209|0|39|Emotes section of the Shop (250 Gems)||Tesla|Shop|The Tesla pops out of the ground and shoots lightning in all directions.
6ovcCQiLJYnXgHpHeub9|Hands Epic High Five|||||202209|0|39|Emotes section of the Shop (250 Gems)||Other|Shop|An electric high five sends sparks flying.
dNWDcysGqmcc6EUdvNzB|Elite Barbarian Fight|||||202210|1||Emotes section of the Shop (250 Gems)||Elite Barbarian|Shop|An Elite Barbarian raises his fists and wants a fight.
8R52HX8R1YaP7oThNAQt|Hog Rider Cheering|||||202210|1||Emotes section of the Shop (250 Gems)||Hog Rider|Shop|Hog Rider cheers with a red and a blue pom-pom.
938Kxxi2QoUwybSSuGq4|Night Witch Bat|r||||202210|0|40|Pass Royale||Night Witch|Pass Royale|The Night Witch poses with her staff in front of a full moon.
Jzoz9BBhTX2rsqWCWwcj|Mother Witch Knitting|||||202210|0|40|Emotes section of the Shop (250 Gems)||Mother Witch|Shop|The Mother Witch cackles while she knits you a pink sweater with a skull on it.
8YPZeKQJtQCCXmrNXPtu|Bat Confused|n||||202210|0|40|Limited-time event or offer||Bat|Limited offer or event|A Bat looks confused with wide, staring eyes and big ears.
vyCZ7vbfZmgcPLdHStzF|Night Witch Guitar|||||202210|0|40|Emotes section of the Shop (250 Gems)||Night Witch|Shop|The Night Witch plays a wild solo on an electric guitar.
TEAnh648XgFVAVCLisVZ|Mother Witch Hog Charge|||||202210|0|40|Emotes section of the Shop (250 Gems)||Mother Witch|Shop|The Mother Witch charges in on the back of an angry Cursed Hog.
1EAjkxxJfXTfk8AENZT5|Phoenix Munch|||||202211|1||Emotes section of the Shop (250 Gems)||Phoenix|Shop|The Phoenix has snatched a crown and munches on it happily.
3nAaE4suTUuELmoaa1jL|King Emperor|n||||202211|0|41|Limited-time event or offer||King|Limited offer or event|The King poses in a toga and laurel wreath with a peace sign.
UdujVLA88w5S8sfuxVwp|Monk Arrow|r||||202211|0|41|Pass Royale||Monk|Pass Royale|The Monk closes his eyes and catches an arrow in the air.
3wLS4r5Kcuuwqx334obV|Battle Ram Tongue|||||202211|0|41|Emotes section of the Shop (250 Gems)||Battle Ram|Shop|The Battle Ram lets its tongue hang out with its eyes pointing in different directions.
UeppshRJHrF5pijxGiAX|Monk Defense|||||202211|0|41|Emotes section of the Shop (250 Gems)||Monk|Shop|The Monk raises his palms in a fighting stance, ready to block anything.
s8hPD2m4KzExZkZ1DHcS|Monk Ready|||||202211|0|41|Emotes section of the Shop (250 Gems)||Monk|Shop|The Monk moves his arms so fast that it looks like he has four of them.
n92AcdaTq3b9GofqWG4V|Phoenix Fire|||||202211|0|41|Emotes section of the Shop (250 Gems)||Phoenix|Shop|The Phoenix spreads its wings and rises from the flames.
5EcN74Ep9wbzvauRNum3|Royal Hog Gingerbread|r||||202212|0|42|Pass Royale||Royal Hogs|Pass Royale|A Royal Hog in reindeer antlers munches on a gingerbread King.
S3dFUNjY46b4fcTvtoAB|Hog Snowball Christmas|||||202212|0|42|Emotes section of the Shop (250 Gems)||Hog Rider|Shop|Hog Rider gets a snowball right in the face in his Santa hat.
LjXVsB6GS47Y43s6d4fu|Firecracker Santa|||||202212|0|42|Emotes section of the Shop (250 Gems)|Meant for Clashmas 2021 but delayed by a year.|Firecracker|Shop|Firecracker wears a Santa hat and sends out presents instead of rockets.
ApATxuowCcS6Qc4bWDPe|Valkyrie Christmas|||||202212|0|42|Emotes section of the Shop (250 Gems)||Valkyrie|Shop|The Valkyrie wears a Santa hat and stands ready to chop down a tree.
4EhpLHSurvEaXbUuX3WB|Fire Spirit Extinguished|||||202212|0|42|Free choice: Naughty or Nice||Fire Spirit|Free gift or code|The Fire Spirit has gone out and looks sad, with just a bit of smoke left.
EmgC7cBc6EyXnHZQB53d|Fire Spirit|||||202212|0|42|Free choice: Naughty or Nice||Fire Spirit|Free gift or code|A happy Fire Spirit glows as its flame burns brightly.
95SNWA38iuALVCeD164w|Hog Rider Santa|||||202212|0|42|Emotes section of the Shop (250 Gems)||Hog Rider|Shop|Hog Rider wears a Santa hat and carries a big red sack of gifts.
GKsKg1V56D8e7J2L6ohs|Royal Hog Reindeer Fly|||||202212|0|42|Emotes section of the Shop (250 Gems)||Royal Hogs|Shop|A Royal Hog flies by as one of Santa's reindeer with antlers and a red scarf.
Bwgb9cChyU5p5QTuJ27m|King Pixelated Laugh|||||202212|0|42|Emotes section of the Shop (250 Gems)||King|Shop|The King laughs in old-school pixel graphics with dark glasses.
wKU8KCNg5z5Toh7xSwed|Ice Golem Snow Pile|r||||202301|0|43|Pass Royale||Ice Golem|Pass Royale|The Ice Golem closes its eyes and relaxes in a pile of snow.
iww6ZYcMZY9Njw3JzCGf|Rabbit Thumbs Up|r||||202301|0|43|Limited-time event or offer||Other|Limited offer or event|A rabbit's paw gives a thumbs up while confetti falls.
Sva8jGwX1gDt8zGiL9Ad|Ice Golem Hi|||||202301|0|43|Emotes section of the Shop (250 Gems)||Ice Golem|Shop|The Ice Golem waves hello with both icy hands.
EK4ioAQB9Mpy91XC9wBA|Ice Golem Smash|||||202301|0|43|Emotes section of the Shop (250 Gems)||Ice Golem|Shop|The Ice Golem brings down its icy fist.
g3AqFEA8Av8NAQf3ZRnR|Rabbit Dab|||||202301|0|43|Emotes section of the Shop (250 Gems)||Other|Shop|A rabbit in a red cape does the dab.
1xNo7Fb37VsizMhqumCF|Heartbox|r||||202302|0|44|Pass Royale||Sparky|Pass Royale|Sparks fly out of a pink, heart-shaped chocolate box with Sparky hiding inside.
u1wjvEUCuo9jHKUhUoaj|Golem Fire|r||||202302|0|44|Limited-time event or offer||Golem|Limited offer or event|The Golem stands with crossed arms in purple fire, like a supervillain.
UNQJbWPfh58xTToENE3B|Golem Flex|||||202302|0|44|Emotes section of the Shop (250 Gems)||Golem|Shop|The Golem flexes and admires its own stone bicep.
FZVziRYAPpZyD7vT6NEk|Magic Archer Bow|||||202302|0|44|Emotes section of the Shop (250 Gems)||Magic Archer|Shop|The Magic Archer raises his glowing bow with a serious look.
pjK2qHn7wFdTw4Per8nL|Magic Archer Heart|||||202302|0|44|Emotes section of the Shop (250 Gems)||Magic Archer|Shop|The Magic Archer closes his eyes and makes a glowing blue heart.
MpBhf4kJjbN2Bas3Na63|Golem Win|||||202302|0|44|Emotes section of the Shop (250 Gems)||Golem|Shop|The Golem smashes its fists together so that stones fly.
d6iwFeoy8nB1pKJPDneE|Sparky Shoot|||||202302|0|44|Emotes section of the Shop (250 Gems)||Sparky|Shop|Sparky charges up and fires a bright pink blast.
nW958e4oosXVknG6ESfy|Wizard Disco Dance|r||||202303|0|45|Pass Royale||Wizard|Pass Royale|A Wizard with a huge afro hits the dance floor and has the time of his life.
Q4gaxaG7B6WeCdEKofF2|Goblin Giant Confused|r||||202303|0|45|Limited-time event or offer||Goblin Giant|Limited offer or event|The Goblin Giant looks puzzled while two scared Spear Goblins cling to his head.
4dcrigwUgV9pqUg5Xqfk|Goblin Waiting|||||202303|0|45|Emotes section of the Shop (250 Gems)||Goblin|Shop|A bored Goblin rests his head on his hand and waits for you to play.
r1j76rQvyoWDZPUztyen|Goblin Daftpunk|||||202303|0|45|Emotes section of the Shop (250 Gems)|The helmet and dance are a nod to Daft Punk.|Goblin|Shop|A Goblin dances in a shiny golden robot helmet with lights on it.
6TUxA9oZYAeTdne5hJSS|Goblin Rockstar|||||202303|0|45|Emotes section of the Shop (250 Gems)||Goblin|Shop|A long-haired Goblin in pink shades plays a guitar that spits fire.
R7qXGKycFqdfiQwu1CsJ|Goblin Micdrop|||||202303|0|45|Emotes section of the Shop (250 Gems)||Goblin|Shop|A Goblin with pink curly hair and a headband is about to drop the mic.
xW6rQhMe1NMwcVdtZPCc|Wizard Disco Balls|||||202303|0|45|Emotes section of the Shop (250 Gems)||Wizard|Shop|A Wizard with a huge afro shrugs with a disco ball on each side.
uPx9xEnvmnemvsqrxm89|Archer Fail|r||||202304|0|46|Pass Royale||Archer|Pass Royale|The Archer pulls the string, but the arrow flies off the wrong way and her bow breaks.
uKGhALXpmxZoATmCLTMB|Dark Prince Hammer|r||||202304|0|46|Limited-time event or offer||Dark Prince|Limited offer or event|The Dark Prince's mace smashes a watermelon into pieces.
TERd2uTSZnNGdJpz3QHr|King Belt|n||||202304|0|46|Limited-time event or offer||King|Limited offer or event|The King laughs and holds a champion's belt over his head.
vRqASdT2321PzaTVvbnQ|Archer Mad|||||202304|0|46|Emotes section of the Shop (250 Gems)||Archer|Shop|The Archer frowns and rests her bow in front of her, not impressed at all.
VWNADiJrbcc1dk9XpEEt|Dark Prince Helmet|||||202304|0|46|Emotes section of the Shop (250 Gems)||Dark Prince|Shop|The Dark Prince knocks on his helmet to show that it can take a hit.
Snrkjbfcmnp2hxFhdSfK|Prince Sun|||||202304|0|46|Emotes section of the Shop (250 Gems)||Prince|Shop|The Prince lifts his lance in front of the rising sun in a heroic pose.
hNe5QEn89kghouMy82pS|Prince Polish Sword|||||202304|0|46|Emotes section of the Shop (250 Gems)||Prince|Shop|The Prince wipes his lance clean with a spotted cloth.
1ZN1qsYVyxgB25bnMycT|P.E.K.K.A Sword|||||202304|1||Emotes section of the Shop (250 Gems)||P.E.K.K.A|Shop|P.E.K.K.A draws its big sword and gets ready to swing.
V8GYBNxLZXpzTrtSNGi9|Ice Wizard Profile|||||202304|1||Emotes section of the Shop (250 Gems)||Ice Wizard|Shop|The Ice Wizard turns to the side to show off his frosty hair and beard.
dSUWiv32A1ioyuhw464P|Archer Queen Rock||27.4|0.7|201.1|202306|0|48|Shop||Archer Queen|Shop|The Archer Queen glares in heavy rock make-up with wild purple hair.
yffajZupydMbKMrjZM1V|Battle Healer Rainbow||47.9|41.6|160.2|202306|0|48|Shop||Battle Healer|Shop|The Battle Healer waves under a rainbow.
MzdWEuwerbx8R98Ro2mM|Golden Knight Hairspin|n|56.4|40.4|142.6|202306|0|48|Pass Royale||Golden Knight|Pass Royale|The Golden Knight swings his shiny golden hair in slow motion.
AaeEfC7kqTtDKK3B7nzH|Golden Knight Rock|n|48.1|29.9|158.6|202306|0|48|Pass Royale, event or offer||Golden Knight|Limited offer or event|The Golden Knight grins in rock star shades and golden gloves under stage lights.
Y8yPd8pYYFXcw7AAmwYu|Rascals Love Gum||47.4|50.1|161.3|202306|0|48|Shop||Rascal|Shop|The Rascal Girl blows a big pink bubble with a flag resting on her shoulder.
qrNScccL1HMACiS79bfs|Skeleton King Rock||34.8|22.7|185.7|202306|0|48|Shop||Skeleton King|Shop|The Skeleton King rocks out with both hands making the horns.
j4aSfrHCsf4uJkpGJ5oS|Barbarian Evo Power|n|46.8|31.4|161.7|202307|0|49|Pass Royale, event or offer||Barbarian|Limited offer or event|The evolved Barbarian powers up with glowing eyes and clenched fists.
oLNs9YRRfFuPWVdBwiJi|Firecracker Evo Super Size||47.4|50.1|161.3|202307|0|49|Shop||Firecracker|Shop|The evolved Firecracker smiles next to a giant striped firework.
a6rbyBhy5aQXLV4uzTeS|Mortar Evo Goblin|n|63.3|50.5|132.5|202307|0|49|Pass Royale||Mortar|Pass Royale|A Goblin with a knife in his teeth peeks out of the evolved Mortar.
TCP2wqhw62vP7YZ3jww6|King No Wifi||61.2|51|132.5|202307|0|49|Shop||King|Shop|A Wi-Fi symbol turns into a red exclamation mark above the King's crown.
SF5RKofF6BjJecC1kZP1|Royal Giant Evo Angry||60.2|50.5|133|202307|0|49|Shop||Royal Giant|Shop|The evolved Royal Giant snarls as a cannonball flies past his head.
cZWvC5hPfUrLv1LX1LU7|Skeleton Evo Sword||54.5|36.7|146.9|202307|0|49|Shop||Skeleton|Shop|An evolved Skeleton in a fur hat shows off its sword with glowing purple eyes.
FtJ4Mk7dqzyeXxNApMSQ|Barbarian Clash-a-rama Pecs|n|61|50.5|133.6|202308|0|50|Pass Royale, event or offer|Drawn in the style of the animated series Clash-A-Rama.|Barbarian|Limited offer or event|A Barbarian from Clash-A-Rama makes his chest muscles bounce.
4THe3ZNWHxNpaQ9uFzvz|Hog Rider Clash-a-rama Ride||47.4|41.3|161.3|202308|0|50|Shop|Drawn in the style of the animated series Clash-A-Rama.|Hog Rider|Shop|Hog Rider cruises on his hog as if it were a motorcycle.
JQpXT78F1bJa7DkFiaD9|King Clash-a-rama Clap||61.7|50.5|133.6|202308|0|50|Shop|Drawn in the style of the animated series Clash-A-Rama.|King|Shop|The King from Clash-A-Rama gives a slow and sarcastic clap.
puHPQz8EH4qDW4k5R7un|King Clash-a-rama Nap||62.3|51|132|202308|0|50|Shop|Drawn in the style of the animated series Clash-A-Rama.|King|Shop|The King from Clash-A-Rama sleeps while his alarm clock rings.
k67JL5LqK2zmTn6Vb361|Knight Evo Arrow|n|48|37.4|160.6|202308|0|50|Pass Royale||Knight|Pass Royale|The evolved Knight snaps an arrow in his fist and doesn't even blink.
TsNAYRydjqf4PckivNFM|Mega Minion Supercell Make||48.4|36.7|158.6|202308|0|50|Shop|Won a Supercell Make community contest. Designed by LordFink.|Mega Minion|Shop|The Mega Minion crosses its arms and puffs out steam, refusing to listen.
hMDpoUBwwbaJiT1tmvr6|King Chess Check|n|56.1|45.4|143.8|202309|0|51|Pass Royale, event or offer||King|Limited offer or event|The King laughs as his blue piece knocks over a red one.
sBT5jTL6pqRQWXdYCoc9|Chess Crush||61.7|50.5|132.5|202309|0|51|Shop||King|Shop|A tall chess king piece with the King's grumpy face on it.
gXDmHK9vk6DbK8TxWUNE|King Chess Quit||46.7|39.4|161.9|202309|0|51|Shop||King|Shop|A furious King swipes the chess pieces off the board and gives up.
gS9D26RRQPKykto48k3t|King Chess Think||61.5|50|133.6|202309|0|51|Shop||King|Shop|The King lifts a finger and thinks about his next move behind four blue pawns.
VcRTsz6v72ZqR8QKRTci|Royal Recruit Evo Wake Up|n|65.4|50.5|132.5|202309|0|51|Pass Royale||Royal Recruit|Pass Royale|An evolved Royal Recruit hides in his barrel with a spear and shield, half awake.
PkddNeegupamccqHxVoS|King Red Button||51.5|44.6|148.9|202309|0|51|Shop|A Samsung collaboration, with their folding phones.|King|Shop|The King grins and is about to press a big red button on his phone.
5GiA1kXmb5e5AXy9LJZm|King Unfold||57.1|45|139.6|202309|0|51|Shop|A Samsung collaboration, with their folding phones.|King|Shop|A phone folds open with the King cheering on the screen.
DMRSNfggoznb5EwgBCwt|Archer Evo Braid|n|62|51|132.5|202311|0|53|Pass Royale, event or offer||Archer|Limited offer or event|The evolved Archer smirks and clenches her fists, with her pink hair in a braid.
2ty5QJqsomsbfi5xJxWj|Little Prince Attack||69|50.5|133|202311|0|53|Shop offer or event||Little Prince|Limited offer or event|The Little Prince shouts with his fist raised on top of his guardian.
g1iad4L5ieHZVBBV2udr|Little Prince Taunt||62.5|50.5|132.5|202311|0|53|Shop offer or event||Little Prince|Limited offer or event|The Little Prince sticks out his tongue in front of his guardian.
Gnia7X5qkN1BZbgerTnT|Goblin Boo Hoo||48|23|160.6|202312|0|54|Shop offer or event||Goblin|Limited offer or event|A sad Goblin rubs his fists by his eyes to mock a crybaby.
QaT8M7sht4bGXJcn3WKQ|Goblin Grinch||48|40.6|160.6|202312|0|54|Shop offer or event||Goblin|Limited offer or event|A Goblin in a Santa hat creeps forward with an evil grin, like the Grinch.
i7MCE2m7j9LEPSG9T8m8|Ice Spirit Evo Sword Freeze|n|61|51|132.5|202312|0|54|Pass Royale||Ice Spirit|Pass Royale|The evolved Ice Spirit lifts a sword made of ice over its head.
PmsrdkjT8VvQpHnB9chk|Lumberjack Clashmas||60.4|50|134.1|202312|0|54|Shop offer or event||Lumberjack|Limited offer or event|The Lumberjack has a snowy beard, a carrot nose and a candy cane.
yhrtXpdyXemcUWNj9ibn|Lumberjack Cheers||50.2|25|158.6|202312|0|54|Shop offer or event||Lumberjack|Limited offer or event|The Lumberjack raises a glass of pink elixir and winks.
zoQjBWNbGxegif1ge7w6|Valkyrie Evo Axe Rise|n|59.9|47.8|136.8|202401|0|55|Pass Royale||Valkyrie|Pass Royale|The evolved Valkyrie frowns and lifts her axe above her head.
6eEA2b6phUCmrYfy2tGv|Valkyrie Evo Reveal||59.4|49.4|134.6|202401|0|55|Shop offer or event||Valkyrie|Limited offer or event|The evolved Valkyrie sweeps her hair aside and shows her purple eyes.
7fcRVRo63m1pYoB2h7pG|Valkyrie Evo Hairspin||52.1|33.1|152.9|202401|0|55|Shop offer or event||Valkyrie|Limited offer or event|The evolved Valkyrie spins so fast that her orange hair covers her face.
1mL9hz5w31ipppkqMtA4|Cannoneer Boom||47.4|48.2|161.3|202401|0|55|Shop offer or event||Cannoneer|Limited offer or event|The Cannoneer smiles with a sooty cannon brush on his shoulder.
x8VnBPRj7VsoBj1f4ev3|Cannoneer Lever|n|46.7|31.9|161.9|202401|0|55|Pass Royale, event or offer||Cannoneer|Limited offer or event|The Cannoneer smiles and reaches for a lever with a big red knob.
XCvGsvZBt6grNiejZbPu|Cannoneer Pyro||51.2|40.2|152.9|202401|0|55|Shop offer or event||Cannoneer|Limited offer or event|The Cannoneer's goggles light up orange from a fire in front of him.
mqcJpkf3LimStqoozw6s|Bomber Evo Bomb Heart|n|55.9|41|142.6|202402|0|56|Pass Royale||Bomber|Pass Royale|The evolved Bomber's spiked bomb with its fuse burning, right before it bursts into a heart.
r3KFwmwWT3W6NYubqxWc|Bomber Evo Boom Glasses|n|46.7|37.2|162.5|202402|0|56|Pass Royale, event or offer||Bomber|Limited offer or event|An evolved Bomber wears golden glasses that spell the word BOOM.
TBWVz7WcLzZMERCFxPLA|Wall Breakers Evo Kamikaze||47.4|43.2|161.3|202402|0|56|Shop offer or event||Wall Breakers|Limited offer or event|An evolved Wall Breaker yells with a lit stick of dynamite in each hand.
AqVLRMB1esnyCoGo2hJb|Wall Breakers Evo Lovepocalypse||60.7|50.5|134.6|202402|0|56|Shop offer or event||Wall Breakers|Limited offer or event|Two evolved Wall Breakers hold hands as a heart-shaped explosion goes off behind them.
rjWmJQ5z117ge8AG3Jna|Electro Giant Party Cake||50.3|39.6|153.6|202403|0|57|Shop offer or event|The number eight candle marks the game's 8th birthday.|Electro Giant|Limited offer or event|The Electro Giant holds a pink birthday cake with a glowing number 8 candle.
mkUYvV7Eg5aox9z63ewN|Electro Giant Zap Drink|n|53.2|42.2|149.5|202403|0|57|Pass Royale||Electro Giant|Pass Royale|The Electro Giant drinks straight from a sparking bottle.
MeG7p1kTMwLMBfP44Wv3|Goblin Zap Dance||56.7|48.2|142.6|202403|0|57|Shop offer or event||Goblin|Limited offer or event|A Goblin in a party hat and glowing glasses dances with a drink in each hand.
c5V3x4Af3VDSPwsLPahN|King Sweating|n|61.5|49.4|135.2|202403|0|57|Pass Royale, event or offer|Arrived when the game turned 8.|King|Limited offer or event|The King panics and wipes the sweat off his face with a cloth.
KmKCBwZ2vUntAsh9gZGN|King Zap Crown||60.4|50.5|134.1|202403|0|57|Shop offer or event||King|Limited offer or event|The King laughs with static hair as his crown floats above his head.
4CAV5wxPxhkRnBBrg32N|Dagger Duchess Bored||47.4|37.5|161.3|202404|0|58|Shop offer or event||Dagger Duchess|Limited offer or event|The Dagger Duchess leans on her hand and twirls a dagger out of boredom.
P9UyXn5Rxspe8DYn1YcC|Dagger Duchess Heartslash||61|50.5|133.6|202404|0|58|Shop offer or event||Dagger Duchess|Limited offer or event|A dagger cuts straight through a pink heart.
9NC5zAkLswkbdUUuWcxC|Dagger Duchess Menacing||61.5|50|133.6|202404|0|58|Shop offer or event||Dagger Duchess|Limited offer or event|The Dagger Duchess fans out her daggers like a hand of cards.
jA8AmntFX34NjP8Wk5mD|Princess Go Ahead|n|60.7|50.5|133.6|202404|0|58|Pass Royale, event or offer||Princess|Limited offer or event|The Princess rests her chin on her hands and waits to hear more.
wFswKEkYCbdYDEhGob1p|King Squad Spiral|n|47.8|42|154.3|202405|0|59|Pass Royale, event or offer|A crossover with Supercell's game Squad Busters.|King|Limited offer or event|The King from Squad Busters laughs and raises his fist in front of a pink spiral.
LZPB8msdRKmg3kYEzdtS|King Squad Baby|n|49.7|38.1|157.2|202405|0|59|Pass Royale, event or offer|A crossover with Supercell's game Squad Busters.|King|Limited offer or event|The King as a baby cries in an oversized crown.
t3KCy3kQL3FtXjcHNmYn|Ghost King Not Pass|n|48|44.3|160|202405|0|59|Pass Royale, event or offer|Copies Gandalf's big stand from The Lord of the Rings.|Royal Ghost|Limited offer or event|The Royal Ghost raises a sword and a staff to block the way.
7xbNgCiHwXJxMBYexqYs|Hog Rider Think||59.3|48.3|138.5|202405|0|59|Shop offer or event||Hog Rider|Limited offer or event|Hog Rider taps his temple and smiles, like the Roll Safe meme.
5xCzQBhSRnMU6Z5CpU9J|Wizard Evo Kame|n|32.1|35.4|176.6|202405|0|59|Pass Royale||Wizard|Pass Royale|The evolved Wizard cups his hands and charges a fireball, like a Kamehameha in Dragon Ball.
ri1RRCzYVn6UeWUiigoc|Wizard Evo Magic||46.2|36.4|155.7|202405|0|59|Shop offer or event||Wizard|Limited offer or event|The evolved Wizard waves his hand and makes sparkles appear.
dX49JgGy2iCXTyWBtPoU|King Void|n|58.7|44.4|140.2|202405|0|59|Pass Royale, event or offer||King|Limited offer or event|The King glows red with blank eyes, taken over by dark magic.
4aA5tWgcfNNSNhqo3oAC|Bowler Sus|n|60.7|48.3|137.4|202406|0|60|Pass Royale, event or offer|The face comes from the "Not sure if" scene in Futurama.|Bowler|Limited offer or event|Bowler narrows his eyes and doesn't believe a word you say.
GFSM7JTmWJNjdDxW97pN|Goblin Barrel Evo Dance|n|57.2|49.4|136.8|202406|0|60|Pass Royale||Goblin Barrel|Pass Royale|The stuffed Goblin from the evolved Goblin Barrel dances with a knife and button eyes.
FbdSHTDSZemyVeRM2y6t|King Hide||62|49.4|134.1|202406|0|60|Shop offer or event||King|Limited offer or event|A wide-eyed King squeezes into a narrow gap, surrounded by green cracks of light.
zaaVvu2uHqHk8ndjJ4Lz|Goblin Queen Thumbs Down|n|47.4|51.3|161.3|202406|0|60|Pass Royale, event or offer|Came with the big Goblin World update.|Goblin Queen|Limited offer or event|The Goblin Queen grins nastily and turns both thumbs down.
3LTQXM4TzbS7YwhjEhcP|Goblin Queen Laugh|n|59|49.4|137.4|202406|0|60|Pass Royale, event or offer|Came with the big Goblin World update.|Goblin Queen|Limited offer or event|The Goblin Queen laughs at you with her mouth wide open.
qCGvcFfKA3ESrM5jr326|Goblin Queen Angry|n|57.3|47.1|141.4|202406|0|60|Pass Royale, event or offer|Came with the big Goblin World update.|Goblin Queen|Limited offer or event|The Goblin Queen turns red with rage and blows steam out of her head.
icPiMc2cXQpsBTW8Gi2x|Goblin Queen Cry|n|59.3|48.9|137.4|202406|0|60|Pass Royale, event or offer|Came with the big Goblin World update.|Goblin Queen|Limited offer or event|The Goblin Queen cries two waterfalls of tears.
F4SEpxEgprS3ozFZmpyD|Goblin Drill Evo||57.8|49.4|134.6|202407|0|61|Shop offer or event||Goblin Drill|Limited offer or event|The evolved Goblin Drill shakes and puffs out smoke.
4mRadRV4Cqpm7gk3VfL3|Barbarian Toilet Paper||46.7|21.7|161.9|202407|0|61|Shop offer or event|Arrived in the same season as another bathroom joke, Hog Flush.|Barbarian|Limited offer or event|A Barbarian hands you his sword with a roll of toilet paper on the blade.
xWiY9UnhxpshGjgXZ15r|Goblin Giant Evo Parade|n|62|50.5|132.5|202407|0|61|Pass Royale||Goblin Giant|Pass Royale|Goblins throw up their arms on top of the evolved Goblin Giant while confetti falls.
wYbHP3GXnHka76g8E5Kn|Skeleton Tears Pool|n|47.4|49|161.3|202407|0|61|Pass Royale, event or offer||Skeleton|Limited offer or event|A skeleton lies on its back in a pool of its own tears.
5JLeBG2xyq4owmhnWiyA|Hog Flush||58.9|50|133.6|202407|0|61|Shop offer or event|Arrived in the same season as Barbarian Toilet Paper.|Royal Hogs|Limited offer or event|A Hog sits on a toilet and pulls the chain with a blank stare.
YmxSXSpPJ4vEfXTaGAUc|Goblin Cage Evo Break Free|n|47.4|41.9|161.3|202408|0|62|Pass Royale||Goblin Cage|Pass Royale|The evolved Goblin Brawler roars as he breaks out of his cage.
eueiJnMitAUxKCAx6Xcu|Goblin Cage Evo Flex||43.4|39.2|158.6|202408|0|62|Shop offer or event||Goblin Cage|Limited offer or event|A green arm flexes a bicep with the word EVO on it.
Q7zWmMjmYkRF1BevZv7Q|Goblin Bush Tiki Dance||61.7|50|134.1|202408|0|62|Shop offer or event||Suspicious Bush|Limited offer or event|A Goblin dressed in leaves does a tiki dance with his eyes closed.
QM83FdTqMF4cCNPzto41|Goblin Bush Chillin|n|60.4|49.4|134.1|202408|0|62|Pass Royale, event or offer||Suspicious Bush|Limited offer or event|A Suspicious Bush relaxes in sunglasses and flowers with a cold drink.
N9MG1YkF4MKsR1icDrME|Electro Dragon Evo Spark Play|n|30.5|4.8|178.9|202410|0|64|Pass Royale||Electro Dragon|Pass Royale|The evolved Electro Dragon plays with a ball of lightning between its claws.
8E9VMGUp6ekxaU82oNSb|Goblinstein Bolt Screw|n|60.2|49.4|134.6|202410|0|64|Pass Royale, event or offer||Goblinstein|Limited offer or event|Goblinstein's monster scratches its head and drools, unable to think.
1AcH1jFSP9wbLcCnD9Gn|Goblinstein Hats Off|n|60.7|49.4|134.1|202410|0|64|Pass Royale, event or offer||Goblinstein|Limited offer or event|Goblinstein's monster politely lifts the top of its head and shows its brain.
KcLSetBTTtoaNWsAAEAi|Goblinstein Scary|n|61|49.4|134.1|202410|0|64|Pass Royale, event or offer||Goblinstein|Limited offer or event|Goblinstein's monster wakes up in the dark with glowing eyes and sparks above its head.
S8issmiCKVNhhtEhZeYk|Goblinstein Doctor Evil Laugh|n|60.4|50|133.6|202410|0|64|Pass Royale, event or offer||Goblinstein|Limited offer or event|Goblinstein's doctor cackles as he pulls the lever on his machine.
uU5iHpv1fWm8AU4Wc63a|Grrr|n|47.4|57.8|161.3|202410|0|64|Pass Royale, event or offer||Text|Limited offer or event|The word GRRR! in red letters with steam blowing out of it.
PHJaoTGkitxzHnSzAS7b|Barbarian Banjo||64.3|50.5|133|202411|0|65|Shop offer or event|The cowboy outfit matches the season's Wild West theme.|Barbarian|Limited offer or event|A Barbarian in a cowboy hat plays a tune on his banjo.
CXGRtrqKKmmMRDNVxAJe|Cannon Evo Cheerful Heart|n|61.5|50.5|133|202411|0|65|Pass Royale, event or offer||Cannon|Limited offer or event|The evolved Cannon fires a puff of pink smoke shaped like a heart.
af97VAEFdw38Fx6YVAdf|Hog Rider Sunset|n|47.4|43.6|161.3|202411|0|65|2v2 League||Hog Rider|Ranked|Hog Rider rides off in front of a huge yellow sun in the desert.
RuU71WXro7qNkC88EtTG|Lumberjack Western|n|55.2|44.7|145.7|202411|0|65|Pass Royale, event or offer||Lumberjack|Limited offer or event|The Lumberjack squints with a twig in the corner of his mouth, like a cowboy before a duel.
DEBwc2Y6ZycKhwtNcVWK|Musketeer Evo Shoot In Range|n|46.7|25.3|161.9|202411|0|65|Pass Royale||Musketeer|Pass Royale|Golden crowns are lined up like cans at a shooting range, and one is hit.
VdCyfij7BaBpGDKi6aow|Snowball Evo Rolling Down|n|62.8|50|134.1|202412|0|66|Pass Royale||Snowball|Pass Royale|A giant evolved Snowball rolls by with troops stuck in it.
zvbtf3utK2ArSVYJ6Rc6|Hog Rider Jingle Bells||57.6|50|133.6|202412|0|66|Shop offer or event||Hog Rider|Limited offer or event|Hog Rider and a Hog in antlers sing carols together by candlelight.
HzSLbLiDJQGcMSD6uvVN|Chef Rollup Sleeves|n|55.5|43.1|145|202412|0|66|Pass Royale, event or offer||Royal Chef|Limited offer or event|The Royal Chef grits his teeth and rolls up his sleeve to get to work.
iJ3jMUN5srtwRL9NvtRS|Goblin Challenge 2024|n|54.2|42.9|148.2|202412|0|66|20-win challenge||Goblin|Challenge or tournament|A Goblin painted half red and half blue cheers inside a golden cup marked with a 20.
Dj4PHL8uFbd3PWX8sXL2|Firecracker Warmup|n|58.6|50.5|133|202412|0|66|Pass Royale, event or offer||Firecracker|Limited offer or event|Firecracker warms up by a small fire in a knitted hat and scarf.
ZnHisQiJK1MdHwQ6mDeY|Chef Chefs Kiss|n|59.6|48.9|136.8|202412|0|66|Pass Royale, event or offer||Royal Chef|Limited offer or event|The Royal Chef kisses his fingers to say the dish is perfect.
aeWByJhi8SXHpNa15SVx|Little Prince Wink||47.9|36.6|160.2|202501|0|67|Shop offer or event|Shown in November 2023 but not released until January 2025.|Little Prince|Limited offer or event|The Little Prince winks and points a finger at you.
3oSzc2DvDimohwv12EZr|Dart Goblin Poison Fireworks|n|52.8|35.4|147.6|202501|0|67|Pass Royale||Dart Goblin|Pass Royale|Purple poison smoke from a firework forms a skull.
41WZNpXWzgHMwecbjASh|Heheheha|n|46.7|44.6|161.3|202501|0|67|Pass Royale, event or offer||Text|Limited offer or event|The King's laugh written out as HE HE HE HA, with a crown on top.
fdRvxwFcA3f9ZqBgj451|King Share Cry||62|51|132.5|202501|0|67|Shop offer or event||King|Limited offer or event|The King wipes his big wet tears with a tissue.
bCmyXKRrSBqrZqZRV2zX|Rune Giant Big Laugh|n|47.4|36.2|161.3|202501|0|67|Pass Royale, event or offer||Rune Giant|Limited offer or event|The Rune Giant throws her head back and laughs with her mouth wide open.
LkDC8rZTzFtitwTjR7HZ|Rune Giant Buff Power|n|58.2|45|138.5|202501|0|67|Pass Royale, event or offer||Rune Giant|Limited offer or event|The Rune Giant covers her eyes with a hammer that glows with her rune.
puUnWPbHFTFbiciHbfPH|Rune Giant Tooth Pick|n|47.4|39.4|161.9|202501|0|67|Pass Royale, event or offer||Rune Giant|Limited offer or event|The Rune Giant picks her teeth with a knife that looks tiny in her hand.
WMJ7kFGnJVmEjzHHCAtX|Yeah|n|47.4|40|161.3|202501|0|67|Pass Royale, event or offer||Text|Limited offer or event|The word YEAH! in pink letters with confetti around it.
Fee5xYcDsh2Ae4WLDHHD|Balloon Birthday|n|61.5|50.5|133|202503|0|69|Pass Royale, event or offer|Celebrated Clash Royale's 9th birthday.|Balloon|Limited offer or event|A skeleton waves from a hot-air balloon marked with a 9 while confetti falls.
U3pXT4BdrEYrYq19umri|Barbarian Bust|n|61.2|46.7|136.8|202503|0|69|Pass Royale, event or offer||King|Limited offer or event|A white marble bust of a stern, bearded king with a golden crown.
QKdgs9D8NWYa3riB9y8d|Hunter Evo Netdrop|n|47.4|60.6|160.6|202503|0|69|Pass Royale||Hunter|Pass Royale|The evolved Hunter grins and throws out his net.
wzFhmmYxqrLLswBNHcB4|King Classic Icon Duel|n|60.7|48.9|134.6|202503|0|69|Pass Royale, event or offer||King|Limited offer or event|The Blue King and the Red King face off with lightning between them, like a loading screen.
zYXf9JdxHGr3pYv9x2pS|King Classic Icon Scream||61.7|50.5|132.5|202503|0|69|Shop offer or event||King|Limited offer or event|The King screams just like he did on the game's old app icon.
jsmnnT9Z8mF79QiwDcsW|King Rocket Ride|n|59.6|50.5|136.8|202503|0|69|Pass Royale, event or offer||King|Limited offer or event|The King points forward as he rides a flying rocket marked with a 9.
kfAcDLv3QQ3kdmwXZZpW|Boss Bandit Grenade|n|61.5|44.5|139.1|202504|0|70|Pass Royale, event or offer||Boss Bandit|Limited offer or event|Boss Bandit winks and tosses a lit bomb over her shoulder.
eaYZq76JH8XhmCiVMMif|Boss Bandit Focus|n|56.7|46|142.6|202504|0|70|Pass Royale, event or offer||Boss Bandit|Limited offer or event|Boss Bandit closes her eyes and holds a finger to her lips while petals blow past.
ZDxy8ck5rWGpcdqLDSNR|Boss Bandit Payback Time||61.5|50.5|133|202504|0|70|Shop offer or event||Boss Bandit|Limited offer or event|Boss Bandit rests a bat on her shoulder and is ready for payback.
KKHyXLGsLrBGnfApS58T|Executioner Evo Anger|n|61.2|50.5|133.6|202504|0|70|Pass Royale, event or offer||Executioner|Limited offer or event|The evolved Executioner growls with clenched fists, glowing eyes and drool on his lip.
nMJGY2S7LGsia7pqY4pX|Executioner Evo Taste of Revenge|n|61.5|50.5|133|202504|0|70|Pass Royale||Executioner|Pass Royale|The evolved Executioner licks the pink elixir off his axe.
6TurNxmpZ5Gx3UML5oxn|Princess Yo Chill|n|61.5|50|133|202504|0|70|Pass Royale, event or offer||Princess|Limited offer or event|The Princess closes her eyes and puts a finger to her lips to say relax.
1jhc67NMQX5HATtg2ATi|Nope||47.4|44.9|161.3|202504|0|70|Shop offer or event||Text|Limited offer or event|A finger wags in the middle of the word NOPE.
5iCTWE6UbXJFGSwZF3d7|Lumberjack Bottle||57.5|44.3|142.6|202505|0|71|Shop offer or event||Lumberjack|Limited offer or event|An axe smashes into a bottle of pink elixir.
YjeA2iT63k9iyKNN2tu4|Skeleton Biting Nails|n|61.7|51|132.5|202505|0|71|Pass Royale, event or offer||Skeleton|Limited offer or event|A sweating skeleton bites its nails until the bits fly off.
HGXozGFsmeeLziHkryLt|Witch Skeleton Rise|n|54.9|44.2|145|202505|0|71|Pass Royale, event or offer||Witch|Limited offer or event|The Witch's staff glows while skeleton hands rise from the ground around it.
NRtcrTukHwcWSMhckn4n|Witch Evo Scary Shadow|n|47.4|42.5|161.3|202505|0|71|Pass Royale||Witch|Pass Royale|A dark horned shadow with glowing eyes and a sharp grin, all that is seen of the evolved Witch.
uEiCccRqgS7UcfQC6Gfd|Witch Evo Skeleton Heal||59.6|48.9|136.8|202505|0|71|Shop offer or event||Witch|Limited offer or event|The evolved Witch closes her eyes peacefully under her horned golden mask.
HwjXC3prkEbqC8WnzzZ2|Witch Evo Skull Treasure||61.5|50.5|133|202505|0|71|Shop offer or event||Witch|Limited offer or event|A skeleton is stacked on a pile of skulls and clutches a glowing purple gem.
L7cbMyqNAAMxyhW8qhL1|Witch Evo to Win or Not to Win||62|51|132.5|202505|0|71|Shop offer or event||Witch|Limited offer or event|A hand holds up a crowned skull, like Hamlet asking whether to be or not to be.
jYSUdUi53RZW5QfdRcPD|Text Ellipsis||46.7|44.6|161.9|202506|0|72|Shop offer or event||Text|Limited offer or event|Three golden dots, for when you have nothing to say.
UtNfyKmeCMCbi5GNfjyT|Text Interrogation||47.4|45.7|161.3|202506|0|72|Shop offer or event||Text|Limited offer or event|Three question marks in turquoise, purple and yellow.
KyzH8daiRo9f1564btkb|Inferno Dragon Evo Crown Melt||52.7|35.9|148.2|202506|0|72|Top 25 in the Mega Draft Global Tournament|One of the rarest in the game: in September 2025 none of the top 1,000 collectors owned it.|Inferno Dragon|Challenge or tournament|A beam of fire melts a golden crown into nothing.
rxaoCum5qUrF6iUbEg93|Inferno Dragon Evo King of the Tower|n|58.6|37.3|146.3|202506|0|72|Pass Royale||Inferno Dragon|Pass Royale|The evolved Inferno Dragon sits on top of a tower and fires its beam at the sky.
Uf5wVjowti4cvonzYHkJ|Baby Dragon Taming||47.4|38.2|161.9|202506|0|72|Shop offer or event||Baby Dragon|Limited offer or event|An untamed Baby Dragon snorts smoke and bares its teeth.
WKPHHaXPc6Chfz2DGP3s|Inferno Dragon Evo Hot Tongue|n|57.6|44.9|141.4|202506|0|72|Pass Royale, event or offer||Inferno Dragon|Limited offer or event|The evolved Inferno Dragon has its tongue on fire and fans it to cool down.
89hHxxNZruRG7W79CNGg|Text Exclamation||47.4|40.6|161.3|202506|0|72|Shop offer or event||Text|Limited offer or event|Three big red exclamation marks.
JsE8SXPrkv7SsDpmshrX|Text Bye||46.7|44|162.5|202507|0|73|Shop offer or event||Text|Limited offer or event|A hand in a royal sleeve waves goodbye in front of the word BYE in red letters.
vdqRixAA2RfjMscKB6fp|Text Hi|n|51.5|40.8|152.9|202507|0|73|Pass Royale||Text|Pass Royale|A hand in a royal sleeve waves in front of the word HI! in big blue letters.
bMSjbLB2KoN8p5Cd1CKA|Spirit Empress Beating Sword||44.8|31.1|154.3|202507|0|73|Shop offer or event||Spirit Empress|Limited offer or event|A hand lifts the Spirit Empress's sword as a blue heart beats inside the blade.
axStvmrtn1JNLmEws5pK|Spirit Empress Conflicting Emotions||61|50|134.1|202507|0|73|Shop offer or event||Spirit Empress|Limited offer or event|The Spirit Empress smirks with one eye while the other is in tears.
ayhpVw58XRhQTHm46hC9|Spirit Empress Duality|n|26.8|23.8|200.8|202507|0|73|Pass Royale, event or offer||Spirit Empress|Limited offer or event|The two sides of the Spirit Empress stand back to back, one blue and one gold.
1Dw5U5Gn4yjrqAcoAqV4|Spirit Empress Mood Change||49.8|39.4|156.4|202507|0|73|Shop offer or event||Spirit Empress|Limited offer or event|The Spirit Empress smiles with her eyes closed and holds out her hand, before her mood turns.
znCvH8wx84ZyBxWGrEJY|Spirit Empress Spirit Power||40.4|51.8|175.8|202507|0|73|Shop offer or event||Spirit Empress|Limited offer or event|The Spirit Empress spreads her blue spirit wings and stares with one orange and one blue eye.
kRm36C2KdRDUp8Cmmw8g|Barbarian Evo||55.5|44.2|145|202507|0|73|Shop offer or event||Barbarian|Limited offer or event|The evolved Barbarian points at you in a stars-and-stripes bandana and goggles.
qHRbHZxrFZExfYizQ5ns|Golden Knight Mewing||58.5|47.8|138.5|202507|0|73|Shop offer or event||Golden Knight|Limited offer or event|The Golden Knight closes his eyes, lifts his chin and traces his jawline with a finger.
kiAE5XHAXLtYDVGp7KPp|Tesla||47.4|35.6|161.3|202508|0|74|Shop offer or event||Tesla|Limited offer or event|Goblins are thrown off a Tesla tower as it zaps them.
zx1FvfRTPGi1pE8NxyJE|Furnace Lava Tears|n|61.5|50.5|133.6|202508|0|74|Pass Royale||Furnace|Pass Royale|The Furnace cries streams of glowing lava.
EAaSbVsgn4MAwsbKJWFY|Furnace Lock In||57.9|49.9|140.2|202508|0|74|Shop offer or event||Furnace|Limited offer or event|The Furnace ties on a headband, ready to take the match seriously.
uKNvBt8BJejFoW274HB6|Furnace Boiling Pot||46.7|54.7|162.5|202508|0|74|Shop offer or event||Furnace|Limited offer or event|The Furnace boils over, blowing steam out of both sides under its lid.
qSjLnb3X5AP7PxQeEWAw|Wizard Evo Evil Laugh||40|29.3|178.8|202508|0|74|Shop offer or event||Wizard|Limited offer or event|The evolved Wizard crosses his arms and throws his head back in an evil laugh.
U8reLmGC2CDbZrAPA9nT|Baby Dragon Fire Break||33.5|28.1|177.9|202509|0|75|Shop offer or event||Baby Dragon|Limited offer or event|A green dragon egg cracks and bursts open in flames.
Va3d53Nta5qV9mGCXqPc|Baby Dragon Evo Tail Wagging||49.4|38|157.9|202509|0|75|Shop offer or event||Baby Dragon|Limited offer or event|The evolved Baby Dragon looks back over its shoulder and wags its tail.
xzefku3LdeVgFy97LXKk|Baby Dragon Evo Cute Yawn|n|47.4|45|161.3|202509|0|75|Pass Royale||Baby Dragon|Pass Royale|The evolved Baby Dragon yawns with its mouth wide open and eyes squeezed shut.
sAmcncS3FSeW3WtiLSaA|Baby Dragon Evo Beware||59.2|46|141.4|202509|0|75|Shop offer or event||Baby Dragon|Limited offer or event|A yellow warning sign with a Baby Dragon on it stands in the middle of a fire.
ahDEKk1MjJFr4joRW9jj|Vines Heart|n|61|50|134.1|202509|0|75|Vines bundle in the Shop||Vines|Shop|Two thorny vines grow together into the shape of a heart.
GJQAz8s84zxJHPpSAohS|Baby Dragon Evo Face Lick||46.7|38.2|162.5|202509|0|75|Shop offer or event||Baby Dragon|Limited offer or event|The evolved Baby Dragon gives the King a big wet lick across the face.
GZfDDNzuaZzDfWC6AkCs|Vines Laugh|n|49|38|157.9|202509|0|75|Pass Royale, event or offer||Vines|Limited offer or event|The Vines twist into a face with one eye and laugh at you.
Q6pbR4LC438XFw7QVeBC|Skeleton Kiss|n|47.4|40|161.3|202510|0|76|Pass Royale||Skeleton|Pass Royale|A band of skeletons in black and white face paint poses like the rock group Kiss.
NifSDLacDrvdFTK2tQsu|Electro Wizard Mercury||52.6|41.6|150.2|202510|0|76|Shop offer or event||Electro Wizard|Limited offer or event|The Electro Wizard sings into a microphone with his fist in the air, in Freddie Mercury's famous pose.
VS4LVVJbUTL6Hjah3FuZ|Skeleton Army Evo Helmet Cleaning||61|50|134.1|202510|0|76|Shop offer or event||Skeleton Army|Limited offer or event|The Skeleton General takes off its helmet and polishes it.
c6qoTkQUNGUhFhkWuJnD|Royal Ghost Evo Cooper|n|47.4|38.7|161.3|202510|0|76|Pass Royale, event or offer||Royal Ghost|Limited offer or event|The Royal Ghost wears a top hat with a skull and black face paint, like shock rocker Alice Cooper.
TXZn2xmvTSdVfzoJKnA7|Skeleton Army Evo Immune||55|50|133.6|202510|0|76|Shop offer or event||Skeleton Army|Limited offer or event|The Skeleton General folds its arms and ignores the arrow stuck in its helmet.
wykkm92GZHAzHXDU5BpV|Royal Ghost Evo Vanish|n|60.7|50.5|133|202510|0|76|Pass Royale, event or offer||Royal Ghost|Limited offer or event|The evolved Royal Ghost puts a finger to his lips before he fades away.
9MYYBVw8yvszoLF4QBWF|Royal Ghost Evo Thinking||61.5|50.5|133|202510|0|76|Shop offer or event||Royal Ghost|Limited offer or event|The evolved Royal Ghost strokes his long beard and thinks hard.
HyRgJKCcMA61tFrVNUkY|Skeleton Army Evo Skull Down||61|50.5|133.6|202510|0|76|Shop offer or event||Skeleton Army|Limited offer or event|The Skeleton General folds its arms and stares with glowing purple eyes under a helmet.
vt6ub7LtquZiQzEfGBRQ|Barbarian Horns Hand|n|44.8|17.2|166.5|202510|0|76|Pass Royale, event or offer||Barbarian|Limited offer or event|A Barbarian's hand throws the rock horns under red and blue stage lights.
NK5rQmBrekVbJ9j1a6M6|Ghost Boo||58.7|51|138.6|202510|0|76|Shop offer or event||Royal Ghost|Limited offer or event|The Royal Ghost glows green and shouts BOO at you.
YsAnLmMtM5qVCmDEwV5H|King Handshake||47.2|72.6|161.6|202510|0|76|Shop offer or event||King|Limited offer or event|Two royal fists in blue sleeves meet in a hard fist bump.
Semtp4LgfYcp8SvHvWpK|Royal Hogs Evo Porco||61.2|50|133|202511|0|77|Shop offer or event||Royal Hogs|Limited offer or event|An evolved Royal Hog with a pilot's moustache strokes its chin like the hero of Porco Rosso.
Dyabqdgg6DtscFZDzgua|Musketeer Anime Shocked||61.5|50.5|133|202511|0|77|Shop offer or event||Musketeer|Limited offer or event|The Musketeer's face goes dark and her jaw drops in full anime shock.
HVtYRb3q11uVpharys8v|Musketeer Anime Take Aim||56.7|46|142|202511|0|77|Shop offer or event||Musketeer|Limited offer or event|The Musketeer aims her gun straight at you in a dramatic anime pose.
61jcJc7uUCAns63dF1Et|Royal Hogs Evo Phone||64.9|50|133|202511|0|77|Shop offer or event||Royal Hogs|Limited offer or event|An evolved Royal Hog calls you on a phone, and you can choose to answer or hang up.
kn9vXZJ3PfHa5E8Uiu5j|Royal Hogs Evo Flying||46.7|41.4|162.5|202511|0|77|Shop offer or event||Royal Hogs|Limited offer or event|An evolved Royal Hog floats past on its tiny wings, lying on its side with a smile.
cwuWyVs998qjarsphSki|Musketeer Anime Crying||61.2|50|133.6|202511|0|77|Shop offer or event||Musketeer|Limited offer or event|The Musketeer's big anime eyes fill with tears as her mouth trembles.
n97T2we7XxTCJeAcYJH1|Musketeer Anime Kawaii||57.2|39.8|143.8|202511|0|77|Shop offer or event||Musketeer|Limited offer or event|The Musketeer blushes, closes her eyes and makes two peace signs with hearts around her.
aR69bNkUHufce3pTs7TS|Royal Hogs Evo Nyan Hog|n|-3.4|27.7|212.2|202511|0|77|Pass Royale||Royal Hogs|Pass Royale|An evolved Royal Hog flies by with a rainbow trail behind it, like Nyan Cat.
MeRaDVZLgUy8riAq1SMx|Mini P.E.K.K.A Hero Siren|k|47.3|40.7|181.2|202511|0|77|Crystals Market (20,000 Crystals)||Mini P.E.K.K.A|Crystals Market|Hero Mini P.E.K.K.A shines a yellow beam from its eye like a lighthouse.
vqirRKomm94GFRVaGLEV|Knight Hero Sweat Off|k|52.5|40.9|152.2|202511|0|77|Crystals Market (20,000 Crystals)||Knight|Crystals Market|Hero Knight squints with tired eyes and wipes the sweat off his forehead.
K9ANb7kQKtqPXNkYR8fw|Musketeer Hero Gotcha|k|49.1|43.5|146.9|202511|0|77|Crystals Market (20,000 Crystals)||Musketeer|Crystals Market|Hero Musketeer winks and shoots a golden heart with her finger.
GQFtJQwPEaEYDexizhSn|Giant Hero Shoryuken|k|50.1|37.9|145.7|202511|0|77|Crystals Market (20,000 Crystals)||Giant|Crystals Market|Hero Giant jumps into a glowing uppercut, like the famous move from Street Fighter.
ZhyNYmyonG2SYpJtnYuj|Goblin L Dance||61.2|50.5|133.6|202512|0|78|Emote shop (paid offer)||Goblin|Shop|A Goblin holds an L to his forehead and kicks his legs in the Take the L dance.
5UscA9tUkunSpCdVR6wk|Giant Hero Come to Me|n|47.4|42.5|161.3|202512|0|78|Shop bundle||Giant|Shop|Hero Giant waves you closer with both golden gauntlets and a cocky smile.
hqZ7pGbAU7LyCTiz9MNx|Golem Sneaky||62.5|50.5|133|202512|0|78|Emote shop (paid offer)||Golem|Shop|The King smiles with his eyes closed while a dark Golem sneaks up behind him.
rsM9g81Avs78dB93NTjo|Golem Sus Rock||62|50|133.6|202512|0|78|Shop offer or event||Golem|Limited offer or event|The Golem lifts one eyebrow and stares with a look of pure suspicion.
XzwnM8Nij4YNVv7nvJUj|Giant Hero Xmas Tree Ball||61.2|50.5|133.6|202512|0|78|Ranked, League 2||Giant|Ranked|Hero Giant's golden fist grips a red Christmas ball with a green tree on it.
4gtFPKPmrHA9tdcMzZWR|Knight Hero Moustache Dance|n|48|48.8|161.3|202512|0|78|Shop bundle||Knight|Shop|Hero Knight spreads his arms and dances as his moustache hangs all the way down to his belly.
WaMNgqUfmyLt4vsPKLg4|Knight Hero Santa Dance||61.2|50|133.6|202512|0|78|Season chest event||Knight|Event|Hero Knight gets stuck in a chimney in a Santa outfit with both arms in the air.
EsgRvHD318VSnbxJfCSP|Knight Hero Shield Charge||47.4|49.5|161.3|202512|0|78|Shop offer or event||Knight|Limited offer or event|Hero Knight charges forward behind his golden shield with his sword raised.
vHgjyzbSVtZ7a9PPp4oy|Xbow Xmas||47.4|36.2|161.3|202512|0|78|Event||X-Bow|Event|An X-Bow is seen as a black shadow wrapped in Christmas lights.
xgtEJoXaMDCv5EGrFaLC|Mini P.E.K.K.A Hero Pancake Slash|n|54|37.2|146.9|202512|0|78|Pass Royale||Mini P.E.K.K.A|Pass Royale|Hero Mini P.E.K.K.A's sword sticks out of the top of a tall stack of pancakes.
VTUGJnmPQGwtheDWmSy5|Mini P.E.K.K.A Hero Switch On||57.6|43.3|140.8|202512|0|78|Season chest||Mini P.E.K.K.A|Event|A brown shadow shows Hero Mini P.E.K.K.A reaching up for the switch.
WUeqBmE1FUjFmaCC6KUB|Musketeer Hero Blow Smoke||61.5|50.5|133|202512|0|78|Supercell Store||Musketeer|Shop|Hero Musketeer leans on her turret with crossed arms while smoke rises from the barrel.
xwR6Zha65SkfgJHneg1b|Musketeer Hero Fire|n|61.2|50.5|133|202512|0|78|Shop bundle||Musketeer|Shop|Hero Musketeer sits behind her turret and keeps a lookout from under her hand.
XLj5AZSRwAvWBk2uB18K|King Thumbs Down|k|56.4|45.4|143.2|202601|0|79|Crystals Market (50,000 Crystals)|The most expensive emote in the Crystals Market.|King|Crystals Market|The King wears a toga and laurel wreath like a Roman emperor and decides your fate with his thumb.
9DSJqiwSgbmuKVDQaf5F|Firecracker Success|k|61.2|50|133.6|202601|0|79|Crystals Market (25,000 Crystals)||Firecracker|Crystals Market|Firecracker purses her lips and clenches her fist, like the Success Kid meme.
5HwH8S19xgPqA1PVxZyy|Ice Golem Hero Blizzard||47.4|62.7|161.3|202601|0|79|Shop offer or event||Ice Golem|Limited offer or event|Hero Ice Golem opens its mouth and blows out a blizzard.
cG7QV7hDXenNEMEP3Kuq|Ice Golem Hero Vanish|k|58.8|47.8|138.5|202601|0|79|Crystals Market (20,000 Crystals)||Ice Golem|Crystals Market|Hero Ice Golem tucks in its golden fists with rosy cheeks, about to disappear.
WEinx6BnDW1kp2PZSD9Y|Goblin Pocket Watch||52.8|40.9|151.5|202601|0|79|Emote shop (paid offer)||Goblin|Shop|An elderly Goblin with white hair and glasses swings a pocket watch at you.
Cyk5Uv3t8F3rhJBqKRbr|Wizard Hero It's Fine|k|66.2|49.4|135.2|202601|0|79|Crystals Market (20,000 Crystals)||Wizard|Crystals Market|Hero Wizard smiles as if nothing is wrong while he burns.
aRv6H54i5Sk4CYcSQTTD|Ice Golem Hero Evil|n|61.5|50.5|133|202601|0|79|Shop bundle||Ice Golem|Shop|Hero Ice Golem grins and raises a golden fist, planning something mean.
m4umZhv3JpGkscHCc7fg|Wizard Hero Pyromaniac|n|27.5|32.9|181.2|202601|0|79|Ranked, League 2||Wizard|Ranked|Hero Wizard relaxes and looks back at a tower he has just set on fire.
XbzCGbtjtdaTPR15L8Ca|Wizard Hero Magic Trick||50.8|39.5|154.3|202601|0|79|Supercell Store||Wizard|Shop|Hero Wizard makes a secret hand sign and raises an eyebrow before his trick.
UtziLUdUA2zLeGX8DuhK|Ice Golem Hero Rise||47.4|57|161.3|202601|0|79|Supercell Store||Ice Golem|Shop|Hero Ice Golem rises out of the snow with its golden fists spread wide.
PhKBLJhsSE4zo9HDo6yc|Wizard Hero Fire|n|51|36.7|152.9|202601|0|79|Pass Royale||Wizard|Pass Royale|Hero Wizard throws up his hands as his whole head bursts into golden flames.
FHJpLJigZqTukQksjsQq|Goblin Hero Knife||61.7|50.5|133|202602|0|80|Ranked, League 2||Goblin|Ranked|Hero Goblin holds a knife in front of his face, splitting it in two.
KXR5fAErvunw338gV7wn|Goblin Hero Head Crush||61.2|50|133.6|202602|0|80|Season chest||Goblin|Event|Hero Goblin's helmet has been knocked over his eyes and coins fly while his tongue hangs out.
753Ujw7953F9oiVPWidV|Goblin Hero Peek|n|61.2|50|133.6|202602|0|80|Pass Royale||Goblin|Pass Royale|Hero Goblin covers his face with both hands but peeks out between his fingers.
7LkjQZ8bNpSfj8ABujgS|Goblin Cheater||61.2|50|133.6|202602|0|80|Crown Chase||Goblin|Event|A Goblin with sleepy eyes puts a finger to his lips to keep his cheating a secret.
KTRBTU2b2vo8j2wVzYdq|Goblin Hero Troll Face||61.2|50|133.6|202602|0|80|Free in the Supercell Store||Goblin|Free gift or code|Hero Goblin shows the huge mocking smile from the classic Trollface meme.
E9ZY1rvDaL9B3Ag8Cafn|Mega Minion Hero Gargoyle||61.5|50.5|133|202602|0|80|Shop offer or event||Mega Minion|Limited offer or event|Hero Mega Minion sits frozen as a grey stone gargoyle.
EbsjR5cpcVHhvV6QdYQR|Mega Minion Hero Ovation||61.2|49.4|133.6|202602|0|80|Season chest event||Mega Minion|Event|Hero Mega Minion takes a bow while roses are thrown from the crowd.
6RABvVBP7JEZBjytmiJr|Mega Minion Hero Scary|n|63|51|132.5|202602|0|80|Shop bundle||Mega Minion|Shop|Hero Mega Minion hides behind its cape with only its glowing eyes showing.
gAodZSQkcUomSMnKdUYm|Mega Minion Hero What|k|61|50|134.1|202602|0|80|Crystals Market (20,000 Crystals)||Mega Minion|Crystals Market|Hero Mega Minion tilts its head with one eye bigger than the other, completely lost.
vKFQpQ2zjfhLvCHLt3Fh|King Birthday||52.1|46.6|141.4|202603|0|81|Shop offer or event|Celebrated Clash Royale's 10th birthday.|King|Limited offer or event|The King wears a party hat and holds a golden balloon shaped like the number 10.
nqqKwtWgK16ihQHmTdpo|Barbarian Barrel Hero Launch||61.2|50.5|133|202603|0|81|Ranked, League 2||Barbarian Barrel|Ranked|You look straight into the barrel and see the Barbarian screaming as he is launched.
8Gx3342x457V7Zp61DSu|Barbarian Barrel Hero Popup|n|51.5|40.8|152.9|202603|0|81|Pass Royale||Barbarian Barrel|Pass Royale|The Barbarian pops out of his barrel with round eyes and an arrow stuck in his golden belt.
iniH3DLzeBi7E3g5BrAa|Barbarian Barrel Hero Self Love||47.4|50.6|160.6|202603|0|81|Shop bundle||Barbarian Barrel|Shop|The hero Barbarian Barrel's Barbarian kisses his own bicep.
8iZvCnSgkS9z6Hovhjg3|King Silly Walk||50.1|43.7|155.7|202603|0|81|Community event||King|Event|The King takes enormous strides with one leg kicked high, like a silly walk sketch.
YyT5LYLT54v8CbU2QZ9m|Magic Archer Hero Crown Grab||61.7|50.5|132.5|202603|0|81|Album event||Magic Archer|Event|Hero Magic Archer holds a golden crown in his hands and looks stone-faced.
9hzyYqKsEi4p9b2VcJwA|Magic Archer Hero Facepalm||61.2|50.5|133|202603|0|81|Shop offer or event||Magic Archer|Limited offer or event|Hero Magic Archer covers his chin with a hand and sweats at what he just saw.
7jGniZJZ6gAdt6WCh5jN|Magic Archer Hero Rainbow Bow|k|43.4|34.9|169.3|202603|0|81|Crystals Market (20,000 Crystals)||Magic Archer|Crystals Market|Hero Magic Archer laughs with glowing eyes while a shining golden bow floats above his head.
3WfXoUmLz8yMTDQ4Je3m|Skeleton Shield Bang||61.5|50.5|133|202603|0|81|Free code||Skeleton|Free gift or code|A skeleton bangs its sword against its wooden shield and yells for a fight.
iwqED8m6JVqiSYpn9b92|Hog Cake||46.8|51|158.9|202603|0|81|Free code|Celebrated Clash Royale's 10th birthday.|Hog Rider|Free gift or code|Hog Rider wears a party hat and hugs a pink cake with a number 10 on top.
q4WAYwux6GaPdWjdSru8|Minion Horde Evo Head Dance|k|61.5|50.5|133|202604|0|82|Crystals Market||Minion Horde|Crystals Market|An evolved Minion smiles stiffly and rocks its head from side to side with empty eyes.
mfuUGHPSZkgi81vJ93EA|Balloon Hero Pop||60.4|50.5|133.6|202604|0|82|Shop offer or event||Balloon|Limited offer or event|An arrow sticks out of the hero Balloon while its skeleton looks worried.
iVWAudXGKhzqherN6QFo|Minion Horde Evo Cough||61|50|134.1|202604|0|82|Shop offer or event||Minion Horde|Limited offer or event|An evolved Minion coughs with its tongue out and its eyes bulging.
9ZbbtZgpUsHnhyL4UqBb|Balloon Hero Mind Blown|n|61.5|50.5|133|202604|0|82|Pass Royale||Balloon|Pass Royale|The skeleton in the hero Balloon holds its head in pure disbelief.
q8Dxe7b7912TZEmR82wY|Minion Horde Evo Trio||61.5|50.5|133|202604|0|82|Shop offer or event||Minion Horde|Limited offer or event|An evolved Minion closes its eyes and sings with a hand stretched out.
w5dBpRDgE8QysEnNsEoo|Egg||56.8|34.9|146.9|202604|0|82|Ranked, League 2||Other|Ranked|A painted Easter egg with zigzag patterns and the King's crown in the middle.
3qLkqeTXsZjvRe94yYQn|Balloon Hero Scary||61.7|50.5|132.5|202604|0|82|Festival Market|A nod to Pennywise the clown from Stephen King's It.|Balloon|Shop|The hero Balloon's skeleton grins in the dark behind its red balloon.
rURUkGV8JozefrFKFAFu|King Begging||61.5|50.5|133|202604|0|82|Shop offer or event||King|Limited offer or event|A ragged King with missing teeth and a crooked crown holds out a tin cup for change.
Fv52Brjn8DpcRhUEQchH|Goblin Easter||88.4|50.7|79.1|202604|0|82|Shop offer or event||Goblin|Limited offer or event|A Goblin with bunny ears looks at you with big puppy eyes and buck teeth.
EzofVd8NMsjV3zcMYUc6|Bowler Hero Awkward||61.5|50.5|133|202605|0|83|Album event||Bowler|Event|Hero Bowler presses his lips together and looks away in an awkward silence.
HNCmK4sroynvz5Wuemjz|Dark Prince Hero Buddies||47.4|41.2|160.6|202605|0|83|Clan Voyage||Dark Prince|Event|Hero Dark Prince and his grinning rhino pose close together for a picture.
MfhcK8SC2L2Tgjq3ToQs|Dark Prince Hero Rhino Flirt|n|62.3|51|132|202605|0|83|Pass Royale||Dark Prince|Pass Royale|Hero Dark Prince's rhino raises an eyebrow and shows its big white teeth.
g1g6cQteMnkUL2JM3UH4|Bowler Hero Creepy||61.5|50.5|133|202605|0|83|Shop offer or event||Bowler|Limited offer or event|Hero Bowler gives you a far too wide grin with glowing yellow eyes.
8K2J7xEj8N99vdkE72AT|Dark Prince Hero Immune||47.4|51.3|161.3|202605|0|83|Ranked, League 2||Dark Prince|Ranked|Hero Dark Prince spreads his arms as if to say that nothing can hurt him.
bX3i8D5BhLrxafRpk56c|Bowler Hero Dance||64.3|50.5|133|202605|0|83|Shop offer or event||Bowler|Limited offer or event|Hero Bowler folds his arms with a sly smile, ready to show a move.
HfTPwwwhGU99RMi33kg6|Dark Prince Hero Charge||57|46|142|202605|0|83|Shop offer or event||Dark Prince|Limited offer or event|A huge stone block lands on Hero Dark Prince's charging rhino.
jLS4UNKHQHQQpS4bokji|Bowler Hero Handsome||52.7|37.9|152.9|202605|0|83|Shop offer or event||Bowler|Limited offer or event|Hero Bowler pouts with sharp cheekbones while purple sparkles shine around him.
8SxAejHaqE6ez6SYJemT|Bowler Hero Nope||47.4|41.8|160.6|202605|0|83|Supercell Store||Bowler|Shop|Hero Bowler turns his face away and holds up his palm to refuse.
GYyeAvasoxPgdejwjj2A|Tombstone Hero High Strike||47.4|40|161.3|202606|0|84|Ranked, League 2||Tombstone|Ranked|A hammer smashes down on the hero Tombstone, like a high striker game at a funfair.
dFJS7w6ssTjAtptHX5dQ|Tombstone Hero Funeral||61.7|50.5|133|202606|0|84|Shop offer or event||Tombstone|Limited offer or event|The hero Tombstone stands in the rain with red roses laid in front of it.
giamo49mo26LKhArAkPj|Tombstone Hero Floss Dance||61.5|50.5|133|202606|0|84|Paid offer||Tombstone|Shop|A golden-eyed skeleton swings its fists from side to side in the floss dance.
zcTLqmJjdoDprhenrEnt|Tombstone Hero Surprise||47.4|39.4|161.3|202606|0|84|Undead Bazaar event|The character is the Tomb Queen summoned by Hero Tombstone.|Tombstone|Event|The Tomb Queen opens her cloak and shows the skulls hiding inside it.
uNDzJrZvr46BZaMSfrs6|Princess Evo Snoring||61.7|50.5|132.5|202606|0|84|Supercell Store||Princess|Shop|The evolved Princess snores with her mouth wide open and drool on her chin.
LgwXBZTkWRgYTHhmAEgA|Princess Evo Nail File|n|61.5|50.5|132.5|202606|0|84|Pass Royale||Princess|Pass Royale|The evolved Princess files her nails and gives you a bored look.
E9xcJvvfypSonYLhzQJq|Princess Evo Finger Heart||61.7|50.5|132.5|202606|0|84|Reward for watching TV Royale||Princess|Free gift or code|The evolved Princess makes a finger heart, with a small blue heart floating above it.
UimV3Y4CdzMHnANdHDWJ|Knight Sliding||54.5|51|146.9|202606|0|84|Shop offer or event||Knight|Limited offer or event|The Knight slides on his knees and points to the side, like a footballer after a goal.
psvLfYL6DxK1No3nqMXC|Hog Rider Flex|n|48|68.6|160|202606|0|84|Supercell Store||Hog Rider|Shop|Hog Rider turns his back, flexes both arms and shows the crown on his blue football shirt.
UNu5hHM7JeKk4zfyanXG|Goblin Referee Red||62|43.8|132|202606|0|84|Shop offer or event||Goblin|Limited offer or event|A Goblin referee puffs out his cheeks on his whistle and shows you a red card.
6sGXYMxWVim1yTEiT4HE|Goblin Referee Yellow||61.5|40.4|135.2|202606|0|84|Crown Chase||Goblin|Event|A Goblin referee puffs out his cheeks on his whistle and shows you a yellow card.
Vtud4D2vS5rcMPSQ8q4f|Goblin Nope||48|61.8|160|202607|0|85|Shop offer or event||Goblin|Limited offer or event|A Goblin looks bored and turns away next to the word NO.
Nc1CpfpZAJZGN91FiYMA|Boss Bandit No||38.8|38.9|182.7|202607|0|85|Shop offer or event||Boss Bandit|Limited offer or event|Boss Bandit closes her eyes halfway and wags a finger to say no.
UWkZiBKFtUARKT6jvbEu|Ronin Hat Up||47.4|55|160.6|202607|0|85|Shop bundle||Ronin|Shop|The Ronin stands still with his straw hat pulled down so you only see his mouth.
9MATL8ZLjaPVDQUW7cu7|Ronin Job Done||47.4|46.9|161.3|202607|0|85|Milestone event||Ronin|Event|The Ronin puts his sword away, with his hat and clothes splattered in pink elixir.
YmbnXiqQmX9LmtCfXU39|Ronin Chill Tea|n|47.4|46.9|161.3|202607|0|85|Pass Royale||Ronin|Pass Royale|The Ronin calmly sips a cup of tea while pink petals drift past.
hghPcgceL4EKaWWzkz6a|Ronin Epic Walk||46.7|47.8|162.5|202607|0|85|Ranked, League 2||Ronin|Ranked|The Ronin walks slowly towards you in black and white with smoke behind him.
mSG7UxMDpzEaDDk8e7Mv|Ronin Slashing||46.7|50.9|162.5|202607|0|85|Shop offer or event||Ronin|Limited offer or event|The Ronin draws his sword in front of his face, with a glint on the blade.
3xQymD8m6TFDk922f7mV|Ronin Kill List||47.4|52|161.3|202607|0|85|Album event||Ronin|Event|The Ronin holds up a scroll where the names have been crossed out.
uUrQ69LkmjAbN5FRep3P|Elite Barbarian Evo Techno Barb||54.5|43.5|146.9|202608|0|86|Shop offer or event||Elite Barbarian|Limited offer or event|An evolved Elite Barbarian dances bare-chested and points a finger in the air, like the Techno Viking meme.
hL6Bybkts16FcTgUxcaW|Valkyrie Hero Super Warrior|n|61.7|50.5|132.5|202608|0|86|Pass Royale||Valkyrie|Pass Royale|Hero Valkyrie screams with glowing white eyes and golden hair standing straight up, like a powered-up anime fighter.
wuEnqMb4vqw8esnXyRmZ|Elite Barbarian Evo Flexing||62|51|132|202608|0|86|Shop offer or event||Elite Barbarian|Limited offer or event|An evolved Elite Barbarian crosses his arms to show off his muscles.
Pt8ro1Tt38cFFXSMnkx6|Elite Barbarian Evo Broposing||47.4|38.8|161.9|202608|0|86|Shop offer or event||Elite Barbarian|Limited offer or event|Two evolved Elite Barbarians pose cheek to cheek and make a heart with their hands.
6z4XwvHE8G2nBDP2cdRD|Valkyrie Hero Battle Pose||48|45.2|160|202608|0|86|Shop offer or event||Valkyrie|Limited offer or event|Hero Valkyrie crosses her arms and stares you down with axe blades on both sides.
XywTF6qHsC23SWfeHXbX|Elite Barbarian Evo Charge||62|50.5|132.5|202608|0|86|Ken's shop||Elite Barbarian|Shop|One evolved Elite Barbarian rides on the other's shoulders, waving two weapons.
sbpQAJwhyTVSBsL5Yska|Berserker Hero Confused||58.5|47.2|139.1|202608|0|86|Berserker unlock event||Berserker|Event|Hero Berserker raises an eyebrow and shows a puzzled, lopsided frown.
SjrtnDnNcFbRakMFb9Ya|Berserker Hero Face Paint||59.9|48.9|136.3|202608|0|86|Shop offer or event||Berserker|Limited offer or event|Hero Berserker glares as she smears bright pink war paint down her face.
ckdvcqAiKGZNnoi4LY1k|Elite Barbarian Evo Rage||57.6|51|140.9|202608|0|86|Shop offer or event||Elite Barbarian|Limited offer or event|An evolved Elite Barbarian clenches his fists and roars while steam shoots from his helmet.
kAm97wjTiz6ajQnLmFnF|Elite Barbarian Evo Lol||55.8|44.8|144.4|202608|0|86|Shop offer or event||Elite Barbarian|Limited offer or event|An evolved Elite Barbarian bursts out laughing so hard that he spits.
3saM2GJ2NN9Vf2civwii|Valkyrie Hero Collar Up||61.5|50.5|133|202608|0|86|Shop offer or event||Valkyrie|Limited offer or event|Hero Valkyrie closes her eyes and calmly flips up her collar.
v3aiM3fsGtktHZY3RXmV|Berserker Ken Pose||42.7|58|169.3|202608|0|86|Special event|The pose comes from Japanese creator Ken, who had his own part in the season.|Berserker|Event|Hero Berserker stares wide-eyed and holds a finger to her lips.
uy734btSkhzrgPiJP2No|Knight Scuba Dance||48|51.1|160|202608|0|86|Shop offer or event||Knight|Limited offer or event|The Knight pinches his nose and holds out his other arm, the way swimmers do in the scuba dance.
nM2tL4G8vMZ6zF2siyV3|Valkyrie Hero See Ya||61.5|50.5|133|202608|0|86|Shop offer or event||Valkyrie|Limited offer or event|Hero Valkyrie puts two fingers to her forehead, a goodbye gesture anime fans will recognise.
Up97XrGr6qv9XTcP7iXu|Valkyrie Anime Rain||49.4|44.4|153.6|202608|0|86|Shop offer or event||Valkyrie|Limited offer or event|A Valkyrie drawn like an anime hero looks up at the sky in heavy rain.
bxtSxskbuRJVGUZKCxUd|Berserker Hero Bear||32|3.5|189.8|202608|0|86|Ranked, League 2||Berserker|Ranked|Hero Berserker glows gold with white eyes as her bear spirit takes over.
9tcru3jH33aQeg5xES7J|Hog Rider Confused||44.7|52.5|171.4|202609|0|87|Shop offer or event||Hog Rider|Limited offer or event|Hog Rider stares blankly while a circle and the formula for the volume of a sphere float beside him.
cW3YiEXgMZ4GhC9wpRb1|Elixir Loong Celebration||60.4|48.9|135.7|202609|0|87|Merge Tactics||Elixir Loong|Event|The Elixir Loong wears a small crown and proudly holds a glowing golden orb.
tVVomLdxsofW4WbiR7dz|Ice Wizard Hero Dance||51.9|40.9|152.2|202609|0|87|Shop offer or event||Ice Wizard|Limited offer or event|Hero Ice Wizard throws out his arms and puckers his lips while ice hearts float around him.
qEzELyicJPJtroDyh5QP|Ice Wizard Hero Browsing||61.5|50.5|133|202609|0|87|Community event||Ice Wizard|Event|Hero Ice Wizard keeps a straight face behind an open newspaper.
XZbhi6hYEh5LBe1phHw8|Ice Wizard Hero Salty Snow|n|58.8|49.9|138.5|202609|0|87|Pass Royale||Ice Wizard|Pass Royale|Hero Ice Wizard bends his arm and sprinkles snowflakes from his glove.
nkiVuxL6FZDNZSLucWLK|Minion Giant Burp||55.5|44.8|144.4|202609|0|87|Crown Chase||Minion Giant|Event|The Minion Giant opens his huge mouth and lets out a green burp.
aNysSxwrCLZMMahMzN3r|Minion Giant Arm Fart||52.6|41.6|150.9|202609|0|87|Victory Run||Minion Giant|Event|The Minion Giant squeezes a hand under his armpit and laughs at the noise it makes.
UYZ56xSYzqnRPj2BWfsk|King Absolute Cinema||34|38.5|188.8|202609|0|87|Shop offer or event|Based on the "Absolute Cinema" meme.|King|Limited offer or event|The King sits in black and white with both hands raised, as if watching a masterpiece.
cHxzYX8Kx56JJ3ADMB9z|Minion Giant Spank||51.2|40.2|153.6|202609|0|87|Shop offer or event||Minion Giant|Limited offer or event|The Minion Giant turns around, sticks out his tail end and raises a hand to slap it.
SoxfzQyFCCJa66xCHghM|Minion Giant Spit||57|45.4|142.6|202609|0|87|Album event||Minion Giant|Event|The Minion Giant puffs out his chest and curls his lip, about to spit.
Fa8Uimso7zF1c1Wqnw2j|Minion Giant Unfit||47.4|45|161.3|202609|0|87|Ranked, League 2||Minion Giant|Ranked|The Minion Giant flexes both arms above his round blue belly and smiles.
E5UoKd4JYFJJHCsnHc8p|Royal Ghost Wassup||33.7|45.4|178.8|202610|0|88|Shop offer or event||Royal Ghost|Limited offer or event|The Royal Ghost holds an old phone to his ear and sticks out his tongue, like the classic "Wassup" commercial.
jFNrg2tVWSdbdiWwz2k3|Princess Tournament||36.3|64.2|198.8|202610|0|88|Shop offer or event||Princess|Limited offer or event|The Princess grins, hugs a first-place trophy and flashes a peace sign.
uokfhWnE2TRYo4ksYDPU|Goblin CRL 2026|n|59.5|42.5|128.5|202610|0|88|20-win challenge||Goblin|Challenge or tournament|A Goblin painted half red and half blue flexes on top of a golden cup marked with the number 20.
LVXPaCUrsiDVSGBSqr9D|Electro Giant Evo Shocked||59.9|48.9|136.3|202610|0|88|Shop offer or event||Electro Giant|Limited offer or event|The evolved Electro Giant lifts a hand to his star-shaped sunglasses with his mouth hanging open.
6HuHxYfYJZAPHfnXjuZg|Electro Wizard Hero Unlimited Power|n|46|43.2|172.1|202610|0|88|Pass Royale||Electro Wizard|Pass Royale|Hero Electro Wizard yells as lightning shoots out of his hands.
7ruXYZzyergw9qRhHYGe|Electro Wizard Hero Nose Electrocution||61.5|50.5|132.5|202610|0|88|Shop offer or event||Electro Wizard|Limited offer or event|Hero Electro Wizard grins in his sunglasses and lifts his fingers towards his nose, about to zap himself.
8umSAo6SmcH22qVsj6wq|Electro Giant Evo King of the Party||48|51.1|160|202610|0|88|Event||Electro Giant|Event|The evolved Electro Giant lounges on his side in star-shaped sunglasses and points at you.
CYrs29gR87VyxYEgWSCD|Electro Wizard Hero Electro Rocking||59.9|50.5|133|202610|0|88|Shop offer or event||Electro Wizard|Limited offer or event|Hero Electro Wizard wears sunglasses, puckers his lips and throws a rock sign.
uGTLLjsjaVJ1hmr9NHpz|Electro Giant Evo Evil Glasses||61.2|49.4|134.6|202610|0|88|Ranked, League 2||Electro Giant|Ranked|The evolved Electro Giant puts a hand on his star-shaped sunglasses and smirks like a cartoon villain.
8mrUNuymkyd8KJHocvL6|Electro Giant Evo Curious Peek||59.9|48.9|136.3|202610|0|88|Free link from Supercell||Electro Giant|Free gift or code|The evolved Electro Giant peeks out between his fingers over his star-shaped sunglasses.
X8So18YU1bqJi5ghdmMz|Executioner Here's Johnny||71|45.6|115.3|202610|0|88|Shop offer or event|A nod to "Here's Johnny" from the film The Shining.|Executioner|Limited offer or event|The Executioner pushes his grinning face through a hole he has smashed in the wall.
EoQexZkvB76gZZwKY66X|Electro Wizard Hero Mad Genius||62.3|51|132|202610|0|88|Shop offer or event||Electro Wizard|Limited offer or event|Hero Electro Wizard sticks out his tongue with wild golden hair, like the famous photo of Albert Einstein.
REruhupw5Dtzk2s9EX1A|Goblin Medal Chew||61.2|50|133.6|202611|0|89|Ranked||Goblin|Ranked|A Goblin laughs and bites a gold medal, like athletes do on the podium.
hzzQSS9Mgc2mgu7MdDce|Giant Evo Trophy Spin||52.6|41.6|150.9|202611|0|89|Shop||Giant|Shop|The evolved Giant grins with his eyes shut and lifts a finger to spin a trophy.
2URg8pujguAZVzNCMovW|Mirror Evo Victory Wishing||62|51|132.5|202611|0|89|Shop offer or event||Mirror|Limited offer or event|The evolved Mirror shows a golden first-place trophy, the thing every player wishes for.
GkWP73bdfPQuV5VVszh3|Mirror Evo Shattered Ego||63|51|132.5|202611|0|89|Shop||Mirror|Shop|The evolved Mirror shows a grinning King in its glass.
bHnXyMPYHan53MMDrYkV|Giant Evo Belt|n|58.5|47.2|139.6|202611|0|89|Pass Royale||Giant|Pass Royale|The evolved Giant roars with glowing eyes and lifts a giant champion's belt over his head.
xrvndkSdswsngfWA1mEV|Goblin My Precious||54.3|40.6|140.2|202611|0|89|Community event||Goblin|Event|A hunched Goblin looks back over his shoulder with wild eyes, like Gollum guarding his ring.
2LHPmcbfMzQgdHj37FFu|Goblin Surrender||53|46.4|148.2|202611|0|89|CRL World Finals||Goblin|Challenge or tournament|A Goblin with a face painted half red and half blue puts his hands behind his head in defeat.
fjs9PwGvq3piWUvcEfLK|Mini P.E.K.K.A Cinema||36.6|49.3|182|202611|0|89|Shop offer or event|The Mini P.E.K.K.A take on the "Absolute Cinema" meme the King got in September 2026.|Mini P.E.K.K.A|Limited offer or event|The Mini P.E.K.K.A raises both hands in black and white while pancakes fly above its head.
VGk27vBr3TWcZ69V1J7G|Barbarian Siuuu||61.2|50.5|133|202611|0|89|Season Shop||Barbarian|Shop|A Barbarian stares straight ahead with his mouth wide open in a "Siuuu" shout, the famous football celebration.
m37Ets5rLxNR7WqwPuzx|Goblin Can't Hear||38.3|40.2|173.3|202611|0|89|Challenge||Goblin|Challenge or tournament|A Goblin cups a hand behind his ear and smirks, pretending he can't hear you.
4Y37e64ALz6JJyW2ni6o|King Treasure||37.7|50.5|175.8|202611|0|89|Community event||King|Event|The King laughs as he opens a treasure chest with a golden crown glowing inside.
c26uosnfD4G4VxYXPNMx|King Cheer Up||47.4|48.2|161.3|202611|0|89|Free link from Supercell||King|Free gift or code|The King shouts happily through a big blue megaphone.
NsF9xMEpSTWh5myg7kes|King GG Clap||61.7|50.5|132.5|202611|0|89|Challenge||King|Challenge or tournament|The King claps slowly with his eyes closed, the way you say good game to a worthy opponent.
JQqDs5Tmou5wgc6vfTQP|Barbarian King Knighting||54.1|30.2|156.4|202612|0|90|Ranked, League 2||Barbarian King|Ranked|The Barbarian King lowers his sword over a kneeling Barbarian to knight him.
jPQt3czJAA5bscTq6i4J|Grand Warden Magic Fingers||26.7|34|201.8|202612|0|90|Merge Tactics shop (1,250 Star Steel)||Grand Warden|Shop|The Grand Warden closes his eyes and wiggles his fingers while golden magic glows in both hands.
BymPiGetsjhrm9SReER3|Barbarian King Santa's Throne||61|50|133.6|202612|0|90|Shop||Barbarian King|Shop|The Barbarian King sits on a big wooden chair in a Santa hat, like a mall Santa.
q82Hye8B4FftoJvGpMkZ|Barbarian King Falalala||60.7|50|134.1|202612|0|90|Shop||Barbarian King|Shop|The Barbarian King wears a Santa hat and sings a carol into an old-style microphone as snow falls.
uBbSTe3qfMkLwHXsFKjR|Barbarian King Gauntlet|n|46.7|35|161.9|202612|0|90|Pass Royale||Barbarian King|Pass Royale|The Barbarian King grits his teeth and raises his huge golden gauntlet with its blue gem.
PupohEi4r61umfSHZmaf|Archer Queen Evo Backup||47.4|42.5|161.3|202612|0|90|Event||Archer Queen|Event|The evolved Archer Queen smiles in front while two copies of her peek out from behind her cape.
SCrdGj7mmUDb6Y4i3qPi|Archer Queen Evo Cute||56.8|46.6|140.8|202612|0|90|Shop||Archer Queen|Shop|The evolved Archer Queen rests a hand on her cheek and gives a sweet look, with pink sparkles around her.
wnYnbMgBB1TfymarEsi5|Wall Breakers Fist Bump||42.6|107.7|173.6|202612|0|90|Black Friday offer||Wall Breakers|Shop|Two evolved Wall Breakers face each other, each holding up a lit stick of dynamite.
AXNzMEcEpgRKn5BeE41K|Archer Queen Evo Evil||60.7|50.5|133|202612|0|90|Event||Archer Queen|Event|The evolved Archer Queen laughs with glowing eyes and clawed hands while purple magic rises from her crown.
358EtkPehSZA1aVyVUXJ|Archer Queen Evo Nope||62.3|50.5|133|202612|0|90|Shop||Archer Queen|Shop|The evolved Archer Queen shuts her eyes, turns her head away and crosses her arms.
jj9g5mgkbq9Qj5gpHBhE|Barbarian King Flex||50.5|41.3|155|202612|0|90|Event||Barbarian King|Event|The Barbarian King leans back and flexes both arms, showing off his golden gauntlet.
NdGh65o59FzsXVZne8tv|Goblin Gift||58.5|40.7|138.5|202612|0|90|Event||Goblin|Event|A Goblin in a Santa hat looks nervous while holding a red present with a gold ribbon.`.split('\n').map(l=>l.split('|'));
const seasons={"2": "Shipwrecked", "7": "Lunar Festival", "9": "Birthday Royale", "10": "The Heist", "11": "Here Be Dragons", "15": "Set Sail for War", "17": "Treasures of the Old King", "18": "Logmas", "19": "Frozen Peak", "21": "5th Anniversary", "22": "Pekka's Playhouse", "23": "Golden Dragon Spa", "24": "Rumble in the Jungle", "25": "Vacation Royale", "26": "Cruise Royale", "27": "Executioner's Kitchen", "28": "Shocktober", "29": "Champions", "30": "Clashmas", "31": "New Year", "33": "Birthday Royale", "34": "Mighty Mine", "35": "Bewitched", "36": "Bone Pit", "37": "Mini P.E.K.K.A.'s Dream", "38": "Clash From The Past", "39": "Clash Fest", "40": "Clash-o-ween", "41": "Silent Sanctuary", "42": "Clashmas", "43": "Frost Festival", "44": "Love and Magic", "45": "Goblin Party", "46": "Boot Camp", "47": "Books of Clash", "48": "Get Ready for Evolution", "49": "Evolution Origins", "50": "Clash-A-Rama", "51": "King's Gambit", "52": "Clash-o-ween", "53": "Little Prince, Big Trouble", "54": "Naughty or Nice", "55": "Valhalla", "56": "Explosive Valentine", "57": "Electro Birthday", "58": "Dagger Duchess", "59": "Magic Mayhem", "60": "Goblin's Gambit", "61": "Industrious Goblins", "62": "Goblin Fever", "63": "Fight Night", "64": "Shocktober 2", "65": "Muskets at Dawn", "66": "Cozy Clashmas", "67": "Runic Mountain", "68": "Lumber Love", "69": "9th Anniversary", "70": "Tale of Thieves", "71": "Undead March", "72": "How to Evolve Your Dragon", "73": "Dress to Empress", "74": "Fired Up", "75": "Back to Drool", "76": "Rock + Rule", "77": "When Hogs Fly", "78": "Heroic Holidays", "79": "Fire & Ice", "80": "Midnight Mischief", "81": "10th Anniversary", "82": "Balloon Festival", "83": "Siege & Swish", "84": "Stone Cold", "85": "Honor & Exile", "86": "K.H.A.O.S", "87": "Minion Academy", "88": "Shocktober", "89": "King vs. King"};
