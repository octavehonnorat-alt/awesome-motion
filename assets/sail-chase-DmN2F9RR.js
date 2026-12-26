var e=`import { element } from 'tachyscope';
import { chase, paints } from '../press';
import { sail } from '../prints';

export default element({
  id: 'sail-chase', kind: 'loader', name: 'Regatta relay',
  line: 'Two boats trade places and sizes.', paper: '#b0eaff',
  sample: '<div></div>',
  params: paints('#3182ff', '#ff6038'),
  setup(s) { return chase(s, sail, 'relay'); },
});
`;export{e as default};