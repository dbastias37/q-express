// Deterministic CPU lightmapper, no external engine. g++ -O3 -fopenmp -std=c++17
#include <algorithm>
#include <cmath>
#include <cstdio>
#include <vector>
#include <cstdint>
using namespace std;
struct V{
 float x,y,z;
 float operator[](int k)const{return k==0?x:(k==1?y:z);}
 V operator+(V b)const{return {x+b.x,y+b.y,z+b.z};}
 V operator-(V b)const{return {x-b.x,y-b.y,z-b.z};}
 V operator*(float k)const{return {x*k,y*k,z*k};}
 V operator*(V b)const{return {x*b.x,y*b.y,z*b.z};}
 float dot(V b)const{return x*b.x+y*b.y+z*b.z;}
 V cross(V b)const{return {y*b.z-z*b.y,z*b.x-x*b.z,x*b.y-y*b.x};}
 V norm()const{return *this*(1.f/sqrtf(max(1e-15f,dot(*this))));}
 V inv()const{return {1.f/(x==0?1e-10f:x),1.f/(y==0?1e-10f:y),1.f/(z==0?1e-10f:z)};}
 void read(){if(scanf("%f%f%f",&x,&y,&z)!=3)abort();}
};
V vmin(V a,V b){return {min(a.x,b.x),min(a.y,b.y),min(a.z,b.z)};}
V vmax(V a,V b){return {max(a.x,b.x),max(a.y,b.y),max(a.z,b.z)};}
struct Tri{V a,u,v,cen;};
struct Quad{V a,b,c,d,n;int x,y,w,h;};
struct Light{V p;float power,size,warm;};
struct Node{V lo,hi;int from,to,left,right,axis;};
vector<Node> nodes;
vector<Tri> tris;
int build(int l,int h){
 V lo={999,999,999},hi=lo*-1;
 for(int i=l;i<h;i++){
   auto &t=tris[i];lo=vmin(lo,vmin(t.a,vmin(t.a+t.u,t.a+t.v)));hi=vmax(hi,vmax(t.a,vmax(t.a+t.u,t.a+t.v)));
 }
 int k=nodes.size();
 V r=hi-lo;int a=r.x>r.y?0:1;if(r.z>r[a])a=2;
 nodes.push_back({lo,hi,l,h,-1,-1,a});
 if(h-l>6){
   int m=(h+l)/2;
   nth_element(tris.begin()+l,tris.begin()+m,tris.begin()+h,[a](auto&A,auto&B){return A.cen[a]<B.cen[a];});
   int x=build(l,m),y=build(m,h);nodes[k].left=x;nodes[k].right=y;
 }
 return k;
}
bool blocked(V p,V d,float limit){
 V inv=d.inv();
 int stack[50]={0},sp=1;
 while(sp){
  const Node &b=nodes[stack[--sp]];
  V v=(b.lo-p)*inv,u=(b.hi-p)*inv,a=vmin(u,v),z=vmax(u,v);
  if(min(limit,min(z.x,min(z.y,z.z)))<max(0.f,max(a.x,max(a.y,a.z))))continue;
  if(b.left<0){
   for(int i=b.from;i<b.to;i++){
    auto &t=tris[i];V h=d.cross(t.v);float det=t.u.dot(h);
    if(abs(det)<1e-10f)continue;
    float q=1.f/det;V s=p-t.a;float x=q*s.dot(h);if(x<0||x>1)continue;
    V g=s.cross(t.u);float y=q*g.dot(d);if(y<0||x+y>1)continue;
    float v=q*g.dot(t.v);if(v>.0003f&&v<limit)return true;
   }
  }else if(d[b.axis]>0){stack[sp++]=b.right;stack[sp++]=b.left;}
  else{stack[sp++]=b.left;stack[sp++]=b.right;}
 }
 return false;
}
unsigned rng(unsigned &s){s^=s<<13;s^=s>>17;s^=s<<5;return s;}
float sample(unsigned &s){return (rng(s)&65535)*(1.f/65536.f);}
const V sky={.89f,1,1.09f},honey={1.133f,1.028f,.824f},white={1,1,1},sun=V{-.406f,.744f,-.57f}.norm();
int main(int argc,char**argv){
 int m,num,h;if(scanf("%d%d%d",&m,&num,&h)!=3)return 1;
 int ns=argc>1?atoi(argv[1]):24;
 vector<Light> lights(num);
 for(auto &l:lights){l.p.read();if(scanf("%f%f%f",&l.power,&l.size,&l.warm)!=3)return 1;}
 vector<Quad> draw;
 for(int i=0;i<m;i++){
   int s;Quad q;
   if(scanf("%d%d%d%d%d",&s,&q.x,&q.y,&q.w,&q.h)!=5)return 1;
   for(V*v:{&q.a,&q.b,&q.c,&q.d,&q.n})v->read();
   if(q.w)draw.push_back(q);
   if(s)for(auto v:{q.b,q.d}){
    V a=v-q.a,b=q.c-q.a,n=a.cross(b);if(n.dot(n)>3.e-7f)tris.push_back({q.a,a,b,(q.a+v+q.c)*(1.f/3)});
   }
 }
 build(0,tris.size());fprintf(stderr,"%zu triangles, %zu patches, %d rays\n",tris.size(),draw.size(),ns);
 const int W=4096;vector<unsigned char> data(W*h*3);
 #pragma omp parallel for schedule(dynamic,1)
 for(int f=0;f<(int)draw.size();f++){
   const auto&q=draw[f];V n=q.n,U=q.b-q.a,D=q.d-q.a,u=U.norm(),v=D.norm();
   int w=q.w-2,h=q.h-2;
   vector<V> colors(w*h);
   for(int j=0;j<h;j++)for(int i=0;i<w;i++){
    V p=q.a+U*((i+.5f)/w)+D*((j+.5f)/h)+n*.0038f;
    unsigned s=(i*132617u+j*222737u+f*32143u+152u)*3609707u;
    bool shop=p.z<=-15.38f&&p.z>=-22.53f&&((p.x>=11.72f&&p.x<=21.56f)||(p.x>=1.02f&&p.x<=10.75f))&&p.y<3.37f;
    bool out=!shop&&p.z<-.16f||p.x>26.29||p.x<-.15||p.y>5.87||p.z>15.32;
    float occlusion=0;
    int count=out?max(4,ns/3):ns;
    float phase=sample(s)*6.2832f;
    for(int k=0;k<count;k++){
     float b=(k+.5f)/count,t=phase+k*2.3999632f,r=sqrtf(b);
     V d=n*sqrtf(1-b)+u*(r*cosf(t))+v*(r*sinf(t));
     if(blocked(p,d,.045f+1.64f*powf(sample(s),1.8f)))occlusion+=1.f/count;
    }
    float ao=1.f-.76f*occlusion;
    V base=V{.985f,1.001f,1.029f}*((.593f+.114f*n.y)*ao);
    if(out)base=sky*((.804f+.092f*n.y)*ao);
    if(!out){
     float total=0,heat=0;
     for(auto&l:lights){
      V d=l.p-p;float a=n.dot(d),d2=d.dot(d);
      if(a<=0||d.y<-.22f||d2>51||d2<.001f)continue;
      float power=l.power*a/(sqrtf(d2)*(.62f+d2));
      if(power<.008f)continue;
      if(!shop&&(p.z<4&&l.p.z>4.2||p.z>4.15&&l.p.z<4||p.x<19.3&&l.p.x>19.5||p.x>19.5&&l.p.x<19.3))continue;
      V ray=d+V{(sample(s)*2-1)*l.size,0,(sample(s)*2-1)*l.size*.53f};
      if(blocked(p,ray,.989f))continue;
      total+=power;heat+=power*l.warm;
     }
     V lum=white+V{.073f,.018f,-.076f}*(heat/(total+.03f));
     base=base+lum*(.445f*(1-expf(-.78f*total))*(.35f+.65f*ao));
     if(shop){base=base+sky*(.15f*expf(-.34f*max(-15.4f-p.z,0.f))*(1+n.z)*ao);}
     else if(p.z<4.2){
       base=base+sky*(.178f*expf(-.393f*max(p.z,0.f))*(1-n.z)*ao);
     }else if(p.y>4.8f)base=base+sky*(.256f*ao*min(1.f,(p.y-4.8f)*1.45f));
    }
    float dot=n.dot(sun);
    if(dot>0&&p.z<12.3){
      int count=ns>12?4:2;
      for(int k=0;k<count;k++){
       V dl=sun+V{sample(s)-.5f,sample(s)-.5f,sample(s)-.5f}*.022f;
       if(!blocked(p,dl,18.f))base=base+honey*(dot*(out?.355f:.433f)/count);
      }
    }
    colors[j*w+i]=base;
   }
   for(int y=-1;y<=h;y++)for(int x=-1;x<=w;x++){
    int i=clamp(x,0,w-1),j=clamp(y,0,h-1);
    V mid=colors[j*w+i],sum={0,0,0};float weight=0;
    for(int a=max(0,j-3);a<=min(h-1,j+3);a++)for(int b=max(0,i-3);b<=min(w-1,i+3);b++){
      V c=colors[a*w+b];float k=1.f/(1+120*(c.y-mid.y)*(c.y-mid.y));k*=4-abs(a-j);k*=4-abs(b-i);
      weight+=k;sum=sum+c*k;
    }
    int ix=((y+q.y+1)*W+q.x+x+1)*3;
    for(int t=0;t<3;t++)data[ix+t]=(unsigned char)clamp(sum[t]*175.f/weight+.5f,0.f,255.f);
   }
 }
 fwrite(data.data(),1,data.size(),stdout);
}
