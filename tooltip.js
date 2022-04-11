class Tooltip {
  constructor(element, text) {
    this.element = element;
    this.text = text;
    this.tooltip = null;
    this.init();
  }
  init() {
    this.element.addEventListener('mouseenter', () => this.show());
    this.element.addEventListener('mouseleave', () => this.hide());
  }
  show() {
    this.tooltip = document.createElement('div');
    this.tooltip.className = 'tooltip';
    this.tooltip.textContent = this.text;
    this.tooltip.style.cssText = `
      position: absolute;
      background: #333;
      color: white;
      padding: 5px 10px;
      border-radius: 3px;
      font-size: 12px;
      z-index: 1000;
    `;
    document.body.appendChild(this.tooltip);
  }
  hide() {
    if (this.tooltip) { this.tooltip.remove(); this.tooltip = null; }
  }
}
export default Tooltip;
