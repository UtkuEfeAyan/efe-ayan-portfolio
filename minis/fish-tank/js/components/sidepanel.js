// sidepanel.js
class SidePanel {
  constructor(x, y, w) {
    this.x = x; // horizontal center
    this.y = y;
    this.w = w;
    this.currentH = 118;
  }

  targetHeight(fish) {
    if (!fish) return 118;
    return Math.min(72 + 12 * 26 + 16, height - this.y - 12);
  }

  display(fish) {
    const targetH = this.targetHeight(fish);
    this.currentH = lerp(this.currentH, targetH, 0.18);

    const left = this.x - this.w / 2;
    const top = this.y;

    push();
    rectMode(CORNER);
    textFont('sans-serif');
    fill(255, 246, 226, fish ? 250 : 220);
    stroke(120, 96, 58, fish ? 230 : 150);
    strokeWeight(1.5);
    rect(left, top, this.w, this.currentH, 16);

    noStroke();
    fill(48, 32, 12);
    textAlign(LEFT, CENTER);
    textSize(18);
    text('Selected Fish', left + 16, top + 26);

    if (fish) {
      const stats = [
        ['Name', fish.name],
        ['State', fish.state],
        ['Energy', fish.energy.toFixed(1)],
        ['Health', fish.health.toFixed(1)],
        ['Size', fish.size.toFixed(1)],
        ['Age', fish.age.toFixed(0)],
        ['Speed', fish.speed.toFixed(2)],
        ['Aggression', `${Math.round(fish.aggression * 100)}%`],
        ['Diet', fish.diet],
        ['Salinity', `${Math.round(fish.salinityPreference)}%`],
        ['Tolerance', `±${fish.salinityTolerance.toFixed(1)}`],
        ['Alive', fish.alive ? 'Yes' : 'No']
      ];

      const rowH = 26;
      let rowY = top + 64;
      const labelX = left + 16;
      const valueX = left + this.w - 16;
      textSize(14);

      for (const [label, value] of stats) {
        if (rowY > top + this.currentH - 12) break;
        textAlign(LEFT, CENTER);
        fill(78, 52, 24);
        text(label, labelX, rowY);
        textAlign(RIGHT, CENTER);
        fill(28, 18, 8);
        text(String(value), valueX, rowY);
        rowY += rowH;
      }
    } else {
      fill(110, 78, 40);
      textAlign(LEFT, TOP);
      textSize(14);
      text('Click a fish to see stats.', left + 16, top + 52);
    }
    pop();
  }
}
