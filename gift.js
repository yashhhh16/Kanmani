let highestZ = 1;

class Paper {
  constructor() {
    this.holdingPaper = false;
    this.startX = 0;
    this.startY = 0;
    this.prevX = 0;
    this.prevY = 0;
    this.velX = 0;
    this.velY = 0;
    this.rotation = Math.random() * 30 - 15;
    this.currentX = 0;
    this.currentY = 0;
  }

  init(paper) {

    paper.style.transform = `rotateZ(${this.rotation}deg)`;
    paper.style.touchAction = "none"; // IMPORTANT for mobile

    paper.addEventListener("pointerdown", (e) => {
      this.holdingPaper = true;

      paper.style.zIndex = highestZ++;
      this.startX = e.clientX;
      this.startY = e.clientY;
      this.prevX = e.clientX;
      this.prevY = e.clientY;

      paper.setPointerCapture(e.pointerId);
    });

    paper.addEventListener("pointermove", (e) => {
      if (!this.holdingPaper) return;

      this.velX = e.clientX - this.prevX;
      this.velY = e.clientY - this.prevY;

      this.currentX += this.velX;
      this.currentY += this.velY;

      this.prevX = e.clientX;
      this.prevY = e.clientY;

      paper.style.transform =
        `translate(${this.currentX}px, ${this.currentY}px) rotateZ(${this.rotation}deg)`;
    });

    paper.addEventListener("pointerup", (e) => {
      this.holdingPaper = false;
      paper.releasePointerCapture(e.pointerId);
    });

    paper.addEventListener("pointercancel", () => {
      this.holdingPaper = false;
    });
  }
}

const papers = document.querySelectorAll(".paper");

papers.forEach(paper => {
  const p = new Paper();
  p.init(paper);
});
