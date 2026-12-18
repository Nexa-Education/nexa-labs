// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Nexa Education Ltd
// Nexa maths diagrams. No dependencies. In a browser use NexaMaths.render(id, values).
// In Node use const {models,render} = require('./nexa-maths.js'). All lengths are SVG units.
// Example: render("bar-model", [5, 2]) gives five equal parts with two highlighted.
// Each model exposes fields as [label, default, minimum, maximum, optional maximum-field index].
// Optional state includes hideLabels, transparent, moves, marks, pegs and strokes.
const NexaMaths = (() => {
    const I = '#261936', L = '#c8f23d', P = '#dfd2f5', C = '#fff6dd', B = '#2365eb', R = '#ff7966', W = '#ffffff', S = '#efe9fa', A = '#86c9ff', G = '#99e4cf', colours = [L, P, A, R, C, G, '#ffc04f', '#a29bfe', '#f4a7ce', '#80c9e3'];
    const n = (k, f) => Array.from({ length: k }, (_, i) => f(i)).join('');
    const line = (x, y, X, Y, w = 4, c = I) => `<path d="M${x} ${y}L${X} ${Y}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
    const box = (x, y, w, h, c = W, r = 0, b = 4, s = I) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}" stroke="${s}" stroke-width="${b}"/>`;
    const dot = (x, y, r, c, b = 4, s = I) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${s}" stroke-width="${b}"/>`;
    const poly = (a, c, w = 4) => `<polygon points="${a.join(' ')}" fill="${c}" stroke-width="${w}"/>`;
    const txt = (x, y, v, z = 27, c = I) => `<text x="${x}" y="${y}" text-anchor="middle" dy=".35em" font-family="Arial,sans-serif" font-size="${z}" font-weight="700" stroke="none" fill="${c}">${v}</text>`;
    const g = (v, x = 0, y = 0, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${v}</g>`;
    const fit = (v, w, h, max = 1) => { let k = Math.min(800 / w, 435 / h, max); return g(v, 450 - w * k / 2, 270 - h * k / 2, k); };
    let state = {}, seq = 0;
    const piece = (s, key = 'p' + seq++) => { const [x, y, r, f] = state.moves?.[key] || [0, 0, 0, 1]; return `<g data-piece="${key}" transform="translate(${x} ${y})"><g style="transform-box:fill-box;transform-origin:center;transform:rotate(${r}deg) scaleX(${f})">${s}</g></g>`; };
    const hit = (s, key) => `<g data-cell="${key}">${s}</g>`;
    const marked = (key, d) => state.marks?.[key] ? !d : d;
    const tile = (x, y, w, h, c, r = 8) => box(x, y + 6, w, h, I, r, 3) + box(x, y, w, h, c, r, 4);
    const coin = (x, y, r, c) => dot(x, y + 4, r, I, 3) + dot(x, y, r, c, 3.5);
    const models = [];
    function add(id, name, group, fields, draw, hint = 'Drag the pieces to rearrange them.') {
        models.push({ id, name, group, fields, draw, hint, defaults: fields.map(f => f[1]) });
    }
    const F = 'Fractions & ratio', N = 'Number & place value', D = 'Algebra & data', H = 'Shape & space', T = 'Counting & patterns';
    const shade = 'Tap a part to change its colour.', pen = 'Use the pen to mark the diagram.';
    add('bar-model', 'Bar model', F, [['Equal parts', 4, 1, 16], ['Shaded', 1, 0, 16, 0]], (a, b) => {
        let w = 720 / a;
        return '<path d="M90 181 Q96 154 130 154 H412 Q442 154 450 131 Q458 154 488 154 H770 Q804 154 810 181" fill="none" stroke-width="6"/>' +
            box(102, 228, 720, 145, S, 9, 0) + n(a, i => { let x = 90 + w * i, k = marked(i, i < b); return hit(poly([[x, 345], [x + w, 345], [x + w + 10, 360], [x + 10, 360]], k ? '#99bf22' : '#e5d4bb', 4) + box(x, 208, w, 137, k ? L : C, 0, 5), i); }) + poly([[810, 208], [820, 223], [820, 360], [810, 345]], P, 4);
    }, shade);
    add('hundred-square', 'Hundred square', F, [['Shaded', 30, 0, 100]], a => box(236, 58, 444, 444, S, 20, 0) + box(228, 48, 444, 444, A, 19, 5) + box(237, 57, 426, 426, P, 12, 3) + n(100, i => hit(box(245 + i % 10 * 41, 65 + Math.floor(i / 10) * 41, 41, 41, marked(i, i < a) ? L : C, 0, 3), i)), shade);
    function solid(a, b, h = 1, colour = B, layer = false) {
        // Project integer lattice points onto three visible faces.
        const pt = (i, j, z = 0) => [i * 30 + j * 10, j * 22 - z * 25 + 25 * h];
        return n(a, i => n(b, j => poly([pt(i, j, h), pt(i + 1, j, h), pt(i + 1, j + 1, h), pt(i, j + 1, h)], colour, 2.8) + line(...pt(i + .12, j + .14, h), ...pt(i + .86, j + .14, h), 2.3, '#cdeaff'))) +
            n(h, z => n(a, i => poly([pt(i, b, z), pt(i + 1, b, z), pt(i + 1, b, z + 1), pt(i, b, z + 1)], layer && z === 0 ? L : '#1653c6', 2.8)) + n(b, j => poly([pt(0, j, z), pt(0, j + 1, z), pt(0, j + 1, z + 1), pt(0, j, z + 1)], layer && z === 0 ? '#a7cc2b' : '#91caff', 2.8)));
    }
    add('dienes-blocks', 'Base ten blocks', N, [['Hundreds', 1, 0, 9], ['Tens', 2, 0, 10], ['Ones', 3, 0, 10]], (a, b, c) => {
        let cols = a > 4 ? 3 : 2, left = a ? Math.min(a, cols) * 427 : 0, units = b ? b * 48 + 100 : 0, h = 245 + Math.max(0, Math.ceil(a / cols) - 1) * 290, w = left + units + (c ? Math.min(c, 3) * 60 : 0);
        return fit(n(a, i => piece(g(solid(10, 10), 427 * (i % cols), 290 * Math.floor(i / cols)))) + n(b, i => piece(g(solid(1, 10), left + 48 * i, (h - 245) / 2))) + n(c, i => piece(g(solid(1, 1), left + units + 60 * (i % 3), h / 2 - 24 + Math.floor(i / 3) * 60 - (Math.ceil(c / 3) - 1) * 30))), w || 1, h, 1.18);
    });

    add('number-line', 'Number line', N, [['Start',-5,-100,100],['Step',1,1,25],['Intervals',10,2,12]],(a,b,c)=>{
        const step=744/c, y=257;
        const axis=line(43,y,857,y,5)+poly([[30,y],[55,y-12],[55,y+12]],I,2)+poly([[870,y],[845,y-12],[845,y+12]],I,2);
        return axis+n(c+1,i=>{
            const x=78+i*step,value=a+i*b,colour=value===0?L:W;
            const key='1-'+i,selected=marked(key,false),size=Math.min(33,Math.floor(step*1.46/Math.max(2,String(value).length)));
            const mark=hit(dot(x,y,27,'transparent',0)+line(x,y-18,x,y+18,4)+dot(x,y,selected?14:9,selected?R:colour,3.4)
                +(selected?poly([[x-13,206],[x+13,206],[x,226]],R,3):''),key);
            return mark+hit(box(x-29,y+28,58,63,'transparent',0,0)+txt(x,y+60,marked(i,false)?'?':value,size),i);
        });
    },'Tap points to mark them. Tap a number to hide or reveal it.');
    add('double-number-line', 'Double number line', F, [['Steps', 5, 1, 10], ['Top step', 20, 1, 50], ['Bottom step', 8, 1, 50]], (a, b, c) => n(2, r => { let y = 186 + r * 160; return line(90, y, 810, y, 5) + n(a + 1, i => { let x = 90 + 720 * i / a; return (r === 0 ? line(x, 186, x, 346, 2, P) : '') + line(x, y - 13, x, y + 13, 5) + dot(x, y, 8, i === a ? L : W, 3) + txt(x, y + (r ? 51 : -51), i * (r ? c : b), a > 8 ? 22 : 28); }); }), pen);
    add('ratio-table', 'Ratio table', F, [['Top value', 2, 1, 50], ['Bottom value', 5, 1, 50], ['Columns', 4, 2, 8]], (a, b, c) => { let w = Math.min(170, 740 / c); return fit(n(2, r => n(c, i => hit(box(i * w, r * 100, w, 100, marked(i + '-' + r, !i) ? L : C) + txt(i * w + w / 2, r * 100 + 50, (i + 1) * (r ? b : a), 34), i + '-' + r))), w * c, 200); }, shade);
    add('part-whole-model', 'Part-whole model', F, [['Left part', 7, 0, 500], ['Right part', 5, 0, 500], ['Hide whole', 0, 0, 1]], (a, b, c) => line(450, 148, 290, 390, 6) + line(450, 148, 610, 390, 6) + coin(450, 148, 95, L) + txt(450, 148, c ? '?' : a + b, 47) + n(2, i => coin(290 + i * 320, 390, 85, i ? C : P) + txt(290 + i * 320, 390, i ? b : a, 42)), pen);
    add('fraction-wall', 'Fraction wall', F, [['Rows', 8, 2, 12], ['Labels', 1, 0, 1]], (a, b) => { let h = 420 / a; return n(a, j => n(j + 1, i => { let w = 760 / (j + 1), x = 70 + w * i, y = 60 + h * j, k = j + '-' + i; return hit(box(x, y, w, h, marked(k, 2 * (i + 1) <= j + 1 && (j + 1) % 2 === 0) ? L : j % 2 ? C : P, 0, 3) + (b ? txt(x + w / 2, y + h / 2, j ? '1/' + (j + 1) : 1, Math.min(h * .54, 25)) : ''), k); })); }, shade);
    function digits(a) { return [Math.floor(a / 100), Math.floor(a / 10) % 10, a % 10]; }
    add('place-value-counters', 'Place value counters', N, [['Number', 243, 0, 999]], a => n(3, j => { let x = 76 + j * 252, v = [100, 10, 1][j]; return box(x, 56, 244, 424, j % 2 ? '#faf8ff' : '#fffaf0', 14, 3) + txt(x + 122, 105, ['Hundreds', 'Tens', 'Ones'][j], 28) + line(x, 149, x + 244, 149, 3) + n(digits(a)[j], i => { let X = x + 50 + i % 3 * 72, Y = 209 + Math.floor(i / 3) * 97; return piece(coin(X, Y, 31, [P, A, L][j]) + txt(X, Y, v, 21)); }); }));
    add('place-value-cards', 'Place value cards', N, [['Number', 372, 0, 999], ['Stack', 0, 0, 1]], (a, b) => n(3, i => { let x = 255 + 122 * i, y = b ? 209 : 63 + 145 * i, w = 390 - 122 * i; return piece(poly([[x, y], [x + w - 25, y], [x + w, y + 58], [x + w - 25, y + 116], [x, y + 116]], [P, A, L][i]) + n(3 - i, j => txt(x + 62 + 122 * j, y + 58, j ? 0 : digits(a)[i], 64))); }));
    // The faces and rims share a light source. The labels stay solid for contrast.
    function metals() {
        const ramps = {
            gold: ['#e39c23','#ffce4c','#fff4af','#ffde66','#f4b528','#bf7417'],
            silver: ['#8895ad','#d0d9e6','#ffffff','#e6edf7','#c0cada','#8693aa'],
            copper: ['#b8572e','#ed9057','#ffdbb2','#ffb57d','#e4824b','#a14c29']
        };
        return '<defs>' + Object.entries(ramps).map(([name, stops]) =>
            '<linearGradient id="nexa-metal-'+name+'" x1="12%" y1="0%" x2="83%" y2="100%">' +
            stops.map((c,i)=>'<stop offset="'+[0,23,36,49,75,100][i]+'%" stop-color="'+c+'"/>').join('') +
            '</linearGradient>').join('') + '</defs>';
    }
    function money(v, x, y) {
        const r = ({200:28.4,100:23.43,50:27.3,20:21.4,10:24.5,5:18,2:25.9,1:20.3})[v]*2.42;
        const metal = v>=100?'gold':v<5?'copper':'silver';
        const edge = {gold:'#c08212',silver:'#8793ac',copper:'#af532f'}[metal];
        const fill = k=>'url(#nexa-metal-'+k+')';
        const sides = v===100?12:[20,50].includes(v)?7:0;
        function face(radius, paint, width, stroke=I) {
            if (!sides) return dot(0,0,radius,paint,width,stroke);
            const vertices = Array.from({length:sides},(_,i)=>{
                const t = 2*Math.PI*(i+(sides===12 ? .5 : 0))/sides;
                return [radius*Math.sin(t),-radius*Math.cos(t)].map(u=>+u.toFixed(2)).join(' ');
            });
            const cmd = sides===7?' A '+(radius*1.95).toFixed(2)+' '+(radius*1.95).toFixed(2)+' 0 0 1 ':' L ';
            return '<path d="M '+vertices[0]+cmd+vertices.slice(1).concat(vertices[0]).join(cmd)+' Z" fill="'+paint+'" stroke="'+stroke+'" stroke-width="'+width+'"/>';
        }
        const rim = g(face(r,edge,4.5),0,7)+face(r,fill(metal),4.5);
        const ring = v>=100?dot(0,0,r*.687,fill('silver'),2.8):face(r-7,'none',2,edge);
        const glint = '<path d="M '+(-.81*r)+' '+(-.24*r)+' Q '+(-.68*r)+' '+(-.72*r)+' '+(-.23*r)+' '+(-.82*r)+'" fill="none" stroke="#fff" stroke-opacity=".82" stroke-width="3.3"/>';
        const label = v>=100?'£'+v/100:v+'p';
        return piece(g(g(face(r,S,0),4,12)+rim+ring+glint+txt(0,-1,label,Math.round(Math.min(40,r*(label.length===3 ? .60 : .73)))),x,y));
    }
    add('coins', 'Coins', N, [['Pounds',3,0,9],['Pence',88,0,99]], (pounds,pence)=>{
        const coins=[];
        let left=pounds*100+pence;
        for(const value of [200,100,50,20,10,5,2,1]) {
            while(left>=value){coins.push(value);left-=value;}
        }
        const cols=coins.length<=8?Math.min(4,coins.length):5;
        if (!cols) return '';
        const rows=Math.ceil(coins.length/cols);
        const faces=coins.map((v,i)=>{
            const row=Math.floor(i/cols), count=Math.min(cols,coins.length-row*cols);
            return money(v,85+170*(i%cols+(cols-count)/2),80+row*174);
        }).join('');
        return metals()+fit(faces,170*cols,174*rows,1.3);
    });
    add('counters', 'Counters', T, [['Rows', 3, 1, 10], ['Columns', 4, 1, 12]], (a, b) => fit(n(a * b, i => piece(coin(40 + i % b * 84, 40 + Math.floor(i / b) * 84, 34, i < b ? L : A))), b * 84, a * 84, 1.35));
    for (const directed of [false, true])
        add(directed ? 'directed-counters' : 'two-colour-counters', directed ? 'Directed counters' : 'Two-colour counters', directed ? D : T, [[directed ? 'Positive' : 'Blue', 5, 0, 15], [directed ? 'Negative' : 'Coral', 3, 0, 15]], (a, b) => { let m = Math.min(8, Math.max(a, b)), rows = Math.ceil(a / 8); return fit(n(2, j => n(j ? b : a, i => { let x = 49 + i % 8 * 100, y = 49 + (Math.floor(i / 8) + rows * j) * 100; return piece(coin(x, y, 42, (directed ? j : marked('p' + seq, !!j)) ? R : A) + (directed ? txt(x, y, j ? '−' : '+', 48) : '')); })), m * 100 || 1, (rows + Math.ceil(b / 8)) * 100 || 1, 1.2); });
    // Preserve a common baseline and unit width across all the rod lengths.
    add('counting-stick', 'Counting stick', T, [['Start',0,-100,100],['Step',5,1,50],['Intervals',10,2,12]], (a,b,c)=>{
        const w=780/c, x0=54, y=198, h=100;
        const active=state.marks?.['0-0'] ? -1 : Math.min(3,c-1);
        const chosen=Object.keys(state.marks||{}).find(k=>k.startsWith('1-')&&state.marks[k]);
        const focus=chosen?Number(chosen.slice(2)):active;
        const stick=n(c,i=>{
            const x=x0+i*w, lit=i===focus;
            const colour=lit?L:i%2?C:'#dac9f7', edge=lit?'#92ba20':i%2?'#e6c890':'#a78adc';
            return hit(poly([[x,y+h],[x+w,y+h],[x+w+10,y+h+13],[x+10,y+h+13]],edge,4.5)+
                box(x,y,w,h,colour,0,5)+line(x+7,y+8,x+w-7,y+8,3,'#ffffffaa'),'1-'+i);
        });
        const labels=n(c+1,i=>{
            const x=x0+w*i, v=a+b*i;
            return hit(box(x-Math.min(45,w*.38),319,Math.min(90,w*.76),62,'transparent',0,0)+
                line(x,y+h+18,x,y+h+31,4.5)+txt(x,362,marked(i,false)?'?':v,Math.min(36,Math.floor(w*1.39/Math.max(2,String(v).length)))),i);
        });
        return box(x0+8,y+18,794,h+8,S,8,0)+stick+
            poly([[834,y],[844,y+13],[844,y+h+13],[834,y+h]],'#ad94dc',4.5)+labels;
    },'Tap a section to highlight it. Tap a number to hide or reveal it.');
    add('cuisenaire-rods','Cuisenaire rods',N,[['Longest rod',10,1,10],['Show units',0,0,1]],(a,b)=>{
        const faces=[W,'#ff435c','#b8f43e','#ff45c8','#ffe132','#009875','#382e48','#b97748','#345dff','#ff8530'];
        const edges=['#d4cce6','#d4234c','#81bf1f','#cb209e','#e9a620','#096955','#181424','#905330','#1748b3','#da6124'];
        const unit=73, h=35, pitch=54;
        return fit(n(a,i=>{
            const w=(i+1)*unit,side=edges[i];
            const body=poly([[0,h],[w,h],[w+9,h+9],[9,h+9]],side,4.3)+
                poly([[w,0],[w+9,9],[w+9,h+9],[w,h]],side,4.3)+
                box(0,0,w,h,faces[i],1,4.5)+line(6,6,w-6,6,3,'#ffffff66');
            const divisions=b?n(i,j=>line((j+1)*unit,0,(j+1)*unit,h,2.4,i===6?W:I)):'';
            return piece(g(body+divisions,0,i*pitch));
        }),unit*a+9,a*pitch-10,1.45);
    });
    const pip = [[0, 0], [-1, -1], [1, 1], [1, -1], [-1, 1], [-1, 0], [1, 0]];
    const spots = (v, x, y, u, r, c = I) => [[], [0], [1, 2], [1, 0, 2], [1, 2, 3, 4], [1, 2, 3, 4, 0], [1, 2, 3, 4, 5, 6]][v].map(i => dot(x + u * pip[i][0], y + u * pip[i][1], r, c, 0)).join('');
    add('dice', 'Dice', T, [['First die', 3, 1, 6], ['Second die', 5, 1, 6]], (a, b) => n(2, i => piece(tile(210 + i * 265, 163, 215, 215, i ? P : L, 32) + spots(i ? b : a, 318 + i * 265, 270, 62, 19))));
    add('place-value-dice', 'Place value dice', N, [['Hundreds', 4, 0, 9], ['Tens', 2, 0, 9], ['Ones', 7, 0, 9]], (...v) => n(3, i => piece(tile(107 + i * 239, 165, 208, 208, [P, A, L][i], 35) + txt(211 + i * 239, 269, v[i] * 10 ** (2 - i), 60))));
    add('dominoes', 'Dominoes', T, [['Left', 4, 0, 6], ['Right', 6, 0, 6]], (a, b) => piece(tile(168, 129, 564, 282, C, 30) + line(450, 148, 450, 392, 5) + spots(a, 309, 270, 79, 23) + spots(b, 591, 270, 79, 23)));
    for (const hungarian of [false, true])
        add(hungarian ? 'hungarian-frame' : 'ten-frame', hungarian ? 'Hungarian frame' : 'Ten frame', T, [['Counters', 7, 0, 10]], a => hungarian ?
            box(151, 120, 598, 300, C, 15) + line(450, 120, 450, 420) + n(10, i => { let [x, y] = pip[[1, 3, 0, 4, 2][i % 5]]; return hit(dot(300 + 300 * Math.floor(i / 5) + 88 * x, 270 + 88 * y, 37, marked(i, i < a) ? (i < 5 ? L : A) : W), i); }) :
            n(10, i => { let x = 100 + 140 * (i % 5), y = 130 + 140 * Math.floor(i / 5); return hit(box(x, y, 140, 140, C) + (marked(i, i < a) ? coin(x + 70, y + 70, 49, i < 5 ? L : A) : ''), i); }), 'Tap a space to add or remove a counter.');
    add('number-frames', 'Number frames', T, [['First', 7, 1, 10], ['Second', 3, 1, 10]], (a, b) => { let w = Math.ceil(a / 2) * 92; return fit(n(2, j => { let v = j ? b : a, d = Math.floor(v / 2) * 92, e = Math.ceil(v / 2) * 92; return piece(g(poly([[0, 0], [e, 0], [e, 92], [d, 92], [d, 184], [0, 184]], j ? L : A) + n(v, i => dot(46 + 92 * Math.floor(i / 2), 46 + i % 2 * 92, 30, W, 3)), j ? w + 58 : 0, 0)); }), w + 58 + Math.ceil(b / 2) * 92, 184, 1.3); });
    add('rekenrek', 'Rekenrek', T, [['Top left', 7, 0, 10], ['Bottom left', 3, 0, 10]], (a, b) => box(48, 114, 804, 312, C, 24, 5) + box(82, 143, 736, 254, W, 12) + n(2, j => { let y = 211 + j * 118; return line(82, y, 818, y, 7) + n(10, i => hit(dot(119 + i * 52 + (i < (j ? b : a) ? 0 : 194), y, 25, i < 5 ? R : C, 3), j + '-' + i)); }), 'Tap a bead to slide it and its neighbours.');
    add('unit-box', 'Unit box', H, [['Across', 4, 1, 10], ['Deep', 3, 1, 10], ['High', 2, 1, 10]], (a, b, c) => fit(solid(a, b, c, c === 1 ? L : B, true), a * 30 + b * 10, b * 22 + c * 25, 3), pen);
    for (const discs of [false, true])
        add(discs ? 'algebra-discs' : 'algebra-tiles', discs ? 'Algebra discs' : 'Algebra tiles', D, [['x²', 1, 0, 4], ['x', 3, 0, 8], ['Units', 4, 0, 9]], (a, b, c) => {
            if (discs)
                return fit(n(3, j => n([a, b, c][j], i => { let x = 45 + i * 93, y = 50 + 116 * j; return piece(coin(x, y, 40, [P, A, L][j]) + txt(x, y, ['x²', 'x', '1'][j], 31)); })), 93 * Math.max(1, a, b, c), 332, 1.2);
            let x = a ? Math.min(2, a) * 165 : 0, y = x + b * 39 + (b ? 24 : 0);
            return fit(n(a, i => piece(box(i % 2 * 165, 165 * Math.floor(i / 2), 150, 150, P, 3) + txt(i % 2 * 165 + 75, 165 * Math.floor(i / 2) + 75, 'x²', 35))) + n(b, i => piece(box(x + i * 39, 0, 30, 150, A, 3, 3) + txt(x + i * 39 + 15, 75, 'x', 21))) + n(c, i => piece(box(y + i % 3 * 39, 39 * Math.floor(i / 3), 30, 30, L, 3, 3) + txt(y + i % 3 * 39 + 15, 15 + 39 * Math.floor(i / 3), 1, 18))), y + (c ? 117 : 0) || 1, a > 2 ? 315 : 150, 1.45);
        });
    add('equation-solver', 'Equation solver', D, [['Number of x', 2, 1, 5], ['Add', 3, 0, 12], ['Value of x', 4, 1, 12], ['Reveal', 0, 0, 1]], (a, b, c, d) => { let w = a * 53 + (b ? 83 : 0); return poly([[450, 277], [375, 450], [525, 450]], P) + line(125, 277, 775, 277, 12) + dot(450, 277, 17, L) + n(2, i => box(97 + 400 * i, 249, 306, 27, C, 9)) + n(a, i => tile(250 - w / 2 + 53 * i, 174, 46, 66, A, 6) + txt(273 - w / 2 + 53 * i, 207, d ? c : 'x', 25)) + (b ? txt(250 + w / 2 - 42, 208, '+ ' + b, 26) : '') + coin(650, 190, 52, L) + txt(650, 190, a * c + b, 34) + txt(450, 92, (a === 1 ? '' : a) + 'x' + (b ? ' + ' + b : '') + ' = ' + (a * c + b), 38); }, 'Change the equation, then reveal the value of x.');
    add('average-and-range-tiles', 'Average and range tiles', D, [['A', 2, 0, 10], ['B', 6, 0, 10], ['C', 4, 0, 10], ['D', 8, 0, 10]], (...v) => { let mean = v.reduce((x, y) => x + y) / 4; return line(129, 416, 771, 416, 5) + n(4, i => n(v[i], j => piece(box(177 + 151 * i, 382 - j * 34, 93, 34, [A, P, L, R][i], 3, 3))) + txt(224 + i * 151, 453, v[i], 23)) + `<path d="M114 ${416 - 34 * mean} h672" fill="none" stroke="#6035c1" stroke-width="5" stroke-dasharray="10 8"/>` + txt(450, 502, 'Mean ' + mean + '      ·      Range ' + (Math.max(...v) - Math.min(...v)), 24); }, 'Move the tiles to level the stacks. The dashed line marks the original mean.');
    add('prime-factor-tiles', 'Prime factor tiles', D, [['First number', 24, 2, 120], ['Second number', 36, 2, 120]], (a, b) => n(2, j => { let v = j ? b : a, f = []; for (let i = 2; i <= v; i++)
        while (v % i === 0) {
            f.push(i);
            v /= i;
        } let y = 182 + j * 175; return txt(118, y, (j ? b : a) + ' =', 31) + n(f.length, i => piece(tile(198 + 113 * i, y - 44, 84, 88, colours[[2, 3, 5, 7].indexOf(f[i])] || C, 12) + txt(240 + 113 * i, y, f[i], 31)) + (i ? txt(183 + 113 * i, y, '×', 22) : '')); }));
    for (const axes of [true, false])
        add(axes ? 'coordinate-pegboard' : 'geoboard', axes ? 'Coordinate pegboard' : 'Geoboard', H, [['Intervals', 8, 4, 10]], a => {
            let d = 420 / a, start = axes ? Math.floor(a / 2) : 0, pt = k => [240 + k % (a + 1) * d, 480 - Math.floor(k / (a + 1)) * d], ps = state.pegs ?? [a + 2, 2 * a, (a - 1) * (a + 1) + Math.ceil(a / 2)];
            return box(216, 36, 468, 468, '#f8f5fd', 16, 3) + n(a + 1, i => line(240 + i * d, 60, 240 + i * d, 480, i === start && axes ? 3 : 1.7, i === start && axes ? I : P) + line(240, 480 - i * d, 660, 480 - i * d, i === start && axes ? 3 : 1.7, i === start && axes ? I : P) + (axes ? txt(240 + i * d, 524, i - start, 18) + txt(193, 480 - i * d, i - start, 18) : '')) + (axes ? txt(702, 480 - start * d, 'x', 24) + txt(240 + start * d, 18, 'y', 24) : '') + (ps.length > 2 ? poly(ps.map(pt), '#c8f23d99') : ps.length === 2 ? line(...pt(ps[0]), ...pt(ps[1]), 5) : '') + n((a + 1) ** 2, i => hit(dot(...pt(i), 15, 'transparent', 0) + dot(...pt(i), ps.includes(i) ? 8 : 4.5, ps.includes(i) ? R : I, 2), i));
        }, 'Tap pegs in order to build a shape. Tap a selected peg to remove it.');
    add('pentominoes', 'Pentominoes', H, [['Pieces', 12, 1, 12]], a => {
        // One representative of each free pentomino.
        const forms = ['.##/##./.#.', '#####', '#./#./#./##', '##/##/#.', '##../.###', '###/.#./.#.', '#.#/###', '#../#../###', '#../##./.##', '.#./###/.#.', '.#../####', '##./.#./.##'];
        return n(a, i => { let rows = forms[i].split('/'); return piece(g(rows.map((row, j) => [...row].map((v, k) => v === '#' ? box(k * 32, j * 32, 32, 32, colours[i % 10], 0, 2.8) : '').join('')).join(''), 145 + i % 4 * 202 - rows[0].length * 16, 111 + Math.floor(i / 4) * 155 - rows.length * 16)); });
    });
    add('tangrams', 'Tangrams', H, [['Spread', 0, 0, 1]], a => {
        const shapes = [[[0, 0], [4, 0], [2, 2]], [[0, 0], [2, 2], [0, 4]], [[4, 2], [4, 4], [2, 4]], [[2, 2], [3, 1], [3, 3]], [[0, 4], [1, 3], [2, 4]], [[1, 3], [2, 2], [3, 3], [2, 4]], [[4, 0], [4, 2], [3, 3], [3, 1]]];
        return n(7, i => { let [x, y] = [[0, -42], [-88, 0], [65, 48], [12, -3], [-57, 58], [0, 38], [94, -20]][i]; return piece(poly(shapes[i].map(([u, v]) => [450 + (u - 2) * (a ? 78 : 105) + a * x, 270 + (v - 2) * (a ? 78 : 105) + a * y]), colours[i])); });
    });
    add('pattern-blocks', 'Pattern blocks', H, [['Sets', 1, 1, 2]], a => {
        let h = Math.sqrt(3) * 50;
        let shapes = [[[50, 0], [150, 0], [200, h], [150, 2 * h], [50, 2 * h], [0, h]], [[0, h], [50, 0], [150, 0], [200, h]], [[0, h], [50, 0], [150, 0], [100, h]], [[0, h], [50, 0], [100, h]], [[0, 0], [100, 0], [100, 100], [0, 100]], [[0, 50], [86.603, 0], [186.603, 0], [100, 50]]];
        return fit(n(a, j => n(6, i => piece(g(poly(shapes[i], colours[i]), [0, 254, 498, 50, 304, 489][i], j * 380 + [0, 38, 38, 226, 220, 245][i])))), 680, a * 380 - 40, 1.15);
    });
    add('tak-tiles', 'Tak-Tiles', D, [['x length', 5, 2, 8], ['y length', 3, 1, 6], ['Separate', 1, 0, 1], ['Dot patterns', 0, 0, 1]], (a, b, c, patterns) => { if (patterns)
        return n(9, i => piece(g(tile(0, 0, 129, 129, C, 12) + n(i + 1, k => dot(28 + 36 * (k % 3), 28 + 36 * Math.floor(k / 3), 10, I, 0)), 239 + i % 3 * 147, 55 + Math.floor(i / 3) * 146))); let x = a * 36, y = b * 36, gap = c * 20; return fit(n(4, i => { let w = i % 2 ? y : x, h = i > 1 ? y : x, X = i % 2 * (x + gap), Y = (i > 1 ? x + gap : 0); return piece(box(X, Y, w, h, [P, A, A, L][i]) + txt(X + w / 2, Y + h / 2, ['x²', 'xy', 'xy', 'y²'][i], Math.min(32, w * .55, h * .55))); }), x + y + gap, x + y + gap, 1.4); }, 'Join the four areas to make a square with side length x + y.');
    function render(id, values, options = {}) {
        let m = models.find(m => m.id === id);
        if (!m)
            throw Error('Unknown diagram');
        let v = [];
        m.fields.forEach(([k, d, min, max, link], i) => { let value = values?.[i]; v.push(Math.max(min, Math.min(link == null ? max : v[link], Number.isFinite(value) ? Math.round(value) : d))); });
        state = options;
        seq = 0;
        let body = m.draw(...v);
        if (options.hideLabels)
            body = body.replace(/<text [^>]+>[^<]*<\/text>/g, '');
        let paths = (state.strokes || []).map(({ colour, points }) => `<path stroke="${[I, B, '#bc2451', '#00816b'].includes(colour) ? colour : I}" stroke-width="5" fill="none" d="M${points.map(([x, y]) => [+x, +y].join(' ')).join(' L')} l.01 .01"/>`).join('');
        return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 540" width="900" height="540" role="img" aria-label="${m.name.replaceAll('&', '&amp;')}" stroke="${I}" stroke-linecap="round" stroke-linejoin="round"><title>${m.name}</title><metadata>Nexa Labs © 2026 Nexa Education Ltd. Original diagram licensed under CC BY-SA 4.0. https://creativecommons.org/licenses/by-sa/4.0/ Source https://github.com/Nexa-Education/nexa-labs</metadata>${options.transparent ? '' : box(0, 0, 900, 540, W, 0, 0)}<g id="diagram">${body}</g><g id="annotations">${paths}</g></svg>`;
    }
    return { models, render };
})();
if (typeof module !== 'undefined')
    module.exports = NexaMaths;
