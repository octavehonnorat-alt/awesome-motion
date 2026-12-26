var e=`import { element } from 'tachyscope';
import { latch, paints } from '../press';
import { sprout } from '../prints';

export default element({
  id: 'sprout-latch', kind: 'toggle', name: 'Seedling squeeze',
  line: 'The knob squashes in the middle as the plant changes sides.', paper: '#e2f0be',
  sample: '<button type="button" aria-label="Enable Seedling"></button>',
  params: paints('#49c971', '#dcf047'),
  setup(s) { return latch(s, sprout, 'squash'); },
});
`;export{e as default};