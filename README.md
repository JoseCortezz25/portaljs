# 🎭 PortalJS

> ⚠️ **This library is currently under active development and is NOT production-ready.** The API may change at any time without prior notice.

A lightweight, framework-agnostic library for creating modals and portals in JavaScript/TypeScript.

## ✨ Features

- 🚀 **Framework-agnostic**: Works with any framework or vanilla JavaScript
- 📦 **Lightweight**: No external dependencies
- 🎨 **Customizable**: Configurable animation system
- ⌨️ **Accessibility**: Close with ESC key and overlay click
- 🔧 **TypeScript**: Fully written in TypeScript with types included
- 🎯 **Simple API**: Easy to use and configure

## 🚧 Project Status

**Current Version:** 0.1.0 (Pre-release)

This library is under active development. Planned features:
- [ ] Complete animation system
- [ ] Multiple animation presets
- [ ] Better focus trap management
- [ ] Unit tests
- [ ] Complete documentation
- [ ] Additional examples

## 📦 Installation

```bash
npm install portaljs
# or
pnpm add portaljs
# or
yarn add portaljs
```

## 🚀 Basic Usage

### HTML

```html
<!-- Button to open the modal -->
<button id="open-modal">Open Modal</button>

<!-- Modal container -->
<div data-portal="container" data-portal-status="closed" id="modal">
  <div data-portal="overlay"></div>
  <div data-portal="content">
    <h2>Modal Title</h2>
    <p>Modal content goes here...</p>
    <button id="close-modal">Close</button>
  </div>
</div>
```

### JavaScript

```javascript
import { Portal } from 'portaljs';

const modal = new Portal({
  element: '#modal',
  closeOnEscape: true,
  closeOnOverlayClick: true,
  animation: 'fade',
  closeButton: '#close-modal',
  openButton: '#open-modal'
});
```

### CSS (Optional)

```css
[data-portal="container"] {
  display: none;
  width: 100vw;
  height: 100vh;
  align-items: center;
  justify-content: center;
}

[data-portal="overlay"] {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
}

[data-portal="content"] {
  position: relative;
  z-index: 10;
  background: white;
  padding: 2rem;
  border-radius: 8px;
}

/* Animations */
.fade-in {
  animation: fadeIn 0.3s ease-in-out;
}

.fade-out {
  animation: fadeOut 0.3s ease-in-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: scale(0.9); }
  to { opacity: 1; transform: scale(1); }
}

@keyframes fadeOut {
  from { opacity: 1; transform: scale(1); }
  to { opacity: 0; transform: scale(0.9); }
}
```

## 📖 API

### Constructor

```typescript
new Portal(options: PortalOptions)
```

### PortalOptions

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `element` | `HTMLElement \| string` | **required** | Container element or CSS selector |
| `closeOnEscape` | `boolean` | `true` | Allows closing the modal with ESC key |
| `closeOnOverlayClick` | `boolean` | `true` | Closes the modal when clicking on overlay |
| `animation` | `Animation \| 'fade' \| 'slide' \| 'none'` | `'fade'` | Animation type (⚠️ currently only 'fade' works) |
| `closeButton` | `HTMLElement \| string` | `undefined` | Close button or CSS selector |
| `openButton` | `HTMLElement \| string` | `undefined` | Open button or CSS selector |
| `onOpen` | `(instance: Portal) => void` | `() => {}` | Callback when opening the modal |
| `onClose` | `(instance: Portal) => void` | `() => {}` | Callback when closing the modal |

### Methods

#### `open()`

Opens the modal.

```javascript
modal.open();
```

#### `close()`

Closes the modal.

```javascript
modal.close();
```

## 🎨 Required HTML Structure

The modal must have the following structure with `data-portal` attributes:

```html
<div data-portal="container">
  <div data-portal="overlay"></div>
  <div data-portal="content">
    <!-- Your content here -->
  </div>
</div>
```

- `data-portal="container"`: Main modal container
- `data-portal="overlay"`: Semi-transparent background layer
- `data-portal="content"`: Modal content

## 📝 Complete Example

```javascript
import { Portal } from 'portaljs';

const modal = new Portal({
  element: document.getElementById('modal'),
  closeOnEscape: true,
  closeOnOverlayClick: true,
  animation: 'fade',
  onOpen: (instance) => {
    console.log('Modal opened', instance);
  },
  onClose: (instance) => {
    console.log('Modal closed', instance);
  }
});

// Open manually
document.getElementById('btn-open').addEventListener('click', () => {
  modal.open();
});

// Close manually
document.getElementById('btn-close').addEventListener('click', () => {
  modal.close();
});
```

## 🤝 Contributing

Contributions are welcome, but please note that the library is under active development and the API may change significantly.

## 📄 License

MIT © Alfonso Chavarro

## ⚡ Local Development

```bash
# Install dependencies
pnpm install

# Development with playground
pnpm dev

# Build library
pnpm build

# Type checking
pnpm typecheck
```

---

**Note**: This is a development version. Use at your own risk and expect frequent changes.

