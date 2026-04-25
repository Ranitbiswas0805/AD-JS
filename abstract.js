class AbsSh { area(){ throw "must impl"; } }
class Cir2 extends AbsSh { constructor(r){super(); this.r=r;} area(){console.log(3.14*this.r*this.r);} }
class Rec2 extends AbsSh { constructor(l,w){super(); this.l=l; this.w=w;} area(){console.log(this.l*this.w);} }
new Cir2(2).area(); new Rec2(3,4).area();