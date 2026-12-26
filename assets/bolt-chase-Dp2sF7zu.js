var e=`import { element } from 'tachyscope';
import { chase, paints } from '../press';
import { bolt } from '../prints';

export default element({
  id: 'bolt-chase', kind: 'loader', name: 'Voltage orbit',
  line: 'Dots circle a moving bolt.', paper: '#bdb6fa',
  sample: '<div></div>',
  params: paints('#ffdc27', '#ffffff'),
  setup(s) { return chase(s, bolt, 'orbit'); },
});
`;export{e as default};