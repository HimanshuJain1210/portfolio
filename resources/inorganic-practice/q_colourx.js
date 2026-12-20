// Extra Colour questions (prefix cx). Notation as in q.js.
window.QB.push(...[
// ---------- Ions & complexes ----------
{id:'cx1',t:'Colour',sub:'Ions & complexes',d:1,src:'New',k:'s',
q:'A complex absorbs mainly violet light (about 410 nm) from white light. The colour of its solution is',
o:['yellow','violet','blue','red'],a:0,
w:['Yellow (greenish-yellow) is the complement of violet, so it is the colour transmitted and seen.','Violet is absorbed, so it is removed from the light we see.','Blue is seen when orange light is absorbed.','Red is seen when green / blue-green light is absorbed.'],
e:'Colour seen = complementary colour of the light absorbed. Violet ↔ yellow are complementary.'},

{id:'cx2',t:'Colour',sub:'Ions & complexes',d:2,src:'New',k:'s',
q:'Pale blue CuSO4(aq) turns deep blue on adding excess NH3. What happens to the wavelength of maximum d–d absorption?',
o:['It shifts to shorter λ because NH3 is a stronger-field ligand than H2O','It shifts to longer λ because NH3 is a stronger-field ligand than H2O','It is unchanged because Cu stays +2','The d–d absorption disappears and the colour is due to charge transfer'],a:0,
w:['NH3 > H2O in the spectrochemical series: larger Δ, so higher-energy (shorter-λ) light is absorbed.','Larger Δ means higher energy, i.e. shorter λ, not longer.','Same oxidation state, but changing the ligand changes Δ and hence λ.','[Cu(NH3)4]^{2+} is still d^{9}; its colour is a d–d band.'],
e:'Replacing H2O by NH3 raises Δ; the absorption band moves from the red end of the spectrum towards orange, so the solution looks a deeper blue.'},

{id:'cx3',t:'Colour',sub:'Ions & complexes',d:3,src:'New',k:'i',
q:'An octahedral Ni(II) complex absorbs at 594 nm; take this absorption energy as Δ_{o}. Find the magnitude of its CFSE in kJ mol^{-1} (ignore pairing energy). Use h = 6.6×10^{-34} J s, c = 3×10^{8} m s^{-1}, N_{A} = 6×10^{23} mol^{-1}.',
a:240,e:'Δ_{o} = N_{A}hc/λ = (6×10^{23} × 6.6×10^{-34} × 3×10^{8}) / (594×10^{-9}) = 2.0×10^{5} J mol^{-1} = 200 kJ mol^{-1}. Ni^{2+} is d^{8}: t_{2g}^{6} e_{g}^{2}, CFSE = 6(−0.4) + 2(+0.6) = −1.2 Δ_{o} = −240 kJ mol^{-1}. Magnitude = 240.'},

{id:'cx4',t:'Colour',sub:'Ions & complexes',d:3,src:'New',k:'i',
q:'An octahedral complex ML6 absorbs at 400 nm (absorption energy = Δ_{o}). For the tetrahedral complex ML4 of the same metal ion and ligand at the same M–L distance, take Δ_{t} = (4/9) Δ_{o}. At what wavelength (in nm) will ML4 absorb?',
a:900,e:'λ ∝ 1/Δ. λ_{t} = λ_{o} × (Δ_{o}/Δ_{t}) = 400 × 9/4 = 900 nm. Smaller splitting → lower-energy, longer-wavelength absorption.'},

{id:'cx5',t:'Colour',sub:'Ions & complexes',d:3,src:'New',k:'m',
q:'Which statement(s) about the wavelength absorbed by octahedral complexes is/are correct?',
o:['[Co(H2O)6]^{3+} absorbs at a shorter wavelength than [Co(H2O)6]^{2+}','[CrF6]^{3-} absorbs at a shorter wavelength than [Cr(CN)6]^{3-}','[Fe(CN)6]^{4-} absorbs at a shorter wavelength than [Fe(H2O)6]^{2+}','A complex that looks green absorbs mainly green light'],a:[0,2],
w:['Higher metal oxidation state (+3 vs +2) pulls ligands closer: larger Δ_{o}, shorter λ.','F^{-} is a weak-field and CN^{-} a strong-field ligand, so [CrF6]^{3-} absorbs at longer λ.','CN^{-} ≫ H2O in field strength: much larger Δ_{o}, so shorter λ.','Green is the colour transmitted; such a complex absorbs red / purple light.'],
e:'Δ_{o} rises with (i) stronger-field ligand (spectrochemical series) and (ii) higher oxidation state of the metal; larger Δ_{o} means shorter λ absorbed.'},

{id:'cx6',t:'Colour',sub:'Ions & complexes',d:1,src:'New',k:'s',
q:'Match the aqua ion with its colour in aqueous solution.\nColumn I: (A) Ti^{3+}  (B) Fe^{3+}  (C) Co^{2+}  (D) Cu^{2+}\nColumn II: (p) pink  (q) blue  (r) yellow  (s) purple',
o:['A-s, B-r, C-p, D-q','A-p, B-r, C-s, D-q','A-s, B-q, C-p, D-r','A-q, B-r, C-p, D-s'],a:0,
w:['Ti^{3+} purple, Fe^{3+} yellow, Co^{2+} pink, Cu^{2+} blue: all correct.','Ti^{3+} (d^{1}) is purple, not pink; Co^{2+} is pink, not purple.','Fe^{3+}(aq) is yellow and Cu^{2+}(aq) is blue, not the reverse.','Ti^{3+} is purple and Cu^{2+} blue, not the reverse.'],
e:'Standard colours of aqua ions: Ti^{3+} purple, V^{3+} green, Mn^{2+} pink, Fe^{2+} green, Fe^{3+} yellow, Co^{2+} pink, Ni^{2+} green, Cu^{2+} blue.'},

{id:'cx7',t:'Colour',sub:'Ions & complexes',d:2,src:'New',k:'s',
q:'In crystal field theory, the visible absorption of [Ti(H2O)6]^{3+} corresponds to',
o:['promotion t_{2g}^{1} → e_{g}^{1}, of energy Δ_{o}','promotion e_{g}^{1} → t_{2g}^{1}','O → Ti ligand-to-metal charge transfer','a transition of energy 0.4 Δ_{o}'],a:0,
w:['Ti^{3+} is d^{1}: the lone electron jumps from t_{2g} to e_{g}; the gap is Δ_{o}.','In the ground state the electron is in the lower t_{2g} set, not e_{g}.','Ti^{3+} has a d electron; the visible band is d–d, not charge transfer.','0.4 Δ_{o} is the magnitude of the CFSE, not the transition energy.'],
e:'Absorbed energy = Δ_{o} (~498 nm, yellow-green); the complement, purple/violet, is seen.'},

{id:'cx8',t:'Colour',sub:'Ions & complexes',d:2,src:'New',k:'s',
q:'[Cr(H2O)6]Cl3 is violet while its hydrate isomer [Cr(H2O)4Cl2]Cl·2H2O is dark green. The correct statement is',
o:['The green isomer has the larger Δ_{o}','The green isomer absorbs at longer wavelength because Cl^{-} is a weaker-field ligand than H2O','The two differ in the oxidation state of chromium','One mole of the green isomer gives 3 mol AgCl with excess AgNO3'],a:1,
w:['Replacing two H2O by weaker-field Cl^{-} lowers Δ_{o}.','Lower Δ_{o} → lower-energy (red-end) light absorbed, so green is transmitted.','Cr is +3 in both.','Only the one ionisable Cl^{-} outside the sphere precipitates: 1 mol AgCl.'],
e:'Violet [Cr(H2O)6]^{3+} absorbs yellow; swapping H2O for Cl^{-} reduces Δ_{o}, shifting absorption to longer λ.'},

// ---------- Charge transfer & polarisation ----------
{id:'cx9',t:'Colour',sub:'Charge transfer & polarisation',d:2,src:'New',k:'s',
q:'AgCl is white, AgBr pale yellow and AgI yellow. The best explanation is',
o:['d–d transitions of Ag^{+} that become easier from Cl to I','increasing size and polarisability of the halide ion, increasing covalent character, so absorption shifts from the UV into the visible','increasing lattice energy from AgCl to AgI','reduction of Ag^{+} to metallic Ag, increasing from Cl to I'],a:1,
w:['Ag^{+} is 4d^{10}: no d–d transition is possible.','Larger, softer I^{-} is polarised most by Ag^{+}; the electron-transfer absorption moves to lower energy (visible).','Lattice energy actually decreases from AgCl to AgI and is not a cause of colour.','Photo-reduction darkens the salts in light; it is not the cause of their intrinsic colours.'],
e:'Colour of d^{10} halides (AgX, PbI2, HgI2) arises from polarisation of the large anion by the cation, not from d–d transitions.'},

{id:'cx10',t:'Colour',sub:'Charge transfer & polarisation',d:3,src:'New',k:'m',
q:'Which is/are coloured even though the metal ion has a completely filled d subshell (d^{10})?',
o:['PbI2','AgI','ZnI2','[Ag(NH3)2]Cl'],a:[0,1],
w:['Yellow: highly polarisable I^{-} polarised by Pb^{2+} (5d^{10} 6s^{2}).','Yellow: polarisation of I^{-} by Ag^{+}.','White: ZnI2 has no absorption in the visible region despite the iodide.','Colourless: the complex ion in solution has no such low-energy transition.'],
e:'With d^{10} ions colour appears only when a large polarisable anion (I^{-}) makes the bond strongly covalent: AgI, PbI2, HgI2.'},

{id:'cx11',t:'Colour',sub:'Charge transfer & polarisation',d:2,src:'New',k:'s',
q:'K2CrO4 is yellow and K2Cr2O7 is orange. Choose the correct statement.',
o:['Both colours are due to d–d transitions of chromium','Both arise from O → Cr charge transfer to empty Cr(+6) d orbitals; dichromate absorbs at slightly longer wavelength','Both arise from Cr → O charge transfer','Acidifying chromate changes Cr from +6 to +3, which turns it orange'],a:1,
w:['Cr(+6) is d^{0}: no d–d transition is possible.','Oxygen lone-pair electrons move into vacant Cr d orbitals; dichromate absorbs further into the blue, so looks orange.','Cr(+6) has no d electrons to transfer to oxygen.','2CrO4^{2-} + 2H^{+} → Cr2O7^{2-} + H2O: Cr stays +6; not a redox change.'],
e:'d^{0} oxo-anions (CrO4^{2-}, Cr2O7^{2-}, MnO4^{-}) owe their colour to ligand-to-metal charge transfer.'},

{id:'cx12',t:'Colour',sub:'Charge transfer & polarisation',d:3,src:'New',k:'i',
q:'How many of the following solids are coloured (count pale yellow as coloured)? AgCl, AgBr, AgI, PbCl2, PbI2, HgCl2, HgI2, ZnI2, CuI',
a:4,e:'Coloured: AgBr (pale yellow), AgI (yellow), PbI2 (yellow), HgI2 (scarlet red) = 4. AgCl, PbCl2, HgCl2, ZnI2 and CuI are white: chloride is not polarisable enough, and Zn^{2+}/Cu^{+} iodides stay white.'},

// ---------- Precipitate colours ----------
{id:'cx13',t:'Colour',sub:'Precipitate colours',d:1,src:'New',k:'s',
q:'Match the precipitate with its colour.\nColumn I: (A) PbCrO4  (B) Cr(OH)3  (C) MnS  (D) Fe4[Fe(CN)6]3\nColumn II: (p) green  (q) yellow  (r) Prussian blue  (s) buff / flesh',
o:['A-q, B-p, C-s, D-r','A-q, B-s, C-p, D-r','A-p, B-q, C-s, D-r','A-q, B-p, C-r, D-s'],a:0,
w:['PbCrO4 yellow, Cr(OH)3 green, MnS buff, Fe4[Fe(CN)6]3 Prussian blue.','Cr(OH)3 is green and MnS buff, not the reverse.','PbCrO4 is yellow and Cr(OH)3 green, not the reverse.','MnS is buff; Fe4[Fe(CN)6]3 (ferric ferrocyanide) is Prussian blue.'],
e:'Standard salt-analysis colours: yellow chromates of Pb/Ba, green Cr(OH)3, buff MnS, blue ferric ferrocyanide.'},

{id:'cx14',t:'Colour',sub:'Precipitate colours',d:1,src:'New',k:'m',
q:'Which precipitate–colour pair(s) is/are correct?',
o:['Fe(OH)3 — reddish-brown','Cu(OH)2 — pale blue','MnS — black','ZnS — yellow'],a:[0,1],
w:['Hydrated Fe(OH)3 is reddish-brown (Group III).','Cu^{2+} + OH^{-} gives pale-blue Cu(OH)2.','MnS is buff (flesh-coloured), not black.','ZnS is white — the only white sulphide in routine analysis.'],
e:'Group IV sulphides: ZnS white, MnS buff; Group III: Fe(OH)3 reddish-brown, Al(OH)3 white, Cr(OH)3 green.'},

{id:'cx15',t:'Colour',sub:'Precipitate colours',d:2,src:'New',k:'s',
q:'A colourless solution gives a scarlet precipitate with KI that dissolves in excess KI to a colourless solution. With SnCl2 it gives a white precipitate that turns grey. The cation is',
o:['Pb^{2+}','Cu^{2+}','Bi^{3+}','Hg^{2+}'],a:3,
w:['PbI2 is yellow, not scarlet.','Cu^{2+} is blue and gives white CuI with brown I2.','BiI3 is black/dark brown and gives orange [BiI4]^{-} in excess KI.','HgI2 (scarlet) + 2I^{-} → [HgI4]^{2-} (colourless); SnCl2 reduces Hg^{2+} → Hg2Cl2 (white) → Hg (grey).'],
e:'Hg^{2+}: scarlet HgI2 soluble in excess KI; stepwise reduction by SnCl2 to white Hg2Cl2 then grey Hg.'},

{id:'cx16',t:'Colour',sub:'Precipitate colours',d:2,src:'New',k:'m',
q:'Which observation(s) is/are correct for an aqueous Cu^{2+} salt?',
o:['K4[Fe(CN)6] gives a chocolate-brown precipitate','Excess NH4OH gives a deep blue solution','KI gives a white precipitate in a brown solution','H2S in dilute HCl gives a yellow precipitate'],a:[0,1,2],
w:['Cu2[Fe(CN)6], chocolate-brown.','[Cu(NH3)4]^{2+}, deep blue.','2Cu^{2+} + 4I^{-} → 2CuI (white) + I2; I2 / I3^{-} colours the liquid brown.','CuS is black, not yellow.'],
e:'Cu^{2+} confirmatory tests: deep blue with NH3, chocolate-brown with ferrocyanide; CuS is a black Group II sulphide.'},

{id:'cx17',t:'Colour',sub:'Precipitate colours',d:2,src:'New',k:'i',
q:'How many of the following precipitates are yellow? AgI, PbI2, PbCrO4, BaCrO4, BaSO4, CuS, ZnS, Fe(OH)3, Cr(OH)3, AgCl',
a:4,e:'Yellow: AgI, PbI2, PbCrO4, BaCrO4 = 4. BaSO4, ZnS, AgCl white; CuS black; Fe(OH)3 reddish-brown; Cr(OH)3 green.'},

{id:'cx18',t:'Colour',sub:'Precipitate colours',d:3,src:'New',k:'s',
q:'An aqueous solution of salt X gives: (i) with NaOH, a white precipitate that turns brown in air; (ii) with AgNO3, a pale yellow precipitate sparingly soluble in NH4OH; (iii) with chlorine water and CCl4, an orange-brown CCl4 layer. X is',
o:['MnBr2','MnI2','FeBr2','ZnBr2'],a:0,
w:['Mn(OH)2 white → brown MnO(OH)2 in air; AgBr pale yellow; Br2 orange-brown in CCl4.','Iodide gives yellow AgI insoluble in NH4OH and a violet CCl4 layer.','Fe(OH)2 is dirty green, not white.','Zn(OH)2 is white but does not turn brown (and dissolves in excess NaOH).'],
e:'Cation Mn^{2+} (white Mn(OH)2 darkening by air oxidation); anion Br^{-} (pale yellow AgBr, orange Br2 in CCl4).'}
]);
