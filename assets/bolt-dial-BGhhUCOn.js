var e=`import { element } from 'tachyscope';
import { dial, paints } from '../press';
import { bolt } from '../prints';

export default element({
  id: 'bolt-dial', kind: 'slider', name: 'Voltage valley',
  line: 'Drag the bolt along the valley, or use the arrow keys.', paper: '#bdb6fa',
  sample: '<div><input type="range" value="44" aria-label="Voltage level"></div>',
  params: paints('#ffdc27', '#ffffff'),
  setup(s) { return dial(s, bolt, 'dip'); },
});
`;export{e as default};