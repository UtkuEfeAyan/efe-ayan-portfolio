// almanac.js
class Almanac {
  constructor() {
    this.visible = false;
    this.page = 0;
    this.entriesPerPage = 6;
    this.button = null;
    this.lastPageChange = 0;
    this.pageChangeCooldown = 300;
    this.layout = null;
  }

  preload() {
    almanacButtonImage = loadImage('assets/fishalmanac.png');
  }

  setup() {
    this.button = createImg('assets/fishalmanac.png', 'Open Almanac');
    this.button.addClass('almanac-btn');
    this.button.mousePressed(() => this.toggle());
    this.button.style('cursor', 'pointer');
    this.layoutButton();
  }

  layoutButton() {
    if (!this.button) return;
    const size = Math.round(Math.min(150, Math.max(108, Math.min(width, height) * 0.16)));
    this.button.size(size, size);
    this.button.position(18, Math.max(12, height - size - 16));
    if (this.visible) this.button.hide();
    else this.button.show();
  }

  toggle() {
    this.visible = !this.visible;
    this.page = 0;
    this.lastPageChange = millis();
    this.layoutButton();
  }

  update() {}

  measure() {
    const margin = 16;
    const panelW = Math.min(width - margin * 2, 980);
    const panelH = Math.min(height - margin * 2, height * 0.94);
    const headerH = 52;
    const footerH = 58;
    const pad = 14;
    const contentW = panelW - pad * 2;
    const contentH = panelH - headerH - footerH;
    const cols = contentW >= 640 ? 2 : 1;
    let rows = 3;
    const gap = 10;
    let cardH = (contentH - gap * (rows - 1)) / rows;
    if (cardH < 156) {
      rows = 2;
      cardH = (contentH - gap * (rows - 1)) / rows;
    }
    const cardW = (contentW - gap * (cols - 1)) / cols;
    this.entriesPerPage = cols * rows;
    const totalPages = Math.max(1, Math.ceil(fishArray.length / this.entriesPerPage));
    if (this.page > totalPages - 1) this.page = totalPages - 1;
    if (this.page < 0) this.page = 0;

    this.layout = {
      panelW, panelH, headerH, footerH, pad, gap, cols, rows, cardW, cardH,
      panelX: width / 2,
      panelY: height / 2,
      contentLeft: width / 2 - panelW / 2 + pad,
      contentTop: height / 2 - panelH / 2 + headerH,
      totalPages
    };
  }

  display() {
    if (!this.visible || fishArray.length === 0) return;
    this.measure();
    const L = this.layout;

    push();
    rectMode(CENTER);
    textFont('sans-serif');
    fill(246, 236, 214);
    stroke(168, 132, 86);
    strokeWeight(3);
    rect(L.panelX, L.panelY, L.panelW, L.panelH, 18);

    noStroke();
    fill(48, 32, 12);
    textAlign(CENTER, CENTER);
    textSize(26);
    text(`Current Fish: ${fishArray.length}`, L.panelX, L.panelY - L.panelH / 2 + L.headerH / 2);

    this.displayFishEntries();
    this.displayPageNavigation();
    pop();
  }

  displayFishEntries() {
    const L = this.layout;
    const startIdx = this.page * this.entriesPerPage;
    const endIdx = Math.min(startIdx + this.entriesPerPage, fishArray.length);

    for (let i = startIdx; i < endIdx; i++) {
      const fish = fishArray[i];
      const slot = i - startIdx;
      const col = slot % L.cols;
      const row = Math.floor(slot / L.cols);
      const cx = L.contentLeft + L.cardW / 2 + col * (L.cardW + L.gap);
      const cy = L.contentTop + L.cardH / 2 + row * (L.cardH + L.gap);
      this.displayFishEntry(fish, cx, cy, L.cardW, L.cardH);
    }
  }

