function add(a,b){ return a+b; }
console.log(add(2,3), add(2.5,3.5));

class Sh { area(){console.log("Sh");} }
class Cir extends Sh { constructor(r){super(); this.r=r;} area(){console.log(3.14*this.r*this.r);} }
class Rec extends Sh { constructor(l,w){super(); this.l=l; this.w=w;} area(){console.log(this.l*this.w);} }
new Cir(3).area(); new Rec(4,5).area();