import sys, subprocess, numpy as np, networkx as nx, cairocffi as cairo, math, random
from matplotlib import cm
S=1600; BG=(0x0b/255,0x13/255,0x20/255); OUT='./'  # correr desde la carpeta galeria/
rng=np.random.default_rng(2027); random.seed(2027)

def sfdp(G, extra=()):
    idx={v:i for i,v in enumerate(G.nodes())}
    lines=['graph G { node[shape=point]; overlap=prism; '+' '.join(extra)]
    lines+= [f'{idx[v]};' for v in G.nodes()]
    lines+= [f'{idx[u]}--{idx[v]};' for u,v in G.edges()]
    lines.append('}')
    p=subprocess.run(['sfdp','-Tplain'],input='\n'.join(lines),capture_output=True,text=True).stdout
    pos={}
    inv={i:v for v,i in idx.items()}
    for l in p.splitlines():
        t=l.split()
        if t and t[0]=='node': pos[inv[int(t[1])]]=(float(t[2]),float(t[3]))
    return pos

def fit(pos, m=70):
    a=np.array(list(pos.values())); lo=a.min(0); hi=a.max(0); s=(S-2*m)/max(hi-lo)
    off=(S-(hi-lo)*s)/2
    return {k:((x-lo[0])*s+off[0], S-((y-lo[1])*s+off[1])) for k,(x,y) in pos.items()}

def canvas():
    sf=cairo.ImageSurface(cairo.FORMAT_RGB24,S,S); c=cairo.Context(sf)
    c.set_source_rgb(*BG); c.paint(); c.set_line_cap(cairo.LINE_CAP_ROUND); return sf,c

def hexc(h): h=h.lstrip('#'); return tuple(int(h[i:i+2],16)/255 for i in (0,2,4))
CY=hexc('4cc9f0'); GO=hexc('ffd166'); GR=hexc('3a4a63'); WH=hexc('e8eef7')

def edges(c,G,P,col,w,a=1.0,cond=None):
    c.set_line_width(w)
    for u,v in G.edges():
        if cond and not cond(u,v): continue
        cc=col(u,v) if callable(col) else col
        c.set_source_rgba(*cc,a); c.move_to(*P[u]); c.line_to(*P[v]); c.stroke()

def nodes(c,P,col,r,a=1.0,which=None):
    for v,(x,y) in P.items():
        if which and not which(v): continue
        cc=col(v) if callable(col) else col; rr=r(v) if callable(r) else r
        c.set_source_rgba(*cc,a); c.arc(x,y,rr,0,2*math.pi); c.fill()

def er():
    n=2500; G=nx.fast_gnp_random_graph(n,1.6/n,seed=1)
    G.remove_nodes_from([v for v in list(G) if G.degree(v)==0])
    gc=max(nx.connected_components(G),key=len)
    P=fit(sfdp(G,['pack=20; packmode="graph";']))
    sf,c=canvas()
    edges(c,G,P,lambda u,v: CY if u in gc else GR,1.6,0.8)
    nodes(c,P,lambda v: CY if v in gc else (0.45,0.53,0.65),lambda v:3.2 if v in gc else 2.6)
    sf.write_to_png(OUT+'erdos-renyi-componente-gigante.png')

def rgg():
    n=7000; r=math.sqrt(5.5/(math.pi*n)); X=rng.random((n,2))
    G=nx.random_geometric_graph(n,r,pos={i:tuple(X[i]) for i in range(n)},seed=1)
    gc=max(nx.connected_components(G),key=len)
    root=min(gc,key=lambda v:(X[v][0]-.5)**2+(X[v][1]-.5)**2)
    d=nx.single_source_shortest_path_length(G,root); D=max(d.values())
    m=40; P={i:(m+X[i][0]*(S-2*m), m+X[i][1]*(S-2*m)) for i in range(n)}
    col=lambda v: cm.plasma(0.08+0.9*d[v]/D)[:3]
    sf,c=canvas()
    edges(c,G,P,GR,1.2,0.9,cond=lambda u,v: u not in gc)
    edges(c,G,P,lambda u,v: col(u),1.8,1,cond=lambda u,v: u in gc)
    nodes(c,P,GR,2,1,which=lambda v: v not in gc)
    nodes(c,P,col,2.6,1,which=lambda v: v in gc)
    sf.write_to_png(OUT+'grafo-geometrico-distancias.png')

def pa():
    G=nx.barabasi_albert_graph(4000,1,seed=3); P=fit(sfdp(G))
    deg=dict(G.degree()); M=max(deg.values())
    sf,c=canvas()
    edges(c,G,P,(0.55,0.65,0.8),1.3,0.55)
    order=sorted(P,key=lambda v:deg[v])
    for v in order:
        t=math.log(deg[v])/math.log(M); cc=cm.magma(0.35+0.62*t)[:3]
        c.set_source_rgb(*cc); c.arc(*P[v],1.8+9*t**1.6,0,2*math.pi); c.fill()
    sf.write_to_png(OUT+'preferential-attachment-arbol.png')

