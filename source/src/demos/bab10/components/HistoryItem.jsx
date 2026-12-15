import { memo } from 'react';
import { bump } from '../counts.jsx';

const HistoryItem = memo(function HistoryItem({ count }) {
  bump('HistoryItem');
  return <li>{count > 0 ? '+' : ''}{count}</li>;
});
export default HistoryItem;
