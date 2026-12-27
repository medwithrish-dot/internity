export const memoryGames = {};
/* Memory games. No activity outside the host stage and its pause-aware clock. */
(() => {
  'use strict';

  const games = memoryGames;
  const pick = n => Math.floor(Math.random() * n);
  const compass = ['right', 'down-right', 'down', 'down-left', 'left', 'up-left', 'up', 'up-right'];

  function sample(size, count) {
    const cells = Array.from({length: size}, (_, i) => i);
    for (let i = 0; i < count; ++i) {
      const j = i + pick(size - i);
      [cells[i], cells[j]] = [cells[j], cells[i]];
    }
    return cells.slice(0, count);
  }

  const petals = Array.from({length: 5}, (_, i) =>
    '<g transform="rotate(' + (i * 72) + ' 32 32)"><path fill="currentColor" d="M32 35C27 32 16 22 20 12C23 3 37 2 43 11C49 21 37 32 32 35Z"/><path fill="#fff" opacity=".29" d="M24 17c.4-5 4-8 9-8-4 1-6 4-6 9a1.5 1.5 0 0 1-3-1Z"/></g>'
  ).join('');
  const flower = '<svg class="mem-bloom" aria-hidden="true" viewBox="0 0 64 64">' + petals +
    '<circle cx="32" cy="32" r="10.2" fill="#fff"/><circle cx="32" cy="32" r="7.6" fill="#ffca50"/><circle cx="30" cy="30" r="2.2" fill="#fff2b8"/></svg>';
  function torch(dir) {
    return '<svg class="mem-torch" aria-hidden="true" viewBox="0 0 80 80"><g transform="rotate(' + (45 * dir) + ' 40 40)">' +
      '<path d="M51 32 68 23Q76 40 68 57L51 48Z" fill="#ffdf87"/>' +
      '<path stroke="#e69b00" stroke-width="3.5" stroke-linecap="round" d="m58 34 8-4m-8 10h11m-11 6 8 4"/>' +
      '<rect x="8" y="31" width="37" height="18" rx="6" fill="#142454"/>' +
      '<path d="M15 31h19v18H15Z" fill="currentColor"/><path d="M16 34h15v3H16Z" fill="#fff" opacity=".32"/>' +
      '<path d="M33 31q0-1 3-2l8-4h6v30h-6l-8-4q-3-1-3-2Z" fill="#142454"/>' +
      '<rect x="44" y="24" rx="3" width="9" height="32" fill="currentColor"/>' +
      '<path d="M51 29v22" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></g></svg>';
  }
  const icons = {
    watch: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    play: '<path d="M4 3l16 8-7 2-2 7Z"/><path d="m13 13 6 6"/>',
    pass: '<path d="m5 12 4 4 10-10"/>',
    miss: '<path d="m6 6 12 12M6 18 18 6"/>'
  };
  const icon = key => '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + icons[key] + '</svg>';

  function memory(c, mode) {
    const trail = mode === 'trail', rotation = mode === 'rotation';
    const cap = trail ? 16 : 25;
    const noun = trail ? 'cells' : rotation ? 'torches' : 'flowers';
    const watch = trail ? 'Watch the sequence' : rotation ? 'Remember the directions' : 'Remember the flowers';
    const play = trail ? 'Repeat in order' : rotation ? 'Which torch turned?' : 'Find every flower';
    const place = i => trail ? String(i + 1) : 'ABCDEFG'[i % width] + (Math.floor(i / width) + 1);
    const history = [];
    let width, cells;
    let size = trail ? 5 : 4, lives = 2, best = 0, wins = 0, phase = '';
    let targets, angles, changed, original, selected, pointer, startTime;
    let lastLevel = 0;

    c.stage.innerHTML = '<section class="mem-view mem-' + mode + '" aria-label="Memory board">' +
      '<div class="mem-head" role="status"><span class="mem-flag"></span><strong></strong><span class="mem-count"></span></div>' +
      '<div class="mem-pad"><div class="mem-board" role="group"></div></div>' +
      '<div class="mem-foot"></div></section>';
    const root = c.stage.querySelector('.mem-view');
    const board = root.querySelector('.mem-board');
    const footer = root.querySelector('.mem-foot');
    const counter = root.querySelector('.mem-count');
    const title = root.querySelector('.mem-head strong');
    const flag = root.querySelector('.mem-flag');
    function sizeBoard() {
      // On a fixed 5×5 map, remembering the empty cells gets easier after 12 flowers.
      const nextWidth = trail ? 4 : rotation || size <= 12 ? 5 : size <= 18 ? 6 : 7;
      if (nextWidth === width) return;
      width = nextWidth;
      board.style.setProperty('--mem-n', String(width));
      board.classList.toggle('mem-dense', width > 5);
      board.setAttribute('aria-label', width + ' by ' + width + ' grid');
      cells = Array.from({length: width * width}, (_, i) => {
        const cell = document.createElement('button');
        cell.type = 'button';
        cell.className = 'mem-cell';
        cell.tabIndex = -1;
        cell.addEventListener('click', () => choose(i));
        return cell;
      });
      board.replaceChildren(...cells);
    }

    function heading(state, main, count) {
      phase = state;
      root.dataset.phase = phase;
      flag.innerHTML = icon(phase);
      title.textContent = main;
      counter.textContent = count;
    }
    function hud() {
      c.hud('Round ' + (history.length + 1), best / cap, lives + (lives === 1 ? ' life' : ' lives'));
    }
    function draw(i, state = '', order) {
      const cell = cells[i];
      cell.dataset.state = state;
      let html = trail ? String(i + 1) : '<span class="mem-pin"></span>';
      let desc = 'Cell ' + place(i);
      if (state) {
        if (!trail && state !== 'bad-empty') {
          html = rotation ? torch(angles[i]) : flower;
          desc += rotation ? ', torch facing ' + compass[angles[i]] : ', flower';
        }
        if (state === 'bad-empty') html = icon('miss');
        if (order) html += '<span class="mem-rank">' + order + '</span>';
        if (state === 'good') desc += ', correct';
        if (state === 'bad' || state === 'bad-empty') desc += ', incorrect';
        if (state === 'answer') desc += ', correct answer';
        if (state === 'shown') desc += ', highlighted';
        if (order) desc += ', step ' + order;
      }
      cell.innerHTML = html;
      cell.setAttribute('aria-label', desc);
    }
    function lock() {
      cells.forEach(cell => {
        cell.disabled = true;
        cell.tabIndex = -1;
      });
    }
    function clearBoard() {
      lock();
      cells.forEach((_, i) => draw(i));
    }
    function begin() {
      sizeBoard();
      targets = sample(cells.length, size);
      angles = {};
      selected = [];
      if (rotation) {
        targets.forEach(i => angles[i] = pick(8));
        changed = targets[pick(size)];
        original = angles[changed];
      }
      hud();
      clearBoard();
      heading('watch', watch, size + ' ' + noun);
      footer.textContent = trail ? 'Wait until all the cells have flashed.' : rotation ?
        'One beam will face a new direction.' : 'You can select the cells in any order.';
      c.after(reveal, 520);
    }
    function reveal() {
      if (trail) {
        const step = 670;
        function flash(j) {
          const id = targets[j];
          counter.textContent = (j + 1) + ' / ' + size;
          draw(id, 'shown');
          c.after(() => { if (phase === 'watch') draw(id); }, 530);
        }
        flash(0);
        for (let i = 1; i < size; i++) {
          c.after(() => { if (phase === 'watch') flash(i); }, i * step);
        }
        c.timer(step * size, mask);
      } else {
        targets.forEach(i => draw(i, 'shown'));
        c.timer(rotation ? 2300 + 200 * size : 1750 + 170 * size, mask);
      }
    }
    function mask() {
      c.stopTimer();
      clearBoard();
      heading('watch', 'Get ready', size + ' ' + noun);
      footer.textContent = 'Your turn in a moment…';
      c.after(recall, 600);
    }
    function recall() {
      heading('play', play, rotation ? 'Pick one' : '0 / ' + size);
      if (rotation) {
        angles[changed] = (original + 2 * (1 + pick(3))) % 8;
        targets.forEach(i => draw(i, 'shown'));
      }
      cells.forEach((cell, i) => {
        cell.disabled = rotation && !targets.includes(i);
      });
      pointer = cells.findIndex(cell => !cell.disabled);
      cells[pointer].tabIndex = 0;
      footer.innerHTML = '<span>Tap a cell or use the arrow keys and <kbd>Enter</kbd></span>';
      startTime = c.now();
    }
    function choose(i) {
      if (phase !== 'play' || cells[i].disabled) return;
      const correct = rotation ? i === changed : trail ? i === targets[selected.length] : targets.includes(i);
      if (!correct) { settle(false, i); return; }
      const fromKey = document.activeElement === cells[i] && cells[i].matches(':focus-visible');
      selected.push(i);
      draw(i, 'good', trail ? selected.length : 0);
      cells[i].disabled = true;
      cells[i].tabIndex = -1;
      if (rotation || selected.length === size) { settle(true); return; }
      counter.textContent = selected.length + ' / ' + size;
      if (pointer === i) {
        for (let j = 1; j < cells.length; j++) {
          const n = (i + j) % cells.length;
          if (!cells[n].disabled) { pointer = n; break; }
        }
      }
      cells[pointer].tabIndex = 0;
      if (fromKey) cells[pointer].focus({preventScroll:true});
    }
    function turnComparison() {
      return '<span class="mem-turn" aria-hidden="true">' +
        torch(original) + '→' + torch(angles[changed]) + '</span>';
    }
    // Keep the corrected board for the two possible misses in this run only.
    function reviewMiss() {
      const figure = document.createElement('figure');
      figure.className = 'mem-review mem-' + mode;
      const snapshot = board.cloneNode(true);
      snapshot.inert = true;
      const caption = document.createElement('figcaption');
      if (rotation) {
        caption.innerHTML = 'The green torch turned.' + turnComparison();
      } else {
        caption.textContent = trail
          ? 'Blue marks the next square. The small numbers show the order.'
          : 'Blue flowers mark the squares you missed.';
      }
      figure.append(snapshot, caption);
      return figure;
    }
    function settle(pass, wrong) {
      lock();
      const elapsed = ((c.now() - startTime) / 1000).toFixed(1);
      lastLevel = size;
      if (pass) {
        wins++;
        best = Math.max(best, size);
      } else {
        lives--;
        draw(wrong, rotation || trail ? 'bad' : 'bad-empty');
      }
      let detail;
      if (rotation) {
        const change = compass[original] + ' to ' + compass[angles[changed]];
        detail = 'Torch ' + place(changed) + ' turned from ' + change + '.';
        if (!pass) {
          draw(changed, 'answer');
          detail += ' You chose ' + place(wrong) + '.';
        }
      } else {
        detail = selected.length + ' of ' + size + ' correct.';
        if (!pass) {
          targets.forEach((i, j) => {
            if (selected.includes(i)) return;
            if (trail && i === wrong) { draw(i, 'bad', j + 1); return; }
            const expected = !trail || j === selected.length;
            draw(i, expected ? 'answer' : 'missed', trail ? j + 1 : 0);
          });
          detail += ' You chose ' + place(wrong) + '.';
          if (trail) detail += ' Next was ' + place(targets[selected.length]) + '.';
          else detail += ' Missed ' + targets.filter(i => !selected.includes(i)).sort((a,b) => a-b).map(place).join(', ') + '.';
        }
        if (trail) detail += ' Trail ' + targets.map(place).join(' → ') + '.';
      }
      detail += ' Recall took ' + elapsed + ' s.';
      hud();
      history.push({
        replay: rotation ? [targets,changed,pass ? selected[0] : wrong]
          : [targets,pass ? selected : [...selected,wrong]],
        label: 'Round ' + (history.length + 1) + ' · ' + size + ' ' + noun,
        points: pass ? Math.round(90 * Math.sqrt(size / cap) + 10) : 0,
        detail,
        review: pass ? null : reviewMiss()
      });
      if (pass) {
        heading('pass', rotation ? 'Correct turn' : 'All correct', size + ' ' + noun);
        footer.textContent = size === cap ? 'Final level complete.' : 'Next round · ' + (size + 1) + ' ' + noun;
        if (size === cap) c.after(finish, 1050);
        else { size++; c.after(begin, 1100); }
      } else {
        heading('miss', lives ? 'One life left' : 'Out of lives', size + ' ' + noun);
        const tip = rotation ? '<span class="mem-direction">Green torch · ' + compass[original] + ' to ' + compass[angles[changed]] + '</span>' + turnComparison() :
          trail ? 'Next was ' + place(targets[selected.length]) + '. Badges show order.' : 'Blue flowers show missed cells.';
        size = Math.max(2, size - 1);
        footer.innerHTML = '<span role="status">' + tip + '</span><button class="mem-advance" type="button">' +
          (lives ? 'Retry · ' + size + ' ' + noun : 'See results') + '</button>';
        const next = footer.querySelector('button');
        next.addEventListener('click', () => {
          if (phase !== 'miss') return;
          if (lives) begin();
          else finish();
        });
      }
    }
    function finish() {
      phase = 'done';
      const score = best === cap ? 100 : Math.round(90 * Math.sqrt(best / cap) + 10 * wins / history.length);
      c.end({
        score,
        stats: [['Best span', best + ' ' + noun], ['Rounds cleared', wins + ' / ' + history.length], ['Final span', lastLevel + ' ' + noun]],
        note: best === cap ? 'You cleared the final level.' :
          'Your best completed span sets up to 90 points, with another 10 for the proportion of rounds cleared.',
        rounds: history
      });
    }

    c.keys(key => {
      if (!root.isConnected) return false;
      const space = key === ' ' || key === 'Enter';
      if (phase === 'miss' && space) {
        const next = footer.querySelector('button');
        if (next && document.activeElement === next) next.click();
        else if (next) next.focus({preventScroll:true});
        return;
      }
      if (phase !== 'play') return false;
      if (space) {
        if (document.activeElement === cells[pointer]) choose(pointer);
        else cells[pointer].focus({preventScroll:true});
        return;
      }
      const dir = { ArrowUp: -width, ArrowDown: width, ArrowRight: 1, ArrowLeft: -1 }[key];
      if (!dir) return false;
      const focused = cells.indexOf(document.activeElement);
      let index = focused < 0 ? pointer : focused;
      // Keep the whole board reachable, including sparse rows of torches.
      if (focused >= 0) {
        const count = cells.length;
        for (let j = 1; j <= count; j++) {
          const row = Math.floor(focused / width), col = focused % width;
          const pos = (row + col * width + (dir > 0 ? j : -j) + count) % count;
          const test = Math.abs(dir) === width
            ? (pos % width) * width + Math.floor(pos / width)
            : (focused + j * dir + count) % count;
          if (!cells[test].disabled) { index = test; break; }
        }
      }
      cells[pointer].tabIndex = -1;
      pointer = index;
      cells[pointer].tabIndex = 0;
      cells[pointer].focus({preventScroll:true});
    });
    // Arrow navigation remains in sync after tapping or tabbing to a cell.
    board.addEventListener('focusin', e => {
      if (phase !== 'play') return;
      const n = cells.indexOf(e.target);
      if (n < 0 || n === pointer) return;
      cells[pointer].tabIndex = -1;
      pointer = n;
      cells[pointer].tabIndex = 0;
    });
    begin();
  }

  games.trail = c => memory(c, 'trail');
  games.positions = c => memory(c, 'positions');
  games.rotation = c => memory(c, 'rotation');
})();
