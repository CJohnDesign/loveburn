import { NOISE } from "./gl";

// Red velvet, two halves. uOpen 0 closed, 1 gathered off both sides.
export const CURTAIN = `
uniform float uOpen; uniform float uDim; uniform float uHem;
${NOISE}
void main(){
  vec2 p = gl_FragCoord.xy/uRes;
  float asp = uRes.x/uRes.y;
  float s = 1. - abs(p.x-.5)*2.;            // 0 at the outer edge, 1 at the centre
  float lag = (1.-p.y)*(1.-p.y)*.30*sin(uOpen*3.1416);
  float w = 1.03 - uOpen*1.12 + lag;         // the hem trails behind the rail
  w += .006*sin(p.y*7.+uTime*1.3)*(1.-p.y);
  if (w <= .002 || s > w) { gl_FragColor = vec4(0.); return; }
  float u = s/w;
  float n = max(5., 5.5*asp);
  float side = p.x < .5 ? 0. : 3.7;
  float ph = u*n*6.2832 + 1.5*sin(u*6.+side) + .55*sin(p.y*2.4+u*9.+uTime*.55+side) ;
  float h = .5+.5*sin(ph);
  float slope = cos(ph);
  float fold = pow(h, 1.35);
  vec3 deep = vec3(.085,.004,.010), red = vec3(.50,.026,.034), hot = vec3(.92,.22,.16);
  vec3 c = mix(deep, red, fold);
  c += hot*.34*pow(max(0., slope*.75+h*.35), 3.);      // light raking the pile
  c *= .90+.16*noise(gl_FragCoord.xy*.55);             // nap
  c *= .62+.5*fbm(vec2(u*5.+side, p.y*2.5));
  float spot = exp(-(pow((p.x-.5)*asp,2.)*1.3 + pow(p.y-.52,2.)*2.6));
  c *= .34 + .92*spot;
  c *= smoothstep(1.12,.78,p.y)*.75+.25;
  // gold braid on the leading edge, gold fringe on the hem
  vec3 gold = mix(vec3(.45,.20,.02), vec3(1.,.78,.32), .5+.5*sin(p.y*uRes.y*.16+u*40.));
  float px = (w-s)*uRes.x*.5/uRes.y;
  c = mix(c, gold*(.35+spot), uHem*smoothstep(.012,.010,px));
  float hem = .055 + .008*sin(ph);
  float strand = .55+.45*sin(u*n*6.2832*9.);
  c = mix(c, vec3(.95,.62,.16)*strand*(.25+.8*h)*(.4+spot), uHem*step(p.y,hem));
  c = mix(c, vec3(1.,.8,.36)*(.4+spot), uHem*step(hem,p.y)*step(p.y,hem+.012));
  c *= 1. - .55*smoothstep(.0,.05,s-(w-.05))*uOpen;
  gl_FragColor = vec4(c*uDim, 1.);
}`;

// Their poster art: a heartbeat of light, depth under the pointer, a push in
// toward the heart, then it burns away from the heart outward.
export const BILL = `
uniform sampler2D uImg; uniform float uBurn; uniform float uZoom; uniform float uH; uniform vec2 uMouse;
${NOISE}
void main(){
  vec2 p = gl_FragCoord.xy/uRes;
  float asp = uRes.x/uRes.y;
  vec2 heart = vec2(.5, uH*.64);
  vec2 q = heart + (p-heart)/uZoom;
  float ry = q.y/uH;
  float regA = asp/uH, artA = 1.8826;
  vec2 uv = vec2(q.x, ry);
  if (regA > artA) { uv.y = (ry-.5)*(artA/regA)+.5; } else { uv.x = (q.x-.5)*(regA/artA)+.512; }
  float near = smoothstep(.62,.0,uv.y);
  uv += uMouse*vec2(.012,.006)*(.35+near*1.5);
  float haze = smoothstep(.25,.9,uv.y);
  uv.x += (noise(vec2(uv.x*26., uv.y*22.-uTime*1.5))-.5)*.0045*haze;
  vec3 art = texture2D(uImg, clamp(uv,.001,.999)).rgb;
  float beat = pow(.5+.5*sin(uTime*2.1),6.) + .55*pow(.5+.5*sin(uTime*2.1-.95),10.);
  vec2 hd = (p-heart)*vec2(asp,1.)/uZoom;
  float glow = exp(-dot(hd,hd)*16.);
  art *= 1. + glow*(.35+.75*beat);
  art += vec3(1.,.42,.08)*glow*beat*.16;
  float m = smoothstep(1.,.52,ry);
  vec3 sky = vec3(.027,.02,.016);
  float cloud = fbm(vec2(p.x*asp*1.6, p.y*2.2-uTime*.035));
  sky += vec3(.16,.03,.34)*exp(-pow((p.x-.88)*2.4,2.)-pow((p.y-.68)*2.6,2.))*(.4+cloud);
  sky += vec3(.42,.16,.02)*exp(-pow((p.x-.10)*2.6,2.)-pow((p.y-.74)*2.8,2.))*(.2+cloud)*.7;
  sky += vec3(.30,.10,.02)*exp(-dot(hd,hd)*3.)*(.25+.35*beat)*cloud;
  vec3 c = mix(sky, art, m);
  c *= 1. - .45*smoothstep(.45,1.05,length((p-.5)*vec2(1.1,.9)));

  float d = length((p-heart)*vec2(asp,1.))/max(asp,1.);
  float v = fbm(vec2(p.x*asp,p.y)*4.2)*.62 + d*.95 + .05*noise(vec2(p.x*asp,p.y)*38.);
  float e = v - (uBurn*1.75 - .02);
  float on = step(.0001,uBurn);
  float a = mix(1., smoothstep(0.,.012,e), on);
  float charr = on*smoothstep(.20,.03,e);
  c = mix(c, c*.05, charr);
  float rim = on*smoothstep(.055,.0,e);
  float flick = .7+.5*noise(vec2(p.x*asp*30., p.y*30.-uTime*5.));
  c += (vec3(1.,.30,.03)*rim*1.6 + vec3(1.,.85,.35)*pow(rim,4.)*1.7)*flick;
  c += on*vec3(.75,.20,.02)*smoothstep(.30,.0,e)*.35*flick;
  gl_FragColor = vec4(c*a, a);
}`;
