# 요리 모아 보기: COLS PX SPP python3 tools/foodshot.py [이름,이름] 파일.png  (dist/a/fd*.bin을 읽음)
import sys,os,math,json,bpy,numpy as np
from mathutils import Vector,Euler
KIND={'gloss':None}
rotm=lambda r:np.array(Euler(r).to_matrix());A={}
for f in('fd','fd2','fd3','fd4','fd5'):
    b=open(f'dist/a/{f}.bin','rb').read()
    for n,d in json.load(open(f'src/{f}.json')).items():v=d['v'];g=lambda k,t,c:np.frombuffer(b,t,c,d[k]);A[n]=(g('p','<f4',v*3).reshape(-1,3),g('n','i1',v*3).reshape(-1,3)/127.,g('q','u1',v*3).reshape(-1,3)/255.,g('k','u1',v),g('i','<u2',d['c']).reshape(-1,3).astype(int))
want=[a for a in sys.argv[1:] if not a.endswith('.png')];want=want[0].split(',') if want else None
import re;KIND['gloss']=eval(re.search(r"KIND=(\{.*?\}|dict\(.*?\))",open('tools/bl.py').read()).group(1))['gloss'] if re.search(r"KIND=(\{.*?\}|dict\(.*?\))",open('tools/bl.py').read()) else 0
png=[a for a in sys.argv if a.endswith('.png')]
if png:
    L=[n for n in A if not n.startswith(('pan','dough','raw','au','mk_','so_','paddle'))] if not want else want;cols=int(os.environ.get('COLS','6'));sc=bpy.context.scene
    for o in list(bpy.data.objects):bpy.data.objects.remove(o)
    mt=bpy.data.materials.new('v');mt.use_nodes=True;nt=mt.node_tree;bs=nt.nodes['Principled BSDF'];at=nt.nodes.new('ShaderNodeVertexColor');at.layer_name='c';nt.links.new(at.outputs[0],bs.inputs['Base Color']);bs.inputs['Roughness'].default_value=.62
    mg_=mt.copy();mg_.node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value=.24
    lin=lambda c:np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4);S=.46
    for i,n in enumerate(L):
        p,nn,c,k,t=A[n];t=t[(t[:,0]!=t[:,1])&(t[:,1]!=t[:,2])&(t[:,0]!=t[:,2])];t=t[np.unique(np.sort(t,1),axis=0,return_index=True)[1]];x=(i%cols)*S;y=-(i//cols)*S;b0,b1=p.min(0),p.max(0);cc=(b0+b1)/2;sz=max(b1[0]-b0[0],b1[1]-b0[1],(b1[2]-b0[2])*.8);q=.335/sz;tall=(b1[1]-b0[1])>.22 and (b1[0]-b0[0])<.16
        R=rotm((0,.0,-.55)) if tall else rotm((.52,-.35,0));P=((p-cc)*q)@R.T+[x,y,.2];print(n,flush=True);me=bpy.data.meshes.new(n);me.from_pydata(P.tolist(),[],t.tolist());me.update();ca=me.color_attributes.new('c','FLOAT_COLOR','POINT');ca.data.foreach_set('color',np.concatenate([lin(np.clip(c,0,1)),np.ones((len(c),1))],1).ravel().astype('f'))
        me.materials.append(mt);me.materials.append(mg_);me.polygons.foreach_set('material_index',(k[t[:,0]]==KIND['gloss']).astype('i4'));me.polygons.foreach_set('use_smooth',np.ones(len(t),bool));me.normals_split_custom_set_from_vertices((nn@R.T).tolist());o=bpy.data.objects.new(n,me);sc.collection.objects.link(o)
    rows=math.ceil(len(L)/cols);bpy.ops.mesh.primitive_plane_add(size=60,location=(0,0,-.02));pl=bpy.context.object;pm=bpy.data.materials.new('p');pm.use_nodes=True;pm.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(.93,.83,.66,1);pm.node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value=.9;pl.data.materials.append(pm)
    cam=bpy.data.cameras.new('c');cam.type='ORTHO';cam.ortho_scale=max(cols,rows)*S;co=bpy.data.objects.new('c',cam);co.location=((cols-1)*S/2,-(rows-1)*S/2,6);sc.collection.objects.link(co);sc.camera=co
    for e,sz,loc in((55,2.2,(-1.2,1.6,3.2)),(16,3,(cols*S+1,-rows*S,3))):l=bpy.data.lights.new('l','AREA');l.energy=e*max(1,(cols*rows)/14);l.size=sz+cols*S*.6;lo=bpy.data.objects.new('l',l);lo.location=loc;lo.rotation_euler=(Vector(((cols-1)*S/2,-(rows-1)*S/2,0))-Vector(loc)).to_track_quat('-Z','Y').to_euler();sc.collection.objects.link(lo)
    w=bpy.data.worlds.new('w');w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(1,.95,.88,1);w.node_tree.nodes['Background'].inputs[1].default_value=.55;sc.world=w
    PX=int(os.environ.get('PX','260'));sc.render.engine='CYCLES';sc.cycles.samples=int(os.environ.get('SPP','40'));sc.cycles.use_denoising=True;sc.cycles.device='CPU';sc.view_settings.view_transform='Standard';sc.render.resolution_x=cols*PX;sc.render.resolution_y=rows*PX;sc.render.filepath=os.path.abspath(png[0]);sc.render.image_settings.file_format='PNG'
    try:bpy.ops.render.render(write_still=True)
    except Exception as e:sc.cycles.use_denoising=False;bpy.ops.render.render(write_still=True)
    json.dump(L,open(png[0]+'.json','w'))
