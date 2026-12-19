import html
NAVY='#0D1B2A'; DEEP='#1C3F6E'; BLUE='#378ADD'; ORANGE='#F5800A'; OFF='#F2F4F7'; SLATE='#9AA5B4'; RED='#E5484D'
PITCH=34
class D:
    def __init__(s,w,h,title,sub):
        s.w,s.h=w,h; s.o=[]; s.pins={}
        s.o.append(f'<rect width="{w}" height="{h}" fill="{NAVY}"/>')
        s.o.append(f'<text x="40" y="52" class="t1">{html.escape(title)}</text>')
        s.o.append(f'<text x="40" y="80" class="t3">{html.escape(sub)}</text>')
    def comp(s,key,x,y,w,title,sub,side,pins):
        h=60+len(pins)*PITCH
        s.o.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="10" fill="{DEEP}" stroke="{BLUE}" stroke-width="2"/>')
        s.o.append(f'<text x="{x+w/2}" y="{y+26}" class="t2" text-anchor="middle">{html.escape(title)}</text>')
        if sub: s.o.append(f'<text x="{x+w/2}" y="{y+46}" class="t4" text-anchor="middle">{html.escape(sub)}</text>')
        for i,(name,kind) in enumerate(pins):
            py=y+72+i*PITCH
            if side=='R':
                px=x+w; s.o.append(f'<text x="{px-12}" y="{py+5}" class="pin" text-anchor="end">{html.escape(name)}</text>'); stub=px+28
            else:
                px=x; s.o.append(f'<text x="{px+12}" y="{py+5}" class="pin">{html.escape(name)}</text>'); stub=px-28
            s.o.append(f'<line x1="{px}" y1="{py}" x2="{stub}" y2="{py}" stroke="{SLATE}" stroke-width="2"/>')
            s.pins[(key,name)]=(stub,py,side)
            if kind: s.flag(stub,py,side,kind)
        return h
    def flag(s,x,y,side,kind):
        d=1 if side=='R' else -1
        if kind=='GND':
            x2=x+d*16
            s.o.append(f'<line x1="{x}" y1="{y}" x2="{x2}" y2="{y}" stroke="{SLATE}" stroke-width="2"/>')
            for i,hw in enumerate((11,7,3)):
                s.o.append(f'<line x1="{x2+d*i*5}" y1="{y-hw}" x2="{x2+d*i*5}" y2="{y+hw}" stroke="{OFF}" stroke-width="2"/>')
        elif kind=='NC':
            s.o.append(f'<text x="{x+d*8}" y="{y+5}" class="t4" text-anchor="{"start" if d>0 else "end"}">not used</text>')
        else:
            col=ORANGE if kind.startswith('5') else BLUE
            wdt=58; bx=x if d>0 else x-wdt
            s.o.append(f'<rect x="{bx}" y="{y-12}" width="{wdt}" height="24" rx="12" fill="none" stroke="{col}" stroke-width="2"/>')
            s.o.append(f'<text x="{bx+wdt/2}" y="{y+5}" class="flag" text-anchor="middle" fill="{col}">{kind}</text>')
    def wire(s,a,b,lane,suggested=False,label=None,col=BLUE):
        x1,y1,_=s.pins[a]; x2,y2,_=s.pins[b]
        dash=' stroke-dasharray="9 7"' if suggested else ''
        s.o.append(f'<polyline points="{x1},{y1} {lane},{y1} {lane},{y2} {x2},{y2}" fill="none" stroke="{col}" stroke-width="3"{dash}/>')
        if label: s.o.append(f'<text x="{(lane+x2)/2}" y="{y2-9}" class="t4" text-anchor="middle">{html.escape(label)}</text>')
    def raw(s,t): s.o.append(t)
    def save(s,path,notes):
        y=s.h-30-len(notes)*26
        s.o.append(f'<line x1="40" y1="{y-22}" x2="{s.w-40}" y2="{y-22}" stroke="{DEEP}" stroke-width="2"/>')
        for n in notes:
            s.o.append(f'<text x="40" y="{y}" class="note">{n}</text>'); y+=26
        css=f'''<style>text{{font-family:Segoe UI,Roboto,Helvetica,Arial,sans-serif;fill:{OFF}}}
.t1{{font-size:28px;font-weight:700}}.t2{{font-size:19px;font-weight:700}}.t3{{font-size:16px;fill:{SLATE}}}
.t4{{font-size:13px;fill:{SLATE}}}.pin{{font-size:15px;font-family:Consolas,Menlo,monospace}}.flag{{font-size:13px;font-weight:700}}
.note{{font-size:15px;fill:{SLATE}}}.k{{fill:{OFF};font-weight:700}}</style>'''
        open(path,'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {s.w} {s.h}" width="{s.w}" height="{s.h}" role="img">\n<title>{html.escape(s.title)}</title>\n{css}\n'+'\n'.join(s.o)+'\n</svg>\n')

