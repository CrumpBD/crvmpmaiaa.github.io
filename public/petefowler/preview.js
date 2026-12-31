(() => {
  const form = document.querySelector('form'),
    field = document.querySelector('input'),
    button = document.querySelector('button'),
    status = document.querySelector('p');
  if (!window.crypto?.subtle || !window.DecompressionStream) {
    status.textContent = 'Open this link in a current version of Chrome or Safari.';
    return;
  }
  let bundle;
  form.onsubmit = async (event) => {
    event.preventDefault();
    if (button.disabled) return;
    button.disabled = true;
    status.textContent = 'Opening the islands…';
    try {
      if (!bundle) {
        const response = await fetch('/petefowler/view.bin', { credentials: 'omit' });
        if (!response.ok) throw Error();
        bundle = new Uint8Array(await response.arrayBuffer());
      }
      const input = new TextEncoder().encode(field.value.toLowerCase().replace(/[\s-]/g, ''));
      const password = await crypto.subtle.importKey('raw', input, 'PBKDF2', false, ['deriveKey']);
      const key = await crypto.subtle.deriveKey(
        { name: 'PBKDF2', hash: 'SHA-256', iterations: 600000, salt: bundle.subarray(0, 16) },
        password,
        { name: 'AES-GCM', length: 256 },
        false,
        ['decrypt'],
      );
      let packed;
      try {
        packed = await crypto.subtle.decrypt(
          { name: 'AES-GCM', iv: bundle.subarray(16, 28) },
          key,
          bundle.subarray(28),
        );
      } catch {
        status.textContent = 'That password didn’t work. Please try again.';
        field.focus();
        field.select();
        return;
      }
      const content = await new Response(
        new Blob([packed]).stream().pipeThrough(new DecompressionStream('gzip')),
      ).text();
      field.value = '';
      window.scrollTo(0, 0);
      document.open();
      document.write(content);
      document.close();
    } catch {
      bundle = undefined;
      status.textContent = 'The preview couldn’t load. Check your connection and try again.';
    } finally {
      button.disabled = false;
    }
  };
  button.disabled = false;
})();
