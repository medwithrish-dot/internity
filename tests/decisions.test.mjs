import test from "node:test";
import assert from "node:assert/strict";
import { decisionMath } from "../components/arcade/decisions.js";

const { pokerValue, balloonValues, deal } = decisionMath;
const rank = (s) =>
  pokerValue(
    s
      .split(" ")
      .map(
        (card) =>
          "cdhs".indexOf(card[1]) * 13 + "23456789TJQKA".indexOf(card[0]),
      ),
  );

test("best five cards handle wheels, flush kickers, double trips and board ties", () => {
  const hands = [
    "Ac 9s 5h 3d 2d Jh Qh",
    "Ac Ah 5h 3d 2d Jh Qh",
    "Ac Ah 5h 5d 2d Jh Qh",
    "Ac Ah Ad 3d 2d Jh Qh",
    "Ac Ah 5h 3d 2d 4h Qh",
    "2h 3h 9h 4h Jh 8h Qh",
    "2c 2h 2s Ad Ah As Qh",
    "2c 2h 2s 2d Ah As Qh",
    "2c Ah 2s 2h 3h 4h 5h",
  ];
  hands.forEach((s, i) => assert.equal(rank(s) >> 20, i));
  assert.ok(rank("2c 3d 4s 5h 6h Kd Ah") > rank(hands[4]));
  assert.equal(rank(hands[5]), rank("4h 8h 9h Jh Qh"));
  assert.equal(rank(hands[6]), rank("Ah Ad As 2h 2s"));
  assert.equal(rank("Qd 9s Th Jh Qh Kh Ah"), rank("2d 3c Th Jh Qh Kh Ah"));
  assert.ok(rank("Ah Kd Qh Js 9c 9d 2s") > rank("Ah Kd Th Js 9c 9d 2s"));
});

test("rivers use 44 unique possibilities and the recommended play has positive value relative to the alternative", () => {
  for (let i = 0; i < 80; i++) {
    const call = i % 2 === 1;
    const { our, their, board, river, wins, ties, equity, pot, cost } = deal(
      call,
      i % 10,
    );
    const exposed = [...our, ...their, ...board];
    assert.equal(new Set([...exposed, river]).size, 9);
    assert.ok(
      [...exposed, river].every((n) => Number.isInteger(n) && n >= 0 && n < 52),
    );
    let won = 0,
      tied = 0;
    for (let j = 0; j < 52; j++)
      if (!exposed.includes(j)) {
        const a = pokerValue([...board, ...our, j]),
          b = pokerValue([...board, ...their, j]);
        if (a === b) tied++;
        if (a > b) won++;
      }
    assert.deepEqual([wins, ties], [won, tied]);
    assert.equal(equity, (won + tied / 2) / 44);
    const averageNet =
      (pot * won - cost * (44 - won - tied) + ((pot - cost) * tied) / 2) / 44;
    assert.notEqual(averageNet, 0);
    assert.equal(call, averageNet > 0);
  }
});

test("pump value matches the best achievable payout at every pressure", () => {
  for (let step = 2; step <= 6; step++) {
    const { values, pump } = balloonValues(step);
    for (let n = 0; n < values.length; n++) {
      let survival = 1,
        best = n * 10;
      for (let target = n + 1; target <= values.length; target++) {
        survival *= 1 - Math.min(100, Math.max(0, (target - 2) * step)) / 100;
        best = Math.max(best, target * 10 * survival);
      }
      assert.ok(Math.abs(values[n] - best) < 1e-8);
    }
    assert.equal(pump[0], pump[1]);
    assert.equal(pump.at(-1), 0);
  }
});
