var e=`import { element } from 'tachyscope';
import { textile, paints } from '../press';
import { nova } from '../prints';

export default element({
  id: 'nova-textile', kind: 'surface', name: 'Nova ripples',
  line: 'Waves of star prints grow from the pointer.', paper: '#ffb2ca',
  sample: '<div></div>',
  params: paints('#e9ff59', '#ff916a'),
  setup(s) { return textile(s, nova, 'ripple'); },
});
`;export{e as default};