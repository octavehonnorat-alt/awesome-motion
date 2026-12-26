var e=`import { element } from 'tachyscope';
import { latch, paints } from '../press';
import { vinyl } from '../prints';

export default element({
  id: 'vinyl-latch', kind: 'toggle', name: 'Vinyl step',
  line: 'The knob eases into place as the record changes sides.', paper: '#ffcaa9',
  sample: '<button type="button" aria-label="Enable Vinyl"></button>',
  params: paints('#ff6838', '#ffe557'),
  setup(s) { return latch(s, vinyl, 'step'); },
});
`;export{e as default};