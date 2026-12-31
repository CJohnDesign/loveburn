import re,difflib,json
T={
"e1t1":(1.45,55.0,"""So, it's your first Love Burn? I'm Gio, and I'll be helping you navigate the wonderfully magical world of Love Burn. Now, somebody has probably already tried to explain to you what Love Burn is, and somehow you're still confused. Fair. Love Burn is an interactive art and camping experience in Miami, built around creativity, community, and participation. So if you're expecting a traditional music festival where you buy a ticket and somebody else provides all the entertainment, this is a little different. The art, the music, the theme camps, the performers, the incredibly random situations you're going to find yourself in, they're all created by the participants themselves. I mean, you could leave your camp, go find a friend and come back 3 hours later with an entirely different group of friends. And that is the beauty of it. This year's theme is SHOWTIME, and we're getting together in Miami February 11th to the 14th. Come curious, come prepared, and honestly, don't make too many plans. Take it from me."""),
"e2t3":(1.0,78.75,"""So it's your first Love Burn. Gio here, and today we are talking packing. So you're probably going to want to save this video for when you actually start doing that. Now, before you pack 17 outfits, 6 pairs of sunglasses and something that lights up, let's make sure you've covered the essentials. For your camp, you'll need shelter, bedding, something to secure your setup against the wind and a way to keep all your food fresh. For yourself, bring enough food and drinking water for your entire stay, electrolytes, sunscreen, bug spray. I learned that one the hard way. Toiletries and any personal medications and basic first aid kits. For getting around, comfortable shoes are the move. A reusable water bottle, a headlamp or flashlight and a portable charger. And yes, it's Miami, but mother nature does not care about your outfit. So pack for sunshine, rain, wind, and the surprise cooler nights. Oh, don't forget trash bags. Whatever you bring in, you are responsible for taking back out because we practice Leave No Trace. Remember, gifting is a huge part of our culture, but it is not your meal plan. So come prepared to take care of yourself, because that is radical self-reliance. Now, go pack those ridiculous outfits, obviously. And for a more comprehensive packing list, check out the Survival Guide at TheLoveBurn.com because it is all there."""),
"e3t2":(0.4,66.4,"""So it's your first Love Burn, and it's me again, Gio. And by now, somebody has probably told you that Love Burn is all about participation, and you're thinking, great. Something else I need to prepare for. Well, I'm here to tell you, not necessarily. You do not need to build a 30 foot art installation, learn how to DJ overnight or spend hundreds of dollars making gifts. Participation can be simple, as simple as helping your neighbors set up their camp, volunteering for a shift that you can find online, joining ridiculous little games, being part of a parade, teaching someone something or starting a dance party with 3 people that could turn into 300 people. You don't even need to know what you're going to contribute before you arrive. So, be curious, get involved. Say yes to something outside of your usual comfort zone when it feels right for you, because some of the best moments of Love Burn are completely unplanned interactions between people you met 5 seconds ago. So instead of just thinking what you want to experience at Love Burn, think about what somebody else might want to experience because you were there. That's participation."""),
}
B=["I'm Gio,| and I'll be helping you navigate| the wonderfully", 'somebody has probably already| tried to explain to you', 'what Love Burn is,|', 'is an interactive art| and camping experience in Miami,| built', 'expecting a| traditional', 'buy a ticket| and', 'The art, the music, the theme camps,| the performers,| the incredibly', 'leave your camp,| go find a friend| and come back 3 hours later| with', 'all the entertainment,| this', 'SHOWTIME,| and', 'together in Miami| February', 'Come curious, come prepared,| and honestly,', 'going to want| to save', '17 outfits,| 6', "lights up,| let's", 'shelter, bedding,| something', 'against the wind| and a way', 'bring enough food and drinking water| for', 'entire stay,| electrolytes', 'For getting around,| comfortable', 'water bottle,| a headlamp', 'Miami,| but', 'rain, wind,| and', 'bring in,| you are', 'taking back out| because', 'culture,| but', 'of yourself,| because', 'outfits,| obviously', 'packing list,| check', 'TheLoveBurn.com| because', "first Love Burn,| and it's", 'somebody has probably told you| that', "participation,| and you're", 'tell you,| not', 'art installation,| learn', 'DJ overnight| or', 'be simple,| as', 'set up their camp,| volunteering', 'find online,| joining', 'little games,| being', 'parade,| teaching someone something| or', '3 people| that', "know what you're going| to contribute", 'outside of| your usual', 'for you,| because some of the best moments of Love Burn| are', 'interactions| between', 'just thinking| what', 'at Love Burn,| think', 'somebody else| might want', 'experience| because you were']
n=lambda w:re.sub(r"[^a-z0-9]","",w.lower())
for k,(a,b,txt) in T.items():
    tv=[]
    for l in open(f"gio/{k}.tsv"):
        p=l.rstrip("\n").split("\t")
        if len(p)==3 and n(p[2]): tv.append((float(p[0]),float(p[1]),n(p[2])))
    for b_ in B:
        q=b_.replace("|","");
        if q in txt.replace("|",""):
            pat=r"\|?".join(re.escape(c) for c in q); m=re.search(pat,txt)
            if m:
                g=m.group(0); cuts={sum(1 for c in b_[:i] if c!="|") for i,c in enumerate(b_) if c=="|"}|{sum(1 for c in g[:i] if c!="|") for i,c in enumerate(g) if c=="|"}
                txt=txt[:m.start()]+"".join(("|" if i in cuts else "")+c for i,c in enumerate(q))+("|" if len(q) in cuts else "")+txt[m.end():]
    R=txt.replace("|"," | ").split();W=[];BR=set()
    for r in R:
        if r=="|": BR.add(len(W)-1)
        else: W.append(r)
    tm=[None]*len(W)
    for op,i1,i2,j1,j2 in difflib.SequenceMatcher(None,[n(w) for w in W],[t[2] for t in tv],autojunk=False).get_opcodes():
        if op=="equal":
            for d in range(i2-i1): tm[i1+d]=tv[j1+d][:2]
        elif op=="replace":
            s,e=tv[j1][0],tv[j2-1][1]; c=i2-i1
            for d in range(c): tm[i1+d]=(s+(e-s)*d/c,s+(e-s)*(d+1)/c)
            print(k,"fixed:"," ".join(t[2] for t in tv[j1:j2]),"->"," ".join(W[i1:i2]))
        else: print(k,op,W[i1:i2],[t[2] for t in tv[j1:j2]])
    for i in range(len(W)):
        if tm[i] is None: q=tm[i-1][1] if i else a; tm[i]=(q,q+.05)
    cues=[];cur=[]
    for i,w in enumerate(W):
        cur.append(i);L=len(" ".join(W[c] for c in cur))
        rest=0
        for j in range(i+1,len(W)):
            rest+=len(W[j])+1
            if W[j][-1] in ".?!,": break
        nxt=W[i+1] if i+1<len(W) else ""
        if i==len(W)-1 or w[-1] in ".?" or i in BR or L+1+len(nxt)>66:
            cues.append(cur);cur=[]
    out=[]
    for c in cues: out.append([tm[c[0]][0],tm[c[-1]][1]," ".join(W[x] for x in c)])
    for i in range(len(out)):
        e=out[i+1][0] if i+1<len(out) else b
        out[i][1]=e if e-out[i][1]<0.9 else out[i][1]+.5
    json.dump({"a":a,"b":b,"cues":[[round(x-a,2),round(y-a,2),t] for x,y,t in out]},open(f"cues/{k}.json","w"))
    print(k,len(out),"cues; shortest",min(y-x for x,y,_ in out))
    for x,y,t in out: print(f"  {x:.1f}-{y:.1f} {t}")
