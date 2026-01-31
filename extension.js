'use strict';

import Graphene from 'gi://Graphene';

import { Extension } from 'resource:///org/gnome/shell/extensions/extension.js';
import { WindowPreview } from 'resource:///org/gnome/shell/ui/windowPreview.js';

const NAME = 'WinPreCap';

/**
 * @type {(msg: string) => void}
 */
var _log;

/**
 * @param {Function} init 
 */
function overrideInit(init) {
  return function () {
    init.apply(this, arguments);
    alignTitle(this);
  }
}

/**
 * @param {WindowPreview} prewin 
 */
function alignTitle(prewin) {
  const title = prewin.label_actor;
  const constraints = title.get_constraints();
  constraints[1].offset = 0;
  constraints[3].pivot_point = new Graphene.Point({ x: -1, y: 0.4 });
  constraints[3].factor = 0;
}

export default class MyExtension extends Extension {
  enable() {
    if (this._prototype)
      return;

    const prototype = WindowPreview.prototype;
    this._prototype = prototype;
    this._init = prototype._init;
    prototype._init = overrideInit(
      prototype._init
    );

    console.log(`${NAME} enabled`);
  }

  disable() {
    if (!this._prototype)
      return;

    this._prototype._init = this._init;
    this._prototype = null;
    this._init = null;

    console.log(`${NAME} disabled`);
  }
}
