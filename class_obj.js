class Stu {
  constructor(id, nm, mk) {
    this.id = id; this.nm = nm; this.mk = mk;
  }
  show() { console.log(this.id, this.nm, this.mk); }
}
let s = new Stu(1, "Raj", 90);
s.show();