import { memo } from 'react';

import { flags } from '../../flags.js';
import { log } from '../../log.js';

function IconButton({ children, icon, ...props }) {
  log('<IconButton /> rendered', 2);

  const Icon = icon;
  return (
    <button {...props} className="button">
      <Icon className="button-icon" />
      <span className="button-text">{children}</span>
    </button>
  );
}

export default flags.memoButton ? memo(IconButton) : IconButton;
