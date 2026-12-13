/* simulator-component v1.0.0, MIT; upstream tuist/simulator-component.
 * Dova patch: responsive dimensions, overlays above screenshot, light-screen home indicator.
 * See LICENSE in this directory. */
class SimulatorElement extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  static get observedAttributes() {
    return ['device', 'orientation', 'color'];
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue !== newValue) {
      this.render();
    }
  }

  render() {
    const device = this.getAttribute('device') || 'iphone-15';
    const orientation = this.getAttribute('orientation') || 'portrait';
    const color = this.getAttribute('color') || 'black';

    const deviceConfig = this.getDeviceConfig(device);
    // Dova: scale the original simulator geometry to the available CSS width.
    const w = parseFloat(orientation === 'portrait' ? deviceConfig.screenWidth : deviceConfig.screenHeight);
    const h = parseFloat(orientation === 'portrait' ? deviceConfig.screenHeight : deviceConfig.screenWidth);
    const bezel = parseFloat(deviceConfig.bezelWidth);
    const outerW = w + bezel * 2;
    const outerH = h + bezel * 2;
    const px = v => parseFloat(v) || 0;
    const x = v => px(v) / w * 100 + '%';
    const y = v => px(v) / h * 100 + '%';
    
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          position: relative;
          width: 100%;
        }

        .device-frame {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          background: ${this.getDeviceColor(color)};
          box-sizing: border-box;
          width: 100%;
          border-radius: ${px(deviceConfig.borderRadius) / outerW * 100}% / ${px(deviceConfig.borderRadius) / outerH * 100}%;
          padding: ${bezel / outerW * 100}%;
          box-shadow: 
            0 0 0 1px rgba(0, 0, 0, 0.1),
            0 10px 25px rgba(0, 0, 0, 0.2),
            0 20px 40px rgba(0, 0, 0, 0.1);
        }

        .device-screen {
          position: relative;
          width: 100%;
          height: auto;
          aspect-ratio: ${w} / ${h};
          flex: none;
          background: #000;
          border-radius: ${x(deviceConfig.screenRadius)} / ${y(deviceConfig.screenRadius)};
          overflow: hidden;
        }

        .device-notch {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          z-index: 2;
          pointer-events: none;
          width: ${x(deviceConfig.notchWidth)};
          height: ${y(deviceConfig.notchHeight)};
          background: ${this.getDeviceColor(color)};
          border-radius: 0 0 ${deviceConfig.notchRadius} ${deviceConfig.notchRadius};
          display: ${deviceConfig.hasNotch ? 'block' : 'none'};
        }

        .device-dynamic-island {
          position: absolute;
          top: ${y(deviceConfig.dynamicIslandTop)};
          z-index: 2;
          pointer-events: none;
          left: 50%;
          transform: translateX(-50%);
          width: ${x(deviceConfig.dynamicIslandWidth)};
          height: ${y(deviceConfig.dynamicIslandHeight)};
          background: ${this.getDeviceColor(color)};
          border-radius: ${deviceConfig.dynamicIslandRadius};
          display: ${deviceConfig.hasDynamicIsland ? 'block' : 'none'};
        }

        .device-home-indicator {
          position: absolute;
          bottom: ${y(deviceConfig.homeIndicatorBottom)};
          z-index: 2;
          pointer-events: none;
          left: 50%;
          transform: translateX(-50%);
          width: ${x(deviceConfig.homeIndicatorWidth)};
          height: ${y(deviceConfig.homeIndicatorHeight)};
          background: rgba(0, 0, 0, 0.55);
          border-radius: ${deviceConfig.homeIndicatorRadius};
          display: ${deviceConfig.hasHomeIndicator ? 'block' : 'none'};
        }

        .device-content {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: white;
        }

        ::slotted(*) {
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
        }
      </style>
      <div class="device-frame">
        <div class="device-screen">
          <div class="device-notch"></div>
          <div class="device-dynamic-island"></div>
          <div class="device-content">
            <slot></slot>
          </div>
          <div class="device-home-indicator"></div>
        </div>
      </div>
    `;
  }

  getDeviceConfig(device) {
    const configs = {
      'iphone-15': {
        screenWidth: '393px',
        screenHeight: '852px',
        borderRadius: '47px',
        screenRadius: '39px',
        bezelWidth: '12px',
        hasDynamicIsland: true,
        dynamicIslandTop: '11px',
        dynamicIslandWidth: '126px',
        dynamicIslandHeight: '37px',
        dynamicIslandRadius: '23px',
        hasNotch: false,
        hasHomeIndicator: true,
        homeIndicatorBottom: '8px',
        homeIndicatorWidth: '148px',
        homeIndicatorHeight: '5px',
        homeIndicatorRadius: '3px'
      },
      'iphone-15-pro': {
        screenWidth: '393px',
        screenHeight: '852px',
        borderRadius: '55px',
        screenRadius: '47px',
        bezelWidth: '9px',
        hasDynamicIsland: true,
        dynamicIslandTop: '11px',
        dynamicIslandWidth: '126px',
        dynamicIslandHeight: '37px',
        dynamicIslandRadius: '23px',
        hasNotch: false,
        hasHomeIndicator: true,
        homeIndicatorBottom: '8px',
        homeIndicatorWidth: '148px',
        homeIndicatorHeight: '5px',
        homeIndicatorRadius: '3px'
      },
      'iphone-14': {
        screenWidth: '390px',
        screenHeight: '844px',
        borderRadius: '47px',
        screenRadius: '39px',
        bezelWidth: '12px',
        hasNotch: true,
        notchWidth: '162px',
        notchHeight: '33px',
        notchRadius: '20px',
        hasDynamicIsland: false,
        hasHomeIndicator: true,
        homeIndicatorBottom: '8px',
        homeIndicatorWidth: '148px',
        homeIndicatorHeight: '5px',
        homeIndicatorRadius: '3px'
      },
      'ipad': {
        screenWidth: '820px',
        screenHeight: '1180px',
        borderRadius: '38px',
        screenRadius: '18px',
        bezelWidth: '24px',
        hasNotch: false,
        hasDynamicIsland: false,
        hasHomeIndicator: true,
        homeIndicatorBottom: '10px',
        homeIndicatorWidth: '200px',
        homeIndicatorHeight: '5px',
        homeIndicatorRadius: '3px'
      },
      'ipad-pro': {
        screenWidth: '1024px',
        screenHeight: '1366px',
        borderRadius: '38px',
        screenRadius: '18px',
        bezelWidth: '18px',
        hasNotch: false,
        hasDynamicIsland: false,
        hasHomeIndicator: true,
        homeIndicatorBottom: '10px',
        homeIndicatorWidth: '240px',
        homeIndicatorHeight: '5px',
        homeIndicatorRadius: '3px'
      }
    };

    return configs[device] || configs['iphone-15'];
  }

  getDeviceColor(color) {
    const colors = {
      'black': '#1a1a1a',
      'white': '#f5f5f7',
      'silver': '#e3e4e6',
      'gold': '#fad7bd',
      'space-gray': '#535353',
      'midnight': '#232a31',
      'starlight': '#f9f6ef',
      'blue': '#394c5d',
      'purple': '#b8afdb',
      'red': '#a50011'
    };

    return colors[color] || colors['black'];
  }
}

customElements.define('simulator-component', SimulatorElement);