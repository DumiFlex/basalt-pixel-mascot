/* The letter with a reminder. It lies there until you have answered */
const INK = { k: '#2a1a24', p: '#fff6e2', l: '#cbb58d', s: '#e6d3ad', r: '#e8435a', d: '#b02840', w: '#ff9aa8' },
  ROWS = [
    'kkkkkkkkkkkkkkkkk',
    'klppppppppppppplk',
    'kpllpppppppppllpk',
    'kppplppppppplpppk',
    'kpppplldddllppppk',
    'kpppppdwrrdpppppk',
    'kppppldrrrdlppppk',
    'kppplpdrrrdplpppk',
    'kppplppdddpplpppk',
    'kpllpppppppppllpk',
    'klssssssssssssslk',
    'kkkkkkkkkkkkkkkkk',
  ];
export const LETTER = { w: 17, h: ROWS.length, px: ROWS.flatMap(r => [...r].map(c => INK[c])) };
