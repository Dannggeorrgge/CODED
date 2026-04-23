export const openScanModal = () => {
  window.dispatchEvent(new CustomEvent('openScan'));
};

export const openArchModal = (type: string) => {
  window.dispatchEvent(new CustomEvent('openArch', { detail: type }));
};

export const openLegalModal = (type: string) => {
  window.dispatchEvent(new CustomEvent('openLegal', { detail: type }));
};
