var e=`import { element } from 'tachyscope';
import { textile, paints } from '../press';
import { sail } from '../prints';

export default element({
  id: 'sail-textile', kind: 'surface', name: 'Regatta compass',
  line: 'Each boat turns to face your pointer.', paper: '#b0eaff',
  sample: '<div></div>',
  params: paints('#3182ff', '#ff6038'),
  setup(s) { return textile(s, sail, 'tilt'); },
});
`;export{e as default};