  displayFishEntry(fish, x, y, cardW, cardH) {
    if (fish.diet === 'carnivore') fill(255, 228, 228);
    else fill(226, 246, 226);
    stroke(196, 168, 140);
    strokeWeight(1.5);
    rectMode(CENTER);
    rect(x, y, cardW, cardH, 10);

    const left = x - cardW / 2;
    const top = y - cardH / 2;
    const inner = 12;

    noStroke();
    fill(42, 28, 12);
    textAlign(LEFT, CENTER);
    textStyle(BOLD);
    textSize(16);
    const title = fish.name || 'Fish';
    text(title, left + inner, top + 16);
    textStyle(NORMAL);

    const sprite = Math.min(46, cardH * 0.4);
    const reach = fish.size * 0.55 + (fish.finSize || 0);
    const scaleFit = Math.min(sprite / Math.max(fish.size, 8), (sprite * 0.92) / Math.max(reach, 8));
    push();
    translate(left + inner + sprite * 0.55, top + 36 + sprite / 2);
    scale(scaleFit);
    this.drawMiniFish(fish);
    pop();

    const stats = [
      `Age  ${floor(fish.age / 10)}`,
      `Energy  ${floor(fish.energy)}`,
      `Health  ${floor(fish.health)}`,
      `Speed  ${fish.speed.toFixed(1)}`,
      `Size  ${fish.size.toFixed(1)}`,
      `Aggression  ${Math.round(fish.aggression * 100)}%`,
      `Diet  ${fish.diet}`,
      `Salinity  ${Math.round(fish.salinityPreference)}% ±${Math.round(fish.salinityTolerance)}`
    ];

    const statLeft = left + inner + sprite + 14;
    const statRight = x + cardW / 2 - inner;
    const statTop = top + 34;
    const statH = cardH - 44;
    const lineH = Math.min(16, statH / stats.length);
    textSize(Math.max(11, lineH - 3));
    textAlign(LEFT, CENTER);
    fill(36, 28, 18);

    drawingContext.save();
    drawingContext.beginPath();
    drawingContext.rect(statLeft, top + 28, Math.max(8, statRight - statLeft), cardH - 36);
    drawingContext.clip();
    for (let i = 0; i < stats.length; i++) {
      const rowY = statTop + lineH * i + lineH / 2;
      text(stats[i], statLeft, rowY);
    }
    drawingContext.restore();
  }

  drawMiniFish(fish) {
    push();
    fill(fish.color);
    noStroke();
    ellipse(0, 0, fish.size, fish.size * 0.6);
    fill(lerpColor(fish.color, color(255), 0.2));
    ellipse(fish.size * 0.25, 0, fish.size * 0.5, fish.size * 0.5 * 0.6);
    fill(lerpColor(fish.color, color(255), 0.5));
    triangle(
      -fish.size / 2, 0,
      -fish.size / 2 - fish.finSize, -fish.size / 6,
      -fish.size / 2 - fish.finSize, fish.size / 6
    );
    fill(lerpColor(fish.color, color(255, 255, 255), 0.3));
    beginShape();
    vertex(-fish.size * 0.1, -fish.size * 0.3);
    bezierVertex(
      0, -fish.size * 0.7,
      fish.finSize * 0.5, -fish.size * 0.7,
      fish.size * 0.2, -fish.size * 0.3
    );
    endShape(CLOSE);
    fill(lerpColor(fish.color, color(0, 0, 0), 0.2));
    ellipse(0, fish.size * 0.25, fish.finSize * 0.7, fish.finSize * 0.3);
    fill(255);
    ellipse(fish.size * 0.18, -fish.size * 0.1, fish.size * 0.13);
    fill(0);
    ellipse(fish.size * 0.18, -fish.size * 0.1, fish.size * 0.07);
    if (fish.aggression > 0.5) {
      stroke(60, 30, 30);
      strokeWeight(3);
      line(
        fish.size * 0.13, -fish.size * 0.18,
        fish.size * 0.23, -fish.size * 0.14
      );
      noStroke();
    }
    pop();
  }

  canChangePage() {
    return millis() - this.lastPageChange > this.pageChangeCooldown;
  }

  displayPageNavigation() {
    const L = this.layout;
    const footerY = L.panelY + L.panelH / 2 - L.footerH / 2;
    const prevX = L.panelX - L.panelW / 2 + 62;
    const closeX = L.panelX + L.panelW / 2 - 54;
    const nextX = closeX - 96;

    if (this.page > 0 && this.drawButton(prevX, footerY, 'Previous', 96, 34) && this.canChangePage()) {
      this.page--;
      this.lastPageChange = millis();
    }

    fill(48, 32, 12);
    noStroke();
    textSize(14);
    textAlign(CENTER, CENTER);
    text(`Page ${this.page + 1} of ${L.totalPages}`, (prevX + 70 + nextX - 46) / 2, footerY);

    if (this.page < L.totalPages - 1 && this.drawButton(nextX, footerY, 'Next', 76, 34) && this.canChangePage()) {
      this.page++;
      this.lastPageChange = millis();
    }

    if (this.drawButton(closeX, footerY, 'Close', 76, 34)) {
      this.visible = false;
      this.layoutButton();
    }
  }

  drawButton(x, y, label, w = 100, h = 30) {
    const over = mouseX > x - w / 2 && mouseX < x + w / 2 &&
                 mouseY > y - h / 2 && mouseY < y + h / 2;
    fill(over ? 214 : 186, 132, 96);
    stroke(140, 78, 48);
    strokeWeight(1.5);
    rectMode(CENTER);
    rect(x, y, w, h, 8);
    fill(48, 24, 10);
    noStroke();
    textSize(13);
    textAlign(CENTER, CENTER);
    text(label, x, y);
    return over && mouseIsPressed;
  }
}

let almanac = new Almanac();