def legend(d,x,y):
    d.raw(f'<line x1="{x}" y1="{y}" x2="{x+44}" y2="{y}" stroke="{BLUE}" stroke-width="3"/><text x="{x+54}" y="{y+5}" class="t4">documented in the build guide</text>')
    d.raw(f'<line x1="{x+270}" y1="{y}" x2="{x+314}" y2="{y}" stroke="{BLUE}" stroke-width="3" stroke-dasharray="9 7"/><text x="{x+324}" y="{y+5}" class="t4">suggested: confirm against your build</text>')

# ---------- Air quality ----------
d=D(1200,1010,'Air Quality & Smoke Node: wiring','ESP32 + SGP30 (TVOC/eCO2) + DHT22 + MQ-2 smoke/gas · ESPHome')
d.title='Air Quality and Smoke Node wiring diagram'
legend(d,40,112)
d.comp('esp',90,170,230,'ESP32 dev board','pins by GPIO name','R',[('3V3','3V3'),('GND','GND'),('GPIO21 SDA',None),('GPIO22 SCL',None),('GPIO4',None),('GPIO34 ADC1',None)])
d.comp('sgp',820,150,280,'SGP30','I²C · address 0x58','L',[('VCC','3V3'),('GND','GND'),('SDA',None),('SCL',None)])
d.comp('dht',820,375,280,'DHT22 (or DHT11)','temperature & humidity','L',[('VCC','3V3'),('DATA',None),('GND','GND')])
d.comp('mq',820,565,280,'MQ-2 module','smoke & gas · heater','L',[('VCC','5V'),('GND','GND'),('AO',None),('DO','NC')])
d.wire(('esp','GPIO21 SDA'),('sgp','SDA'),560)
d.wire(('esp','GPIO22 SCL'),('sgp','SCL'),600)
d.wire(('esp','GPIO4'),('dht','DATA'),640,suggested=True)
# MQ-2 AO -> divider -> GPIO34
ax,ay,_=d.pins[('mq','AO')]; ex,ey,_=d.pins[('esp','GPIO34 ADC1')]
nx=560
def res(x1,y1,x2,y2,lab):
    vert=x1==x2
    if vert:
        d.raw(f'<rect x="{x1-9}" y="{y1}" width="18" height="{y2-y1}" rx="3" fill="{NAVY}" stroke="{OFF}" stroke-width="2"/>')
        d.raw(f'<text x="{x1+18}" y="{(y1+y2)/2+5}" class="pin">{lab}</text>')
    else:
        d.raw(f'<rect x="{x1}" y="{y1-9}" width="{x2-x1}" height="18" rx="3" fill="{NAVY}" stroke="{OFF}" stroke-width="2"/>')
        d.raw(f'<text x="{(x1+x2)/2}" y="{y1-16}" class="pin" text-anchor="middle">{lab}</text>')
