/* Made by tools/badges.mjs from the drawings there; don't edit by hand. icons.js turns it into pictures. */
export const COLOURS = {
  k: '#17131f',
  w: '#ffffff',
  W: '#c9d1e8',
  h: '#8f97b5',
  H: '#5d6385',
  j: '#3a3d58',
  r: '#e8494f',
  R: '#a82a42',
  q: '#ff9db0',
  Q: '#d9668a',
  o: '#ff9238',
  O: '#c65a24',
  y: '#ffd34d',
  Y: '#d99526',
  c: '#fff1c2',
  n: '#56c06a',
  N: '#2c8050',
  l: '#b0e86f',
  b: '#4a9df0',
  B: '#2a60b8',
  a: '#a6e2ff',
  v: '#9b74f0',
  V: '#5f3fae',
  u: '#d3bfff',
  m: '#a9683a',
  M: '#6d3f28',
  t: '#e3b277',
};
/* middle, light edge, dark edge */
export const TILES = {
  shared: ['#46568c', '#6b7db8', '#303c66'],
  cobble: ['#6a4f96', '#9174c4', '#49346c'],
  rollo: ['#33784f', '#56a673', '#215338'],
  bruno: ['#9a6540', '#c78e5f', '#6d4328'],
  gus: ['#a04a60', '#cf7487', '#713043'],
  moby: ['#23749a', '#4aa3c8', '#17506d'],
  brick: ['#8a6a4a', '#b8946c', '#5f4630'],
  nimbo: ['#3f4a8a', '#6b78c0', '#2a3262'],
  nook: ['#5c5a63', '#8a8792', '#403e47'],
};
export const GOLD = ['#ffd34d', '#ffe48a', '#d99526'];
/* runs of one colour, from the top left, row by row: '12.3k' is twelve empty pixels and three dark ones; '*' is a golden frame */
export const ICONS = {
  shared: {
    'first-secret':
      '106.4k19.k4qk17.kw5qk15.k3w5qk13.k2qw7qk12.k4qw5qk12.kwq5w2qwk11.k12wk10.k12wk10.k5wq6wk11.kqw5q2wqk12.k10qk12.k10bk13.k8bk15.k6qk17.k4qk19.4k',
    'half-secrets':
      '106.4k19.k2nkWk17.kw2nk2Wk15.k3wnk3Wk13.k2nw2nk4Wk12.k4nyk2WhWk12.kyn3yk4Wk11.k6yk5Wk10.k6yk5Wk10.k5ynk2Wh2Wk11.kny3nk4Wk12.k5nk4Wk12.k5rkWh2Wk13.k4rk3Wk15.k3nk2Wk17.k2nkWk19.4k',
    'all-secrets':
      '*31.k3.k3.k14.krk.krk.krk13.k2yk3yk2yk13.k9yk13.k9Yk10.c3.9k10.cwc3.k6yk11.c3.ky2c5yk14.ky2c5yk13.k2y2c4yYyk12.k2y2c5yYk12.k5yo3yYk12.k2oy5oyok12.k10ok12.k5oy4ok2.c9.k2yo5yoYk.cwc9.k7yYk3.c10.k6y2Yk15.k3y3Yk17.k3yYk19.4k',
    'fed-1':
      '105.5k7.t9.2k5tk3.t11.k7tk14.kt3c5tk12.kt5c4t2k3.t7.k2t3c3tM3t3k7.k2tM6tM5tmk6.k2tM2t2M8tmk6.k5t2M6tMtmk6.k15tmk6.k10t2M2t2mk6.k2t2M6t2M2t2mk7.k12t2mk8.k4t3M5t2mk9.k9t3mk11.ktm4t4mk13.2k6m2k16.6k',
    'fed-50':
      '59.3k19.2k3w2k16.k7wk13.2k9w2k10.k13wk8.k15wk6.k17wk5.k11w3W3wk5.k6wW2wWw3W3wk6.k5wW2wWw3W2wk8.k4wW2wWw3Wwk10.k3wW2wWw3Wk11.k8w3Wk11.k11Wk11.k8w3Wk11.k8w3Wk11.k11rk11.k11rk12.11k',
    menu: '107.2k21.k2yk20.k2yk18.2k4h2k15.kw4W3hk13.k3w5W2hk11.kW4w5W2hk9.khW4w5W3hk8.k2W4w6W2hk8.k2W4w6W2hk7.kh2W3w7W3hk6.kh3W2w7W3hk5.20k3.ky7c4y8Yk2.k12y8Yk3.20k',
    things:
      '53.5k4.2k12.k5rk2.k2yk10.k2rq4r3k2y3k8.k2rq3rk8yk7.k7rk6yk8.k7r2k4yk10.k5r2k2y2Y2yk10.2kW2k.kyY2kYyk11.kWk3.2k2.2k8.20k3.k3ck12Mk3ck2.k4ck11Mk3ck2.5ck7t3mk5c2.3c2k8t4m2k3c2.3k4t4M2t6m3k4.k4t4M2t6mk6.k10t6mk6.k10t6mk6.k10t6mk7.16k',
    'tap-100':
      '34.y23.y4.y13.y8.y15.y26.2k21.k2wk20.k2wk15.3y2.k2w2k2.3y14.k4w2k16.2k2wW3w2k13.k2wkwWwW3wk12.k4wWwWwW2wk12.k3wWwWwW2wk13.k7w2Wk13.k7wWk15.k5w2Wk15.k5wWk17.6k',
    'play-10':
      '107.7k16.k7rk14.krq5r2wk12.k2r2q4r2wWk11.k2rq4r2wWRk10.k7r2wWr2Rk9.k5r3wW2r2Rk9.k4r2w2W3r2Rk6.2c.k2r3wW5r2Rk4.2c4.k3wW5r2Rk11.kw2W5r3Rk10.c.k6r3Rk9.2c3.k7Rk8.2c6.7k17.c21.2c20.2c',
    'wake-10':
      '59.2k16.6k2y6k9.k5y4k5yk7.k5y6k5yk6.k4yk6rk4yk6.k3yk8rk3yk7.kyk2r2w2h2w2rkyk9.k2r3wk4w2rk9.k2r4wk5w2rk8.k2r4wk6wrk8.k2rh3wk4whwrk8.k2rh3w4kwh2wk8.k2r12wk8.k2r12wk9.k2r10wk11.k2r2w2h4wk12.2k2r6w2k11.kh2k3r3w2khk9.khk2.6k2.khk9.k12.k',
    'crew-5':
      '103.k8.2k11.2ky2k5.k2bk9.k5yk3.k4bk7.k7yk.k6bk6.kyk2yk2yk.kbk2bkbk6.kyk2yk2yk.kbk2bkbk6.k7y3k6bk7.3k2y2k3rk2b3k8.k2n2k6r2k3vk6.k4nk6rk5vk4.k5nkrk2rk2rk4vk4.knk2nk2rk2rk2r2k2vkvk3.knk2nk8r2k2vkvk3.k5nk7rk5vk3.k5nk6rk5vk5.k4n2k5rk5vk6.k2nk2.k2r2k.k3vk8.2k4.2k4.3k',
    'answers-100':
      '76.16k7.k16wk5.k18wk4.k18wk4.k2w2n2w3nw3n2wN2wk4.k3wn2wnwnwnwn2wN2wk4.k3wn2wnwnwnwn2wN2wk4.k3wn2wnwnwnwn2wN2wk4.k3wn2wnwnwnwnwN3wk4.k2w3nw3nw3n2wN2wk4.k18wk4.k18wk4.k18wk5.k16Wk7.2k5w9k9.k4wk18.k2w2k19.kwk22.k',
    'party-5':
      '58.4k17.a.k4yk18.k4yk18.k4yk3.2l8.2q3.6k3.2l8.2q3.k4vk17.ky5vk16.k3y3vkw15.k5yvk15.k7yvk2.2o6.2a2.k2v5yvk2.2o9.k2r3v4yvk12.k4r3v2yvk12.k7r3vk11.kv9r2vk10.k3v9rk9.k5v8rvk8.k7v7rk9.14k',
    friend:
      '60.2k3.2k16.k2qk.k2qk14.k4qk4qk12.k2qw8qk11.k11qk11.k10qQk7.2k3.2k7qQk7.k2rk.k2rk5qQk7.k4rk4rk3qQk7.k2rw8rkqQk8.krw9rkQk9.k10rR2k10.k10rRk12.k8rRk14.k6rRk16.k4rRk18.k2rRk20.kRk22.k',
    stage:
      '51.18k5.k18rk4.k18rk4.k18Rk4.k2rRyjy2j2y2jyjyR2rk4.k2rRr3j4H3jrR2rk4.k2rRr3j4H3jrR2rk4.k2rRr2j2H2y2H2jrR2rk4.k2rRr2j2H2y2H2jrR2rk4.k2rRrj8yjrR2rk4.k2rRrjH6yHjrR2rk4.k2rRrj2H4y2HjrR2rk4.k2rRr2H2y2Y2y2HrR2rk4.k4r2HyY2HYy2H4rk4.k2rj12Hj2rk4.k2rj12Hj2rk4.k2r14y2rk4.k2j14y2jk5.18k',
    photo:
      '90.c13.8k.cwc11.k8hk.c12.k8hk10.18k5.k7h4k7hk4.k6hk4Wk6hk4.k2H2rHk2W2B2WkH2y2Hk4.k4Hk2W2a2B2Wk2y2Hk4.k4HkWB2ak2BWk4Hk4.k4HkWB4kBWk4Hk4.k4HkW2B2k2BWk4Hk4.k4Hk2W4B2Wk4Hk4.k5Hk2W2B2Wk5Hk4.k6jk4Wk6jk4.k7j4k7jk5.18k',
    hidden:
      '81.6k17.kn2l3nk3.2q9.3kl6n2kqyq8.k12nk2q7.knl7n2l3nk7.knl14nk6.k16nk6.k3n10k3nk6.k3nk3w2k3wknlnk5.k2nlnkw4kw3k2nlnk4.knl2nkw4kw3k5nk2.k5n10k5nk2.k20nk2.kN5nN6nN6nk3.knN2nNnN4nNnN2nNnk4.k18Nk5.k16Nk7.16k',
    goals:
      '81.6k16.2kw4kw2k13.k4w2h4wk11.k5w2h5wk9.k6w2h6wk7.k7w2h7wk6.3k4w4k4w3k6.3kh2w6k2wh3k5.4kw2h6k2hw4k4.4k2w8k2w4k4.3k4w6k3wW3k5.k5wh4kh3w2Wk6.k5wh5whw3Wk6.k3wkh6whk3Wk7.5k6w5k9.5k3wW5k11.4k5W3k13.2k2w4W2k16.6k',
    bowled:
      '63.2k17.y3.k2w2k15.y3.k4wk9.y5.y2.k4wk10.y4.y2.k4wk11.y6.k2r2wk12.y5.k2w2rk7.2y.5k3.k3wWwk8.k3b2Bk.k4w2Wk7.k2bk3bB2k4w3Wk5.k3bkbkb2Bk4w3Wk4.k6bk2b2Bk3w3Wk4.k3bk5b2Bk2w3Wk5.k9b2Bk2w3Wk5.kB7b3Bk2w3Wk5.kB7b3Bk2w2Wk7.k2B3b4B3kw2Wk8.k7Bk3.3k10.k5Bk18.5k',
    'days-7':
      '55.2k6.2k13.k2hk4.k2hk10.3k2h6k2h3k7.k2rk2hk4rk2hk2rk6.k2rk2hk4rk2hk2rk6.k3r2k6r2k3rk6.k16rk6.k16wk6.k4w7B5wk6.k4w7B5wk6.k8w3B5wk6.k7w3B6wk6.k6w3B7wk6.k6w3B7wk6.k6w3B7wk6.k16wk6.k16Wk6.k16Wk7.16k',
    wardrobe:
      '35.3k20.k3wk18.kw2kwk19.3kwk19.k2wk18.8k14.2kbB4aBb2k11.k4bB2aB4bk8.2k5bB2aB5b2k5.k8b2B8bk3.k13b3B4bk3.k12b3B3bk5.k11b3B3bk5.k2b12w2bk7.kb12wbk9.k9b3Bk10.k9b3Bk10.k9b3Bk10.k9b3Bk10.k9b3Bk11.12k',
    coins:
      '57.6k17.k6yk15.ky2c5yk.c11.ky2c3Y2yYycwc10.k2y2c2Y3yYkc10.ck4y2Y3yYk12.k4y2Y2y2Yk12.k4y2Y2y2Yk12.k4y2Yy3Yk13.kyY2y4Yk11.9k2Yk11.k3c6y2k12.k9y8k6.k8Yk3c5yk4.kc9k8Yk4.k3c6yk8yk4.k9Yk8Yk4.k9Yk8Yk5.9k.8k',
    grown:
      '*55.10k13.k7y3Yk10.3ky2c4y3Y3k7.k4y2c2y2w3Y3yk6.k4y2cy4w2Y3yk6.k2yky2cy4w2Yk2yk6.k2yky2c2y2w3Yk2yk6.k2yky2c4y3Yk2yk7.k9y3Y2yk8.k9y3Y2yk9.3k6y2Y3k12.k6y2Yk15.2k4y2k17.k4yk18.k4yk16.3k4y3k13.k10yk12.k10Yk12.k10Yk13.10k',
  },
  cobble: {
    movies:
      '66.3k15.6k3jk8.6k3j2w3jwk5.3k3j2w3j2w4jwk4.k2w3j2w4j2w3j2wk4.kw4j2w3j2w3j3k5.kw3j2w3j6k8.k3j15k5.4k15jk4.k18jk4.k18jk4.k3j8h4y3jk4.k11j4y3jk4.k3j5h3j4y3jk4.k11j4y3jk4.k18jk4.20k4.20k5.18k',
    'lava-10':
      '84.o18.y3.3o16.3r2.oyo16.3r2.oyo16.3r3.o39.13k10.ko8y4o4k6.k13ok3hk5.k13o2k2hk5.k2h2o3h2oh3H2Vkhk5.k2h2o6h3H2Vkhk5.k2h2o6h3H2Vkhk5.k10h3H2k2hk5.k5h2o3h3Hk3hk5.k5h2o3h3H4k6.k10h3Hk9.k10h3Hk10.13k',
    'marsh-5':
      '37.k5.2kmk12.2kWk3.k2mk11.2k4W3km2k11.k3w3Wk2mk12.k4w4W2k14.k4w3Wtk14.kt4wW2tk14.2k2tw5tk11.2k2mk3tm2tk11.k2m3k3mt2k11.km2k3.kt2k14.k5.2k17.k3.kok3.k12.kok2.k2ok.kok11.k2o2k4ok3ok9.k4ok8ok9.k5o4y5ok9.k3o6y3ok10.k3o6y3ok11.k3o4y3ok13.10k',
    'pebble-5':
      '64.4w22.w22.w22.4w16.3w22.w22.3w17.7k15.2k5W2h2k12.k9W2hk10.k11W2hk8.k5W5h2W3hk6.khWhkhk3hkhk5hk5.k4hk5hk6hk5.k2hq9hq4hk6.k14hHk8.kH11hHk10.k2H7h2Hk12.2k7H2k15.7k',
    'cairn-3':
      '82.4k19.k4Wk17.k6Wk16.k6Wk17.k4h2k16.kh4k2hk14.k9hk14.k7hk14.3k5H2k13.k3W5k2Wk11.k12Wk10.k2W8h2Wk11.k10hk11.5k4h5k9.k5h4k5hk7.k16hk6.k16hk7.k14Hk9.4k6h4k14.6k',
    thrown:
      '44.2k19.3k2rk15.3k2r2ork4.w8.2k3r3ork13.k3r2o2york8.u3.k2r2o3yo2rk10.2k2ro4y2ork10.k2ro6yo2rk9.5k5y2o2rk8.k3W2hk3y2o2rk8.k6Whky2o3rk7.k7W2hk2o2rk7.k3WH2WhHW2hk3rk7.k4W4hH2hk2rk8.k3W8hkrk9.kh2W8hkrk9.kh2W2H5hH2k11.k8hH2k5.w7.k2H3h2Hk16.kh3Hhk6.u11.5k',
  },
  rollo: {
    hats: '51.8k2.8k5.k8a2y8qk4.k8a2y8qk5.8k2H8k13.k2Hk18.2ky2ky2k14.2kq6yr2k11.krqr6yr2bk10.krqr6yr2bk9.krq2r6yr3bk8.k3r8y3bk7.k4r8y4bk6.k4r8y4bk6.k4r8y4bk6.2k3r8y3b2k5.k18Bk4.k18Bk5.18k',
    hat: '39.k15.3k3.2kwk3.k9.k3wk.k3wk.2kvk8.k3wk.kwqw2k2vk9.kwqwk.kwqwk.kvk9.kwqwk.kwqwk.kvk9.kwq2w2kwqwk.kvk9.kw2qwkw2qw2kvk7.18k5.k3H12k3Hk4.k3H12k3Hk5.3k12j3k8.k12rk10.k12rk10.k12rk10.kj2H9jk10.kj2H9jk10.kj2H9jk10.kj2H9jk10.kj2H9jk11.12k',
    'coffee-10':
      '79.w4.w19.w4.w18.w4.w17.w4.w39.13k10.kw11MW3k7.k10w3Wk2wk6.k10w3Wk2wk6.k5w3n2w3WNkwk6.k4w5nw3WNkwk6.k4w5nw3WNkwk6.k4w5nw3Wk2wk6.k5w3n2w3Wk2wk6.k10w3W3k7.k10w3Wk10.k9w2Wk12.11k',
    'fish-1':
      '28.w23.w23.w23.w23.w8.2k13.w5.3k2bk12.w4.k5bk5.k6.w4.3k3bk4.kBk5.w3.k4bB2bk2.k2Bk5.w2.k5aBa2b2k3Bk5.w.kb2w4aB3b4Bk5.wk2bkw4bB3b4Bk5.wkh7bB3b4Bk5.hkhb6aB3b4Bk6.hk7aB2ab4Bk8.k5aB3a2k3Bk9.k4aB2ak2.k2Bk10.7k4.kBk22.k',
    'fish-huff-5':
      '35.khk21.khk21.khk21.khk14.r.r4.khk4.r.r8.r5.khk5.r8.r.r4.kWk4.r.r9.2k3.kWk15.k2w2k.kW3k5.k6.k5wk2wk2w2k2.kwk4.k6wk2wk2wkw2k2wk3.k2w2k3wk2wk2wkwk3wk3.k2w2k15wk3.k19wk3.k7wk2Wk2WkW2k2Wk3.k7Wk2Wk2WkW2k2Wk4.k6Wk2Wk2W2k2.kWk5.2k2W2k.2k.2k5.k8.2k',
    colours:
      '105.6k16.2k6t2k13.k4t3b3tk11.k5tbwb4tk9.k2tn3t3b5tk7.k2tw2n7t3vmk6.k2t2n8tvwvtk5.k13t3vtmk4.k17tmk4.k2t3r12tmk5.ktrwr11tmk6.kt3r2t3yt3k2tmk7.k5tywyt3ktmk9.km3t3y3t2mk11.k2m5t3mk13.2k6m2k16.6k',
  },
  bruno: {
    'baths-10':
      '78.a10.wa10.awa9.2a10.3a2.5k2.2a11.a2.k5wk13.4k7w3k9.k14wk7.k16wk6.k5w9a2wk5.kmk4wak3ak3a2w2k4.k2t5kt3kt5ktk4.k4tm3tm3tm5tk4.k18hk4.k4tm3tm3tm5tk4.k4tm3tm3tm5tk4.k18hk4.k4tm3tm3tm5tk4.k4tm3tm3tm5tk5.18k',
    'tea-10':
      '81.w5.w16.w5.w18.w5.w17.w5.w16.w5.w36.18k5.k2w14l2wk4.k18wk5.k12b4Bk6.k12b4Bk6.k2bwbw2bwbw2b4Bk7.k2bw4bw3b3Bk8.k11b3Bk9.k10b2Bk11.k9bBk13.k8Bk14.k8Bk15.8k',
    'pups-5':
      '81.6k16.2k6M2k13.k10Mk11.k4M4k4Mk9.kMkM2k.k.3k3Mk8.2km4kmkM4kMk7.kMk5tk6mkMk6.kMk2tk2tk3mk2mkMk6.2k2m4tk5m2M2k6.18k5.k18ck4.k18tk5.k16tk6.k2t2m2t2m2t2m2tmtk6.k16tk6.k2m2t2m2t2m2t2m2tk6.k16tk6.k16tk7.16k',
    'sit-5':
      '111.2k21.k2Mk11.9k2MqMk9.k9m4Mk8.km8t6mk6.k16mk5.k3M15mk4.k4M14mk4.kMk3M2m5k6mk4.kMk3M3mw2k6mMk4.k5M3mw2k6mMk4.k5M12mMk4.k6M6m2q3mMk4.kM6k5m2q2m2Mk4.k6M9m3Mk5.k4M7m5Mk7.k3M3m8Mk9.14k',
    thrown:
      '57.6k16.2k6W2k13.k3W4B3Wk11.k2Ww3B2M2B2Wk9.kWBw4B2M4BWk7.k2Ww9m2B2Wk6.kWw3m5t3m2BWk5.k2WwM10m2B2Wk4.kWBMjM10m2BWk4.kWBMjM2m3k5m2BWk4.kWB3M2mw2k4mM2BWk4.k2W3M9mMB2Wk5.kW4M4m2q2mMBWk6.kW5k3m2qm2M2Wk7.k4M6m2MBWk9.k3M4m3M2Wk11.12k11.k12Wk10.k3h2rh3n3hk10.k12hk11.12k',
    movies:
      '35.2k21.k2yk20.kcyk19.k4yk18.kc3yk12.6kyc4y6k5.k18yk5.18k7.2k2a3k2yk2a4k9.ka4k2yka4k10.6k2y6k11.k10yk11.k4y4k4yk10.k4yY2yY4yk9.k3y2Yy2ky2Y3yk8.k2yYy2k2.2kyY2yk8.k2Y2k6.2k2Yk9.2k10.2k',
    furs: '45.k11.5k6.ktk8.2k5h2k2.2k2tk7.k2h5k2h2khk2tk6.kh2k5.3k2h2tk7.khk7.k5hk5.3kh8k2q3hk5.k2q8wk4qhk6.k9qk5q2k6.k10qk3qkqk7.kW2q2W2q2Wqkqkhk8.kW2q2W2q2W2qk2hk8.kW2q2W2q2W2qQ2hk8.kW2q6W2qQ2hk8.kW2q6W2qQ2hk8.kW2q6W2qQ2hk8.k9W2qQ2hk8.k9h5Hk8.k9h5Hk8.k9h5Hk9.14k',
    hats: '85.k20.3ky3k16.k6yYk14.k7y2Yk13.k7y2Yk12.k8y3Yk11.k8y3Yk11.k11rk8.4k11r3k5.k18yk4.k18Yk5.18k8.k2yk19.k4yk16.2k6r2k13.k10yk12.k10Yk13.10k',
  },
  gus: {
    'honk-25':
      '46.y20.k.y12.2k5.2kok10.3k2w2k.2k3ok9.k6w2k5ok9.k5wk6ok9.k4wk2wk3o2y.2y7.k4wk2wko2k11.k7wkO2k12.k5w2Wk3O2k10.k5wWk6O2k9.k4w2W2k6Ok8.k4w2Wk.3k2Ok9.k4w2Wk4.2k2.y7.k4w2Wk9.y6.k4w2Wk15.k8rk14.k8rk15.k4w2Wk16.k4w2Wk16.k4w2Wk17.6k',
    'shoes-5':
      '172.6k17.k6wk16.k6wrk15.k7rk15.k6rwrk14.k7rwr4k10.k8rw4r2k8.k14rwk7.k6R7r3wk6.k6R6r5wk5.k6R6r5wk4.k18wk4.k18wk4.k18Wk5.18k',
    'eggs-5':
      '84.k22.kyk19.2k2y2k17.k6yk15.k8yk14.k8yk13.k2yk4yk2yk12.k2yk4yk2yk12.ko3y2o3yok11.k.ky2k3y3k11.kwk.k2wkyk2wk11.kwk.k2wkyk2wk.k9.k2wk4wk3wWkwk9.k8wqw2Wk10.k2wq6w3Wk11.k8w2Wk13.k3wq2w2Wk15.k2w4Wk17.6k',
    'keys-5':
      '58.4k19.k4yk14.c2.k6yk15.k8yk.c12.k2y4kyYk13.k3yk2.ky2Yk13.k2y4k2Yk14.k6y2Yk15.k3y3Yk17.kY2yY2k18.k5yk12.c4.k5yk17.k2y3k2.c15.k2y2Yk16.8k13.3k8m3k9.k3m8M3mk7.k8Mt7Mk5.k4Mt8Mt4Mk3.k8Mt11Mk3.20k',
    thrown:
      '26.9kh10k3.k7hHhk4hH5hk2.k7hHkyk3hH5hk2.k3hk3hHkyk3hH2hk2hk2.k2hky2khHk2yk2hH2kykhk2.k3hk2y2k3ykh2k3ykhk2.k3Hk6y3k4yk2Hk2.k3hHk2y3k3wk3yk2hk2.k3hHkyk4w2Wk2ykH2hk2.k3h2kyk2wkw3WkykH2hk2.kh2ky2k2o3k3Wk2y2khk2.2k2yk4owkw3Wk4y2k2.kH2ky2k2o3w2Wk6yk2.k3h2kyk4w2Wk3y4k2.k5h2k4wWk2y2k3hk2.k5hky5k3yk4hk2.k5hk10yk3hk2.k4hk5yk5yk3hk2.k4Hk3y2kH2k3yk3Hk2.k4hky2k5h2kyk3hk2.k5hk9hk4hk3.20k',
    trouble:
      '28.2k21.k2Wk5.5k10.k2Wk4.k5wk8.kw3Wk2.k7wk2.k4.kw3Wk.k9w4k3.kw3W15k4.kw3W4kbw9k4.kw3W4kbw9k4.kw3W16k3.4kW2k2ok8w2k4.k3mk4ok4w3Wk6.kmtmk4ok4w3Wk6.k3m5k5w2Wk7.k3mk3.k5w2Wk7.k3mk3.k5w2Wk8.3k4.k5w2Wk15.k5w2Wk15.k5w2Wk15.k5w2Wk15.k5w2Wk15.k5w2Wk16.7k',
    feathers:
      '35.k22.kvk15.2k3.kvuvk5.2k6.kWw2k.kvu2vk2.2koyk5.kW3wk2vu3v2k2oyok5.kwW2wk2vu3v2k2oyok5.kwW2wk2vu3vk2oy2ok5.kwW2wk2vu3vk2oyok6.k2wWwk2vu2vk2oy2ok6.k2wWwk2vu2vk2oy2ok6.k3wWk2vuvk2oy3ok7.k2wWwkvuvk2oy2ok9.kwWwkvu2vky2ok11.kwW2kuv2kyok13.2kW5kok14.kW2kuky2k16.kWkukyk17.kWkukyk18.kWuyk19.kWuyk20.kuyk21.2k',
    hats: '105.6k15.3k2wk3w3k11.k4wkyk2w3Wk9.k4wk3ykw4Wk7.k5w2ky2kw5Wk6.k4wkykykyk5Wk5.k6wk3ykw6Wk5.k6w3k2w5Wk6.k11w5Wk7.k14wk8.k14Bk8.k14Bk8.k13y2k8.k12BkBk9.12kBkBk19.kBkBk20.kBkBk19.kB2k21.k',
  },
  moby: {
    'spout-25':
      '53.2k2.2k2.2k13.kwa2k2w2kawk12.kak2a2w2akak12.ka3k2w3kak11.kak2.k2ak2.kak10.kak2.kwak2.kak11.k3.k2ak3.k4.2k10.k2ak6.2k2bk9.k2ak5.k4bk8.7k3.k4bk6.2kb6a3k5bk5.k3b7abk5bk4.k17bk4.k3bk14bk4.k3bk5W8bk5.kb11W5bk5.5k10Wkbk7.2k11Wk.k10.2k7W2k15.7k',
    'krill-10':
      '51.k6.5k11.krk3.2kqr3q2k10.krk.k3qr3qrqk8.k.kr2k3qr3qr2qk6.kr2k2qk3qr2qr3qrk6.k2r9qr2qr2qk6.2k4qkr2k3qr3qk8.3kr2k2.kqr4qk11.k4.kq5rk16.k5qk8.16k7.k16ck6.k16ck6.k12y4Yk6.k12r4Yk7.k11y3Yk9.k10y2Yk11.k9yYk13.k8Yk15.8k',
    'bottles-5':
      '42.kmk20.k3mk18.k5mk16.knk5m15.k3nk3mk13.2k5nkmk12.2kn2k5nk12.knlcn2k3nk11.2knl3cN2knk11.k2nl3c3N2k10.2kn2l4c4Nk9.k2nl2cm2c4Nk9.k2nl4cmc4Nk9.knl3cm2c4Nk10.k2ncm2cmc3Nk11.k2n2cm2c4Nk11.k3n2cmc3Nk13.k3nc4Nk15.k7Nk16.k5Nk18.5k',
    'clams-5':
      '56.k.4k.k14.2kuku2vuku2k11.kv4u2v4uvk9.k2uv3u2v3uv2uk8.k2uv3u2v3uv2uk7.k4uv2u2v2uv4uk5.kv4uv2u2v2uv4uvk4.kuv4uv4kv4uvuk4.ku6k4w6kuk5.k5jk4wk5jk6.k4jk3w2Wwk4jk6.kj4Qk2w2Wk4Qjk6.7k2w2W7k5.k3uv3u4k3uv3uk4.k4uv3u2v4uv3uk5.k3uv3u2v3uv3uk7.k3uv2u2v3uv2uk9.k2uv2u2v2uv2uk11.3k2u2v2u3k15.6k',
    hats: '83.2k21.k2yk20.k2yk19.ky2jyk14.2k2.ky2jyk2.2k9.k2y2ky3wjy2k2yk8.kyj2y5w3yjyk7.ky4jwkwkw5jyk6.ky4j5w5jyk6.ky5j3w6jyk5.ky6jwjw7jyk4.ky16jyk4.k18jk3.k20yk2.k20yk3.20k',
    bath: '103.4k19.k4yk17.ky2c3yk15.k2y3k3yk12.4ky3k3yk11.k4okyk4yk7.k3.k4ok6yk6.kyk3.k3Ok6y4k.2k2yk4.4k10yk4yk6.k16yk5.k8y5Y3yk5.k8y6Y3yk5.k9y5Y3yk5.k5y9Y3yk6.ky14Yk8.k13Yk10.2k9Y2k13.9k',
    thrown:
      '37.2k21.k2y2k18.u.k3y2kw8.w9.6k18.k4b2k10.5k2.k4b2k8.2k5b2k5bkyk6.k13bk2yk5.k2bk11bk3yk4.k2bk10bk4yk4.k2b7W3bk5yk5.k9Wbk6yk6.2k5W3k7yk8.6k8yk12.2k8yYk7.5k9yYk7.k13y2Yk6.w.k11y2Yk10.2k4y5Y2k13.2k3y2Y2k3.u13.5k',
    inside:
      '26.20k3.2k9wk9wk2.kRk4wk2wkRk2w2k4wk2.kRk3w2kwkR2kwkRk3w2k2.k2Rk2wkRkRkw2k3Rk2w2k2.k2Rkwk3RkM2wk3RkwkRk2.k3Rk3RkWM3wk3Rk2Rk2.k6Rk2WM4wk5Rk2.k5Rk3WM4wk5Rk2.k4Rk4WM5wk4Rk2.k3Rk5WM6wk3Rk2.k3R6kM7k3Rk2.k2Rk14tk2Rk2.kR2Qk13mkQRk2.kR2Qk12mk2QRk2.kR3Qk11mk2QRk2.kRQkqk10mkqkQRk2.kRkwkq10kqkwkRk2.kRk2wk10qk3w2k2.2k3wk10qk3w2k2.2k4wk8qk5wk3.20k',
    kinds:
      '129.6k16.2k6r2k13.k3r4o3rk11.k2r8o2rk9.k2r3o4y3o2rk7.k2r2o8y2o2rk6.kr2o2y6n2y2ork5.k2r2oy3n2v3ny2o2rk4.6kn6vny5k4.k5w9k4wk3.k10wk9wk2.k7bw4bw7bk2.k3ba3ba3ba3b2a3bk2.kb2ab3ab3ab3a2b2abk2.k20Bk2.k20Bk3.20k',
  },
  brick: {
    'click-25':
      '32.w3.w3.w16.w2.w3.w18.kw2.w17.2kok2.k15.2k3ok.kok13.k5ok.k2ok12.kot2ok2.k3ok10.kot3ok.k5ok9.kot2ok2.k6ok7.kot3ok.k7ok7.kot2o2k.k7ok6.kot5ok8ok6.k16ok6.k16ok6.k16ok6.k15ok7.k15ok7.k14Ok8.k14Ok8.k13Ok10.13k',
    'lump-5':
      '141.o9.3k19.2k3o4k5.o8.k3ot5ok13.ko5t3ok12.k2o5t4ok4.o6.k3o3t4oO2k10.k11oOo3k7.k11oO2oOok5.k15oO2ok5.k7o7O2ok6.k4o12Ok6.k3o13Ok7.k2o12Ok9.2ko9O2k12.2ko5O2k16.6k',
    'bricks-10':
      '56.7k16.k7yk15.k7yk15.k7yk14.2k7Y2k12.k11yk12.11k13.k9qk13.k9rk13.k9rk13.k9Rk13.k9Rk9.19k4.k9qk9qk3.k9rk9rk3.k9rk9rk3.k9Rk9Rk3.k9Rk9Rk4.9k.9k',
    'cactus-5':
      '81.5k18.k3n2Nk17.k3n2Nk.3k13.kncn2N2k3nk8.3k.k3n2N2kncnk7.k3n2k3n2N2k3nk7.kncn2kncn2N5nk7.k3n2k3n2N5nk7.k8n2N3n2k8.k7nc2N3k11.2k6n2Nk15.3k3n2Nkr.r12.9k3r11.k10ork11.k11ok11.k11Ok12.k9Ok13.k9Ok13.k9Ok14.9k',
    hats: '82.4k19.k4yk17.2k4y2k15.k3cw4yk13.ky3c6yk11.ky5c6yk10.ky4cw6yk9.k2y5c7yk8.k3y3c8yk8.k3y3c8yk6.20k3.k20yk2.k20yk2.k20Yk2.k20Yk3.20k',
    thrown:
      '38.8k15.k3rR4rk14.k3rR4rk14.k3rR4rk14.k3rR4rk14.k3rR4rk2.2w.8k.k8Rk4.k8o2k5rR2rk4.k8o2k5rR2rk4.k2ok2ok2o2k5rR2rk2.2wk2ok2ok2o2k5rR2rk4.k8o2k8Rk4.k8O2k3rR4rk4.k8O2k3rR4rk2.2w.8k.k3rR4rk14.k3rR4rk14.k8Rk14.k5rR2rk14.k5rR2rk14.k5rR2rk14.k5rR2rk15.8k',
    museum:
      '35.2k20.2k2c2k17.k6ck14.2k8c2k11.k12ck8.2k14c2k5.k18tk3.k20tk3.20k5.k2ctk.k2c2tk.k2ctk6.k2ctk.k2c2tk.k2ctk6.k2ctk.k2c2tk.k2ctk6.k2ctk.k2c2tk.k2ctk6.k2ctk.k2c2tk.k2ctk6.k2ctk.k2c2tk.k2ctk6.k2ctk.k2c2tk.k2ctk6.k2ctk.k2c2tk.k2ctk5.20k3.k20ck2.k20tk2.k20tk3.20k',
    glazes:
      '79.10k13.k9wWk12.k2wa6wWk13.k3a5wWk13.k3a5wk14.k3a5wk13.k2wa6wWk12.k9b2Wk10.k10b2Wk9.k11w3Wk8.k11w3Wk8.k2wb3wb3wb3Wk9.k2wbwbwbwbw3Wk9.k3wb3wb2w2Wk10.k10w2Wk10.k10w2Wk11.k9BWk13.k8wk15.k6wk17.6k',
  },
  nimbo: {
    'drizzle-25':
      '36.k20.3kW3k16.k5w2Wk14.k7w2Wk11.2kW7w3Wk9.k4W5w5Wk7.k16Wk5.k18Wk4.k18Wk4.k18Wk5.k16hk7.k14hk9.14k35.a4.a4.a13.a4.a4.a12.a4.a4.a13.a3.ba3.ba17.b4.b17.b4.b18.b4.b',
    'cookies-10':
      '55.5k17.2k5t2k14.k9tk12.k11tk10.k7t2M4tk9.k3t2M2t2M2tmtk8.k4t2M7tmtk7.k13t2mk7.k13t4k6.k7t2M3tk4nk5.k3t2M2t2M2tkn2l3nk5.k2t2M5tkn5l2nk4.k8tkn6lw2nk4.k2tm4tkn5lw3nk5.k2t4mknlw3lw3nk6.2kt3mk2nlwlwl3nk8.5k3nlw5nk13.k8nk15.k6nk17.k4nk19.4k',
    'plant-5':
      '34.4k19.k4yk17.k6yk15.k8yk14.k3y2m3yk14.k2y4m2yk14.k3y2m3yk14.k8yk13.3k6yk13.k3nk4y5k9.k5n4k5nk9.k5nN7nk10.5kNnk5nk10.13k10.k12ok10.k12ok11.k10Ok12.k10Ok12.k10Ok13.k8Ok14.k8Ok15.8k',
    'pad-5':
      '57.y.y.y19.5y65.10k12.2k10u2k9.k14uk7.k3v2k5v2k4vk6.k2vk2w2k2vk2rk3vk6.kvk5wkvk2r2k2vk6.kvk5wk2v3kykvk6.k2vk2w2k5vkykvk5.k4v2k8vk3vk4.k18vk4.k6v6k6vk4.k6vk5.k5vk4.k5vk6.k5vk5.2k2vk8.k2v2k8.2k10.2k',
    hats: '32.8k15.k8jk14.k8jk14.k8jk14.k8jk14.k8jk14.k8rk12.3k8r3k9.k14jk9.14k10.3k5a3b3k9.k2b10k2bk7.k2b12k2bk5.k3b3k2a2k2a3k3bk4.k3b3k2a2k2a3k3bk4.k3b3k2a2k2a3k3bk5.k2b12k2bk7.k2b10k2bk9.k12bk11.12k',
    thrown:
      '33.5k17.2k3w2W2k14.k7w2Wk11.3k7w2W4k7.k3W7w6Wk5.k6W3w9Wk3.k20Wk2.k20Wk2.k20Wk3.k6W6k6Wk5.k4Wk3n2Nnk4Wk7.5k3n2Nn5k12.k3n2Nnk13.4k3n2Nn4k9.k7n2N5nk9.2k5n2N4nk12.k4n2N3nk14.k3n2N2nk16.k2n2Nnk18.k3nk20.knk22.k',
    retro:
      '27.16k7.k4b9W3bk6.k4b5W2j2W4bk5.k4b5W2j2W5bk4.k4b5W2j2W3b3Bk3.k4b5W2j2W3b3Bk3.k4b5W2j2W3b3Bk3.k4b9W3b3Bk3.k16b3Bk3.k16b3Bk3.k16b3Bk3.k3b13w3Bk3.k3b13w3Bk3.k3b13w3Bk3.k3b2w9h2w3Bk3.k3b13w3Bk3.k3b13w3Bk3.k3b2w7h4w3Bk3.k3b13w3Bk3.k3b13w3Bk3.k3b13w3Bk4.19k',
    skies:
      '54.3k19.2k3y2k16.ky3c3yk14.ky5c3yk13.k7c2yk12.ky7c3y3k9.ky7cy2k3W2k7.k2y5cykW3w3Wk7.k2y3c2kW5w3Wk6.k4yk4W3w4Wk7.k2yk13Wk7.2k15Wk7.k16Wk6.k16Wk7.k14hk9.k13hk10.5k2y6k12.a2.3y2.a15.a2.4y.a14.a2.4y.a20.y22.y',
  },
  nook: {
    'pies-10':
      '61.w17.w5.w.w16.w3.w3.w15.w7.w17.4k16.4k4t4k11.kt4c2Rc4tk9.k2c2R2c2R2c2R2tk7.k3t2R2c2Rct2R3tk6.k3t2R6t2R3tk5.2k16t2k4.kW2k12t2kWk5.k2h3k6t3k2hk6.k5h6k5hk7.k14hk8.k14hk9.k12hk10.k12hk11.12k',
    'rings-25':
      '29.13k10.k2t9m2Mk9.k2t9m2Mk9.k2ty7my2Mk9.k2t9m2Mk9.k2t9m2Mk9.k2t3m4k2m2Mk9.k2t2mk4ykm2Mk7.w.k2tmk6yk2Mk.w5.w.k2tk6yYykMk.w5.w.k2tk3yqr2yYkMk.w5.w.k2tk2y4ryYkMk.w5.w.k2tk3y2ry2YkMk.w5.w.k2tk5y3YkMk.w7.k2tmky5Yk2Mk9.k2t2mky3Ykm2Mk9.k2t3m4k2m2Mk9.k2t9m2Mk9.k2ty7my2Mk9.k2t9m2Mk9.k2t9m2Mk10.13k',
    'mats-5':
      '103.4k2.4k13.k4o2k4ok12.k4o2k4ok12.k4r2k4rk12.k4r2k4rk10.3k4r2k4r3k7.k2tk4r2k4rk2tk6.k2mk4r2k4rk2mk5.k3mk5rk5rk2mk4.k3mk5rk6rkmk4.k2mqk5wk5wrkmk3.k3mqtk4r2k4rk3mk2.k2m2q2t4k2t4k2q2mk2.k2m16q2mk2.m20Mm2.22m2.22k',
    'garden-5':
      '36.k21.2ky2k18.k5yk17.k2yw2yk13.3k.k2yw2y4k9.k3q2k5yk3bk7.k2qw2q2k3yk2bw2bk6.k2qw2qk.kN2k2bw2bk7.k3qk2.kNk.k3bk9.kNk3.kNk2.kNk10.kNk3.kNk2.kNk10.kNk3.kNk2.kNk10.kNk3.kNk2.kNk8.3kN5kN4kN3k5.k3ok5ok4ok3ok4.k18ok4.k18Ok4.k18Ok4.k18Ok4.k18Rk5.18k',
    hats: '32.8k15.k8jk14.k8jk14.k8jk14.k8jk14.k8rk13.2k8r2k11.k12jk10.k12jk11.12k13.2k7h2k11.2k11hk9.k14h2k5.2k17Hk3.k2H16w2Hk3.2k6w4k6w2k5.k6w4k6wk6.k6w4k6wk6.k6w4k6wk6.k6W4k6Wk7.16k',
    thrown:
      '103.11k8.5k8w3hk6.k4ak8w3hk7.5k3w4kw3hk6.6k3w4kw3hk6.5ak3wk2hkw3hk6.6k3wk2hkw3hk7.5k3w4kw3hk6.k4ak3w4kw3hk7.5k3w4kw3hk12.k2H4k2H2k13.k2Hk2.k2Hk14.k2Hk2.k2Hk15.2k4.2k12.16k7.k16nk6.k16Nk6.k16Nk7.16k',
    shell:
      '74.20k3.k20hk2.k2hrhyhn13hk2.k20hk2.k20jk2.k20jk2.k3jl16jk2.k4jl8j4w3jk2.k5jl7j4w3jk2.k4jl8jw2kw3jk2.k3jl9jw2kw3jk2.k7j5ljw2kw3jk2.k13jw2kw3jk2.k13jw2kw3jk2.k20jk2.k20jk2.k20jk3.20k',
    painted:
      '41.kmtk19.kmtk19.kmtk19.kmtk19.kmtk10.10kmt2k9.k10y2k2yk8.k2W5qW3v3Wk8.k2W5qW3v3Wk9.19k5.k3W7h2Hk5ok4.k3W7h2Hk5ok4.k3W7h2Hk5ok4.k3W7h2Hk5nk4.k3W7h2Hk5nk4.k3W7h2Hk5nk4.k3W7h2Hk5bk4.k3W7h2Hk5bk4.k3W7h2Hk5bk4.k3W7h2H6k6.12k',
  },
  unknown: {
    unknown: '129.6k17.k6wk15.k8wk14.k3w2k3wk15.3k.k3wk18.k3wk18.k3wk19.k2wk21.2k21.k2wk20.k2wk21.2k',
  },
};
