// The ten practice measures are independent of the server's historical game IDs.
const strikes = 'Clear a level to add one item. Your first miss drops one item. A second miss ends the run.';
const hands = 'Use 1 with your left hand and 0 with your right, or tap the matching button.';
const speed = 'Correct responses in 100–220 ms earn 100 points, falling to 40 just before time runs out. Errors, missed responses and presses under 100 ms earn zero. The round after each miss counts twice in your average.';
const memory = 'The longest level you clear earns up to 90 points. The share of levels cleared adds up to 10. Clear the final level to earn 100.';
export const catalog = [
  {id:'signal', name:'Signal Dock', group:'Speed', skill:'Reaction speed', time:'1 s', tone:'blue',
   copy:'Follow the centre arrow. Stay still if all four outer slots are blank.',
   rules:['Press 1 for left or 0 for right. You have one second from the moment the row appears.',
     'There’s a one in three chance the centre appears alone. Wait out the full second then. Otherwise all five arrows independently point left or right with equal odds.',hands],
   score:speed+' A correct hold earns 100. Pressing before the row appears is a false start.', tip:'Keep your eyes on the centre and use peripheral vision to check for neighbours.'},
  {id:'filter', name:'Dispatch Filter', group:'Focus', skill:'Visual filtering', time:'1.5 s',tone:'purple',
   copy:'Accept striped triangles. Pass on plain shapes, circles and bubbles.',
   rules:['Press 1 only for a triangle filled with diagonal stripes. Press 0 to pass on everything else.',
   'Bubble patterns appear in one in five rounds. Check both the outline and the fill.',hands],
   score:speed,tip:'Check the outline first. A circle is always a pass.'},
  {id:'switch',name:'Harbour Dispatcher',group:'Focus',skill:'Rule switching',time:'3 s',tone:'teal',
   copy:'Count sides at the top. Judge regularity at the bottom.',
   rules:['Top lane · Press 1 for an odd number of sides or 0 for even. These shapes are regular.',
   'Bottom lane · Press 1 for irregular or 0 for regular. Regular polygons have equal sides and equal angles.',hands],
   score:speed,tip:'Read the lane before trying to count the sides.'},
  {id:'trail',name:'Beacon Trail',group:'Memory',skill:'Sequence recall',time:'5–16 cells',tone:'orange',
   copy:'Repeat a growing sequence on a numbered grid, starting with five flashes.',
   rules:['Follow the flashes in order. After they stop, select those squares in the same order.',
   'Click or tap a cell, or move with the arrow keys and press Space. There is no recall timer.',strikes],
   score:memory,tip:'Group adjacent flashes into short paths.'},
  {id:'positions',name:'Bloom Map',group:'Memory',skill:'Spatial recall',time:'4–25 cells',tone:'purple',
   copy:'Study the flowers, then restore their positions on a blank grid.',
   rules:['Remember all the flowers before they disappear. Select every occupied cell in any order.',
   'Tap the squares or use the arrow keys and Space. The grid grows from 5×5 to 6×6 at 13 flowers and 7×7 at 19.',strikes],
   score:memory,tip:'Remember small groups of flowers relative to the corners.'},
  {id:'rotation',name:'Night Watch',group:'Memory',skill:'Orientation',time:'4–25 cells',tone:'blue',
   copy:'Watch the beams. Find the one torch that turns after the blackout.',
   rules:['Memorise the direction of each torch. They stay in the same squares.',
   'After a brief blackout, select the one torch that has rotated. Tap or use the arrow keys and Space.',strikes],
   score:memory,tip:'Group the beams pointing the same way before the blackout.'},
  {id:'forecast',name:'Daybreak',group:'Judgement',skill:'Pattern learning',time:'77 rounds',tone:'orange',
   copy:'Watch which sky follows each pair of shapes. Can you spot which pairs favour Day or Night?',
   rules:['Eight pairs repeat. Each has its own chance of Day or Night. Remember both shapes together. The odds stay fixed until you start a new game.',
   'Tap Day (1) or Night (0) within 3 seconds. Guess the first time. Watch the sky that appears and remember it for next time.',
   'Rounds 1–16 are a warm-up. From 17 to 72, pick the sky you think is more likely for that pair.',
   'For each of the final 5 predictions, pick a sky and rate your confidence from 0 (guessing) to 10 (certain). Take your time on the rating.'],
   score:'You earn points for picking the more likely sky, even if the other one appears. Stronger patterns count more. A 50/50 pair and your confidence ratings never change your score.',tip:'Think back to all the times you saw the same two shapes. One surprise can happen even with a strong pattern.'},
  {id:'balloon',name:'Air Reserve',group:'Judgement',skill:'Risk decisions',time:'10 balloons',tone:'teal',
   copy:'Inflate for points or bank your gains before the balloon bursts.',
   rules:['Press 1 to pump for 10 more points or 0 to bank your current points.',
   'The first two pumps are safe. Risk then rises with each pump. A burst loses only that balloon’s points.',
   'At 27% risk, imagine 100 attempts. About 73 add ten points and 27 lose every loose point. Banked points are safe.'],
   score:'Your practice score rewards decisions by expected value. An unlucky burst alone does not cost practice marks. Banked points are shown separately.',tip:'Compare the extra ten points with the amount you stand to lose.'},
  {id:'poker',name:'River Call',group:'Judgement',skill:'Probability',time:'10 hands',tone:'purple',
   copy:'Compare the price of a call with your chances on the final card.',
   rules:['You see your two cards and four shared cards. Your opponent holds two random cards face down. One shared card, the river, is still to come.',
   'Each player uses the best five of their seven cards. A tie splits the pot. Your share of the pot on average is your chance of winning plus half your chance of tying.',
   'Press 1 to call if that share exceeds the call cost divided by the final pot. Otherwise press 0 to fold. All chips are fictional.'],
   score:'Each decision earns 100 for choosing the higher average return across every possible hidden hand and river. You see the cards and the maths after each choice.',tip:'Compare your share of possible wins with the cost as a fraction of the final pot.'},
  {id:'safe',name:'Pin Point',group:'Speed',skill:'Timing',time:'Open-ended',tone:'blue',
   copy:'Read the changing rhythm and stop the marker in a shrinking target.',
   rules:['Press 1 or Space, or tap the stop button as the pointer crosses the mint zone.',
   'Set two pins per level. Watch as many turns as you like. A miss restarts level 1 with the same patterns.',
   'Clear level 15 to start a fresh set. Finish whenever you like. Try 9–10 minutes if you want a practice goal.'],
   score:'Your best run in a set counts. Each hit earns 70 points plus up to 30 for precision. Divide your best total by 30 pins.',tip:'Watch a full turn to learn when the marker slows down.'}
];
export const timedIds=['signal','filter','switch'];
export const classicIds=[...timedIds,'trail'];
export function band(value){
 return value>=90?'Excellent':value>=75?'Strong':value>=55?'Developing':'Keep practising';
}