def ws():
    n=360; G=nx.watts_strogatz_graph(n,6,0.04,seed=5)
    R=S*0.42; cx=cy=S/2
    P={i:(cx+R*math.cos(2*math.pi*i/n), cy+R*math.sin(2*math.pi*i/n)) for i in range(n)}
    sf,c=canvas()
    def ring(u,v): k=min((u-v)%n,(v-u)%n); return k<=3
    c.set_line_width(1.2)
    for u,v in G.edges():
        if ring(u,v):
            c.set_source_rgba(*CY,0.6); c.move_to(*P[u]); c.line_to(*P[v]); c.stroke()
        else:
            c.set_source_rgba(*GO,0.95); c.set_line_width(2.2); c.move_to(*P[u])
            c.curve_to(cx+(P[u][0]-cx)*0.25,cy+(P[u][1]-cy)*0.25,cx+(P[v][0]-cx)*0.25,cy+(P[v][1]-cy)*0.25,*P[v]); c.stroke(); c.set_line_width(1.2)
    nodes(c,P,WH,3.2)
    sf.write_to_png(OUT+'small-world-watts-strogatz.png')

def perc():
    from scipy import ndimage
    from PIL import Image
    L=400; A=rng.random((L,L))<0.5927
    lab,k=ndimage.label(A); sizes=np.bincount(lab.ravel()); sizes[0]=0
    big=np.argsort(sizes)[::-1]
    pal=np.array([hexc(h) for h in ['4cc9f0','ffd166','ef476f','06d6a0','8d99ae','b388eb','f78c6b','83c5be']])
    colors=np.zeros((k+1,3)); colors[1:]=pal[rng.integers(0,len(pal),k)]*0.55
    for j,b in enumerate(big[:6]): colors[b]=pal[j%len(pal)]
    colors[0]=BG
    img=(colors[lab]*255).astype(np.uint8)
    Image.fromarray(img).resize((S,S),Image.NEAREST).save(OUT+'percolacion-critica.png')

def ust():
    from PIL import Image
    L=150; N=L*L; root=(L//2)*L+L//2
    intree=np.zeros(N,bool); intree[root]=True; nxt=np.full(N,-1)
    nb=lambda v:[w for w in (v-1 if v%L else -1, v+1 if v%L<L-1 else -1, v-L, v+L) if 0<=w<N]
    order=list(range(N)); random.shuffle(order)
    for s in order:
        u=s
        while not intree[u]:
            nxt[u]=random.choice(nb(u)); u=nxt[u]
        u=s
        while not intree[u]:
            intree[u]=True; u=nxt[u]
    depth=np.full(N,-1); depth[root]=0
    def dep(v):
        path=[]
        while depth[v]<0: path.append(v); v=nxt[v]
        d=depth[v]
        for w in reversed(path): d+=1; depth[w]=d
    for v in range(N): dep(v)
    D=depth.max(); m=30; cell=(S-2*m)/(L-1)
    sf,c=canvas(); c.set_line_width(cell*0.55)
    for v in range(N):
        if v==root: continue
        w=nxt[v]; t=depth[v]/D
        c.set_source_rgb(*cm.viridis(t)[:3])
        c.move_to(m+(v%L)*cell,m+(v//L)*cell); c.line_to(m+(w%L)*cell,m+(w//L)*cell); c.stroke()
    sf.write_to_png(OUT+'arbol-generador-uniforme.png')

def reg3():
    G=nx.random_regular_graph(3,700,seed=7); P=fit(sfdp(G))
    sf,c=canvas(); edges(c,G,P,CY,1.6,0.55); nodes(c,P,WH,3.4)
    sf.write_to_png(OUT+'grafo-3-regular-aleatorio.png')

def kura():
    from scipy.spatial import cKDTree
    from scipy import sparse
    n=12000; X=rng.random((n,2)); r=math.sqrt(16/(math.pi*n))
    T=cKDTree(X,boxsize=1); pr=T.query_pairs(r,output_type='ndarray')
    A=sparse.coo_matrix((np.ones(len(pr)),(pr[:,0],pr[:,1])),shape=(n,n)); A=(A+A.T).tocsr()
    th=rng.random(n)*2*math.pi
    for _ in range(3000):
        z=np.exp(1j*th); th+=0.15*np.imag(np.conj(z)*(A@z))/16
    m=40; sf,c=canvas()
    import colorsys
    for i in range(n):
        h=(th[i]%(2*math.pi))/(2*math.pi); cc=colorsys.hsv_to_rgb(h,0.75,1)
        c.set_source_rgb(*cc); c.arc(m+X[i,0]*(S-2*m),m+X[i,1]*(S-2*m),4.2,0,2*math.pi); c.fill()
    sf.write_to_png(OUT+'kuramoto-grafo-geometrico.png')

def sbm():
    sz=[220]*5; p=np.full((5,5),0.0009); np.fill_diagonal(p,0.035)
    G=nx.stochastic_block_model(sz,p.tolist(),seed=11)
    blk={v:G.nodes[v]['block'] for v in G}; P=fit(sfdp(G))
    pal=[hexc(h) for h in ['4cc9f0','ffd166','ef476f','06d6a0','b388eb']]
    sf,c=canvas()
    edges(c,G,P,lambda u,v: pal[blk[u]] if blk[u]==blk[v] else WH,1.0,0.35)
    nodes(c,P,lambda v: pal[blk[v]],3.4)
    sf.write_to_png(OUT+'bloques-estocastico.png')

for name in sys.argv[1:]: globals()[name](); print('done',name,flush=True)
