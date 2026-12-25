import { series, type Exercise } from "./format.ts";

function visual(
  slug: string,
  skill: string,
  context: string,
  hint: string,
  table: string[][],
  items: Exercise[],
) {
  return series(4, slug, skill, hint, items, context, table);
}
const compass = ["North", "East", "South", "West"];
function direction(index: number): [string, ...string[]] {
  return [compass[index], ...compass.filter((_, i) => i !== index)];
}

export const visualCases = [
  ...visual(
    "turns",
    "Spatial orientation",
    "A rover faces north at the beginning of each problem. It turns on the spot. Commands run from left to right.",
    "A half turn is two right turns. Cancel adjacent opposite quarter turns.",
    [
      ["Command", "L", "R", "U", "S"],
      ["Action", "Left 90°", "Right 90°", "Reverse", "Stay"],
    ],
    [
      [
        0,
        "Which way does the rover face after R R L?",
        direction(1),
        "The last two commands cancel, leaving a right turn to east.",
      ],
      [
        1,
        "For U L S U, which direction is the final heading?",
        direction(3),
        "The half turns combine into a full turn. One left turn remains.",
      ],
      [
        1,
        "Which command completes R U ? L so that the rover points north?",
        ["U", "L", "R", "S"],
        "The two quarter turns cancel, so a second reverse is needed.",
      ],
      [
        2,
        "Which pair of command strings has an identical net rotation?",
        ["R U and L", "U L and L", "R R and S", "U U and R"],
        "Three right turns equal one left turn. The other pairs differ by half or quarter turns.",
      ],
      [
        2,
        "Repeat the block L S U seven times. Which way is the rover facing?",
        direction(3),
        "One block turns right by 90°. Seven right turns equal three, ending west.",
      ],
    ],
  ),
  ...visual(
    "layers",
    "Overlay patterns",
    "A tile has four lamps, read left to right. A filled dot means on. Overlaying tiles leaves a lamp on only if an odd number of the inputs are on there.",
    "Mark matches and differences one column at a time.",
    [
      ["Tile", "1", "2", "3", "4"],
      ["P", "●", "●", "○", "○"],
      ["Q", "○", "●", "●", "○"],
      ["R", "○", "○", "●", "●"],
    ],
    [
      [
        0,
        "Which lamp positions light up after overlaying P and Q?",
        ["1 and 3", "1, 2 and 3", "2 only", "2 and 4"],
        "Lamp 2 appears twice and cancels. Lamps 1 and 3 each appear once.",
      ],
      [
        1,
        "Which tile pair lights all four lamps?",
        ["P and R", "P and Q", "Q and R", "R twice"],
        "P supplies the first two positions and R the last two. No position overlaps.",
      ],
      [
        1,
        "How many lamps remain on when P, Q and R are all overlaid?",
        [2, "lamps"],
        "Only the outer lamps occur once. Both inner lamps occur twice.",
      ],
      [
        2,
        "An unknown tile overlaid with Q gives lights at 2 and 4. Which tile is it?",
        ["R", "P", "Q", "A blank tile"],
        "Remove Q by overlaying it again. Lamps 2 and 4 combined with 2 and 3 leave 3 and 4, the pattern of R.",
      ],
      [
        3,
        "Which expression recreates P regardless of the pattern printed on Q?",
        ["Q P Q", "P P Q", "Q P", "P Q P Q"],
        "Two copies of any pattern cancel, leaving the single P. In the other choices P either cancels or remains altered by Q.",
      ],
    ],
  ),
  ...visual(
    "coordinates",
    "Grid motion",
    "Start at E for each task unless another starting cell is specified. Moving past an edge wraps to the opposite side of the same row or column.",
    "Reduce horizontal and vertical movements separately modulo three.",
    [
      ["Grid", "Left", "Middle", "Right"],
      ["Top", "A", "B", "C"],
      ["Centre", "D", "E", "F"],
      ["Bottom", "G", "H", "I"],
    ],
    [
      [
        0,
        "Move up one cell and right one cell. Where do you finish?",
        ["C", "A", "F", "I"],
        "E to B, then B to C.",
      ],
      [
        1,
        "Start at G, move down twice and then left once. Locate the finish.",
        ["F", "C", "E", "I"],
        "G wraps to A then descends to D. Left from D wraps to F.",
      ],
      [
        1,
        "A move goes right twice and up once. Which starting cell would end at E?",
        ["I", "A", "C", "G"],
        "Undo the move by going down from E to H, then left twice through G to I.",
      ],
      [
        2,
        "Repeat a down-right diagonal step eight times. Which cell is reached?",
        ["A", "E", "I", "B"],
        "The sequence cycles E, I, A. Eight leaves a remainder of two when divided by three.",
      ],
      [
        2,
        "Two robots start at B and H. Each tick the first moves down and the second moves up. At which tick do they next meet after their first meeting?",
        [4, "ticks"],
        "They first meet at E after one tick. Their joint positions repeat every three ticks, so the next meeting is at tick four.",
      ],
    ],
  ),
  ...visual(
    "stamps",
    "Symbol transformations",
    "A stamp machine acts on an entire row of three symbols. Run the commands from left to right. The symbols themselves do not rotate.",
    "Keep track of original positions using the numbers 1, 2 and 3.",
    [
      ["Command", "Input", "Output"],
      ["A", "○ △ □", "□ ○ △"],
      ["B", "○ △ □", "△ ○ □"],
      ["C", "○ △ □", "□ △ ○"],
    ],
    [
      [
        0,
        "Apply A to △ □ ○. What comes out?",
        ["○ △ □", "□ ○ △", "△ ○ □", "○ □ △"],
        "A moves the last symbol to the front and shifts the others right.",
      ],
      [
        1,
        "Apply B then C to ○ △ □. Find the final row.",
        ["□ ○ △", "△ □ ○", "□ △ ○", "○ □ △"],
        "B gives △ ○ □. Reversing it gives □ ○ △.",
      ],
      [
        1,
        "A row becomes □ △ ○ after B. Which row entered the machine?",
        ["△ □ ○", "○ △ □", "□ ○ △", "△ ○ □"],
        "B swaps the first pair. Swap them a second time to recover the input.",
      ],
      [
        2,
        "Which command sequence always restores the original row?",
        ["A A A", "A B", "C A", "C B C"],
        "A is a three-position rotation. Three applications return every symbol to its own slot.",
      ],
      [
        3,
        "Which two-command sequence always swaps just the last two positions?",
        ["C A", "A C", "B C", "A A"],
        "Starting at 1 2 3, C gives 3 2 1 and A gives 1 3 2. Only the last two positions change.",
      ],
    ],
  ),
  ...visual(
    "mirrors",
    "Reflections",
    "Treat the letters as labels on a square board. Labels move with their cells and remain readable.",
    "For a reflection, cells on the mirror line stay fixed. For a turn, track one corner first.",
    [
      ["Row", "1", "2", "3"],
      ["Top", "J", "K", "L"],
      ["Middle", "M", "N", "P"],
      ["Bottom", "Q", "R", "S"],
    ],
    [
      [
        0,
        "After a left-to-right reflection, which label occupies the top left?",
        ["L", "Q", "J", "S"],
        "The top row reverses to L K J.",
      ],
      [
        1,
        "After a clockwise quarter turn, which label occupies the right middle cell?",
        ["K", "R", "M", "P"],
        "The original top middle moves to the right middle.",
      ],
      [
        1,
        "Reflect across the diagonal from J to S. Which label swaps with R?",
        ["P", "K", "M", "Q"],
        "R is at row 3, column 2. Swapping coordinates gives row 2, column 3, which holds P.",
      ],
      [
        2,
        "Which three labels remain in place under reflection in the diagonal joining L to Q?",
        ["L, N and Q", "J, N and S", "K, N and R", "M, N and P"],
        "Only cells along the specified mirror line stay fixed.",
      ],
      [
        2,
        "Turn the board half a turn, then swap the top and bottom rows. What single action gives the same result?",
        [
          "Reflect left to right",
          "Reflect top to bottom",
          "Turn clockwise 90°",
          "Leave the board unchanged",
        ],
        "A half turn reverses both axes. Swapping the rows undoes only the vertical reversal.",
      ],
    ],
  ),
  ...visual(
    "beads",
    "Repeating patterns",
    "Each ribbon repeats the displayed block indefinitely. Number the first bead as position one.",
    "Find the remainder after dividing by the block length. Remainder zero means the last position.",
    [
      ["Ribbon", "Block"],
      ["Sun", "○ △ □"],
      ["Rain", "△ □ ○ ○"],
      ["Mist", "□ ○ △ □ ○"],
    ],
    [
      [
        0,
        "Which bead appears at position 12 on Sun?",
        ["□", "○", "△"],
        "The twelfth bead ends the fourth block of three.",
      ],
      [
        1,
        "How many circles are in the first 15 beads of Rain?",
        [7, "circles"],
        "Three full blocks give six circles and the last three beads add one.",
      ],
      [
        2,
        "At what position do Sun and Rain first both display a circle?",
        [4, "position"],
        "Sun first shows circles at 1 and 4. Rain first shows circles at 3 and 4.",
      ],
      [
        2,
        "How many positions in the first full Mist block would change if that block were reversed?",
        [4, "positions"],
        "The middle triangle stays fixed. Both mirrored pairs compare a circle with a square.",
      ],
      [
        3,
        "After how many beads do the three ribbon block boundaries first align again?",
        [60, "beads"],
        "The block lengths are 3, 4 and 5. Their least common multiple is 60.",
      ],
    ],
  ),
  ...visual(
    "rules",
    "Attribute logic",
    "A sorting tray records three independent features for each tile. Conditions joined by ‘or’ include tiles meeting both unless stated otherwise.",
    "Check each tile against the entire condition before counting it.",
    [
      ["Tile", "Outline", "Fill", "Dots"],
      ["A", "Round", "Solid", "1"],
      ["B", "Square", "Open", "1"],
      ["C", "Round", "Open", "2"],
      ["D", "Square", "Solid", "3"],
    ],
    [
      [
        0,
        "Which tile is both square and solid?",
        ["D", "A", "B", "C"],
        "D combines a square outline with a solid fill.",
      ],
      [
        1,
        "Which tile fails the rule ‘round or exactly one dot’?",
        ["D", "A", "B", "C"],
        "A and C are round. B has one dot. D meets neither condition.",
      ],
      [
        2,
        "How many tiles have exactly one of these features, a solid fill or an odd dot count?",
        [1, "tile"],
        "A and D have both features. C has neither. B has just an odd dot count.",
      ],
      [
        2,
        "Which pair differs in all three recorded features?",
        ["C and D", "A and B", "A and D", "B and C"],
        "C is round, open and two-dotted. D is square, solid and three-dotted. Every other listed pair shares a feature.",
      ],
      [
        2,
        "Select tiles with at least two dots, then invert the selection within the original tray. Which tiles remain selected?",
        ["A and B", "C and D", "A and D", "B and C"],
        "The first selection is C and D. Inverting leaves the other two tiles.",
      ],
    ],
  ),
  ...visual(
    "arrows",
    "State transitions",
    "A token follows outgoing links. On each step use the column for that step’s colour. The table entry gives the new location.",
    "Every move starts on the row where the previous move ended.",
    [
      ["From", "Blue", "Gold"],
      ["A", "B", "C"],
      ["B", "C", "A"],
      ["C", "D", "D"],
      ["D", "A", "B"],
    ],
    [
      [
        0,
        "Starting at D, follow Gold and then Blue. Where is the token?",
        ["C", "A", "B", "D"],
        "Gold takes D to B. Blue takes B to C.",
      ],
      [
        1,
        "Which starting location has the same destination for either first colour?",
        ["C", "A", "B", "D"],
        "Both links from C lead to D.",
      ],
      [
        1,
        "Which colour sequence returns a token from A to A in exactly two steps?",
        ["Blue then Gold", "Gold then Blue", "Blue twice", "Gold twice"],
        "Blue leads from A to B, whose Gold link returns to A.",
      ],
      [
        2,
        "A token finishes on B after Blue then Gold. Where did it start?",
        ["C", "A", "B", "D"],
        "Only D has a Gold link to B. Only C has a Blue link to D.",
      ],
      [
        3,
        "A token at A repeats the pair Gold then Blue. How many individual steps are needed for its first return to A?",
        [6, "steps"],
        "The positions after successive steps are C, D, B and C. The next two are D and A, so first return takes six steps.",
      ],
    ],
  ),
];
