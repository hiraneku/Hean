/** DOM writers that avoid style/layout invalidation when the value is unchanged. */
export function setText(el: HTMLElement, text: string): void {
  if (el.textContent !== text) el.textContent = text;
}

export function setClass(el: HTMLElement, name: string, force?: boolean): void {
  const has = el.classList.contains(name);
  if (force === undefined) {
    if (!has) el.classList.add(name);
  } else if (has !== force) {
    el.classList.toggle(name, force);
  }
}

export function addClasses(el: HTMLElement, ...names: string[]): void {
  for (const name of names) setClass(el, name, true);
}

export function removeClasses(el: HTMLElement, ...names: string[]): void {
  for (const name of names) setClass(el, name, false);
}

export function setClassName(el: HTMLElement, value: string): void {
  if (el.className !== value) el.className = value;
}

export function setChecked(el: HTMLInputElement, value: boolean): void {
  if (el.checked !== value) el.checked = value;
}

export function setAttribute(el: Element, name: string, value: string): void {
  if (el.getAttribute(name) !== value) el.setAttribute(name, value);
}

export function setStyleProperty(el: HTMLElement, name: string, value: string): void {
  if (el.style.getPropertyValue(name) !== value) el.style.setProperty(name, value);
}
