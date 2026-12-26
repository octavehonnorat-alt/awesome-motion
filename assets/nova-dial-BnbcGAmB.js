var e=`import { element } from 'tachyscope';
import { dial, paints } from '../press';
import { nova } from '../prints';

export default element({
  id: 'nova-dial', kind: 'slider', name: 'Nova arch',
  line: 'Drag the star along the arch, or use the arrow keys.', paper: '#ffb2ca',
  sample: '<div><input type="range" value="44" aria-label="Nova level"></div>',
  params: paints('#e9ff59', '#ff916a'),
  setup(s) { return dial(s, nova, 'arch'); },
});
`;export{e as default};