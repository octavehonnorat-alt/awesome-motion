var e=`import { element } from 'tachyscope';
import { dial, paints } from '../press';
import { sail } from '../prints';

export default element({
  id: 'sail-dial', kind: 'slider', name: 'Regatta arch',
  line: 'Drag the boat along the arch, or use the arrow keys.', paper: '#b0eaff',
  sample: '<div><input type="range" value="44" aria-label="Regatta level"></div>',
  params: paints('#3182ff', '#ff6038'),
  setup(s) { return dial(s, sail, 'arch'); },
});
`;export{e as default};