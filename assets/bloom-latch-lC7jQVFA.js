var e=`import { element } from 'tachyscope';
import { latch, paints } from '../press';
import { bloom } from '../prints';

export default element({
  id: 'bloom-latch', kind: 'toggle', name: 'Dahlia step',
  line: 'The knob eases into place as the blossom changes sides.', paper: '#f9c4df',
  sample: '<button type="button" aria-label="Enable Dahlia"></button>',
  params: paints('#ff66b7', '#ffbd43'),
  setup(s) { return latch(s, bloom, 'step'); },
});
`;export{e as default};