# AO to R1 (horizontal, 640..720) to node 560
d.raw(f'<polyline points="{ax},{ay} 720,{ay}" fill="none" stroke="{BLUE}" stroke-width="3" stroke-dasharray="9 7"/>')
res(640,ay,720,ay,'R1 10 kΩ')
d.raw(f'<polyline points="640,{ay} {nx},{ay}" fill="none" stroke="{BLUE}" stroke-width="3" stroke-dasharray="9 7"/>')
d.raw(f'<circle cx="{nx}" cy="{ay}" r="5" fill="{BLUE}"/>')
# node to GPIO34
d.raw(f'<polyline points="{ex},{ey} {nx},{ey} {nx},{ay}" fill="none" stroke="{BLUE}" stroke-width="3" stroke-dasharray="9 7"/>')
# R2 down to ground
d.raw(f'<line x1="{nx}" y1="{ay}" x2="{nx}" y2="{ay+22}" stroke="{BLUE}" stroke-width="3" stroke-dasharray="9 7"/>')
res(nx,ay+22,nx,ay+82,'R2 15 kΩ')
gy=ay+82; d.raw(f'<line x1="{nx}" y1="{gy}" x2="{nx}" y2="{gy+14}" stroke="{SLATE}" stroke-width="2"/>')
for i,hw in enumerate((11,7,3)): d.raw(f'<line x1="{nx-hw}" y1="{gy+14+i*5}" x2="{nx+hw}" y2="{gy+14+i*5}" stroke="{OFF}" stroke-width="2"/>')
d.raw(f'<text x="290" y="{ay+42}" class="t4">divider: 5 V → about 3.0 V at GPIO34</text>')
# external 5V supply
d.comp('psu',90,560,230,'External 5 V supply','powers the MQ-2 heater','R',[('+5V','5V'),('GND','GND')])
d.save('/home/user/labnextdoor/assets/diagrams/air-quality-node.svg',[
 '<tspan class="k">⏚ All grounds connect together</tspan>, including the external 5 V supply’s ground. A missing common ground is the classic cause of wrong readings.',
 '<tspan class="k">5 V</tspan> means the external supply, not a board pin: the MQ-2 heater wants more current than the board should give (see Lessons).',
 'MQ-2 AO swings up to 5 V; the ESP32 ADC reads only to about 3.1 V, so R1/R2 bring it down. Use an ADC1 pin: ADC2 stops working while Wi-Fi is on.',
 'GPIO4 and GPIO34 are suggestions (not strapping pins). Boards differ in pin order: follow the GPIO labels printed on your board, not the positions here.'])

# ---------- mmWave ----------
d=D(1200,900,'mmWave Presence & Light Node: wiring','ESP32 + HLK-LD2410 24 GHz radar + BH1750 light sensor · ESPHome')
d.title='mmWave Presence and Light Node wiring diagram'
legend(d,40,112)
d.comp('esp',90,170,230,'ESP32 dev board','pins by GPIO name','R',[('5V / VIN','5V'),('3V3','3V3'),('GND','GND'),('GPIO17 TX2',None),('GPIO16 RX2',None),('GPIO21 SDA',None),('GPIO22 SCL',None)])
d.comp('ld',820,150,280,'HLK-LD2410','UART · 256000 baud default','L',[('VCC','5V'),('GND','GND'),('RX',None),('TX',None),('OUT','NC')])
d.comp('bh',820,420,280,'BH1750','I²C · address 0x23','L',[('VCC','3V3'),('GND','GND'),('SDA',None),('SCL',None),('ADDR','GND')])
d.wire(('esp','GPIO17 TX2'),('ld','RX'),560,label='ESP TX → radar RX')
d.wire(('esp','GPIO16 RX2'),('ld','TX'),600,label='radar TX → ESP RX')
d.wire(('esp','GPIO21 SDA'),('bh','SDA'),640,suggested=True)
d.wire(('esp','GPIO22 SCL'),('bh','SCL'),520,suggested=True)
d.save('/home/user/labnextdoor/assets/diagrams/mmwave-presence-node.svg',[
 '<tspan class="k">TX goes to RX</tspan>: the ESP32’s transmit pin feeds the radar’s receive pin, and the other way round. Swapped wires = a silent radar.',
 '<tspan class="k">⏚ All grounds connect together.</tspan> The LD2410 is powered from 5 V (the board’s 5V/VIN pin when it runs on USB); its signal pins are 3.3 V.',
 'BH1750 on GPIO21/22 is a suggestion (the ESP32’s usual I²C pins). ADDR to ground gives address 0x23.',
 'The radar’s OUT pin is optional: ESPHome reads presence over the TX/RX wires.',
 'Boards differ in pin order: follow the GPIO labels printed on your board, not the positions here.'])
