var e=`import { element } from 'tachyscope';
import { badge, paints } from '../press';
import { bolt } from '../prints';

export default element({
  id: 'bolt-badge', kind: 'button', name: 'Voltage stamp',
  line: 'Press the stamp to set the bolt in motion.', paper: '#bdb6fa',
  sample: '<button type="button">Power up</button>',
  params: paints('#ffdc27', '#ffffff'),
  setup(s) { return badge(s, bolt, 'stamp'); },
});
`;export{e as default};