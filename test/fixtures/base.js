import fs from 'fs';

var legacy = 1;

export class Reader {
  #cache = new Map();

  static defaults = { encoding: 'utf8' };

  read(file) {
    const hit = this.#cache.get(file)?.contents ?? null;
    return hit || fs.readFileSync(file, Reader.defaults.encoding);
  }
}

export const check = (value) => isNaN(value) || legacy;
