class Per { constructor(nm){ this.nm=nm; } show(){ console.log(this.nm); } }
class Stu2 extends Per { constructor(nm,mk){ super(nm); this.mk=mk; } show(){ console.log(this.nm,this.mk); } }
class Tea extends Per { constructor(nm,sub){ super(nm); this.sub=sub; } show(){ console.log(this.nm,this.sub); } }
new Stu2("Raj",95).show();
new Tea("Roy","Math").show();