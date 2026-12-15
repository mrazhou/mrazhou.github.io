// Natural Earth 1:110m admin-0, sampled at 2.25 degrees.
// Two-letter region code followed by base-36 indexes into a 160-column grid.
(() => {
  const cells = 'TZ4ri4rj4vy4vz4w050e50f50g50h54u54v54w54x59c59d EH3e2 CA0rq0rr0vm0vn0vo0vp0vq0vr0vs0vt0vu0vv0vw0vx0w00w10w50w60w70w80wa0wb10210310410510610710810910a10b10c10d10e10f10g10h10i10j10k10l10m10n10o10p14i14j14k14l14m14n14o14p14q14r14s14t14u14v14w14x14y14z15015115215318y18z19019119219319419519619719819919a19b19c19d19e19f19g19h19i19q19r19s1df1dh1di1dj1dk1dl1dm1dn1do1dp1dq1dr1ds1dt1du1dv1dw1dx1e61e71e81e91eb1hy1hz1i01i11i21i31i41i51i61i71i81i91ia1ib1ic1id1ie1if1ig1im1in1io1ip1iq1ir1is1me1mf1mg1mh1mi1mj1mk1ml1mm1mn1mo1mp1mq1mr1ms1mt1mu1mv1mw1mx1my1mz1n11n21n31n41n51n61n71n81n91na1qv1qw1qx1qy1qz1r01r11r21r31r41r51r61r71r81r91ra1rb1rc1rd1re1rf1ri1rj1rk1rl1rm1rn1ro1rp1rq1rr1vd1ve1vf1vg1vh1vi1vj1vk1vl1vm1vn1vo1vp1vq1vr1vs1vt1vu1vv1vw1vx1vy1vz1w01w11w21w41w520a20b20c20d20e20f20g20h20i20j24r24s24t24u24v24w24y24z2502512980iu0iv0iw0ix0iy0iz0j020m20n20o1561580nd0ne0nf0ng0rt0ru0rv0rw0rx0ry0rz0s00s10wg0wh0wi10w10x10z11015c15d15e15f0na0e30e41vc0mx0my0mz0im0in0io0n00n10n20n30n40n50ri0rj0rk0rl0rm0n70n80is09y09z0a00a105k05l05m05n05o05p05q05r05s05t05u0a20a30a40a50a60a70eh0ei0ej0ek US1zt1zu1zv1zw1zx1zy1zz20020120220320420520620720820924924a24b24c24d24e24f24g24h24i24j24k24l24m24n24o24p24q24x28p28q28r28s28t28u28v28w28x28y28z29029129229329429529629729929a29b29c2d52d62d72d82d92da2db2dc2dd2de2df2dg2dh2di2dj2dk2dl2dm2dn2do2dp2dq2dr2hm2hn2ho2hp2hq2hr2hs2ht2hu2hv2hw2hx2hy2hz2i02i12i22i32i42i52i62m22m32m42m52m62m72m82m92ma2mb2mc2md2me2mf2mg2mh2mi2mj2mk2ml2mm2qj2qk2ql2qm2qn2qo2qp2qq2qr2qs2qt2qu2qv2qw2qx2qy2qz2r02r12v22v32v42v52v62v72v82v92va2vb2vc2vd2ve2vf2vg2zm2zn2zo2zp2zq2zr2zs2zu2zv34434c38s0qx0qy0qz0r00vb0vc0vd0ve0vf0vg0vh0vi0vj0vk0vl0zq0zr0zs0zt0zu0zv0zw0zx0zy0zz10010114914a14b14c14d14e14f14g14h18n18o18p18q18r18s18t18u18v18w18x1d41d51d61d71dg1hm1hx1lz KZ1ou1ov1t81t91ta1tb1tc1td1te1xi1xj1xk1xl1xm1xn1xo1xp1xq1xr1xs1xt1xu1xv1xw1xx21x21y21z22022122222322422522622722822922a22b22c22d22e26g26h26i26j26k26l26m26n26o26p26q26r26s2av2aw2b22b32b42b52b62b72fi UZ2ax2ay2az2b02b12ff2fg2fh2fj2fk2jx2jy PG4xb4xc51r51s51t56756951v51x ID4sr4x84x94xa51q4jo4o14o24o34o44sh4si4sj4wz4o94o64o74sm4x255u55v4ez4jg4nx4sd4se4wu4wv AR5yr5ys5yt63663763863963a63c67m67n67o67p67q67r6c16c26c36c46c56c66gh6gi6gj6gk6gl6gm6kx6ky6kz6l06l16l26pd6pe6pf6pg6ph6pi6tt6tu6tv6tw6y96ya6yb72p72q7757767bk7bl7bm7g07g1 CL7kh5pt5u95yp5yq63567l6kw6pc6ts6y872n72o7737747bj7fz7kg CD4ih4ii4ij4ik4il4mw4mx4my4mz4n04n14rc4rd4re4rf4rg4rh4vs4vt4vu4vv4vw4vx50850950a50b50c50d54q54r54s54t5965975985dp SO45i49y4ed4ir4is4n745g45h KE4io4ip4iq4n44n54n64rk4rl4rm4w1 SD3j03j13j23j33j43nf3ng3nh3ni3nj3nk3rv3rw3rx3ry3rz3s03wa3wb3wc3wd3we3wf3wg40r40s40t40u40v457458459 TD3ef3iv3iw3ix3nb3nc3nd3ne3rr3rs3rt3ru3w73w83w940n40o40p40q45345445549j HT3m8 DO3m9 RU0gu0l30l40l50l60l70l80l90la0lb0lc0ld0le0pb0pc0pg0ph0pi0pj0pk0pl0pm0pn0po0pp0pq0pr0ps0pt0pu0pv0pw0px0py0pz0q00q10q70tq0tr0ts0tu0tv0tw0tx0ty0tz0u00u10u20u30u40u50u60u70u80u90ua0ub0uc0ud0ue0uf0ug0uh0ui0uj0uk0ul0um0un0uo0up0uq0ur0us0ut0uu0xp0xq0xr0xs0xt0xw0xz0y10y20y30y40y50y60y70y80ya0yb0yc0yd0ye0yf0yg0yh0yi0yj0yk0yl0ym0yn0yo0yp0yq0yr0ys0yt0yu0yv0yw0yx0yy0yz0z00z10z20z30z40z50z60z70z80z90za0zb0zc0zd0ze0zf0zg0zh0zi0zj12612712b12c12d12e12f12g12h12i12j12k12l12m12n12o12p12q12r12s12t12u12v12w12x12y12z13013113213313413513613713813913a13b13c13d13e13f13g13h13i13j13k13l13m13n13o13p13q13r13s13t13u13v13w13x13y13z16m16n16o16p16q16r16s16t16u16v16w16x16y16z17017117217317417517617717817917a17b17c17d17e17f17g17h17i17j17k17l17m17n17o17p17q17r17s17t17u17v17w17x17y17z18018118218318418518618718818918a18b18c18d18e18f1b21b31b41b51b61b71b81b91ba1bb1bc1bd1be1bf1bg1bh1bi1bj1bk1bl1bm1bn1bo1bp1bq1br1bs1bt1bu1bv1bw1bx1by1bz1c01c11c21c31c41c51c61c71c81c91ca1cb1cc1cd1ce1cf1cg1ch1ci1cj1ck1cl1cn1co1cp1cq1cr1cs1ct1fh1fi1fj1fk1fl1fm1fn1fo1fp1fq1fr1fs1ft1fu1fv1fw1fx1fy1fz1g01g11g21g31g41g51g61g71g81g91ga1gb1gc1gd1ge1gf1gg1gh1gi1gj1gk1gl1gm1gn1go1gp1gq1gr1gs1gt1gu1gv1gw1gy1h01h41jx1jy1jz1k01k11k21k31k41k51k61k71k81k91ka1kb1kc1kd1ke1kf1kg1kh1ki1kj1kk1kl1km1kn1ko1kp1kq1kr1ks1kt1ku1kv1kw1kx1ky1kz1l01l11l21l31l41l51l61l71l81l91li1lj1lk1oe1of1og1oh1oi1oj1ok1ol1om1on1oo1op1oq1or1os1ot1ow1ox1oy1oz1p01p11p21p31p41p51p61p71p81p91pa1pb1pc1pd1pe1pf1pg1ph1pi1pj1pk1pl1pm1pn1po1py1pz1sv1sw1sx1sy1sz1t01t11t21t31t41t51t61t71tf1tg1th1ti1tj1tk1tl1tm1tn1to1tp1tq1tr1ts1tt1tu1tv1tw1tx1u11u21u31u41u51u61ue1xd1xe1xf1xg1xh1xy1xz1y01y21y31y61y81y91ya1yb1yc1yd1yh1yi1yj1yk1yl1ym21u21v21w22z23023123226926a26b26c26d27g27h2aq2ar2as2at2bv0ca0cb0cc0lq0lr0ls0lu1o91oa0kp0kq0p41u70v40v50zk0zl0zm0zn0zo267 NO0b90ba0bb0bc0fr0t70t80t90xj11y16d1ar1as1at1f71f81f90be0bf GL05x05y05z06006106206306506606706806906a06b06c06d06e06h06i0ab0ac0ad0ae0af0ag0ah0ai0aj0ak0al0am0an0ao0ap0aq0ar0as0at0au0av0eq0er0es0et0eu0ev0ew0ex0ey0ez0f00f10f20f30f40f50f60f70f80f90fa0fb0jb0jc0jd0je0jf0jg0jh0ji0jj0jk0jl0jm0jn0jo0jp0jq0ns0nt0nu0nv0nw0nx0ny0nz0o00o10o20o30o40o50s80s90sa0sb0sc0sd0se0sf0sg0sh0si0sj0sk0wp0wq0wr0ws0wt0wu0wv0ww0wx0wy11511611711811911a11b15m15n15o15p1a31a41a5 ZA5zw5zx5zy64964a64b64c64d68p68q68r68s68t68u6d46d56d66d76d86d96hl6hm6hn6ho MX2v12zh2zi2zj2zk2zl33x33z34034134234338g38h38i38j38k3cx3cy3cz3d03he3hf3hg3hk3hl3lu3lv3lw3lx3m03m13qd3qe3qf UY6c76gn6go BR4hg4hh4hl4lu4lv4lw4lx4ly4lz4m04m14qa4qb4qc4qd4qe4qf4qg4qh4qi4qj4up4uq4ur4us4ut4uu4uv4uw4ux4uy4uz4v04v14v24z44z54z64z74z84z94za4zb4zc4zd4ze4zf4zg4zh4zi4zj4zk53k53l53m53n53o53p53q53r53s53t53u53v53w53x53y53z54058158358458558658758858958a58b58c58d58e58f5ck5cl5cm5cn5co5cp5cq5cr5cs5ct5cu5cv5h25h35h45h55h65h75h85h95ha5lj5lk5ll5lm5ln5lo5lp5lq5pz5q05q15q25q35q45q55q65uf5ug5uh5ui5uj5uk5ul5yw5yx5yy5yz63d63e67s67t67u6c86c9 BO5825ci5cj5gy5gz5h05h15le5lf5lg5lh5li5pu5pv5pw5py5ua5ub5uc PE4q74um4un4uo4z04z14z24z353h53i53j57y57z5805ce5cf5cg5ch5gv5gw5gx5ld CO3zk43z48e48f4cu4cv4cw4cx4ha4hb4hc4hd4lq4lr4ls4lt4q84q9 CR43v NI3uz3ze HN3ux3uy GT3qg3uw VE44144244344448g48h48i48j48k48l4cy4cz4d04he4hf GY4d14d24hi SR4d34hj FR4d44hk1wx21b21c21d21e21f25s25t25u25v2a82a92aa2ab EC4lp4q54q64ul CU3hq ZW5ml5mm5r05r15r25vh5vi BW5qy5qz5ve5vf5vg5zt5zu5zv NA5me5qu5qv5qw5qx5vb5vc5vd5zr5zs64764868o SN3vt3vu ML3e63im3in3io3n23n33n43n53ri3rj3rk3rl3vv3vw3vx3vy3vz40d MR39n39o39p3e33e43e53ih3ii3ij3ik3il3mx3my3mz3n03n13rd3re3rf3rg3rh BJ40h44x49d NE3is3it3iu3n63n73n83n93na3rm3rn3ro3rp3rq3w13w23w33w43w53w6 NG40i40j40k40l40m44y44z45045149e49f49g49h4dv CM45249i4dw4dx4dy4id4ie4if GH44v44w49b49c4dr CI44t49949a4dp4dq GN40a40b40c44q44s498 GW409 LR4do SL44r497 BF3w040e40f40g44u CF45649k49l49m49n4dz4e04e14e24e34e4 CG4ig4mv4rb4vq4vr GA4mt4mu4r94ra4vp ZM59959a5dn5do5dq5i25i35i45i55mj5mk MW59b5dr MZ5ds5dt5du5i65i75i85i95ia5mn5mo5r35vj5zz SZ64e AO50650754m54n54o54p5925935945955di5dj5dk5dl5dm5hy5hz5i05i15mf5mg5mh5mi LB2sg MG5dy5id5ie5ms5mt5r85r95vo5vp604605 TN2no2s42wk DZ2nm2nn2s02s12s22s32wg2wh2wi2wj30u30v30w30x30y30z31035935a35b35c35d35e35f35g39q39r39s39t39u39v39w3e73e83e93ea3eb3ec3ed3ip3iq3ir JO2ww2wx31c AE3ah3ew IQ2o32o42sj2sk2wy2wz2x02x131g31h OM3ex3ey3jd3je3ns3nt KH3xa41q41r TH3oc3ss3st3su3x83x9464 LA3jx3od3oe3sv3xb MM3az3fe3ff3ju3jv3jw3oa3ob3sq41o VN3jy3jz3of3xc41s467 KP2g92ko KR2p5 MN1y11y41y51y722g22h22i22j22k22l22m22n22o22p22q22r26x26y26z2702712722732742752762772bf2bg2bh2bi2bj2bk2bl IN2sx2sy2xe31t31u31v36836936a36b36c36h36i36j3ao3ap3aq3ar3as3at3au3av3aw3ax3ay3f33f43f53f63f73f83f93fa3fb3jl3jm3jn3jo3jp3jq3o13o23o33o43o53sh3si3sj3sk3wy3wz41e41f45u45v BD3fc3fd3jt BT36g NP31w36d36e36f PK2oh2sw2xb2xc2xd31q31r31s3643653663673ak3al3am3an AF2od2oe2of2og2ss2st2su2sv2x82x92xa31o31p TJ2jz2k0 KG2fl2fm TM2fd2fe2js2jt2ju2jv2jw2ob2oc IR2jo2jp2o52o62o72o82o92oa2sl2sm2sn2so2sp2sq2sr2x22x32x42x52x62x731j31k31l31m31n3603613623633aj SY2o12o22sh2si SE0xk0xl0xm11z12012112216e16f16g1au1av1fa1fb1fc1jq1jr BY1oc1od1sr1ss1st1su UA1x71x81x91xa1xb1xc21n21p21q21r21s21t265 PL1o81sn1so1sp1sq1x41x51x6 AT21i21j HU21l21m RO21o262263264 LT1ob LV1ju1jv1jw EE1ff1fg DE1o41sk1sl1sm1wz1x01x121g21h BG2aj2ak GR2ez2je2nu TR2f22f32f42f72jg2jh2ji2jj2jk2jl2jm2jn2nx2ny2nz2o02f0 AL2ex HR25z260 BE1wy NL1si1sj PT2el2j0 ES2a52em2en2eo2j12j22j32ni2nj IE1sc1sd NC5x6 SB5aw56f NZ6nx6se6wu71975n75o7a3 AU70x5ey5ez5f05jc5jd5je5jf5jg5jj5jk5nr5ns5nt5nu5nv5nw5nx5nz5o05s65s75s85s95sa5sb5sc5sd5se5sf5sg5sh5wk5wl5wm5wn5wo5wp5wq5wr5ws5wt5wu5wv5ww5wx5wy60z61061161261361461561661761861961a61b61c61d61e61f65f65g65h65i65j65k65l65m65n65o65p65q65r65s65t65u65v65w69v69w69x69y69z6a06a16a26a36a46a56a66a76a86a96aa6ab6ac6ec6ed6ee6ef6eg6eh6ei6ej6ek6el6em6en6eo6ep6eq6er6es6is6it6iu6iv6j06j16j26j36j46j56j66j76ni6nj6nk6nl6nm6rz6s06s16s2 LK4ac CN3oh1ty1tz1u01ye1yf1yg22f22s22t22u22v22w22x22y26t26u26v26w27827927a27b27c27d27e27f2b82b92ba2bb2bc2bd2be2bm2bn2bo2bp2bq2br2bs2bt2bu2fn2fo2fp2fq2fr2fs2ft2fu2fv2fw2fx2fy2fz2g02g12g22g32g42g52g62g72g82k12k22k32k42k52k62k72k82k92ka2kb2kc2kd2ke2kf2kg2kh2ki2kj2kk2oi2oj2ok2ol2om2on2oo2op2oq2or2os2ot2ou2ov2ow2ox2oy2oz2p02p12p22sz2t02t12t22t32t42t52t62t72t82t92ta2tb2tc2td2te2tf2tg2th2xf2xg2xh2xi2xj2xk2xl2xm2xn2xo2xp2xq2xr2xs2xt2xu2xv2xw2xx31x31y31z32032132232332432532632732832932a32b32c32d32e36k36l36m36n36o36p36q36r36s36t3b03b13b23b33b43b53b63b73b83b93fg3fh3fi3fj3fk3fl3fm3fn3k1 IT25w25x25y2ad2ae2eu2ev DK1jo GB1nx1ji1jj1ny1nz1sf1sg IS11i11k11l15z160 AZ2f82f9 PH4aw3t23xi MY4f14f84jm4jn FI0xn0xo12312412516i16j16k16l1ay1az1b01b1 SK21k CZ1x21x3 ER3s1 JP2p92pa2tn2y22bz2c0 PY5px5ud5ue5yu5yv63b YE3nr3s43s53s63s73wk3wl SA31d31e31f35s35t35u35v35w35x3a93aa3ab3ac3ad3ae3eq3er3es3et3eu3ev3j63j73j83j93ja3jb3jc3nn3no3np3nq3s3 MA2ry2rz2wc2wd2we2wf30s30t35735839m3e1 EG31731831931a31b35o35p35q3a43a53a63a73ek3el3em3en LY2wl2wm2wp2wq31131231331431531635h35i35j35k35l35m35n39x39y39z3a03a13a23a33ee3eg3eh3ei3ej3iy3iz ET3wh3wi40w40x40y45c45d45e45f49s49t49u49v49w49x4e84e94ea4eb4ec DJ40z UG4im4in4n24n3 BA2ag MK2ey RS2612ah2ai SS45a45b49o49p49q49r4e54e64e7';

  const atlas = document.querySelector('.atlas');
  const map = document.querySelector('#world');
  const summary = document.querySelector('#visit-summary');
  const detail = document.querySelector('#place');
  const shapes = new Map();
  const displayCode = code => ['HK','MO','TW'].includes(code) ? 'CN' : code;

  function add(tag, attrs) {
    const el = document.createElementNS(map.namespaceURI,tag);
    for (const [key,value] of Object.entries(attrs)) el.setAttribute(key,value);
    map.append(el);
    return el;
  }
  // The coarse grid misses Taiwan and the Pearl River estuary.
  const paths = new Map([['CN', 'M668 145h.01M653 148h.01']]);
  for (const region of cells.split(' ')) {
    const code = displayCode(region.slice(0,2));
    let path = paths.get(code) || '';
    for (let i=2; i<region.length; i+=3) {
      const n = parseInt(region.slice(i,i+3),36);
      path += 'M'+(5*(n%160))+' '+(5*Math.floor(n/160))+'h.01';
    }
    paths.set(code,path);
  }
  for (const [code,d] of paths) shapes.set(code,add('path',{d}));

  const home = {cx:642.1,cy:110.5};
  add('circle',{...home,r:12,opacity:.16});
  add('circle',{...home,r:5});
  const names = typeof Intl.DisplayNames === 'function' && new Intl.DisplayNames('en',{type:'region'});
  let shown = 0;
  function display(counts, snapshot) {
    const grouped = new Map();
    for (const [id,n] of Object.entries(counts)) {
      if (!/^[A-Z]{2}$/.test(id) || !Number.isSafeInteger(n) || n<=0) continue;
      const code = displayCode(id);
      grouped.set(code,(grouped.get(code) || 0)+n);
    }
    const entries = [...grouped].sort((a,b)=>b[1]-a[1]);
    const total = entries.reduce((sum,[,n])=>sum+n,0);
    // Both sources contain cumulative totals. A late snapshot must never undo a live update.
    if (!total || total < shown || (snapshot && total === shown)) return;
    shown = total;
    summary.title = snapshot ? 'Last saved visitor counts' : 'Live visitor counts';
    detail.textContent='';
    atlas.querySelector('ul').replaceChildren();
    for (const path of shapes.values()) {
      path.classList.remove('active');
      path.style.removeProperty('--level');
      path.onpointerenter=path.onpointerleave=null;
    }
    summary.textContent = total.toLocaleString('en-US')+(total===1?' view':' views')+' · '+entries.length+(entries.length===1?' region':' regions');
    atlas.querySelector('details').hidden=false;
    for (const [code,count] of entries) {
      const name = code==='CN' ? 'China' : (names ? names.of(code) : code);
      const label = name+' · '+count.toLocaleString('en-US');
      const li=document.createElement('li');
      li.textContent=label;
      atlas.querySelector('ul').append(li);
      const path=shapes.get(code);
      if (!path) continue;
      path.classList.add('active');
      path.style.setProperty('--level',(45+55*Math.log1p(count)/Math.log1p(entries[0][1]))+'%');
      path.onpointerenter=()=>detail.textContent=label;
      path.onpointerleave=()=>detail.textContent='';
    }
  }


  async function load(url, method, snapshot) {
    const controller = new AbortController();
    const timer = setTimeout(()=>controller.abort(), 8000);
    try {
      const response = await fetch(url, {
        method, credentials:'omit', referrerPolicy:'no-referrer',
        cache:snapshot ? 'default' : 'no-store', signal:controller.signal
      });
      if (response.ok) display(await response.json(), snapshot);
    } catch {
      // Leave the other source or the base map visible.
    } finally {
      clearTimeout(timer);
    }
  }

  if (location.protocol !== 'file:') load('assets/visitors.json','GET',true);
  const url = atlas.dataset.endpoint;
  if (!url || location.hostname!=='mrazhou.github.io') return;
  const privateMode = navigator.doNotTrack==='1' || navigator.globalPrivacyControl;
  load(url,privateMode?'GET':'POST',false);
})();
