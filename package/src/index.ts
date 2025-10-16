export type Animation = {
  in: string;
  out: string;
}

export interface PortalOptions {
  closeOnEscape?: boolean;
  closeOnOverlayClick?: boolean;
  animation?: Animation | 'fade' | 'slide' | 'none';
  onOpen?: (instance: Portal) => void;
  onClose?: (instance: Portal) => void;
  closeButton?: HTMLElement | Element | string | undefined,
  openButton?: HTMLElement | Element | string | undefined,
}

type PortalOptionsWithElement = PortalOptions & Required<{
  element: HTMLElement | string,
}>;

export class Portal {
  private options: PortalOptions;
  private isOpen: boolean = false;
  private element: HTMLElement | null = null;
  private content: HTMLElement | null = null;
  private overlay: HTMLElement | null = null;

  constructor(options: PortalOptionsWithElement) {
    if (!options.element) {
      throw new Error('Container element is required');
    }

    const element = typeof options.element === 'string' ? document.querySelector(options.element) as HTMLElement : options.element;

    if (!element) {
      throw new Error('Container element not found');
    }

    const isOpenModal = element.dataset.portalStatus === 'open';
    this.changeStatus(isOpenModal);

    this.overlay = element.querySelector('[data-portal="overlay"]') as HTMLElement;
    this.content = element.querySelector('[data-portal="content"]') as HTMLElement;
    this.element = element;

    this.options = {
      closeOnEscape: true,
      closeOnOverlayClick: true,
      animation: 'fade',
      onOpen: () => { },
      onClose: () => { },
      closeButton: undefined,
      openButton: undefined,
      ...options
    };

    this.init();
  };

  init(): void {
    // Set close and open buttons if they exist
    if (this.options.closeButton) {
      const closeButton = typeof this.options.closeButton === 'string' ? document.querySelector(this.options.closeButton) as HTMLElement : this.options.closeButton;
      closeButton?.addEventListener('click', () => this.close());
    }
    if (this.options.openButton) {
      const openButton = typeof this.options.openButton === 'string' ? document.querySelector(this.options.openButton) as HTMLElement : this.options.openButton;
      openButton?.addEventListener('click', () => this.open());
    }

    // Click or keyboard escape to close
    if (this.options.closeOnEscape) {
      this.element?.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
          this.close();
        }
      });
    }

    // Click on overlay to close
    if (this.options.closeOnOverlayClick) {
      this.overlay?.addEventListener('click', () => this.close());
    }
  };

  changeStatus(status: boolean): void {
    this.isOpen = status;
    this.element?.setAttribute('data-portal-status', status ? 'open' : 'closed');
  };

  open(): void {
    const html = document.documentElement
    if (!this.element || !html || !this.content) {
      throw new Error("Missing any required element")
    };
    this.changeStatus(true);
    // this.transtion();
    // this.options.onOpen?.(this);
    this.element.style.display = 'flex';
    this.element.style.position = 'fixed';
    this.element.style.top = '0';
    this.element.style.left = '0';
    html.style.overflow = 'hidden';


    this.content.classList.remove('fade-out');
    this.content.classList.add('fade-in');
  };


  close(): void {
    this.changeStatus(false);
    const html = document.documentElement

    if (!this.content) {
      throw new Error("Content element is undefined");
    }

    if (!html) {
      throw new Error("Window is undefined");
    }

    this.content.classList.remove('fade-in');
    this.content.classList.add('fade-out');

    this.content.addEventListener(
      'animationend',
      () => {
        if (this.content!.classList.contains('fade-out')) {
          this.element!.style.display = 'none';
          html.style.overflow = 'auto';

        }
      },
      { once: true }
    );
  };
}