# Motion (Future)


**Track:** Future. Production has no motion.

Stop motion: each frame is the drawing done again by hand. Nothing slides or fades.

- Time in ticks of 1/24 s. On twos (12 drawings a second) for anything that changes; on threes
  (8 a second) for the boil, the mark and held poses.
- Hold about 0.75 s on the first pose and 1.5 s on the last. The last pose is the poster (what
  reduced motion and still layouts show).
- A change takes 10 to 16 drawings. A held pose still boils (2 or 3 drawings cycled).
- The boil is at most about 2px at 1080 and never faster than 12 drawings a second.
- Keep each stroke's geometry seed fixed for the whole film; renew only the boil and the pressure.
- Type never moves, fades or draws on. It cuts in and stays.
- Don't tween the ink. If it moves, draw it again in the new place.

Official loops (all in `brand/ink/motion/gallery.html`):

- **Lock-up B** (`brand/ink/motion/logo/`): `idle`, `draw-on`, `thinking`, `handoff`, `hop`. `hop`
  is the signature move.
- **Icons** (`brand/ink/motion/icons/`): `lighthouse`, `padlock`, `plug`, `plane`, `stamp`,
  `envelope`, `parcel`, `tangle`, `window`, `switch`, `plant`, `kite`.
